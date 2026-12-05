// Unit-тест для демонстрации тестирования MUI-компонентов.
// Unit test for demonstrating MUI component testing.
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { Button, Card, Typography } from "@mui/material";

describe("MUI components", () => {
  it("рендерит кнопку с правильным текстом", () => {
    render(<Button variant="contained">Test Button</Button>);
    expect(screen.getByRole("button", { name: /test button/i })).toBeInTheDocument();
  });

  it("рендерит карточку с заголовком и текстом", () => {
    render(
      <Card>
        <Typography variant="h6">My Card</Typography>
        <Typography>Card content</Typography>
      </Card>
    );
    expect(screen.getByText("My Card")).toBeInTheDocument();
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("рендерит Typography с заголовком", () => {
    render(<Typography variant="h4">Hello World</Typography>);
    expect(screen.getByRole("heading", { name: /hello world/i })).toBeInTheDocument();
  });
});
