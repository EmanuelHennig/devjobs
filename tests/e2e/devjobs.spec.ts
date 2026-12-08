import { test, expect } from '@playwright/test';

test.describe('DevJobs - Testes E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('deve carregar a página inicial', async ({ page }) => {
    await expect(page).toHaveTitle(/DevJobs/);

    await expect(
      page.getByRole('heading', {
        name: 'Encontre sua próxima oportunidade.',
      }),
    ).toBeVisible();

    await expect(page.getByTestId('job-card')).toHaveCount(9);
  });

  test('deve pesquisar uma vaga pelo cargo', async ({ page }) => {
    await page.getByLabel('Pesquisar vaga').fill('Front-end');

    await expect(page.getByTestId('job-card')).toHaveCount(1);

    await expect(
      page.getByRole('heading', {
        name: 'Desenvolvedor Front-end',
      }),
    ).toBeVisible();
  });

  test('deve pesquisar uma vaga pela empresa', async ({ page }) => {
    await page.getByLabel('Pesquisar vaga').fill('QualityLab');

    await expect(page.getByTestId('job-card')).toHaveCount(1);

    await expect(page.getByText('Analista de Automação de Testes')).toBeVisible();
  });

  test('deve combinar filtros de modalidade e senioridade', async ({ page }) => {
    await page.getByLabel('Modalidade').selectOption('Remoto');

    await page.getByLabel('Senioridade').selectOption('Pleno');

    await expect(page.getByTestId('job-card')).toHaveCount(3);
  });

  test('deve limpar os filtros', async ({ page }) => {
    await page.getByLabel('Modalidade').selectOption('Remoto');

    await expect(page.getByTestId('job-card')).toHaveCount(5);

    await page
      .getByRole('button', {
        name: 'Limpar filtros',
      })
      .click();

    await expect(page.getByTestId('job-card')).toHaveCount(9);
  });

  test('deve visualizar os detalhes de uma vaga', async ({ page }) => {
    const card = page.getByTestId('job-card').filter({
      has: page.getByRole('heading', {
        name: 'Desenvolvedor Front-end',
      }),
    });

    await card
      .getByRole('button', {
        name: 'Ver detalhes',
      })
      .click();

    await expect(card.getByText('Sobre a oportunidade')).toBeVisible();

    await card
      .getByRole('button', {
        name: 'Ocultar detalhes',
      })
      .click();

    await expect(card.getByText('Sobre a oportunidade')).not.toBeVisible();
  });

  test('deve favoritar uma vaga', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Favoritar Desenvolvedor Front-end',
      })
      .click();

    await page
      .getByRole('button', {
        name: /Favoritos/,
      })
      .click();

    await expect(page.getByTestId('job-card')).toHaveCount(1);

    await expect(
      page.getByRole('heading', {
        name: 'Desenvolvedor Front-end',
      }),
    ).toBeVisible();
  });

  test('deve manter os favoritos após recarregar a página', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Favoritar Desenvolvedor Front-end',
      })
      .click();

    await page.reload();

    await page
      .getByRole('button', {
        name: /Favoritos/,
      })
      .click();

    await expect(page.getByTestId('job-card')).toHaveCount(1);

    await expect(
      page.getByRole('heading', {
        name: 'Desenvolvedor Front-end',
      }),
    ).toBeVisible();
  });

  test('deve remover uma vaga dos favoritos', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Favoritar Desenvolvedor Front-end',
      })
      .click();

    await page
      .getByRole('button', {
        name: /Favoritos/,
      })
      .click();

    await page
      .getByRole('button', {
        name: 'Remover Desenvolvedor Front-end dos favoritos',
      })
      .click();

    await expect(page.getByText('Nenhuma vaga encontrada')).toBeVisible();
  });

  test('deve tratar pesquisas sem resultados', async ({ page }) => {
    await page.getByLabel('Pesquisar vaga').fill('xyz123');

    await expect(page.getByText('Nenhuma vaga encontrada')).toBeVisible();

    await page
      .getByRole('button', {
        name: 'Explorar todas as vagas',
      })
      .click();

    await expect(page.getByTestId('job-card')).toHaveCount(9);
  });

  test('deve funcionar em dispositivos móveis', async ({ page }) => {
    await page.setViewportSize({
      width: 390,
      height: 844,
    });

    await expect(
      page.getByRole('heading', {
        name: 'Encontre sua próxima oportunidade.',
      }),
    ).toBeVisible();

    await page.getByLabel('Pesquisar vaga').fill('React');

    await expect(page.getByTestId('job-card')).toHaveCount(2);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );

    expect(hasHorizontalOverflow).toBe(false);
  });
});
