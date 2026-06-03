export default function ErrorMessage({ message }: { message: string }) {
  return (
    <ul className="error-messages">
      <li>{message}</li>
    </ul>
  );
}
