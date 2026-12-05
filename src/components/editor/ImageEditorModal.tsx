import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import { Box, Dialog, DialogContent, IconButton, Stack, Typography, useMediaQuery } from '@mui/material';
import { useRef } from 'react';

import type { EditorImage, EditorWatermark, ImageItem, WatermarkConfig } from '@/features/editor/editor.types';

import { EditorActions } from './EditorActions';
import { EditorControls } from './EditorControls';
import { ImageEditorCanvas, type ImageEditorCanvasHandle } from './ImageEditorCanvas';
import { downloadAllImages } from './imageProcessor';

interface ImageEditorModalProps {
  open: boolean;
  image: EditorImage | null;
  images: ImageItem[];
  watermark: EditorWatermark | null;
  watermarkConfig: WatermarkConfig;
  onWatermarkConfigChange: (updates: Partial<WatermarkConfig>) => void;
  onClose: () => void;
  onSave: () => void;
}

export function ImageEditorModal({ open, image, images, watermark, watermarkConfig, onWatermarkConfigChange, onClose, onSave }: ImageEditorModalProps) {
  const canvasRef = useRef<ImageEditorCanvasHandle | null>(null);
  const isMobile = useMediaQuery('(max-width:899px)');

  if (!image || !watermark) return null;

  const handleApplyAndDownload = () => {
    const dataUrl = canvasRef.current?.exportImage();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `watermarked-${image.name}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleApplyAndDownloadAll = async () => {
    await downloadAllImages(images, watermark, watermarkConfig);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xl"
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          width: 'min(1280px, calc(100vw - 56px))',
          maxWidth: 'none',
          maxHeight: 'calc(100vh - 56px)',
          m: 2,
          borderRadius: isMobile ? 0 : '23px',
          overflow: 'hidden',
          background: 'linear-gradient(145deg, rgba(255,255,255,0.99), rgba(250,247,255,0.98))',
          border: '1px solid rgba(255,255,255,0.9)',
          boxShadow: '0 28px 90px rgba(30,18,64,0.28)',
        },
      }}
      BackdropProps={{ sx: { backgroundColor: 'rgba(35,25,61,0.42)', backdropFilter: 'blur(9px)' } }}
    >
      <Box sx={{ px: { xs: 2, sm: 2.5 }, py: 1.7, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #EEE8F8' }}>
        <Stack direction="row" alignItems="center" spacing={1.2}>
          <Box sx={{ width: 34, height: 34, display: 'grid', placeItems: 'center', borderRadius: '11px', color: '#8148E7', background: '#F0E8FF' }}>
            <ImageOutlinedIcon />
          </Box>
          <Box>
            <Typography sx={{ fontSize: 16, fontWeight: 850, color: '#211A3A' }}>Редактиране на изображение</Typography>
            <Typography sx={{ fontSize: 11, color: '#8A82A1' }} noWrap>{image.name}</Typography>
          </Box>
        </Stack>
        <IconButton onClick={onClose} aria-label="Затвори редактора" sx={{ color: '#625A78', background: '#F7F4FC', '&:hover': { background: '#EEE7FA' } }}>
          <CloseRoundedIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: { xs: 1.5, md: 2.5 }, display: 'flex', overflow: 'auto' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: '100%', minHeight: { md: 430 } }}>
          <Box sx={{ flex: 1, minWidth: 0, minHeight: { xs: 300, md: 440 }, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'auto', borderRadius: '16px', background: 'linear-gradient(145deg, #F2EFF8, #EAE6F4)', p: 1 }}>
            <ImageEditorCanvas ref={canvasRef} imageSrc={image.src} watermarkSrc={watermark.src} watermarkConfig={watermarkConfig} onWatermarkConfigChange={onWatermarkConfigChange} />
          </Box>
          <Box sx={{ width: { xs: '100%', md: 225 }, flexShrink: 0, borderRadius: '16px', background: 'rgba(255,255,255,0.7)', border: '1px solid #F0EAF8' }}>
            <EditorControls watermarkConfig={watermarkConfig} onWatermarkConfigChange={onWatermarkConfigChange} />
          </Box>
        </Stack>
      </DialogContent>

      <EditorActions onClose={onClose} onApply={onSave} onApplyAndDownload={handleApplyAndDownload} onApplyAndDownloadAll={handleApplyAndDownloadAll} />
    </Dialog>
  );
}
