---
title: 'Hoeveel korting kun je in Shopify geven met behoud van je brutomarge?'
description: 'Bereken per variant de actieprijs, geschatte brutomarge en maximale korting. Controleer je minimumprijs en spoor ontbrekende kostprijzen op vóór je sale.'
intro: 'Twee jassen van €100 doen mee aan dezelfde actie. Toch kan 20% korting voor de ene maat prima uitpakken en voor de andere onder je margegrens uitkomen.'
answer: 'Deel de kostprijs door 1 min je gewenste brutomarge als decimaal. Bij €70 kosten en 20% gewenste brutomarge is de laagste verkoopprijs €87,50. Vanaf €100 kun je dan maximaal 12,5% korting geven, tenzij je eigen minimumprijs hoger ligt.'
category: 'Kortingen'
pubDate: 2026-12-17
updatedDate: 2026-12-17
readingMinutes: 4
order: 5
featured: false
keyTakeaways:
  - 'Reken met de prijs die de klant na de korting betaalt.'
  - 'Controleer de kostprijs per variant, ook als alle maten dezelfde verkoopprijs hebben.'
  - 'Gebruik de hoogste van je eigen minimumprijs en de prijs die je marge vereist.'
  - 'Zonder kostprijs blijft de brutomarge onbekend.'
faqs:
  - question: 'Waarom blijft er bij 20% korting op een product met 30% brutomarge geen 10% marge over?'
    answer: 'De noemer verandert. Bij €100 verkoopprijs en €70 kosten is de brutomarge 30%. Na de korting deel je de resterende €10 door de nieuwe verkoopprijs van €80. Dat geeft 12,5%.'
  - question: 'Kan ik ook een korting controleren als mijn kostprijs ontbreekt?'
    answer: 'Je kunt de actieprijs nog wel vergelijken met je minimumprijs. Voor een schatting van de brutomarge moet je eerst de kostprijs van de variant achterhalen.'
  - question: 'Blokkeert PromoFinch een korting onder mijn minimumprijs?'
    answer: 'Nee. PromoFinch laat je de afwijking en de berekening zien. Je past de actie zelf in Shopify aan.'
---

## Wat doet 20% korting met je marge?

Neem de huidige verkoopprijs, de kostprijs per variant en het kortingspercentage. Reken in
dezelfde valuta en gebruik voor alle bedragen dezelfde btw-basis. In dit voorbeeld zijn de
bedragen exclusief btw. De korting geldt één keer voor het product.

1. Vermenigvuldig de verkoopprijs met 0,80. Van €100 blijft een actieprijs van €80 over.
2. Trek de kostprijs van €70 af. Het verschil is €10.
3. Deel die €10 door de actieprijs van €80 en vermenigvuldig met 100. Je geschatte brutomarge is **12,5%**.

Bij een andere maat van dezelfde jas kan de uitkomst anders zijn. Hieronder geldt voor
alle maten een minimale brutomarge van 20%.

| Maat | Kostprijs | Actieprijs | Brutomarge |
| ---- | --------- | ---------- | ---------- |
| S    | €60       | €80        | 25%        |
| M    | €70       | €80        | 12,5%      |
| L    | Onbekend  | €80        | Onbekend   |

Maat S voldoet aan de marge-eis. Maat M zit eronder. Zoek voor maat L eerst de kostprijs op
in Shopify of bij je leverancier. Een lege kostprijs invullen als nul zou ten onrechte een
marge van 100% opleveren.

## Hoe bereken je de maximale korting per variant?

Stel dat je voor maat M een minimumprijs van €85 gebruikt. Bij die prijs blijft
€15 op €85 over, ongeveer 17,65%. Dat is te weinig voor je eigen marge-eis van 20%.

Bereken daarom eerst de prijs waarbij je precies 20% brutomarge overhoudt.

**Laagste prijs voor die marge = €70 ÷ (1 − 0,20) = €87,50.**

Vergelijk dat bedrag met je minimumprijs van €85. De hoogste grens is €87,50. Bij een
oorspronkelijke prijs van €100 geeft dat maximaal **12,5% korting**. Als je in plaats
daarvan een minimumprijs van €90 hanteert, is er nog ruimte voor 10% korting.

Rond een benodigde minimumprijs zo nodig naar boven af op hele centen. Controleer daarna de
werkelijke actieprijs opnieuw. Deze berekening gebruikt een positieve verkoopprijs en een
gewenste marge kleiner dan 100%. Verzendkosten, betaalfees en andere bedrijfskosten kunnen
het uiteindelijke resultaat verder beïnvloeden.

## Hoe controleer je de hele actie in Shopify?

Maak voor een losse actie een lijst met één regel per variant. Noteer prijs, kostprijs,
korting, actieprijs en beide grenzen. Filter op ontbrekende kosten en op varianten die onder
een van de grenzen komen. Test ook wat er gebeurt als klanten kortingen mogen
[combineren in Shopify](https://help.shopify.com/nl/manual/discounts/discount-combinations).

Voor terugkerende controles heb ik [PromoFinch](/werk/promofinch/) gebouwd. Je kunt er
ondersteunde procentuele productkortingen mee toetsen aan je prijs- en margegrenzen.
De app toont ontbrekende kostprijzen en voorwaarden die buiten de berekening vallen.
Na je eerste controle kun je de uitgangswaarden vastleggen en wijzigingen tijdens de actie volgen.

De berekening van de maximale korting hierboven kun je zelf gebruiken om de actie te ontwerpen.
PromoFinch controleert de gekozen korting. Je blijft zelf verantwoordelijk voor aanpassingen
in Shopify en het testen van de uiteindelijke checkout.
