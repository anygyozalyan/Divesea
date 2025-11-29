import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import MainLayout from './components/Layouts/MainLayout';
import DefaultLayout from './components/Layouts/DefaultLayout';
import Home from './components/Home/Home';
import Discover from './components/Discover/Discover';
import Creators from './components/Creators/Creators';
import Sell from './components/Sell/Sell';
import Stats from './components/Stats/Stats';
import Wallet from './components/Wallet/Wallet';

import AnimatedPage from "./components/AnimatedRoutes/AnimatedPage";

const AppRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>

                <Route element={<MainLayout />}>
                    <Route index element={<AnimatedPage><Home /></AnimatedPage>} />
                </Route>

                <Route element={<DefaultLayout />}>
                    <Route path="/discover" element={<AnimatedPage><Discover /></AnimatedPage>} />
                    <Route path="/creators" element={<AnimatedPage><Creators /></AnimatedPage>} />
                    <Route path="/sell" element={<AnimatedPage><Sell /></AnimatedPage>} />
                    <Route path="/stats" element={<AnimatedPage><Stats /></AnimatedPage>} />
                </Route>

                <Route path="/wallet" element={<AnimatedPage><Wallet /></AnimatedPage>} />

            </Routes>
        </AnimatePresence>
    );
};

export default AppRoutes;