import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import { Box, Button, Tooltip } from '@mui/material';

interface EditorActionsProps {
  onClose: () => void;
  onApply: () => void;
  onApplyAndDownload: () => void;
  onApplyAndDownloadAll: () => void;
  isLoading?: boolean;
}

const primaryButtonSx = {
  px: 2.2,
  py: 1.05,
  minHeight: 42,
  borderRadius: '12px',
  textTransform: 'none',
  fontSize: 12,
  fontWeight: 800,
  color: '#FFFFFF',
  background: 'linear-gradient(105deg, #9A5BFA 0%, #6A2BD5 100%)',
  boxShadow: '0 6px 15px rgba(108,48,208,0.24)',
  '&:hover': {
    background: 'linear-gradient(105deg, #8747EB 0%, #5720C2 100%)',
    boxShadow: '0 8px 18px rgba(108,48,208,0.32)',
  },
};

export function EditorActions({
  onClose,
  onApply,
  onApplyAndDownload,
  onApplyAndDownloadAll,
  isLoading = false,
}: EditorActionsProps) {
  return (
    <Box
      sx={{
        px: { xs: 2, sm: 3 },
        py: 2,
        borderTop: '1px solid #EEE8F8',
        background: 'rgba(255,255,255,0.86)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: { xs: 'center', md: 'flex-end' },
        gap: 1.2,
      }}
    >
      {/* <Button onClick={onClose} startIcon={<CloseRoundedIcon />} sx={{ px: 2, py: 1, minHeight: 42, borderRadius: '12px', border: '1px solid #D9CFF0', color: '#3F3659', background: '#FFFFFF', textTransform: 'none', fontSize: 12, fontWeight: 750, '&:hover': { background: '#F8F5FF', borderColor: '#BCA7E9' } }}>
        Отказ
      </Button>
      <Box sx={{ flex: 1 }} />
      <Tooltip title="Запази текущата конфигурация на водния знак">
        <Button onClick={onApply} startIcon={<SaveRoundedIcon />} sx={{ px: 2, py: 1, minHeight: 42, borderRadius: '12px', border: '1px solid #BFA5F4', color: '#7139D2', background: '#FFFFFF', textTransform: 'none', fontSize: 12, fontWeight: 800, '&:hover': { background: '#F7F1FF', borderColor: '#966BEB' } }}>
          Запази
        </Button>
      </Tooltip> */}
      <Tooltip title="Приложи водния знак и изтегли текущото изображение">
        <span>
          <Button
            onClick={onApplyAndDownload}
            startIcon={<DownloadRoundedIcon />}
            disabled={isLoading}
            sx={primaryButtonSx}
          >
            Приложи и изтегли
          </Button>
        </span>
      </Tooltip>
      <Tooltip title="Приложи водния знак върху всички изображения и ги изтегли">
        <span>
          <Button
            onClick={onApplyAndDownloadAll}
            startIcon={<LayersRoundedIcon />}
            disabled={isLoading}
            sx={{
              ...primaryButtonSx,
              background: 'linear-gradient(105deg, #7136DB 0%, #4F19B9 100%)',
              '&:hover': {
                background: 'linear-gradient(105deg, #6029C8 0%, #4212A5 100%)',
                boxShadow: '0 8px 18px rgba(108,48,208,0.32)',
              },
            }}
          >
            Приложи и изтегли всички
          </Button>
        </span>
      </Tooltip>
    </Box>
  );
}
