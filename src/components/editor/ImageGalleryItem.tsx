import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { Box, IconButton, Paper, Tooltip, Typography } from '@mui/material';

import type { ImageItem } from '@/features/images/image.types';

interface ImageGalleryItemProps {
  image: ImageItem;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

export function ImageGalleryItem({ image, onDelete, onEdit }: ImageGalleryItemProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        overflow: 'hidden',
        borderRadius: '17px',
        border: '1px solid #E8E0F5',
        background: 'rgba(255,255,255,0.82)',
        transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: '#D0BDF7',
          boxShadow: '0 10px 24px rgba(91,61,155,0.11)',
        },
      }}
    >
      <Box
        sx={{
          height: 190,
          p: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          background: 'linear-gradient(145deg, #F3EFFB, #FBFAFE)',
        }}
      >
        <Box
          component="img"
          src={image.previewUrl}
          alt={image.name}
          sx={{
            display: 'block',
            maxWidth: '100%',
            maxHeight: '100%',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
            borderRadius: '8px',
          }}
        />
      </Box>
      <Box
        sx={{
          flexDirection: 'row',
          letterSpacing: '0.5px',
          minHeight: 49,
          px: 1.1,
          py: 0.5,
          justifyContent: 'space-between',
          background: 'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(250,247,255,0.88))',
          alignItems: 'center',
          borderTop: '1px solid #E8E0F5',
        }}
      >
        <Typography
          title={image.name}
          noWrap
          sx={{ minWidth: 0, fontSize: 11, fontWeight: 650, color: '#48415F' }}
        >
          {image.name}
        </Typography>
        <Box
          sx={{
            flexDirection: 'row',
            letterSpacing: '0.1px',
            flexShrink: 0,
          }}
        >
          <Tooltip title="Редактирай">
            <IconButton
              size="small"
              aria-label={`Редактирай ${image.name}`}
              onClick={() => onEdit(image.id)}
              sx={{ color: '#6840C9', '&:hover': { background: '#F0E8FF' } }}
            >
              <EditRoundedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Изтрий">
            <IconButton
              size="small"
              aria-label={`Изтрий ${image.name}`}
              onClick={() => onDelete(image.id)}
              sx={{ color: '#E44862', '&:hover': { background: '#FFF0F3' } }}
            >
              <DeleteOutlineRoundedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Paper>
  );
}
