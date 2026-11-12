import { expect, test } from "@playwright/test";

/** Tombol dan aksi yang harus benar-benar bekerja: filter Karya, salin email, unduh CV, formulir kontak. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("argy-intro-seen", "1"));
});

test("filter Karya: klik kategori menyaring kartu, menandai chip, dan menyimpan query", async ({ page }) => {
  await page.goto("/id/karya", { waitUntil: "networkidle" });
  const cards = page.locator("main a[href*='/karya/']");
  const total = await cards.count();
  const mobile = page.getByRole("button", { name: /^Mobile/ });
  await mobile.click();
  await expect(mobile).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/kategori=mobile/);
  await expect.poll(() => cards.count()).toBeLessThan(total);
  await page.getByRole("button", { name: /^Semua/ }).click();
  await expect.poll(() => cards.count()).toBe(total);
});

test("Kopaseba dan Confindant ada di Karya, DigitalPMO tidak", async ({ page }) => {
  await page.goto("/id/karya", { waitUntil: "networkidle" });
  await expect(page.getByRole("link", { name: /Kopaseba/ }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Confindant/ }).first()).toBeVisible();
  await expect(page.getByText("DigitalPMO")).toHaveCount(0);
  await page.goto("/id/karya/confindant", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: "Confindant" })).toBeVisible();
  const broken = await page.evaluate(() =>
    [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
  );
  expect(broken).toEqual([]);
});

test("unduh CV mengikuti bahasa: ID → CV Indonesia, EN → CV Inggris", async ({ page, request }) => {
  for (const [path, name, file] of [
    ["/id/tentang", "CV-Argy-Fawwaz-Akbar-ID.pdf", "/cv/cv-argy-fawwaz-akbar-id.pdf"],
    ["/en/about", "CV-Argy-Fawwaz-Akbar-EN.pdf", "/cv/cv-argy-fawwaz-akbar-en.pdf"],
  ]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const link = page.locator("main a[download]").first();
    await expect(link).toHaveAttribute("href", file);
    await expect(link).toHaveAttribute("download", name);
    const res = await request.get(file);
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
  }
  const [id, en] = await Promise.all([request.get("/cv/cv-argy-fawwaz-akbar-id.pdf"), request.get("/cv/cv-argy-fawwaz-akbar-en.pdf")]);
  expect((await id.body()).equals(await en.body())).toBe(false);
});

test("unduh CV memberi berkas", async ({ page }) => {
  await page.goto("/id/tentang", { waitUntil: "networkidle" });
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: /Unduh CV/i }).first().click()]);
  expect(download.suggestedFilename()).toBe("CV-Argy-Fawwaz-Akbar-ID.pdf");
});

test("formulir kontak: validasi, kirim sukses, batas laju, dan jatuh ke mailto", async ({ page }) => {
  await page.goto("/id/kontak", { waitUntil: "networkidle" });
  const send = page.getByRole("button", { name: "Kirim pesan" });

  await send.click();
  await expect(page.locator("[aria-invalid=true]")).toHaveCount(3);

  const fill = async () => {
    await page.getByLabel("Nama").fill("Tester");
    await page.getByLabel("Email kamu").fill("tester@example.com");
    await page.getByLabel("Pesan").fill("Halo, ini uji formulir.");
  };

  let payload: Record<string, unknown> = {};
  await page.route("**/api/contact", (route) => {
    payload = route.request().postDataJSON();
    return route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  await fill();
  await send.click();
  await expect(page.getByText(/Terkirim/)).toBeVisible();
  expect(payload).toMatchObject({ name: "Tester", email: "tester@example.com", topic: "Proyek", website: "" });
  await expect(page.getByLabel("Nama")).toHaveValue("");

  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (route) => route.fulfill({ status: 429, contentType: "application/json", body: '{"ok":false}' }));
  await fill();
  await send.click();
  await expect(page.getByRole("alert").filter({ hasText: "Terlalu banyak pesan" })).toBeVisible();

  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (route) => route.fulfill({ status: 501, contentType: "application/json", body: '{"ok":false}' }));
  await send.click();
  await expect(page.getByText(/aplikasi email kamu dibuka/)).toBeVisible();
});

test("endpoint kontak menolak tanpa key dan input tidak valid dengan jelas", async ({ request }) => {
  const res = await request.post("/api/contact", { data: { name: "x", email: "bukan-email", message: "" } });
  // Tanpa RESEND_API_KEY → 501; dengan key → 400 karena input tidak valid. Keduanya bukan 200.
  expect([400, 501]).toContain(res.status());
  const json = await res.json();
  expect(json.ok).toBe(false);
});

test("salin email menyalin alamat sungguhan", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/id/kontak", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Salin alamat email" }).first().click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("tokichimikuni51@gmail.com");
});

test("sertifikat baru: kartu, lightbox dengan gambar dan penjelasan, serta PDF asli dapat dibuka", async ({ page, request }) => {
  const items = [
    { card: /Entrepreneurship Innovation Competition/, text: /Juara 2 pada Entrepreneurship Innovation Competition/, pdf: "/certificates/um-epic-juara-2-2026.pdf" },
    { card: /Website Klik PDPI/, text: /penciptaan dan pengembangan website "Klik PDPI"/, pdf: "/certificates/pdpi-klik-pdpi-2026.pdf" },
    { card: /Website KOPASEBA/, text: /penciptaan program\/aplikasi "Website Koperasi Paru Sejahtera Bahagia/, pdf: "/certificates/kopaseba-website-2025.pdf" },
  ];
  await page.goto("/id/tentang", { waitUntil: "networkidle" });
  for (const it of items) {
    await page.getByRole("button", { name: it.card }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(it.text);
    await expect.poll(() => dialog.locator("img").first().evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    const href = await dialog.getByRole("link", { name: /Buka file/ }).first().getAttribute("href");
    expect(href).toBe(it.pdf);
    const res = await request.get(it.pdf);
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }
});

test("sertifikat: penjelasan bahasa Inggris tampil di halaman EN", async ({ page }) => {
  await page.goto("/en/about", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Entrepreneurship Innovation Competition/ }).first().click();
  await expect(page.getByRole("dialog")).toContainText("Won 2nd Place at the Entrepreneurship Innovation Competition");
});
