// Unit-тест для демонстрации тестирования Ant Design-компонентов.
// Unit test for demonstrating Ant Design component testing.
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { Button, Card, Typography } from "antd";

const { Title, Paragraph } = Typography;

describe("Ant Design components", () => {
  it("рендерит кнопку с правильным текстом", () => {
    render(<Button type="primary">Test Button</Button>);
    expect(screen.getByRole("button", { name: /test button/i })).toBeInTheDocument();
  });

  it("рендерит карточку с заголовком и текстом", () => {
    render(
      <Card title="My Card">
        <Paragraph>Card content</Paragraph>
      </Card>
    );
    expect(screen.getByText("My Card")).toBeInTheDocument();
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("рендерит Typography с заголовком", () => {
    render(<Title level={2}>Hello World</Title>);
    expect(screen.getByRole("heading", { name: /hello world/i })).toBeInTheDocument();
  });
});
