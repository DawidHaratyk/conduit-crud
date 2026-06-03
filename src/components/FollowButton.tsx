interface FollowButtonProps {
  authorName: string;
  active?: boolean;
  className?: string;
  pending?: boolean;
  unauthenticated?: boolean;
  followersCount?: number;
  onClick?: () => void;
}

export default function FollowButton({
  authorName,
  active = false,
  className,
  pending = false,
  unauthenticated = false,
  followersCount,
  onClick,
}: FollowButtonProps) {
  const baseClassName = active ? "btn btn-sm btn-secondary" : "btn btn-sm btn-outline-secondary";
  const buttonClassName = className ? `${baseClassName} ${className}` : baseClassName;
  const actionLabel = active ? "Unfollow" : "Follow";

  return (
    <button
      className={buttonClassName}
      type="button"
      disabled={pending}
      aria-disabled={pending}
      data-unauthenticated={unauthenticated}
      onClick={onClick}
    >
      <i className="ion-plus-round" />
      &nbsp; {actionLabel} {authorName}
      {typeof followersCount === "number" ? <span className="counter">({followersCount})</span> : null}
    </button>
  );
}
