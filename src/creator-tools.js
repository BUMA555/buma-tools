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

export function extractSubtitleText(text) {
  const lines = String(text).replace(/^\uFEFF/, "").split(/\r\n|\r|\n/);
  const output = [];
  let skipBlock = false;

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim();
    if (!line) {
      skipBlock = false;
      continue;
    }
    if (/^(?:NOTE|STYLE|REGION)(?:\s|$)/i.test(line)) {
      skipBlock = true;
      continue;
    }
    if (skipBlock || /^(?:WEBVTT|Kind:|Language:)/i.test(line) || isSubtitleTimeRange(line)) continue;
    if (isSubtitleTimeRange(lines[index + 1]?.trim() ?? "")) continue;

    const withSpeakers = line.replace(/<v(?:\.[\w-]+)?\s+([^>]+)>/gi, "$1: ");
    const withoutMarkup = withSpeakers.replace(/<[^>]*>/g, "");
    const clean = decodeCaptionEntities(withoutMarkup).replace(/[ \t]+/g, " ").trim();
    if (clean) output.push(clean);
  }

  return output.join("\n");
}

export function formatShortVideoCopy({
  title = "",
  body = "",
  hashtags = "",
  platform = "general",
  labels = {}
} = {}) {
  const cleanTitle = String(title).trim();
  const cleanBody = String(body).trim();
  const cleanTags = String(hashtags)
    .split(/[\s,，、;；]+/u)
    .map((tag) => tag.replace(/^#+/u, "").trim())
    .filter(Boolean)
    .map((tag) => `#${tag}`)
    .join(" ");

  if (!cleanTitle && !cleanBody && !cleanTags) throw new RangeError("Post copy is empty.");
  if (!["general", "tiktok", "instagram", "youtube", "douyin", "kuaishou"].includes(platform)) {
    throw new TypeError("Unsupported platform layout.");
  }

  if (platform === "youtube") {
    return [
      cleanTitle && `${labels.title ?? "Title"}: ${cleanTitle}`,
      cleanBody && `${labels.description ?? "Description"}:\n${cleanBody}`,
      cleanTags
    ].filter(Boolean).join("\n\n");
  }
  const caption = [cleanTitle, cleanBody].filter(Boolean).join("\n");
  return [caption, cleanTags].filter(Boolean).join("\n\n");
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

function isSubtitleTimeRange(line) {
  return /^(?:(?:\d{2,}:)?\d{2}:)?\d{2}[.,]\d{3}\s*-->\s*(?:(?:\d{2,}:)?\d{2}:)?\d{2}[.,]\d{3}(?:\s+.*)?$/u.test(line);
}

function decodeCaptionEntities(text) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return text.replace(/&(#(?:x[\da-f]+|\d+)|amp|lt|gt|quot|apos|nbsp);/giu, (entity, value) => {
    if (!value.startsWith("#")) return named[value.toLowerCase()] ?? entity;
    const hexadecimal = value[1]?.toLowerCase() === "x";
    const point = Number.parseInt(value.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10);
    if (!Number.isInteger(point) || point < 0 || point > 0x10ffff ||
        (point >= 0xd800 && point <= 0xdfff)) return entity;
    return String.fromCodePoint(point);
  });
}
