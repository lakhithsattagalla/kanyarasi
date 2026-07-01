import { useEffect, useState } from 'react';
import axios from 'axios';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const token = localStorage.getItem('token');

  const fetchNotifications = async () => {
    try {
      const res = await axios.get('/api/data/notifications', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(res.data.notifications || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    try {
      await axios.put(
        `/api/data/notifications/${id}/read`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchNotifications();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">Notifications</h1>
        <p className="mt-3 text-slate-600">Review alerts for appointment scheduling, medicine reminders, and health updates.</p>
      </section>

      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft">
        {notifications.length ? (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification._id}
                className={`rounded-3xl border p-5 ${notification.read ? 'border-slate-200 bg-slate-50' : 'border-brand-500 bg-brand-50'}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{notification.title}</h3>
                    <p className="text-sm text-slate-600">{notification.message}</p>
                  </div>
                  {!notification.read ? (
                    <button
                      onClick={() => markRead(notification._id)}
                      className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Mark read
                    </button>
                  ) : null}
                </div>
                <div className="mt-2 text-sm text-slate-500">{new Date(notification.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-slate-500">No notifications available yet.</div>
        )}
      </section>
    </div>
  );
};

export default NotificationsPage;
