export function formatSubtitles(text, {
  format = "srt",
  startOffset = 0,
  captionSeconds = 3,
  gapSeconds = 0
} = {}) {
  const start = Number(startOffset);
  const duration = Number(captionSeconds);
  const gap = Number(gapSeconds);
  if (!Number.isFinite(start) || start < 0 ||
      !Number.isFinite(duration) || duration <= 0 ||
      !Number.isFinite(gap) || gap < 0) {
    throw new RangeError("Subtitle timing values are invalid.");
  }
  if (format !== "srt" && format !== "vtt") throw new TypeError("Unsupported subtitle format.");

  const captions = String(text).split(/\r\n|\r|\n/).map((line) => line.trim()).filter(Boolean);
  const blocks = captions.map((caption, index) => {
    const from = start + index * (duration + gap);
    const to = from + duration;
    const timeRange = `${formatTimestamp(from, format === "srt")} --> ${formatTimestamp(to, format === "srt")}`;
    return format === "srt"
      ? `${index + 1}\n${timeRange}\n${caption}`
      : `${timeRange}\n${caption}`;
  });
  return format === "vtt" ? `WEBVTT\n\n${blocks.join("\n\n")}` : blocks.join("\n\n");
}

export function calculateStreamBudget({
  videoKbps,
  audioKbps,
  reservePercent = 30,
  hours = 1
}) {
  const video = Number(videoKbps);
  const audio = Number(audioKbps);
  const reserve = Number(reservePercent);
  const duration = Number(hours);
  if (!Number.isFinite(video) || video <= 0 ||
      !Number.isFinite(audio) || audio < 0 ||
      !Number.isFinite(reserve) || reserve < 0 || reserve > 200 ||
      !Number.isFinite(duration) || duration < 0) {
    throw new RangeError("Streaming values are invalid.");
  }
  const totalKbps = video + audio;
  return {
    totalKbps,
    uploadMbps: totalKbps * (1 + reserve / 100) / 1000,
    dataGigabytes: totalKbps * 0.00045 * duration
  };
}

function formatTimestamp(seconds, comma) {
  const milliseconds = Math.round(seconds * 1000);
  const hours = Math.floor(milliseconds / 3_600_000);
  const minutes = Math.floor(milliseconds / 60_000) % 60;
  const wholeSeconds = Math.floor(milliseconds / 1000) % 60;
  const fraction = milliseconds % 1000;
  const separator = comma ? "," : ".";
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(wholeSeconds).padStart(2, "0")}${separator}${String(fraction).padStart(3, "0")}`;
}
