import React from "react";
import Navbar from "./Navbar";
import NavPage from "./NavPage";
import Sidebar from "./Sidebar";
import styles from "./MainPage.module.css";

const MainPage = () => {
  return (
    <div className={styles.layoutContainer}>
      {/* heading section */}
      <section className={styles.navbarWrapper}>
        <Navbar />
      </section>

      {/* sidebar and content section */}
      <section className={styles.mainBody}>
        <div className={styles.sidebarWrapper}>
          <Sidebar />
        </div>

        <div className={styles.contentWrapper}>
          <NavPage />
        </div>
      </section>
    </div>
  );
};

export default MainPage;
