import { Plus, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import './QuickActions.css';

function QuickActions() {

    const navigate = useNavigate();

    return (
        <section className="quick-actions">
            <div>
                <h2>Quick Actions</h2>
                <p>Manage your notifications quickly.</p>
            </div>

            <button
                className="create-notification-button"
                onClick={() => navigate('/notifications/create')}
            >
                <Plus size={18} />
                Create Notification
                <Send size={16} />
            </button>
        </section>
    );

}

export default QuickActions;