::: learn
- Why you should almost never use the **root user**
- Users, groups, policies and roles, in plain words
- How AWS decides **allow or deny**, with a live demo
- MFA, access keys and safer ways to use the CLI
- The two IAM security reports
:::

*Course: section 4, "IAM - Identity and Access Management".*

## 1. What IAM does

**IAM** (Identity and Access Management) decides **who** can do **what** in your AWS account. It's a **global** service, and it's **free**.

::: analogy Think of it like an office building
**Users** are people with ID cards. **Groups** are departments. **Policies** are the list of rooms a card opens. **Roles** are visitor badges: you wear one for a short time, then give it back.
:::

| Piece | What it is |
|---|---|
| **Root user** | The account owner, with full power over everything |
| **User** | One person or program with long-term credentials |
| **Group** | A set of users who get the same permissions |
| **Policy** | A JSON document listing what is allowed or denied |
| **Role** | Temporary permissions that a service, app or person can take on |

## 2. The root user

Root is the identity you sign up with. It can do anything, including closing the account. Lock it away:

1. Turn on **MFA**.
2. Never create access keys for it.
3. Use it only for the few jobs that need it, such as closing the account or changing some account settings.
4. Use a separate admin identity for daily work.

::: missing My account looks different from the videos
I signed up through the **new AWS experience**, which has a "project" and a social sign-in. The course shows the classic sign-up with a root email and password, so some screens won't match. The IAM ideas and the exam answers are the same.
:::

## 3. Users and groups

- A group contains **only users**. You can't put a group inside a group.
- A user can be in **several groups**, or in none.
- Give permissions to **groups**, not to people one by one.

Example: Asha joins the Developers group and gets its permissions. When she changes team, you move her, and nothing else needs editing.

## 4. Policies

A new user can do **nothing**. Policies add permissions. This one lets someone read files from one bucket:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadMyNotes",
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::my-notes-bucket/*"
    }
  ]
}
```

| Part | Meaning |
|---|---|
| `Version` | The policy language version. Keep `2012-10-17`; it isn't a date you update. |
| `Sid` | An optional label |
| `Effect` | `Allow` or `Deny` |
| `Action` | What can be done, as `service:operation` |
| `Resource` | Which thing it applies to, written as an **ARN** (its full AWS address) |
| `Principal` | **Who** it applies to. Used in policies attached to a resource, such as a bucket policy. |
| `Condition` | Optional extra rules, such as "only with MFA" |

### How AWS decides

1. Everything starts as **denied**.
2. An **Allow** opens it.
3. An explicit **Deny** always wins, whatever else is allowed.

[[demo:iamsim]]

::: key Least privilege
Give only the permissions needed for the job, and nothing more. If an exam answer says "least privilege", look at it carefully: it's often right.
:::

## 5. Passwords and MFA

A **password policy** can set a minimum length, require certain characters, make passwords expire and stop reuse.

**MFA** (multi-factor authentication) = something you **know** (password) + something you **have** (a device). A stolen password alone is then not enough.

| MFA type | Example |
|---|---|
| **Passkey or security key** | Fingerprint on your laptop, or a YubiKey |
| **Virtual authenticator app** | Google Authenticator, Authy |
| **Hardware token** | A small device that shows a code |

## 6. Three ways to use AWS

| Way | What it is | Signs in with |
|---|---|---|
| **Management Console** | The website | Password + MFA |
| **CLI** | Commands in your terminal | Access keys or a browser sign-in |
| **SDK** | AWS from your code, such as `boto3` in Python | Access keys or, better, a role |

**CloudShell** is a terminal inside the console with the CLI already installed and signed in.

An **access key** has two parts: an Access Key **ID** (like a username) and a **Secret** Access Key (like a password). The secret is shown only once.

::: warn Access keys leak
Never put keys in code, GitHub, screenshots or videos. Bots search public code for them, and a stolen key can run up a big bill. If one leaks, deactivate it at once.
:::

::: missing You may not need access keys at all
The course creates access keys for the CLI. The newer CLI can sign in through the browser instead and gives you **temporary** credentials:

```bash
aws login --profile my-aws
aws sts get-caller-identity --profile my-aws
```

The second command shows who you are signed in as. It's the best first check when something says "access denied".
:::

## 7. Roles

A **role** gives **temporary** permissions, with no password or stored key. AWS services use roles to act for you.

Example: a FastAPI app on EC2 needs to read S3. Don't copy keys onto the server. Attach a role to the server, and `boto3` finds the temporary credentials by itself.

| Situation | Use |
|---|---|
| A program on EC2 or Lambda needs AWS access | **Role** |
| Someone from another AWS account needs access | **Role** |
| Many employees need access to several accounts | **IAM Identity Center** |

## 8. Checking your security

| Tool | Level | Tells you |
|---|---|---|
| **Credentials report** | Whole account | Every user, and the state of their password, keys and MFA |
| **Last accessed information** (the course calls it Access Advisor) | One user, group or role | Which services were used and when, so you can remove unused permissions |

::: try In your own account
1. Turn on MFA for your sign-in.
2. Open **CloudShell** and run `aws sts get-caller-identity`.
3. In IAM, open a policy called `AmazonS3ReadOnlyAccess` and read its JSON. Find the `Effect`, `Action` and `Resource`.
:::

::: quiz
? One policy allows deleting files. Another policy on the same user denies it. What happens?
- It's allowed, because an allow exists
+ It's denied
- The newer policy wins
> An explicit deny always beats an allow.
? An app on an EC2 server must read from S3. What's the safest way?
- Save access keys in the app's config file
- Use the root user's keys
+ Attach an IAM role to the server
> A role gives temporary credentials, so there's no stored key to leak.
? Which statement about groups is true?
- A group can contain other groups
+ A user can belong to several groups
- Every user must be in a group
> Groups hold only users, and joining one is optional.
? You want a list of all users and whether each has MFA. Which tool?
+ Credentials report
- Last accessed information
- CloudShell
> The credentials report covers the whole account. Last accessed information shows which services were used.
? What should you do with the root user?
- Use it every day because it always works
- Share it with the team
+ Turn on MFA and use it only when needed
> Root has full power and can't be limited like a normal user.
:::

::: remember
- **Default deny → allow → explicit deny wins.**
- Permissions go to **groups**. Apps and services use **roles**.
- Root: **MFA on, no access keys, rarely used**.
- **Credentials report** = account. **Last accessed** = one user, group or role.
- IAM is **global** and **free**.
:::
