# Todo Full Stack

[English](README.md) | [Deutsch](README.de.md) | [العربية](README.ar.md)

Eine kleine Full-Stack-Todo-Anwendung, 2024 als Lernprojekt gebaut.
Sie verbindet eine Java-/Spring-Boot-REST-API mit einem
React-+TypeScript-Frontend. Die Oberfläche ist auf Englisch (Standard),
Deutsch und Arabisch (mit RTL-Layout) über den EN-/DE-/AR-Umschalter
in der Navigationsleiste verfügbar.

## Funktionen

- Aufgaben erstellen, bearbeiten und löschen
- Status: `OPEN`, `IN_PROGRESS`, `DONE`
- REST-API unter `/api/todo`
- Dreisprachige Oberfläche (EN / DE / AR), Auswahl wird im Browser gespeichert
- Verständliche Meldung, wenn das Backend nicht erreichbar ist

## Technologien

- **Backend:** Java 21, Spring Boot 3.3.4 (Spring Web), Maven
- **Frontend:** React 18, TypeScript, Vite, React Bootstrap, Axios

## Ehrlicher Projektstand

Dies ist ein Lernprojekt, keine Produktiv-App:

- Aufgaben werden **im Arbeitsspeicher** des Backends gehalten und gehen
  beim Neustart verloren. Der MongoDB-Starter steht in der `pom.xml`,
  wird aber noch nicht genutzt; eine echte Datenbank ist der nächste Schritt.
- Es gibt kein Login und keine Benutzerverwaltung.
- Es gibt noch keine Live-Demo.

## Lokal starten

Benötigt werden JDK 21, Maven und Node.js.

Backend (Port 8080):

```bash
cd backend
mvn spring-boot:run
```

Frontend (Vite-Dev-Server, leitet `/api` an `localhost:8080` weiter):

```bash
cd frontend
npm install
npm run dev
```

## Tests

```bash
cd backend
mvn test
```

## API

| Methode | Pfad             | Beschreibung                  |
| ------- | ---------------- | ----------------------------- |
| GET     | `/api/todo`      | Alle Aufgaben auflisten       |
| POST    | `/api/todo`      | Aufgabe erstellen             |
| GET     | `/api/todo/{id}` | Eine Aufgabe holen (404, wenn nicht vorhanden) |
| PUT     | `/api/todo/{id}` | Aufgabe aktualisieren         |
| DELETE  | `/api/todo/{id}` | Aufgabe löschen               |

## Autor

Murhaf Orfali — Fachinformatiker für Anwendungsentwicklung (IHK).
Weitere Projekte: https://github.com/Murhaf2211
