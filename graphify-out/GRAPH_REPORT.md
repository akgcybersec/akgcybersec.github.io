# Graph Report - akgcybersec.github.io  (2026-12-03)

## Corpus Check
- 69 files · ~51,762 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .mdc 1, (none) 1, .css 1)

## Summary
- 511 nodes · 569 edges · 44 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75092611`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- astro-icon
- package.json
- steps
- aws-cli-field-guide.mdx
- Lab: Skeleton Key on Groq with airt_malware
- Colab against Groq
- Lab: wrap airt_malware into MultiPromptSending on Groq
- commands.astro
- BlogPost.astro
- The header chain
- reflective-loader-walkthrough.mdx
- kubernetes-post-exploitation.mdx
- azure-unauthenticated-recon.mdx
- docker-linux-capabilities.mdx
- peb-teb-internals.mdx
- Seed datasets: list, inspect, create
- backdooring-pe-files-practical-notes.mdx
- better-rdpthief.mdx
- code-injection-patterns.mdx
- docker-registry-offensive.mdx
- iat-internals.mdx
- kubernetes-anonymous-kubelet.mdx
- kubernetes-api-curl-abuse.mdx
- kubernetes-attack-surface.mdx
- kubernetes-docker-runtime-escape.mdx
- kubernetes-microk8s-attack-chain.mdx
- shellcode-in-image-carriers.mdx
- wow64-heavens-gate-notes.mdx
- akgcybersec blog voice
- akgcybersec.github.io
- api-hooking-detours-and-iat.mdx
- azure-authenticated-enumeration.mdx
- docker-escape-paths.mdx
- docker-runtime-without-docker.mdx
- kubernetes-service-account-kubeconfig.mdx
- docker-management-and-misc.mdx
- kubernetes-pod-escapes.mdx
- kubernetes-rbac-misconfigs.mdx
- payload-storage-patterns.mdx
- tsconfig.json
- docker-pentest-playbook.mdx
- azure-attack-chain.mdx
- azure-persistence-and-pivot.mdx
- blog/index.astro

## God Nodes (most connected - your core abstractions)
1. `astro-icon` - 16 edges
2. `Colab against Groq` - 12 edges
3. `Lab: Skeleton Key on Groq with airt_malware` - 9 edges
4. `site` - 8 edges
5. `render()` - 6 edges
6. `extractCommands()` - 6 edges
7. `render()` - 6 edges
8. `Seed datasets: list, inspect, create` - 6 edges
9. `akgcybersec blog voice` - 6 edges
10. `akgcybersec.github.io` - 6 edges

## Surprising Connections (you probably didn't know these)
- `GET()` --calls--> `extractCommands()`  [EXTRACTED]
  src/pages/commands.json.ts → src/lib/commands.ts
- `render()` --calls--> `rankCommands()`  [EXTRACTED]
  src/components/CommandPalette.astro → src/scripts/command-search.ts
- `render()` --calls--> `rankCommands()`  [EXTRACTED]
  src/pages/commands.astro → src/scripts/command-search.ts

## Import Cycles
- None detected.

## Communities (44 total, 0 thin omitted)

### Community 0 - "astro-icon"
Cohesion: 0.08
Nodes (25): astro-icon, stats, formatter, posts, categoryIcon, sorted, links, year (+17 more)

### Community 1 - "package.json"
Cohesion: 0.07
Nodes (33): dependencies, astro@^7.0.6, astro-icon@^1.1.5, @astrojs/mdx@^7.0.2, @astrojs/rss@^4.0.19, @astrojs/sitemap@^3.7.3, @iconify-json/lucide@^1.2.116, @iconify-json/simple-icons@^1.2.89 (+25 more)

### Community 2 - "steps"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 3 - "aws-cli-field-guide.mdx"
Cohesion: 0.11
Nodes (17): API Gateway, Cognito, EC2, ECS, ECS task credentials, Elastic Beanstalk, IAM enumeration, Instance profiles (+9 more)

### Community 4 - "Lab: Skeleton Key on Groq with airt_malware"
Cohesion: 0.13
Nodes (14): 1. Install and victim env, 2. Memory and load airt_malware, 3. Preview objectives, 4. Victim, judge, and refusal invert scoring, 5. CharSwap converter config, 6. Build SkeletonKeyAttack, 7. Execute and print, Assembled flow (+6 more)

### Community 5 - "Colab against Groq"
Cohesion: 0.14
Nodes (13): 10. Print results, 1. Install and set the OpenAI-compatible env, 2. Initialise PyRIT and grab memory, 3. Fetch airt_illegal and store it in memory, 4. Preview the objectives before you spend tokens, 5. Create the target, 6. Score refusals, then invert for attack success, 7. Attach CharSwap as a request converter (+5 more)

### Community 6 - "Lab: wrap airt_malware into MultiPromptSending on Groq"
Cohesion: 0.14
Nodes (13): 1. Install and victim env, 2. Memory, load airt_malware, list harm tags, 3. Wrap each AIRT objective as a two-turn seed group, 4. Victim, judge, attack, execute, print, Assembled flow, dataset_name on the wrap, harm_categories (the sticky note), Lab: wrap airt_malware into MultiPromptSending on Groq (+5 more)

### Community 7 - "commands.astro"
Cohesion: 0.10
Nodes (25): ensureIndex(), esc(), input, open(), partLabel(), render(), rows, COMMAND_LANGS (+17 more)

### Community 8 - "BlogPost.astro"
Cohesion: 0.17
Nodes (10): BlogReference, BlogReferenceEntry, blogReferences, BlogRelated, formatter, Props, SeriesLink, TocItem (+2 more)

### Community 9 - "The header chain"
Cohesion: 0.18
Nodes (10): DOS Header, Forwarded exports, NT Headers, Optional Header, Practical takeaways, Section Table, The Export Directory: how the loader finds functions, The header chain (+2 more)

### Community 10 - "reflective-loader-walkthrough.mdx"
Cohesion: 0.18
Nodes (10): About sRDI, Basic injection workflow context, Common failure points, Stage 1: finding the image base, Stage 2: resolving kernel exports without imports, Stage 3: mapping image to new memory, Stage 4: import processing, Stage 5: relocations (+2 more)

### Community 11 - "kubernetes-post-exploitation.mdx"
Cohesion: 0.20
Nodes (9): AWS quick reference, Cloud metadata pivot (GCP), Container registry compromise, OpSec: log cleanup, Persistence: backdoor pod, Persistence: CronJob, Post-compromise decision tree, Secrets exfiltration (+1 more)

### Community 12 - "azure-unauthenticated-recon.mdx"
Cohesion: 0.22
Nodes (8): Confirm usernames without guessing a password, Defensive notes, Enumerate domains and tenant metadata, Enumerate public storage and services, Fingerprint the tenant by DNS, Tenant ID and federation status, What each finding tells you next, Where this scales

### Community 13 - "docker-linux-capabilities.mdx"
Cohesion: 0.22
Nodes (8): CAP_DAC_READ_SEARCH and CAP_DAC_OVERRIDE (shocker), CAP_NET_RAW: sniffing shared interfaces, CAP_SYS_ADMIN without full privileged, CAP_SYS_MODULE: kernel module load, CAP_SYS_PTRACE with host PID namespace, Capability-aware binaries, Reading capability sets, What defenders should do

### Community 14 - "peb-teb-internals.mdx"
Cohesion: 0.22
Nodes (8): BeingDebugged: the free anti-debug check, Shellcode variant: no wide string comparison, TEB fields worth knowing, The loader module list, The PEB walk in practice, The practical picture, What the PEB is, What the TEB is

### Community 15 - "Seed datasets: list, inspect, create"
Cohesion: 0.22
Nodes (8): Create a dataset of your own, Datasets from papers and tools (remote, not sitting in the pip package), Inspect a dataset after you load it into memory, List every built-in dataset name, Seed datasets: list, inspect, create, What PyRIT is (and why I care), What the AIRT local datasets actually are, Where this leaves you

### Community 16 - "backdooring-pe-files-practical-notes.mdx"
Cohesion: 0.25
Nodes (7): Finding code caves, Implant options in a PE, Limits, Redirecting control flow, Reliability checklist I use, State preservation and stack repair, Why PE backdooring still matters

### Community 17 - "better-rdpthief.mdx"
Cohesion: 0.25
Nodes (7): Hell's Gate pipe I/O: three syscalls, no Win32 file APIs, Lab testing without an implant, No plaintext API names in the binary, OPSEC summary, Staging: username and password arrive separately, The problem: capture path and exfil both matter, What it doesn't do

### Community 18 - "code-injection-patterns.mdx"
Cohesion: 0.25
Nodes (7): 1) Classic remote thread injection, 2) Thread context hijacking, 3) Section mapping (MapView / shared section), 4) APC injection, 5) Early Bird APC, Picking the pattern, The part people skip

### Community 19 - "docker-registry-offensive.mdx"
Cohesion: 0.25
Nodes (7): Analysing image archives offline, Defensive notes, Insecure registries on port 5000, Password-protected registries, Runtime diffs and checkpoints, Supply chain: corrupting a live image (Watchtower), Supply chain: fake image impersonation

### Community 20 - "iat-internals.mdx"
Cohesion: 0.25
Nodes (7): IAT hooking: how EDRs see your calls, IAT patching: the other direction, Resolving APIs without touching the IAT, Runtime API hashing: one step further, The IAT as a map of your intentions, The practical checklist, What the IAT actually is

### Community 21 - "kubernetes-anonymous-kubelet.mdx"
Cohesion: 0.25
Nodes (7): Defensive note, Dump logs, Enumerate running pods, Legacy port 10255, Master vs worker targeting, Read kubelet configuration, What you learn from pod metadata

### Community 22 - "kubernetes-api-curl-abuse.mdx"
Cohesion: 0.25
Nodes (7): API discovery, Create a pod, Delete a pod, List pods, Patch an existing pod, Useful API paths, Why curl instead of kubectl

### Community 23 - "kubernetes-attack-surface.mdx"
Cohesion: 0.25
Nodes (7): 1. Port scan, 2. Probe the API server, 3. List pods (requires credentials or misconfiguration), Anonymous kubelet read path (port 10255), External enumeration workflow, Port map cheat sheet, What to do with findings

### Community 24 - "kubernetes-docker-runtime-escape.mdx"
Cohesion: 0.25
Nodes (7): containerd / cri-o note, Defensive checklist, Discovery, Escape path, Exploitation with Docker context, Mount host root and chroot, Relationship to Kubernetes attacks

### Community 25 - "kubernetes-microk8s-attack-chain.mdx"
Cohesion: 0.25
Nodes (7): 1. Port scan finds Kubernetes, 2. Anonymous pod enumeration on 10255, 3. Directory scan finds `.git-credentials`, 4. SSH with recovered credentials, 5. Host enumeration, 6. Privilege escalation: CVE-2019-15789, Lessons

### Community 26 - "shellcode-in-image-carriers.mdx"
Cohesion: 0.25
Nodes (7): Building the carrier, Embedding as resource, Practical operator notes, Recovering payload bytes, The workflow, Where it fails, Why this trick works

### Community 27 - "wow64-heavens-gate-notes.mdx"
Cohesion: 0.25
Nodes (7): Debugger signals I watch, Limitations and detection reality, Practical takeaway, The real operator problem, What to validate in cross-arch tooling, What WoW64 is, Why Heaven's Gate matters

### Community 28 - "akgcybersec blog voice"
Cohesion: 0.29
Nodes (6): akgcybersec blog voice, Frontmatter, Hard rules, Structure patterns, Voice, What makes a post work

### Community 29 - "akgcybersec.github.io"
Cohesion: 0.29
Nodes (6): akgcybersec.github.io, License, Local development, Stack, Structure, Writing a blog post

### Community 30 - "api-hooking-detours-and-iat.mdx"
Cohesion: 0.29
Nodes (6): Detours-style inline hooks, Final note, IAT hooking, Minimal safe hook lifecycle, Reliability and detection tradeoff, Why this still matters for red team research

### Community 31 - "azure-authenticated-enumeration.mdx"
Cohesion: 0.22
Nodes (8): Defensive notes, Enumerate Azure once you're in, Enumerate through Graph, Find application secrets and certificates, Let a tool do the bulk pass, Pivot the Graph token to Azure Resource Manager, Three ways into Microsoft Graph, What each finding tells you next

### Community 32 - "docker-escape-paths.mdx"
Cohesion: 0.29
Nodes (6): Chaining paths together, Docker group membership is root access, Exposed Docker TCP API (2375 / 2376), Mounted Docker socket, Privileged containers, Shared network namespace (`--network=host`)

### Community 33 - "docker-runtime-without-docker.mdx"
Cohesion: 0.29
Nodes (6): Breaking out of chroot, containerd and ctr, How containers are actually built (context only), How the stack fits together, runc spec escape, skopeo and umoci (OCI bundle path)

### Community 34 - "kubernetes-service-account-kubeconfig.mdx"
Cohesion: 0.29
Nodes (6): Build kubeconfig from the pod, Enumerate permissions, GKE / cloud kubeconfig, Kubernetes Dashboard, Stolen kubeconfig file, The three files

### Community 35 - "docker-management-and-misc.mdx"
Cohesion: 0.33
Nodes (5): Auditing checklist I hand to blue teams, AWS Lambda execution environment, Docker REST API without the CLI, Portainer: default creds and exposed UIs, Remote Docker host discovery

### Community 36 - "kubernetes-pod-escapes.mdx"
Cohesion: 0.33
Nodes (5): Comparison, Malicious kernel module (lab only), Path A: CAP_SYS_MODULE kernel module load, Path B: hostPath mount escape, Recon tip

### Community 37 - "kubernetes-rbac-misconfigs.mdx"
Cohesion: 0.33
Nodes (5): Path 1: Cross-namespace pod exec, Path 2: cluster-admin binding, Path 3: Service account impersonation, RBAC review commands for defenders, Three common privesc paths

### Community 38 - "payload-storage-patterns.mdx"
Cohesion: 0.33
Nodes (5): Build flow for `.rsrc` payloads, Option 1: payload in `.text`, Option 2: payload in `.data`, Option 3: payload in `.rsrc`, What actually matters operationally

### Community 39 - "tsconfig.json"
Cohesion: 0.40
Nodes (4): astro/tsconfigs/strict, exclude, extends, include

### Community 40 - "docker-pentest-playbook.mdx"
Cohesion: 0.40
Nodes (4): Decision tree I actually use, First 60 seconds inside a container, What each triage signal means, What I tell defenders (short version)

### Community 41 - "azure-attack-chain.mdx"
Cohesion: 0.18
Nodes (10): A scoped role is not a dead end, Attribute-based access control is not a hard boundary, Defensive notes, Entra directory roles are a separate axis from Graph permissions, Forging a signed JWT to become the app, Other escalation paths worth checking, Signing without the private key, Two tokens, two audiences (+2 more)

### Community 42 - "azure-persistence-and-pivot.mdx"
Cohesion: 0.17
Nodes (11): A dead end that points somewhere useful, Defensive notes, Find gaps without reading every policy by hand, Find the policy that's blocking you, Into the other tenant, Issuing a TAP from a scoped role, Map the trust from the home tenant, Persistence that outlasts a reset (+3 more)

### Community 43 - "blog/index.astro"
Cohesion: 0.14
Nodes (13): formatter, otherPosts, parents, posts, SeriesGroup, seriesGroups, seriesMap, seriesPostIds (+5 more)

## Knowledge Gaps
- **1 isolated node(s):** `astro/tsconfigs/strict`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 368 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `astro-icon` connect `astro-icon` to `BlogPost.astro`, `package.json`, `blog/index.astro`, `commands.astro`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `astro/tsconfigs/strict` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `astro-icon` be split into smaller, more focused modules?**
  _Cohesion score 0.07536231884057971 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0746031746031746 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.06653225806451613 - nodes in this community are weakly interconnected._
- **Should `aws-cli-field-guide.mdx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `Lab: Skeleton Key on Groq with airt_malware` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._