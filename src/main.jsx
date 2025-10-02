import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import SideBar from './Components/SideBar/SideBar.jsx'
import Profile from './Components/SideBar/Profile/Profile.jsx'
import Courses from './Components/Courses/Courses.jsx'
import Attendence from './Components/Attendence/Attendence.jsx'
import Results from './Components/Results/Results.jsx'


const router = createBrowserRouter([
  {
    path:"/",
    element: <Layout/>,
    children:[
      {
        path:'Profile',
        element:<Profile/>
      },
      {
        path:'Courses',
        element:<Courses/>

      },
      {
        path:'Attendance',
        element:<Attendence/>

      },
      {
        path:'results',
        element:<Results/>
      }
      
    ]  
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <RouterProvider router={router}/>
  </StrictMode>,
)
