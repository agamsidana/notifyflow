import { ChevronLeft, ChevronRight } from "lucide-react";
import './NotificationPagination.css'
import type { NotificationPaginationMeta } from "../types/notification.types";

interface NotificationPaginationProps {
  meta: NotificationPaginationMeta;
  onPageChange: (page: number) => void;
}

function NotificationPagination({
  meta,
  onPageChange
}: NotificationPaginationProps) {


  const start = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1;
  const end = Math.min(meta.page * meta.limit, meta.total);

  return (
    <div className="notification-pagination">
      <p className="pagination-info">
        Showing <strong>{start}-{end}</strong> of <strong>{meta.total}</strong> notifications
      </p>

      <div className="pagination-controls">
        <button
          disabled={!meta.hasPreviousPage}
          onClick={() => onPageChange(meta.page - 1)}
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <button
          disabled={!meta.hasNextPage}
          onClick={() => onPageChange(meta.page + 1)}
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );

}

export default NotificationPagination;