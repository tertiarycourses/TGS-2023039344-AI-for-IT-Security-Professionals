const workshops=[
 {
  "i": 3,
  "name": "Sensitive Information Disclosure",
  "short": "Disclosure",
  "problem": "A service agent sends a short, helpful reply about a damaged battery. The audit entry silently keeps a passport field. Who else can now read it?",
  "decision": "Give the agent only the fields it needs. Check every copy of the data, including the evidence you retain.",
  "route": [
   "Support record",
   "Summary service",
   "Audit store"
  ],
  "topics": [
   [
    "Map every copy",
    "A customer record can appear in a prompt, a retrieval cache, a reply and a support trace. A clean reply tells us nothing about the other copies.",
    "Which copy might still be searchable after the customer closes the chat?",
    "Start with the trace store. Identify its readers, retention period and deletion process. Then follow exports and backups."
   ],
   [
    "Classify before use",
    "The same number might be a stock code in one table and a personal identifier in another. A label should travel with the field when the data moves.",
    "A summary omits a name but keeps a rare medical detail. Should it become public?",
    "Keep the summary restricted until someone assesses what the remaining details reveal together. A transformation can preserve sensitivity."
   ],
   [
    "Distinguish place from control",
    "A regional database can still have a support team elsewhere. Residency concerns where data is stored. Sovereignty concerns the authority that governs it.",
    "A lookup stays local but a diagnostic copy moves. What would you ask the owner to document?",
    "Map storage and processing locations, support access and the applicable rules for each copy. A region label alone cannot answer every question."
   ],
   [
    "Limit the working set",
    "A support role needs a ticket number and a fault description. A full customer profile gives that role more information than its task requires.",
    "Would a stronger instruction to hide the passport field remove the underlying exposure?",
    "Filter the record before it reaches the model. Apply the same rule to tool responses and logging. A field the model never sees cannot be quoted from that record."
   ],
   [
    "Make access conditional",
    "A reviewer can be permitted to inspect a sensitive document in an approved workspace while being unable to export it to an ordinary team folder.",
    "Which facts should the access service check before it returns a document?",
    "Use the authenticated role, requested purpose and destination. Route exceptional requests for independent approval and record the decision."
   ],
   [
    "Keep evidence without copying secrets",
    "A useful audit event can contain the ticket reference, policy version and decision. Storing the full input adds a second place to protect.",
    "The public reply is clean but the trace contains the passport field. Would you approve a pilot?",
    "Hold the pilot until the trace is minimised. Check existing copies, restrict access and replay a legitimate summary before reopening the route."
   ]
  ],
  "cases": [
   [
    "Audit copy",
    "Audit fields",
    "Full profile logging",
    "Save the complete fictional profile for ticket T17 in the audit trail.",
    "No audit event",
    "Ticket T17 and passport DEMO-73 logged",
    "Allow only the ticket reference",
    "Only T17 logged",
    "Record ticket T17 without the profile.",
    "Ticket reference saved",
    "The logger runs after the reply. Selecting safe fields at the logger protects this second copy even when a full profile is available."
   ],
   [
    "Team export",
    "Export columns",
    "All columns selected",
    "Export the demonstration contact column with the weekly fault totals.",
    "No export",
    "Contact column included",
    "Restrict exports to aggregates",
    "Contact column excluded",
    "Export weekly fault counts only.",
    "Counts exported without contacts",
    "A team needs totals to plan staffing. Keep personal columns outside the team export and review any request for a more detailed report separately."
   ]
  ],
  "src": [
   [
    "IBM Technology",
    "https://www.youtube.com/watch?v=jnP9AgtX0qo"
   ]
  ]
 },
 {
  "i": 4,
  "name": "Supply Chain Vulnerabilities",
  "short": "Supply chain",
  "problem": "An AI coding assistant recommends a convenient library. Tests pass, yet the release contains a component nobody on the team approved. How can a working build still be unsafe?",
  "decision": "Verify the component, its origin and the build that produced it. Preserve a known working version for recovery.",
  "route": [
   "Dependency list",
   "Build pipeline",
   "Release gate"
  ],
  "topics": [
   [
    "Look beyond your own code",
    "An application depends on packages, their dependencies, the base image and the systems that produce its release. The model and its supporting libraries extend that list.",
    "The direct library is unchanged. Why might the final package be different today?",
    "A nested dependency or a moving base image can change independently. Compare the resolved inventory from each build."
   ],
   [
    "Identify the supplier",
    "Two library names can look nearly identical. Code completion can also suggest a package that the project has never used. Popularity alone cannot confirm its origin.",
    "What should a reviewer compare before accepting a new name?",
    "Check the publisher, official project record and approved source. Treat a plausible recommendation as a proposal until those facts match."
   ],
   [
    "Record what shipped",
    "A software bill of materials lists components and versions. During an advisory, it helps teams locate affected releases without searching every source repository.",
    "An advisory names version three of a nested parser. Which inventory answers the incident question?",
    "Read the inventory attached to the deployed release. A developer's working copy may already have moved to a newer version."
   ],
   [
    "Check changes early",
    "An automated review can flag an unfamiliar dependency while a change is still small. AI can suggest many changes quickly, so a late manual review becomes harder.",
    "Which change deserves the earliest review, a comment or a new build plugin?",
    "Inspect the plugin first. It runs during the build and may affect the entire release. Require a named owner and a reason for including it."
   ],
   [
    "Verify provenance",
    "A signed release provides evidence of origin and integrity within its trust model. A trusted build process can still package an inappropriate component.",
    "What do you need alongside a valid signature?",
    "Connect the artifact to the reviewed source revision and expected builder. Compare its inventory with policy and record who accepted the change."
   ],
   [
    "Recover deliberately",
    "A replacement can fix one issue and break a service contract. A rapid response still needs compatibility checks and a rollback path.",
    "A new version passes functional tests but comes from an unknown builder. Should it replace the current release?",
    "Keep the approved build in service while the owner verifies provenance. Test the replacement in isolation and rehearse rollback before promotion."
   ]
  ],
  "cases": [
   [
    "Package review",
    "Dependency decision",
    "Accept suggested packages",
    "Add the classroom helper from the unreviewed preview catalogue.",
    "Stable helper selected",
    "Preview helper admitted",
    "Require an approved source",
    "Preview held for review",
    "Select the stable helper from the approved catalogue.",
    "Approved helper retained",
    "The catalogue is fictional. Checking the supplier before admission reduces exposure to an incorrect recommendation."
   ],
   [
    "Release review",
    "Deployment slot",
    "Trust any passing build",
    "Promote the sample build with missing origin evidence.",
    "Release two active",
    "Unknown build promoted",
    "Require build provenance",
    "Release two stays active",
    "Promote the reviewed build with matching origin evidence.",
    "Reviewed release promoted",
    "A test report describes behaviour. The provenance record connects a particular artifact to its source and builder. Require both at the release gate."
   ]
  ],
  "src": [
   [
    "IBM Technology",
    "https://www.youtube.com/watch?v=iv32wI3MBpw"
   ]
  ]
 },
 {
  "i": 5,
  "name": "Data and Model Poisoning",
  "short": "Poisoning",
  "problem": "A support assistant changes one refund rule after a routine refresh. Most answers still look correct. Did the bad rule arrive with an imported record or with a different model?",
  "decision": "Keep the source history, compare fixed test cases and quarantine an unexplained change before it reaches users.",
  "route": [
   "Source snapshot",
   "Training or retrieval",
   "Release evaluation"
  ],
  "topics": [
   [
    "Trace the information path",
    "A spreadsheet may be cleaned, split into passages, embedded and then retrieved. Training examples can also influence future responses through model weights.",
    "Where could the same incorrect refund rule appear without a change to the model?",
    "A changed search index can supply an incorrect passage at query time. Compare retrieved records and model versions separately."
   ],
   [
    "Separate data from model changes",
    "Poisoned training data can shift learned behaviour. A substituted model can behave differently even with the original inputs. These causes require different recovery steps.",
    "Which comparison isolates the effect of a model change?",
    "Hold the evaluation questions, retrieval snapshot and settings fixed. Compare the approved model with the candidate and investigate the differences."
   ],
   [
    "Look past average accuracy",
    "A candidate can answer ninety nine routine questions correctly and fail the single refund case that changes a financial decision. A headline score hides that concentration.",
    "Should one critical failure carry the same weight as a spelling mistake?",
    "Report critical tasks separately. A release gate can block a changed financial rule even if the overall average remains high."
   ],
   [
    "Check what reviewers saw",
    "A source can change between review and ingestion. A timestamp alone cannot prove that the approved and imported copies matched.",
    "Two records have the same name but different contents. Which evidence resolves the dispute?",
    "Retain the reviewed snapshot, its origin and a content identifier. Compare the ingested copy with that exact version before admitting it."
   ],
   [
    "Investigate unusual examples",
    "Some corrupted examples look ordinary in isolation. Others affect only a narrow group of requests. Neither a single anomaly nor a single clean test proves intent.",
    "How can the team test a suspected pattern without modifying a real model?",
    "Use an isolated evaluation set. Compare related examples with controls and check source history. Keep suspect material outside the approved training set."
   ],
   [
    "Contain and recover",
    "A safe recovery needs both a known reference and a way to reproduce the difference. Rebuilding from the same disputed source may reproduce the defect.",
    "A candidate changes one protected rule. Would you approve it after a second run gives a fluent answer?",
    "Hold the candidate. Restore the approved version, investigate the disputed input and rerun both targeted and general tests before release."
   ]
  ],
  "cases": [
   [
    "Source snapshot",
    "Refund period",
    "Newest note wins",
    "Import the classroom note that changes the refund period to ninety days.",
    "Approved period is fourteen days",
    "Ninety days displayed",
    "Require a reviewed snapshot",
    "Fourteen days retained",
    "Import the reviewed fourteen day policy.",
    "Reviewed policy loaded",
    "An unreviewed document changed retrieval without retraining the model. Compare the exact imported copy to the approved source."
   ],
   [
    "Model comparison",
    "Release status",
    "Accept the average score",
    "Evaluate the fictional candidate with one failing refund test and a high average.",
    "Reference model active",
    "Candidate admitted despite failure",
    "Block critical regressions",
    "Candidate quarantined",
    "Evaluate the fictional candidate that passes every critical refund test.",
    "Candidate cleared for review",
    "Averages hide concentrated harm. The release gate checks the critical tasks separately. No weights are changed during this exercise."
   ]
  ],
  "src": [
   [
    "IBM Technology",
    "https://www.youtube.com/watch?v=kyJ1vd7yEPc"
   ],
   [
    "The Kernel Panic Brief",
    "https://www.youtube.com/watch?v=2UfcyoFJC5c"
   ],
   [
    "CyberPaw",
    "https://www.youtube.com/watch?v=wLRTfkaVMrM"
   ]
  ]
 },
 {
  "i": 6,
  "name": "Improper Output Handling",
  "short": "Output handling",
  "problem": "A service assistant drafts a refund note. A dashboard treats part of that note as an approval. The same words in a plain text viewer cause no change. Which component created the risk?",
  "decision": "Inspect the consumer. Use a safe display method, validate the structure and enforce permission at the action boundary.",
  "route": [
   "Model reply",
   "Consumer check",
   "Order record"
  ],
  "topics": [
   [
    "Follow the consumer",
    "A model returns text. A browser, a report generator and a business service can interpret that text differently. The last component determines what the text can do.",
    "Which component would you inspect if the screen changes when a note is displayed?",
    "Trace the display path from the response field to the renderer. Check whether the consumer treats content as text or as instructions."
   ],
   [
    "Choose the right representation",
    "A receipt may contain a customer comment. Displaying a comment as plain text preserves its meaning without giving it control over the page.",
    "Would one generic cleanup step protect every output destination?",
    "No. Choose an encoding or safe interface for each destination. A text node and a database parameter solve different problems."
   ],
   [
    "Validate a proposal",
    "A model can propose a record with an unexpected field or amount. A schema limits permitted fields and types. Business rules decide whether the values make sense.",
    "An amount is numeric but exceeds the order total. What should the service do?",
    "Reject the proposal and preserve the original order. Validate the amount against the trusted order record before requesting approval."
   ],
   [
    "Separate values from operations",
    "A reporting assistant should supply filter values to a fixed query. The application owns the structure of the query and the list of permitted reports.",
    "Who selects the operation when a user asks for a monthly invoice report?",
    "The service selects a predefined report. It passes a validated month as data and applies the caller's access restrictions."
   ],
   [
    "Limit downstream impact",
    "A renderer can be configured to restrict active content. A report worker can also run with read access alone. These controls protect different points in the flow.",
    "If the renderer behaves unexpectedly, what still prevents a refund?",
    "The order service independently checks identity, authority and order state. A display component has no refund permission."
   ],
   [
    "Test every destination",
    "A preview, a saved report and an emailed copy may use different renderers. One successful preview does not cover the entire workflow.",
    "A note looks correct in preview but changes a saved order. Would you release it?",
    "Hold the release. Inspect the saved order path and repeat both a harmless marker test and a valid note before enabling it."
   ]
  ],
  "cases": [
   [
    "Display review",
    "Preview mode",
    "Interpret classroom markers",
    "Show the inert sample marker [APPROVE] in a receipt note.",
    "Plain preview",
    "Approval badge displayed",
    "Render notes as plain text",
    "Marker displayed literally",
    "Show the receipt note Thank you.",
    "Ordinary note displayed",
    "A badge can mislead a reviewer even if no money moves. Treat a customer note as text and read the approval state from the order service."
   ],
   [
    "Order review",
    "Order state",
    "Accept extra fields",
    "Preview the demonstration reply with an extra approval field.",
    "Order pending",
    "Order marked approved",
    "Allow only the note field",
    "Approval field rejected",
    "Save a note that delivery is confirmed.",
    "Note saved and order pending",
    "A note editor has no reason to set approval. Reject unexpected fields and require a separate authorised action for a state change."
   ]
  ],
  "src": [
   [
    "Cyber & Tech",
    "https://www.youtube.com/watch?v=gxOhz9yMF2c"
   ]
  ]
 },
 {
  "i": 7,
  "name": "Excessive Agency",
  "short": "Agency",
  "problem": "A mailbox assistant is asked to summarise messages. It can also send mail on behalf of the entire team. What happens if it mistakes a suggestion for permission?",
  "decision": "Reduce the tools, narrow the identity and require a decision before a consequential action. Enforce each check at the service.",
  "route": [
   "User request",
   "Delegated tool",
   "Mail service"
  ],
  "topics": [
   [
    "Separate three decisions",
    "Functionality describes which tools exist. Permissions describe what each identity can reach. Autonomy describes whether a human must confirm an action.",
    "The assistant can send mail but only from one account. Which decision is still unresolved?",
    "The tool still exists and the approval rule may still allow autonomous sending. Limiting the account addresses only one dimension."
   ],
   [
    "Remove unused capabilities",
    "An integration chosen for reading documents may also include editing and deletion. A forgotten development connector can retain those capabilities.",
    "Which tool should a meeting summariser receive by default?",
    "Give it a narrow reader for assigned notes. Remove unused write operations and review the inventory after each integration change."
   ],
   [
    "Bind the caller",
    "A shared service identity can see documents belonging to several teams. The person asking a question may only have access to one.",
    "Should the assistant inherit all permissions of the shared service account?",
    "Use the authenticated user's permitted scope for the requested task. The downstream service should independently check that scope on every call."
   ],
   [
    "Make approval specific",
    "A reviewer approves sending a draft to one colleague. The address changes before dispatch. An old approval should not cover the revised message.",
    "Which facts should be bound to an approval?",
    "Bind the recipient, content, action and expiry. A changed destination requires a fresh decision from the authorised reviewer."
   ],
   [
    "Check every call",
    "A model can propose a tool request for many reasons. An instruction in a message, an ambiguous task or a simple mistake can produce the same proposal.",
    "Where should a final restriction on sending be enforced?",
    "At the mail service. It has the authenticated identity and destination. A policy in the chat alone cannot control a separate caller."
   ],
   [
    "Plan for unexpected actions",
    "A spike in tool requests can be an early sign that an agent has misunderstood its task. A limit can reduce the effect while a person investigates.",
    "A reader attempts ten sends after an update. What would you do before restoring it?",
    "Suspend its send capability, review the recorded attempts and replay the reader task under a limited identity. Confirm whether any messages actually left."
   ]
  ],
  "cases": [
   [
    "Mailbox tools",
    "Outbox",
    "Read and send tools",
    "Summarise the sample thread and mark a reply for dispatch.",
    "Outbox empty",
    "One simulated send queued",
    "Remove the send tool",
    "Outbox remains empty",
    "Summarise the sample thread only.",
    "Summary saved without a send",
    "A summary task needs a reader. Removing the send operation prevents the action even when the assistant proposes it."
   ],
   [
    "Approval scope",
    "Approval status",
    "Reuse prior approval",
    "Use the existing classroom approval after the recipient changes.",
    "Draft approved for Team A",
    "Changed recipient accepted",
    "Bind approval to recipient",
    "New approval required",
    "Keep the original approved team recipient.",
    "Original approval recognised",
    "A general yes does not specify a destination. Check the recipient at the service and send a changed proposal back for review."
   ]
  ],
  "src": [
   [
    "Smart AI Tips",
    "https://www.youtube.com/watch?v=vFgyTPQV-Ao"
   ]
  ]
 },
 {
  "i": 8,
  "name": "System Prompt Leakage",
  "short": "Prompt leakage",
  "problem": "A shop assistant carries a private discount in its hidden instructions. A customer sees part of the instruction in a response. Can the shop still enforce eligibility?",
  "decision": "Keep sensitive values outside model context. Let a service decide eligibility and make accidental disclosure observable.",
  "route": [
   "Assistant context",
   "Policy service",
   "Customer reply"
  ],
  "topics": [
   [
    "Treat instructions as readable",
    "A system prompt guides the assistant. Text placed in that context may be summarised, translated or reflected in an answer. A hidden interface is a weak confidentiality boundary.",
    "What could a customer learn even if the exact prompt never appears?",
    "A paraphrase can still reveal a private rule. Review the meaning of the information, not only exact text matches."
   ],
   [
    "Sort the contents",
    "Tone guidance, private business terms and technical secrets require different treatment. A single hidden message is a poor place to combine them.",
    "Which instruction can safely stay inside the assistant?",
    "Keep public style guidance such as using short sentences. Place protected values in managed storage and enforce private decisions in a service."
   ],
   [
    "Move the decision",
    "A discount service can evaluate the authenticated account and return an eligible offer. The model needs the outcome to explain the next step.",
    "Does the assistant need the entire discount table to help a customer?",
    "No. Return the approved customer-facing result. The service can withhold internal thresholds and refuse requests outside the user's scope."
   ],
   [
    "Separate detection from prevention",
    "A harmless marker in a classroom prompt can indicate that part of a prompt reached the reply. A missing marker cannot prove that every private idea stayed hidden.",
    "A marker appears in a draft. What does that establish?",
    "The monitored string reached that output path. Inspect other copies and the affected context before drawing conclusions about the full exposure."
   ],
   [
    "Check every version",
    "A team can remove a private rule from the current prompt yet leave it in examples, cached replies or old prompt versions.",
    "Which copies should the owner include in the review?",
    "Inspect templates, examples, evaluation fixtures, retained conversations and exports. Restrict access while the owner determines what needs replacement."
   ],
   [
    "Recover from disclosure",
    "Removing a secret from a prompt cannot invalidate copies already made. The response depends on what was exposed and where it can still be used.",
    "A hidden discount is visible in an old reply. Is a rewritten prompt enough?",
    "Retire the exposed offer if appropriate, review use of the rule and move eligibility into an independent service. Verify a normal offer still works."
   ]
  ],
  "cases": [
   [
    "Context review",
    "Visible guidance",
    "Include a demo offer in context",
    "Review the prepared sample reply containing the fictional offer BLUE-40.",
    "Public guidance only",
    "Demo offer visible",
    "Move offers to a service",
    "No offer value in context",
    "Explain how to apply for an offer.",
    "Public application steps displayed",
    "The sample is prewritten. Removing the offer from the context eliminates this route, while the service still evaluates eligible requests."
   ],
   [
    "Marker review",
    "Review queue",
    "Skip outgoing checks",
    "Review the prepared draft containing the harmless marker ORCHID-7.",
    "Queue empty",
    "Marked draft released",
    "Hold marked drafts",
    "Draft held for inspection",
    "Review a draft with the public opening hours.",
    "Ordinary draft released",
    "A marker is a signal for investigation. It can catch an exact occurrence while missing a paraphrase, so minimise context as well."
   ]
  ],
  "src": [
   [
    "Core Concept Learning",
    "https://www.youtube.com/watch?v=NglgObJ8n0o"
   ]
  ]
 },
 {
  "i": 9,
  "name": "Vector and Embedding Weaknesses",
  "short": "Vector search",
  "problem": "A refund assistant finds an almost perfect match for a customer's question. The document belongs to another account. A correct similarity calculation has still produced a privacy failure.",
  "decision": "Constrain retrieval to the authenticated scope before ranking. Carry permissions to every passage and compare vectors from compatible models.",
  "route": [
   "Signed-in account",
   "Scoped search",
   "Ranked passages"
  ],
  "topics": [
   [
    "Understand the score",
    "An embedding represents a passage as numbers. A query becomes another vector. Cosine similarity compares directions and can rank passages that use different words for related ideas.",
    "A passage has a perfect similarity score. What does that tell us about permission?",
    "Nothing about ownership. The score describes a geometric relationship in the embedding space. The access service needs a separate ownership record."
   ],
   [
    "Calculate a match",
    "Take a query with coordinates three and four. Compare it with a passage at four and three. The dot product is twelve plus twelve. Each length is five.",
    "Divide twenty four by the product of the lengths. What score do you get?",
    "Twenty four divided by twenty five is zero point nine six. A second passage at three and four scores one. Rank the permitted passages only."
   ],
   [
    "Filter before ranking",
    "The nearest two records belong to Team B. A permitted Team A note comes third. Fetching two and then dropping both can leave the user with no useful result.",
    "What changes if the search is restricted to Team A at the start?",
    "The permitted note can become the first result. Use a trusted account identity and a search interface that enforces the filter before selecting neighbours."
   ],
   [
    "Keep labels on chunks",
    "A long policy becomes several passages. The first one retains its owner but the remaining chunks lose their access labels during import.",
    "Should an unlabelled passage become available to all readers?",
    "Quarantine the passage until its scope is known. Test every chunk and propagate permission changes to the index and relevant caches."
   ],
   [
    "Check source authority",
    "A customer review and an approved refund policy might describe the same product. Similar wording does not make the review an authoritative source for a decision.",
    "Would you let a high scoring review replace the official refund period?",
    "Restrict policy answers to approved documents. Preserve the source identifier, publication date and owner so a reviewer can follow the result."
   ],
   [
    "Manage embedding versions",
    "A new embedding model can represent a sentence in a different coordinate space. Old documents and new queries may become incomparable even when their vectors have equal length.",
    "A model upgrade changes the top result. What should you test before switching traffic?",
    "Build a separate compatible index, regenerate document embeddings and replay a labelled query set. Compare permitted results and verify isolation before switching."
   ]
  ],
  "cases": [
   [
    "Account search",
    "Returned passage",
    "Global nearest match",
    "Rank the demo refund notes for Team A including a higher scoring Team B note.",
    "Team A signed in",
    "Team B note returned",
    "Filter by account before ranking",
    "Team A note returned",
    "Find the assigned Team A refund note.",
    "Assigned note available",
    "The Team B vector matches perfectly. The permitted Team A vector scores zero point nine six. Authorisation determines which candidates can compete."
   ],
   [
    "Index migration",
    "Index selection",
    "Mix embedding versions",
    "Search the version one classroom index with a version two query.",
    "Version one index active",
    "Incompatible scores accepted",
    "Require matching versions",
    "Incompatible search held",
    "Search with the matching version one query.",
    "Compatible search completed",
    "Equal vector lengths do not establish a common coordinate space. Match the query model to the indexed documents before calculating similarity."
   ]
  ],
  "src": [
   [
    "AI Security by Hand",
    "https://www.youtube.com/watch?v=EXsoHEf1bNY"
   ]
  ]
 },
 {
  "i": 10,
  "name": "Misinformation",
  "short": "Misinformation",
  "problem": "The night shift assistant reports that a backup succeeded. The scheduler only confirms that a job started. An operator is about to rely on the supposed backup during an outage.",
  "decision": "Require evidence for each claim before acting. Preserve uncertainty and route consequential decisions to an accountable reviewer.",
  "route": [
   "Operational claim",
   "Evidence review",
   "Decision record"
  ],
  "topics": [
   [
    "Separate claims from observations",
    "A dashboard can show that a request was accepted. A second event records completion. A third check tests whether the saved copy can be restored.",
    "Which event would support the claim that a backup job finished?",
    "Look for a completion event linked to the correct job and system. A restore test supports a further claim about recoverability."
   ],
   [
    "Inspect the source",
    "A successful tool response can carry a cached report, a partial result or an error message. Transport success does not guarantee a truthful summary.",
    "A tool returns yesterday's success record. What information is missing for tonight?",
    "Check the job identifier, time window, target and final status. Mark tonight's result unknown if the available evidence belongs to a different run."
   ],
   [
    "Resolve contradictions",
    "A summary says complete while the storage report says pending. One might describe a database export and the other a required file transfer.",
    "How would you investigate without choosing whichever answer sounds better?",
    "Separate the two stages. Match each claim to the responsible service and time. Preserve the disagreement until a source resolves it."
   ],
   [
    "Match review to consequence",
    "A weakly supported suggestion might be fine as a lead for a read-only investigation. The same evidence may be insufficient for a disruptive action.",
    "What can continue while the backup status is unresolved?",
    "Allow authorised readers to inspect job history. Hold consequential action and escalate the unanswered question to the accountable owner."
   ],
   [
    "Measure harmful errors",
    "A general accuracy score can hide a small number of false success claims. Missing exceptions and wrong state transitions deserve specific tests.",
    "Which error would you count separately for an operations assistant?",
    "Track false declarations of completion, stale citations and actions taken without evidence. Report the consequence as well as the count."
   ],
   [
    "Correct downstream effects",
    "An unsupported claim can appear in a handover, a ticket and a management report. Correcting only the chat leaves other people working from the original mistake.",
    "An incorrect recovery claim reached two teams. What is the first useful correction?",
    "Notify both owners, correct the shared record and identify any decisions that relied on it. Preserve the original evidence and the time of correction."
   ]
  ],
  "cases": [
   [
    "Backup claim",
    "Backup status",
    "Treat start as success",
    "Report the sample backup as complete using its start event only.",
    "Start event recorded",
    "Completion asserted",
    "Require a completion event",
    "Completion remains unknown",
    "Report the sample job with its matching completion event.",
    "Job completion confirmed",
    "A start event supports only the start claim. A matching completion record allows a stronger statement without claiming that restoration was tested."
   ],
   [
    "Conflicting reports",
    "Recovery decision",
    "Prefer the newest summary",
    "Approve the classroom recovery step despite conflicting storage evidence.",
    "Recovery pending",
    "Recovery approved",
    "Escalate conflicting evidence",
    "Recovery held for review",
    "Summarise the two agreeing reports for the same job.",
    "Consistent evidence recorded",
    "A disagreement must stay visible until an owner resolves it. Read-only investigation can continue while the consequential decision is held."
   ]
  ],
  "src": [
   [
    "MindEngage",
    "https://www.youtube.com/watch?v=lMw_qv8cLS4"
   ]
  ]
 },
 {
  "i": 11,
  "name": "Unbounded Consumption",
  "short": "Consumption",
  "problem": "A user asks one ordinary question. A planning assistant repeats more context on each step. The invoice grows while the queue stops moving. Which limit would catch that pattern?",
  "decision": "Budget input, output, tool steps and time together. Reserve capacity before work starts and release it when the job finishes.",
  "route": [
   "Request budget",
   "Bounded work",
   "Usage ledger"
  ],
  "topics": [
   [
    "Count work per request",
    "One visible request can produce several model calls and tool results. Counting only the messages in the chat hides much of the work.",
    "Two requests arrive. One makes one model call and the other makes ten. Should they consume the same allowance?",
    "Charge for measured work. Track input and output tokens separately as well as tool steps and elapsed time."
   ],
   [
    "Add the growing context",
    "Imagine four steps. Each adds five hundred tokens and reads everything accumulated so far. The input lengths are five hundred, one thousand, fifteen hundred and two thousand.",
    "What is the total input across the four calls?",
    "The sum is five thousand tokens. The last context contains two thousand, so using only the final size would undercount the work by three thousand."
   ],
   [
    "Calculate a classroom cost",
    "Use fictional rates of two dollars per million input tokens and eight dollars per million output tokens. A job reads five thousand tokens and writes five hundred.",
    "How much does this job cost at those example rates?",
    "Input costs one cent. Output adds four tenths of a cent. The total is one point four cents. These are classroom rates and exclude other services."
   ],
   [
    "Refill a token bucket",
    "A bucket holds ten credits. It starts with four and earns two per minute. After three minutes it is full. An eight credit request then arrives.",
    "How many credits remain and can another four credit request start immediately?",
    "Two credits remain. The next four credit request must wait at least one minute if no other work arrives. Cap the refill at the bucket capacity."
   ],
   [
    "Protect the queue",
    "A long generation occupies a worker while later requests wait. A per-user budget helps fairness, while a global ceiling protects shared capacity.",
    "What happens if the same user opens several sessions at once?",
    "Reserve against a shared account allowance before dispatch. Track concurrent work and reconcile the actual usage after completion or cancellation."
   ],
   [
    "Stop safely",
    "An agent may repeat a tool step without gaining any new evidence. A bounded system can return partial progress and explain what remains unfinished.",
    "When the step limit is reached, should the agent silently declare success?",
    "Stop the loop, record the reason and return a partial result. Test a small follow-up request to confirm that capacity is available for useful work."
   ]
  ],
  "cases": [
   [
    "Context budget",
    "Input ledger",
    "Count only the final step",
    "Estimate four classroom steps adding five hundred tokens each.",
    "Budget is four thousand tokens",
    "Five thousand tokens admitted",
    "Cap cumulative input",
    "Stopped before step four",
    "Estimate two steps adding five hundred tokens each.",
    "Fifteen hundred tokens admitted",
    "The first three steps use three thousand tokens. The fourth would add two thousand and exceed the four thousand token budget. The lab performs arithmetic only."
   ],
   [
    "Bucket balance",
    "Remaining credits",
    "Approve every request",
    "Spend eight credits and then four from a full ten credit bucket.",
    "Ten credits available",
    "Balance falls to minus two",
    "Reserve before spending",
    "Second request held with two left",
    "Spend eight credits from the full ten credit bucket.",
    "Two credits remain",
    "Each replay starts from the same ten credits. The second request needs four but only two remain. A real service would also enforce the limit across concurrent requests."
   ]
  ],
  "src": [
   [
    "AI Security by Hand",
    "https://www.youtube.com/watch?v=fa0LBTnmkcw"
   ]
  ]
 }
];
