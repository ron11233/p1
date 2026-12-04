Pattern 1: Scaling reads

The problem: reads far outnumber writes, often 100 to 1, and one database can't keep up, or users are far away from it. Typical cases: bit.ly redirects, news feeds, product pages, a concert's seat map.

The toolbox, cheapest first. Add the next tool only when the numbers show you need it.

1. Indexes: make each read cheap
What: an index on the column you search by, so a read touches a few rows instead of scanning the whole table (section 2).
Example: "seats for concert 42" with no index scans every booking. With the primary key (concertId, seat), it jumps straight to concert 42's rows.
Use it: always, first. It's free.

2. Read replicas: more machines to serve reads
What: copies of the database that serve reads, while the leader takes writes (section 16).
Example: a product catalog with 5,000 reads a second. One Postgres handles about 10,000, so a leader plus 2 replicas leaves room for the peak.
The cost: replicas lag, so a user may not see their own change. Read the user's own data from the leader for a minute after they write (section 17).
Use it: when one machine's read capacity isn't enough, and slightly stale data is acceptable.

3. A cache (Redis): keep hot answers in memory
What: before asking the database, check Redis. On a miss, read the database and store the answer with a TTL. When the data changes, delete the cache entry.
Example: bit.ly. aZ3k9Qx -> long URL is read millions of times and almost never changes. With a 95% hit rate, only 1 redirect in 20 reaches the database.
The cost: stale data until the TTL runs out or the entry is deleted, and the cache and database can disagree. Correctness checks must still go to the database.
Use it: when the same items are read again and again, and they change rarely.

4. A CDN: serve from servers near the user
What: cache servers spread around the world. A user in Tokyo gets the file from Tokyo, not from your servers in Europe.
Example: Instagram photos, a video's thumbnail, your site's JavaScript files, or a public event page that's identical for everyone.
The cost: only works for content that's the same for many users. A personal page, like your feed, can't be cached this way.
Use it: for images, videos, static files and public pages.

5. Precomputing: store the answer ready instead of computing it on every read
What: do the work once, at write time, so reads become simple lookups.
Examples:
Keep a like_count column, updated on each like, instead of COUNT(*) over millions of likes on every view.
Build each user's feed as a ready-made list when friends post, instead of collecting posts from 500 friends on every open (the fan-out pattern).
Store a concert's seat map as a ready list in Redis.
The cost: writes do more work, and the stored answer can briefly lag behind.
Use it: when the same expensive calculation is read far more often than its inputs change.

What to watch out for

Staleness: decide what may be a few seconds old (feeds, like counts, seat maps for browsing) and what may not (balances, the seat check at the moment of booking). Stale reads are fine for display, never for the final decision.
Hot keys: one viral link or one hot concert puts all its reads on one cache server. Fix: keep copies of that entry on several cache servers, or a tiny cache inside each API server holding the top few hundred items for a few seconds.
Cache stampede: a popular entry expires, and 10,000 requests miss at the same moment and all hit the database. Fix: let one request reload the entry while the others wait for it, or refresh hot entries just before they expire.

How to choose

Reads are slow because of full scans: index.
One database can't handle the read volume: replicas.
The same items are read over and over: cache.
Content is the same for everyone, users are worldwide: CDN.
Each read does an expensive calculation: precompute.
Big systems use all five together. Bit.ly uses an index, replicas, a cache, and sometimes a CDN for the redirect.

In an interview: "Reads are 100 times writes. The lookup hits the primary key's index. A Redis cache in front of the database serves the hot links, with cache-aside and a TTL, and replicas handle the misses. Images go through a CDN. Like counts are precomputed. Stale data is fine for display, but the final decision always reads the leader."


Pattern 2: Contention, many users fighting over one thing

The problem: many users try to change the same item at the same moment: the last seat, the last item in stock, the top bid. Without care, two of them both win.

The toolbox, from simplest to most scalable

1. Let a constraint decide: a unique key, so the database rejects the second insert. Simple and safe, but the loser only finds out at the end.
2. Conditional update, using the row's lock: UPDATE seats SET status='held' WHERE id=101 AND status='available'. Exactly one user gets "1 row updated"; the rest get 0 and are told immediately.
3. Pessimistic locking: SELECT ... FOR UPDATE. Lock the rows first, then decide. For decisions that need several reads. Keep it short, and lock rows in a fixed order.
4. Optimistic locking: a version column; update only WHERE version = the version I read. If it changed, retry. Best when conflicts are rare.
5. Hold with an expiry, for any step that takes human time, like payment: a short transaction marks the item held for 10 minutes, the user does the slow part outside any transaction, a short transaction confirms. If the user doesn't finish, the hold expires.
6. Put users in line, at extreme peaks: a virtual waiting room or queue lets users through a few at a time, so the database only sees as much contention as it can handle.

Pessimistic vs optimistic, with one example: the shop has 1 phone left (stock = 1), and Maya and Dan press "buy" at the same moment.

Pessimistic: lock first, so nobody else can touch it. Assumes a conflict WILL happen.
1. Maya reads the row and locks it: SELECT stock FROM items WHERE id = 7 FOR UPDATE. She sees 1.
2. Dan tries the same read, but the row is locked, so he waits.
3. Maya sets stock to 0 and commits, which releases the lock.
4. Dan's read goes through. He sees 0: "sold out".
No work is wasted, but Dan waited. If Maya is slow, everyone behind her waits.

Optimistic: no lock; check at the end that nothing changed. Assumes a conflict is RARE. Each row has a version number.
1. Maya and Dan both read stock = 1, version = 5. Nobody waits.
2. Maya writes: UPDATE items SET stock = 0, version = 6 WHERE id = 7 AND version = 5. 1 row updated, she wins.
3. Dan writes the same update. The version is now 6, so 0 rows are updated.
4. Dan's app sees 0 rows, reads again, sees stock = 0: "sold out".
Nobody waited, but Dan's first attempt was wasted and retried.

Many people on the same row (hot seat, last item): pessimistic, because waiting a few milliseconds beats lots of failed retries.
Conflicts rare (two people occasionally editing the same profile): optimistic, no locking cost in the common case.
Same idea as 2PL vs SSI (sections 12 and 13), at the level of one row in your app.

The version column: usually you add it yourself (an integer increased by 1 on every update). Frameworks handle it once the column exists (@Version in JPA/Hibernate, lock_version in Rails). SQL Server has a built-in rowversion type. DynamoDB: keep a version attribute and use a conditional write. A timestamp like updated_at can work, but a version number is safer, since two updates can land in the same millisecond.

How to choose, with an example for each

A single item, decided in one step -> conditional update or constraint.
Example: claiming the username "maya". INSERT INTO usernames (name) VALUES ('maya') with a unique key on name. The second person gets an error and picks another name.

Several reads before deciding -> pessimistic locking, kept short.
Example: a doctor going off call, where at least one must stay on call. SELECT ... FROM doctors WHERE on_call FOR UPDATE locks all on-call rows. Count them; only if there are 2 or more, set yourself off call. A second doctor doing the same waits, then sees only 1 left.

Conflicts are rare -> optimistic locking.
Example: two admins occasionally editing the same product description. Each save includes WHERE version = 5. If someone saved first, 0 rows change and the app says "this product was changed, please reload".

A person is involved -> hold with an expiry.
Example: booking a hotel room while the user types card details. Mark the room "held by Maya until 12:10". She pays; a short transaction marks it booked. If she leaves, the hold expires at 12:10 and the room is free again.

A huge crowd for limited stock -> a waiting room in front.
Example: a concert on sale, 1 million people for 50,000 seats. Users join a queue and are let in about 2,000 at a time. Only those inside can hold seats, so the database sees a manageable number of attempts.

In an interview: "Each seat is a row. Booking is a conditional update that marks it held for 10 minutes, so exactly one user wins and nobody waits on a lock. Payment happens outside the transaction, and a second short transaction confirms. For big on-sales, a waiting room lets users in gradually."
