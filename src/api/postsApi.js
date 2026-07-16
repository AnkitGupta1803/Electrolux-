import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getAllPosts = () => axios.get(`${BASE_URL}/posts`);

export const getPostById = (id) => axios.get(`${BASE_URL}/posts/${id}`);

export const createPost = (data) => axios.post(`${BASE_URL}/posts`, data);

export const updatePost = (id, data) => axios.put(`${BASE_URL}/posts/${id}`, data);

export const deletePost = (id) => axios.delete(`${BASE_URL}/posts/${id}`);