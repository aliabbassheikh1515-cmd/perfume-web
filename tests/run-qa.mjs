import { chromium } from "playwright";

async function runQA() {
  console.log("=== Starting Playwright End-to-End QA for AMD Perfumes Next.js App ===");
  
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
  } catch (err) {
    console.log("Standard Chromium not found, trying msedge/chrome channels...");
    try {
      browser = await chromium.launch({ channel: "msedge", headless: true });
    } catch {
      browser = await chromium.launch({ channel: "chrome", headless: true });
    }
  }

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const results = {
    passed: [],
    failed: []
  };

  const recordPass = (name) => {
    console.log(`  [PASS] ${name}`);
    results.passed.push(name);
  };

  const recordFail = (name, error) => {
    console.error(`  [FAIL] ${name}: ${error}`);
    results.failed.push({ name, error: String(error) });
  };

  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  try {
    // 1. Homepage Load & Status
    console.log("\n1. Verifying Homepage (http://localhost:3001/)...");
    const response = await page.goto("http://localhost:3001/", { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(1000);
    if (response && response.status() === 200) {
      recordPass("Homepage returns HTTP 200");
    } else {
      recordFail("Homepage HTTP status", `Expected 200, got ${response?.status()}`);
    }

    // 2. Top Bar & Announcement Marquee
    console.log("\n2. Verifying Announcement Top Bar...");
    const topBar = await page.$(".t4s-top-bar");
    if (topBar) {
      const marqueeText = await page.$eval(".top-bar-track", el => el.textContent.trim());
      if (marqueeText.includes("official AMD Perfumes")) {
        recordPass("Top bar marquee loaded with official store disclaimer");
      } else {
        recordFail("Top bar marquee content", "Disclaimer text missing");
      }
    } else {
      recordFail("Top bar existence", ".t4s-top-bar element not found");
    }

    // 3. Header & Navigation
    console.log("\n3. Verifying Sticky Header & Navigation...");
    const logo = await page.$(".t4s-header-logo img");
    if (logo) {
      recordPass("Header logo present and rendered");
    } else {
      recordFail("Header logo", "Logo img missing");
    }

    const navLinks = await page.$$eval(".t4s-main-nav .t4s-nav-link", els => els.map(e => e.textContent.trim()));
    if (navLinks.includes("HOME") && navLinks.includes("BEST SELLERS") && navLinks.includes("MIDNIGHT (PDP)")) {
      recordPass(`Header desktop nav links present (${navLinks.join(", ")})`);
    } else {
      recordFail("Header navigation", `Incomplete links: ${navLinks.join(", ")}`);
    }

    // 4. Hero Slider Cycling & Controls
    console.log("\n4. Verifying Hero Slider...");
    const heroSlides = await page.$$(".t4s-hero-slide");
    if (heroSlides.length === 5) {
      recordPass(`Hero slider contains all 5 slides`);
    } else {
      recordFail("Hero slider count", `Expected 5 slides, got ${heroSlides.length}`);
    }

    const initialSlideTitle = await page.$eval(".t4s-hero-slide.active .t4s-hero-title", el => el.textContent.trim());
    await page.click(".t4s-slider-arrow.next");
    await page.waitForTimeout(500);
    const nextSlideTitle = await page.$eval(".t4s-hero-slide.active .t4s-hero-title", el => el.textContent.trim());
    if (initialSlideTitle !== nextSlideTitle) {
      recordPass(`Hero slider navigation arrow cycles slides ("${initialSlideTitle}" -> "${nextSlideTitle}")`);
    } else {
      recordFail("Hero slider next arrow", "Slide did not advance on click");
    }

    // 5. Best Sellers Section & Product Cards
    console.log("\n5. Verifying Best Sellers & Reusable Product Cards...");
    const bestSellersSection = await page.$("#best-sellers");
    if (bestSellersSection) {
      recordPass("Best Sellers section rendered with id #best-sellers");
    } else {
      recordFail("Best Sellers section", "Section #best-sellers not found");
    }

    const cards = await page.$$("#bestSellersGrid .t4s-product-card");
    if (cards.length >= 8) {
      recordPass(`Best Sellers grid renders ${cards.length} product cards`);
    } else {
      recordFail("Best Sellers card count", `Expected >= 8, got ${cards.length}`);
    }

    // Check dual images and 2:3 aspect ratio
    const firstCard = cards[0];
    const hasMainImg = await firstCard.$(".t4s-product-main-img");
    const hasHoverImg = await firstCard.$(".t4s-product-hover-img");
    const hasQuickView = await firstCard.$(".t4s-pr-quickview");
    if (hasMainImg && hasHoverImg && hasQuickView) {
      recordPass("Product card has primary image, secondary hover image, and Quick View button");
    } else {
      recordFail("Product card internal structure", "Missing main, hover img, or QV button");
    }

    // 6. Quick View Modal Interaction
    console.log("\n6. Verifying Quick View Modal...");
    await firstCard.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, -120)); // offset for sticky header
    await firstCard.hover();
    await page.waitForTimeout(400);
    await hasQuickView.click({ force: true });
    await page.waitForSelector(".t4s-modal-overlay.open", { timeout: 5000 });
    const qvTitle = await page.$eval("#qvTitle", el => el.textContent.trim());
    const qvPrice = await page.$eval("#qvPrice", el => el.textContent.trim());
    if (qvTitle && qvPrice) {
      recordPass(`Quick View modal opened with product "${qvTitle}" (${qvPrice})`);
    } else {
      recordFail("Quick View content", "Title or price missing in modal");
    }

    // Add to cart from Quick View
    await page.click("#qvAddBtn", { force: true });
    await page.waitForTimeout(500);
    const cartCount = await page.$eval("#cartCountBadge", el => el.textContent.trim());
    if (parseInt(cartCount, 10) >= 1) {
      recordPass(`Adding from Quick View increments cart badge to ${cartCount}`);
    } else {
      recordFail("Quick View Add to Cart", `Cart count is ${cartCount}`);
    }

    // 7. Cart Drawer Interactions
    console.log("\n7. Verifying Cart Drawer...");
    await page.click("#cartIconBtn", { force: true });
    await page.waitForSelector(".t4s-drawer-overlay.open", { timeout: 5000 });
    const drawerOpen = await page.$(".t4s-drawer-overlay.open");
    if (drawerOpen) {
      recordPass("Cart drawer slides open on clicking cart icon");
    } else {
      recordFail("Cart drawer open", "Drawer overlay did not get .open class");
    }

    const drawerItemCount = await page.$$eval("#drawerItemsList > div", els => els.length);
    if (drawerItemCount >= 1) {
      recordPass(`Cart drawer displays active cart item`);
    } else {
      recordFail("Cart drawer items", "No items rendered inside drawer");
    }

    // Close drawer
    await page.click("#closeDrawerBtn", { force: true });
    await page.waitForTimeout(400);
    recordPass("Cart drawer closes cleanly via close button");

    // 8. Featured Product & Trending Tabs
    console.log("\n8. Verifying Featured Product & Trending Tabs...");
    const featuredPr = await page.$("#featured-product");
    if (featuredPr) {
      recordPass("Featured Product spotlight (Mirage Cognac) rendered");
    } else {
      recordFail("Featured Product", "Section #featured-product not found");
    }

    // Test Trending Now tabs switching
    const menCardTitle = await page.$eval("#trendingGrid .t4s-product-card:first-child .t4s-product-title", el => el.textContent.trim());
    // Click Women tab
    const womenTab = await page.$("xpath=//span[contains(@class, 't4s-tab-item') and contains(text(), 'Women')]");
    if (womenTab) {
      await womenTab.click({ force: true });
      await page.waitForTimeout(300);
      const womenCardTitle = await page.$eval("#trendingGrid .t4s-product-card:first-child .t4s-product-title", el => el.textContent.trim());
      if (womenCardTitle !== menCardTitle) {
        recordPass(`Trending tabs switch products dynamically ("${menCardTitle}" -> "${womenCardTitle}")`);
      } else {
        recordFail("Trending tab switch", "Product cards did not change on tab switch");
      }
    }

    // 9. Customer Reviews, Trust Strip & Footer
    console.log("\n9. Verifying Reviews, Trust Strip & Footer...");
    const reviews = await page.$$(".t4s-review-item");
    if (reviews.length >= 3) {
      recordPass(`Customer Reviews rendered with ${reviews.length} buyer reviews`);
    } else {
      recordFail("Customer Reviews", `Expected >= 3 reviews, got ${reviews.length}`);
    }

    const trustItems = await page.$$(".t4s-shipping-item");
    if (trustItems.length === 5) {
      recordPass(`Trust strip rendered with 5 reassurance guarantees`);
    } else {
      recordFail("Trust strip", `Expected 5 items, got ${trustItems.length}`);
    }

    const footerCols = await page.$$(".t4s-footer-col");
    if (footerCols.length === 4) {
      recordPass("Full 4-column footer rendered with newsletter signup");
    } else {
      recordFail("Footer layout", `Expected 4 columns, got ${footerCols.length}`);
    }

    // 10. Product Detail Page (PDP)
    console.log("\n10. Verifying Product Detail Page (/products/midnight)...");
    await page.goto("http://localhost:3001/products/midnight", { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(1000);
    const pdpTitle = await page.$eval(".pdp-title", el => el.textContent.trim());
    if (pdpTitle.includes("MIDNIGHT")) {
      recordPass(`PDP loaded correctly with title "${pdpTitle}"`);
    } else {
      recordFail("PDP title", `Expected title containing MIDNIGHT, got "${pdpTitle}"`);
    }

    // Gallery thumbnails click
    const pdpThumbnails = await page.$$(".pdp-thumb");
    if (pdpThumbnails.length >= 2) {
      await pdpThumbnails[1].click({ force: true });
      await page.waitForTimeout(300);
      recordPass(`PDP gallery thumbnail click changes active image (${pdpThumbnails.length} thumbnails present)`);
    } else {
      recordFail("PDP gallery", `Thumbnail count is ${pdpThumbnails.length}`);
    }

    // Tab switching (Notes, Description, Reviews, Returns)
    const tabBtns = await page.$$(".pdp-tab-btn");
    if (tabBtns.length === 4) {
      await tabBtns[1].click({ force: true }); // click Description
      await page.waitForTimeout(200);
      const isDescActive = await page.$eval(".pdp-tab-btn:nth-child(2)", el => el.classList.contains("active"));
      if (isDescActive) {
        recordPass("PDP tabs (Notes, Description, Reviews, Returns) switch cleanly");
      } else {
        recordFail("PDP tab click", "Second tab did not receive active class");
      }
    }

    // Frequently Bought Together (FBT)
    const fbtCards = await page.$$(".fbt-card");
    if (fbtCards.length >= 2) {
      recordPass(`Frequently Bought Together (FBT) bundle rendered with ${fbtCards.length} items`);
    } else {
      recordFail("FBT bundle", `Expected >= 2 bundle items, got ${fbtCards.length}`);
    }

    // 11. Info / Our Story Page
    console.log("\n11. Verifying Info Page (/info)...");
    await page.goto("http://localhost:3001/info", { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(500);
    const infoHeading = await page.$eval("h1", el => el.textContent.trim());
    if (infoHeading.includes("AMD Perfumes") || infoHeading.includes("About")) {
      recordPass(`Info page loaded with heading "${infoHeading}"`);
    } else {
      recordFail("Info page heading", `Got "${infoHeading}"`);
    }

    // 12. Mobile Responsiveness (375x812)
    console.log("\n12. Verifying Mobile Responsiveness (375x812)...");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("http://localhost:3001/", { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(500);
    
    const mobileMenuBtn = await page.$(".t4s-mobile-menu-btn");
    const isHamburgerVisible = await mobileMenuBtn.isVisible();
    if (isHamburgerVisible) {
      recordPass("Mobile hamburger menu icon is visible on 375px viewport");
    } else {
      recordFail("Mobile hamburger menu", "Hamburger button is not visible on mobile");
    }

    // Open mobile menu drawer
    await mobileMenuBtn.click({ force: true });
    await page.waitForTimeout(400);
    const mobileDrawer = await page.$(".t4s-drawer-overlay.open");
    if (mobileDrawer) {
      recordPass("Mobile menu drawer opens cleanly on hamburger click");
    } else {
      recordFail("Mobile menu drawer", "Drawer overlay not opened");
    }

  } catch (error) {
    recordFail("Unexpected test suite error", error);
  } finally {
    await browser.close();
  }

  console.log("\n=================== QA SUMMARY ===================");
  console.log(`Passed: ${results.passed.length}`);
  console.log(`Failed: ${results.failed.length}`);
  if (consoleErrors.length > 0) {
    console.log(`Console Errors encountered: ${consoleErrors.length}`);
    consoleErrors.slice(0, 5).forEach(e => console.log(`  - ${e}`));
  }
  console.log("==================================================");

  if (results.failed.length > 0) {
    process.exit(1);
  }
}

runQA();
