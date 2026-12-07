# QueueCue

**Your next watch, decided.** QueueCue is a small decision layer for the moment a YouTube Watch Later queue turns into another scroll session. This MVP uses exactly six sample videos and a local JavaScript decision engine. It does not connect to a real YouTube account, use a live Jev API, or call any other AI/model API.

## The experience

- **Friction:** when a saved-video queue is long, choosing takes more effort than watching. People reopen thumbnails, switch tabs, and often leave without playing anything.
- **Fixed candidate pool:** six predefined sample videos, each tagged for mood, topic, and length. The selector can only return one of these six (or no result once all are dismissed).
- **Signals:** selected viewing intent (learn, relax, quick, creative), an interest click on a video, and repeated “pick another” actions. Interest clicks raise that option's score; dismissal removes the current option for the session.
- **Decision:** `public/decision.js` assigns deterministic tag, mood, length, and interest scores and returns the top candidate. It generates no text, calls no AI service, and makes no network request.
- **V1 → V2:** V1 is a list that leaves the user to compare everything. V2 adds a single reasoned pick in about 20 ms, with explicit mood controls, visible queue context, and an easy reroll. This reduces the number of choices the user has to make; it does not claim a measured conversion lift.

## Run it

Requires Node.js 20 or newer. No dependencies or API keys are needed.

```sh
npm test
npm start
```

Open [http://localhost:4173](http://localhost:4173). You can also override the port with `PORT=8080 npm start`.

The Vercel configuration serves only the static site in `public/`; no build step, server process, environment variable, or API credential is required for deployment. `npm start` remains available for local development.

## Tests

`npm test` runs `node --test` and checks fixed-pool membership, quick and learn intent, interest steering, dismissal, and exhaustion behavior. Last run in this workspace: **6 passed, 0 failed**.

## Screenshots and demo

No screenshot or demo video is included yet. The browser preview could not reach the isolated local server in this session, so I have not presented a mockup as a captured running app. A 45-second capture script is in [`DEMO_PLAN.md`](DEMO_PLAN.md).

## Assignment evaluation

### 1. Sürtünme ve Problem

YouTube Watch Later listesinde kullanıcı videoları karşılaştırırken karar yorgunluğu yaşayabilir; seçim süresi izleme isteğini azaltabilir.

### 2. Aday Havuzu ve Refleks

Karar katmanı altı sabit örnek videodan seçer. “Öğren”, “rahatla”, “kısa”, “ilham al” modları, videoya ilgi tıklaması ve “başka seç” davranışı sonucu etkiler. Seçim motoru yeni video veya serbest metin üretmez.

### 3. Deneyime Katkı (V1 → V2/V10)

V1 listeyi gösterip tüm karşılaştırmayı kullanıcıya bırakır. V2 tek bir açıklanabilir sonraki izleme önerisi, mod seçimi ve kolay yeniden seçim sunar. Bu karar adımlarını azaltmayı hedefler; ölçülmüş dönüşüm artışı iddiası yoktur. V10’da izinli gerçek YouTube kuyruk entegrasyonu değerlendirilebilir.

### 4. Yapay Zekâ ve Kaynak Beyanı

OpenAI Codex geliştirme ve dokümantasyon yardımı için kullanıldı. Çalışan üründe üretken model, canlı Jev API’si veya başka bir çıkarım servisi yoktur. Sabit havuzlu puanlama mantığı, sinyal ağırlıkları ve testler mühendislik kararlarıyla belirlendi. Ayrıntılar [`EVALUATION.md`](EVALUATION.md) dosyasında.

## AI tools and engineering decisions

OpenAI Codex assisted with research framing, implementation, and documentation. I chose a local deterministic score function instead of a generative model or hosted inference service because the candidate set is small and the assignment prioritizes a fast, bounded decision. I defined the candidate schema, signal weights, tie-breaking, dismissal behavior, and test cases. No model API was used.

## Productization status

The public source repository is [github.com/nisanurakgul/queuecue](https://github.com/nisanurakgul/queuecue). The project includes a static Vercel configuration (`vercel.json`) that skips the build command and publishes only `public/`. A live Vercel URL has not yet been confirmed. The app is not affiliated with YouTube; real account integration would require a separate OAuth/API implementation and user authorization.
