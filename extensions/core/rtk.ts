/**
 * The optional rtk layer: native-first or RTK-first routing to compact output.
 *
 * `rtk rewrite <command>` is the single source of truth for what rtk can take over. Exit 0 and 3
 * mean "rewritten" (3: the host should ask for approval, pi has no such step); 1 means no rewrite
 * and 2 a deny. Native-first skips commands a native compactor handles. File reads are never
 * automatically rewritten (`rtk read` may drop lines, and a read must stay exact).
 */
import { spawnSync } from "node:child_process";
import { handles } from "./compact.ts";
import { hasOperator, stripCd } from "./command.ts";

export type Run = (command: string) => { status: number | null; stdout: string; missing?: boolean };

const spawnRun: Run = (command) => {
	const r = spawnSync("rtk", ["rewrite", command], { encoding: "utf8", timeout: 2000 });
	return { status: r.status, stdout: r.stdout ?? "", missing: (r.error as NodeJS.ErrnoException | undefined)?.code === "ENOENT" };
};

let run: Run = spawnRun;
/** For tests: replace the process runner (no argument restores it). */
export const useRunner = (r: Run = spawnRun): void => {
	run = r;
};

const cache = new Map<string, string | undefined>();
const CACHE_MAX = 500;
let missing = false;

/** The command to run instead of `command`, or undefined to run it as written. */
export function rewrite(command: string, prefer = false): string | undefined {
	if (missing || command.trim() === "" || (!prefer && handles(command))) return undefined;
	// RTK output is not suitable for shell pipelines, redirects or machine-readable consumers.
	if (prefer && (hasOperator(stripCd(command)) || /(?:^|\s)(?:--(?:json(?:=\S*)?|porcelain(?:=\S*)?|format(?:=\S*)?|output(?:=\S*)?|list|files|count|files-with-matches)|-[clq])(?:\s|$)/.test(command))) return undefined;
	if (cache.has(command)) return cache.get(command);
	const r = run(command);
	if (r.missing) {
		missing = true;
		return undefined;
	}
	const out = r.stdout.trim();
	const rewritten = (r.status === 0 || r.status === 3) && out !== "" && out !== command && !/(?:^|[;&|]\s*)rtk\s+read\b/.test(out) ? out : undefined;
	if (cache.size >= CACHE_MAX) cache.clear();
	cache.set(command, rewritten);
	return rewritten;
}

/** For tests: forget what was learned (the cache and a missing binary). */
export function resetRtk(): void {
	cache.clear();
	missing = false;
}

/**
 * `rtk rg -n foo` (typed by the model, or rewritten by another extension) back to `rg -n foo` when a
 * native compactor handles it: the native compactor keeps every fact and saves the full output, and
 * rtk's own format would otherwise pass through unparsed. Undefined when there is nothing to undo.
 */
export function unwrapRtk(command: string): string | undefined {
	const m = /^(\s*cd\s+(?:"[^"]*"|'[^']*'|[^\s;&|]+)\s*(?:&&|;)\s*)?rtk\s+(?=[^\s-])/.exec(command);
	if (!m) return undefined;
	const inner = (m[1] ?? "") + command.slice(m[0].length);
	return handles(inner) ? inner : undefined;
}
