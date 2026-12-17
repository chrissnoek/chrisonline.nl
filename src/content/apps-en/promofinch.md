---
title: 'PromoFinch: Shopify Discount Margin Checker'
description: 'Check Shopify percentage discounts against price and gross-margin limits. Monitor campaign changes and review missing costs with read-only PromoFinch.'
heroTitle: 'Check Shopify discount prices & margins.'
intro: 'PromoFinch checks supported percentage discounts against your price floor and estimated gross-margin limits. Review missing costs and monitor changes during your sale.'
updatedDate: 2026-12-17
relatedGuide: 'check-shopify-discount-margins'
tagline: 'Check discount prices and estimated gross margins before your sale.'
audience: 'Shopify teams running recurring promotions with available product costs and their own price or gross-margin limits.'
features:
  - 'Check supported percentage discounts against your price and estimated gross-margin limits'
  - 'Review missing costs, pricing issues and the inputs behind each calculation'
  - 'Monitor campaign changes and compare final prices with approved starting values'
coverAlt: 'PromoFinch showing an active campaign monitor, approved starting values and a completed promotion check in a test store.'
galleryAlts:
  - 'PromoFinch test findings showing a discounted price below the price floor and an estimated gross margin below the selected limit, with calculation inputs.'
  - 'PromoFinch rules for minimum price, minimum estimated gross margin, maximum discount and a required usable product cost.'
---

## Which Shopify variants fall below my price floor after a 20% discount?

PromoFinch checks supported percentage discounts against a minimum selling price and an
estimated gross margin you choose. It shows the inputs behind each finding, so you can
review individual variants before a sale.

Take two sizes of a jacket that both sell for $100. A 20% discount brings each down to $80.
If your price floor is $85, both sizes fall below it. Their margins tell a different story.

- **Small costs $60.** The $20 left on an $80 sale gives an estimated gross margin of 25%.
- **Medium costs $70.** The $10 left on an $80 sale gives an estimated gross margin of 12.5%.

Only medium falls below a 20% margin threshold. If a third size has no recorded cost, its margin
is unknown. PromoFinch flags missing costs for review.

## How do I check a campaign before it goes live?

Set your minimum price, minimum estimated gross margin and maximum discount. Select a supported
Shopify product discount and run the first check. Review missing costs and unsupported conditions
alongside the price and margin findings. Use the
[discount margin guide](/en/guides/check-shopify-discount-margins/) to check the arithmetic or
[calculate the maximum discount for one variant](/en/tools/discount-margin/).

## Monitor changes during and after a promotion

When a complete check passes before the promotion ends, PromoFinch saves the starting prices
and automatically starts monitoring. After the campaign and your waiting period, it compares
prices with those starting values. This can help
your team investigate a changed selling price or compare-at price.

Filterable findings, CSV exports and email notifications for relevant changes support follow-up.
PromoFinch does not change prices or discounts and does not automatically restore campaign prices.

## Understand what the discount check covers

PromoFinch supports a defined subset of basic Shopify percentage discount codes and automatic
product percentage discounts. It calculates using the store's base currency and available
product costs. It is not a full checkout simulation or a net-profit calculation.

Other discount constructions and uncertain conditions are reported as unsupported. A basic
discount with an active or scheduled Shopify Rollout is outside the supported check. The app
does not infer buyer coverage from a discount's dates alone.

## Who is PromoFinch for?

PromoFinch fits e-commerce and merchandising teams with recurring promotions, maintained product
costs and defined price or gross-margin limits. Typical situations include a seasonal sale,
Black Friday or a campaign where several colleagues manage prices and discounts.

The useful question is: “Which supported promotion calculations now fall outside our rules?”
The app does not provide automatic repricing, universal discount coverage or legal price
compliance certification.

## Questions about PromoFinch

### Does PromoFinch change my prices or discounts?

No. PromoFinch is read-only. You review the findings and make any corrections in Shopify.

### Does PromoFinch block a discount or restore prices automatically?

No. It reports findings for your team to review. It does not block checkout discounts,
change selling prices or automatically restore prices after a sale.

### Is gross margin the same as net profit?

No. The estimate uses the calculated selling price and available product cost in your store's
base currency. Shipping, taxes, payment fees and other business costs are not a net-profit
calculation.

### Does the app support every Shopify discount?

No. Only supported percentage discounts with sufficiently clear inputs are calculated.
Unknown or uncertain conditions are visible. Full checkout behavior, customer-specific prices,
all discount combinations and active or scheduled Rollouts are outside the supported check.

### What does a successful check mean?

It means the selected rules and supported calculations passed with the available data.
It does not guarantee campaign profit, legal compliance or every possible checkout outcome.

### Where can I install PromoFinch?

Install through the [Shopify App Store](https://apps.shopify.com/promoproof-3), where you can find
current pricing and trial details. The app interface is in English. The listing URL retains
the app's earlier internal working name, PromoProof.

## Built and supported by Chris Online

PromoFinch is designed and developed by Chris Snoek, Chris Online, and has been publicly
available since 6 October 2026. Screenshots on this page show real checks in a test store.
Contact [info@chrisonline.nl](mailto:info@chrisonline.nl) with product or setup questions.
