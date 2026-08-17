export function Label({ children }) {
  return <label className="block text-[13px] font-semibold text-ink mb-2">{children}</label>;
}

export function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full h-[45px] rounded-[10px] border border-input-border px-3.5 text-[15px] text-ink placeholder:text-placeholder focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary-soft transition ${className}`}
      {...props}
    />
  );
}

export function Select({ className = '', children, ...props }) {
  return (
    <select
      className={`w-full h-[45px] rounded-[10px] border border-input-border px-3.5 text-[15px] text-ink focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary-soft transition appearance-none bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%239BA0B5%22><path d=%22M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z%22/></svg>')] bg-no-repeat bg-[right_0.9rem_center] ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

export function Field({ label, children }) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      {children}
    </div>
  );
}

export function Card({ className = '', children }) {
  return (
    <div className={`bg-white border border-border rounded-2xl ${className}`}>{children}</div>
  );
}
