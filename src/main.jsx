import { Children, Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import MainLayout from './Layouts/MainLayout.jsx';
import userDetail from './Components/userDetail.jsx';
import Users from './Components/Users.jsx';
import UpdateUser from './Components/UpdateUser.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {index: true, Component: App},
      {
        path: "users",
        loader: () => fetch("http://localhost:1000/users"),
        Component: Users,
      },
      {
        path: 'users/:id',
        loader: ({params}) => fetch(`http://localhost:1000/users/${params.id }`),
        Component: userDetail,
      },
      {
        path: '/update/:id',
        loader: ({params}) => fetch(`http://localhost:1000/users/${params.id }`),
        Component: UpdateUser,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />,
  </StrictMode>,
)
