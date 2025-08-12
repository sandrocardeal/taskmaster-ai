import React, { useState, useEffect } from 'react';
import { CheckCircle, X, Info, AlertTriangle, Zap } from 'lucide-react';

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Show welcome notification with new features
    const welcomeNotification = {
      id: Date.now(),
      type: 'success',
      title: '🎉 TaskMaster AI Atualizado!',
      message: 'Novas animações, efeitos visuais e componentes modernos foram aplicados!',
      duration: 8000
    };
    
    addNotification(welcomeNotification);
    
    // Show feature highlights
    setTimeout(() => {
      addNotification({
        id: Date.now() + 1,
        type: 'info',
        title: '✨ Novos Recursos',
        message: 'Animações fluidas, efeitos de vidro, barras de progresso interativas e muito mais!',
        duration: 6000
      });
    }, 2000);
    
    setTimeout(() => {
      addNotification({
        id: Date.now() + 2,
        type: 'warning',
        title: '🚀 Performance Otimizada',
        message: 'Interface mais rápida e responsiva com novos componentes modernos.',
        duration: 5000
      });
    }, 4000);
  }, []);

  const addNotification = (notification) => {
    setNotifications(prev => [...prev, notification]);
    
    if (notification.duration) {
      setTimeout(() => {
        removeNotification(notification.id);
      }, notification.duration);
    }
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'error':
        return <X className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-400" />;
      default:
        return <Zap className="w-5 h-5 text-green-400" />;
    }
  };

  const getNotificationClass = (type) => {
    const baseClass = 'notification show fade-in-up';
    switch (type) {
      case 'success':
        return `${baseClass} success`;
      case 'error':
        return `${baseClass} error`;
      case 'warning':
        return `${baseClass} warning`;
      default:
        return baseClass;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      {notifications.map((notification, index) => (
        <div
          key={notification.id}
          className={getNotificationClass(notification.type)}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              {getNotificationIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-white mb-1">
                {notification.title}
              </h4>
              <p className="text-sm text-gray-300">
                {notification.message}
              </p>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="flex-shrink-0 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {/* Progress bar for timed notifications */}
          {notification.duration && (
            <div className="progress-bar mt-3">
              <div 
                className="progress-bar-fill" 
                style={{
                  width: '100%',
                  animation: `shrink ${notification.duration}ms linear forwards`
                }}
              ></div>
            </div>
          )}
        </div>
      ))}
      
      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export default NotificationSystem;