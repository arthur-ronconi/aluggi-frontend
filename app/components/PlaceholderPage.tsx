interface PlaceholderPageProps {
  title?: string;
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="container mx-auto py-8">
      <p>({title})</p>
      <p>Page under construction</p>
    </div>
  );
}
