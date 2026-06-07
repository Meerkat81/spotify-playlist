import React from "react";
import { Message } from "semantic-ui-react";

function ErrorMessage({ message }) {
  return (
    <Message negative>
      <Message.Header>Something went wrong</Message.Header>
      {message && <p>{message}</p>}
    </Message>
  );
}

export default ErrorMessage;
