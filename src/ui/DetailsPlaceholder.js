import React from "react";
import { Segment, Header, Icon } from "semantic-ui-react";

function DetailsPlaceholder({ isLoading, icon, text }) {
  return (
    <Segment placeholder loading={isLoading}>
      <Header icon>
        <Icon name={icon} circular />
        <span style={{ color: "green" }}>{text}</span>
      </Header>
    </Segment>
  );
}

export default DetailsPlaceholder;
