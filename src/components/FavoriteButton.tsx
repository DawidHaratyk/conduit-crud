interface FavoriteButtonProps {
  favoritesCount: number;
  active?: boolean;
  className?: string;
  pending?: boolean;
  unauthenticated?: boolean;
  onClick?: () => void;
}

export default function FavoriteButton({
  favoritesCount,
  active = false,
  className,
  pending = false,
  unauthenticated = false,
  onClick,
}: FavoriteButtonProps) {
  const baseClassName = active ? "btn btn-sm btn-primary" : "btn btn-sm btn-outline-primary";
  const buttonClassName = className ? `${baseClassName} ${className}` : baseClassName;

  return (
    <button
      className={buttonClassName}
      type="button"
      disabled={pending}
      aria-disabled={pending}
      data-unauthenticated={unauthenticated}
      onClick={onClick}
    >
      <i className="ion-heart" />
      &nbsp; Favorite Post <span className="counter">({favoritesCount})</span>
    </button>
  );
}
