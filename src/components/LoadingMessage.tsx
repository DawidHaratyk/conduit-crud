export default function LoadingMessage({ message = "Loading..." }: { message?: string }) {
  return <div className="article-preview post-preview">{message}</div>;
}
