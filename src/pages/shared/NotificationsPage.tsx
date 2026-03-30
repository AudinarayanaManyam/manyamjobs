import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export function NotificationsPage() {
  const { notifications, markNotificationRead, markAllRead, unreadCount } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? notifications : filter === 'unread' ? notifications.filter(n=>!n.isRead) : notifications.filter(n=>n.type===filter);

  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      <div className="page-header">
        <div><h1 className="page-title">Notifications</h1><p className="page-subtitle">{unreadCount} unread</p></div>
        {unreadCount > 0 && <button onClick={markAllRead} className="btn-secondary btn-sm">Mark all read</button>}
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all','unread','application','interview','billing','ai','system'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn-sm capitalize ${filter===f?'btn-primary':'btn-secondary'}`}>{f}</button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="card p-12 text-center"><div className="text-4xl mb-3">🔕</div><p className="text-gray-500">No notifications</p></div>
        ) : filtered.map(notif => (
          <div key={notif.id} onClick={() => markNotificationRead(notif.id)} className={`card p-4 cursor-pointer hover:shadow-sm transition-all flex items-start gap-3 ${!notif.isRead?'border-brand-200 bg-brand-50/20':''}`}>
            <div className="text-2xl flex-shrink-0">{notif.icon||'🔔'}</div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-${notif.isRead?'medium':'bold'} text-gray-900`}>{notif.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
              <p className="text-xs text-gray-300 mt-1">{new Date(notif.createdAt).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</p>
            </div>
            {!notif.isRead && <div className="w-2.5 h-2.5 bg-brand-500 rounded-full flex-shrink-0 mt-1"/>}
          </div>
        ))}
      </div>
    </div>
  );
}
