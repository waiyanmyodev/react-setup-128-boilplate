import { useState, type ReactNode } from "react";

export interface DropdownItem {
  key: string;
  label: string;
  onSelect: () => void;
}

export interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
}

export function Dropdown({ trigger, items }: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button onClick={() => setOpen((value) => !value)}>{trigger}</button>
      {open && (
        <ul className="absolute right-0 z-10 mt-1 min-w-[160px] rounded-md border border-gray-200 bg-white py-1 shadow-md">
          {items.map((item) => (
            <li key={item.key}>
              <button
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                }}
                className="block w-full px-3 py-2 text-left text-sm hover:bg-gray-100"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
