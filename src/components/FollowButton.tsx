interface FollowButtonProps {
  authorName: string;
  active?: boolean;
  pending?: boolean;
  unauthenticated?: boolean;
  followersCount?: number;
  onClick?: () => void;
}

export default function FollowButton({
  authorName,
  active = false,
  pending = false,
  unauthenticated = false,
  followersCount,
  onClick,
}: FollowButtonProps) {
  const className = active ? "btn btn-sm btn-secondary" : "btn btn-sm btn-outline-secondary";

  return (
    <button
      className={className}
      type="button"
      disabled={pending}
      aria-disabled={pending}
      data-unauthenticated={unauthenticated}
      onClick={onClick}
    >
      <i className="ion-plus-round" />
      &nbsp; Follow {authorName}
      {typeof followersCount === "number" ? <span className="counter">({followersCount})</span> : null}
    </button>
  );
}
