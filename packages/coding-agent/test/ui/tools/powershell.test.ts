import { expect, test } from "bun:test";
import { staticEnvironment } from "@oh-my-pi/pi-tui/term/paint";
import { loadThemeSync } from "@oh-my-pi/pi-tui/theme/loader";
import { powershellPresenter } from "../../../src/ui/tools/powershell";
import { ToolCall } from "../../../src/ui/transcript/tool-block";
import { plainToolRows } from "./screens";

/** The card title names the edition and tags a non-default host mode (shown in compact/sidebar views). */
test.each([
	[{ command: "Get-Process" }, "PowerShell"],
	[{ command: "Get-Process", edition: "powershell" as const }, "Windows PowerShell"],
	[{ command: "Get-Process", host: "ephemeral" as const }, "PowerShell · ephemeral"],
	[{ command: "Get-Process", edition: "powershell" as const, host: "new-session" as const }, "Windows PowerShell · new-session"],
])("titles %p as %s", (args, title) => {
	const call = new ToolCall({ id: "ps-1", name: "powershell", presenter: powershellPresenter, args });
	call.updateResult({ content: [{ type: "text", text: "ok" }] }, false);
	const view = call.view();
	expect(view?.head?.title).toBe(title);
});

test("renders the command text in the body", () => {
	const env = staticEnvironment(loadThemeSync("dark"));
	const call = new ToolCall({
		id: "ps-2",
		name: "powershell",
		presenter: powershellPresenter,
		args: { command: "Get-ChildItem -Recurse" },
	});
	call.updateResult({ content: [{ type: "text", text: "listing" }] }, false);
	expect(plainToolRows(call, env).join("\n")).toContain("Get-ChildItem -Recurse");
});
