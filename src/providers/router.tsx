import { createBrowserRouter } from 'react-router-dom';
//import { Homepage }from '@/components/Home/HomePage';
import {LoginPage} from '../components/login/Login';


export const router = createBrowserRouter([

    {path: '/login', element: <LoginPage />},


]);