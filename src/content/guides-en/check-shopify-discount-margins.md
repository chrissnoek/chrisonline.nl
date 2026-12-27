---
title: 'How to Check Shopify Discount Prices & Gross Margins'
description: 'Calculate the gross margin after a Shopify discount, with or without VAT, and find codes that still work on sale items before your sale starts.'
intro: 'A discount percentage is not a margin percentage. Calculate the selling price first, then compare the estimated gross margin with the rule your team chose.'
answer: 'For a supported percentage discount, multiply selling price by one minus the discount rate. Take out any VAT that is included. Estimated gross margin is that price minus product cost, divided by that price, times 100. Also check which always-on codes still work on items that are already reduced.'
pubDate: 2026-10-13
updatedDate: 2026-12-27
appId: 'promofinch'
appName: 'PromoFinch'
keyTakeaways:
  - 'Gross margin is calculated against the discounted selling price, without VAT.'
  - 'A missing cost is an unknown input, not a zero cost.'
  - 'Check which products and buyers qualify before the sale.'
  - 'A welcome or influencer code can also cut the price of items already on sale.'
---

[Try the discount and gross margin calculator](/en/tools/discount-margin/) with your own numbers.

## Calculate the price after a percentage discount

Start with the current selling price, product cost and the discount rate for the selected
variant. Keep the inputs in the store's base currency. For a simple supported percentage
discount, the calculation is:

**Discounted price = selling price × (1 − discount rate)**

**Estimated gross margin = (discounted price − product cost) ÷ discounted price × 100**

If the discounted price is zero or the cost is unavailable, do not report a normal margin
percentage. Resolve the inputs first. This estimate is not net profit: shipping, payment fees
and other business costs need a separate assessment.

## Worked example: $100 price, $70 cost, 20% discount

These are illustrative inputs, not results from a merchant or a real campaign.

| Input or result             | Example                      |
| --------------------------- | ---------------------------- |
| Current selling price       | $100                         |
| Product cost                | $70                          |
| Discount                    | 20%                          |
| Calculated discounted price | $80                          |
| Estimated gross margin      | 12.5%                        |
| Example minimum price rule  | $85 — below the chosen limit |
| Example minimum margin rule | 20% — below the chosen limit |

The product has $10 left between the discounted selling price and its recorded product cost.
Dividing that $10 by the $80 discounted selling price gives a 12.5% estimated gross margin.
It is not 30%, which would describe the margin before this discount.

The thresholds are your team's choices. This example does not recommend a universal price
floor or margin target.

## What if my Shopify prices include VAT?

Many European stores show prices with VAT included, while the cost per item is recorded without it.
Divide the discounted price by one plus the VAT rate before you calculate the margin.

A price of €80 including 21% VAT is €66.12 without VAT. With a cost of €60, €6.12 is left. That is a
gross margin of **9.25%**, not the 25% you get when you forget the VAT.

## How much can I discount an item and still keep a 20% gross margin?

Divide the unit cost by one minus your target margin as a decimal. For a $70 item cost and
a 20% target, the lowest selling price is **$70 ÷ 0.80 = $87.50**. On a $100 item, that leaves
room for a 12.5% discount. If your separate price floor is $90, use the higher price of $90.
The largest discount in that case is 10%.

Use a consistent tax basis, a positive selling price and a target below 100%. Round a required
minimum price up to the nearest cent where necessary, then check the actual discounted price.

## How do I find Shopify variants missing a cost per item before a sale?

Export the products in the promotion as a Shopify product CSV. Filter the variant rows
for a blank **Cost per item**. Use the SKU or the product handle and option values to
identify each variant. Skip rows that only add an image. Check the flagged variants in
Shopify and enter verified costs before running the margin check again.

Shopify explains [how to record cost per item for each variant](https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item).
Changing a cost today does not update the cost recorded on earlier orders.

## Which products and buyers qualify for the discount?

Check which products and buyers the discount applies to, its dates and whether other
discounts can combine with it. Shopify's
[discount combination documentation](https://help.shopify.com/en/manual/discounts/discount-combinations)
explains why checkout behavior needs its own review. A simple calculation cannot represent
every combination, customer condition or checkout outcome.

## Do always-on codes still work on your sale items?

A welcome, influencer or loyalty code often stays active all year. It may also apply to products you
have already reduced. A jacket reduced from $100 to $80 sells for $72 when a customer adds a 10%
code. Before each sale, list the active codes and the products they apply to. A common solution is to
limit those codes to a collection of full-price products.

## Choose a spreadsheet or an app

A spreadsheet can work for a small, one-off promotion with clear inputs. Repeat the calculation when
prices, costs or discounts change.

[PromoFinch](/en/shopify-apps/promofinch/) does the check for your whole store. The first check is
free and starts when you open the app. It lists sale items that still accept a live percentage code,
products at or below cost, and products without a cost. You can also test a percentage before you
create the discount. The paid Watch plan checks every day and emails you when a new problem appears.

## Know what PromoFinch can check

PromoFinch calculates active percentage codes and automatic percentage discounts, and combined codes
where Shopify's rules allow it. Fixed amounts, buy X get Y, market-specific discounts, subscription
discounts, discounts from other apps and discounts in a Shopify Rollout are listed as not checked,
with the reason. Prices are checked in your store currency.

The app only reads your store. It does not block a discount at checkout, change prices or calculate
net profit.

## A checklist before your sale

1. Confirm the cost per item for each variant.
2. Check whether your prices include VAT, and at which rate.
3. List every active code and automatic discount, including the ones without an end date.
4. Decide which codes may apply to products that are already reduced.
5. Calculate the lowest price a customer can pay, and compare it with your minimum price and margin.
6. Place a test order before the sale starts, and check again when prices or codes change.

See [which discounts PromoFinch checks and how to install it](/en/shopify-apps/promofinch/).
