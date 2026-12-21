import type { SettingDef } from "../../core/settings";

export const musicSettings = {
	autoExpand: {
		key: "music.autoExpand.label",
		label: "music.autoExpand.label",
		description: "music.autoExpand.desc",
		default: false,
	},
	// Off: the compact pill keeps the artwork, time and visualizer, without title/artist.
	showTitle: {
		key: "music.showTitle.label",
		label: "music.showTitle.label",
		description: "music.showTitle.desc",
		default: true,
	},
	visualizer: {
		key: "music.visualizer.label",
		label: "music.visualizer.label",
		description: "music.visualizer.desc",
		default: true,
	},
	// Read by the backend too (`smtc.rs`): off means no YouTube lookups at all.
	video: {
		key: "music.video.label",
		label: "music.video.label",
		description: "music.video.desc",
		default: false,
	},
} satisfies Record<string, SettingDef>;
