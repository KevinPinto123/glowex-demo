import { useState, useEffect } from 'react';
import { Bell, X, MessageCircle, Calendar, Users, Video, CheckCircle } from 'lucide-react';

type NotificationType = 'message' | 'mentoring' | 'match' | 'comment' | 'event';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'message',
      title: 'Nuevo mensaje',
      message: 'Roberto te envió un mensaje',
      read: false,
      createdAt: '2024-01-20T10:30:00Z',
      actionUrl: '/chat'
    },
    {
      id: '2',
      type: 'mentoring',
      title: 'Recordatorio de mentoría',
      message: 'Tu sesión con Mónica es mañana a las 14:00',
      read: false,
      createdAt: '2024-01-20T09:00:00Z',
      actionUrl: '/mentoring'
    },
    {
      id: '3',
      type: 'match',
      title: 'Nuevo match',
      message: 'Encontramos un mentor perfecto para ti: Dr. Carlos',
      read: true,
      createdAt: '2024-01-19T15:20:00Z',
      actionUrl: '/mentors'
    },
    {
      id: '4',
      type: 'comment',
      title: 'Nuevo comentario',
      message: 'Alguien comentó en el video que guardaste',
      read: true,
      createdAt: '2024-01-19T12:00:00Z',
      actionUrl: '/feed'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case 'message':
        return <MessageCircle className="w-5 h-5" />;
      case 'mentoring':
        return <Calendar className="w-5 h-5" />;
      case 'match':
        return <Users className="w-5 h-5" />;
      case 'comment':
        return <Video className="w-5 h-5" />;
      case 'event':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: NotificationType) => {
    switch (type) {
      case 'message':
        return 'bg-blue-100 text-blue-600';
      case 'mentoring':
        return 'bg-purple-100 text-purple-600';
      case 'match':
        return 'bg-green-100 text-green-600';
      case 'comment':
        return 'bg-pink-100 text-pink-600';
      case 'event':
        return 'bg-yellow-100 text-yellow-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Ahora';
    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours} h`;
    if (days < 7) return `Hace ${days} días`;
    return date.toLocaleDateString('es-ES');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bell className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-semibold text-primary">Notificaciones</h1>
          {unreadCount > 0 && (
            <span className="px-3 py-1 bg-pink-500 text-white rounded-full text-sm font-medium">
              {unreadCount} nuevas
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button 
            onClick={markAllAsRead}
            className="btn-secondary text-sm"
          >
            Marcar todas como leídas
          </button>
        )}
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 text-lg">No tienes notificaciones</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map(notification => (
            <div
              key={notification.id}
              className={`card cursor-pointer hover:shadow-md transition-shadow ${
                !notification.read ? 'border-l-4 border-purple-500 bg-purple-50/30' : ''
              }`}
              onClick={() => {
                markAsRead(notification.id);
                if (notification.actionUrl) {
                  // Navigate to action URL
                  console.log('Navigate to:', notification.actionUrl);
                }
              }}
            >
              <div className="p-4 flex items-start gap-4">
                <div className={`p-2 rounded-lg ${getNotificationColor(notification.type)}`}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {notification.title}
                      </h3>
                      <p className="text-sm text-gray-600">{notification.message}</p>
                    </div>
                    {!notification.read && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markAsRead(notification.id);
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    {formatTime(notification.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

