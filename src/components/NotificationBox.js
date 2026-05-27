import React, { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";
import "./NotificationBox.css";

function NotificationBox() {
  const { notification } = useContext(NotificationContext);

  if (!notification) return null;

  return (
    <div className={`notification ${notification.type}`}>
      {notification.message}
    </div>
  );
}

export default NotificationBox;
