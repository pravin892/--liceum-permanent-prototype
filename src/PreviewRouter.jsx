
const previewModules = import.meta.glob("./previews/*.jsx", {
  eager: true,
});

export default function PreviewRouter({ ticketId }) {
  const previewPath = `./previews/${ticketId}.jsx`;
  const PreviewComponent = previewModules[previewPath]?.default;

  if (!PreviewComponent) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Preview Not Found</h2>
        <p>No preview available for ticket: {ticketId}</p>
      </div>
    );
  }

  return <PreviewComponent />;
}
