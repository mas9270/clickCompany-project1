import { createBrowserRouter, } from "react-router";
import { DashboardLayout, HomeLayout, HomePage, DashboardPage, SettingPage } from "../pages"



const router = createBrowserRouter([
    {
        path: "/home",
        Component: HomeLayout,
        children: [
            { index: true, Component: HomePage },
        ],
    },
    {
        path: "/dashboard",
        Component: DashboardLayout,
        children: [
            { index: true, Component: DashboardPage },
            { path: "settings", Component: SettingPage },
        ],
    },

]);

export default router