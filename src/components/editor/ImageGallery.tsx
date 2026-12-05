import CollectionsRoundedIcon from '@mui/icons-material/CollectionsRounded';
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined';
import { Box, Button, Paper, Typography } from '@mui/material';

import type { ImageItem } from '@/features/images/image.types';
import { designTokens } from '@/styles/designTokens';

import { ImageGalleryItem } from './ImageGalleryItem';

interface ImageGalleryProps {
  images: ImageItem[];
  onDeleteImage: (id: string) => void;
  onEditImage: (id: string) => void;
  onDeleteAll: () => void;
}

export function ImageGallery({
  images,
  onDeleteImage,
  onEditImage,
  onDeleteAll,
}: ImageGalleryProps) {
  const handleDeleteAll = () => {
    if (!images.length) return;
    if (window.confirm(`Сигурен ли си, че искаш да изтриеш всички ${images.length} изображения?`)) {
      onDeleteAll();
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5, md: 3 },
        borderRadius: '24px',
        border: '1px solid rgba(255,255,255,0.88)',
        background: 'linear-gradient(145deg, rgba(255,255,255,0.92), rgba(250,247,255,0.88))',
        boxShadow: designTokens.shadow.card,
        backdropFilter: 'blur(18px)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          // alignItems: { xs: 'stretch', sm: 'center' },
          gap: 1.5,
          mb: 2.5,
          justifyContent: 'space-between',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            letterSpacing: '1.2px',
            gap: 1.5,
          }}
        >
          <CollectionsRoundedIcon sx={{ color: designTokens.colors.purple, fontSize: 27 }} />
          <Typography
            component="h2"
            sx={{
              fontSize: 18,
              fontWeight: 850,
              letterSpacing: '-0.4px',
              color: designTokens.colors.ink,
            }}
          >
            Добавени изображения
          </Typography>
          <Box
            sx={{
              minWidth: 29,
              height: 29,
              px: 0.8,
              display: 'grid',
              placeItems: 'center',
              borderRadius: designTokens.radius.pill,
              color: designTokens.colors.purpleDark,
              background: '#EDE3FF',
              fontSize: 12,
              fontWeight: 850,
            }}
          >
            {images.length}
          </Box>
        </Box>

        <Button
          onClick={handleDeleteAll}
          disabled={!images.length}
          startIcon={<DeleteSweepOutlinedIcon sx={{ fontSize: { xs: 24 } }} />}
          sx={{
            alignSelf: { xs: 'flex-start', sm: 'center' },
            px: { xs: 1.2, sm: 2 },
            py: 0.9,
            minHeight: 42,
            minWidth: { xs: 42, sm: 'auto' },
            borderRadius: designTokens.radius.pill,
            color: '#D93652',
            fontSize: 12,
            fontWeight: 800,
            textTransform: 'none',
            '& .MuiButton-startIcon': {
              mr: { xs: 0, sm: 1 },
            },
            '&:hover': { textDecoration: 'underline' },
            '&.Mui-disabled': { borderColor: '#E9E3EF', color: '#BEB7C9' },
          }}
        >
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Изчисти всички
          </Box>
        </Button>
      </Box>

      {images.length === 0 ? (
        <Box
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column',
            letterSpacing: '0.6px',
            minHeight: 180,
            textAlign: 'center',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, rgba(250,247,255,0.8), rgba(244,237,255,0.65))',
          }}
        >
          <Box sx={{ position: 'relative', mb: 0.5, color: '#B99AF3' }}>
            <CollectionsRoundedIcon
              sx={{ fontSize: 55, opacity: 0.7, transform: 'rotate(-8deg)' }}
            />
            <CollectionsRoundedIcon
              sx={{
                position: 'absolute',
                left: 13,
                top: -5,
                fontSize: 55,
                opacity: 0.45,
                transform: 'rotate(9deg)',
              }}
            />
          </Box>
          <Typography sx={{ fontSize: 14, fontWeight: 800, color: designTokens.colors.ink }}>
            Все още няма добавени изображения
          </Typography>
          <Typography sx={{ fontSize: 12, color: designTokens.colors.muted }}>
            Добави изображения от полето по-горе.
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(3, minmax(0, 1fr))',
              xl: 'repeat(4, minmax(0, 1fr))',
            },
            gap: 2,
          }}
        >
          {images.map((image) => (
            <ImageGalleryItem
              key={image.id}
              image={image}
              onDelete={onDeleteImage}
              onEdit={onEditImage}
            />
          ))}
        </Box>
      )}
    </Paper>
  );
}
