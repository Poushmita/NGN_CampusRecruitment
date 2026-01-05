# 🎓 Placement Management System (PMS-CGC-U)

<div align="center">

![PMS Logo](https://img.shields.io/badge/PMS-CGC--U-blue?style=for-the-badge&logo=graduation-cap&logoColor=white)

### 🚀 **The Future of Campus Placement Management**

*A college-ready placement portal to automate and modernize campus recruitment — powered by the MERN stack.*

[![Tech Stack](https://img.shields.io/badge/stack-MongoDB%20%7C%20Express%20%7C%20React%20%7C%20Node-purple.svg?style=for-the-badge)](README.md)
[![Status](https://img.shields.io/badge/status-In%20Development-yellow.svg?style=for-the-badge)](README.md)

---

<img src="https://user-images.githubusercontent.com/74038190/212284100-561aa473-3905-4a80-b561-0d28506553ee.gif" width="900">

</div>

---

## 🌟 **Vision: A Plug-and-Play Placement Portal for Every College**

> **"Transforming spreadsheet chaos into streamlined success"**

Most colleges still rely on outdated spreadsheets and manual processes for placements. PMS-CGC-U changes everything.

<div align="center">

### 📊 **Impact Matrix**

| 🚀 **What We Offer** | ⚡ **Traditional Way** | 🎯 **Our Solution** | 📈 **Impact** |
|:---:|:---:|:---:|:---:|
| **Easy Deployment** | Manual setup for weeks | Setup in minutes | ⚡ 99% time saved |
| **Smart Filtering** | Excel filters & sorting | AI-powered matching | 🎯 Zero manual work |
| **Real-time Updates** | Email chains & calls | Live notifications | 📱 Instant communication |
| **Analytics Dashboard** | No insights | Data-driven decisions | 📊 Strategic advantage |

</div>

---

## ✨ **Key Features**

<details>
<summary><h3>👨‍💼 Admin Control Center</h3></summary>

| Feature | Description |
|:---|:---|
| 🎯 **Smart Job Posting** | Create detailed job listings with company branding |
| 🔍 **Intelligent Filtering** | Auto-filter students by branch, year, and eligibility |
| 📊 **Real-time Analytics** | Track applications, success rates, and trends |
| 📧 **Bulk Communications** | Send targeted emails via Nodemailer |
| 🏢 **Company Management** | Handle logos, details, and deadlines seamlessly |
| 📈 **Performance Metrics** | Comprehensive placement statistics and reports |

</details>

<details>
<summary><h3>👨‍🎓 Student Experience Portal</h3></summary>

| Feature | Description |
|:---|:---|
| 🎯 **Personalized Feed** | See only jobs you're eligible for |
| 📱 **One-Click Applications** | Apply instantly through the dashboard |
| 📈 **Application Tracking** | Monitor status of all your applications |
| 🔔 **Smart Notifications** | Get updates via email and dashboard |
| 📄 **Resume Builder** | AI-powered resume creation |
| 📚 **Preparation Hub** | Interview tips, coding practice, and resources |

</details>

<details>
<summary><h3>🏢 Company Integration Hub</h3></summary>

| Feature | Description |
|:---|:---|
| 🎨 **Brand Showcase** | Professional display of job listings |
| 🎯 **Targeted Reach** | Access pre-filtered, eligible candidates |
| 📋 **Applicant Management** | Organize and evaluate applications |
| 📞 **Communication Tools** | Direct messaging with candidates |
| 📊 **Recruitment Analytics** | Track hiring funnel and success rates |
| 🤖 **AI Screening** | Automated initial candidate screening |

</details>

---

## 🛠️ **Tech Stack & Architecture**

<div align="center">

<img src="https://skillicons.dev/icons?i=react,nodejs,express,mongodb,tailwind,javascript,git,vscode" />

</div>

```mermaid
graph TD
    A[React Frontend] --> B[Express API Gateway]
    B --> C[Authentication Service]
    B --> D[Job Management Service]
    B --> E[User Management Service]
    B --> F[Notification Service]
    
    C --> G[(MongoDB Atlas)]
    D --> G
    E --> G
    F --> H[Email Service]
    
    I[Admin Dashboard] --> A
    J[Student Portal] --> A
    K[Company Interface] --> A

