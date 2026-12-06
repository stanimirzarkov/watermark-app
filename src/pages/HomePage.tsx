import { Box } from '@mui/material';

import { ImageEditorModal } from '@/components/editor/ImageEditorModal';
import { ImageGallery } from '@/components/editor/ImageGallery';
import { UploadBoxes } from '@/components/upload/UploadBoxes';
import { useImageEditor } from '@/features/editor/useImageEditor';
import { useImages } from '@/features/images/useImages';
import { useWatermark } from '@/features/watermark/useWatermark';

export function HomePage() {
  const { images, addImages, handleRejectedFiles, deleteImage, deleteAll } = useImages();
  const { watermark, setWatermark } = useWatermark();

  const {
    isOpen,
    selectedImage,
    watermark: editorWatermark,
    watermarkConfig,
    editImage,
    closeEditor,
    updateWatermarkConfig,
    saveWatermarkConfig,
  } = useImageEditor({ images, watermark });

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 1440,
        mx: 'auto',
        px: { xs: 2, sm: 3, lg: 5 },
        pt: { xs: 4, sm: 5 },
        pb: 4,
      }}
    >
      <Box
        sx={{
          letterSpacing: { xs: 3, md: 3.5 },
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        <UploadBoxes
          onImagesSelected={addImages}
          onImagesRejected={handleRejectedFiles}
          onWatermarkSelected={setWatermark}
          watermarkPreviewUrl={watermark?.previewUrl}
          watermarkName={watermark?.name}
        />

        <ImageGallery
          images={images}
          onDeleteImage={deleteImage}
          onEditImage={editImage}
          onDeleteAll={deleteAll}
        />
      </Box>

      <ImageEditorModal
        open={isOpen}
        image={selectedImage}
        images={images}
        watermark={editorWatermark}
        watermarkConfig={watermarkConfig}
        onWatermarkConfigChange={updateWatermarkConfig}
        onClose={closeEditor}
        onSave={saveWatermarkConfig}
      />
    </Box>
  );
}
