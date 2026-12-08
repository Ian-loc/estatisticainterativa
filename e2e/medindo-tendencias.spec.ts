import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("apresenta as sete atividades e identifica os dados como simulados", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1, name: "Estatística Interativa" })).toBeVisible();
  const activities = [
    "Etapa 1 · Buscando o valor da média",
    "Etapa 2 · A média e a mediana",
    "Etapa 3 · A média e a mediana de uma distribuição",
    "Etapa 4 · O desvio padrão",
    "Etapa 5 · O desvio padrão e os quartis",
    "Etapa 6 · O desvio padrão e os quartis de uma distribuição",
    "Etapa 7 · Diagrama de caixa (boxplot)",
  ];
  for (const activity of activities) {
    await expect(page.getByText(activity, { exact: true })).toBeVisible();
  }
  await expect(page.getByText("Dados simulados", { exact: true })).toBeVisible();
});

test("permite limpar e substituir uma observação sem perder o controle do campo", async ({ page }) => {
  const input = page.locator(".values-grid").getByLabel("Valor 15");
  await input.focus();
  await input.press("Control+A");
  await input.press("Backspace");
  await expect(input).toHaveValue("");
  await input.pressSequentially("60");
  await expect(input).toHaveValue("60");
  await expect(page.locator(".results .metric strong").nth(1)).toHaveText("16,53");
});

test("identifica o preset ativo e recalcula a distribuição após edição manual", async ({ page }) => {
  const symmetric = page.getByRole("button", { name: "Simétrica" });
  const right = page.getByRole("button", { name: "Cauda à direita" });
  await expect(symmetric).toHaveAttribute("aria-pressed", "true");
  await right.click();
  await expect(right).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".distribution-results .distribution-metric strong").nth(0)).toHaveText("2,7");

  const frequency = page.locator(".frequency-grid").getByLabel("Valor 9");
  await frequency.focus();
  await frequency.press("Control+A");
  await frequency.press("Backspace");
  await frequency.pressSequentially("10");
  await expect(frequency).toHaveValue("10");
  await expect(page.locator(".distribution-results .distribution-metric strong").nth(0)).toHaveText("3,52");
  await expect(page.locator(".distribution-results .distribution-metric strong").nth(2)).toHaveText("69");
  await expect(right).toHaveAttribute("aria-pressed", "false");
});

test("mantém distintos os rótulos do boxplot quando Q1, mediana e Q3 coincidem", async ({ page }) => {
  const grid = page.locator(".frequency-grid");
  for (const value of [1, 2, 3, 4, 6, 7, 8, 9]) {
    await grid.getByLabel(`Valor ${value}`).fill("0");
  }
  await grid.getByLabel("Valor 5").fill("30");

  const positions = await page.locator(".boxplot-plot svg text").evaluateAll((nodes) =>
    nodes
      .filter((node) => ["Q1", "Mediana", "Q3"].includes(node.textContent?.trim() ?? ""))
      .map((node) => node.getAttribute("y")),
  );
  expect(positions).toHaveLength(3);
  expect(new Set(positions).size).toBe(3);
});

test("não cria rolagem horizontal na página e mantém gráficos exploráveis em telas estreitas", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(375);

  const chartSelectors = [
    ".plot",
    ".distribution-plot",
    ".dispersion-plot",
    ".quantile-plot",
    ".distribution-variability-plot",
    ".boxplot-plot",
  ];
  for (const selector of chartSelectors) {
    const dimensions = await page.locator(selector).evaluate((element) => ({
      overflowX: getComputedStyle(element).overflowX,
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));
    expect(dimensions.overflowX).toBe("auto");
    expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  const desktopScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(desktopScrollWidth).toBeLessThanOrEqual(1280);
});

test("oferece nomes acessíveis para controles e descrições para gráficos", async ({ page }) => {
  const unnamedControls = await page.locator("input, button").evaluateAll((elements) =>
    elements.filter((element) => {
      const hasAriaName = Boolean(
        element.getAttribute("aria-label") || element.getAttribute("aria-labelledby"),
      );
      const hasLabel = element instanceof HTMLInputElement && Boolean(element.labels?.length);
      const hasButtonText = element.tagName === "BUTTON" && Boolean(element.textContent?.trim());
      return !hasAriaName && !hasLabel && !hasButtonText;
    }).length,
  );
  expect(unnamedControls).toBe(0);

  const unlabeledCharts = await page.locator("svg").evaluateAll((charts) =>
    charts.filter(
      (chart) =>
        chart.getAttribute("role") !== "img" ||
        !chart.getAttribute("aria-labelledby"),
    ).length,
  );
  expect(unlabeledCharts).toBe(0);
});


test("destaca o valor extremo na cauda direita do boxplot", async ({ page }) => {
  await page.getByRole("button", { name: "Cauda à direita" }).click();
  const outlierMetric = page.locator(".boxplot-results .boxplot-metric").nth(8);
  await expect(outlierMetric.locator("strong")).toHaveText("1");
  await expect(outlierMetric.locator("small")).toHaveText("9 (n=1)");
});

test("gera capturas para inspeção visual em desktop e mobile", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.screenshot({
    path: testInfo.outputPath("desktop-overview.png"),
    fullPage: false,
    animations: "disabled",
  });

  const desktopSections = [
    ["comparison", ".comparison"],
    ["distribution", ".distribution"],
    ["dispersion", ".dispersion"],
    ["quartiles", ".quantiles"],
    ["frequency-variability", ".distribution-variability"],
    ["boxplot", ".boxplot"],
  ] as const;
  for (const [name, selector] of desktopSections) {
    const section = page.locator(selector);
    await section.scrollIntoViewIfNeeded();
    await section.screenshot({
      path: testInfo.outputPath(`desktop-${name}.png`),
      animations: "disabled",
    });
  }

  await page.getByRole("button", { name: "Cauda à direita" }).click();
  await page.locator(".boxplot").scrollIntoViewIfNeeded();
  await page.locator(".boxplot").screenshot({
    path: testInfo.outputPath("desktop-boxplot-right-tail.png"),
    animations: "disabled",
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({
    path: testInfo.outputPath("mobile-overview.png"),
    fullPage: false,
    animations: "disabled",
  });
  for (const [name, selector] of [
    ["distribution", ".distribution"],
    ["boxplot", ".boxplot"],
  ] as const) {
    const section = page.locator(selector);
    await section.scrollIntoViewIfNeeded();
    await section.screenshot({
      path: testInfo.outputPath(`mobile-${name}.png`),
      animations: "disabled",
    });
  }
  await page.getByRole("button", { name: "Cauda à direita" }).click();
  const mobileBoxplotPlot = page.locator(".boxplot-plot");
  await mobileBoxplotPlot.evaluate((element) => {
    element.scrollLeft = element.scrollWidth;
  });
  await mobileBoxplotPlot.screenshot({
    path: testInfo.outputPath("mobile-boxplot-right-tail.png"),
    animations: "disabled",
  });
});


test("explicita objetivos e previsões nas sete atividades e transfere a interpretação para pesquisa", async ({ page }) => {
  await expect(page.locator(".learning-cue")).toHaveCount(7);
  await expect(page.getByRole("heading", { name: "Como levar essas medidas para um conjunto de dados científico?" })).toBeVisible();
  await expect(page.getByText("O boxplot sinaliza", { exact: false })).toBeVisible();
});

test("a interpretação da variabilidade acompanha a assimetria da distribuição", async ({ page }) => {
  const interpretation = page.locator(".distribution-variability-interpretation");
  await page.getByRole("button", { name: "Cauda à direita" }).click();
  await expect(interpretation).toContainText("média está acima da mediana");
  await page.getByRole("button", { name: "Cauda à esquerda" }).click();
  await expect(interpretation).toContainText("média está abaixo da mediana");
  await page.getByRole("button", { name: "Simétrica" }).click();
  await expect(interpretation).toContainText("coincidem");
});

test("a interpretação do boxplot não recomenda exclusão automática de valores atípicos", async ({ page }) => {
  await page.getByRole("button", { name: "Cauda à direita" }).click();
  await expect(page.locator(".boxplot-feedback")).toContainText("Uma observação ultrapassa");
  await expect(page.locator(".boxplot-feedback")).toContainText("antes de classificá-la como erro ou considerar sua exclusão");
});


test("permite conferir o equilíbrio exato quando a média não é múltipla de 0,5", async ({ page }) => {
  await page.locator(".values-grid").getByLabel("Valor 15").fill("23");
  await page.getByRole("button", { name: "Conferir equilíbrio na média exata" }).click();
  await expect(page.locator(".results .feedback")).toContainText("Equilíbrio encontrado");
  await expect(page.locator(".results .metric strong").last()).toHaveText("0");
  const reference = await page.locator("#reference").inputValue();
  expect(Number(reference)).toBeCloseTo(211 / 15, 10);
});


test("sincroniza edições locais das observações e restaura o experimento", async ({ page }) => {
  const dispersion = page.locator(".dispersion");
  await dispersion.locator("summary").click();
  const localValue = dispersion.getByLabel("Valor 15", { exact: true });
  await localValue.fill("60");
  await expect(page.locator(".values-grid").getByLabel("Valor 15")).toHaveValue("60");
  await expect(page.locator(".comparison .comparison-metric strong").first()).toHaveText("16,53");
  await page.locator(".quantiles summary").click();
  await expect(page.locator(".quantiles").getByLabel("Valor 15", { exact: true })).toHaveValue("60");
  await page.locator(".quantiles").getByRole("button", { name: "Restaurar observações iniciais" }).click();
  await expect(localValue).toHaveValue("22");
  await expect(page.locator(".comparison .comparison-metric strong").first()).toHaveText("14");
  await page.locator("#reference").fill("20");
  await page.getByRole("button", { name: "Restaurar experimento inicial" }).click();
  await expect(page.locator("#reference")).toHaveValue("12");
});

test("sincroniza frequências, presets e restauração entre as etapas 3, 6 e 7", async ({ page }) => {
  const boxplot = page.locator(".boxplot");
  const variability = page.locator(".distribution-variability");
  await boxplot.locator("summary").click();
  await boxplot.getByRole("button", { name: "Aplicar assimetria à direita" }).click();
  await expect(page.locator(".distribution-results .distribution-metric strong").first()).toHaveText("2,7");
  await expect(boxplot.locator(".boxplot-metric").nth(8).locator("strong")).toHaveText("1");
  await variability.locator("summary").click();
  await expect(variability.getByLabel("Frequência do valor 9", { exact: true })).toHaveValue("1");
  await variability.getByLabel("Frequência do valor 9", { exact: true }).fill("10");
  await expect(boxplot.getByLabel("Frequência do valor 9", { exact: true })).toHaveValue("10");
  await expect(page.locator(".distribution-results .distribution-metric strong").first()).toHaveText("3,52");
  await variability.getByRole("button", { name: "Restaurar frequências iniciais" }).click();
  await expect(page.locator(".distribution-results .distribution-metric strong").first()).toHaveText("5");
  await expect(boxplot.getByLabel("Frequência do valor 9", { exact: true })).toHaveValue("1");
  await expect(boxplot.locator(".boxplot-metric").nth(8).locator("strong")).toHaveText("0");
});
