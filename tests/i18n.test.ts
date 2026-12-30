import { test } from "node:test"
import assert from "node:assert/strict"
import { counterpart, languageAlternates, localeOf, pairs, switchTarget } from "../src/lib/i18n.ts"

test("every pair maps both ways", () => {
  for (const [en, sq] of pairs) {
    assert.equal(counterpart(en), sq)
    assert.equal(counterpart(sq), en)
  }
})

test("Albanian paths live under /sq and English ones don't", () => {
  for (const [en, sq] of pairs) {
    assert.equal(localeOf(en), "en")
    assert.equal(localeOf(sq), "sq")
  }
  assert.equal(localeOf("/sqlite-notes"), "en")
})

test("alternates are reciprocal with an English x-default", () => {
  for (const [en, sq] of pairs) {
    const a = languageAlternates(en)
    const b = languageAlternates(sq)
    assert.deepEqual(a, b)
    assert.deepEqual(a, { en, sq, "x-default": en })
  }
})

test("English-only pages get no alternates and switch to the Albanian home", () => {
  assert.equal(languageAlternates("/studio"), undefined)
  assert.equal(languageAlternates("/work/floorline"), undefined)
  assert.equal(switchTarget("/studio"), "/sq")
  assert.equal(switchTarget("/sq/rreth-meje"), "/about")
})

test("a trailing slash still finds the counterpart", () => {
  assert.equal(counterpart("/about/"), "/sq/rreth-meje")
})
