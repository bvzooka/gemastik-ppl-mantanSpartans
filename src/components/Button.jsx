const variants = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  dark: 'bg-primary-dark text-white hover:bg-primary-hover',
  secondary: 'bg-primary-tint text-primary border border-primary-border hover:bg-primary-soft',
  outline: 'bg-white text-ink border border-border hover:bg-subtle',
  success: 'bg-success text-white hover:bg-success-dark',
  ghost: 'text-body hover:text-ink',
  disabled: 'bg-primary-border text-white cursor-not-allowed',
};

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const sizes = {
    sm: 'h-[39px] px-4 text-sm rounded-[10px]',
    md: 'h-[47px] px-6 text-[15px] rounded-xl',
    lg: 'h-[52px] px-6 text-base rounded-xl',
  };

  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
