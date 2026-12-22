::: learn
- What the **CLF-C02** exam asks, and how it is scored
- How this map follows the Udemy course
- Which topics carry the most marks
- A simple way to study each station
:::

These are my notes for Stéphane Maarek's **Ultimate AWS Certified Cloud Practitioner** course. No cloud experience is needed. Every idea is explained in plain words first, then in the words the exam uses.

## What this certificate is

**AWS Certified Cloud Practitioner** is the entry-level AWS certificate. It checks that you know what the main services are **for**, how security and billing work, and why companies use the cloud. You don't write code or build anything in the exam.

::: analogy Think of it like learning a hardware shop
You don't have to build the house yet. You need to know which tool does which job, what it costs, and who is responsible if something breaks.
:::

## The exam in one table

| Thing | Detail |
|---|---|
| Code | **CLF-C02** |
| Questions | 65: **50 count**, 15 are unscored trials (you can't tell which) |
| Time | 90 minutes |
| Pass mark | **700** on a scale of 100 to 1,000 |
| Question types | One right answer out of four, or two or more right answers out of five or more |
| Wrong answers | **No penalty**, so never leave a blank |
| Price | 100 USD |

You don't need to pass each topic separately. Only the total score matters.

## Where the marks are

[[demo:domains]]

**Technology** and **Security** together are 64% of the scored marks. Billing is only 12%, but its questions are mostly plain facts, so they are easy marks.

## How the map follows the course

| Line on the map | Course sections |
|---|---|
| Cloud basics, IAM and cost safety | What is Cloud Computing, IAM, the budget lecture |
| Compute, storage and databases | EC2, EC2 storage, ELB & ASG, S3, databases, other compute |
| Deploy, connect and monitor | Deployments, global apps, integrations, monitoring, VPC |
| Security, AI and billing | Security, machine learning, billing and support, identity |
| Architecture and exam | Well-Architected, look-alike services, practice |

## How to study one station

1. Watch the course section at normal speed.
2. Read the station and try the live demo.
3. Do the hands-on in your own AWS account, then **delete what you made**.
4. Answer the quiz without looking. Read the explanation even when you're right.

::: tip Learn services as one-line jobs
Most questions describe a need and ask for a service. Learn each one as a sentence: "S3 stores files", "RDS runs SQL databases", "Lambda runs code without servers".
:::

::: missing Why this helps an AI engineer
AI apps run on the same parts: **IAM roles** let your code call a model without a stored key, **S3** holds documents for RAG, **Lambda** or **ECS** runs your FastAPI backend, and **Amazon Bedrock** gives you the models. This course is the vocabulary for all of it.
:::

::: quiz
? How many of the 65 questions count towards your score?
- All 65
+ 50
- 60
> 15 are unscored trial questions. You can't tell which ones, so treat every question as real.
? You have no idea about a question and time is nearly over. What should you do?
- Leave it blank to avoid losing marks
+ Guess, because there is no penalty
- Pick two answers to be safe
> A blank counts as wrong, and a wrong guess costs nothing extra.
? Which domain has the biggest share of the scored marks?
- Billing, Pricing, and Support
- Cloud Concepts
+ Cloud Technology and Services
> It is 34%. Security and Compliance is next with 30%.
:::

::: remember
- 65 questions, 90 minutes, **700 to pass**, no penalty for guessing.
- **Technology 34%, Security 30%, Concepts 24%, Billing 12%.**
- Learn each service as a one-line job.
:::
