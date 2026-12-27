export function JsonLdScript({
  data,
}: {
  data: Record<string, unknown> | unknown[] | null | undefined;
}) {
  if (!data) return null;
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
