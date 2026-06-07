import React from "react";
import { Link } from "react-router-dom";
import { Container, Header, Icon, Button } from "semantic-ui-react";

function PageNotFound() {
  return (
    <Container textAlign="center" style={{ marginTop: "5em" }}>
      <Header icon>
        <Icon name="search" />
        Page not found
        <Header.Subheader>
          We couldn’t find what you were looking for.
        </Header.Subheader>
      </Header>
      <Button as={Link} to="/" primary>
        Back to search
      </Button>
    </Container>
  );
}

export default PageNotFound;
