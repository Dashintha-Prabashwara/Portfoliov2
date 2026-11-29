# System Architecture & Detailed Changelog

**Project:** Portfolio v2 (Enterprise Cloud & DevOps Showcase Platform)  
**Author:** Dashintha Jayawardana  
**Scope:** Evolution from PR #3 (`Initialize portfolio app and add MongoDB models and admin dashboard - #3`) to Current Production Release  

---

## 1. Executive Summary

Since pull request `#3` (`ab2778f`), the portfolio was transformed from a baseline portfolio web application with standard MongoDB models and an early prototype admin dashboard into an **enterprise-grade, hybrid-database content management and developer telemetry platform**.

Key metrics of the transition:
- **Files Modified / Added:** 73 files
- **Net Code Volume:** +10,829 lines added, -1,404 lines refactored/removed
- **Architectural Shift:** Single-database document model → **Hybrid Dual-Engine Architecture** (MongoDB Atlas + TiDB Cloud Serverless MySQL)
- **New Subsystems:** Relational Blog & Publishing Engine, Live GitHub Telemetry & Cron Automation, Split-View CMS with Drag-and-Drop Reordering, Granular Visibility Controls, Dynamic Binary CV Streaming, and Google Gemini RAG AI Assistant.

---

## 2. High-Level Architecture Diagram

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

---

## 3. Core Architectural Subsystems

### 3.1. Hybrid Multi-Database Architecture

To balance flexibility and relational integrity, data was partitioned into two distinct persistence layers:

1. **MongoDB Atlas ([lib/mongodb.js](file:///d:/Portfoliov2/lib/mongodb.js)):**
   - **Engine:** Document Store accessed via Mongoose with global connection pooling and connection reuse.
   - **Ownership Domain:**
     - Career & Experience Timeline (`models/Experience.js`, `models/Leadership.js`)
     - Cloud & DevOps Showcase Projects (`models/Project.js`)
     - Skills Matrix (`models/Skill.js`)
     - Verified Credentials & Degrees (`models/Certification.js`, `models/Education.js`)
     - In-DB Binary PDF Storage & Download Telemetry (`models/Cv.js`)
     - GitHub Telemetry Cache (`models/GithubConfig.js`)
     - User Contact Submissions (`models/Contact.js`)

2. **TiDB Cloud Serverless MySQL ([lib/tidb.js](file:///d:/Portfoliov2/lib/tidb.js)):**
   - **Engine:** Distributed Serverless MySQL via `mysql2/promise` with SSL/TLS encryption.
   - **Ownership Domain:**
     - Technical Articles (`blogpost` table)
     - Hierarchical Categorization & Taxonomies (`blog_category` table)
     - Binary/Base64 Image Assets (`image_asset` table)
     - User Profiles (`user_profile` table)
   - **Self-Healing Schema Migration:**
     - Embedded `ensureTiDBSchema()` function automatically validates and provisions tables and missing columns on boot (e.g., auto-migrating `is_featured`, `order_index`, `visibility`, `icon`, `color`).

---

### 3.2. Technical Blog & Publishing Engine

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

- **Markdown Normalization & Parsing ([lib/markdown.js](file:///d:/Portfoliov2/lib/markdown.js)):**
  - Powered by `marked` with GitHub-Flavored Markdown (GFM), syntax highlighting, tables, code blocks, task lists, and soft line breaks.
  - Fixes non-standard markdown: automatically inserts spacing in headers (`##Title` → `## Title`), normalizes bold markers (`** bold **` → `**bold**`), and ensures CommonMark compliant fences.
  - Automated YAML frontmatter stripper that populates CMS metadata fields upon file drag-and-drop.
- **Security:** Strict HTML sanitization via `sanitize-html` neutralizing arbitrary script injections, iframe vulnerabilities, and malicious URI schemes (`javascript:`).
- **Taxonomy & Visibility:** Dynamic category management with real-time article counters. Categories set to *Hidden* in the CMS are suppressed from public directories and protected with HTTP 404 guards.
- **Contextual Linking:** Bidirectional association linking articles to specific projects and career milestones.

---

### 3.3. Next-Generation Administrative CMS (`/admin`)

The Administrative CMS ([app/admin/page.jsx](file:///d:/Portfoliov2/app/admin/page.jsx)) was rebuilt into a 5,400+ line full-scale operations portal:

```mermaid
graph LR
    subgraph CMS_Modules ["Administrative CMS Modules"]
        A[Authentication Guard\nHMAC SHA-256 Session]
        B[Markdown Live Editor\nSplit View & Upload]
        C[Drag-and-Drop Reordering\n3-Tier Accent Cycling]
        D[Section Visibility Controls\nHide / Show Toggles]
        E[Icon Pickers & Live Preview\nSkills & Leadership]
        F[Direct Image Upload\nBase64 to TiDB / MongoDB]
        G[Cache Controls & Reseeding\nStrict No-Cache Headers]
    end
```

- **Security & Session Management ([lib/adminAuth.js](file:///d:/Portfoliov2/lib/adminAuth.js)):**
  - HMAC SHA-256 encrypted session tokens stored in HTTP-only cookies with Bearer header fallback.
- **Interactive UI Capabilities:**
  - **Drag-and-Drop Reordering:** Drag-and-drop item sorting with dynamic 3-tier accent color reassignment (Primary, Secondary, Tertiary).
  - **Granular Visibility Management:** Toggle visibility across projects, experiences, certifications, education, skills, leadership, and blog categories without destructive record deletion.
  - **Interactive Icon Pickers:** Visual icon selection dropdowns with real-time SVG previews for Skills, Certifications, and Leadership entries.
  - **Split-View Markdown Editor:** Dual-pane Write / Preview interface mirroring public reader typography.
  - **Data Resilience & Cache Invalidation:** Strict no-cache headers, automated seed fallback, and one-click manual refresh controls.

---

### 3.4. Real-Time GitHub Telemetry & Automation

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

- **Telemetry Aggregation ([lib/github.js](file:///d:/Portfoliov2/lib/github.js)):**
  - Fetches GitHub contribution calendars, commit counts, star counts, fork metrics, language percentages, and recent commit digests.
- **Hands-Free Automation:**
  - Configured in [vercel.json](file:///d:/Portfoliov2/vercel.json) using Vercel Cron jobs invoking `/api/cron/github-sync` at scheduled intervals.
- **Interactive Visualizer ([components/GithubTelemetry.jsx](file:///d:/Portfoliov2/components/GithubTelemetry.jsx)):**
  - Displays interactive contribution heatmaps, language breakdown charts, and repository telemetry cards.

---

### 3.5. Intelligent AI Chatbot & Dynamic Context

- **Engine ([app/api/chat/route.ts](file:///d:/Portfoliov2/app/api/chat/route.ts)):**
  - Streaming conversational interface powered by `gemini-3.6-flash`.
- **RAG & Context Injection ([lib/chatbot.ts](file:///d:/Portfoliov2/lib/chatbot.ts)):**
  - Compiles live data from the database (projects, certifications, experiences, skills) and injects it into the system prompt.
- **Live Search Tooling:**
  - Integrated Tavily search allowing the AI assistant to browse the web for real-time DevOps tools, trends, and documentation when user queries exceed portfolio boundaries.

---

### 3.6. Dynamic Binary CV Streaming & Telemetry

- **Binary PDF Pipeline ([app/api/cv/download/route.js](file:///d:/Portfoliov2/app/api/cv/download/route.js)):**
  - CV documents are stored as binary buffers in MongoDB (`models/Cv.js`).
  - Streamed directly via `/api/cv/download` with proper MIME types (`application/pdf`) and content-disposition flags supporting both browser-embedded viewing and downloads.
- **Download Telemetry:**
  - Atomic counter incrementation on each download event, exposed directly within the CMS dashboard.

---

## 4. Granular File & Route Changelog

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

## 5. Security & Reliability Highlights

1. **Defense-in-Depth Authentication:** Admin actions are gated behind HMAC SHA-256 encrypted signatures with strict session validation.
2. **XSS Mitigation:** All user-supplied and CMS-authored markdown content undergoes strict HTML sanitization, disallowing script execution, iframe hijacking, and invalid URL schemes.
3. **Database Fault Tolerance:** 
   - TiDB Cloud queries are wrapped in fallback guards.
   - MongoDB operations utilize connection pooling and static JSON seed fallback mechanisms (`lib/seedData.json`) to guarantee zero-downtime page loads even during network degradation.
4. **Self-Healing Relational Schema:** Tables and schema columns in TiDB are automatically audited and migrated on system startup without requiring manual database migrations.
