import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';
import { Box, Typography } from '@mui/material';

import { designTokens } from '@/styles/designTokens';

export function AppHeader() {
  return (
    <Box component="header" sx={{ maxWidth: '100%', pt: { xs: 2, sm: 2.5 } }}>
      <Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '100%',
            px: { xs: 2, sm: 3, lg: 5 },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              letterSpacing: '1.1px',
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 39,
                height: 39,
                display: 'grid',
                placeItems: 'center',
                borderRadius: '13px',
                color: '#FFFFFF',
                background: 'linear-gradient(145deg, #9C63FF 0%, #6228D8 100%)',
                boxShadow: designTokens.shadow.button,
              }}
            >
              <WaterDropRoundedIcon sx={{ fontSize: 25 }} />
            </Box>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '-0.5px',
                color: designTokens.colors.ink,
              }}
            >
              Watermark App
            </Typography>
          </Box>
          <Box
            sx={{
              width: 38,
              height: 38,
              display: 'grid',
              placeItems: 'center',
              borderRadius: '50%',
              color: designTokens.colors.purple,
              background: 'rgba(255,255,255,0.55)',
              border: '1px solid rgba(151,113,225,0.18)',
            }}
            aria-hidden="true"
          >
            <AutoAwesomeRoundedIcon fontSize="small" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
