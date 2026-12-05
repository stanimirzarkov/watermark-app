import { Box, Slider, Typography } from '@mui/material';

import type { WatermarkConfig } from '@/features/editor/editor.types';

interface EditorControlsProps {
  watermarkConfig: WatermarkConfig;
  onWatermarkConfigChange: (updates: Partial<WatermarkConfig>) => void;
}

const sliderSx = {
  color: '#8046E8',
  height: 5,
  padding: '13px 0',
  '& .MuiSlider-rail': { opacity: 1, backgroundColor: '#E5D9FA' },
  '& .MuiSlider-track': { border: 'none', background: 'linear-gradient(90deg, #A06BFF, #682DD7)' },
  '& .MuiSlider-thumb': {
    width: 17,
    height: 17,
    background: '#FFFFFF',
    border: '4px solid #8046E8',
    boxShadow: '0 2px 7px rgba(89,48,171,0.22)',
    '&:hover, &.Mui-focusVisible': { boxShadow: '0 0 0 7px rgba(128,70,232,0.12)' },
  },
  '& .MuiSlider-valueLabel': { background: '#6E35D6', borderRadius: '8px', fontSize: 11 },
};

export function EditorControls({ watermarkConfig, onWatermarkConfigChange }: EditorControlsProps) {
  const handleSizeChange = (_: Event, value: number | number[]) =>
    onWatermarkConfigChange({ widthRatio: Number(value) / 100 });
  const handleOpacityChange = (_: Event, value: number | number[]) =>
    onWatermarkConfigChange({ opacity: Number(value) / 100 });

  return (
    <Box sx={{ p: { xs: 1.5, md: 2.5 }, letterSpacing: '3.5px' }}>
      <Box>
        <Box
          sx={{ mb: 0.7, direction: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography sx={{ fontSize: 12, fontWeight: 800, color: '#272044' }}>Размер</Typography>
          <Typography sx={{ fontSize: 11, fontWeight: 750, color: '#8050D8' }}>
            {Math.round(watermarkConfig.widthRatio * 100)}%
          </Typography>
        </Box>
        <Slider
          value={watermarkConfig.widthRatio * 100}
          min={10}
          max={100}
          step={1}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `${value}%`}
          onChange={handleSizeChange}
          sx={sliderSx}
        />
      </Box>
      <Box>
        <Box
          sx={{ mb: 0.7, direction: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography sx={{ fontSize: 12, fontWeight: 800, color: '#272044' }}>
            Прозрачност
          </Typography>
          <Typography sx={{ fontSize: 11, fontWeight: 750, color: '#8050D8' }}>
            {Math.round(watermarkConfig.opacity * 100)}%
          </Typography>
        </Box>
        <Slider
          value={watermarkConfig.opacity * 100}
          min={10}
          max={100}
          step={1}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `${value}%`}
          onChange={handleOpacityChange}
          sx={sliderSx}
        />
      </Box>
    </Box>
  );
}
