import axios from "axios";
const apiUrl = import.meta.env.VITE_APP_API_URL;

export const fetchNotificationsRepository = async (query: string = "") => {
  try {
    const res = await axios.get(`${apiUrl}/notification/list?${query}`);
    console.log(res?.data);
    return res?.data;
  } catch (error) {
    console.error("Error fetching notifications:", error);
  }
};

export const markAsReadNotificationRepository = async (ids: number[]) => {
  try {
    const res = await axios.put(`${apiUrl}/notification/mark-multiple-read`, { ids });
    return res?.data;
  } catch (error) {
    console.error("Error marking notification as read:", error);
  }
};
