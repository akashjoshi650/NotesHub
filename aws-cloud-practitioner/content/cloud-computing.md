::: learn
- What a server is, and why owning servers is painful
- The one-sentence definition of **cloud computing**
- **IaaS, PaaS and SaaS**, with a live demo
- Public, private and hybrid cloud
- The **six advantages** of the cloud, and the three things you pay for
:::

*Course: section 3, "What is Cloud Computing?"*

## 1. What a server is

When you open a website, your browser (the **client**) sends a request over a network to another computer (the **server**), which sends back an answer.

| Part of a server | Everyday meaning |
|---|---|
| **CPU** | The brain that does the work |
| **RAM** | Short-term memory, very fast, empty when switched off |
| **Storage** | Long-term memory for files |
| **Database** | Storage organised so you can search it easily |
| **Network** | Cables, routers and switches that connect it all |

## 2. The old way hurts

Before the cloud, a company bought servers and kept them in its own **data centre**. That means:

- paying rent, power, cooling and repair costs
- waiting weeks for new hardware
- guessing how much you'll need, then having too much or too little
- hiring people to watch it day and night
- worrying about fire, floods and power cuts

## 3. So what is the cloud?

> **Cloud computing** is getting computing power, storage, databases and other IT services **on demand**, over the internet, and **paying only for what you use**.

AWS owns the buildings and machines. You ask for what you need and usually get it in minutes.

::: analogy Think of it like electricity
You don't build a power station to switch on a fan. You plug in, use what you need, and pay the meter. The cloud does the same for computers.
:::

### Five features that make it "cloud"

| Feature | Meaning |
|---|---|
| **On-demand self-service** | You create things yourself, without calling anyone |
| **Broad network access** | You reach it over the network from many devices |
| **Multi-tenancy and resource pooling** | Many customers share the same hardware, safely separated |
| **Rapid elasticity and scalability** | It grows and shrinks quickly with demand |
| **Measured service** | Usage is metered, so you pay for exactly what you used |

## 4. IaaS, PaaS and SaaS

These three words say **how much of the work the provider does for you**. Press each button and watch your part shrink.

[[demo:layers]]

| Type | You get | Examples |
|---|---|---|
| **IaaS** (Infrastructure as a Service) | Raw building blocks | Amazon EC2 |
| **PaaS** (Platform as a Service) | A place to run your code | AWS Elastic Beanstalk, Heroku |
| **SaaS** (Software as a Service) | A finished product | Gmail, Zoom, Dropbox |

::: analogy Think of it like pizza
**On-premises** is making it all at home. **IaaS** is renting a kitchen. **PaaS** is having the kitchen and staff ready, and you bring the recipe. **SaaS** is eating in a restaurant.
:::

## 5. Public, private and hybrid

| Model | Meaning | Good for |
|---|---|---|
| **Public cloud** | Resources owned by a provider such as AWS, Azure or Google Cloud | Most new apps |
| **Private cloud** | Cloud used by **one** organisation, not open to others | Full control, special rules |
| **Hybrid cloud** | Some systems on-premises, some in the cloud, connected | Moving slowly, or keeping sensitive data in-house |

## 6. The six advantages (learn these)

1. **Trade fixed cost for variable cost.** Pay when you use, instead of buying hardware first (CAPEX becomes OPEX).
2. **Benefit from massive economies of scale.** AWS buys for millions of customers, so prices are lower.
3. **Stop guessing capacity.** Scale on real usage.
4. **Increase speed and agility.** New resources in minutes, not weeks.
5. **Stop spending money running data centres.** Spend it on your product.
6. **Go global in minutes.** Deploy near your users with a few clicks.

::: tip CAPEX and OPEX
**CAPEX** is money spent up front on things you own, like a server. **OPEX** is money spent as you go, like a monthly bill. The cloud moves you from CAPEX to OPEX.
:::

## 7. What you pay for

| You pay for | How |
|---|---|
| **Compute** | The time your server or code runs |
| **Storage** | How much data you keep |
| **Data transfer out** | Data leaving AWS to the internet |

Data coming **in** from the internet is generally **free**. That one line is a favourite exam question.

::: missing Words that sound the same
**Scalability** means it *can* handle more work. **Elasticity** means it grows **and shrinks automatically** to match demand. **Agility** isn't about size at all: it means you can try ideas quickly because resources are minutes away.
:::

::: quiz
? A company wants to upload its code and not manage the operating system. Which model fits?
- IaaS
+ PaaS
- SaaS
> With PaaS you look after your code and data. The provider handles the operating system and below.
? Which AWS usage is generally free?
- Data going out to the internet
+ Data coming in from the internet
- A server that is running but idle
> You pay for data transfer **out**. An idle server that is still running also costs money.
? A company keeps patient records in its own building but runs its website on AWS, and the two are connected. What is this?
- Private cloud
- Public cloud
+ Hybrid cloud
> Hybrid means on-premises and cloud working together.
? "We no longer buy servers in advance for the festival sale." Which advantage is this?
+ Stop guessing capacity
- Go global in minutes
- Economies of scale
> They scale when the traffic comes, instead of guessing months before.
:::

::: remember
- Cloud = IT **on demand**, over the internet, **pay for what you use**.
- **IaaS** building blocks, **PaaS** just your code, **SaaS** finished product.
- Pay for **compute, storage, data out**. Data in is generally free.
- Know the **six advantages** by name.
:::
