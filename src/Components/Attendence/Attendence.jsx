import React, { useEffect, useState } from 'react'

function Attendence() {
    const [attendance , setAttendance] = useState([])
    useEffect(() => {

        fetch('/Attendance.json')
        .then(res => res.json())
        .then((data) => {
            setAttendance(data)
        })

    },[])
  return (
    <div className='p-6 flex flex-col gap-5 text-white'>


    {
        attendance.map((std) => (
            <div key={std.studentId} className=' border-2   flex flex-col  rounded'>
        <div className='flex justify-center gap-10'>
            <h2 className='font-black text-3xl'>Name: {std.name}</h2>
            <h2 className='font-black text-3xl'>RollNo: {std.rollNo}</h2>
        </div>

        <table className='w-full mt-3 text-left table-auto  border-collapse'>
            <thead>
                <tr className='border-b border-gray-50'>
                    <th className='px-4 py-2'>Courses</th>
                    <th className='px-4 py-2'>Present</th>
                    <th className='px-4 py-2'>Total</th>
                    <th className='px-4 py-2'>Attendance</th>
                    
                </tr>

            </thead>
            <tbody>
                {std.attendance.map((att, index) => (
                <tr key={index} className="border-b border-gray-700">
                  <td className="px-3 py-2">{att.course}</td>
                  <td className="px-3 py-2">{att.present}</td>
                  <td className="px-3 py-2">{att.total}</td>
                  <td className="px-3 py-2">{((att.present / att.total) * 100).toFixed(1)}%</td>
                </tr>
                ))}
            </tbody>
        </table>

    </div>
        ))
    }
    

        
    </div>
  )
}

export default Attendence
