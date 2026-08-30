import type Konva from 'konva';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Image as KonvaImage, Layer, Stage, Transformer } from 'react-konva';
import useImage from 'use-image';

import type { WatermarkConfig } from '@/features/editor/editor.types';

interface ImageEditorCanvasProps {
  imageSrc: string;
  watermarkSrc: string;
  watermarkConfig: WatermarkConfig;
  onWatermarkConfigChange: (updates: Partial<WatermarkConfig>) => void;
}

export interface ImageEditorCanvasHandle {
  exportImage: () => string | null;
}

const MAX_CANVAS_WIDTH = 900;
const MAX_CANVAS_HEIGHT = 700;

function getCanvasDimensions(imageWidth: number, imageHeight: number) {
  const scale = Math.min(MAX_CANVAS_WIDTH / imageWidth, MAX_CANVAS_HEIGHT / imageHeight, 1);

  return {
    width: Math.round(imageWidth * scale),
    height: Math.round(imageHeight * scale),
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(value, max));
}

export const ImageEditorCanvas = forwardRef<ImageEditorCanvasHandle, ImageEditorCanvasProps>(
  function ImageEditorCanvas(
    { imageSrc, watermarkSrc, watermarkConfig, onWatermarkConfigChange },
    ref,
  ) {
    const [backgroundImage] = useImage(imageSrc);
    const [watermarkImage] = useImage(watermarkSrc);

    const stageRef = useRef<Konva.Stage | null>(null);
    const watermarkRef = useRef<Konva.Image | null>(null);
    const transformerRef = useRef<Konva.Transformer | null>(null);

    const [isSelected, setIsSelected] = useState(true);

    const canvasDimensions = backgroundImage
      ? getCanvasDimensions(backgroundImage.width, backgroundImage.height)
      : null;

    const width = canvasDimensions?.width;
    const height = canvasDimensions?.height;

    useEffect(() => {
      const transformer = transformerRef.current;
      const watermarkNode = watermarkRef.current;

      if (!isSelected || !watermarkImage || !transformer || !watermarkNode) {
        return;
      }

      transformer.nodes([watermarkNode]);
      transformer.getLayer()?.batchDraw();
    }, [isSelected, watermarkImage, width, height]);

    useImperativeHandle(
      ref,
      () => ({
        exportImage: () => {
          const stage = stageRef.current;
          const transformer = transformerRef.current;

          if (!stage || !backgroundImage) {
            return null;
          }

          const wasVisible = transformer?.visible() ?? false;

          if (transformer) {
            transformer.visible(false);
            transformer.getLayer()?.batchDraw();
          }

          const dataUrl = stage.toDataURL({
            pixelRatio: backgroundImage.width / stage.width(),
          });

          if (transformer && wasVisible) {
            transformer.visible(true);
            transformer.getLayer()?.batchDraw();
          }

          return dataUrl;
        },
      }),
      [backgroundImage],
    );

    if (!backgroundImage || !watermarkImage || !width || !height) {
      return null;
    }

    const watermarkAspectRatio = watermarkImage.height / watermarkImage.width;

    const maxWatermarkWidth = Math.min(width, height / watermarkAspectRatio);
    const maxWatermarkHeight = maxWatermarkWidth * watermarkAspectRatio;

    const watermarkWidth = maxWatermarkWidth * clamp(watermarkConfig.widthRatio, 0, 1);

    const watermarkHeight = watermarkWidth * watermarkAspectRatio;

    const availableWidth = Math.max(0, width - watermarkWidth);
    const availableHeight = Math.max(0, height - watermarkHeight);

    const watermarkX = clamp(watermarkConfig.x, 0, 1) * availableWidth;
    const watermarkY = clamp(watermarkConfig.y, 0, 1) * availableHeight;

    const handleStageClick = (event: Konva.KonvaEventObject<Event>) => {
      const clickedOnWatermark = event.target === watermarkRef.current;

      const transformer = transformerRef.current;

      const clickedOnTransformer = transformer
        ? event.target.getAncestors().includes(transformer)
        : false;

      if (!clickedOnWatermark && !clickedOnTransformer) {
        setIsSelected(false);
      }
    };

    const handleWatermarkClick = () => {
      setIsSelected(true);
    };

    const handleDragMove = () => {
      const node = watermarkRef.current;

      if (!node) {
        return;
      }

      const actualWidth = node.width() * node.scaleX();
      const actualHeight = node.height() * node.scaleY();

      const maxX = Math.max(0, width - actualWidth);
      const maxY = Math.max(0, height - actualHeight);

      node.x(clamp(node.x(), 0, maxX));
      node.y(clamp(node.y(), 0, maxY));
    };

    const handleDragEnd = () => {
      const node = watermarkRef.current;

      if (!node) {
        return;
      }

      const actualWidth = node.width() * node.scaleX();
      const actualHeight = node.height() * node.scaleY();

      const currentAvailableWidth = Math.max(0, width - actualWidth);
      const currentAvailableHeight = Math.max(0, height - actualHeight);

      const clampedX = clamp(node.x(), 0, currentAvailableWidth);
      const clampedY = clamp(node.y(), 0, currentAvailableHeight);

      node.x(clampedX);
      node.y(clampedY);

      onWatermarkConfigChange({
        x: currentAvailableWidth > 0 ? clampedX / currentAvailableWidth : watermarkConfig.x,

        y: currentAvailableHeight > 0 ? clampedY / currentAvailableHeight : watermarkConfig.y,
      });
    };

    const handleTransformEnd = () => {
      const node = watermarkRef.current;

      if (!node) {
        return;
      }

      const actualWidth = node.width() * node.scaleX();

      const clampedWidth = clamp(actualWidth, 30, maxWatermarkWidth);
      const clampedHeight = clampedWidth * watermarkAspectRatio;

      node.width(clampedWidth);
      node.height(clampedHeight);
      node.scaleX(1);
      node.scaleY(1);

      const newAvailableWidth = Math.max(0, width - clampedWidth);
      const newAvailableHeight = Math.max(0, height - clampedHeight);

      const clampedX = clamp(node.x(), 0, newAvailableWidth);
      const clampedY = clamp(node.y(), 0, newAvailableHeight);

      node.x(clampedX);
      node.y(clampedY);

      onWatermarkConfigChange({
        x: newAvailableWidth > 0 ? clampedX / newAvailableWidth : watermarkConfig.x,

        y: newAvailableHeight > 0 ? clampedY / newAvailableHeight : watermarkConfig.y,

        widthRatio: clampedWidth / maxWatermarkWidth,
      });
    };

    return (
      <Stage
        ref={stageRef}
        width={width}
        height={height}
        onMouseDown={handleStageClick}
        onTouchStart={handleStageClick}
      >
        <Layer>
          <KonvaImage image={backgroundImage} x={0} y={0} width={width} height={height} />

          <KonvaImage
            ref={watermarkRef}
            image={watermarkImage}
            x={watermarkX}
            y={watermarkY}
            width={watermarkWidth}
            height={watermarkHeight}
            opacity={watermarkConfig.opacity}
            draggable
            onClick={handleWatermarkClick}
            onTap={handleWatermarkClick}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
          />

          {isSelected && (
            <Transformer
              ref={transformerRef}
              keepRatio
              rotateEnabled={false}
              enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
              boundBoxFunc={(oldBox, newBox) => {
                if (newBox.width < 30 || newBox.height < 30) {
                  return oldBox;
                }

                if (newBox.width > maxWatermarkWidth || newBox.height > maxWatermarkHeight) {
                  return oldBox;
                }

                return newBox;
              }}
              onTransformEnd={handleTransformEnd}
            />
          )}
        </Layer>
      </Stage>
    );
  },
);
