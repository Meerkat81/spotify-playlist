import React from "react";
import { Segment, Header, Icon } from "semantic-ui-react";

function DetailsPlaceholder({ isLoading, icon = "info circle", text }) {
  return (
    <Segment placeholder loading={isLoading} textAlign="center">
      <Header icon>
        <Icon name={icon} />
        {text}
      </Header>
    </Segment>
  );
}

export default DetailsPlaceholder;
