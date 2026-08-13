import React, { useState, useMemo, useCallback } from "react";
import { Star, Search, RotateCcw, Check, Layers, Share2 } from "lucide-react";

// ---------- Data ----------
// level: Foundational (everyone in data), Intermediate (most roles), Advanced (role-specific / specialist)
const TERMS = [
  // ---------------- FOUNDATIONAL (everyone in the data world) ----------------
  { id: "f1", term: "Database", definition: "An organized collection of data stored electronically so it can be easily accessed, managed, and updated.", example: "Every order we take gets written to the production database before anything else happens.", roles: ["Data Engineer", "Data Analyst", "Database Administrator"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f2", term: "SQL", definition: "Structured Query Language: the standard language used to store, retrieve, and manipulate data in relational databases.", example: "I wrote a quick SQL query to pull last month's revenue by region.", roles: ["Data Engineer", "Data Analyst", "Business Analyst", "BI Developer", "Data Scientist", "Analytics Engineer", "Database Administrator"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f3", term: "API", definition: "Application Programming Interface: a defined way for two systems to exchange data or trigger actions with each other.", example: "We pull weather data into our pipeline through a public API.", roles: ["Data Engineer", "ML Engineer"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f4", term: "Structured data", definition: "Data organized into a predictable format, like rows and columns in a table, that's easy to search and query.", example: "Our sales transactions are structured data, so they slot straight into a table.", roles: ["Data Engineer", "Data Analyst"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f5", term: "Unstructured data", definition: "Data with no predefined format, like free text, images, or audio, that doesn't fit neatly into rows and columns.", example: "Customer support call recordings are unstructured data until we transcribe and tag them.", roles: ["Data Engineer", "Data Scientist"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f6", term: "Big data", definition: "Datasets too large or fast-moving to process with traditional tools, usually described by volume, velocity, and variety.", example: "Clickstream data from millions of users a day is a classic big data problem.", roles: ["Data Engineer", "Data Architect"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f7", term: "Cloud computing", definition: "Renting computing power and storage from a provider over the internet instead of running your own physical servers.", example: "We moved our warehouse to the cloud so we can scale compute up only when we need it.", roles: ["Data Engineer", "Data Architect"], tools: ["Azure", "AWS", "GCP/BigQuery"], type: "Fundamentals", level: "Foundational" },
  { id: "f8", term: "Schema", definition: "The blueprint of a database or table: what columns exist, their data types, and how tables relate to each other.", example: "Before loading the file, check that its columns match the target schema.", roles: ["Data Engineer", "Data Analyst", "Database Administrator"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f9", term: "Query", definition: "A request written in a language like SQL that asks a database to return, filter, or summarize data.", example: "I ran a quick query to check how many signups happened yesterday.", roles: ["Data Analyst", "Business Analyst", "Data Engineer"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f10", term: "Data type", definition: "The category of value a column holds, like text, integer, date, or boolean, which determines what operations are valid on it.", example: "The import failed because the date column was read in as text instead of a date data type.", roles: ["Data Engineer", "Data Analyst"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f11", term: "Metric", definition: "Any quantifiable measure used to track or assess a process, distinct from a KPI in that not every metric is tied to a strategic goal.", example: "Page load time is a metric we watch, even though it isn't one of our top three KPIs.", roles: ["Data Analyst", "Business Analyst", "BI Developer"], tools: ["Any"], type: "Metrics", level: "Foundational" },
  { id: "f12", term: "Report", definition: "A static or scheduled summary of data, typically covering a fixed period, as opposed to a live, interactive dashboard.", example: "Finance still wants the monthly report as a PDF, not just a dashboard link.", roles: ["Data Analyst", "Business Analyst", "BI Developer"], tools: ["Any"], type: "Visualization", level: "Foundational" },
  { id: "f13", term: "CSV", definition: "Comma-separated values: a plain-text file format that stores tabular data as rows, with commas separating each column.", example: "The vendor sends us a CSV export every morning that we load into staging.", roles: ["Data Engineer", "Data Analyst"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f14", term: "JSON", definition: "JavaScript Object Notation: a lightweight, text-based format for storing nested or semi-structured data, widely used by APIs.", example: "The API returns customer details as a JSON object with nested address fields.", roles: ["Data Engineer", "ML Engineer"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "f15", term: "Data pipeline", definition: "An automated sequence of steps that moves and processes data from one system to another.", example: "Our pipeline pulls orders from the API, cleans them, and lands them in the lake every hour.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Foundational" },
  { id: "f16", term: "Data warehouse", definition: "A central repository of structured, cleaned data designed for reporting and analysis.", example: "Finance pulls all their reports from the data warehouse, not the live app database.", roles: ["Data Engineer", "Data Analyst", "BI Developer"], tools: ["Snowflake", "Azure", "AWS", "GCP/BigQuery"], type: "Storage", level: "Foundational" },
  { id: "f17", term: "Data lake", definition: "A storage system that holds raw data in its native format, structured or not, until it's needed.", example: "We dump raw JSON logs into the data lake before deciding how to structure them.", roles: ["Data Engineer"], tools: ["AWS", "Azure", "Databricks"], type: "Storage", level: "Foundational" },
  { id: "f18", term: "Dashboard", definition: "A visual display of key metrics, usually updated automatically, designed for quick at-a-glance monitoring.", example: "The sales dashboard refreshes every morning so the team can check pipeline health at a glance.", roles: ["Business Analyst", "Data Analyst", "BI Developer"], tools: ["Power BI", "Any"], type: "Visualization", level: "Foundational" },
  { id: "f19", term: "KPI", definition: "Key performance indicator: a specific, measurable value used to track progress toward a business goal.", example: "Our top KPI this quarter is monthly active users, and we're tracking it weekly.", roles: ["Business Analyst", "Data Analyst", "BI Developer"], tools: ["Power BI", "Any"], type: "Metrics", level: "Foundational" },
  { id: "f20", term: "Data quality", definition: "How accurate, complete, and reliable a dataset is for its intended use.", example: "We added data quality checks that fail the pipeline if more than 1% of rows are missing a customer ID.", roles: ["Data Engineer", "Data Analyst"], tools: ["Any"], type: "Governance", level: "Foundational" },
  { id: "f21", term: "PII", definition: "Personally identifiable information: any data that can be used to identify a specific person, like name or email.", example: "We mask PII in the dev environment so engineers never see real customer emails.", roles: ["Data Engineer", "Data Analyst", "Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Foundational" },
  { id: "f22", term: "Data governance", definition: "The set of policies and processes that ensure data is accurate, secure, consistent, and used properly across an organization.", example: "Under our data governance policy, only certified datasets can be used in exec dashboards.", roles: ["Data Engineer", "BI Developer", "Data Governance Analyst"], tools: ["Azure", "Fabric"], type: "Governance", level: "Foundational" },

  // ---------------- INTERMEDIATE (shared across most roles) ----------------
  { id: "m1", term: "ETL", definition: "The process of extracting data from sources, transforming it into a usable shape, and loading it into a destination system.", example: "We run an ETL job every night to move sales data from the app database into the warehouse.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "m2", term: "ELT", definition: "Like ETL, but the raw data is loaded first and transformed afterward, usually inside the warehouse itself.", example: "With Snowflake we prefer ELT so we can transform with SQL after loading.", roles: ["Data Engineer", "Analytics Engineer"], tools: ["Snowflake", "Databricks"], type: "Pipeline", level: "Intermediate" },
  { id: "m3", term: "Star schema", definition: "A data modeling design with one central fact table connected to several dimension tables, shaped like a star.", example: "Our sales model is a star schema with a fact_sales table linked to dim_date and dim_customer.", roles: ["Data Engineer", "BI Developer", "Analytics Engineer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m4", term: "Snowflake schema", definition: "A variation of the star schema where dimension tables are further normalized into sub-dimensions.", example: "We moved to a snowflake schema to avoid duplicating region data across dimension tables.", roles: ["Data Engineer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m5", term: "Fact table", definition: "A table that stores measurable, quantitative data, like sales amounts or click counts, tied to dimension keys.", example: "The fact table holds one row per transaction, with revenue and quantity as the measures.", roles: ["Data Engineer", "BI Developer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m6", term: "Dimension table", definition: "A table that stores descriptive attributes, like product names or customer regions, used to filter and group facts.", example: "dim_product tells us the category and brand for every product ID in the fact table.", roles: ["Data Engineer", "BI Developer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m7", term: "Primary key", definition: "A column, or set of columns, that uniquely identifies each row in a table.", example: "customer_id is the primary key, so no two customers can share the same value.", roles: ["Data Engineer", "Data Analyst", "Database Administrator"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m8", term: "Foreign key", definition: "A column that references the primary key of another table, linking the two together.", example: "The orders table has a foreign key back to customer_id in the customers table.", roles: ["Data Engineer", "Data Analyst", "Database Administrator"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m9", term: "Normalization", definition: "Structuring data to reduce redundancy by splitting it into related tables.", example: "We normalized the customer table so we're not repeating the same address on every order row.", roles: ["Data Engineer", "Database Administrator"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m10", term: "Denormalization", definition: "Combining related tables into fewer, wider tables to make queries faster, at the cost of some redundancy.", example: "We denormalized the reporting table so the dashboard doesn't need five joins to run.", roles: ["Data Engineer", "BI Developer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "m11", term: "Batch processing", definition: "Processing data in large chunks on a schedule, rather than as it arrives.", example: "Our batch job processes the full previous day's transactions every morning at 2am.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "m12", term: "Streaming data", definition: "Data that's processed continuously, in near real time, as individual events arrive.", example: "We use streaming data so the fraud model can react within seconds of a transaction.", roles: ["Data Engineer", "ML Engineer"], tools: ["AWS", "Azure", "Databricks"], type: "Pipeline", level: "Intermediate" },
  { id: "m13", term: "Data orchestration", definition: "Coordinating and scheduling multiple data tasks so they run in the right order, with dependencies handled automatically.", example: "We use orchestration to make sure the transform job never starts before the extract job finishes.", roles: ["Data Engineer"], tools: ["Azure", "AWS", "Databricks"], type: "Pipeline", level: "Intermediate" },
  { id: "m14", term: "Data lineage", definition: "The traceable history of where data came from and every transformation it went through before reaching its current form.", example: "Data lineage let us trace a wrong revenue number back to a broken transformation two steps upstream.", roles: ["Data Engineer", "Data Governance Analyst"], tools: ["Databricks", "Fabric"], type: "Governance", level: "Intermediate" },
  { id: "m15", term: "Data catalog", definition: "A searchable inventory of an organization's datasets, with descriptions, ownership, and usage information attached.", example: "I checked the data catalog to see who owns the customer_orders table before asking questions.", roles: ["Data Analyst", "Data Engineer", "Data Governance Analyst"], tools: ["Azure", "Fabric"], type: "Governance", level: "Intermediate" },
  { id: "m16", term: "Master data management", definition: "The discipline of maintaining a single, consistent, trusted version of core business data, like customers or products.", example: "Master data management stops sales and support from having two different addresses for the same customer.", roles: ["Data Engineer", "Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "m17", term: "Data steward", definition: "The person responsible for the quality, definitions, and appropriate use of a specific dataset or domain.", example: "The revenue data steward has to approve any change to how we calculate churned revenue.", roles: ["Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "m18", term: "RBAC", definition: "Role-based access control: granting data access based on a person's role rather than assigning permissions one by one.", example: "Under RBAC, everyone with the Analyst role automatically gets read access to the sales schema.", roles: ["Data Engineer", "Database Administrator", "Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "m19", term: "Row-level security", definition: "A permission model that restricts which rows of data a user can see based on their identity or role.", example: "With row-level security, regional managers only see their own region's numbers in the same report.", roles: ["BI Developer", "Data Engineer"], tools: ["Power BI", "Snowflake"], type: "Governance", level: "Intermediate" },
  { id: "m20", term: "Data mart", definition: "A smaller, focused subset of a data warehouse built for a specific team or business function.", example: "We built a marketing data mart so their team doesn't need to query the entire warehouse.", roles: ["Data Engineer", "BI Developer"], tools: ["Any"], type: "Storage", level: "Intermediate" },
  { id: "m21", term: "Semantic model", definition: "A business-friendly layer on top of raw data that defines relationships, measures, and terminology so reports stay consistent.", example: "Everyone builds reports off the same semantic model, so revenue always means the same thing.", roles: ["BI Developer", "Analytics Engineer"], tools: ["Power BI", "Fabric"], type: "Visualization", level: "Intermediate" },
  { id: "m22", term: "DAX", definition: "Data Analysis Expressions: the formula language used in Power BI to build calculated columns and measures.", example: "I wrote a DAX measure to calculate rolling 12-month revenue.", roles: ["BI Developer", "Data Analyst"], tools: ["Power BI"], type: "Visualization", level: "Intermediate" },
  { id: "m23", term: "Power Query", definition: "The data preparation tool inside Power BI and Excel used to connect to, clean, and reshape data before loading it.", example: "I used Power Query to strip out blank rows before the data even hits the model.", roles: ["BI Developer", "Data Analyst"], tools: ["Power BI"], type: "Pipeline", level: "Intermediate" },
  { id: "m24", term: "Cohort analysis", definition: "Grouping users by a shared starting point in time and comparing their behavior over subsequent periods.", example: "Cohort analysis showed that users who signed up in January retained better than those from March.", roles: ["Data Analyst", "Business Analyst", "Data Scientist"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m25", term: "Churn rate", definition: "The percentage of customers or users who stop using a product over a given period.", example: "Monthly churn rate crept up from 2% to 3.5%, so we're digging into why.", roles: ["Business Analyst", "Data Analyst"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m26", term: "CAC", definition: "Customer acquisition cost: the total cost of sales and marketing needed to gain one new customer.", example: "CAC went up this quarter because we spent more on ads without a matching lift in signups.", roles: ["Business Analyst"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m27", term: "LTV", definition: "Lifetime value: the total revenue a business expects from a customer over the entire relationship.", example: "We want LTV to be at least three times CAC before we call a channel profitable.", roles: ["Business Analyst"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m28", term: "A/B testing", definition: "An experiment that compares two versions of something with different user groups to see which performs better.", example: "We A/B tested the new checkout flow and it lifted conversion by 4%.", roles: ["Data Analyst", "Business Analyst", "Data Scientist"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m29", term: "Statistical significance", definition: "A measure of how likely it is that a result is real and not just due to random chance.", example: "The lift looked promising, but it wasn't statistically significant with only 200 users in the test.", roles: ["Data Analyst", "Data Scientist"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m30", term: "Regression analysis", definition: "A statistical method for measuring how one or more variables predict or relate to an outcome.", example: "A regression showed marketing spend explained about 40% of the variation in monthly signups.", roles: ["Data Analyst", "Data Scientist"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "m31", term: "Data contract", definition: "A formal agreement between the team producing a dataset and the teams consuming it, defining schema, meaning, and update guarantees.", example: "The data contract says that column won't be renamed without 30 days' notice to downstream consumers.", roles: ["Data Engineer", "Analytics Engineer", "Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "m32", term: "Data observability", definition: "Monitoring data pipelines and datasets for freshness, volume, and quality issues so problems are caught before they reach a report.", example: "Data observability flagged that yesterday's load had 30% fewer rows than usual, before finance noticed.", roles: ["Data Engineer", "Analytics Engineer"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "m33", term: "Change data capture", definition: "A technique that detects and captures only the rows that changed in a source system, instead of reloading everything.", example: "Change data capture lets us sync only the orders that were updated in the last hour.", roles: ["Data Engineer"], tools: ["Databricks", "AWS", "Azure"], type: "Pipeline", level: "Intermediate" },
  { id: "m34", term: "Self-serve analytics", definition: "Giving business users the tools and governed data access to answer their own questions without waiting on a data team.", example: "The self-serve dashboard lets marketing filter by campaign themselves instead of filing a ticket.", roles: ["Business Analyst", "BI Developer"], tools: ["Power BI", "Fabric"], type: "Visualization", level: "Intermediate" },
  { id: "m35", term: "Version control", definition: "A system, typically Git, for tracking changes to code or configuration over time so changes can be reviewed and reversed.", example: "All our dbt models go through a pull request in version control before they run in production.", roles: ["Data Engineer", "Analytics Engineer", "ML Engineer"], tools: ["Any"], type: "Fundamentals", level: "Intermediate" },
  { id: "m36", term: "CI/CD", definition: "Continuous integration and continuous delivery: automatically testing and deploying code changes rather than doing it manually.", example: "Our CI/CD pipeline runs data quality tests automatically every time a model changes.", roles: ["Data Engineer", "Analytics Engineer", "ML Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "m37", term: "GDPR / CCPA", definition: "Major data privacy regulations, from the EU and California respectively, that govern how personal data must be collected, stored, and deleted.", example: "We built a deletion workflow so a customer's data can be fully erased within 30 days, per GDPR.", roles: ["Data Governance Analyst", "Data Engineer"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "m38", term: "Data product", definition: "A dataset or data service treated with the same rigor as a customer-facing product, with an owner, documentation, and reliability standard.", example: "The customer_360 table is one of our data products, with an owner and an SLA on freshness.", roles: ["Data Engineer", "Analytics Engineer", "Data Architect"], tools: ["Any"], type: "Governance", level: "Intermediate" },

  // ---------------- ADVANCED / SPECIALIST ----------------
  { id: "a1", term: "Slowly changing dimension", definition: "A technique for handling dimension attributes that change over time, like a customer's address, while preserving history.", example: "We use a type 2 slowly changing dimension so we can see a customer's old address at the time of each order.", roles: ["Data Engineer", "Data Architect"], tools: ["Any"], type: "Modeling", level: "Advanced" },
  { id: "a2", term: "Idempotency", definition: "A property where re-running the same operation produces the same result, without creating duplicates or side effects.", example: "The pipeline is idempotent, so if it fails halfway and reruns, we won't get duplicate rows.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Advanced" },
  { id: "a3", term: "Data partitioning", definition: "Splitting a large dataset into smaller, organized chunks, often by date or category, to improve query performance.", example: "We partition the events table by day so queries only scan the dates they actually need.", roles: ["Data Engineer"], tools: ["Snowflake", "Databricks", "AWS"], type: "Pipeline", level: "Advanced" },
  { id: "a4", term: "Lakehouse", definition: "An architecture that combines the flexibility of a data lake with the structure and performance of a data warehouse.", example: "Databricks calls itself a lakehouse because it lets us query raw files with warehouse-style speed.", roles: ["Data Engineer", "Data Architect"], tools: ["Databricks", "Fabric"], type: "Storage", level: "Advanced" },
  { id: "a5", term: "Data mesh", definition: "A decentralized architecture where individual business domains own and publish their own data as products, under shared, federated governance rules, rather than one central team owning everything.", example: "Under our data mesh, the marketing team owns and publishes the campaigns dataset themselves, instead of filing a request with central data engineering.", roles: ["Data Architect", "Data Engineer"], tools: ["Any"], type: "Storage", level: "Advanced" },
  { id: "a6", term: "Data fabric", definition: "An architecture that uses metadata and automation to connect and integrate data across many disparate systems without necessarily moving it all to one place.", example: "The data fabric lets analysts query data sitting in three different clouds as if it were one system.", roles: ["Data Architect"], tools: ["Any"], type: "Storage", level: "Advanced" },
  { id: "a7", term: "dbt", definition: "An open-source tool that lets teams write data transformations as version-controlled SQL, with built-in testing and documentation, run directly inside the warehouse.", example: "We modeled the new revenue table in dbt so it's tested and documented like the rest of our pipeline.", roles: ["Analytics Engineer", "Data Engineer"], tools: ["Snowflake", "Databricks", "dbt"], type: "Pipeline", level: "Advanced" },
  { id: "a8", term: "Reverse ETL", definition: "The process of syncing clean, modeled data from the warehouse back out into operational tools like a CRM or ad platform.", example: "Reverse ETL pushes our churn-risk score from the warehouse straight into the CRM so sales can see it.", roles: ["Analytics Engineer", "Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Advanced" },
  { id: "a9", term: "Feature store", definition: "A centralized system for storing, sharing, and serving the input variables (features) used to train and run machine learning models, keeping them consistent between training and production.", example: "The feature store lets both the fraud model and the recommendation model reuse the same customer activity features.", roles: ["ML Engineer", "Data Scientist"], tools: ["Databricks"], type: "Machine Learning", level: "Advanced" },
  { id: "a10", term: "Vector database", definition: "A database designed to store and search numerical representations of data (embeddings) by similarity, commonly used for AI search and recommendation.", example: "We store product descriptions as embeddings in a vector database so search can match on meaning, not just keywords.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a11", term: "Embeddings", definition: "Numerical representations of data, like text or images, that capture meaning so similar items end up close together in vector space.", example: "The recommendation engine compares product embeddings to find items similar to what a customer just viewed.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a12", term: "Feature engineering", definition: "Creating or transforming input variables from raw data to improve how well a machine learning model can learn from it.", example: "Feature engineering turned a raw timestamp into 'day of week' and 'is holiday', which improved the model a lot.", roles: ["Data Scientist", "ML Engineer"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a13", term: "Overfitting", definition: "When a model learns the training data too closely, including its noise, and performs poorly on new, unseen data.", example: "The model looked great in testing but was overfitting, so it fell apart on live data.", roles: ["Data Scientist", "ML Engineer"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a14", term: "Model drift", definition: "The gradual decline in a deployed model's accuracy as real-world data patterns shift away from what it was trained on.", example: "We monitor for model drift monthly since customer behavior changes with the seasons.", roles: ["Data Scientist", "ML Engineer"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a15", term: "Supervised learning", definition: "A machine learning approach where a model learns from labeled examples that already show the correct answer.", example: "We trained the churn model with supervised learning, using past customers labeled as churned or retained.", roles: ["Data Scientist", "ML Engineer"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a16", term: "Unsupervised learning", definition: "A machine learning approach that finds patterns or groupings in data that has no labeled correct answer.", example: "We used unsupervised learning to discover customer segments nobody had defined ahead of time.", roles: ["Data Scientist", "ML Engineer"], tools: ["Any"], type: "Machine Learning", level: "Advanced" },
  { id: "a17", term: "MLOps", definition: "The practices and tooling for reliably deploying, monitoring, and updating machine learning models in production, similar to DevOps for software.", example: "Our MLOps setup automatically retrains and redeploys the fraud model whenever accuracy drops below a threshold.", roles: ["ML Engineer"], tools: ["Databricks", "AWS", "Azure"], type: "Machine Learning", level: "Advanced" },
  { id: "a18", term: "Model registry", definition: "A central place to version, store, and track machine learning models as they move from experiment to production.", example: "Every model has to be logged in the model registry before it can be deployed.", roles: ["ML Engineer"], tools: ["Databricks"], type: "Machine Learning", level: "Advanced" },
  { id: "a19", term: "Delta Lake", definition: "An open storage format that adds reliability features, like transactions and versioning, on top of data lake files.", example: "Delta Lake lets us roll back to yesterday's version of the table if a bad load slips through.", roles: ["Data Engineer"], tools: ["Databricks"], type: "Storage", level: "Advanced" },
  { id: "a20", term: "Unity Catalog", definition: "Databricks' governance layer for managing access, lineage, and discovery of data and AI assets across workspaces.", example: "We register every table in Unity Catalog so permissions stay consistent across teams.", roles: ["Data Engineer", "Data Governance Analyst"], tools: ["Databricks"], type: "Governance", level: "Advanced" },
  { id: "a21", term: "Redshift", definition: "AWS's managed cloud data warehouse, built for fast SQL queries over large analytical datasets.", example: "We load nightly sales data into Redshift so the BI team can query it with plain SQL.", roles: ["Data Engineer"], tools: ["AWS"], type: "Storage", level: "Advanced" },
  { id: "a22", term: "S3", definition: "AWS's object storage service, commonly used as the raw storage layer underneath a data lake.", example: "Raw event files land in S3 before anything else touches them.", roles: ["Data Engineer"], tools: ["AWS"], type: "Storage", level: "Advanced" },
  { id: "a23", term: "Glue", definition: "AWS's managed ETL service, used to discover, catalog, and transform data across AWS services.", example: "A Glue job transforms the raw S3 files and writes cleaned Parquet files back out.", roles: ["Data Engineer"], tools: ["AWS"], type: "Pipeline", level: "Advanced" },
  { id: "a24", term: "Microsoft Fabric", definition: "Microsoft's unified analytics platform that combines data engineering, warehousing, and BI in one workspace.", example: "We moved our pipelines and Power BI reports into Fabric so everything sits in one workspace.", roles: ["Data Engineer", "BI Developer"], tools: ["Fabric"], type: "Storage", level: "Advanced" },
  { id: "a25", term: "OneLake", definition: "Microsoft Fabric's single, unified data lake that all Fabric workloads read from and write to by default.", example: "Every Fabric item stores its data in OneLake, so we don't manage separate storage accounts.", roles: ["Data Engineer"], tools: ["Fabric"], type: "Storage", level: "Advanced" },
  { id: "a26", term: "Data Factory", definition: "Azure's cloud service for building and orchestrating data pipelines that move and transform data.", example: "Data Factory pulls data from our on-prem SQL server into Azure every night.", roles: ["Data Engineer"], tools: ["Azure"], type: "Pipeline", level: "Advanced" },
  { id: "a27", term: "Time-travel query", definition: "A query that reads a table as it existed at an earlier point in time, using version history.", example: "We ran a time-travel query in Snowflake to see what the table looked like before yesterday's bad load.", roles: ["Data Engineer", "Data Analyst"], tools: ["Snowflake", "Databricks"], type: "Storage", level: "Advanced" },
  { id: "a28", term: "Virtual warehouse", definition: "Snowflake's term for a cluster of compute resources that runs queries, separate from where the data is stored.", example: "We spin up a larger virtual warehouse only during the nightly load to speed it up, then scale it back down.", roles: ["Data Engineer"], tools: ["Snowflake"], type: "Pipeline", level: "Advanced" },
  { id: "a29", term: "BigQuery", definition: "Google Cloud's fully managed, serverless data warehouse, built for running fast SQL analytics over very large datasets.", example: "We query terabytes of ad performance data in BigQuery without ever managing a server ourselves.", roles: ["Data Engineer"], tools: ["GCP/BigQuery"], type: "Storage", level: "Advanced" },
  { id: "a30", term: "ACID transaction", definition: "A database operation guaranteed to be Atomic, Consistent, Isolated, and Durable, so it either fully completes or has no effect at all.", example: "Because the transfer is an ACID transaction, money can't leave one account without arriving in the other.", roles: ["Database Administrator", "Data Engineer"], tools: ["Any"], type: "Modeling", level: "Advanced" },
  { id: "a31", term: "Database index", definition: "A structure that speeds up lookups on a table by letting the database find rows without scanning every one.", example: "Adding an index on customer_id cut that query's runtime from ten seconds to under one.", roles: ["Database Administrator", "Data Engineer"], tools: ["Any"], type: "Modeling", level: "Advanced" },
  { id: "a32", term: "Database replication", definition: "Continuously copying data from one database to one or more others, to improve availability, read performance, or disaster recovery.", example: "We replicate the production database to a read-only replica so reporting queries don't slow down live traffic.", roles: ["Database Administrator", "Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Advanced" },
  { id: "a33", term: "Database sharding", definition: "Splitting one large database into smaller, independent pieces (shards), often by customer or region, to spread load across servers.", example: "We shard the orders database by region so no single server carries the whole country's traffic.", roles: ["Database Administrator", "Data Architect"], tools: ["Any"], type: "Storage", level: "Advanced" },
  { id: "a34", term: "Stored procedure", definition: "A saved, reusable block of SQL logic stored in the database itself and executed on demand.", example: "The month-end close runs as a stored procedure so nobody has to paste the same SQL by hand.", roles: ["Database Administrator", "Data Engineer"], tools: ["Any"], type: "Modeling", level: "Advanced" },
  { id: "a35", term: "Polyglot persistence", definition: "Using different types of databases for different parts of a system, based on what each workload actually needs, instead of one database for everything.", example: "We use a relational database for orders, a document store for product catalogs, and a graph database for recommendations — that's polyglot persistence.", roles: ["Data Architect"], tools: ["Any"], type: "Storage", level: "Advanced" },

  // ---------------- TRENDING 2025–2026 (AI/LLM convergence, table formats, platform features) ----------------
  { id: "n1", term: "Retrieval-Augmented Generation (RAG)", definition: "An architecture that improves an LLM's answers by retrieving relevant information from an external knowledge base, often a vector database, and feeding it to the model as context at query time.", example: "Instead of fine-tuning the model on our docs, we built a RAG pipeline so it retrieves the right policy document before answering.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Intermediate" },
  { id: "n2", term: "Model Context Protocol (MCP)", definition: "An open standard that lets AI applications and agents connect to external data sources and tools through one common interface, instead of a custom integration for every pair of systems.", example: "We exposed our warehouse as an MCP server so any AI agent can query it through a single standard interface.", roles: ["Data Engineer", "ML Engineer", "Data Architect"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n3", term: "Agentic AI / AI agents", definition: "Autonomous AI systems that can reason, plan, and take multi-step actions toward a goal with minimal human intervention, increasingly used to monitor and repair data pipelines.", example: "Our agentic pipeline now detects a schema change and fixes the downstream model on its own.", roles: ["Data Engineer", "ML Engineer"], tools: ["Databricks", "Snowflake", "Fabric"], type: "AI & LLM", level: "Advanced" },
  { id: "n4", term: "Text-to-SQL", definition: "A system that translates a plain-language question into an executable SQL query using an LLM plus schema and metadata context, letting non-technical users query data directly.", example: "With text-to-SQL, the marketing team just asks 'revenue by region last quarter' and gets the query written for them.", roles: ["Data Analyst", "BI Developer", "Business Analyst"], tools: ["Snowflake", "Databricks", "Fabric"], type: "AI & LLM", level: "Advanced" },
  { id: "n5", term: "Semantic layer for AI", definition: "A business-language abstraction over raw warehouse tables that defines entities, metrics, and relationships so both people and AI agents can query data correctly without knowing the schema.", example: "Genie kept hallucinating our revenue definition until we grounded it in the semantic layer.", roles: ["Analytics Engineer", "BI Developer", "Data Architect"], tools: ["Snowflake", "Fabric", "Power BI"], type: "AI & LLM", level: "Advanced" },
  { id: "n6", term: "Context engineering", definition: "The discipline of designing what an LLM sees at inference time, including retrieved documents, memory, and tool definitions, as distinct from prompt engineering, which is just the wording of instructions.", example: "We stopped tweaking prompts and started doing context engineering: making sure the model has the right docs and tools loaded before it answers.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n7", term: "GraphRAG", definition: "A retrieval-augmented generation technique that builds a knowledge graph from a document set and uses it to improve retrieval and reasoning over complex, interconnected data versus plain vector search.", example: "Plain RAG missed the connections between entities, so we switched to GraphRAG for those big-picture questions.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n8", term: "Chunking", definition: "Breaking large documents into smaller segments that are individually embedded and retrieved in a RAG pipeline so the LLM receives focused, relevant passages that fit its context window.", example: "The retriever kept pulling half-answers, so we fixed the chunking with smaller passages and a bit of overlap.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Intermediate" },
  { id: "n9", term: "Hallucination", definition: "When an LLM generates plausible-sounding but factually incorrect or fabricated output because it's predicting text from patterns rather than verified facts.", example: "The model gave a confident but wrong number, a classic hallucination, which is why we ground answers in the warehouse.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Intermediate" },
  { id: "n10", term: "Context window", definition: "The maximum amount of text, measured in tokens, an LLM can consider at once when generating a response, which drives chunking and context-engineering decisions.", example: "The document was too big for the context window, so we had to chunk it and retrieve only the relevant sections.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Intermediate" },
  { id: "n11", term: "LLM observability", definition: "Continuous monitoring of an LLM application's behavior, quality, cost, and performance in production, tracing requests and catching hallucinations before they reach users.", example: "It wasn't throwing errors, just giving bad answers, so we set up LLM observability to trace and score every call.", roles: ["ML Engineer"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n12", term: "LLMOps", definition: "The operational discipline around deploying and maintaining LLM applications, covering prompt versioning, evaluation, guardrails, cost management, and monitoring.", example: "Our LLMOps stack handles evals, guardrails, and token-cost tracking for every model we ship.", roles: ["ML Engineer"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n13", term: "Guardrails", definition: "Runtime controls that check live LLM traffic and block or transform unsafe or off-policy output, like hallucinations, prompt injection, or PII leakage, before it reaches a user.", example: "We added guardrails to catch PII leaks and prompt injection before the response goes out.", roles: ["ML Engineer", "Data Governance Analyst"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n14", term: "Evals (LLM evaluation)", definition: "Systematic testing of LLM application outputs against metrics like correctness, relevance, and hallucination rate, run before deployment and continuously in production.", example: "Before we ship a prompt change, it has to pass our eval suite for accuracy and hallucination rate.", roles: ["ML Engineer", "Data Scientist"], tools: ["Any"], type: "AI & LLM", level: "Advanced" },
  { id: "n15", term: "Synthetic data", definition: "Artificially generated data that mimics the statistical properties of real data without containing identifiable records, used to train or test models and address data scarcity or privacy limits.", example: "We generated synthetic data to cover rare edge cases the real dataset never captured.", roles: ["Data Scientist", "ML Engineer"], tools: ["Any"], type: "AI & LLM", level: "Intermediate" },
  { id: "n16", term: "Open table format", definition: "A metadata specification layered on open file formats like Parquet that adds database-like features, such as ACID transactions and time travel, to data stored in a lake.", example: "Moving to an open table format gave us ACID transactions and time travel directly on our S3 data.", roles: ["Data Engineer", "Data Architect"], tools: ["Any"], type: "Storage", level: "Advanced" },
  { id: "n17", term: "Apache Iceberg", definition: "An open table format, originally built at Netflix, that has become the multi-engine industry standard for lakehouses, prized for broad engine interoperability and open governance.", example: "We standardized on Iceberg so Spark, Trino, Snowflake, and BigQuery can all read the same tables.", roles: ["Data Engineer", "Data Architect"], tools: ["Databricks", "Snowflake", "AWS", "GCP/BigQuery"], type: "Storage", level: "Advanced" },
  { id: "n18", term: "Apache Hudi", definition: "An open table format, created at Uber, optimized for streaming ingestion, record-level upserts, and incremental or change-data-capture processing.", example: "For our high-frequency upsert workload, Hudi's record-level updates beat rewriting whole partitions.", roles: ["Data Engineer"], tools: ["AWS", "Databricks"], type: "Storage", level: "Advanced" },
  { id: "n19", term: "Iceberg REST catalog / Apache Polaris", definition: "The metadata control plane for a lakehouse: an open API that lets multiple engines share one catalog of Iceberg tables, coordinating transactions, governance, and access.", example: "We picked Polaris as our Iceberg REST catalog so we're not locked into one vendor's control plane.", roles: ["Data Engineer", "Data Architect"], tools: ["Snowflake", "Databricks"], type: "Storage", level: "Advanced" },
  { id: "n20", term: "Shift-left data quality", definition: "Validating data quality, schema, and governance at the point of creation or ingestion, before bad data can propagate downstream into dashboards or AI models.", example: "We shifted quality checks left so bad records get rejected at ingestion, not discovered in a broken dashboard.", roles: ["Data Engineer", "Analytics Engineer", "Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Advanced" },
  { id: "n21", term: "Zero-ETL", definition: "A set of integrations that minimize or eliminate traditional ETL pipelines by enabling direct, near real-time data movement or querying between systems without a pipeline to maintain.", example: "The zero-ETL integration replicates our transactional data into the warehouse with no pipeline to maintain.", roles: ["Data Engineer"], tools: ["AWS", "Snowflake"], type: "Pipeline", level: "Intermediate" },
  { id: "n22", term: "Data virtualization", definition: "A logical integration layer that lets people query data across multiple underlying source systems without physically moving or copying it first.", example: "Data virtualization lets analysts join the CRM and warehouse tables without us building a new pipeline.", roles: ["Data Engineer", "Data Architect"], tools: ["Any"], type: "Storage", level: "Intermediate" },
  { id: "n23", term: "DataOps", definition: "Applying DevOps-style automation, CI/CD, testing, and monitoring practices to data pipelines to improve the speed, quality, and reliability of data delivery.", example: "Our DataOps practice means every pipeline change runs through automated tests and CI before it merges.", roles: ["Data Engineer", "Analytics Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "n24", term: "Snowflake Cortex Analyst / Snowflake Intelligence", definition: "Snowflake's LLM-powered natural-language analytics features: Cortex Analyst is a text-to-SQL API grounded in a semantic view, and Snowflake Intelligence is the agent-driven interface built on top of it.", example: "Business users hit Cortex Analyst through Slack and get answers grounded in our semantic view.", roles: ["BI Developer", "Data Analyst"], tools: ["Snowflake"], type: "AI & LLM", level: "Advanced" },
  { id: "n25", term: "Databricks AI/BI Genie", definition: "Databricks' conversational analytics interface that lets users ask business questions in natural language within a configured, scoped 'Genie space' of tables.", example: "We set up a Genie space on five core tables so the ops team can self-serve without SQL.", roles: ["BI Developer", "Data Analyst"], tools: ["Databricks"], type: "AI & LLM", level: "Advanced" },
  { id: "n26", term: "Microsoft Fabric Copilot / Fabric IQ", definition: "AI capabilities in Microsoft Fabric: Copilot generates code, DAX, and insights across workloads, while Fabric IQ adds a semantic-understanding layer that gives consistent business definitions to Power BI, notebooks, and agents alike.", example: "Fabric IQ gives every tool one shared definition of 'active user', so Copilot and Power BI finally agree.", roles: ["BI Developer", "Data Analyst"], tools: ["Fabric", "Power BI"], type: "AI & LLM", level: "Advanced" },
  { id: "n27", term: "Direct Lake", definition: "A Power BI storage mode that queries Parquet data directly in OneLake without importing or duplicating it, combining the speed of import mode with the freshness of live querying.", example: "We switched the semantic model to Direct Lake so reports read straight from OneLake with no refresh.", roles: ["BI Developer"], tools: ["Fabric", "Power BI"], type: "Storage", level: "Advanced" },
  { id: "n28", term: "OneLake security / Real-Time Intelligence", definition: "OneLake security is Fabric's centralized row- and column-level access control, set once and enforced across every workload; Real-Time Intelligence is Fabric's workload for ingesting and analyzing streaming data.", example: "We set OneLake security once and it flows through to every workload that touches the data.", roles: ["Data Engineer", "Data Governance Analyst"], tools: ["Fabric"], type: "Governance", level: "Advanced" },
  { id: "n29", term: "dbt Fusion", definition: "A high-performance dbt engine, rewritten in Rust, that parses large projects far faster, understands the whole codebase for instant impact analysis, and reduces warehouse compute through state-aware scheduling.", example: "After moving to dbt Fusion, renaming a column instantly shows every dependent model, no full run needed.", roles: ["Analytics Engineer", "Data Engineer"], tools: ["dbt", "Snowflake", "Databricks"], type: "Pipeline", level: "Advanced" },
  { id: "n30", term: "FinOps for data", definition: "The operational practice of bringing financial accountability to cloud and data spending, through collaboration between engineering, finance, and business teams on query and compute cost.", example: "Our FinOps practice tags every query by team so we can charge back Snowflake compute accurately.", roles: ["Data Engineer", "Data Architect"], tools: ["Snowflake", "Databricks", "AWS", "Azure"], type: "Cost & Ops", level: "Advanced" },
  { id: "n31", term: "Data clean room", definition: "A secure environment where multiple parties can analyze their combined data, like audience overlap, without exposing raw underlying records to each other, typically built on a zero-copy architecture.", example: "We measured campaign overlap with the retailer in a data clean room, and neither side ever saw the other's raw data.", roles: ["Data Governance Analyst", "Business Analyst"], tools: ["Snowflake"], type: "Collaboration", level: "Advanced" },
  { id: "n32", term: "Delta Sharing", definition: "An open protocol for securely sharing live tabular data and AI assets across platforms and organizations in real time, without copying or replicating the underlying data.", example: "We didn't build a pipeline; we used Delta Sharing to give the partner read access to our live tables.", roles: ["Data Engineer", "Data Architect"], tools: ["Databricks"], type: "Collaboration", level: "Advanced" },
  { id: "n33", term: "Snowflake Marketplace / data marketplace", definition: "A platform for discovering and subscribing to live, continually updated data products from other organizations, with governed, read-only, zero-copy access instead of a one-time file transfer.", example: "Instead of a CSV dump, we subscribed to the dataset on the Snowflake Marketplace; it's live and zero-copy.", roles: ["Data Analyst", "Data Architect"], tools: ["Snowflake"], type: "Collaboration", level: "Advanced" },
  { id: "n34", term: "Composable CDP", definition: "A customer data platform architecture assembled from modular, best-of-breed components that runs directly on a company's existing warehouse or lakehouse, instead of copying data into a separate proprietary system.", example: "We went composable CDP so customer data stays governed in Snowflake and we activate it with reverse ETL.", roles: ["Analytics Engineer", "Data Architect"], tools: ["Snowflake", "Databricks"], type: "Collaboration", level: "Advanced" },
  { id: "n35", term: "Headless BI / metrics layer", definition: "An analytics architecture that decouples metric definitions and business logic from the presentation layer, so dashboards, notebooks, and AI agents all pull the same governed numbers through one API.", example: "With headless BI, our Slack bot and Power BI both pull 'revenue' from the same metrics layer, so the numbers always match.", roles: ["Analytics Engineer", "BI Developer"], tools: ["dbt", "Any"], type: "Collaboration", level: "Advanced" },

  // ---------------- ADDITIONAL CORE VOCABULARY ----------------
  { id: "e1", term: "Data integration", definition: "Combining data from multiple, often disconnected source systems into a single, unified, and consistent view.", example: "Data integration is how we get the CRM, the app database, and the billing system to agree on one customer record.", roles: ["Data Engineer", "Data Architect"], tools: ["Any"], type: "Pipeline", level: "Foundational" },
  { id: "e2", term: "Data mining", definition: "The process of exploring large datasets to discover patterns, correlations, or anomalies that weren't obvious upfront.", example: "Data mining on two years of transactions surfaced a purchase pattern nobody on the team had noticed.", roles: ["Data Scientist", "Data Analyst"], tools: ["Any"], type: "Metrics", level: "Foundational" },
  { id: "e3", term: "Data visualization", definition: "Representing data visually, through charts, graphs, or maps, so patterns and trends are easier to understand than in a raw table.", example: "A line chart made the seasonal trend obvious in a way the spreadsheet never did — that's the point of data visualization.", roles: ["Data Analyst", "BI Developer", "Business Analyst"], tools: ["Power BI", "Any"], type: "Visualization", level: "Foundational" },
  { id: "e4", term: "Data literacy", definition: "The ability to read, understand, question, and communicate with data as a form of evidence, even without a technical background.", example: "We ran a data literacy workshop so the whole sales team could actually interpret the funnel dashboard, not just look at it.", roles: ["Business Analyst", "Data Governance Analyst"], tools: ["Any"], type: "Fundamentals", level: "Foundational" },
  { id: "e5", term: "Data enrichment", definition: "Enhancing a dataset by appending additional attributes from another source, like adding company size to a list of leads.", example: "We used data enrichment to append industry and company size to every lead before it hits sales.", roles: ["Data Engineer", "Data Analyst"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "e6", term: "Data deduplication", definition: "Identifying and removing duplicate records from a dataset so each real-world entity appears only once.", example: "Data deduplication cut our customer table from 40,000 rows to 31,000 real, unique customers.", roles: ["Data Engineer", "Data Analyst"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "e7", term: "Data masking", definition: "Replacing sensitive values with realistic but fake substitutes so a dataset can be used safely in testing or analytics without exposing real personal data.", example: "Data masking swaps every real email in the test environment for a fake one that still looks valid.", roles: ["Data Engineer", "Data Governance Analyst"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "e8", term: "Data retention policy", definition: "A rule that defines how long different types of data must be kept before being archived or deleted, often driven by legal or regulatory requirements.", example: "Under our data retention policy, raw clickstream logs are deleted after 90 days, but financial records are kept for seven years.", roles: ["Data Governance Analyst", "Database Administrator"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "e9", term: "Data SLA", definition: "A commitment to how fresh, complete, or available a dataset will be, such as 'refreshed by 7am daily,' that downstream consumers can rely on.", example: "The finance dashboard has a data SLA of being refreshed by 6am, so if the pipeline runs late, it's treated as an incident.", roles: ["Data Engineer", "Analytics Engineer"], tools: ["Any"], type: "Governance", level: "Intermediate" },
  { id: "e10", term: "Window function", definition: "A SQL function that performs a calculation, like a running total or rank, across a set of rows related to the current row, without collapsing them into one.", example: "I used a window function to calculate each customer's running total spend without losing the individual order rows.", roles: ["Data Analyst", "Data Engineer", "Analytics Engineer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "e11", term: "CTE (common table expression)", definition: "A named, temporary result set defined at the start of a SQL query using WITH, used to break a complex query into simpler, readable steps.", example: "I broke that giant query into two CTEs so the logic is actually readable six months from now.", roles: ["Data Analyst", "Data Engineer", "Analytics Engineer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "e12", term: "Join", definition: "A SQL operation that combines rows from two or more tables based on a related column, such as a shared customer ID.", example: "We joined the orders table to the customers table on customer_id to get each order's region.", roles: ["Data Analyst", "Data Engineer", "Business Analyst"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "e13", term: "Aggregation", definition: "Summarizing many rows of data into a single value, such as a sum, average, or count, usually grouped by a category.", example: "We aggregated daily transactions into a monthly revenue total by region.", roles: ["Data Analyst", "Business Analyst", "BI Developer"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "e14", term: "Incremental load", definition: "Loading only the new or changed data since the last run, instead of reprocessing the entire dataset every time.", example: "Switching to an incremental load cut our nightly run from two hours to eight minutes.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "e15", term: "Full load", definition: "Reloading an entire dataset from scratch on every run, rather than processing only what changed.", example: "We still run a full load once a week just to catch anything the incremental process might have missed.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "e16", term: "Upsert", definition: "A single operation that inserts a new row if it doesn't exist, or updates it if it does, keyed on a unique identifier.", example: "The pipeline upserts each customer record, so a returning customer updates their row instead of creating a duplicate.", roles: ["Data Engineer"], tools: ["Any"], type: "Pipeline", level: "Intermediate" },
  { id: "e17", term: "Surrogate key", definition: "An artificial, system-generated identifier for a table row, used instead of a natural business key, so the key never changes even if source data does.", example: "We use a surrogate key for the customer dimension so history stays intact even if the source system reuses customer IDs.", roles: ["Data Engineer", "Analytics Engineer"], tools: ["Any"], type: "Modeling", level: "Intermediate" },
  { id: "e18", term: "Materialized view", definition: "A query result physically stored as a table and refreshed on a schedule, so repeated reads are fast without recomputing the underlying query each time.", example: "We turned that slow daily query into a materialized view so the dashboard loads instantly.", roles: ["Data Engineer", "Database Administrator", "Analytics Engineer"], tools: ["Snowflake", "Databricks"], type: "Modeling", level: "Advanced" },
  { id: "e19", term: "Columnar storage", definition: "A way of storing data by column rather than by row, which speeds up analytical queries that scan a few columns across many rows.", example: "Our warehouse uses columnar storage, so a query that only needs revenue and date doesn't have to read every other column.", roles: ["Data Engineer", "Data Architect"], tools: ["Snowflake", "Databricks", "AWS"], type: "Storage", level: "Advanced" },
  { id: "e20", term: "Parquet", definition: "An open-source columnar file format optimized for analytical workloads, widely used as the storage layer under data lakes and lakehouses.", example: "We write all our raw events to Parquet instead of CSV because it's smaller and much faster to query.", roles: ["Data Engineer"], tools: ["AWS", "Azure", "Databricks", "GCP/BigQuery"], type: "Storage", level: "Advanced" },
  { id: "e21", term: "Apache Spark", definition: "An open-source distributed processing engine for large-scale data transformation and analytics, able to run across a cluster of machines in parallel.", example: "We use Spark to transform a full day of clickstream data in minutes instead of hours.", roles: ["Data Engineer", "ML Engineer"], tools: ["Databricks", "AWS"], type: "Pipeline", level: "Advanced" },
  { id: "e22", term: "Apache Kafka", definition: "An open-source distributed platform for publishing, storing, and subscribing to real-time streams of events, commonly used as the backbone of streaming pipelines.", example: "Every order event gets published to Kafka the instant it happens, so downstream systems can react in real time.", roles: ["Data Engineer"], tools: ["AWS", "Azure", "Databricks"], type: "Pipeline", level: "Advanced" },
  { id: "e23", term: "Apache Airflow", definition: "An open-source platform for authoring, scheduling, and monitoring data pipelines as code, using directed graphs of tasks.", example: "Our nightly pipeline is defined as an Airflow DAG, so we can see exactly which step failed and rerun just that one.", roles: ["Data Engineer"], tools: ["AWS", "Azure", "GCP/BigQuery"], type: "Pipeline", level: "Advanced" },
  { id: "e24", term: "Graph database", definition: "A database that stores data as nodes and relationships rather than rows and columns, optimized for querying deeply connected data like networks or recommendations.", example: "We moved the fraud-ring detection logic to a graph database because it's built for traversing connections, not joining tables.", roles: ["Data Architect", "Database Administrator"], tools: ["Any"], type: "Storage", level: "Advanced" },
  { id: "e25", term: "NoSQL / document database", definition: "A database that stores data as flexible, often nested documents (like JSON) rather than fixed rows and columns, trading strict structure for flexibility and scale.", example: "Product catalog data varies too much between categories, so we store it in a NoSQL document database instead of a rigid table.", roles: ["Data Engineer", "Data Architect"], tools: ["AWS", "Azure"], type: "Storage", level: "Advanced" },
  { id: "e26", term: "Query execution plan", definition: "The step-by-step strategy a database's query optimizer chooses to run a query, showing which indexes, joins, and scans it will use.", example: "I checked the query execution plan and saw it was scanning the whole table instead of using the index.", roles: ["Database Administrator", "Data Engineer"], tools: ["Any"], type: "Modeling", level: "Advanced" },
  { id: "e27", term: "Data skew", definition: "An uneven distribution of data across partitions or compute nodes, which causes some nodes to do far more work than others and slows the whole job down.", example: "One customer had 40% of all orders, and that data skew was single-handedly bottlenecking our Spark job.", roles: ["Data Engineer"], tools: ["Databricks", "AWS"], type: "Pipeline", level: "Advanced" },
  { id: "e28", term: "North star metric", definition: "The single metric a company treats as the clearest signal of long-term success, around which teams align their goals and roadmaps.", example: "Weekly active teams is our north star metric because it best predicts long-term retention.", roles: ["Business Analyst", "Data Analyst"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "e29", term: "Funnel analysis", definition: "Tracking how users move through a defined sequence of steps toward a goal, and measuring the drop-off rate at each stage.", example: "Funnel analysis showed we lose 60% of users right at the payment step, not at signup like we assumed.", roles: ["Business Analyst", "Data Analyst"], tools: ["Any"], type: "Metrics", level: "Intermediate" },
  { id: "e30", term: "Data anonymization", definition: "Irreversibly stripping or transforming personal identifiers from a dataset so individuals can no longer be identified, even by the organization that holds it.", example: "Once we anonymize the survey data, not even we can trace an answer back to a specific respondent.", roles: ["Data Governance Analyst", "Data Engineer"], tools: ["Any"], type: "Governance", level: "Intermediate" },
];

const ROLE_ABBR = {
  "Data Engineer": "DE", "Data Analyst": "DA", "Business Analyst": "BA", "BI Developer": "BI",
  "Data Scientist": "DS", "Data Architect": "ARCH", "ML Engineer": "MLE", "Analytics Engineer": "AE",
  "Database Administrator": "DBA", "Data Governance Analyst": "GOV",
};
const ROLES = Object.keys(ROLE_ABBR);
const TOOL_LIST = ["Power BI", "Azure", "AWS", "Databricks", "Snowflake", "Fabric", "dbt", "GCP/BigQuery"];
const TYPES = ["Pipeline", "Storage", "Modeling", "Governance", "Metrics", "Visualization", "Machine Learning", "Fundamentals", "AI & LLM", "Cost & Ops", "Collaboration"];
const LEVELS = ["Foundational", "Intermediate", "Advanced"];

function useStored(key, fallback) {
  const storageKey = "data-glossary:" + key;
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  });
  const update = useCallback((next) => {
    setValue(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch (e) {}
  }, [storageKey]);
  return [value, update];
}

function toggleSet(set, id) {
  const next = new Set(set);
  if (next.has(id)) next.delete(id); else next.add(id);
  return next;
}

const LEVEL_COLOR = { Foundational: "#5FA88A", Intermediate: "#D4A054", Advanced: "#C2755F" };

const FilterPill = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: "5px 12px", borderRadius: 999,
      border: `1px solid ${active ? "#B8863E" : "#3A3D4A"}`,
      background: active ? "#B8863E" : "transparent",
      color: active ? "#1A1B24" : "#C7C9D6",
      fontSize: 12.5, fontFamily: "'IBM Plex Mono', monospace", cursor: "pointer", whiteSpace: "nowrap",
    }}
  >
    {children}
  </button>
);

function Flashcard({ item, isFavorite, isKnown, onToggleFavorite, onToggleKnown }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      style={{
        position: "relative", minHeight: 195, borderRadius: 6, background: "#1E212C",
        border: "1px solid #33364420", borderLeft: `3px solid ${LEVEL_COLOR[item.level]}`,
        padding: "16px 18px", cursor: "pointer", display: "flex", flexDirection: "column", gap: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#7A7D8E", letterSpacing: 0.5 }}>
          {item.level.toUpperCase()} · {item.type.toUpperCase()}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(item.id); }}
          aria-label="Toggle favorite"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0, lineHeight: 0 }}
        >
          <Star size={16} color={isFavorite ? "#D4A054" : "#4A4D5C"} fill={isFavorite ? "#D4A054" : "none"} />
        </button>
      </div>

      {!flipped ? (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "#EDEBE3", marginBottom: 8 }}>{item.term}</div>
            <div style={{ fontSize: 11, color: "#63667A", fontFamily: "'IBM Plex Mono', monospace" }}>tap to reveal</div>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <p style={{ fontSize: 13, color: "#D6D4CC", lineHeight: 1.5, margin: 0 }}>{item.definition}</p>
          <p style={{ fontSize: 12, color: "#9B9FB0", lineHeight: 1.5, margin: 0, fontStyle: "italic" }}>"{item.example}"</p>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          {item.roles.slice(0, 2).map((r) => (
            <span key={r} style={{ fontSize: 10, color: "#7A7D8E", background: "#2A2D3A", padding: "2px 6px", borderRadius: 3, fontFamily: "'IBM Plex Mono', monospace" }}>
              {ROLE_ABBR[r]}
            </span>
          ))}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleKnown(item.id); }}
          style={{
            display: "flex", alignItems: "center", gap: 4, background: "none",
            border: `1px solid ${isKnown ? "#5FA88A" : "#3A3D4A"}`, color: isKnown ? "#5FA88A" : "#7A7D8E",
            borderRadius: 4, padding: "3px 8px", fontSize: 10.5, cursor: "pointer", fontFamily: "'IBM Plex Mono', monospace",
          }}
        >
          <Check size={11} /> {isKnown ? "known" : "mark known"}
        </button>
      </div>
    </div>
  );
}

const pillBtn = {
  border: "1px solid #33364440", color: "#C7C9D6", borderRadius: 5,
  padding: "7px 12px", fontSize: 12.5, cursor: "pointer", fontFamily: "'IBM Plex Mono', monospace",
};

function FilterRow({ label, options, active, setActive }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8, flexWrap: "wrap" }}>
      <span style={{ fontSize: 10, color: "#5C5F70", width: 58, fontFamily: "'IBM Plex Mono', monospace" }}>{label}</span>
      {options.map((opt) => (
        <FilterPill key={opt} active={active.has(opt)} onClick={() => setActive(toggleSet(active, opt))}>
          {opt}
        </FilterPill>
      ))}
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState(new Set());
  const [levelFilter, setLevelFilter] = useState(new Set());
  const [mode, setMode] = useState("browse");
  const [favorites, setFavorites] = useStored("favorite-terms", []);
  const [known, setKnown] = useStored("known-terms", []);

  const favSet = new Set(favorites);
  const knownSet = new Set(known);
  const toggleFavorite = (id) => setFavorites(Array.from(toggleSet(favSet, id)));
  const toggleKnown = (id) => setKnown(Array.from(toggleSet(knownSet, id)));

  const filtered = useMemo(() => {
    return TERMS.filter((t) => {
      if (mode === "favorites" && !favSet.has(t.id)) return false;
      if (search && !t.term.toLowerCase().includes(search.toLowerCase()) && !t.definition.toLowerCase().includes(search.toLowerCase())) return false;
      if (typeFilter.size && !typeFilter.has(t.type)) return false;
      if (levelFilter.size && !levelFilter.has(t.level)) return false;
      return true;
    });
  }, [search, typeFilter, levelFilter, mode, favorites]);

  const knownCount = filtered.filter((t) => knownSet.has(t.id)).length;

  return (
    <div style={{ background: "#14171F", minHeight: "100vh", padding: "28px 24px 60px", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap');`}</style>

      <div style={{ maxWidth: 940, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 4, flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: 26, color: "#EDEBE3", margin: 0 }}>Data terminology catalog</h1>
            <p style={{ color: "#7A7D8E", fontSize: 13, margin: "4px 0 0", fontFamily: "'IBM Plex Mono', monospace" }}>
              {TERMS.length} terms indexed · {known.length} known · {favorites.length} favorited
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setMode("browse")} style={{ ...pillBtn, background: mode === "browse" ? "#2A2D3A" : "transparent" }}><Layers size={14} style={{ marginRight: 5, verticalAlign: -2 }} />browse</button>
            <button onClick={() => setMode("favorites")} style={{ ...pillBtn, background: mode === "favorites" ? "#2A2D3A" : "transparent" }}><Star size={14} style={{ marginRight: 5, verticalAlign: -2 }} />favorites</button>
          </div>
        </div>

        <p style={{ color: "#9B9FB0", fontSize: 14, lineHeight: 1.6, margin: "16px 0 0", maxWidth: 640 }}>
          A quick-reference flashcard glossary for the terminology that comes up constantly across data roles — engineers, analysts, scientists, and BI developers alike. Filter by difficulty level or category, flip a card to see a plain-language definition and a ready-to-say example sentence, and track which ones you've learned.
        </p>

        <div style={{ position: "relative", margin: "20px 0 14px" }}>
          <Search size={15} color="#63667A" style={{ position: "absolute", left: 12, top: 11 }} />
          <input
            value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search terms or definitions..."
            style={{ width: "100%", padding: "9px 12px 9px 34px", borderRadius: 5, background: "#1E212C", border: "1px solid #33364440", color: "#D6D4CC", fontSize: 13.5, boxSizing: "border-box", fontFamily: "'IBM Plex Mono', monospace" }}
          />
        </div>

        <FilterRow label="LEVEL" options={LEVELS} active={levelFilter} setActive={setLevelFilter} />
        <FilterRow label="TYPE" options={TYPES} active={typeFilter} setActive={setTypeFilter} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "18px 0 14px" }}>
          <span style={{ color: "#7A7D8E", fontSize: 12.5, fontFamily: "'IBM Plex Mono', monospace" }}>
            {filtered.length} term{filtered.length !== 1 ? "s" : ""} · {knownCount} known here
          </span>
          {(typeFilter.size || levelFilter.size || search) ? (
            <button onClick={() => { setTypeFilter(new Set()); setLevelFilter(new Set()); setSearch(""); }} style={{ background: "none", border: "none", color: "#D4A054", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
              <RotateCcw size={12} /> reset filters
            </button>
          ) : <span />}
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: "#63667A", textAlign: "center", padding: "40px 0" }}>No terms match this filter yet.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {filtered.map((item) => (
              <Flashcard key={item.id} item={item} isFavorite={favSet.has(item.id)} isKnown={knownSet.has(item.id)} onToggleFavorite={toggleFavorite} onToggleKnown={toggleKnown} />
            ))}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginTop: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#4A4D5C", fontSize: 11, fontFamily: "'IBM Plex Mono', monospace" }}>
            <Share2 size={12} /> favorites and known-terms are saved in this browser and stay next time you open this page
          </div>
          <a href="https://github.com/BhargaviVudimudi/data-glossary" target="_blank" rel="noopener noreferrer" style={{ color: "#5C5F70", fontSize: 11, fontFamily: "'IBM Plex Mono', monospace", textDecoration: "none" }}>
            built by Bhargavi Vudimudi
          </a>
        </div>
      </div>
    </div>
  );
}
