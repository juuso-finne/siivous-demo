# Cleaning-demo

## Intro

This app helps organize employees to various overlapping tasks throughout the day.

The frontend is a React app that is connected to a PostgreSQL database via REST API implemented in Node.js.

##  Running and installing locally

1. Copy the following into .env file in the **root directory** of the project and fill in the blanks

```
# .env

# These you should set yourself
POSTGRES_PASSWORD=
PGPASSWORD=
JWT_KEY=

# Do NOT change these:
PGUSER=postgres
PGHOST=db
PGPORT=5432
PGDATABASE=siivous
VITE_BACKEND_PORT=5000
TOKEN_VALID_FOR_MINUTES=240
VITE_BACKEND_URL=localhost
LOCAL_VERSION=true
FRONTEND_URL=http://localhost

```


2. In the root directory, run
```
docker-compose up -d
```
(Make sure you have Docker installed)

3. Open [http://localhost](http://localhost) in your web browser.  

**Note: Offline version does not require username or password. You can enter anything in the login screen and gain access.**
