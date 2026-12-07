# QueueCue

**Your next watch, decided.** QueueCue is a small decision layer for the moment a YouTube Watch Later queue turns into another scroll session. This standalone MVP uses a realistic six-video sample queue; it does not read or change a real YouTube account.

## The experience

- **Friction:** when a saved-video queue is long, choosing takes more effort than watching. People reopen thumbnails, switch tabs, and often leave without playing anything.
- **Fixed candidate pool:** six predefined sample videos, each tagged for mood, topic, and length. The selector can only return one of these six (or no result once all are dismissed).
- **Signals:** selected viewing intent (learn, relax, quick, creative), an interest click on a video, and repeated “pick another” actions. Interest clicks raise that option's score; dismissal removes the current option for the session.
- **Decision:** `decision.js` assigns deterministic tag, mood, length, and interest scores and returns the top candidate. It generates no text, calls no AI service, and makes no network request.
- **V1 → V2:** V1 is a list that leaves the user to compare everything. V2 adds a single reasoned pick in about 20 ms, with explicit mood controls, visible queue context, and an easy reroll. This reduces the number of choices the user has to make; it does not claim a measured conversion lift.

## Run it

Requires Node.js 20 or newer. No dependencies or API keys are needed.

```sh
npm test
npm start
```

Open [http://localhost:4173](http://localhost:4173). You can also override the port with `PORT=8080 npm start`.

## Tests

`node --test` checks fixed-pool membership, quick and learn intent, interest steering, dismissal, and exhaustion behavior.

## Screenshots and demo

No screenshot or demo video is included yet. The browser preview could not reach the isolated local server in this session, so I have not presented a mockup as a captured running app.

## Assignment evaluation

The concise four-question evaluation is in [`EVALUATION.md`](EVALUATION.md).

## AI tools and engineering decisions

OpenAI Codex assisted with research framing, implementation, and documentation. I chose a local deterministic score function instead of a generative model or hosted inference service because the candidate set is small and the assignment prioritizes a fast, bounded decision. I defined the candidate schema, signal weights, tie-breaking, dismissal behavior, and test cases. No model API was used.

## Productization status

The app is structured as a dependency-free web app that can be deployed to any static host or simple Node host. A public live URL and public GitHub repository are **not yet available**: this environment has no configured deployment or GitHub publishing connection, and no credentials were provided. Source is ready for publication. The app is not affiliated with YouTube and uses sample data; real account integration would require a separate OAuth/API implementation and user authorization.
