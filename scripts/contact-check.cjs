// Exercise the real route with a stub provider. No email is sent.
const assert = require("node:assert/strict");
const ts = require("typescript"),
  fs = require("node:fs");
function load(file, imports = {}) {
  const exports = {};
  const js = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  new Function("exports", "require", js)(exports, (key) => imports[key]);
  return exports;
}
const { POST } = load("app/api/contact/route.ts", {
  "../../portfolio": load("app/portfolio.ts"),
});
const fields = {
  name: "Test",
  subject: "Testing",
  message: "Hello",
  email: "test@example.com",
  _cc: "unwanted@example.com",
};
const submit = (data, ip = "local") =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify(data),
    }),
  );
(async () => {
  let calls = 0;
  global.fetch = async (url, options) => {
    calls++;
    assert.equal(url, "https://formsubmit.co/ajax/akashbhatta014@gmail.com");
    const body = JSON.parse(options.body);
    assert.equal(body.email, fields.email);
    assert.equal(body._cc, undefined);
    return Response.json({ success: calls === 1 ? "false" : "true" });
  };
  for (const invalid of [
    { message: " " },
    { subject: "hi\ncc:bad" },
    { email: "bad" },
    { website: "bot" },
    { message: "x".repeat(501) },
  ])
    assert.equal((await submit({ ...fields, ...invalid })).status, 400);
  assert.equal(calls, 0);
  assert.equal((await submit(fields)).status, 502);
  assert.equal((await submit(fields)).status, 429);
  assert.deepEqual(await (await submit(fields, "other")).json(), {
    sent: true,
  });
  assert.equal(calls, 2);
  global.fetch = async () => {
    throw Error("offline");
  };
  assert.equal((await submit(fields, "third")).status, 502);
  console.log(
    "Contact routing, validation, cooldown, rejection, offline and success tests passed.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
