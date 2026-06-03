interface FavoriteButtonProps {
  favoritesCount: number;
  active?: boolean;
  pending?: boolean;
  unauthenticated?: boolean;
  onClick?: () => void;
}

export default function FavoriteButton({
  favoritesCount,
  active = false,
  pending = false,
  unauthenticated = false,
  onClick,
}: FavoriteButtonProps) {
  const className = active ? "btn btn-sm btn-primary" : "btn btn-sm btn-outline-primary";

  return (
    <button
      className={className}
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
