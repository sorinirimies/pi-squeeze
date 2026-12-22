/** `/squeeze ...`: parsing and argument completion. Pure: the handler in squeeze.ts acts on the result. */
import { KINDS, type Kind } from "../core/compact.ts";
import { RTK_MODES, type RtkMode } from "../core/config.ts";

export type Command =
	| { kind: "status" }
	| { kind: "on" }
	| { kind: "off" }
	| { kind: "compactor"; compactor: Kind; on: boolean }
	| { kind: "rtk"; mode: RtkMode }
	| { kind: "min"; chars: number }
	| { kind: "invalid"; message: string };


export const USAGE = `Usage: /squeeze [status] · on · off · ${KINDS.join("|")} <on|off> · rtk <native|prefer|off> · min <chars>`;

export function parseCommand(args: string | undefined): Command {
	const [cmd, p1] = (args ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
	switch (cmd) {
		case undefined:
		case "status":
			return { kind: "status" };
		case "on":
		case "enable":
			return { kind: "on" };
		case "off":
		case "disable":
			return { kind: "off" };
		case "min": {
			const n = Number(p1);
			return Number.isInteger(n) && n >= 100 && n <= 1_000_000
				? { kind: "min", chars: n }
				: { kind: "invalid", message: "Usage: /squeeze min <chars> (100 to 1000000)" };
		}
		case "rtk": {
			const mode = p1 === "on" ? "prefer" : RTK_MODES.find((m) => m === p1);
			return mode ? { kind: "rtk", mode } : { kind: "invalid", message: "Usage: /squeeze rtk <native|prefer|off> (on = native)" };
		}
		default:
			if ((KINDS as readonly string[]).includes(cmd)) {
				return p1 === "on" || p1 === "off"
					? { kind: "compactor", compactor: cmd as Kind, on: p1 === "on" }
					: { kind: "invalid", message: `Usage: /squeeze ${cmd} <on|off>` };
			}
			return { kind: "invalid", message: `Unknown option "${cmd}". ${USAGE}` };
	}
}

export interface CompletionItem {
	value: string;
	/** Required by pi: it calls `label.endsWith(...)` when applying a completion. */
	label: string;
	description?: string;
}

const TOP_LEVEL: CompletionItem[] = [
	{ value: "status", label: "status", description: "Show the settings and the savings" },
	{ value: "on", label: "on", description: "Turn pi-squeeze on" },
	{ value: "off", label: "off", description: "Turn it off (nothing is compacted)" },
	{ value: "search ", label: "search", description: "rg / grep results grouped by file (on or off)" },
	{ value: "paths ", label: "paths", description: "fd / find results grouped by directory (on or off)" },
	{ value: "listing ", label: "listing", description: "lsd / eza -l listings (on or off)" },
	{ value: "diff ", label: "diff", description: "git diff with trimmed context (on or off)" },
	{ value: "tests ", label: "tests", description: "cargo test without build noise and passing tests (on or off)" },
	{ value: "git ", label: "git", description: "git status, log, show and blame, shorter (on or off)" },
	{ value: "build ", label: "build", description: "cargo build/clippy/audit, tsc and gradle, errors kept and warnings grouped (on or off)" },
	{ value: "tree ", label: "tree", description: "cargo tree, tree and eza --tree cut below a depth (on or off)" },
	{ value: "generic ", label: "generic", description: "ANSI codes, progress frames and repeated lines in any output (on or off)" },
	{ value: "rtk ", label: "rtk", description: "Choose native-first, RTK-first, or off" },
	{ value: "min ", label: "min", description: "Smallest output to compact, in characters" },
];

/** `prefix` is the whole argument text typed so far (pi replaces it with `value`). */
export function completions(prefix: string): CompletionItem[] | null {
	const text = (prefix ?? "").toLowerCase().replace(/^\s+/, "");
	const kind = [...KINDS, "rtk"].find((k) => text.startsWith(`${k} `));
	const pool: CompletionItem[] = kind === "rtk"
		? [...RTK_MODES, "on"].map((mode) => ({ value: `rtk ${mode}`, label: mode }))
		: kind
		? [
				{ value: `${kind} on`, label: "on", description: `Compact ${kind} output` },
				{ value: `${kind} off`, label: "off", description: `Leave ${kind} output alone` },
			]
		: TOP_LEVEL;
	const out = pool.filter((i) => i.value.startsWith(text));
	return out.length > 0 ? out : null;
}
