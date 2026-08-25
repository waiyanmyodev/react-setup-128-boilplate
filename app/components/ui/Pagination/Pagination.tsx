export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-md px-2 py-1 disabled:opacity-50"
      >
        Previous
      </button>
      <span>
        Page {page} of {pageCount}
      </span>
      <button
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        className="rounded-md px-2 py-1 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
