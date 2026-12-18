<p align="center">
  <img src="docs/logo.png" alt="Game of Clouds" width="225">
</p>

<h1 align="center">Game of Clouds</h1>

<p align="center"><strong>Run a pizza kitchen. Survive a server outage. Learn how the cloud works.</strong></p>

<p align="center">
  <a href="#play-offline">Play offline</a> ·
  <a href="#your-first-challenge">First challenge</a> ·
  <a href="#explore-the-islands">Island guide</a> ·
  <a href="https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2Fprasadpsawantsawant88-ctrl%2FGame-Of-Cloud">Deploy on Vercel</a>
</p>

![Cloud trail with numbered levels and a world selector](docs/islands.jpg)

**Game of Clouds** is a browser game for beginners. Start with something familiar, like a line of hungry customers. Switch to **X-ray view** to see the chefs become servers and pizza orders become incoming requests. Try a different decision and watch what happens to the queue and your bill.

| 🗺️ Chapters | ⚡ Experiments | 🧪 Labs | 🃏 Study cards |
| :---: | :---: | :---: | :---: |
| **21** | **21** | **8** | **88** |

## Play offline

1. Open [index.html](./index.html) on GitHub and select **Download raw file**.
2. Open the downloaded file in your browser.
3. Enter a unique nickname and tap **Start or continue**. Tap the orange **Level 1** marker. Match the pairs and solve the final challenge to unlock the next level.

Use **My level** to return to the first unfinished mission. Green levels are open for replay. On a phone, use the bottom bar to switch between the map, play, experiments, labs, arcade and review. Practice modes stay open at every level.

### Player profiles

The same username opens the same profile, ignoring capitalisation. Tap your name to switch players. The first time you open this version, you can import your previous browser save. Leave that box unchecked if the old save belongs to someone else.

- **On device** saves in this browser only. Clearing site data erases local saves.
- **Synced** means completed levels, lab badges, experiment wins, term practice and missed topics have been saved to the configured database. Open the same site with the same nickname to load them. In-progress rounds restart.
- **Sync paused** means a network or database problem prevented sync. Reopen your profile after connectivity returns to retry.

Anyone who knows a nickname can access and change its progress. Use a game alias, never a password or personal information.

## Your first challenge

### 🍕 Pizza Rush

Finish six rounds with **at least ₹140** and **no waiting orders**. You start with ₹55. Each chef costs ₹9 per round and can prepare five pizzas. You earn ₹4 per completed order and lose ₹2 for every order still waiting at the end of each round.

Try hiring manually first. Then replay with **Auto scaling** switched on. When demand falls from 25 orders to six, how much can you save by sending chefs home?

<details>
<summary><strong>Reveal the strategy and the cloud lesson</strong></summary>

With no backlog, hire 1, 2, 4, 5, 2 and 1 chefs across the six rounds. That covers 66 orders using 15 chef-rounds.

**₹55 + (66 × ₹4) − (15 × ₹9) = ₹184**

Adding more chefs is horizontal scaling. Releasing extra capacity when demand drops is the other half of elasticity. The game assumes chefs can start immediately. Real servers may take time to become ready.

</details>

### ⚡ Traffic Lab

Zone A goes offline in round four. Keep every job, clear the backlog and stay within ₹90. Rewind the round and try again with the queue disabled. Watch how a temporary delay can turn into lost work.

## Explore the islands

| World | Sessions | What you'll try |
| --- | --- | --- |
| 🏡 **First flight** | Foundation + 1–3 | Save a receipt through a power cut, share computing resources and handle a festival rush. |
| 📦 **Data docks** | 4–7 | Route an order to three teams, respect API limits and keep a streaming service online. |
| 🚌 **Money bay** | 8–10 | Price empty capacity, compare providers and move a shop without losing orders. |
| 🔍 **Watchtower** | 11–12 | Trace a runaway bill and find the backup that crossed a boundary. |
| 🤖 **Robot reef** | 13–16 | Survive a subscription cash shortage and compare AI billing models. |
| 🏆 **Crown peak** | 17–20 | Connect a distributor's tools, plan a reversible rollout and defend your proposal. |

## Practice your way

- **Explore** — Try different decisions and switch between everyday language and technical terms.
- **Labs** — Earn badges for eight simulations, from choosing a region to building an event-driven pipeline.
- **Review** — Search the cards, practise unsolved terms, retry missed questions or solve number puzzles with fresh values.

> The game uses illustrative prices and simplified scenarios. Lab actions run locally and never provision real cloud resources.

## Run from source

```sh
git clone https://github.com/prasadpsawantsawant88-ctrl/Game-Of-Cloud.git
cd Game-Of-Cloud
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). You can also open `index.html` directly. The `docs/` folder contains the README images.

## Deploy your own copy

[Import into Vercel](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2Fprasadpsawantsawant88-ctrl%2FGame-Of-Cloud) as a project. Use the repository root and the **Other** preset. No build command is required. Without database settings, profiles work locally.

### Optional cross-device saving

Connect an Upstash Redis database to the Vercel project. Set the server-side environment variables `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` or the equivalent `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Redeploy and look for **Synced** under your username. Keep tokens out of HTML and version control.

The optional function in `api/progress.js` stores progress flags in a Redis set for each nickname. Use a dedicated database with usage limits. The endpoint has no identity verification and is intended only for low-stakes play.
