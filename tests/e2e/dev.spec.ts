import { expect, test } from '@playwright/test';

const SEGMENTS = [
  { id: 'medical', label: 'Saúde', headline: 'Clínicas sem licença fixa de ERP' },
  { id: 'vet', label: 'Veterinária', headline: 'Software vet que acompanha a sazonalidade' },
  { id: 'dental', label: 'Odontologia', headline: 'Pare de pagar licença por cadeira vazia' },
  { id: 'legal', label: 'Jurídico', headline: 'Escritório: custo por processo, não por assento' },
  { id: 'spa', label: 'Spa & Estética', headline: 'Spa com custo de software na mesma curva do faturamento' },
  { id: 'education', label: 'Educação', headline: 'ERP escolar alinhado ao aluno ativo' },
] as const;

test.describe('Landing — ambiente dev', () => {
  for (const segment of SEGMENTS) {
    test(`carrega nicho ${segment.id} com copy correta`, async ({ page }) => {
      await page.goto(`/?utm_segment=${segment.id}`);
      await expect(page.locator('#segment-label')).toHaveText(segment.label);
      await expect(page.locator('#hero-headline')).toHaveText(segment.headline);
      await expect(page.locator('html')).toHaveAttribute('data-segment', segment.id);
    });
  }

  test('fallback para medical com utm_segment inválido', async ({ page }) => {
    await page.goto('/?utm_segment=invalido');
    await expect(page.locator('#segment-label')).toHaveText('Saúde');
    await expect(page.locator('html')).toHaveAttribute('data-segment', 'medical');
  });

  test('dispara page_view_segment no dataLayer ao carregar', async ({ page }) => {
    await page.goto('/?utm_segment=medical');
    const events = await page.evaluate(() =>
      (window.dataLayer ?? []).filter((e) => e.event === 'page_view_segment'),
    );
    expect(events.length).toBeGreaterThanOrEqual(1);
    expect(events[0]).toMatchObject({ utm_segment: 'medical' });
  });

  test('calculadora ROI exige disclaimer e dispara eventos', async ({ page }) => {
    await page.goto('/?utm_segment=dental#roi');

    await page.locator('#roi-form button[type="submit"]').click();
    await expect(page.locator('#roi-result')).toBeHidden();

    await page.locator('#roi-disclaimer-check').check();
    await page.locator('#roi-form button[type="submit"]').click();

    await expect(page.locator('#roi-result')).toBeVisible();
    await expect(page.locator('#roi-result')).toContainText('Economia modelada');
    await expect(page.locator('#roi-result')).toContainText('Cenário ilustrativo');

    const events = await page.evaluate(() => window.dataLayer ?? []);
    expect(events.some((e) => e.event === 'roi_calculator_start')).toBe(true);
    expect(events.some((e) => e.event === 'roi_calculator_complete')).toBe(true);
    expect(events.some((e) => e.event === 'roi_disclaimer_ack')).toBe(true);
  });

  test('formulário de demo bloqueia sem disclaimer', async ({ page }) => {
    await page.goto('/?utm_segment=legal#contato');

    await page.locator('input[name="nome"]').fill('João Teste');
    await page.locator('input[name="email"]').fill('joao@escritorio.com');
    await page.locator('input[name="cargo"]').fill('Sócio');
    await page.locator('input[name="empresa"]').fill('Escritório Exemplo');
  await page.locator('#form-disclaimer-check').evaluate((el) => {
      (el as HTMLInputElement).required = false;
    });

    await page.locator('#contact-form button[type="submit"]').click();
    await expect(page.locator('#form-feedback')).toHaveAttribute('data-status', 'error');
    await expect(page.locator('#form-feedback')).toContainText('disclaimer');

    const before = await page.evaluate(() =>
      (window.dataLayer ?? []).filter((e) => e.event === 'lead_submit').length,
    );
    expect(before).toBe(0);
  });

  test('formulário de demo aceita com disclaimer e dispara lead_submit', async ({ page }) => {
    await page.goto('/?utm_segment=spa#contato');

    await page.locator('input[name="nome"]').fill('Maria Teste');
    await page.locator('input[name="email"]').fill('maria@spa.com');
    await page.locator('input[name="cargo"]').fill('Proprietária');
    await page.locator('input[name="empresa"]').fill('Spa Exemplo');
    await page.locator('#form-disclaimer-check').check();
    await page.locator('#contact-form button[type="submit"]').click();

    await expect(page.locator('#form-feedback')).toHaveAttribute('data-status', 'success');

    const events = await page.evaluate(() => window.dataLayer ?? []);
    expect(events.some((e) => e.event === 'lead_submit' && e.utm_segment === 'spa')).toBe(true);
    expect(events.some((e) => e.event === 'demo_scheduled')).toBe(true);
  });

  test('sticky CTA dispara demo_cta_click', async ({ page }) => {
    await page.goto('/?utm_segment=education');
    await page.locator('.sticky-cta').click();

    const events = await page.evaluate(() =>
      (window.dataLayer ?? []).filter((e) => e.event === 'demo_cta_click'),
    );
    expect(events.some((e) => e.cta_location === 'sticky' && e.utm_segment === 'education')).toBe(true);
  });

  test('navegação para #roi dispara section_view', async ({ page }) => {
    await page.goto('/?utm_segment=vet');
    await page.locator('nav a[data-nav="roi"]').click();
    await page.waitForTimeout(500);

    const events = await page.evaluate(() =>
      (window.dataLayer ?? []).filter((e) => e.event === 'section_view' && e.section_id === 'roi'),
    );
    expect(events.length).toBeGreaterThanOrEqual(1);
  });
});
