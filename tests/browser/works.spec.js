import { test, expect } from '@playwright/test';

test('Website MPK displays its status and reorganization context', async ({
  page,
}) => {
  await page.goto('/karya');
  const card = page.getByRole('button', { name: /Website MPK, Sedang dijeda/ });
  await expect(card).toContainText('reorganisasi');
  await expect(card.locator('img')).toHaveCount(0);
  await card.click();
  const dialog = page.getByRole('dialog', { name: 'Website MPK' });
  await expect(dialog).toContainText('Sedang dijeda');
  await expect(dialog.getByRole('link')).toHaveCount(0);
  await expect(dialog.getByRole('img')).toHaveCount(0);
  await expect(
    dialog.getByRole('group', { name: 'Ukuran preview' }),
  ).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(card).toBeFocused();
});

test('the portfolio lists the six projects in order', async ({ page }) => {
  await page.goto('/karya');
  const gallery = page.getByRole('region', { name: 'Karya' });
  await expect(gallery.locator('.project-card-title')).toHaveText([
    'SMK Telkom Purwokerto',
    'Pijarumi',
    'SakuPintar',
    'EcoCity',
    'Website MPK',
    'AbsensiPro',
  ]);
  await expect(gallery.locator('.project-code')).toHaveText([
    'WEB-01',
    'WEB-02',
    'WEB-03',
    'WEB-04',
    'WEB-05',
    'WEB-06',
  ]);
});

const published = [
  ['SMK Telkom Purwokerto', 'https://smktelkom-pwt.sch.id/', 'smktelkom'],
  ['Pijarumi', 'https://pijarumi.flexbox.web.id/', 'pijarumi'],
  ['SakuPintar', 'https://sakupintar.flexbox.web.id/', 'sakupintar'],
  ['EcoCity', 'https://eco-city-one.vercel.app/#/learn', 'ecocity'],
  ['AbsensiPro', 'https://absensiku-16669.web.app/', 'absensiku'],
];

for (const [name, url, image] of published) {
  test(`${name} opens its own website and previews`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/karya');
    const card = page.getByRole('button', {
      name: `Lihat karya ${name}`,
      exact: true,
    });
    await card.click();
    const dialog = page.getByRole('dialog', { name, exact: true });
    const visit = dialog.getByRole('link', { name: `Kunjungi ${name}` });
    await expect(visit).toHaveAttribute('href', url);
    await expect(visit).toHaveAttribute('target', '_blank');
    await expect(visit).toHaveAttribute('rel', 'noopener noreferrer');
    for (const [device, suffix] of [
      ['Desktop', ''],
      ['Mobile', '-mobile'],
    ]) {
      await dialog.getByRole('button', { name: device, exact: true }).click();
      const preview = dialog.getByRole('img', {
        name: new RegExp(device, 'i'),
      });
      await expect(preview).toHaveAttribute(
        'src',
        `/images/works/${image}${suffix}.webp`,
      );
      await expect
        .poll(() => preview.evaluate((img) => img.naturalWidth))
        .toBeGreaterThan(0);
    }
    await page.keyboard.press('Escape');
    await expect(card).toBeFocused();
  });
}
