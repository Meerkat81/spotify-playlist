import React from "react";
import { Table, Pagination } from "semantic-ui-react";

function PlayListTablePagination({ activePage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <Table.Row>
      <Table.HeaderCell colSpan="3" textAlign="right">
        <Pagination
          activePage={activePage}
          totalPages={totalPages}
          siblingRange={1}
          boundaryRange={0}
          ellipsisItem={null}
          firstItem={null}
          lastItem={null}
          onPageChange={(e, d) => onPageChange(d.activePage)}
        />
      </Table.HeaderCell>
    </Table.Row>
  );
}

export default PlayListTablePagination;
