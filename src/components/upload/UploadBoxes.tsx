import type { FileRejection } from 'react-dropzone';

import AddPhotoAlternateRoundedIcon from '@mui/icons-material/AddPhotoAlternateRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import { Box } from '@mui/material';

import { UploadBox } from './UploadBox';

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const ACCEPTED_IMAGE_TYPES = {
  'image/jpeg': [],
  'image/png': [],
  'image/webp': [],
};

interface UploadBoxesProps {
  onImagesSelected: (files: File[]) => void;
  onImagesRejected?: (rejections: FileRejection[]) => void;
  onWatermarkSelected: (file: File) => void;
  onWatermarkRejected?: (rejections: FileRejection[]) => void;
  watermarkPreviewUrl?: string;
  watermarkName?: string;
}

export function UploadBoxes({
  onImagesSelected,
  onImagesRejected,
  onWatermarkSelected,
  onWatermarkRejected,
  watermarkPreviewUrl,
  watermarkName,
}: UploadBoxesProps) {
  const handleWatermarkSelected = (files: File[]) => {
    const [file] = files;
    if (file) onWatermarkSelected(file);
  };

  return (
    <Box
      sx={{
        letterSpacing: '2.5px',
        width: '100%',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 3, sm: 2.5, md: 3.5 },
        display: 'flex',
      }}
    >
      <UploadBox
        icon={<AddPhotoAlternateRoundedIcon />}
        title="Добави изображения"
        description="Кликни или плъзни изображения тук"
        formats="JPG, PNG, WebP до 20MB"
        accept={ACCEPTED_IMAGE_TYPES}
        multiple
        maxSize={MAX_FILE_SIZE}
        onFilesSelected={onImagesSelected}
        onFilesRejected={onImagesRejected}
      />
      <UploadBox
        icon={<LayersRoundedIcon />}
        title="Добави воден знак"
        description="Кликни или плъзни изображение тук"
        formats="PNG, JPG, WebP до 20MB"
        accept={ACCEPTED_IMAGE_TYPES}
        maxSize={MAX_FILE_SIZE}
        previewUrl={watermarkPreviewUrl}
        previewName={watermarkName}
        onFilesSelected={handleWatermarkSelected}
        onFilesRejected={onWatermarkRejected}
      />
    </Box>
  );
}
