function getTopNotifications(notifications, limit = 10) {

    const weights = {
        placement: 10,
        result: 7,
        event: 5
    };

    notifications.forEach(notification => {

        const weight =
            weights[notification.type.toLowerCase()] || 1;

        const ageHours =
            (Date.now() - new Date(notification.createdAt))
            / (1000 * 60 * 60);

        notification.score =
            weight + (100 / (ageHours + 1));
    });

    notifications.sort((a, b) => b.score - a.score);

    return notifications.slice(0, limit);
}

const notifications = [
    {
        id: 1,
        type: "placement",
        createdAt: "2026-07-01T08:00:00"
    },
    {
        id: 2,
        type: "event",
        createdAt: "2026-07-01T10:00:00"
    },
    {
        id: 3,
        type: "result",
        createdAt: "2026-07-01T09:00:00"
    },
    {
        id: 4,
        type: "placement",
        createdAt: "2026-07-01T11:00:00"
    }
];

const topNotifications = getTopNotifications(notifications);

console.log("Top Priority Notifications:");
console.log(topNotifications);