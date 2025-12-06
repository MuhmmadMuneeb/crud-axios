import React from 'react'
import axios from 'axios'

const api = axios.create({
    baseURL: "https://dummyjson.com"

})

export const getDta = () => {
    return api.get("/posts")
}
export const DeletePost = (id) => {
    return api.delete(`/posts/${id}`)
}
export const AddPost = (postAdd) => {
    return api.post('/posts/add',postAdd)
}




