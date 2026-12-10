/**
 * One place for the product's name.
 *
 * The site is Chinese-only (`<html lang="zh-CN">`), so the brand is written the way
 * a Chinese reader would say it: 织女, with the English kept in parentheses so the
 * GitHub org, Maven coordinates and the like stay findable. Module names
 * (`weaver-girl-api`, `weaver-girl-agent`), URLs, JSON field values and terminal
 * commands are identifiers, not prose — those keep their English spelling.
 */
export const BRAND_NAME = "织女";
export const BRAND_EN = "Weaver Girl";

/** 织女（Weaver Girl） — for a stand-alone slot such as the header, footer or a page title. */
export const BRAND = `${BRAND_NAME}（${BRAND_EN}）`;

/** 织女 — for running text, where the parenthetical would read as clutter. */
export const BRAND_CN = BRAND_NAME;
