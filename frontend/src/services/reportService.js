import api from "./api";

export const getCategoryReport = async (userId) => {
    const response = await api.get(`/reports/category/${userId}`);
    return response.data;
};

export const getMonthlyReport = async (userId, month, year) => {
    const response = await api.get("/reports/monthly", {
        params: {
            userId,
            month,
            year
        }
    });

    return response.data;
};