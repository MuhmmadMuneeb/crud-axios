import React, { useEffect, useState } from 'react'
import { DeletePost, getDta } from '../api/Api'
import Form from './Form'

const Posts = () => {
    const [data, setdata] = useState([])
    const [updateData, setupdateData] = useState([])

    async function response() {
        try {
            const res = await getDta()
            if (res.status === 200) {
                setdata(res.data.posts)

            }
        } catch (error) {
            console.error("Delete failed:", error.response?.data || error.message)
        }

    }
    useEffect(() => {
        response()
    }, [])

    async function handleDelete(id) {
        try {
            const res = await DeletePost(id)
            if (res.status === 200) {
                const updatedPost = data.filter((post) => { return post.id !== id })
                setdata(updatedPost)
            }

        } catch (error) {
            console.log("error", error)
        }
    }

    function editPost(post) {
        return setupdateData(post)
    }

    return (
        <>
            <section className=' mb-2.5 bg-gray-700 p-3.5 '>
                <Form data={data} setdata={setdata} setupdateData={setupdateData} updateData={updateData} />
            </section>
            <section>

                <ul>
                    {data.map((post) => {
                        const { title, id, body } = post
                        return (<li
                            key={id}
                            className="border p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 bg-white mb-4"
                        >
                            <p>{id}</p>
                            <p className="text-xl font-semibold text-gray-800 mb-2">{title}</p>
                            <p className="text-gray-600 mb-4">{body}</p>

                            <div className="flex gap-3">
                                <button onClick={()=>editPost(post)} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(id)} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
                                    Delete
                                </button>
                            </div>
                        </li>)
                    })}
                </ul>

            </section>
        </>
    )
}

export default Posts
