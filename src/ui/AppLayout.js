import React from "react";
import { Outlet } from "react-router-dom";
import { Container } from "semantic-ui-react";
import Header from "./Header";
import Footer from "./Footer";
import DemoBanner from "./DemoBanner";

function AppLayout() {
  return (
    <>
      <Header />
      <Container style={{ marginTop: "2em", minHeight: "70vh" }}>
        <DemoBanner />
        <Outlet />
      </Container>
      <Footer />
    </>
  );
}

export default AppLayout;
