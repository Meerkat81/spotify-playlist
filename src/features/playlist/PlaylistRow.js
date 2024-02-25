import React from "react";
import { Table, Image } from "semantic-ui-react";
function Playlist({ playlist, onPlayListClick }) {
  // console.log(playlists);
  // if (!playlists) {
  //   return (
  //     <Table.Row>
  //       <Table.Cell>🔎</Table.Cell>
  //       <Table.Cell>👆</Table.Cell>
  //       <Table.Cell>🎶</Table.Cell>
  //     </Table.Row>
  //   );
  // }

  let image = playlist.images[0].url;
  return (
    <Table.Row key={playlist.id} onClick={() => onPlayListClick(playlist.id)}>
      <Table.Cell>
        <Image size="tiny" src={image} atl={playlist.name} />
      </Table.Cell>
      <Table.Cell>{playlist.name}</Table.Cell>
      <Table.Cell>{playlist.tracks.total}</Table.Cell>
    </Table.Row>
  );
}
export default Playlist;
