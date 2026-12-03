# Where is Cato

**Where is Cato** is a full-stack web game inspired by *Where's Waldo?*. Players select a difficulty level (Easy, Normal, or Hard) and race against a timer to locate three hidden cats (black, white, and brown). Players who achieve a top-10 completion time are prompted to submit their name to the leaderboard.

---

## Table of Contents

- [Features](#features)
- [Live Demo](#live-demo)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Architecture](#database-architecture)
- [Application Routes](#application-routes)
- [Roadmap](#roadmap)

---

## Features

### Back-end
- **Cloudinary**: Hosts and serves stage images.
- **Prisma & PostgreSQL**: Stores target pixel coordinates for each stage and persists top-10 leaderboard records.
- **Coordinate Validation**: Verifies user click coordinates against target boundaries on the server.

### Front-end
- **Interactive Gameplay**: Players select a difficulty level and click directly on the stage image to find three hidden cats against a timer.
- **Visual Feedback**: Displays a checkmark indicator and circles each located cat upon a correct click.
- **Surrender Option**: Allows players to give up and reveal the locations of all hidden cats.


---
## Live Demo
https://where-is-cato-43p2.onrender.com/

<img width="1329" height="882" alt="Screenshot From 2026-12-03 11-45-40" src="https://github.com/user-attachments/assets/0ce96c2e-6e3b-48fb-b5db-d05e75fed80f" />
<img width="1005" height="892" alt="Screenshot From 2026-12-03 11-46-00" src="https://github.com/user-attachments/assets/1221da4c-18d2-4e0b-aa48-b8cd618f51c3" />
<img width="1005" height="892" alt="Screenshot From 2026-12-03 11-46-13" src="https://github.com/user-attachments/assets/ec39bf2e-aa21-495b-b0d5-13b3c4b57ed9" />


---
## Tech Stack

### Back-end

| Layer      | Technology                 |
| ---------- | -------------------------- |
| Runtime    | Node.js (ESM)              |
| Framework  | Express 5                  |
| ORM        | Prisma 7                   |
| Database   | PostgreSQL                 |
| Validation      | express-validator |
| Media Storage   | Cloudinary        |

### Front-end

| Layer       | Technology       |
| ----------- | ---------------- |
| Runtime     | Node.js (ESM)    |
| Framework   | React/Vite       |
| HTTP Client | axios            |
| Styling     | Tailwind CSS     |
| Routing     | React Router DOM |

---

## Project Structure

```
where_is_cato/
├── .gitignore
├── README.md
│
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── app.js
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── db/
│       ├── middlewares/
│       ├── routes/
│       └── lib/
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── ...
    └── ...

```

---

## Database Architecture

The system uses a 3-table relational schema designed to map out users, their comments and blogs.

### 1. UML Class Diagram

```mermaid
erDiagram
    STAGE ||--|{ TARGET : contains
    STAGE ||--o{ SCORE : records

    STAGE {
        int id PK
        string difficulty "Easy, Normal, Hard"
        string image_url "Cloudinary URL"
    }

    TARGET {
        int id PK
        int stage_id FK
        string cat_type "black, white, brown"
        float min_x
        float max_x
        float min_y
        float max_y
    }

    SCORE {
        int id PK
        int stage_id FK
        string player_name
        float completion_time "in seconds"
        datetime created_at
    }
```

### 2. Table Specifications

#### Stage
Stores stage metadata and image links. Multiple stages can share the same difficulty.

| Field        | Type   | Attributes     | Description                                      |
| :----------- | :----- | :------------- | :----------------------------------------------- |
| `id`         | String | `@id @default` | Stage identifier (UUID)                   |
| `title`      | String | -              | Stage display name (e.g., "Cat Cafe", "Park")    |
| `difficulty` | String | -              | Difficulty level: `"Easy"`, `"Normal"`, `"Hard"` |
| `imageUrl`   | String | -              | Cloudinary image URL                             |

#### Target
Stores bounding box coordinates for each cat in a stage. Includes a composite unique constraint on `(stageId, catType)` to prevent duplicate cat types within the same stage.

| Field     | Type   | Attributes      | Description                                            |
| :-------- | :----- | :-------------- | :----------------------------------------------------- |
| `id`      | String | `@id @default`  | Target identifier (UUID)                        |
| `catType` | String | -               | Target cat type: `"Black"`, `"Brown"`, `"White"`       |
| `minX`    | Float  | -               | Left boundary as a normalized ratio (`0.0` to `1.0`)   |
| `maxX`    | Float  | -               | Right boundary as a normalized ratio (`0.0` to `1.0`)  |
| `minY`    | Float  | -               | Top boundary as a normalized ratio (`0.0` to `1.0`)    |
| `maxY`    | Float  | -               | Bottom boundary as a normalized ratio (`0.0` to `1.0`) |
| `stageId` | String | `FK (Stage.id)` | Foreign key referencing `Stage.id`                     |

#### Score
Stores player completion records per stage. Queries will fetch the top 10 fastest records ordered by `completionTime` ascending.

| Field            | Type     | Attributes              | Description                              |
| :--------------- | :------- | :---------------------- | :--------------------------------------- |
| `id`             | String   | `@id @default`          | Score identifier (UUID)           |
| `playerName`     | String   | `@default("Anonymous")` | Player's display name                    |
| `completionTime` | Float    | -                       | Time taken to find all cats (in seconds) |
| `stageId`        | String   | `FK (Stage.id)`         | Foreign key referencing `Stage.id`       |
| `createdAt`      | DateTime | `@default(now())`       | Timestamp when the score was recorded    |

---

## Application Routes

### Back-end

| Method | Endpoint                    | Access | Description                                                                                 |
| :----- | :-------------------------- | :----- | :------------------------------------------------------------------------------------------ |
| `GET`  | `/api/stages?difficulty=`   | Public | Returns a random stage's id by difficulty.    |
| `GET`  | `/api/stages/:stageId`      | Public | Returns a specific stage's full metadata by ID (supports page refresh).                     |
| `POST` | `/api/stages/:stageId/scores` | Public | Submits a player's name and completion time, returning the updated top-10 leaderboard.      |

### Front-end

| Path                   | Access | Component / Page Description                                                              |
| :--------------------- | :----- | :---------------------------------------------------------------------------------------- |
| `/`                    | Public | Home page featuring a difficulty selector and start button.                               |
| `/stage/:stageId`      | Public | Gameplay screen with an interactive stage image, timer, and name-entry modal on completion. |
| `/high-score/:stageId` | Public | Leaderboard page displaying the top-10 fastest times for the completed stage.             |


---

