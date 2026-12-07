import React, { useState } from 'react';
import './CreateNotificationPage.css'
import { createNotification } from '../services/notificationService';
import { useNavigate } from 'react-router-dom';


function CreateNotificationPage() {

    const [formData, setFormData] = useState({
        to: '',
        subject: '',
        body: ''
    });

    const [loading, setLoading] = useState<boolean>(false);

    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await createNotification(formData);

            navigate('/notifications', {
                state: {
                    successMessage: 'Notification queued successfully'
                }
            })

            setFormData({
                to: '',
                subject: '',
                body: '',
            });

        }
        catch (err) {
            console.error('Failed to create notification:', err);
            setError('Failed to create notification. Please try again.');
        }
        finally {
            setLoading(false);
        }

    }


    return (

        <div className="create-notification-page">
            <div className="page-heading">
                <div>
                    <h1>Create Notification</h1>
                    <p>Send a new email notification.</p>
                </div>
            </div>

            <div className="create-notification-card">
                <h2>Notification Details</h2>
                <p className="form-description">
                    Enter the recipient and notification content.
                </p>

                <form className="create-notification-form" onSubmit={handleSubmit}>

                    {error && (
                        <div className="form-error">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="to">Recipient Email</label>
                        <input
                            type="email"
                            id="to"
                            name="to"
                            placeholder="example@email.com"
                            value={formData.to}
                            onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="subject">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            placeholder="Enter notification subject"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="body">Message</label>
                        <textarea
                            id="body"
                            name="body"
                            rows={6}
                            placeholder="Write your notification message..."
                            value={formData.body}
                            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="submit-notification-btn" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Notification'}
                    </button>
                </form>
            </div>
        </div>

    )

}

export default CreateNotificationPage;