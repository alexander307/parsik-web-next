// Корневая страница приложения с демонстрацией Ant Design-компонентов.
// Root application page with Ant Design component demo.
"use client";

import { Suspense } from "react";
import { Button, Card, Typography, Row, Col } from "antd";

const { Title, Paragraph } = Typography;

function HomeContent() {
  return (
    <div style={{ padding: "48px 0" }}>
      <Row justify="center">
        <Col xs={24} sm={18} md={12}>
          <Title level={1}>Next.js is ready</Title>
          <Paragraph>
            Приложение использует Ant Design для UI-компонентов.
          </Paragraph>
          <Button type="primary" style={{ marginRight: 8 }}>
            Primary
          </Button>
          <Button>Secondary</Button>
          <Card title="Demo Card" style={{ marginTop: 16 }}>
            <Paragraph>Это пример карточки Ant Design.</Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
