/** @format */

const JOSHUA_HUANG_NAMES = ["Joshua Huang", "Josh Huang"] as const;

export function canonicalAuthorName(name: string): string {
	const normalized = name.trim().toLowerCase();
	return JOSHUA_HUANG_NAMES.some(alias => alias.toLowerCase() === normalized) ? JOSHUA_HUANG_NAMES[0] : name;
}

export function authorAliases(name: string): string[] {
	return canonicalAuthorName(name) === JOSHUA_HUANG_NAMES[0] ? [...JOSHUA_HUANG_NAMES] : [name];
}

export function canonicalAuthorNames(names: string[]): string[] {
	return Array.from(new Set(names.map(canonicalAuthorName)));
}

export function authorMatchesQuery(name: string, query: string): boolean {
	const normalized = query.trim().toLowerCase();
	return authorAliases(name).some(alias => alias.toLowerCase().includes(normalized));
}

export function creditContainsAuthor(text: string, name: string): boolean {
	const normalized = text.toLowerCase();
	return authorAliases(name).some(alias => normalized.includes(alias.toLowerCase()));
}
