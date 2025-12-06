import React, { useEffect, useState } from 'react'
import { AddPost } from '../api/Api'

const Form = ({ data, setdata, setupdateData, updateData }) => {
    // CREATING NEW STATE TO STORE NEW POST DATA
    const [update, setvalue] = useState({
        title: "",
        body: ""
    })
    useEffect(() => {
        updateData &&
            setvalue({
                title:updateData.title,
                body:updateData.body,
            })
        

    }, [updateData])
    function handleChange(e) {
        const name = e.target.name
        const value = e.target.value
        setvalue((prevs) => {
            return { ...prevs, [name]: value }
        })
        // console.log(update)
    }

    async function addpost() {
        try {
            const newpost = { ...update, userId: 1 }
            const res = await AddPost(newpost)
            if (res.status === 200 || res.status === 201) {
                const postwithId = { ...res.data, id: Date.now() }
                setdata(prev => [...prev, postwithId])
                setvalue({ title: "", body: "" })
                console.log(data)
            } else {
                console.log("error occure ", res.status)
            }
        } catch (error) {
            console.log("error while fetching data", error)
        }

    }
    function handleSubmit(e) {
        e.preventDefault()
        addpost()
    }
    return (
        <form onSubmit={handleSubmit} action="" className='flex justify-center items-center gap-3.5'>
            <input onChange={handleChange} className='w-2xs p-3.5 bg-white shadow-lg ' value={update.title} name="title" type="text" placeholder='Title' />
            <input onChange={handleChange} className='w-2xs p-3.5 bg-white shadow-lg ' value={update.body} name="body" type="text" placeholder='Content' />
            <button className='bg-green-400 py-2.5 px-3.5 cursor-pointer hover:shadow-[4px_3px_20px] hover:shadow-emerald-500 '>Add</button>
        </form>
    )
}

export default Form
