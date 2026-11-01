export function withWebVersion<T extends { env?: Record<string, string | undefined> }>(config: T): T;
export function viteWebVersion(): any;
export function webVersionHealth(version: string): { version: string; commit: string };
export function stampHtml(html: string, version: string): string;
