import { expect, open, test } from "nsh/test";

const phone = { width: 390, height: 844 };
const desktop = { width: 900, height: 760, platform: "macos" } as const;

test("navigation reports a choice on phone and desktop", async () => {
  for (const size of [phone, desktop]) {
    const app = await open("./App.tsx", size);
    expect(app.texts()).not.toContain("Showing the month");
    expect(app.texts().filter((t) => t === "Search").length).toBe(1);
    await app.press("Search");
    expect(app.texts().filter((t) => t === "Search").length).toBe(2);
  }
});

test("a segmented control reports a choice", async () => {
  const app = await open("./App.tsx", phone);
  await app.press("Month >> nth=0");
  expect(app.texts()).toContain("Showing the month");
});

test("a sheet opens and closes", async () => {
  const app = await open("./App.tsx", phone);
  await app.press("Open sheet");
  expect(app.texts()).toContain("A glass sheet");
  await app.press("label:Close");
  await app.waitUntil(() => !app.texts().includes("A glass sheet"));
});

test("the liquid menu opens, reports a choice and closes", async () => {
  const app = await open("./App.tsx", desktop);
  await app.press("label:Open menu");
  await app.wait(300);
  await app.press("role:button[Go to Search]");
  expect(app.texts()).toContain("Chosen: search");
  await app.waitUntil(() => app.accessibility("role:button[Close menu]") === null);
});

test("the pill splits and merges, and glass hides", async () => {
  const app = await open("./App.tsx", desktop);
  await app.press("Split");
  expect(app.texts()).toContain("Merge");
  await app.press("Hide glass");
  expect(app.texts()).toContain("Show glass");
});

test("glass has a color without any theme, in both appearances", async () => {
  const app = await open("./App.tsx", { ...desktop, platform: "windows" });
  expect(app.viewStyle("id:custom")?.backgroundColor).toBe("#ffffff8c");
  await app.setColorScheme("dark");
  expect(app.viewStyle("id:custom")?.backgroundColor).toBe("#18181c99");
});

test("glass is opaque where the system has no blur", async () => {
  const app = await open("./App.tsx", { ...desktop, platform: "linux" });
  expect(app.viewStyle("id:custom")?.backgroundColor).toBe("#ffffffff");
});

test("a glass token in the app's theme wins", async () => {
  const app = await open("./fixtures/Themed.tsx", { platform: "windows" });
  expect(app.viewStyle("id:surface")?.backgroundColor).toBe("#ff000080");
  await app.setColorScheme("dark");
  expect(app.viewStyle("id:surface")?.backgroundColor).toBe("#00ff0080");
});
