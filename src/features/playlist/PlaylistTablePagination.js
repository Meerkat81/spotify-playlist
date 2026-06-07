import React from "react";
import { Table, Button } from "semantic-ui-react";

// Compact prev / "Page X of N" / next control. Fixed footprint so it doesn't grow
// or shift the layout as you page through results.
function PlayListTablePagination({ activePage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <Table.Row>
      <Table.HeaderCell colSpan="3" textAlign="right">
        <div
          style={{ display: "inline-flex", alignItems: "center", gap: "0.75em" }}
        >
          <Button
            size="small"
            icon="chevron left"
            circular
            disabled={activePage <= 1}
            onClick={() => onPageChange(activePage - 1)}
            aria-label="Previous page"
          />
          <span style={{ minWidth: "6em", textAlign: "center" }}>
            Page {activePage} of {totalPages}
          </span>
          <Button
            size="small"
            icon="chevron right"
            circular
            disabled={activePage >= totalPages}
            onClick={() => onPageChange(activePage + 1)}
            aria-label="Next page"
          />
        </div>
      </Table.HeaderCell>
    </Table.Row>
  );
}

export default PlayListTablePagination;
