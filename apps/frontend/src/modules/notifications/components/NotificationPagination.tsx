import { ChevronLeft, ChevronRight } from "lucide-react";
import './NotificationPagination.css'


function NotificationPagination() {

  return (
    <div className="notification-pagination">
      <p className="pagination-info">
        Showing <strong>1-4</strong> of <strong>24</strong> notifications
      </p>

      <div className="pagination-controls">
        <button disabled>
          <ChevronLeft size={16} />
          Previous
        </button>

        <button className="pagination-active">1</button>
        <button>2</button>
        <button>3</button>

        <button>
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );

}

export default NotificationPagination;