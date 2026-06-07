import React from "react";
import { Segment, Message } from "semantic-ui-react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HighchartsAccessibility from "highcharts/modules/accessibility";

HighchartsAccessibility(Highcharts);

// Spotify release_date may be "YYYY", "YYYY-MM" or "YYYY-MM-DD". Returns the year
// as a number, or null when missing/unparseable.
function releaseYear(date) {
  if (!date) return null;
  const year = Number(String(date).substring(0, 4));
  return Number.isFinite(year) && year > 0 ? year : null;
}

function buildData(items = []) {
  const data = [];
  items.forEach((item) => {
    const track = item?.track;
    if (!track) return;
    const year = releaseYear(track.album?.release_date);
    if (year === null || typeof track.popularity !== "number") return;
    data.push({
      x: track.popularity,
      y: year,
      custom: { album: track.album?.name, trackName: track.name },
    });
  });
  return data;
}

function Chart({ playlistDetail, name }) {
  const data = buildData(playlistDetail?.items);

  if (data.length === 0) {
    return (
      <Segment>
        <Message info>
          <Message.Header>Nothing to chart</Message.Header>
          <p>This playlist has no tracks with a release date and popularity.</p>
        </Message>
      </Segment>
    );
  }

  const scatterOptions = {
    chart: { type: "scatter", zoomType: "xy" },
    credits: { enabled: false },
    accessibility: {
      description: `Scatter chart of track popularity versus release year${
        name ? ` for the playlist ${name}` : ""
      }.`,
    },
    title: {
      text: name ? `${name} — popularity by year` : "Tracks popularity by year",
      align: "center",
    },
    subtitle: {
      text: `${data.length} dated track${data.length === 1 ? "" : "s"}`,
      align: "center",
    },
    xAxis: {
      floor: 0,
      title: { text: "Popularity" },
      labels: { format: "{value}" },
      startOnTick: true,
      endOnTick: true,
      showLastLabel: true,
    },
    yAxis: {
      allowDecimals: false,
      title: { text: "Year" },
      labels: { format: "{value}" },
    },
    plotOptions: {
      scatter: {
        marker: {
          radius: 3,
          symbol: "circle",
          states: { hover: { enabled: true, lineColor: "rgb(100,100,100)" } },
        },
        jitter: { x: 0.005 },
      },
    },
    tooltip: {
      pointFormat:
        "Popularity: {point.x}<br/>Year: {point.y}<br/>Track: {point.custom.trackName}<br/>Album: {point.custom.album}",
    },
    series: [
      {
        name: "Track",
        id: "track",
        color: "#1db954",
        marker: { symbol: "circle" },
        data,
      },
    ],
  };

  return (
    <Segment>
      <HighchartsReact highcharts={Highcharts} options={scatterOptions} />
    </Segment>
  );
}

export default Chart;
