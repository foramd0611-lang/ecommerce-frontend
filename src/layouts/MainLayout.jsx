import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import NotificationStack from "../components/NotificationStack";

function MainLayout() {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <div className="min-h-screen overflow-x-hidden bg-surface text-on-surface">
      <Navbar />
      <NotificationStack />
      <main className={isHomePage ? "w-full" : "app-shell pb-16 pt-6"}>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
