# Project 6 — Stock Market Dashboard

A high-performance real-time Stock Market Dashboard built with Spring Boot, TimescaleDB, and an interactive Chart.js trading interface.

## 🚀 Core Features
- **Live Tickers Feeds:** Simulated stock feeds updating prices every 4 seconds.
- **High Fidelity Graphs:** Interactive historical candlestick-like line charts.
- **Simulated Order Desk:** Quick Buy/Sell trades.
- **Holdings Ledger:** Compute average costs, valuations, and gains.
- **Financial News:** Curated news stream cards.

## 💾 5TB Scale Database Design
- **TimescaleDB hypertables:** Automatically partitions transaction logs on transaction times.
- **Compression Policies:** Automatically compresses logs older than 7 days, reducing disk volume footprints by up to 90%.

## 🛠️ Tech Stack
- **Backend:** Java, Spring Boot, JPA/Hibernate, Spring WebSockets
- **Database:** TimescaleDB (PostgreSQL time-series engine), Redis Cache
- **Frontend:** Vanilla HTML5, CSS3, JavaScript, Chart.js

## 🐳 Docker Deployment
```bash
docker-compose up -d --build
```
