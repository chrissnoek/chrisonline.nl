---
title: 'Mogen AI-zoekers je website lezen?'
description: 'Controleer robots.txt, de indexeringsregels en de broncode van je homepage. Ontdek wat elk signaal wel en niet vertelt.'
intro: 'Je website opent prima op je telefoon. Welke informatie krijgt een zoekrobot wanneer die dezelfde pagina opvraagt?'
answer: 'Controleer eerst de regels voor de juiste zoekrobot in robots.txt. Bekijk daarna de serverheaders, metatags en HTML van de uiteindelijke pagina. Toestemming om te lezen is slechts één voorwaarde voor zichtbaarheid.'
category: 'AI-vindbaarheid'
pubDate: 2026-12-15
updatedDate: 2026-12-15
readingMinutes: 2
order: -1
keyTakeaways:
  - 'OAI-SearchBot is bedoeld voor zoeken in ChatGPT. GPTBot gaat over modeltraining.'
  - 'Controleer naast robots.txt ook de instellingen op de pagina zelf.'
  - 'Een open website is geen garantie op een bronvermelding.'
---

## Begin bij de juiste domeinnaam

Typ je domein in de browser en kijk waar je uitkomt. Stuurt de website je door naar de versie met www? Bekijk dan ook robots.txt op dat uiteindelijke adres. Een subdomein kan een eigen bestand hebben.

Zoek naar een groep voor de betreffende robot en naar de algemene regels met een sterretje. Een eigen groep kan andere instructies geven dan de algemene groep. Kijk bovendien naar het pad. Een uitgesloten winkelmand zegt weinig over de toegang tot een openbare productpagina.

## Zoekverkeer en training zijn verschillende keuzes

[OpenAI beschrijft de zoekrobot OAI-SearchBot en de trainingsrobot GPTBot afzonderlijk](https://developers.openai.com/api/docs/bots/). Wil je gevonden worden in ChatGPT Search? Controleer dan de regel voor de zoekrobot. Voor de zoekfunctie van Perplexity kijk je naar PerplexityBot.

Controleer ook of je hostingpartij legitieme zoekrobots een foutmelding of een verificatiescherm toont. Toestemming in robots.txt vertelt je alleen wat je in dat bestand toestaat.

## Controleer de pagina zelf

Een instructie als `noindex` kan in de HTML staan of als X-Robots-Tag in de serverreactie meekomen. Ook `nosnippet` en `max-snippet:0` verdienen aandacht als je wilt dat Google tekst uit je pagina kan tonen. [Google beschrijft wat elke instructie doet](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag).

Controleer vervolgens in de paginabron of de titel, de hoofdkop en de belangrijkste productinformatie al aanwezig zijn. Als informatie pas verschijnt nadat iemand op een knop klikt, kijk dan of je de kern ook rechtstreeks op de pagina kunt zetten.

## Wat pak je als eerste aan?

Pak eerst een onbedoelde blokkade van een commerciële pagina aan. Laat besloten pagina’s en klantgegevens afgeschermd. Vraag daarna de pagina opnieuw op en controleer in Google Search Console welke versie Google kent.

Vraag mijn [gratis AI-scan](/gratis-ai-scan/) aan. Ik controleer de toegang tot je homepage en test twee klantvragen. Lees ook [hoe je daadwerkelijke vermeldingen meet](/kennis/ai-vindbaarheid-meten/).
