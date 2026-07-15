# Reaktionstest

Miss deine Reaktionszeit: Klicken, warten, sobald das Feld grün wird
möglichst schnell nochmal klicken.

## Features

- Zufällige Wartezeit vor dem "Los" (verhindert Auswendiglernen)
- Erkennt zu frühes Klicken
- Bestzeit wird lokal gespeichert (`localStorage`)
- Durchschnitt der letzten 5 Versuche

## Tech

Reines HTML, CSS und JavaScript — kein Framework, kein Build-Schritt. Nutzt
`performance.now()` für präzise Zeitmessung.

## Lokal öffnen

`index.html` einfach im Browser öffnen, fertig.
