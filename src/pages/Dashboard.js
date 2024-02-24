import React from "react";
import { Grid, GridColumn } from "semantic-ui-react";
import DetailsPlaceholder from "../ui/DetailsPlaceholder";
import PlayListTable from "../features/playlist/PlayListTable";
function Dashboard() {
  return (
    <Grid>
      <GridColumn width={8}>
        <PlayListTable />
      </GridColumn>
      <GridColumn width={4}>
        <DetailsPlaceholder
          isLoading={false}
          icon="info circle"
          text=" Select a playlist to the left to see details"
        />
      </GridColumn>
    </Grid>
  );
}

export default Dashboard;
