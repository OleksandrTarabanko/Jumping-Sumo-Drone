Die Datei sequence.json sieht so aus:

{
"speed": 50,
"tick": 200,
"movements": [ ]
}

Regeln für die Bewegungen

- forward oder backwards → "time" bestimmt die Fahrdauer (z. B. 500 = 0,5
  Sekunden).
- left oder right → Dreht die Drohne um 90° (kein Zeitwert nötig).
  -Reihenfolge der Objekte = Reihenfolge der Bewegungen.

So ändert man die Route

- Um eine längere Strecke zu fahren:
  { "action": "forward", "time": 1000 } // geradeaus
- Um eine zusätzliche Kurve einzubauen:
  { "action": "left" } // fügt eine Linkskurve ein

Beispiel für eine neue Sequenz:

{
"speed": 50,
"tick": 200,
"movements": [
{ "action": "forward", "time": 800 },
{ "action": "left" },
{ "action": "forward", "time": 600 },
{ "action": "right" },
{ "action": "forward", "time": 500 }
]
}
