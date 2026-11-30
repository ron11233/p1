32. SQL vs NoSQL

SQL (relational): Postgres, MySQL

Data lives in tables with a fixed schema. Related data is split across tables (normalized) and combined with joins.
Strengths: ACID transactions across rows and tables; constraints such as unique keys and foreign keys; any query, any time, through SQL.
Weaknesses: usually a single leader with B-trees, so writes are capped by one machine. Partitioning is mostly manual, and joins and transactions across partitions are slow (2PC, section 26). Changing the schema on a huge table is painful.

NoSQL: a family, not one thing

Type	Stores	Examples	Good for
Key-value	Value by key	DynamoDB, Redis	Simple lookups at huge scale
Document	JSON-like documents with nested data	MongoDB	Objects read as a whole, with flexible fields
Wide-column	Rows grouped by partition key, sorted inside	Cassandra, HBase	Lots of writes, time-ordered data
Graph	Nodes and edges	Neo4j	Relationships, such as friends of friends (video 49)

Strengths: partitioning is built in, so you scale by adding machines. Many use LSM trees, which give fast writes. Flexible schema.
Weaknesses: joins are weak or missing, transactions are limited, and data is often eventually consistent. You design around your queries up front, and new kinds of queries are hard.

The big idea: data locality

SQL normalizes: a post and its comments live in two tables and are joined at read time. With partitioning, that join can span machines.
Document stores denormalize: a post and its comments sit in one document, read in one go from one place. The cost is duplicated data, and updating it everywhere when it changes.

How to choose

SQL by default when you need transactions, constraints or flexible queries, and the data fits a single leader. That covers most apps: users, orders, payments, bookings.
NoSQL when the scale outgrows one leader (especially for writes), when every access is by key or the data is naturally self-contained (a document, a time series), or when you need writes in several regions without failover (Cassandra).
Mixing is normal: Postgres for orders and payments, Cassandra for chat messages or events, Redis for the cache.

Needing partitioning doesn't mean NoSQL

SQL can be partitioned too: by hand, with tools like Citus (Postgres) or Vitess (MySQL; YouTube ran on it), or with distributed SQL databases like Spanner and CockroachDB that partition themselves.
What gets harder with SQL: joins and transactions that cross partitions. Choose the partition key so most queries and transactions stay inside one partition.

Partitioned SQL vs most NoSQL

	Partitioned / distributed SQL	Most NoSQL
Transaction inside one partition	Full ACID, fast	Often only for a single row or document
Transaction across partitions	Possible with 2PC or consensus: slower, but correct	Usually not available; your app handles it, for example with a saga
Joins, constraints, flexible queries	Yes	Mostly no

Partitioning makes SQL more like NoSQL in its costs, but you keep its guarantees.

2PC in short (full notes: section 26, in Partitioning | Sharding)

Makes a transaction across several partitions all-or-nothing. A coordinator runs it; the partitions are participants.
Phase 1, prepare: the coordinator asks "can you commit?" Each participant saves its changes, keeps its locks and answers. A yes is a promise.
Decision: all yes means commit, anything else means abort. The coordinator logs the decision before telling anyone.
Phase 2, commit: the coordinator sends the decision, retrying until everyone has it; participants apply it and release their locks.
Weak spot: if the coordinator crashes after everyone said yes, participants are stuck "in doubt", holding locks.
Cost: extra round trips, disk writes and locks held while messages travel.
Example: moving $100 from Maya (partition 1) to Dan (partition 2). Either both change or neither does.

In an interview: "Orders and payments need transactions and constraints, so they go in Postgres. Chat messages are huge in volume, always read by chat and sorted by time, so they go in Cassandra, partitioned by chat_id and sorted by time. If orders outgrow one machine, I'd keep them relational and partition by user_id, so each user's transactions stay on one partition. I'm choosing per type of data, not one database for everything."
