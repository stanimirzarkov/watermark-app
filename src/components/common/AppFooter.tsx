import { Box, Container, Typography } from '@mui/material';

export function AppFooter() {
  return (
    <Box component="footer" sx={{ py: 2.5, mt: 3 }}>
      <Container maxWidth="xl">
        <Typography sx={{ textAlign: 'center', fontSize: 11, color: '#938BAF' }}>
          © {new Date().getFullYear()} Watermark App. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
