import type { ReactNode } from 'react';

import { Box, Paper, Typography } from '@mui/material';
import { useDropzone, type FileRejection } from 'react-dropzone';

import { designTokens } from '@/styles/designTokens';

interface UploadBoxProps {
  icon: ReactNode;
  title: string;
  description: string;
  formats: string;
  accept: Record<string, string[]>;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  previewUrl?: string;
  previewName?: string;
  onFilesSelected: (files: File[]) => void;
  onFilesRejected?: (rejections: FileRejection[]) => void;
}

export function UploadBox({
  icon,
  title,
  description,
  formats,
  accept,
  multiple = false,
  maxSize,
  maxFiles = 100,
  previewUrl,
  previewName,
  onFilesSelected,
  onFilesRejected,
}: UploadBoxProps) {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    accept,
    multiple,
    maxFiles,
    maxSize,
    onDrop: onFilesSelected,
    onDropRejected: onFilesRejected,
  });

  const hasPreview = Boolean(previewUrl);

  return (
    <Paper
      {...getRootProps()}
      elevation={0}
      sx={{
        flex: 1,
        minWidth: 0,
        minHeight: { xs: 205, sm: 220 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: designTokens.radius.card,
        border: '1.5px dashed #B990FF',
        background: 'linear-gradient(135deg, rgba(246,239,255,0.94), rgba(235,222,255,0.78))',
        cursor: 'pointer',
        transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
        ...(isDragActive && {
          borderColor: designTokens.colors.purple,
          background: 'linear-gradient(135deg, #EFE2FF, #E4D2FF)',
          transform: 'translateY(-2px)',
        }),
        ...(isDragReject && { borderColor: '#E44862', background: '#FFF1F3' }),
        '&:hover': {
          borderColor: designTokens.colors.purple,
          boxShadow: '0 10px 28px rgba(117,64,232,0.12)',
          transform: 'translateY(-2px)',
        },
        '&:focus-visible': { outline: '3px solid rgba(117,64,232,0.25)', outlineOffset: 3 },
      }}
    >
      <input {...getInputProps()} />

      {hasPreview ? (
        <Box
          sx={{
            letterSpacing: '1px',
            p: 2.5,
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <Box
            component="img"
            src={previewUrl}
            alt={previewName ?? title}
            sx={{
              maxWidth: '100%',
              maxHeight: 125,
              objectFit: 'contain',
              filter: 'drop-shadow(0 5px 8px rgba(68,45,103,0.12))',
            }}
          />
          <Typography
            noWrap
            sx={{ maxWidth: '100%', fontSize: 13, fontWeight: 750, color: designTokens.colors.ink }}
          >
            {previewName}
          </Typography>
          <Typography sx={{ fontSize: 12, color: designTokens.colors.muted }}>
            Кликни или плъзни нов файл за замяна
          </Typography>
          <Box
            sx={{
              px: 1.5,
              py: 0.45,
              borderRadius: designTokens.radius.pill,
              background: '#E7D9FF',
              color: designTokens.colors.purpleDark,
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            PNG, JPG, WebP до 20MB
          </Box>
        </Box>
      ) : (
        <Box
          sx={{
            letterSpacing: '0.9px',
            p: 3,
            textAlign: 'center',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <Box
            sx={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              color: isDragReject ? '#E44862' : '#8951ED',
              '& svg': { fontSize: 48 },
            }}
          >
            {icon}
          </Box>
          <Typography
            sx={{
              mt: 0.3,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '-0.35px',
              color: designTokens.colors.ink,
            }}
          >
            {isDragReject ? 'Невалиден файл' : isDragActive ? 'Пусни файловете тук' : title}
          </Typography>
          <Typography sx={{ fontSize: 13, color: designTokens.colors.muted }}>
            {description}
          </Typography>
          <Box
            sx={{
              mt: 0.6,
              px: 1.6,
              py: 0.55,
              borderRadius: designTokens.radius.pill,
              background: '#E8DCFF',
              color: designTokens.colors.purpleDark,
              fontSize: 11,
              fontWeight: 750,
            }}
          >
            {formats}
          </Box>
        </Box>
      )}
    </Paper>
  );
}
