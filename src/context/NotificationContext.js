import React, { createContext, useState } from "react";

export const NotificationContext = createContext({
  notification: null,
  showNotification: () => { }
});

export function NotificationProvider({ children }) {
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });

    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <NotificationContext.Provider
      value={{ notification, showNotification }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
