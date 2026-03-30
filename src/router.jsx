import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import Users from './pages/Users/Users';
import Groups from './pages/Groups/Groups';

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "users",
                element: <Users />
            },
            {
                path: "groups",
                element: <Groups />
            },
            {
                path: "*",
                element: <>404: Страница не найдена</>
            }
        ]
    }
]);