---
title: 'Verwachte bezorgdatum in Shopify rond weekenden en feestdagen'
description: 'Toon een bezorgdatum op je Shopify-productpagina. Test je besteltijd, werkdagen en Nederlandse feestdagen aan de hand van een bestelling rond kerst.'
intro: 'Op donderdag 24 december besteld, vrijdag in huis? Als je op eerste kerstdag gesloten bent, geeft zo’n vaste belofte klanten een verkeerde datum.'
answer: 'Stel per verzenddag een uiterste besteltijd in en reken apart met de dagen waarop je vervoerder bezorgt. Sla feestdagen en eigen vrije dagen over. Met Delivery Promise NL toon je de verwachte bezorgdatum gratis bij de koopknop.'
category: 'Levering'
pubDate: 2026-09-05
updatedDate: 2026-12-26
readingMinutes: 8
order: 2
featured: false
keyTakeaways:
  - 'Vertaal “x werkdagen” naar een concrete datum of periode wanneer dat betrouwbaar kan.'
  - 'Reken apart met de dagen waarop jij verzendt en de dagen waarop je vervoerder bezorgt.'
  - 'Zeg verwacht, niet gegarandeerd, tenzij de operatie die garantie werkelijk draagt.'
  - 'Meet naast conversie ook te late leveringen, contactvragen en annuleringen.'
faqs:
  - question: 'Kan ik een eigen sluitingsdag toevoegen naast Nederlandse feestdagen?'
    answer: 'Ja. In Delivery Promise NL kun je bijvoorbeeld een dag voor voorraadtelling uitsluiten. Je ziet direct wat er verandert voor bestellingen vlak voor die datum.'
  - question: 'Kan Shopify standaard een verwachte bezorgdatum op de productpagina tonen?'
    answer: 'Shopify heeft eigen bezorgdatumopties. Shop Promise kan voor geschikte winkels ook datums op productpagina’s tonen. Controleer de actuele voorwaarden. Een appblok kan helpen als je zelf je verzenddagen, feestdagen en productregels wilt beheren.'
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
getest. De winkel verzendt van maandag tot en met vrijdag en verwerkt bestellingen vóór 16.00 uur
nog dezelfde dag. De vervoerder bezorgt de volgende dag, van maandag tot en met zaterdag. Op de twee
kerstdagen ligt alles stil. Alle tijden zijn Nederlandse tijd.

| Besteld op 24 december 2026 | Verwachte verzending | Verwachte bezorging |
| --------------------------- | -------------------- | ------------------- |
| 15.59 uur                   | do 24 december       | ma 28 december      |
| 16.00 uur                   | ma 28 december       | di 29 december      |
| 16.01 uur                   | ma 28 december       | di 29 december      |

De eerste bestelling kan donderdag nog mee. Vrijdag en zaterdag zijn kerstdagen en op zondag wordt
er niet bezorgd, dus het pakket komt op maandag. Vanaf precies 16.00 uur vertrekt de bestelling pas
op maandag. Daardoor verschuift de verwachte bezorging naar dinsdag.

In een gewone week maakt de zaterdag juist verschil. Wie op vrijdag 8 januari 2027 om 14.00 uur
bestelt, ziet zaterdag 9 januari. Bij een bestelling om 18.00 uur wordt dat dinsdag 12 januari.

Wil je dit zelf proberen? Open in Delivery Promise NL **Meer instellingen** en ga naar
**Tijdzone en ander bestelmoment**. Vul een datum en tijd in. Je leest dan de zin die een klant op
dat moment ziet, met de verzenddag en de bezorgdag erbij.

Dit is een rekenvoorbeeld. Controleer het feestdagenrooster van je vervoerder voordat je de
instellingen voor je eigen winkel overneemt.

## Begin met de bezorgdatumopties van Shopify

Shopify biedt eigen bezorgdatumopties. Handmatige datumbereiken gebruiken ingestelde
verwerkingstijd en transporttijd; andere opties zijn afhankelijk van de winkel en inrichting.
Shop Promise kan voor geschikte winkels ook informatie op productpagina’s tonen. Controleer
de actuele [Shopify-bezorgdatumopties](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview)
en [voorwaarden voor Shop Promise](https://help.shopify.com/en/manual/fulfillment/setup/shop-promise/activate)
voordat je een extra oplossing kiest.

Wil je op de productpagina een verwachting met je eigen verzenddagen, feestdagen en
productregels? Dan kun je een appblok zoals Delivery Promise NL gebruiken. Stem die datum af op de
datum die Shopify eventueel bij het afrekenen toont.

## Bouw de berekening vanuit de operatie

Een bruikbare verwachting combineert minimaal:

- de lokale tijdzone van de fulfilmentoperatie;
- verzenddagen en een uiterste besteltijd per dag;
- verwerkingstijd vóór verzending;
- verwachte transporttijd en de dagen waarop je vervoerder bezorgt;
- weekenden en officiële feestdagen;
- geplande sluitingsdagen;
- uitzonderingen voor producten die afwijken.

Leg ook vast wat “0 verwerkingsdagen” betekent en hoe een bestelling precies op de cutoff wordt
behandeld. Zulke randen veroorzaken anders verschillen tussen preview, storefront en servicebelofte.

## Test je eigen kalender

1. Kies een vrijdag vóór een gesloten maandag. Test één minuut vóór je uiterste besteltijd, precies op die tijd en één minuut erna.
2. Vink een feestdag tijdelijk uit en bekijk wat er met de datum gebeurt. Zet hem weer aan voordat je publiceert.
3. Voeg een regel toe voor een product dat extra verwerkingstijd heeft. Je ziet onder de regel welke datum daarbij hoort.
4. Vergelijk de zin op de productpagina met de datum bij het afrekenen, als je daar een datum toont.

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

[Delivery Promise NL](/werk/delivery-promise-nl/) is gemaakt voor Shopify-winkels die vanuit
Nederland of België verzenden. Je geeft antwoord op drie vragen: wanneer je verzendt, wie er bezorgt
en wanneer je dicht bent. Daarna plaats je het blok bij de koopknop, met een tekst in het Nederlands
of Engels. De datum tonen is gratis en je kunt drie producten, tags of leveranciers een eigen
levertijd geven. Met Plus krijg je 25 regels, eigen levertijden per land en aftellen tot je
besteltijd.

De app vraagt geen toegang tot je producten, bestellingen of klanten. Hij kijkt niet naar postcodes,
voorraadlocaties of vertragingen bij de vervoerder en geeft dus geen bezorggarantie.

## Meet of de uitleg echt helpt

Leg vóór publicatie een nulmeting vast. Kijk vervolgens niet alleen naar productpagina-conversie,
maar ook naar contactvragen over levering, annuleringen vóór verzending, te late leveringen en
klachten over verwachtingen. Een hogere koopintentie is weinig waard als de belofte operationeel
niet wordt waargemaakt.

De beste leveringsboodschap is dus niet de snelste tekst, maar de duidelijkste verwachting die de
operatie consequent kan dragen.
