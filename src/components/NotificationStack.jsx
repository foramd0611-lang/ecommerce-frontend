import { useEffect } from "react";
import { useShop } from "../context/ShopContext";

const typeStyles = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-950",
  error: "border-rose-200 bg-rose-50 text-rose-950",
  info: "border-slate-200 bg-white text-slate-950",
};

function NotificationToast({ notification, onClose }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onClose(notification.id), 4200);
    return () => window.clearTimeout(timer);
  }, [notification.id, onClose]);

  return (
    <article
      className={`rounded-3xl border p-4 shadow-xl backdrop-blur-md transition ${
        typeStyles[notification.type] || typeStyles.info
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em]">
            {notification.title}
          </h3>
          {notification.message ? (
            <p className="mt-2 text-sm leading-6 text-current/80">
              {notification.message}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => onClose(notification.id)}
          className="rounded-full px-2 py-1 text-lg leading-none text-current/60 transition hover:bg-black/5 hover:text-current"
          aria-label="Dismiss notification"
        >
          ×
        </button>
      </div>
    </article>
  );
}

function NotificationStack() {
  const { notifications, dismissNotification } = useShop();

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-60 flex w-[min(100vw-2rem,22rem)] flex-col gap-3 sm:right-6 sm:top-24">
      {notifications.map((notification) => (
        <div key={notification.id} className="pointer-events-auto">
          <NotificationToast
            notification={notification}
            onClose={dismissNotification}
          />
        </div>
      ))}
    </div>
  );
}

export default NotificationStack;
