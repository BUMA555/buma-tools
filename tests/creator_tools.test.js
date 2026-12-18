import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateStreamBudget,
  extractSubtitleText,
  formatShortVideoCopy,
  formatSubtitles
} from "../src/creator-tools.js";

test("extracts plain text from SRT and decodes caption markup", () => {
  assert.equal(
    extractSubtitleText(
      "1\n00:00:01,000 --> 00:00:02,000\n<i>Hello &amp; welcome</i>\n\n2\n00:00:02,000 --> 00:00:03,000\n<b>第二行</b>"
    ),
    "Hello & welcome\n第二行"
  );
});

test("extracts WebVTT cues, preserves speakers, and skips metadata blocks", () => {
  assert.equal(
    extractSubtitleText(
      "WEBVTT\n\nNOTE generated captions\nmetadata ignored\n\ncue-a\n00:01.000 --> 00:03.000 align:start\n<v Ada>Speech &lt;words&gt;</v>\n\n00:03.000 --> 00:04.000\nNext cue"
    ),
    "Ada: Speech <words>\nNext cue"
  );
});

test("keeps ordinary transcript lines and removes a UTF-8 byte-order mark", () => {
  assert.equal(extractSubtitleText("\uFEFFFirst line\nSecond line"), "First line\nSecond line");
});

test("formats general and YouTube Shorts copy with normalized hashtags", () => {
  assert.equal(
    formatShortVideoCopy({
      title: "A title",
      body: "A short description",
      hashtags: "#video, creator",
      platform: "instagram"
    }),
    "A title\nA short description\n\n#video #creator"
  );
  assert.equal(
    formatShortVideoCopy({
      title: "A title",
      body: "A short description",
      hashtags: "shorts",
      platform: "youtube",
      labels: { title: "Title", description: "Description" }
    }),
    "Title: A title\n\nDescription:\nA short description\n\n#shorts"
  );
});

test("rejects empty short-video copy and unsupported layouts", () => {
  assert.throws(() => formatShortVideoCopy(), RangeError);
  assert.throws(() => formatShortVideoCopy({ body: "Post", platform: "other" }), TypeError);
});

test("creates ordered SRT captions and skips empty lines", () => {
  assert.equal(
    formatSubtitles("First line\n\nSecond line", {
      startOffset: 1.25,
      captionSeconds: 2,
      gapSeconds: 0.5
    }),
    "1\n00:00:01,250 --> 00:00:03,250\nFirst line\n\n2\n00:00:03,750 --> 00:00:05,750\nSecond line"
  );
});

test("creates WebVTT timestamps with a header", () => {
  assert.equal(
    formatSubtitles("Hello", { format: "vtt", startOffset: 0, captionSeconds: 3 }),
    "WEBVTT\n\n00:00:00.000 --> 00:00:03.000\nHello"
  );
});

test("supports durations beyond one hour", () => {
  assert.match(
    formatSubtitles("Late caption", { startOffset: 3600, captionSeconds: 1 }),
    /01:00:00,000 --> 01:00:01,000/
  );
});

test("rejects invalid caption timing and output formats", () => {
  assert.throws(() => formatSubtitles("line", { captionSeconds: 0 }), RangeError);
  assert.throws(() => formatSubtitles("line", { gapSeconds: -1 }), RangeError);
  assert.throws(() => formatSubtitles("line", { format: "txt" }), TypeError);
});

test("estimates bitrate headroom and decimal GB usage", () => {
  assert.deepEqual(
    calculateStreamBudget({ videoKbps: 6000, audioKbps: 160, reservePercent: 30, hours: 1 }),
    { totalKbps: 6160, uploadMbps: 8.008, dataGigabytes: 2.772 }
  );
});

test("upload reserve changes the target but not media data usage", () => {
  const base = calculateStreamBudget({ videoKbps: 4500, audioKbps: 128, reservePercent: 0, hours: 2 });
  const buffered = calculateStreamBudget({ videoKbps: 4500, audioKbps: 128, reservePercent: 50, hours: 2 });
  assert.equal(buffered.dataGigabytes, base.dataGigabytes);
  assert.equal(buffered.uploadMbps, base.uploadMbps * 1.5);
});

test("rejects invalid streaming inputs", () => {
  assert.throws(() => calculateStreamBudget({ videoKbps: 0, audioKbps: 128 }), RangeError);
  assert.throws(() => calculateStreamBudget({ videoKbps: 1000, audioKbps: -1 }), RangeError);
  assert.throws(() => calculateStreamBudget({ videoKbps: 1000, audioKbps: 128, reservePercent: 201 }), RangeError);
});
