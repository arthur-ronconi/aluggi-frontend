interface PlaceholderPageProps {
  title?: string;
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <>
      <p>{title}</p>
      <p>Page under construction</p>
    </>
  );
}
