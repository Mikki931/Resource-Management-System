import { Outlet, useOutletContext } from "react-router-dom";
import SideBar from "./components/SideBar";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Layout() {
  const { user } = useOutletContext() || {};

  return (
    <div className="layout">
      <SideBar user={user} />

      <div className="main-area">
        <Header user={user} />
        <div className="content content-wrapper">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
}
