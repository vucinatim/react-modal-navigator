interface NavigationInfoProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export default function NavButton({
  children,
  onClick,
  className,
  ...rest
}: NavigationInfoProps) {
  return (
    <button
      {...rest}
      className={`rounded-xl w-40 shadow-lg p-4 font-semibold text-opacity-70 ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
