::: learn
- Who protects what: **AWS** or **you**
- The one phrase that answers most questions
- How the line moves for EC2, RDS, Lambda and S3
- What you're not allowed to do on AWS
:::

*Course: section 3, "Shared Responsibility Model & AWS Acceptable Policy".*

## 1. The phrase to memorise

> AWS is responsible for security **OF** the cloud. You are responsible for security **IN** the cloud.

| AWS: security **of** the cloud | You: security **in** the cloud |
|---|---|
| Buildings, guards, power | Your data |
| Physical servers and disks | Users, passwords, MFA, permissions |
| The network cables and routers | Firewall rules (security groups) |
| The software that splits one machine into many | Operating system updates **on EC2** |
| Destroying old disks safely | Choosing to encrypt, and your app's code |

::: analogy Think of it like a rented flat
The owner looks after the building, lift and main gate. You lock your own door and decide who gets a key. If you leave the door open, that isn't the owner's fault.
:::

## 2. Try it: who is responsible?

[[demo:sorter]]

## 3. The line moves

The more AWS manages, the less you do. Your **data** and **who can access it** always stay with you.

| Task | EC2 | RDS | Lambda | S3 |
|---|---|---|---|---|
| Physical security | AWS | AWS | AWS | AWS |
| Operating system patches | **You** | AWS | AWS | AWS |
| Database software patches | **You** | AWS | – | – |
| Your code or queries | **You** | **You** | **You** | – |
| Who can access it | **You** | **You** | **You** | **You** |
| Your data | **You** | **You** | **You** | **You** |

::: tip The exam's favourite trap
"Who patches the operating system?" depends on the service. **EC2: you. RDS and Lambda: AWS.** Read the service name before you answer.
:::

## 4. Shared controls

Some jobs belong to both sides, each for its own part:

| Control | AWS does | You do |
|---|---|---|
| **Patch management** | Fixes its own infrastructure | Patch your guest OS and apps |
| **Configuration management** | Configures its devices | Configure your OS, databases and apps |
| **Awareness and training** | Trains its staff | Train your staff |

## 5. The Acceptable Use Policy

You may not use AWS for illegal or harmful content, for breaking into other systems, for network abuse, or for spam.

::: missing A real example
Many well-known "S3 leaks" were not AWS being hacked. Someone had made a bucket **public** by mistake. Access settings are the customer's job, so under this model the customer was responsible. AWS now blocks public access on new buckets by default.
:::

::: quiz
? Who installs operating system updates on an EC2 server?
- AWS
+ The customer
- Nobody, it's automatic
> On EC2 the guest operating system is yours to maintain.
? Who installs operating system updates for an Amazon RDS database?
+ AWS
- The customer
- The database vendor
> RDS is a managed service. You still control the data and who can access it.
? Which is always the customer's job?
- Replacing broken disks
- Guarding the data centre
+ Deciding who can access their data
> Data and access stay with you for every service.
? Which is a **shared** control?
- Physical security
+ Patch management
- Encrypting your own files
> AWS patches the infrastructure. You patch your guest OS and apps.
:::

::: remember
- AWS: security **of** the cloud. You: security **in** the cloud.
- OS patches: **EC2 = you, RDS and Lambda = AWS**.
- **Data and access** are always yours.
:::
