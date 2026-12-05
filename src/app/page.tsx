// Корневая страница — резюме, пользователи, технологии, ссылки.
// Root page — resume, users, technologies, links.
"use client";

import {
  Card,
  CardContent,
  Typography,
  Container,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Link,
  Chip,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { mockUsers } from "../mocks/users";

// Список технологий, используемых в проекте.
// List of technologies used in the project.
const technologies = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "MUI v6",
  "Vitest 4",
  "Playwright",
  "MSW",
  "OpenSpec",
  "npm",
  "Git",
  "ESLint",
];

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Резюме */}
        {/* Resume */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" component="h1" gutterBottom>
              Резюме
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
              Портфолио и резюме разработчика.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Link
                href="https://hh.ru/resume/3bf9acbfff0216f6e30039ed1f74746255364a?hhtmFrom=main"
                target="_blank"
                rel="noopener noreferrer"
                underline="always"
              >
                HH.ru — резюме
              </Link>
              <Link href="/resume/resume.pdf" underline="always">
                resume.pdf (статичная ссылка)
              </Link>
            </Box>
          </CardContent>
        </Card>

        {/* Тестовые пользователи */}
        {/* Test users */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Тестовые пользователи
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Логин</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Телефон</TableCell>
                    <TableCell>Пароль</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>{user.id}</TableCell>
                      <TableCell>{user.login}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.phone}</TableCell>
                      <TableCell>password123</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Используемые технологии */}
        {/* Technologies used */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Используемые технологии
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {technologies.map((tech) => (
                <Chip key={tech} label={tech} color="primary" variant="outlined" />
              ))}
            </Box>
          </CardContent>
        </Card>

        {/* Аналогичные проекты */}
        {/* Similar projects */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Аналогичные проекты
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Ссылки на проекты с аналогичным функционалом на других фреймворках:
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Angular</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Проект на Angular (скоро)
                </Link>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Vue</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Проект на Vue (скоро)
                </Link>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography variant="subtitle2">Svelte</Typography>
                <Link href="#" target="_blank" underline="hover">
                  Проект на Svelte (скоро)
                </Link>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
