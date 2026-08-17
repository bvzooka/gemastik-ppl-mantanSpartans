const variants = {
  neutral: 'bg-subtle text-body',
  tint: 'bg-primary-soft text-primary-dark',
  match: 'bg-match-soft text-success-dark font-bold',
  warning: 'bg-warning-soft text-[#8A6516] font-bold',
  danger: 'bg-danger-soft text-[#A93226] font-bold',
};

export default function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
