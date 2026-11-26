import { expect, test } from "@playwright/test";

test("page instruments have distinct keyboard-operable actions in reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const [route, name, action] of [
    ["/", "Cell specimen", "Section the cell"],
    ["/notes/", "Lab notebook", "Open notebook"],
    ["/research/microbiome-datahub-analysis/", "Question to cited answer", "Trace citations"],
    ["/projects/respira/", "Respiratory bellows", "Expand bellows"],
  ]) {
    await page.goto(route);
    const instrument = page.getByRole("figure", { name });
    const control = instrument.getByRole("button", { name: action });
    await expect(instrument).toHaveAttribute("data-motion", "paused");
    await expect(control).toHaveAttribute("aria-pressed", "false");
    await control.press("Enter");
    await expect(control).toHaveAttribute("aria-pressed", "true");
    await control.press("Space");
    await expect(control).toHaveAttribute("aria-pressed", "false");
  }
});

test("research figures start automatically and let visitors pause motion", async ({ page }) => {
  for (const [slug, caption] of [
    ["microbiome-datahub-analysis", "Explore genome completeness"],
    ["ecg-image-digitization", "Paper ECG capture and reconstruction"],
    ["proteinstellar-p53", "Human p53 core domain"],
  ]) {
    await page.goto(`/research/${slug}/`);
    await page.getByRole("link", { name: "Interactive figure" }).click();
    const figure = page.getByRole("figure", { name: caption });
    await expect(figure).toHaveAttribute("data-status", /ready|unavailable/);
    await expect(figure.getByRole("button", { name: "Open 3D view" })).toHaveCount(0);
    await page.getByRole("button", { name: "Pause 3D motion" }).click();
    await expect(figure).toHaveAttribute("data-motion", "paused");
    await page.getByRole("button", { name: "Resume 3D motion" }).click();
    await expect(figure).toHaveAttribute("data-motion", "playing");
  }
});

test("Datahub filters update the chart counts and inspectable rows", async ({ page }) => {
  await page.goto("/research/microbiome-datahub-analysis/#interactive-figure");
  const figure = page.getByRole("figure", { name: "Explore genome completeness" });
  await expect(figure.getByText("11 rows selected · 8 plotted · 3 missing")).toBeVisible();
  await figure.getByRole("button", { name: "Marine", exact: true }).click();
  await expect(figure.getByText("6 rows selected · 4 plotted · 2 missing")).toBeVisible();
  await figure.getByText("Inspect query and rows", { exact: true }).click();
  const table = figure.getByRole("table");
  await expect(table.getByRole("row")).toHaveCount(7);
  await expect(table.getByText("MAG-01")).toHaveCount(0);
  await expect(figure.getByText("WHERE environment = 'Marine'", { exact: false })).toBeVisible();
});

test("Projects links the two case studies and their related GitHub work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /reliability-aware ecg image digitization/i })).toHaveAttribute("href", "/research/ecg-image-digitization/");
  await expect(page.getByRole("link", { name: /exploratory p53/i })).toHaveAttribute("href", "/research/proteinstellar-p53/");
  await expect(page.getByRole("link", { name: "Proteinstellar on GitHub" })).toHaveAttribute("href", "https://github.com/abhishek-official1/Proteinstellar");
  await expect(page.getByRole("link", { name: "Cross-hospital atrial fibrillation detection" })).toHaveAttribute("href", "/projects/ecg-cross-hospital-af/");
  await page.getByRole("link", { name: /reliability-aware ecg image digitization/i }).click();
  await expect(page.getByRole("link", { name: "Back to Projects" })).toHaveAttribute("href", "/projects/");
});

test("Projects search includes repository case studies and existing project write-ups", async ({ page }) => {
  await page.goto("/projects/?q=PTB-XL");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await expect(search).toHaveValue("PTB-XL");
  await expect(page.getByRole("status")).toContainText("Showing 2 of 7 projects");
  await expect(page.getByRole("link", { name: /ecg image digitization/i })).toBeVisible();
  await search.fill("BERT");
  await expect(page.getByRole("status")).toContainText("Showing 1 of 7 projects");
  await expect(page).toHaveURL(/q=BERT$/);
  await page.getByRole("link", { name: "Sentiment Studio" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sentiment Studio");
  await expect(page.getByRole("link", { name: /Sentiment Studio on GitHub/i })).toHaveAttribute("href", "https://github.com/abhishek-official1/Sentiment-Studio");
});

test("the Microbiome Datahub walkthrough switches examples with the keyboard", async ({ page }) => {
  await page.goto("/research/microbiome-datahub-analysis/");
  await page.getByRole("link", { name: "Query walkthrough" }).click();
  await expect(page).toHaveURL(/#walkthrough$/);
  await expect(page.getByText("Review the distribution", { exact: true })).toBeVisible();

  const comparison = page.getByText("Compare genome quality across environments", { exact: true });
  await comparison.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Review group sizes and missing values", { exact: true })).toBeVisible();
  await expect(page.getByText("Review the distribution", { exact: true })).toBeHidden();
  await expect(page.getByRole("link", { name: /datahub platform paper/i })).toHaveAttribute("href", "https://doi.org/10.1186/s40168-026-02385-x");
});

test("a visitor can inspect work and reach contact details", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /abhishek chavan/i }),
  ).toBeVisible();
  await expect(page.locator(".hero-art")).toHaveAttribute("data-status", /ready|unavailable/);

  const navStyle = await page.locator(".site-nav-shell").evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      colorScheme: style.colorScheme,
      borderTopColor: style.borderTopColor,
    };
  });
  expect(navStyle.colorScheme).toBe("light");
  expect(navStyle.borderTopColor).toBe("rgb(35, 72, 216)");

  await page.getByRole("link", { name: /view research/i }).click();
  await expect(
    page.getByRole("heading", { name: /research archive/i }),
  ).toBeVisible();
  await expect(page.getByRole("status")).toContainText("Showing 3 of 3");
  await expect(page.getByRole("link", { name: /ecg image digitization|proteinstellar/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Medical imaging" })).toHaveCount(0);
  await page.getByRole("searchbox", { name: "Search research" }).fill("TCGA");
  await page.getByRole("button", { name: "Genomics", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Showing 1 of 3");
  await expect(page).toHaveURL(/q=TCGA.*topic=Genomics/);
  await page
    .getByRole("link", { name: /a federated learning framework/i })
    .click();
  await expect(
    page.getByRole("heading", { name: /a federated learning framework/i }),
  ).toBeVisible();
  await expect(page.getByText(/under review/i).first()).toBeVisible();

  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page.getByRole("heading", { name: /work together/i })).toBeVisible();
});

test("the mobile home page has no horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  await expect(page.locator(".hero-art")).toHaveAttribute("data-status", /ready|unavailable/);
  await expect(page.locator(".hero-art")).toHaveAttribute("data-motion", "paused");
  await expect(page.getByRole("button", { name: "Pause 3D motion" })).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await page.getByRole("link", { name: "National Institute of Genetics" }).click();
  await expect(page).toHaveURL(/\/experience\/#national-institute-of-genetics$/);
  await page.getByRole("link", { name: "Read the Microbiome Datahub case study" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Microbiome Datahub");
});
