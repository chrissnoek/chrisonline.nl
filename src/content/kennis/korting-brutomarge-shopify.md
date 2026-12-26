---
title: 'Hoeveel korting kun je in Shopify geven met behoud van je brutomarge?'
description: 'Bereken per variant de actieprijs, geschatte brutomarge en maximale korting. Controleer je minimumprijs en spoor ontbrekende kostprijzen op vóór je sale.'
intro: 'Twee maten van dezelfde jas doen mee aan je sale. Toch kan 20% korting voor de ene maat prima uitpakken en voor de andere onder je margegrens uitkomen. Zeker als je de btw meerekent.'
answer: 'Deel de kostprijs door 1 min je gewenste brutomarge als decimaal en tel de btw erbij op. Bij €50 kosten, 20% gewenste brutomarge en 21% btw is de laagste verkoopprijs €75,63. Vanaf €100 kun je dan maximaal 24,37% korting geven, tenzij je eigen minimumprijs hoger ligt.'
category: 'Kortingen'
pubDate: 2026-12-17
updatedDate: 2026-12-26
readingMinutes: 5
order: 5
featured: false
keyTakeaways:
  - 'Reken met de prijs die de klant na de korting betaalt, zonder de btw die erin zit.'
  - 'Controleer de kostprijs per variant, ook als alle maten dezelfde verkoopprijs hebben.'
  - 'Gebruik de hoogste van je eigen minimumprijs en de prijs die je marge vereist.'
  - 'Zonder kostprijs blijft de brutomarge onbekend.'
faqs:
  - question: 'Moet ik de btw van mijn verkoopprijs aftrekken om mijn marge te berekenen?'
    answer: 'Ja, als je winkelprijzen inclusief btw zijn. Deel de prijs bij 21% btw door 1,21. Van een jas van €80 blijft dan €66,12 over. Bij een kostprijs van €60 is je brutomarge 9,25%, niet 25%.'
  - question: 'Waarom blijft er bij 20% korting op een product met 30% brutomarge geen 10% marge over?'
    answer: 'De noemer verandert. Bij €100 verkoopprijs zonder btw en €70 kosten is de brutomarge 30%. Na de korting deel je de resterende €10 door de nieuwe verkoopprijs van €80. Dat geeft 12,5%.'
  - question: 'Kan ik ook een korting controleren als mijn kostprijs ontbreekt?'
    answer: 'Je kunt de actieprijs nog wel vergelijken met je minimumprijs. Voor een schatting van de brutomarge moet je eerst de kostprijs van de variant achterhalen.'
  - question: 'Blokkeert PromoFinch een korting onder mijn minimumprijs?'
    answer: 'Nee. PromoFinch laat zien welke producten te goedkoop worden en hoe dat is berekend. Je past de actie zelf in Shopify aan.'
---

[Bereken je actieprijs, brutomarge en maximale korting](/tools/kortingsmarge/) met je eigen bedragen.

## Wat doet 20% korting met je marge?

Neem de huidige verkoopprijs, de kostprijs per variant en het kortingspercentage. De meeste
Nederlandse winkels tonen prijzen inclusief btw, terwijl de kostprijs meestal zonder btw is
ingevuld. Haal de btw daarom eerst uit de verkoopprijs. In dit voorbeeld kost een jas €100 inclusief
21% btw en geldt de korting één keer.

1. Vermenigvuldig de verkoopprijs met 0,80. De klant betaalt €80.
2. Deel die €80 door 1,21. Zonder btw houd je €66,12 over.
3. Trek de kostprijs van €50 af. Het verschil is €16,12.
4. Deel die €16,12 door €66,12 en vermenigvuldig met 100. Je geschatte brutomarge is **24,38%**.

Wie de btw vergeet, komt op 37,5% uit en denkt dus ruim te zitten.

Bij een andere maat van dezelfde jas kan de uitkomst anders zijn. Hieronder geldt voor
alle maten een minimale brutomarge van 20%.

| Maat | Kostprijs zonder btw | Actieprijs | Brutomarge |
| ---- | -------------------- | ---------- | ---------- |
| S    | €50                  | €80        | 24,38%     |
| M    | €55                  | €80        | 16,81%     |
| L    | Onbekend             | €80        | Onbekend   |

Maat S voldoet aan de marge-eis. Maat M zit eronder. Zoek voor maat L eerst de kostprijs op
in Shopify of bij je leverancier. Een lege kostprijs invullen als nul zou ten onrechte een
marge van 100% opleveren.

## Hoe bereken je de maximale korting per variant?

Bereken eerst de prijs waarbij je voor maat M precies 20% brutomarge overhoudt. Tel daarna de btw
erbij op, want die prijs staat ook in je winkel.

**Laagste prijs voor die marge = €55 ÷ (1 − 0,20) × 1,21 = €83,19.**

Bij een oorspronkelijke prijs van €100 geeft dat maximaal **16,81% korting**. Heb je ook een eigen
minimumprijs, dan telt de hoogste van de twee. Met een minimumprijs van €85 is er nog ruimte voor
15% korting.

Rond een benodigde minimumprijs naar boven af op hele centen. Controleer daarna de werkelijke
actieprijs opnieuw. Deze berekening gebruikt een positieve verkoopprijs en een gewenste marge kleiner
dan 100%. Verzendkosten, betaalfees en andere bedrijfskosten kunnen het uiteindelijke resultaat
verder beïnvloeden.

## Hoe vind je varianten zonder kostprijs vóór de actie?

Exporteer de producten uit je actie als CSV uit Shopify. Filter de variantregels op een
lege waarde in **Cost per item**. Controleer per maat of kleur de SKU of de optiegegevens.
Laat regels die alleen een extra afbeelding bevatten buiten beschouwing. Een ingevulde nul
en een leeg veld hebben een andere betekenis.

Controleer de gevonden varianten in Shopify en vul alleen bekende kosten in. Shopify legt uit
[waar je de kostprijs per variant vastlegt](https://help.shopify.com/nl/manual/products/details/product-pricing/cost-per-item).
Een nieuwe kostprijs verandert de kosten van eerdere bestellingen niet.

## Hoe controleer je de hele actie in Shopify?

Maak voor een losse actie een lijst met één regel per variant. Noteer prijs, kostprijs,
korting, actieprijs en beide grenzen. Filter op ontbrekende kosten en op varianten die onder
een van de grenzen komen. Test ook wat er gebeurt als klanten kortingen mogen
[combineren in Shopify](https://help.shopify.com/nl/manual/discounts/discount-combinations).

## Werken je doorlopende codes ook op saleartikelen?

Een welkomst- of influencercode staat vaak het hele jaar aan. Zo'n code kan ook werken op
artikelen die je al hebt afgeprijsd. Van een jas van €100 die in de sale €80 kost, blijft met een
code van 10% nog €72 over. Controleer daarom voor iedere sale welke codes actief zijn en voor welke
producten ze gelden. Een veelgebruikte oplossing is een collectie met alleen niet-afgeprijsde
producten, waarvoor de code wel geldt.

Voor die controle heb ik [PromoFinch](/werk/promofinch/) gebouwd. De app laat gratis zien welke
saleartikelen nog een procentuele code accepteren en welke producten je op of onder de kostprijs
verkoopt. Zijn je prijzen inclusief btw, dan rekent de app de marge zonder btw. Je kunt ook een
percentage testen voordat je de korting aanmaakt. Vaste bedragen, koop X krijg Y en kortingen uit
andere apps staan apart als niet gecontroleerd.

PromoFinch leest alleen mee. Je past kortingen zelf aan in Shopify en test daarna de checkout.
