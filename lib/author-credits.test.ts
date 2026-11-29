/** @format */

import test from "node:test";
import assert from "node:assert/strict";
import { authorAliases, authorMatchesQuery, canonicalAuthorName, canonicalAuthorNames, creditContainsAuthor } from "./author-credits.ts";

test("both names resolve to the same credit and deduplicate", () => {
	assert.equal(canonicalAuthorName("Josh Huang"), "Joshua Huang");
	assert.equal(canonicalAuthorName(" joshua huang "), "Joshua Huang");
	assert.deepEqual(authorAliases("Josh Huang"), ["Joshua Huang", "Josh Huang"]);
	assert.deepEqual(canonicalAuthorNames(["Josh Huang", "Other Author", "Joshua Huang"]), ["Joshua Huang", "Other Author"]);
});

test("both spellings find writing and image credits", () => {
	for (const name of ["Josh Huang", "Joshua Huang"]) {
		for (const query of ["Josh Huang", "Joshua Huang"]) {
			assert.equal(authorMatchesQuery(name, query), true);
			assert.equal(creditContainsAuthor("Photo: " + name, query), true);
		}
	}
});

test("unrelated names keep their identity", () => {
	assert.equal(canonicalAuthorName("Josh Huang Jr."), "Josh Huang Jr.");
	assert.equal(canonicalAuthorName("Other Author"), "Other Author");
	assert.deepEqual(authorAliases("Other Author"), ["Other Author"]);
	assert.equal(authorMatchesQuery("Other Author", "Joshua Huang"), false);
});
