::: learn
- How my **Free plan** and credits work
- How to make a **10 USD budget alert** that really fires
- Which resources quietly eat credits
- A two-minute clean-up routine
:::

*Course: section 5, the "AWS Budget Setup" lecture, updated for the current Free plan.*

## 1. Free plan or Paid plan

New accounts get **100 USD in credits** and can earn up to 100 USD more by completing activities in the console.

| | Free plan | Paid plan |
|---|---|---|
| Can you be charged? | **No**, unless you upgrade | Yes, after credits run out |
| Ends | After 6 months, or when credits run out | Doesn't end |
| What happens then | **The account closes** | You pay normal prices |

So on the Free plan the risk isn't a bill. It's **losing the account** because a forgotten server used up the credits.

::: warn Older videos say "12 months free"
Accounts created from **15 July 2025** use the credit system above. The 12-month free tier shown in older videos is for accounts opened before that date.
:::

## 2. How long will the credits last?

Type an hourly price and see. The default price is only an example; look up real ones in the **AWS Pricing Calculator**.

[[demo:burn]]

## 3. Make a 10 USD alert

A budget **tells** you. It does **not** stop your services.

1. Search for **Budgets** in the console and choose **Create budget**.
2. Choose **Customize (advanced)**, then **Cost budget**.
3. Period **Monthly**, amount **10** USD.
4. Set the metric to **Unblended costs** and add a filter: **Charge type**, exclude **Credit**.
5. Add alerts at 50% and 100% of actual cost, with your email.

::: key Why step 4 matters
Budgets count your cost **after** credits by default. Credits bring that to 0 USD, so a normal budget stays silent while your credits disappear. Excluding credits makes it watch what you really use.
:::

Budget data refreshes only a few times a day, so an alert can arrive hours late. Look at **Credits remaining** on the console home page too.

## 4. Things that keep costing

| Resource | Why it surprises people |
|---|---|
| **EC2 instance** | Costs while it runs, even if nobody uses it |
| **EBS volume** | The disk still costs after you *stop* the server |
| **RDS database** | Runs all day, and a stopped one starts again after seven days |
| **NAT gateway** | Charged by the hour plus data |
| **Load balancer** | Charged by the hour, even with no visitors |
| **Public IPv4 address** | Charged by the hour |

**Stop** pauses a server but keeps its disk. **Terminate** deletes the server for good.

## 5. Clean-up after every hands-on

1. **Terminate** EC2 instances and delete leftover volumes.
2. Delete load balancers, NAT gateways and databases.
3. Release any Elastic IP addresses.
4. Check **every Region** you used.
5. Look at the credits again the next day.

## 6. Cost tools for the exam

| Tool | One-line job |
|---|---|
| **AWS Pricing Calculator** | Estimate a cost **before** you build |
| **AWS Budgets** | **Alert** me when cost or usage passes a limit |
| **AWS Cost Explorer** | Show charts of **past** cost and a forecast |

::: quiz
? What does an AWS budget do when you pass the limit?
- It switches off your servers
+ It sends you an alert
- It closes your account
> A budget is an alarm. You can add budget actions, but the standard alert doesn't stop anything.
? You want to estimate the cost of a design before building it. Which tool?
+ AWS Pricing Calculator
- AWS Cost Explorer
- AWS Budgets
> Cost Explorer looks at money already spent. The calculator is for plans.
? You stopped an EC2 server but still see a small cost. What is the likely reason?
- AWS made a mistake
+ Its EBS disk still exists
- Stopped servers cost the same as running ones
> Stopping ends the compute charge. The disk is still stored, so it still costs.
:::

::: remember
- Free plan: **no bill unless you upgrade**, but the account closes when credits run out.
- A budget **alerts**, it doesn't stop anything.
- On credits, **exclude credits** in the budget or it stays silent.
- Clean up after every hands-on, in **every Region**.
:::
