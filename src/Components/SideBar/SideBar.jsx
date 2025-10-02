
import { Link, NavLink } from 'react-router-dom'

function SideBar() {
  
  return (
    <div className="w-64 h-screen bg-blue-950 p-7 sticky top-0">
      <h2 className="text-white text-3xl font-bold mb-6">Student Panel</h2>

      <ul className="space-y-3">
        <li>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `block ml-4 px-4 py-2 rounded text-white text-xl transition ${
                isActive ? "bg-blue-800 font-semibold" : "hover:bg-blue-900"
              }`
            }
          >
            Profile
          </NavLink>
        </li>

       

        <li>
          <NavLink
            to="courses"
            className={({ isActive }) =>
              `block ml-4 px-4 py-2 rounded text-white text-xl transition ${
                isActive ? "bg-blue-800 font-semibold" : "hover:bg-blue-900"
              }`
            }
          >
            Courses
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/attendance"
            className={({ isActive }) =>
              `block ml-4 px-4 py-2 rounded text-white text-xl transition ${
                isActive ? "bg-blue-800 font-semibold" : "hover:bg-blue-900"
              }`
            }
          >
            Attendance
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/results"
            className={({ isActive }) =>
              `block ml-4 px-4 py-2 rounded text-white text-xl transition ${
                isActive ? "bg-blue-800 font-semibold" : "hover:bg-blue-900"
              }`
            }
          >
            Results
          </NavLink>
        </li>

       
      </ul>
    </div>
  );
}

export default SideBar;