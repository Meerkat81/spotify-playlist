import React from "react";
import { Table, Image } from "semantic-ui-react";

function PlaylistRow({ playlist, selected, onPlayListClick, rowHeight }) {
  const image = playlist.images?.[0]?.url;
  const owner = playlist.owner?.display_name;
  const select = () => onPlayListClick(playlist);

  return (
    <Table.Row
      active={selected}
      onClick={select}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={selected}
      style={{ cursor: "pointer", height: rowHeight }}
    >
      <Table.Cell>
        {image ? (
          <Image
            src={image}
            alt={`${playlist.name} cover`}
            style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 4 }}
          />
        ) : null}
      </Table.Cell>
      <Table.Cell>
        <strong>{playlist.name}</strong>
        {owner && (
          <div style={{ color: "rgba(0,0,0,0.5)", fontSize: "0.85em" }}>
            by {owner}
          </div>
        )}
      </Table.Cell>
      <Table.Cell>{playlist.tracks?.total ?? 0}</Table.Cell>
      <Table.Cell>
        {typeof playlist.avgPopularity === "number"
          ? playlist.avgPopularity
          : "—"}
      </Table.Cell>
    </Table.Row>
  );
}

export default PlaylistRow;
