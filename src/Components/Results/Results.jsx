import React, { useEffect, useState } from 'react'

function Results() {
    const[results, setResult] = useState([])
    useEffect(() => {

        fetch('/Result.json')
        .then(res => res.json())
        .then((data) => {
            console.log(data)
            setResult(data)
        })

    },[])
  return (
    <div className='p-7 flex flex-wrap gap-4'>

        {results.map((res) => (
            <div key={res.studentId} className='border-2 border-amber-50 w-80 h-auto flex rounded flex-col items-start pl-6' >
            <div className='flex flex-col gap-2 text-white font-bold text-3xl '>
            <h1>Name: {res.name}</h1>
            <h1>Rollno: {res.rollNo}</h1>
            <h1>Semester: {res.semester}</h1>
            </div>

                {res.results.map((result,index) => (
            <div key={index} className='text-white font-semibold pt-10 pb-10 text-2xl'>
                    <h2>Course: {result.course}</h2>
                <p>Marks: {result.marksObtained} / {result.totalMarks}</p>
                <p>Grade: {result.grade}</p>
                <p>GPA: {result.gpa}</p>
                <p>Status: {result.status}</p>
            </div>
            ))}
                

        </div>
      
        ))}

        
    </div>
  )
}

export default Results
