import Card from "../components/Card";
import Button from "../components/Button";

export default function Home() {
  return (
    <div className="space-y-6">
      <Card title="Reusable Components">
        <p className="mb-4">Tailwind + Reusable Components</p>
        <div className="flex gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </Card>
    </div>
  );
}