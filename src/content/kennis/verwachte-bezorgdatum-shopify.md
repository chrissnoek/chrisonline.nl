---
title: 'Verwachte bezorgdatum in Shopify rond weekenden en feestdagen'
description: 'Toon een bezorgdatum op je Shopify-productpagina. Test je besteltijd, werkdagen en Nederlandse feestdagen aan de hand van een bestelling rond kerst.'
intro: 'Op donderdag 24 december besteld, vrijdag in huis? Als je op eerste kerstdag gesloten bent, geeft zo’n vaste belofte klanten een verkeerde datum.'
answer: 'Stel per werkdag een uiterste besteltijd in en tel verwerking en transport apart in werkdagen. Met Delivery Promise NL kun je Nederlandse feestdagen en eigen sluitingsdagen overslaan en de verwachte bezorgdatum bij de koopknop tonen.'
category: 'Levering'
pubDate: 2026-09-05
updatedDate: 2026-12-17
readingMinutes: 8
order: 2
featured: false
keyTakeaways:
  - 'Vertaal “x werkdagen” naar een concrete datum of periode wanneer dat betrouwbaar kan.'
  - 'Neem cutoffs, weekenden, feestdagen en afwijkende producten mee in dezelfde berekening.'
  - 'Zeg verwacht, niet gegarandeerd, tenzij de operatie die garantie werkelijk draagt.'
  - 'Meet naast conversie ook te late leveringen, contactvragen en annuleringen.'
faqs:
  - question: 'Kan ik een eigen sluitingsdag toevoegen naast Nederlandse feestdagen?'
    answer: 'Ja. In Delivery Promise NL kun je bijvoorbeeld een dag voor voorraadtelling uitsluiten. Controleer in de voorvertoning wat er verandert voor bestellingen vlak voor die datum.'
  - question: 'Kan Shopify standaard een verwachte bezorgdatum op de productpagina tonen?'
    answer: 'Shopify heeft eigen bezorgdatumopties. Shop Promise kan voor geschikte winkels ook datums op productpagina’s tonen. Controleer de actuele voorwaarden. Een appblok kan helpen wanneer je je eigen Nederlandse kalender, cutoffs en productuitzonderingen wilt beheren.'
  - question: 'Waar toon je een verwachte bezorgdatum?'
    answer: 'Toon de belangrijkste verwachting dicht bij de koopknop en herhaal of bevestig relevante leveringsinformatie later in winkelmand en checkout zonder tegenstrijdige datums.'
  - question: 'Garandeert Delivery Promise NL de bezorgdatum?'
    answer: 'Nee. De app berekent een verwachte datum of periode volgens de ingestelde regels en doet geen carrier- of bezorggarantie.'
---

## Hoe voorkom je dat je webshop rond kerst ‘morgen in huis’ belooft?

Vervang een vaste levertijd door een berekening op basis van de dagen waarop je kunt verzenden
en bezorgen. Bekijk ook de tekst in je aankondigingsbalk, onder de koopknop en in je
verzendbeleid. Eén achtergebleven belofte kan de juiste datum op je productpagina tegenspreken.

Ik heb dit voorbeeld met de rekenregels van [Delivery Promise NL](/werk/delivery-promise-nl/)
getest. De winkel werkt maandag tot en met vrijdag, verwerkt bestellingen vóór 16.00 uur nog
dezelfde dag en rekent één werkdag voor vervoer. Beide kerstdagen zijn uitgesloten.
Alle tijden zijn Nederlandse tijd.

| Besteld op 24 december 2026 | Verwachte verzending | Verwachte bezorging |
| --------------------------- | -------------------- | ------------------- |
| 15.59 uur                   | do 24 december       | ma 28 december      |
| 16.00 uur                   | ma 28 december       | di 29 december      |
| 16.01 uur                   | ma 28 december       | di 29 december      |

De eerste bestelling kan donderdag nog mee. Vrijdag is het eerste kerstdag en in het weekend
werkt deze winkel niet. De eerste transportdag is dus maandag. Vanaf precies 16.00 uur moet
ook de verwerking tot maandag wachten. Daardoor verschuift de verwachte bezorging naar dinsdag.

Wil je de eerste twee tijden zelf testen? Vul in Delivery Promise NL bij **Peilmoment (ISO)**
eerst `2026-12-24T14:59:00Z` in en daarna `2026-12-24T15:00:00Z`. In december is het in
Amsterdam een uur later dan de UTC-tijd in deze voorbeelden.

Dit is een rekenvoorbeeld. Controleer het feestdagenrooster van je vervoerder voordat je de
instellingen voor je eigen winkel overneemt.

## Begin met de bezorgdatumopties van Shopify

Shopify biedt eigen bezorgdatumopties. Handmatige datumbereiken gebruiken ingestelde
verwerkingstijd en transporttijd; andere opties zijn afhankelijk van de winkel en inrichting.
Shop Promise kan voor geschikte winkels ook informatie op productpagina’s tonen. Controleer
de actuele [Shopify-bezorgdatumopties](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview)
en [voorwaarden voor Shop Promise](https://help.shopify.com/en/manual/fulfillment/setup/shop-promise/activate)
voordat je een extra oplossing kiest.

Wil je op de productpagina een verwachting vanuit je eigen Nederlandse werkkalender,
cutoffs, feestdagen en productuitzonderingen? Dan is een beheersbaar appblok zoals
Delivery Promise NL een gerichte optie. Stem die boodschap af op eventuele datums van
Shopify verderop in de bestelling.

## Bouw de berekening vanuit de operatie

Een bruikbare verwachting combineert minimaal:

- de lokale tijdzone van de fulfilmentoperatie;
- werkdagen en een cutoff per dag;
- verwerkingstijd vóór verzending;
- verwachte transporttijd;
- weekenden en officiële feestdagen;
- geplande sluitingsdagen;
- uitzonderingen voor producten die afwijken.

Leg ook vast wat “0 verwerkingsdagen” betekent en hoe een bestelling precies op de cutoff wordt
behandeld. Zulke randen veroorzaken anders verschillen tussen preview, storefront en servicebelofte.

## Test je eigen kalender

1. Kies in de voorvertoning een vrijdag vóór een gesloten maandag. Test één minuut vóór je uiterste besteltijd, precies op die tijd en één minuut erna.
2. Haal de sluitingsdag tijdelijk uit je concept en vergelijk de uitkomst in de voorvertoning. Herstel je kalender voordat je publiceert.
3. Herhaal de test met een product dat extra verwerkingstijd heeft. Controleer welke productregel de app gebruikt.
4. Vergelijk de boodschap op de productpagina met de datum in je checkout, als je daar een datum toont.

## Kies datum, periode of neutrale levertijd

Een enkele datum is het duidelijkst, maar alleen verantwoord als de spreiding klein is. Gebruik een
periode wanneer fulfilment of transport varieert. Is de operatie nog onvoldoende voorspelbaar, dan
kan een eerlijke tekst als “verzending binnen 2–3 werkdagen” beter zijn dan schijnprecisie.

Zet altijd “verwacht” of vergelijkbare voorzichtige taal bij de uitkomst. De berekening is geen
carriertracking en weet niet automatisch van vertragingen onderweg.

## Plaats de boodschap waar de vraag ontstaat

De productpagina is logisch omdat variant, voorraadstatus en productuitzondering daar bekend zijn.
Plaats de kernboodschap dicht bij de koopknop, maar zorg dat zij visueel ondergeschikt blijft aan
producttitel, prijs en primaire actie. Geef indien nodig een korte uitleg van uitzonderingen en laat
dezelfde belofte niet botsen met algemene teksten in announcement bar, winkelmand of beleidspagina.

Controleer mobiel extra zorgvuldig: een leveringsblok mag de koopknop niet onnodig ver naar beneden
duwen en moet na een variantwissel begrijpelijk blijven.

## Wanneer Delivery Promise NL helpt

[Delivery Promise NL](/werk/delivery-promise-nl/) rekent voor Nederlandse en op Nederland gerichte
Shopify-winkels met Europe/Amsterdam, dagelijkse cutoffs, verwerking, transport, Nederlandse
feestdagen, sluitingsdagen en maximaal 25 regels voor producthandle, tag of leverancier. Een vaste
preview laat zien welke regel op een testmoment wordt toegepast. Daarna plaatst de merchant een
Nederlands of Engels OS 2.0-appblok in het producttemplate.

De app haalt via de Admin API geen product-, klant-, order-, voorraad- of trackingdata op
en doet geen bezorggarantie. Het appblok gebruikt handle, tags en leverancier uit de
productpagina om de ingestelde uitzondering te kiezen. Dat maakt hem geschikt voor een afgebakende productpagina-belofte, niet voor
postcode-, voorraad-, locatie- of carrierafhankelijke logistiek.

## Meet of de uitleg echt helpt

Leg vóór publicatie een nulmeting vast. Kijk vervolgens niet alleen naar productpagina-conversie,
maar ook naar contactvragen over levering, annuleringen vóór verzending, te late leveringen en
klachten over verwachtingen. Een hogere koopintentie is weinig waard als de belofte operationeel
niet wordt waargemaakt.

De beste leveringsboodschap is dus niet de snelste tekst, maar de duidelijkste verwachting die de
operatie consequent kan dragen.
