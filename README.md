# Dietetic+

A web app that connects dietitians with their clients: the dietitian plans meals and follows progress, the client sees the plan, gets a shopping list and reports back. Team project built with Spring Boot, React and MongoDB.

| Weekly meal plan | Client profile and progress |
|---|---|
| ![Weekly meal plan for a client](docs/img/meal-plan.jpg) | ![Client profile with a weight chart and reports](docs/img/client-info.jpg) |
| **Diet templates** | **Shopping list** |
| ![Private and public diet templates](docs/img/diets.jpg) | ![Shopping list with a weekly summary](docs/img/shopping-list.jpg) |

## Features

**Dietitians**
- manage a list of clients and see their details, allergies and reports
- plan each client's meals day by day
- build diet templates, keep them private or share them, and assign one to a client from a chosen date
- maintain a recipe collection with ingredients, nutrition values and photos

**Clients**
- browse the meal plan and recipes week by week
- get a shopping list for the week, with the same ingredients added up across meals
- send progress reports with weight, body measurements and notes, and follow weight on a chart
- edit their profile, allergies and avatar

## Stack

- **Backend:** Java 23, Spring Boot 3.4, Spring Security with JWT, Spring Data MongoDB, Lombok
- **Frontend:** React 19, Vite, React Router, React Bootstrap, Recharts, Axios
- **Infrastructure:** Docker Compose with Nginx for the frontend

The backend is split into controllers, services, repositories and DTOs. Recipes are stored inside each planned day, so editing a client's meal does not change the original recipe or template.

```
backend/              REST API (port 8080)
frontend/             single-page app (port 80 in Docker)
docker-compose.yml    backend, frontend and MongoDB
```

## Running it

You need JDK 23 and Docker with Docker Compose. Build the backend first, because its Docker image copies the finished JAR:

```bash
git clone https://github.com/albertbrozyna/Dietetics.git
cd Dietetics/backend
sh ./mvnw package -DskipTests
```

Then start everything from the main folder:

```bash
cd ..
docker compose up --build
```

Open http://localhost. You can register an account or use a demo one (password `bb` for all):

| Email | Role |
|---|---|
| `dietitian@example.com` | Dietitian |
| `client@example.com` | Client assigned to the dietitian, with a meal plan and reports |
| `client2@example.com` | Client assigned to the dietitian, no plan yet |
| `client3@example.com` | Client without a dietitian |

The API accepts browser requests only from `http://localhost`, so the frontend has to run on port 80. For development without Docker, start MongoDB on port 27017, set `SPRING_DATA_MONGODB_URI=mongodb://localhost:27017/mydb` for the backend, and run the frontend with `npm run dev -- --port 80`.

> **Warning:** every backend start deletes all users, recipes, diets and reports and loads the demo data again.

## Known limitations

This is a university project, not a production system. Do not put it on a public server or enter real health data.

- The API does not enforce authorization: endpoints work without a token, and user data is returned with password hashes.
- The JWT secret is stored in `application.properties`.
- There are no automated tests.

## Authors

[Albert Brożyna](https://github.com/albertbrozyna), [kuba122388](https://github.com/kuba122388), [SzkopikRafal](https://github.com/SzkopikRafal)
