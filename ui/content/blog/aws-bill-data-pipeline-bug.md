---
title: "My AWS Bill Found a Bug in My Data Pipeline"
date: "2026-09-02"
excerpt: "How an unexpected S3 charge led me to an invalid Excel file and a missing validation step in my data-processing pipeline."
---

# My AWS Bill Found a Bug in My Data Pipeline

An unexpected increase in my AWS bill turned into a useful engineering lesson. While reviewing the charges in AWS Billing and Cost Management, I traced the increase to data transfer from S3.

That gave me somewhere to look. I went through my processing logs and found that one of my data extractors had produced an invalid Excel file that was much larger than expected.

The extractor had a faulty line of code, but the cost exposed a second problem: the processing pipeline had no way to recognize that the file was abnormal. It fetched the file from S3 and attempted to process it into the database. According to the logs, it tried more than once.

## Fixing the boundary between storage and processing

Fixing the extractor was straightforward. I also needed to protect the next stage from accepting the same kind of bad input again.

I added checks to:

- Validate file sizes before downloading.
- Reject files that exceed reasonable thresholds.
- Log abnormal files instead of attempting to process them.
- Fail early to avoid unnecessary transfer and processing costs.

The pipeline needs to account for mistakes made by my own code. A file reaching storage does not guarantee that it is suitable for ingestion.

## What I took away

This made me think more carefully about validation across the entire path: extraction, storage, processing, and database ingestion. Each transition is a chance to catch something the previous stage missed.

The AWS bill happened to be the signal that sent me looking. The lasting improvement was adding a check closer to where the unnecessary work began.

Originally shared on [LinkedIn](https://www.linkedin.com/posts/georgegarzon_softwareengineering-dataengineering-aws-activity-7501030681838284801-n0a2).
