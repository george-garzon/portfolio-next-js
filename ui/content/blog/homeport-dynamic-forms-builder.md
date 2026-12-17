---
title: "Homeport Travel: Building a Dynamic Forms Builder"
date: "2026-08-19"
excerpt: "How I added a dynamic form builder for Homeport Travel so admins can create published customer intake forms without hardcoded pages."
---

# Homeport Travel: Building a Dynamic Forms Builder

One of the biggest Homeport Travel features I added was a dynamic forms builder. The goal was to let admins create customer-facing forms without needing a developer to hardcode each page.

The builder supports form names, custom URL slugs, descriptions, publish status, theme settings, and multiple steps. Inside each step, admins can add questions and choose the field type that fits the workflow.

The supported field types include:

- Text
- Textarea
- Email
- Phone
- Number
- Date
- Select
- Multiselect
- Radio
- Checkbox
- Rooms

I also added helper actions for common form structures, like adding a basic information step. That makes the builder faster for travel workflows where the same customer details show up across different forms.

The important concept here was flexibility. Instead of treating every form as a new page, the system treats forms as structured data. The frontend renders the form from that definition, and the backend stores the form as a versionable record.

That gives Homeport a foundation for future intake workflows, quote requests, lead forms, and cruise-specific customer questionnaires without creating a new code path every time.

## From a form definition to a working workflow

The setup brings together a Next.js frontend, forms and fields stored in the database, saved responses, and an admin panel for managing forms and reviewing submissions. Once the system is in place, forms can be updated without deploying new code.

When I shared the project on LinkedIn, the first form was live. That was an important milestone: the reusable foundation was serving an immediate business need, with room for vacation inquiries, lead forms, surveys, and registrations as new workflows come up.

I shared the live project on [LinkedIn](https://www.linkedin.com/posts/georgegarzon_nextjs-webdevelopment-fullstackdevelopment-activity-7496023785230385152-24ma).
