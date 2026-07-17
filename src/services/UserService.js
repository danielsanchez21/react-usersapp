import axios from "axios"
import { cache } from "react";
import usersApi from "../apis/usersApi";
const base_url = '';


export const findAll = async () => {
    try {
        const response = await usersApi.get(base_url);
        return response;
    } catch (error) {
        console.error(error);
        throw error;
    }
    return null;
}



export const findAllPages = async (page =0) => {
    try {
        const response = await usersApi.get(`${base_url}/page/${page}`);
        return response;
    } catch (error) {
        console.error(error);
        throw error;
    }
    return null;
}
export const save = async ({ username, email, password, admin }) => {
    try {
        return await usersApi.post(base_url, {
            username,
            email,
            password,
            admin,
        });
    } catch (error) {
        throw error;
    }

}

export const update = async ({ id, username, email, admin }) => {
    try {
        return await usersApi.put(`${base_url}/${id}`, {
            username,
            email,
            admin,
            // password: 'nothing',
        });
    } catch (error) {
        throw error;
    }
}

export const remove = async (id) => {
    try {
        await usersApi.delete(`${base_url}/${id}`);
    } catch (error) {
        throw error;
    }
}