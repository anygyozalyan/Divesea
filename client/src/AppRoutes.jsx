import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/Layouts/MainLayout';
import DefaultLayout from './components/Layouts/DefaultLayout';
import Home from './components/Home/Home';


const AppRoutes = () => {
    return (
        <Routes>

            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
            </Route>

        </Routes>
    );
};

export default AppRoutes;