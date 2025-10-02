import React, { useEffect, useState } from 'react'

function Courses() {
    const[data,setData]= useState([])
    useEffect(() => {
        fetch('Courses.json')
        .then(res => res.json())
        .then((data) => {
            setData(data)
        })
    },[])
  return (
    <div>
        <div className='flex gap-2 flex-wrap text-white justify-center '>
            {data.map((c) => (
                <div key={c.id} className='w-60 border-2 flex flex-col border-amber-50 p-5 rounded border-solid'>
                <img width={200} height={200} className='rounded'
                 src={c.image}
                  alt={c.title} />
                    <div className='flex flex-col justify-center items-center'>
                        <h1 className='font-bold text-3xl'>{c.title}</h1>

                        <h2 className='font-black'>{c.code}</h2>
                        <p>{c.description}</p>
                    </div>                

            </div>
            ))}
            
        </div>
      
    </div>
  )
}

export default Courses
