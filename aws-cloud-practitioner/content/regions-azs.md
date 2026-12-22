::: learn
- What a **Region**, an **Availability Zone** and an **edge location** are
- The **four questions** for choosing a Region
- Why apps run in two zones, with a live demo
- Which services are global and which belong to a Region
:::

*Course: section 3, "AWS Cloud Overview" and "Tour of the Console".*

## 1. The big picture

[[steps:Region|A place in the world, like Mumbai >> Availability Zone|One or more data centres inside it >> Data centre|A building full of servers]]

AWS currently lists **39 Regions** and **124 Availability Zones** (checked 22 December 2026). The numbers keep growing, so learn the idea, not the count.

## 2. Regions

A **Region** is a physical area where AWS groups its data centres. Each has a name and a code:

| Region | Code |
|---|---|
| Mumbai (the one I use) | `ap-south-1` |
| Hyderabad | `ap-south-2` |
| N. Virginia | `us-east-1` |
| Ireland | `eu-west-1` |

Most services are **tied to one Region**. If you make a server in Mumbai and switch the console to Ireland, the list looks empty. The server is still there, in Mumbai.

::: warn "My server has disappeared!"
Check the Region name at the top right of the console first. It's the most common beginner scare, and also how people forget a server that is quietly using their credits.
:::

### How to choose a Region

| Question | Why it matters |
|---|---|
| **Compliance** | Some laws say data must stay in a country. Your data doesn't leave a Region unless you move it. |
| **Proximity** | Closer to users means less delay (**latency**) |
| **Available services** | New services don't reach every Region at once |
| **Pricing** | The same service can cost different amounts |

If a question mentions a **law or data rule**, compliance wins over everything else.

## 3. Availability Zones

An **Availability Zone (AZ)** is one or more separate data centres with their own power, cooling and network. Each Region has **at least three**. Their names add a letter to the Region: `ap-south-1a`, `ap-south-1b`, `ap-south-1c`.

They are far enough apart that one disaster shouldn't hit two of them, and joined by very fast private links.

::: analogy Think of it like bank branches
If one branch loses power, you walk to the next one, and your money is still there. The AZs are the branches. The Region is the city.
:::

Break a zone and see what happens to the app:

[[demo:azfail]]

Running in two or more AZs is called **high availability**. It's one of the most repeated ideas in the exam.

## 4. Edge locations

An **edge location** is a small AWS site close to users. It keeps copies of content (a **cache**) so pages load fast. **Amazon CloudFront**, the content delivery service, uses them. There are hundreds, far more than Regions.

| Need | Use |
|---|---|
| Survive one data centre failing | **Multiple AZs** |
| Survive a whole Region failing, or serve far-away users with the full app | **Multiple Regions** |
| Deliver images and videos quickly worldwide | **Edge locations** (CloudFront) |

## 5. Global or regional?

| Global services | Regional services |
|---|---|
| **IAM** (users and permissions) | **EC2** (servers) |
| **Route 53** (DNS) | **Lambda** (code without servers) |
| **CloudFront** (content delivery) | **RDS** (databases) |
| **AWS WAF** when used with CloudFront | **Elastic Beanstalk** (app platform) |

For global services the console's Region selector shows **Global**.

::: missing Two more location words from the exam guide
**Local Zones** put some AWS services in more cities, for apps that need very low delay. **Wavelength Zones** put AWS inside mobile operators' 5G networks. Just match the word to its job.
:::

::: quiz
? The law says customer data must stay in one country. What decides your Region?
- Price
+ Compliance
- Number of edge locations
> Legal rules come first. Speed and price are compared only among the Regions that are allowed.
? What is an Availability Zone?
- A country where AWS sells services
+ One or more separate data centres inside a Region
- A cache close to users
> A cache close to users is an edge location.
? An app must keep working if one data centre fails. What's the simplest design?
- Use a bigger server
+ Run it in at least two AZs
- Add an edge location
> Zones fail separately, so the copy in the other AZ keeps serving.
? Which of these is a global service?
- Amazon EC2
- Amazon RDS
+ AWS IAM
> Users and permissions are the same in every Region.
:::

::: remember
- **Region** = area. **AZ** = separate data centre(s) inside it. **Edge** = cache near users.
- Choose a Region by **compliance, proximity, services, price**.
- High availability = **two or more AZs**.
- Can't find a resource? Check the **Region selector**.
:::
