import { useEffect, useState } from "react";
import axios from "axios";

function Notification() {

    const [notifications, setNotifications] = useState([]);

    const userId = localStorage.getItem("userId");

    async function loadNotifications() {

        try {

            const response = await axios.get(
                `http://localhost:8080/api/notifications/${userId}`
            );

            setNotifications(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    useEffect(() => {

        loadNotifications();

    }, []);

    async function markAsRead(notificationId) {

    await axios.put(
        `http://localhost:8080/api/notifications/read/${notificationId}`
    );

    loadNotifications();

}
return (

    <>
        <h2 style={{ textAlign: "center" }}>Notifications</h2>

        <table
            style={{
                width: "90%",
                margin: "20px auto",
                borderCollapse: "collapse",
                textAlign: "center"
            }}
        >

            <thead>
                    <tr>
                
                    <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                        Title
                    </th>

                    <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                        Message
                    </th>

                    <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                        Status
                    </th>

                    <th style={{ padding: "12px", border: "1px solid #ddd" }}>
                        Date
                    </th>

                </tr>

            </thead>

            <tbody>

                {
                    notifications.map(notification => (

                        <tr  key={notification.notificationId}
                   onClick={() => markAsRead(notification.notificationId)}
                   style={{ cursor: "pointer" }}>

                            <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                {notification.title}
                            </td>

                            <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                {notification.message}
                            </td>

                            <td
                                style={{
                                    padding: "10px",
                                    border: "1px solid #ddd",
                                    color: notification.read ? "green" : "red",
                                    fontWeight: "bold"
                                }}
                            >
                                {notification.read ? "Read" : "Unread"}
                            </td>

                            <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                                {new Date(notification.createdAt).toLocaleString()}
                            </td>

                        </tr>

                    ))
                }

            </tbody>

        </table>

    </>

);
   
}

export default Notification;