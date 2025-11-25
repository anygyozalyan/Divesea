import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/Layouts/MainLayout';
import DefaultLayout from './components/Layouts/DefaultLayout';
import Home from './components/Home/Home';
import Discover from './components/Discover/Discover'


const AppRoutes = () => {
    return (
        <Routes>

            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
            </Route>


            <Route element={<DefaultLayout />}>
                <Route path="/discover" element={<Discover />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;