import React from "react";
import { Grid, GridColumn } from "semantic-ui-react";
function Dashboard() {
  return (
    <Grid>
      <GridColumn width={8}>Search Artist</GridColumn>
      <GridColumn width={4}>Search Artist</GridColumn>
    </Grid>
  );
}

export default Dashboard;
