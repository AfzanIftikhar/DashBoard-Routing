import React from 'react'
import { useState, useEffect } from 'react'
function Profile() {
 const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch("/Students.json")
      .then((res) => res.json())
      .then((data) => {
        // Just show the first student for profile
        console.log(data)
        setStudent(data);
      })
      .catch((err) => console.error("Error fetching profile:", err));
  }, []);

  if (!student) {
    return <p className="text-center text-xl text-gray-500">Loading...</p>;
  }

  return (
    
    <div className="flex justify-center flex-wrap gap-2 text-2xl text-white p-6">
        {student.map((s) => (
              <div className="border-2 p-5 rounded-2xl border-amber-200 bg-blue-950">
        <img
          className="rounded mb-4"
          src={s.image}
          width={200}
          height={200}
          alt={s.name}
        />
        <div className='flex flex-col gap-2'>
        <h1 className="font-bold">{s.name}</h1>
        <h1>Roll No: {s.rollNo}</h1>
        </div>

        <div className="mt-4">
          <h2 className="font-semibold">Courses:</h2>
          <ul className="list-disc list-inside text-lg">
            {s.courses?.map((course, index) => (
              <li key={index}>{course}</li>
            ))}
          </ul>
        </div>
      </div>
        ))}
    
    </div>
  );
}

export default Profile;