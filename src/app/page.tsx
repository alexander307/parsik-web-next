// Корневая страница приложения с демонстрацией MUI-компонентов.
// Root application page with MUI component demo.
"use client";

import { Button, Card, Typography, Container, Box } from "@mui/material";

export default function Home() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Next.js is ready
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          Приложение использует MUI для UI-компонентов.
        </Typography>
        <Button variant="contained" color="primary" sx={{ mr: 1 }}>
          Primary
        </Button>
        <Button variant="outlined" color="primary">
          Secondary
        </Button>
        <Card sx={{ mt: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Demo Card
          </Typography>
          <Typography variant="body2">
            Это пример карточки MUI.
          </Typography>
        </Card>
      </Box>
    </Container>
  );
}
