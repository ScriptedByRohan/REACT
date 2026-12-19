import axios from "axios";
const API_URL = "ttps://jsonplaceholder.typicode.com";
export const getUsers = async() => {
    const response = await axios.get(`${API_URL}/users`);
    return response.data;
};

export const createUser = async(userData) => {
    const response = await axios.post(
        `${API_URL}/users`,userData
    );
    return response.data;
};

export const updateUser = async(id , userData) => {
    const response = await axios.put(
        `${API_URL}/users/${id}`,userData
    );
    return response.data;
};

export const removeUser = async (id) => {
    const response = await axios.delete(
        `${API_URL}/users/${id}`
    );
    return response.data;
}