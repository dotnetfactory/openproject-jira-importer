const test = require("node:test");
const assert = require("node:assert");
const { buildLabelLinks } = require("../index.js");

test("buildLabelLinks makes one null-href link per label, case-insensitive", () => {
  assert.deepStrictEqual(buildLabelLinks(["Bug", "bug", " ", "ux"]), [
    { href: null, title: "Bug" },
    { href: null, title: "ux" },
  ]);
});

test("buildLabelLinks returns [] when the issue has no labels", () => {
  assert.deepStrictEqual(buildLabelLinks(undefined), []);
  assert.deepStrictEqual(buildLabelLinks([]), []);
});
