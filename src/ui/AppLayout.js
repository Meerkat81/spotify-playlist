import React from "react";
import { Outlet } from "react-router-dom";
import { Container } from "semantic-ui-react";
import Header from "./Header";
function AppLayout() {
  return (
    <>
      <Header />
      <Container style={{ marginTop: "7em" }}>
        <Outlet />
      </Container>
    </>
  );
}

export default AppLayout;
