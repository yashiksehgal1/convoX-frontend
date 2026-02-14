import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Layout from './pages/Layout';
import Homepage from './pages/Homepage';
import ChildComp from './pages/ChildComp';

const Routing = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Homepage />
        },
        {
          path: 'signup',
          element: <Signup />
        },
        {
          path: 'login',
          element: <Login />
        },
        {
          path: 'childComp',
          element: <ChildComp />
        },
        {
          path: '*',
          element: <h1 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Page Not Found</h1>
        }

      ]
    }
  
  ]);

  return <RouterProvider router={router} />;
};

export default Routing;
