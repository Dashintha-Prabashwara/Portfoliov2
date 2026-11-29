# 🚀 Portfolio v2: System Architecture, Changelog & LinkedIn Announcement

**Author:** Dashintha Jayawardana  
**Project:** Portfolio v2 (Cloud Architecture, DevOps Telemetry & Publishing Platform)  
**Baseline Reference:** PR #3 (`ab2778f` - *Initialize portfolio app and add MongoDB models and admin dashboard*)  
**Live Site:** [https://dashijayawardana.vercel.app/](https://dashijayawardana.vercel.app/)  
**Repository:** [https://github.com/Dashintha-Prabashwara/Portfoliov2](https://github.com/Dashintha-Prabashwara/Portfoliov2)  

---

## 📑 Table of Contents

1. [LinkedIn Post: Full Production Announcement](#-linkedin-post-full-production-announcement)
2. [LinkedIn Post: Alternative Short & Punchy Edition](#-linkedin-post-alternative-short--punchy-edition)
3. [Visual Asset & Photo Attachments (.md Format)](#-visual-asset--photo-attachments-md-format)
4. [LinkedIn Carousel Deck Structure](#-linkedin-carousel-deck-structure)
5. [Complete System Architecture](#-complete-system-architecture)
   - [High-Level Topology](#high-level-topology)
   - [Hybrid Database Partitioning](#hybrid-database-partitioning)
   - [Publishing & Blog Pipeline Sequence](#publishing--blog-pipeline-sequence)
   - [Administrative CMS Operations](#administrative-cms-operations)
   - [GitHub Telemetry & Vercel Cron Automation](#github-telemetry--vercel-cron-automation)
   - [RAG AI Assistant with Streaming Gemini](#rag-ai-assistant-with-streaming-gemini)
6. [Granular File & Route Changelog](#-granular-file--route-changelog)
7. [Security & Enterprise Hardening](#-security--enterprise-hardening)

---

## 📢 LinkedIn Post: Full Production Announcement

```markdown
Static portfolios are great, but why stop at hardcoded JSON when you can build a living, cloud-native engineering platform? 🚀

Over the past few weeks, I took my portfolio from an initial prototype with standard database models to a full-stack, hybrid cloud system featuring an in-house CMS, a relational publishing engine, and real-time telemetry.

Here is what went under the hood:

🏗️ 1. Hybrid Multi-Database Architecture
Instead of forcing everything into one database, I split workloads across specialized engines:
• MongoDB Atlas (Mongoose) for document storage: career timeline, showcase projects, and binary CV storage.
• TiDB Cloud (Serverless MySQL) for relational data: technical blog engine, dynamic taxonomies, and asset storage with self-healing schemas.

![Photo 1: Hybrid Architecture Blueprint](https://dashijayawardana.vercel.app/images/architecture-diagram.png)

📰 2. Custom Markdown Publishing Engine
• Built standalone `/blog` routes supporting GitHub-Flavored Markdown (GFM), code syntax highlighting, and reading time estimation.
• Smart markdown normalization (stripping YAML frontmatter, sanitizing HTML against XSS, and auto-formatting code fences).
• Bidirectional linking between technical articles, architecture projects, and work experience.

![Photo 2: Technical Blog Reader & Publishing Interface](https://dashijayawardana.vercel.app/images/blog-preview.png)

⚙️ 3. Full-Featured Administrative CMS
• HMAC SHA-256 session-based authentication.
• Split-screen "Write & Live Preview" markdown editor.
• Drag-and-drop reordering with dynamic 3-tier accent color cycling.
• Granular visibility controls (instantly toggle visibility of sections, categories, or projects with 404 guards).
• Built-in icon pickers with live previews for Skills and Leadership roles.

![Photo 3: Custom CMS Dashboard & Split-View Editor](https://dashijayawardana.vercel.app/images/admin-cms-preview.png)

📊 4. Real-Time GitHub Telemetry & Cron Automation
• A dedicated `/github` telemetry dashboard visualizing commit activity, language distributions, and repository metrics via GraphQL and REST APIs.
• Automated background sync powered by Vercel Cron jobs.

![Photo 4: GitHub Telemetry & Contribution Heatmap](https://dashijayawardana.vercel.app/images/github-telemetry-preview.png)

🤖 5. RAG-Powered AI Assistant
• Integrated Google Gemini with real-time streaming and dynamic portfolio context injection, plus Tavily web search integration.

![Photo 5: Gemini AI Streaming Assistant](https://dashijayawardana.vercel.app/images/ai-chatbot-preview.png)

This project was an incredible deep-dive into multi-database orchestration, resilient schema management, and building developer-first tooling.

Check out the live platform and let me know your thoughts:
🔗 Live Site: https://dashijayawardana.vercel.app/
💻 GitHub Repo: https://github.com/Dashintha-Prabashwara/Portfoliov2

Would love to hear your feedback on the architecture! 👇

#Nextjs #React #DevOps #CloudArchitecture #MongoDB #TiDB #FullStack #WebDevelopment #SoftwareEngineering #OpenSource
```

---

## ⚡ LinkedIn Post: Alternative Short & Punchy Edition

```markdown
Why treat a portfolio like an online resume when you can treat it like a production system? 💻⚡

I recently rebuilt and upgraded my portfolio from the ground up:

🔹 Hybrid Database: MongoDB Atlas (career data & binary CV streaming) + TiDB Cloud Serverless MySQL (publishing engine & taxonomy).
🔹 Custom Headless CMS: HMAC SHA-256 auth, split-view Markdown editor, drag-and-drop reordering, and granular visibility toggles.
🔹 Live GitHub Telemetry: Automated sync via Vercel cron jobs pulling commit digests, language breakdown, and contribution metrics.
🔹 AI Assistant: Real-time Google Gemini streaming chatbot with portfolio RAG context and web search.
🔹 In-House Blog Engine: Markdown normalization, HTML sanitization, and bidirectional linking to projects and experiences.

![Portfolio System Overview](https://dashijayawardana.vercel.app/images/portfolio-system-overview.png)

Explore the live site and repository:
🌐 Live: https://dashijayawardana.vercel.app/
📁 GitHub: https://github.com/Dashintha-Prabashwara/Portfoliov2

Feedback and thoughts are always welcome! 🚀

#DevOps #CloudEngineering #Nextjs #WebDev #FullStack #TechUpdate
```

---

## 🖼️ Visual Asset & Photo Attachments (.md Format)

Below are the image attachments formatted in standard Markdown syntax (`![alt](url)`) designed to accompany the post and documentation:

### Primary Architecture & System Diagrams
```markdown
![System Architecture Diagram](file:///d:/Portfoliov2/public/images/architecture-diagram.png)
*Figure 1: Full-stack hybrid cloud topology (Next.js 15, MongoDB Atlas, TiDB Cloud Serverless, and Gemini AI).*
```

### Administrative CMS & Split-View Markdown Editor
```markdown
![CMS Dashboard & Markdown Editor](file:///d:/Portfoliov2/public/images/admin-cms-preview.png)
*Figure 2: Custom Admin CMS (/admin) featuring split-view live preview, drag-and-drop reordering, and icon selection dropdowns.*
```

### Relational Blog & Technical Publishing Engine
```markdown
![Technical Blog Engine & Reader](file:///d:/Portfoliov2/public/images/blog-preview.png)
*Figure 3: Technical article reader (/blog/[id]) with GFM formatting, syntax highlighting, and reading-time telemetry.*
```

### Live GitHub Telemetry Dashboard
```markdown
![GitHub Telemetry Dashboard](file:///d:/Portfoliov2/public/images/github-telemetry-preview.png)
*Figure 4: Real-time developer telemetry (/github) showing contribution calendars, star/fork metrics, and language distributions.*
```

### RAG-Powered Gemini AI Streaming Assistant
```markdown
![Gemini AI Assistant](file:///d:/Portfoliov2/public/images/ai-chatbot-preview.png)
*Figure 5: Streaming interactive chatbot widget powered by Google Gemini and live portfolio context injection.*
```

### Profile & Author Avatar
```markdown
![Dashintha Jayawardana - Profile](file:///d:/Portfoliov2/public/images/profile.png)
*Figure 6: Author avatar optimized with Next.js image pipeline.*
```

---

## 📑 LinkedIn Carousel Deck Structure

If sharing as a multi-image carousel or PDF document on LinkedIn, use this slide sequence:

- **Slide 1: Title Card**
  ```markdown
  ![Slide 1: Building a Production-Grade Cloud Portfolio](file:///d:/Portfoliov2/public/images/slide1-cover.png)
  ```
  *Headline:* How I built a full-stack, hybrid-database developer platform to replace a static portfolio.

- **Slide 2: The Architecture Problem**
  ```markdown
  ![Slide 2: Single DB vs Hybrid DB Architecture](file:///d:/Portfoliov2/public/images/slide2-problem.png)
  ```
  *Key Point:* Why relational data (blog & taxonomy) and unstructured data (projects & CV binary) deserve specialized database engines.

- **Slide 3: Hybrid Database Solution**
  ```markdown
  ![Slide 3: MongoDB Atlas + TiDB Cloud Serverless](file:///d:/Portfoliov2/public/images/slide3-hybrid-db.png)
  ```
  *Key Point:* MongoDB for career timelines and binary PDF streaming; TiDB Cloud Serverless MySQL with self-healing schemas for articles.

- **Slide 4: Custom CMS with Live Markdown Preview**
  ```markdown
  ![Slide 4: Admin CMS Dashboard](file:///d:/Portfoliov2/public/images/slide4-cms.png)
  ```
  *Key Point:* HMAC SHA-256 security, drag-and-drop reordering, and instant frontmatter parsing on upload.

- **Slide 5: Automated GitHub Telemetry & Cron**
  ```markdown
  ![Slide 5: Automated GitHub Telemetry](file:///d:/Portfoliov2/public/images/slide5-github.png)
  ```
  *Key Point:* Automated background sync via Vercel cron jobs pulling contribution heatmaps, commit digests, and repository metrics.

- **Slide 6: Live Links & Key Takeaways**
  ```markdown
  ![Slide 6: Conclusion and Links](file:///d:/Portfoliov2/public/images/slide6-cta.png)
  ```
  *Key Point:* Live links to demo and open-source GitHub repository.

---

## 🏛️ Complete System Architecture

### High-Level Topology

```mermaid
flowchart TD
    Client["Client Browser (Desktop / Mobile)"]

    subgraph Presentation ["Presentation Layer (Next.js 15 App Router)"]
        PublicViews["Public Views\n(/, /experience, /projects, /skills,\n/certifications, /blog, /github)"]
        AdminCMS["Admin CMS (/admin)\n(Split-View Markdown, DND, Visibility Toggles)"]
        AIChat["AI Chatbot Widget\n(Gemini 3.6 Flash + Tavily Search)"]
    end

    subgraph Application ["Application & API Layer (Next.js API Routes)"]
        AuthMiddleware["Admin Auth Guard\n(HMAC SHA-256 Token Verification)"]
        PublicAPIs["Public API Endpoints\n(/api/blogs, /api/github, /api/preview)"]
        AdminAPIs["Protected Admin APIs\n(/api/admin/blogs, /api/admin/github, etc.)"]
        CronAPIs["Automated Cron\n(/api/cron/github-sync)"]
        CVStream["Binary CV Streamer\n(/api/cv/download)"]
    end

    subgraph HybridDB ["Hybrid Database Tier"]
        subgraph MongoAtlas ["MongoDB Atlas (Mongoose)"]
            DocProjects["Projects"]
            DocExperience["Experiences & Leadership"]
            DocSkills["Skills Catalog"]
            DocEducation["Education & Certifications"]
            DocCV["CV Binary & Download Stats"]
            DocGithub["GitHub Config & Telemetry"]
            DocContact["Contact Inquiries"]
        end

        subgraph TiDBServerless ["TiDB Cloud Serverless MySQL (mysql2)"]
            RelBlog["blogpost (Articles & Metadata)"]
            RelCat["blog_category (Taxonomy)"]
            RelMedia["image_asset (Cover Images)"]
            RelSchema["Auto-Healing Schema (ensureTiDBSchema)"]
        end
    end

    subgraph External ["External Services & Automation"]
        GitHubAPI["GitHub GraphQL & REST API"]
        VercelCron["Vercel Cron Trigger"]
        GeminiAPI["Google Gemini AI API"]
        TavilyAPI["Tavily Web Search"]
    end

    Client --> Presentation
    Presentation --> Application
    AuthMiddleware --> AdminAPIs

    PublicAPIs --> MongoAtlas
    PublicAPIs --> TiDBServerless
    AdminAPIs --> MongoAtlas
    AdminAPIs --> TiDBServerless
    CVStream --> DocCV

    VercelCron --> CronAPIs
    CronAPIs --> GitHubAPI
    CronAPIs --> DocGithub
    AdminAPIs --> GitHubAPI

    AIChat --> GeminiAPI
    AIChat --> TavilyAPI
    AIChat --> MongoAtlas
```

### Hybrid Database Partitioning

| Capability | Engine | Library | Responsibility |
| :--- | :--- | :--- | :--- |
| **Document Store** | **MongoDB Atlas** | `mongoose` | Career history, showcase projects, skill catalog, certification credentials, education, contact submissions, and in-database binary PDF storage. |
| **Relational Store** | **TiDB Cloud** | `mysql2/promise` | Blog articles (`blogpost`), categories (`blog_category`), user profiles, and image assets with TLS/SSL encryption and connection pooling. |
| **Schema Resilience** | Auto-Provisioning | `lib/tidb.js` | Built-in `ensureTiDBSchema()` validates and automatically adds missing columns and tables on boot. |

### Publishing & Blog Pipeline Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Admin User
    participant CMS as CMS Editor (/admin)
    participant TiDB as TiDB Cloud (MySQL)
    actor Reader as Public Visitor
    participant Blog as Blog Reader (/blog/[id])
    participant Parser as Markdown Engine (lib/markdown.js)

    Admin->>CMS: Upload .md / Draft Article with YAML Frontmatter
    CMS->>CMS: Extract Frontmatter (Title, Excerpt, Tags, Category)
    CMS->>CMS: Live Side-by-Side Preview (Split View)
    Admin->>CMS: Save & Publish
    CMS->>TiDB: Insert/Update blogpost (with category foreign keys)
    Reader->>Blog: Request /blog/:slug_or_id
    Blog->>TiDB: Fetch active & visible post
    Blog->>Parser: Parse GFM + Normalize Headings + Sanitize HTML
    Parser-->>Blog: Safe Rendered HTML + Reading Time
    Blog-->>Reader: Render Technical Article with Bidirectional Links
```

### Administrative CMS Operations

```mermaid
graph LR
    subgraph CMS_Modules ["Administrative CMS Modules (app/admin/page.jsx)"]
        A[Authentication Guard\nHMAC SHA-256 Session]
        B[Markdown Live Editor\nSplit View & Upload]
        C[Drag-and-Drop Reordering\n3-Tier Accent Cycling]
        D[Section Visibility Controls\nHide / Show Toggles]
        E[Icon Pickers & Live Preview\nSkills & Leadership]
        F[Direct Image Upload\nBase64 to TiDB / MongoDB]
        G[Cache Controls & Reseeding\nStrict No-Cache Headers]
    end
```

### GitHub Telemetry & Vercel Cron Automation

```mermaid
flowchart LR
    Cron["Vercel Cron Trigger\n(/api/cron/github-sync)"]
    AdminTrigger["Manual Sync\n(Admin CMS)"]
    
    subgraph Engine ["Sync Processor (lib/githubSync.js)"]
        GraphQL["GitHub GraphQL API\n(Contribution Calendar & History)"]
        REST["GitHub REST API\n(Repositories, Stars, Forks, Languages)"]
    end
    
    Mongo["MongoDB Atlas\n(GithubConfig Model)"]
    TelemetryView["/github Public Dashboard\n(GithubTelemetry Component)"]

    Cron --> Engine
    AdminTrigger --> Engine
    Engine --> GraphQL
    Engine --> REST
    Engine --> Mongo
    Mongo --> TelemetryView
```

### RAG AI Assistant with Streaming Gemini

```mermaid
sequenceDiagram
    autonumber
    actor Visitor as Visitor
    participant Widget as Chatbot Widget (components/Chatbot.tsx)
    participant Route as Chat API (app/api/chat/route.ts)
    participant Context as Context Aggregator (lib/chatbot.ts)
    participant Mongo as MongoDB Atlas
    participant Gemini as Google Gemini AI (gemini-3.6-flash)
    participant Tavily as Tavily Web Search

    Visitor->>Widget: Ask question ("What cloud architectures has Dashintha designed?")
    Widget->>Route: Stream request
    Route->>Context: Aggregate portfolio context
    Context->>Mongo: Retrieve projects, skills, certifications, experience
    Mongo-->>Context: Current resume and portfolio data
    alt Technical question outside portfolio context
        Route->>Tavily: Fetch live technical documentation / trends
        Tavily-->>Route: Search results
    end
    Route->>Gemini: Stream prompt with context + chat history
    Gemini-->>Route: Token stream
    Route-->>Widget: Server-Sent Events (SSE) streaming response
    Widget-->>Visitor: Live typing animation & formatted markdown
```

---

## 📝 Granular File & Route Changelog

The transition from PR #3 involved **73 files changed**, with **10,829 insertions** and **1,404 deletions**.

| File / Route | Change Type | Summary of Technical Implementations |
| :--- | :--- | :--- |
| `app/admin/page.jsx` | Refactor & Major Feat | Expanded to 5,400+ lines; added Markdown live preview, drag-and-drop sorting, visibility toggles, icon pickers, image uploads, and multi-tab management. |
| `lib/tidb.js` | **New** | TiDB Cloud Serverless MySQL driver pool with TLS support, query abstractions, and self-healing schema migration (`ensureTiDBSchema`). |
| `lib/markdown.js` | **New** | Markdown engine with CommonMark/GFM compliance, heading normalization, YAML frontmatter stripping, and `sanitize-html` XSS protection. |
| `lib/github.js` | **New** | GitHub GraphQL & REST API client for contribution calendars, repository metrics, language breakdowns, and commit activity. |
| `lib/githubSync.js` | **New** | Telemetry synchronization pipeline updating cached metrics in MongoDB. |
| `lib/dbData.js` | Refactor | Centralized data access layer with caching, fallback datasets, and error tolerance. |
| `lib/projectImage.js` | **New** | Project image resolver supporting external links, MongoDB storage, and local fallbacks. |
| `models/BlogPost.js` | **New** | Fallback document model for blog posts and categories. |
| `models/GithubConfig.js` | **New** | Telemetry cache schema storing contribution calendars, repository lists, and sync timestamps. |
| `models/Leadership.js` | **New** | Schema for leadership roles, volunteer initiatives, and organization achievements. |
| `models/Skill.js` | **New** | Schema for technical skills categorized by domain with live icon mappings. |
| `models/Media.js` | **New** | Binary asset storage schema in MongoDB. |
| `app/blog/page.jsx` | **New** | Public blog index with live search, category pills, and reading times. |
| `app/blog/[id]/page.jsx` | **New** | Article reader page with GFM rendering, reading progress, and bidirectional project/experience links. |
| `components/BlogView.jsx` | **New** | Client-side reactive blog view component handling search queries and category filtering. |
| `app/github/page.jsx` | **New** | Public developer telemetry page. |
| `components/GithubTelemetry.jsx`| **New** | Interactive contribution graph, language distribution bars, and repository cards. |
| `app/api/cron/github-sync/route.js`| **New** | Vercel cron handler for automated background GitHub synchronization. |
| `app/api/blogs/` | **New** | Public and administrative endpoints for blog posts, categories, and cover images. |
| `app/api/leadership/` | **New** | Endpoints for leadership data retrieval and CMS administration. |
| `app/api/skills/` | **New** | Endpoints for technical competencies and icon associations. |
| `app/api/preview/route.js` | **New** | OpenGraph preview generator scraping link metadata for project previews. |
| `vercel.json` | **New** | Configured automated cron schedules targeting `/api/cron/github-sync`. |
| `tailwind.config.js` | Enhancement | Added custom `.blog-content` prose styling, typography scaling, and theme colors. |

---

## 🔒 Security & Enterprise Hardening

1. **Defense-in-Depth Authentication:** Admin CMS endpoints are protected by HMAC SHA-256 session signatures validated against secure environment secrets.
2. **XSS & Content Sanitization:** User-uploaded and CMS-generated markdown is parsed via `marked` and sanitized with strict allow-lists using `sanitize-html` to prevent script execution and iframe injections.
3. **Database Fault Tolerance:** 
   - All TiDB Cloud queries incorporate automated fallback guards.
   - MongoDB operations leverage connection reuse and static JSON seed fallback mechanisms (`lib/seedData.json`) to guarantee zero-downtime page loads even during network degradation.
4. **Self-Healing Relational Schema:** Tables and schema columns in TiDB are automatically audited and migrated on system startup without requiring manual database migrations.
