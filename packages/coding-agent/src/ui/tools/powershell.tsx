/** @jsxImportSource @oh-my-pi/pi-tui */
/**
 * `powershell`: a pooled PowerShell host run, presented like `bash` (see
 * {@link shellPresenter}) with PowerShell syntax highlighting and a title
 * that names the edition and a non-default host mode.
 */
import { type ShellConfig, shellPresenter } from "./bash";
import { registerToolPresenter } from "./registry";

/** Shell args of the `powershell` tool. */
export interface PowerShellArgs {
	readonly command?: string;
	readonly cwd?: string;
	readonly timeout?: number;
	readonly host?: "session" | "ephemeral" | "new-session";
	readonly edition?: "pwsh" | "powershell";
}

const config: ShellConfig<PowerShellArgs> = {
	title: args => {
		const name = args?.edition === "powershell" ? "Windows PowerShell" : "PowerShell";
		return args?.host && args.host !== "session" ? `${name} · ${args.host}` : name;
	},
	command: args => args?.command,
	cwd: args => args?.cwd,
	header: false,
	lang: "powershell",
};

export const powershellPresenter = shellPresenter<PowerShellArgs>(config);

registerToolPresenter("powershell", powershellPresenter);
