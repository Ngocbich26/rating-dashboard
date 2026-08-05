"use client";

interface ProductFilterProps {
  products: string[];
  selected: string;
  onChange: (value: string) => void;
}

export default function ProductFilter({
  products,
  selected,
  onChange,
}: ProductFilterProps) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-text-muted font-medium">Product</span>
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="bg-surface border border-line rounded-lg px-3 py-2 text-sm text-text
          focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
      >
        <option value="all">All products</option>
        {products.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </label>
  );
}
