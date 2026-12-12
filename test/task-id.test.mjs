import assert from "node:assert/strict"
import test from "node:test"

import { msgId, sesId, shortId } from "../index.mjs"

// DevEco's backend rejects an X-DevEco-Task longer than a normal msg_* id.
test("task and session ids fit the 30-char limit", () => {
  for (let i = 0; i < 200; i++) {
    const task = msgId()
    const session = sesId()
    assert.equal(task.length, 30)
    assert.equal(session.length, 30)
    assert.match(task, /^msg_[0-9a-f]{26}$/)
    assert.match(session, /^ses_[0-9a-f]{26}$/)
  }
})

test("a long id from the host is cut to 30 chars", () => {
  assert.equal(shortId("ses_abcdefghijklmnopqrstuvwxyz012345").length, 30)
  assert.equal(shortId("msg_abcdefghijklmnopqrstuvwxyz012345").length, 30)
  assert.equal(shortId("ses_abcdefghijklmnopqrstuvwxyz"), "ses_abcdefghijklmnopqrstuvwxyz")
})
