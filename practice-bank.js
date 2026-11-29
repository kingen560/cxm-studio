// Original practice scenarios and focused recall prompts. References point to underlying course concepts.
export const CASES = [
  {
    "id": "case-v2-01",
    "topic": "cx",
    "skill": "Diagnose",
    "title": "The library's silent payments",
    "case": "A public library replaces desk payments for overdue fees with a QR code. The payment takes 30 seconds for regulars. First-time visitors often scan it twice and some walk away without paying. The dashboard reports faster transactions among completed payments.",
    "prompt": "Explain two plausible mechanisms behind the different responses. Specify evidence that could distinguish them, and propose one change to test.",
    "criteria": [
      "Separate the QR instruction and payment interface from visitors’ responses and later satisfaction.",
      "Connect prior familiarity or confidence to the repeated scans and withdrawals. The completion dashboard excludes people who left.",
      "Compare uncertainty about the process with a plausible technical failure. Observe attempts and ask visitors what they expected to happen.",
      "Test a clearer instruction or an assisted option. Compare total successful payments and users’ reported experiences across visitor groups."
    ],
    "outline": "Separate the QR instruction and payment interface from visitors’ responses and later satisfaction. Connect prior familiarity or confidence to the repeated scans and withdrawals. The completion dashboard excludes people who left. Compare uncertainty about the process with a plausible technical failure. Observe attempts and ask visitors what they expected to happen. Test a clearer instruction or an assisted option. Compare total successful payments and users’ reported experiences across visitor groups.",
    "source": {
      "id": "l12",
      "page": 11
    },
    "concepts": [
      "cx-1",
      "cx-2",
      "cx-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-02",
    "topic": "cx",
    "skill": "Evaluate",
    "title": "Shorter queues at the ferry terminal",
    "case": "A ferry operator replaces its boarding queue with assigned time slots. Average queue time falls from 12 to 6 minutes. Missed sailings rise, and passengers travelling with children report greater anxiety about losing their slot.",
    "prompt": "Assess whether the operator improved customer experience. Recommend whether to keep, modify or reverse the change, and justify what to measure next.",
    "criteria": [
      "Separate waiting time as service performance from anxiety as experience and a later satisfaction judgement.",
      "Explain how an assigned slot changes the stakes of arriving late, particularly for families whose arrival can be less predictable.",
      "Consider actual congestion gains alongside anxiety and the rise in missed sailings. Ask whether the passenger mix or schedule changed.",
      "Justify a modification such as a grace period. Track missed sailings, queue time and experienced uncertainty together."
    ],
    "outline": "Separate waiting time as service performance from anxiety as experience and a later satisfaction judgement. Explain how an assigned slot changes the stakes of arriving late, particularly for families whose arrival can be less predictable. Consider actual congestion gains alongside anxiety and the rise in missed sailings. Ask whether the passenger mix or schedule changed. Justify a modification such as a grace period. Track missed sailings, queue time and experienced uncertainty together.",
    "source": {
      "id": "l12",
      "page": 12
    },
    "concepts": [
      "cx-1",
      "cx-2",
      "cx-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-03",
    "topic": "centric",
    "skill": "Diagnose",
    "title": "The grant application maze",
    "case": "A regional business agency requires three teams to approve small grants. Each team meets its processing target, but applicants repeatedly resubmit the same documents. The portal and caseworkers use different definitions of a complete application.",
    "prompt": "Diagnose why good local performance can coexist with a poor journey. Identify which changes require joint ownership and what trade-off the agency should manage.",
    "criteria": [
      "Distinguish an organisational barrier from an individual employee's performance.",
      "Connect local targets, siloed ownership and inconsistent rules to the duplicated work applicants face.",
      "Compare revising the shared rule with shifting all decisions to one team. Consider expertise and auditability.",
      "Pilot one shared checklist and accountable journey owner. Measure repeat requests, time to decision and decision accuracy."
    ],
    "outline": "Distinguish an organisational barrier from an individual employee's performance. Connect local targets, siloed ownership and inconsistent rules to the duplicated work applicants face. Compare revising the shared rule with shifting all decisions to one team. Consider expertise and auditability. Pilot one shared checklist and accountable journey owner. Measure repeat requests, time to decision and decision accuracy.",
    "source": {
      "id": "l12",
      "page": 20
    },
    "concepts": [
      "centric-1",
      "centric-2",
      "centric-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-04",
    "topic": "centric",
    "skill": "Design",
    "title": "Designing a business account",
    "case": "A credit union plans one tool for sole traders and companies with finance teams. Sole traders struggle to predict cash needs; larger firms mostly want approval controls. The budget will fund one workflow this quarter.",
    "prompt": "Choose an initial customer group. Design a workflow around a concrete customer task, justify the group you defer and identify evidence that could change your decision.",
    "criteria": [
      "Explain customer centricity in terms of a chosen group and needs. Show how leadership and metrics support that choice.",
      "Translate either cash prediction or approval control into a clear workflow with a specific customer outcome.",
      "Compare reach, depth of benefit and opportunity cost. Explain the risk of assuming the two groups have the same task.",
      "Set a pilot measure tied to the chosen task and a threshold for revisiting the decision."
    ],
    "outline": "Explain customer centricity in terms of a chosen group and needs. Show how leadership and metrics support that choice. Translate either cash prediction or approval control into a clear workflow with a specific customer outcome. Compare reach, depth of benefit and opportunity cost. Explain the risk of assuming the two groups have the same task. Set a pilot measure tied to the chosen task and a threshold for revisiting the decision.",
    "source": {
      "id": "l12",
      "page": 23
    },
    "concepts": [
      "centric-1",
      "centric-2",
      "centric-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-05",
    "topic": "participation",
    "skill": "Evaluate",
    "title": "Who should build the training plan?",
    "case": "A job centre offers two versions of a retraining planner. One gives applicants a ready-made plan. The other asks them to arrange modules themselves. Applicants who complete the second version often speak positively about the plan, but many never finish it.",
    "prompt": "Evaluate the evidence for giving applicants the design work. Recommend who should be offered each option and specify a fair test.",
    "criteria": [
      "Separate value attached to one's contribution from effort, successful completion and blame for a poor outcome.",
      "Explain what the positive responses from completers tell you and how non-completers change the interpretation.",
      "Compare an effort effect with prior motivation or confidence. Avoid inferring a causal benefit from completers’ responses alone.",
      "Test guided choice against a ready-made version and measure completion, perceived value and continued use."
    ],
    "outline": "Separate value attached to one's contribution from effort, successful completion and blame for a poor outcome. Explain what the positive responses from completers tell you and how non-completers change the interpretation. Compare an effort effect with prior motivation or confidence. Avoid inferring a causal benefit from completers’ responses alone. Test guided choice against a ready-made version and measure completion, perceived value and continued use.",
    "source": {
      "id": "l12",
      "page": 25
    },
    "concepts": [
      "participation-1",
      "participation-2",
      "participation-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-06",
    "topic": "participation",
    "skill": "Design",
    "title": "Volunteers configure a rota",
    "case": "A charity asks volunteers to build their own roster. Experienced volunteers like choosing shifts. New recruits struggle with the rules and blame the organiser when their selections are rejected.",
    "prompt": "Redesign the contribution volunteers make. Explain where you would leave control with them, where you would provide help and how you would evaluate the result.",
    "criteria": [
      "Explain the condition of successful completion and distinguish valuation from attribution of responsibility.",
      "Link rejection and rule ambiguity to effort and blame. Preserve meaningful choice where volunteers value it.",
      "Discuss the trade-off between ownership and workload, and whether one path can serve both groups.",
      "Test a guided route with a visible rule check and an opt-out. Measure successful completion and perceived control."
    ],
    "outline": "Explain the condition of successful completion and distinguish valuation from attribution of responsibility. Link rejection and rule ambiguity to effort and blame. Preserve meaningful choice where volunteers value it. Discuss the trade-off between ownership and workload, and whether one path can serve both groups. Test a guided route with a visible rule check and an opt-out. Measure successful completion and perceived control.",
    "source": {
      "id": "l12",
      "page": 25
    },
    "concepts": [
      "participation-1",
      "participation-2",
      "participation-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-07",
    "topic": "journey",
    "skill": "Diagnose",
    "title": "A parking permit that starts twice",
    "case": "A university issues parking permits online. New students receive confirmation, then must validate a plate at a kiosk run by a contractor. The confirmation says access is active. Security reports a spike in denied entries during orientation.",
    "prompt": "Map the critical transitions and explain where the failure is produced. Assign each repair to an actor and propose evidence that would verify your diagnosis.",
    "criteria": [
      "Distinguish the customer journey from a single touchpoint and control from influence.",
      "Map confirmation, kiosk validation and gate access. Connect the contradictory message to the likely failure.",
      "Check whether denials are due to missed validation, contractor sync delays or incorrect plates.",
      "Compare time-stamped records and student accounts, then prioritise a repair with clear ownership."
    ],
    "outline": "Distinguish the customer journey from a single touchpoint and control from influence. Map confirmation, kiosk validation and gate access. Connect the contradictory message to the likely failure. Check whether denials are due to missed validation, contractor sync delays or incorrect plates. Compare time-stamped records and student accounts, then prioritise a repair with clear ownership.",
    "source": {
      "id": "l12",
      "page": 34
    },
    "concepts": [
      "journey-1",
      "journey-2",
      "journey-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-08",
    "topic": "journey",
    "skill": "Design",
    "title": "Moving a prescription between branches",
    "case": "A pharmacy chain allows customers to request collection at a different branch. The request appears complete in the app, but the destination branch sometimes lacks the stock or the transfer record. The app team cannot change the external stock feed this quarter.",
    "prompt": "Design a workable handover under the stated constraint. Specify what the customer should see, what each actor should do and how success would be judged.",
    "criteria": [
      "Explain channel transitions and which parts are within the chain’s direct control.",
      "Use the app, origin branch, stock feed and destination branch to describe the handover and the ownership of exceptions.",
      "Discuss the risks of accepting every request immediately versus waiting for stock verification.",
      "Test a pending/confirmed status and an exception owner. Track failed collections and resolution time."
    ],
    "outline": "Explain channel transitions and which parts are within the chain’s direct control. Use the app, origin branch, stock feed and destination branch to describe the handover and the ownership of exceptions. Discuss the risks of accepting every request immediately versus waiting for stock verification. Test a pending/confirmed status and an exception owner. Track failed collections and resolution time.",
    "source": {
      "id": "l12",
      "page": 86
    },
    "concepts": [
      "journey-1",
      "journey-2",
      "journey-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-09",
    "topic": "tools",
    "skill": "Evaluate",
    "title": "Long waits that logs cannot explain",
    "case": "A careers centre's system records every appointment start time. The median delay is two minutes, but interviews mention feeling forgotten. Some appointments are remote and some take place in a shared waiting room.",
    "prompt": "Compare two methods you could use to investigate the discrepancy. Choose a sequence and explain what the resulting evidence could support.",
    "criteria": [
      "Distinguish reported experience, observed service behaviour and an inference about cause.",
      "Explain why start timestamps miss status signals and how an observation or test visit could reveal the difference across channels.",
      "Compare what a journey map, observation or blueprint can reveal. Explain why each has limits without other data.",
      "Propose a feasible sampling sequence and specify what would count as evidence for a change."
    ],
    "outline": "Distinguish reported experience, observed service behaviour and an inference about cause. Explain why start timestamps miss status signals and how an observation or test visit could reveal the difference across channels. Compare what a journey map, observation or blueprint can reveal. Explain why each has limits without other data. Propose a feasible sampling sequence and specify what would count as evidence for a change.",
    "source": {
      "id": "l12",
      "page": 43
    },
    "concepts": [
      "tools-1",
      "tools-2",
      "tools-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-10",
    "topic": "tools",
    "skill": "Design",
    "title": "An arena loses accessible bookings",
    "case": "An arena's seating tool shows accessible seats as available. Some patrons reach the payment screen and leave. Staff say the process is easy because test accounts complete bookings.",
    "prompt": "Design an investigation that identifies where the difficulty occurs and what patrons experience. Specify what you would record and how you would avoid overinterpreting the findings.",
    "criteria": [
      "State which evidence is observed, reported and inferred.",
      "Follow real booking steps, including companion seating or assistance, and connect observed failures to the case’s conditions.",
      "Explain how test accounts, analytics and interviews could each miss different problems. Address the risk of sampling only successful users.",
      "Combine observed booking attempts with participant reports and trace one reproducible failure back to the delivery process."
    ],
    "outline": "State which evidence is observed, reported and inferred. Follow real booking steps, including companion seating or assistance, and connect observed failures to the case’s conditions. Explain how test accounts, analytics and interviews could each miss different problems. Address the risk of sampling only successful users. Combine observed booking attempts with participant reports and trace one reproducible failure back to the delivery process.",
    "source": {
      "id": "l12",
      "page": 104
    },
    "concepts": [
      "tools-1",
      "tools-2",
      "tools-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-11",
    "topic": "recovery",
    "skill": "Diagnose",
    "title": "A class cancelled after work",
    "case": "A community college cancels a paid evening workshop by text 20 minutes before it starts. Its automatic refund works, but complaints focus on travel already undertaken and uncertainty about whether a later class will run.",
    "prompt": "Explain why a working refund may leave part of the failure unresolved. Map the recovery journey and recommend what the college should learn before changing its response.",
    "criteria": [
      "Distinguish contractual compensation, interpersonal treatment and involvement in the recovery process.",
      "Use the cancelled journey, travel and uncertainty to explain needs before, during and after recovery.",
      "Treat different preferences as situational. Compare refunds, confirmed rebooking and individual accommodation.",
      "Test a direct rebooking option with confirmation. Check whether customers receive and can use their chosen remedy."
    ],
    "outline": "Distinguish contractual compensation, interpersonal treatment and involvement in the recovery process. Use the cancelled journey, travel and uncertainty to explain needs before, during and after recovery. Treat different preferences as situational. Compare refunds, confirmed rebooking and individual accommodation. Test a direct rebooking option with confirmation. Check whether customers receive and can use their chosen remedy.",
    "source": {
      "id": "l12",
      "page": 54
    },
    "concepts": [
      "recovery-1",
      "recovery-2",
      "recovery-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-12",
    "topic": "recovery",
    "skill": "Design",
    "title": "A missing accessibility arrangement",
    "case": "A cinema promises captions for a screening but discovers the caption file is unavailable after viewers arrive. A replacement screening is possible in two days. Staff can issue refunds immediately and offer a private conversation.",
    "prompt": "Design a recovery process that gives staff room to meet different needs. Explain how you would allocate scarce seats and follow up on the promised remedy.",
    "criteria": [
      "Use the three recovery preference types and explain why the timing of the response matters.",
      "Connect the refund, accessible rebooking and choice about contact to customer needs in the scenario.",
      "Discuss consistency and fairness if the replacement screening has limited seats. Avoid treating one remedy as universally suitable.",
      "Define what staff can offer immediately and verify that captions and bookings work at the replacement screening."
    ],
    "outline": "Use the three recovery preference types and explain why the timing of the response matters. Connect the refund, accessible rebooking and choice about contact to customer needs in the scenario. Discuss consistency and fairness if the replacement screening has limited seats. Avoid treating one remedy as universally suitable. Define what staff can offer immediately and verify that captions and bookings work at the replacement screening.",
    "source": {
      "id": "l12",
      "page": 58
    },
    "concepts": [
      "recovery-1",
      "recovery-2",
      "recovery-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-13",
    "topic": "climate",
    "skill": "Diagnose",
    "title": "The repair counter's returning customers",
    "case": "At two locations of a repair chain, staff use the same diagnostic software. One team gets protected time for complicated repairs and discusses repeat problems weekly. The other is evaluated on how many jobs it closes. Its repeat visits are higher.",
    "prompt": "Explain how service climate could contribute to the difference. Distinguish it from differences in customer mix or resources and propose a way to test your explanation.",
    "criteria": [
      "Define service climate as employees’ shared perceptions of service priorities, support and rewards.",
      "Connect time, routines and closure targets to employees’ ability to investigate repeat failures.",
      "Consider customer mix, technical resources and workload as alternative explanations. Collect evidence of shared perceptions.",
      "Compare repeat repair rates and perceived support after a process change, controlling for repair type where feasible."
    ],
    "outline": "Define service climate as employees’ shared perceptions of service priorities, support and rewards. Connect time, routines and closure targets to employees’ ability to investigate repeat failures. Consider customer mix, technical resources and workload as alternative explanations. Collect evidence of shared perceptions. Compare repeat repair rates and perceived support after a process change, controlling for repair type where feasible.",
    "source": {
      "id": "l12",
      "page": 63
    },
    "concepts": [
      "climate-1",
      "climate-2",
      "climate-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-14",
    "topic": "climate",
    "skill": "Evaluate",
    "title": "Adaptation at a festival help desk",
    "case": "At a festival, managers ask staff to solve access problems flexibly. Staff can explain policies differently but need a supervisor to change tickets. Survey responses praise friendliness, while unresolved access issues remain frequent.",
    "prompt": "Evaluate two ways to support adaptation. Explain which changes require discretion over the service itself and how to protect consistency.",
    "criteria": [
      "Distinguish adapting behaviour from adapting the offering. Explain why a statement from managers may differ from employees’ experience of support.",
      "Connect friendly explanations and unresolved issues to the different types of adaptation.",
      "Compare delegated ticket changes with central approval. Consider fairness and operational constraints.",
      "Recommend bounded discretion and track both resolutions and consistency across similar requests."
    ],
    "outline": "Distinguish adapting behaviour from adapting the offering. Explain why a statement from managers may differ from employees’ experience of support. Connect friendly explanations and unresolved issues to the different types of adaptation. Compare delegated ticket changes with central approval. Consider fairness and operational constraints. Recommend bounded discretion and track both resolutions and consistency across similar requests.",
    "source": {
      "id": "l12",
      "page": 64
    },
    "concepts": [
      "climate-1",
      "climate-2",
      "climate-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-15",
    "topic": "outside",
    "skill": "Evaluate",
    "title": "A subscription dashboard with a blind spot",
    "case": "A bike subscription's satisfaction survey reaches only people who recently unlocked a bike. The average score rises, while renewals decline following a network redesign.",
    "prompt": "Evaluate management's claim that the redesign improved the service. Specify what counts as evidence from the customer's perspective and how to interpret conflicting measures.",
    "criteria": [
      "Distinguish satisfaction from loyalty and explain the outside-in perspective.",
      "Identify the sampling bias and connect changed coverage to plausible problems for people no longer unlocking bikes.",
      "Compare experience-related causes with price, seasonality or changed alternatives. Explain what each measure can show.",
      "Sample active, inactive and departing subscribers. Link their accounts to availability and renewal behaviour before judging the redesign."
    ],
    "outline": "Distinguish satisfaction from loyalty and explain the outside-in perspective. Identify the sampling bias and connect changed coverage to plausible problems for people no longer unlocking bikes. Compare experience-related causes with price, seasonality or changed alternatives. Explain what each measure can show. Sample active, inactive and departing subscribers. Link their accounts to availability and renewal behaviour before judging the redesign.",
    "source": {
      "id": "l12",
      "page": 68
    },
    "concepts": [
      "outside-1",
      "outside-2",
      "outside-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-16",
    "topic": "outside",
    "skill": "Synthesize",
    "title": "A benefits portal for independent workers",
    "case": "A benefits provider integrates claims into one portal. Management calls it a success because processing costs decline. Few independent workers submit the optional follow-up claim that would reimburse childcare.",
    "prompt": "Write a recommendation that combines a customer perspective with journey analysis. Decide which part of the new service to change first and how to judge its effect.",
    "criteria": [
      "Explain why internal savings and customer value are different observations. Connect outside-in to stages of the claims journey.",
      "Locate the missing follow-up in the journey. Examine awareness, timing and evidence requirements before assigning a cause.",
      "Compare a reminder with reducing proof requirements, considering administrative cost and legitimate verification needs.",
      "Choose a first test with measures for eligible uptake, successful reimbursement and processing effort."
    ],
    "outline": "Explain why internal savings and customer value are different observations. Connect outside-in to stages of the claims journey. Locate the missing follow-up in the journey. Examine awareness, timing and evidence requirements before assigning a cause. Compare a reminder with reducing proof requirements, considering administrative cost and legitimate verification needs. Choose a first test with measures for eligible uptake, successful reimbursement and processing effort.",
    "source": {
      "id": "l12",
      "page": 67
    },
    "concepts": [
      "outside-1",
      "outside-2",
      "outside-3",
      "journey-1"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-17",
    "topic": "sustainability",
    "skill": "Evaluate",
    "title": "Reusable cups across campus",
    "case": "A campus café begins a deposit scheme for reusable cups. Cup return rates are 80%, but some customers return cups by a separate trip and washing runs are smaller than expected.",
    "prompt": "Assess whether the scheme is achieving its environmental aim. Explain how social accessibility and financial viability affect your recommendation.",
    "criteria": [
      "Distinguish uptake from environmental performance and identify the environmental, social and financial dimensions.",
      "Include washing, additional travel, avoided disposable cups and the concern about users who cannot easily return cups.",
      "Compare the scheme with a defensible baseline. Explain why return rate alone cannot establish impact.",
      "Recommend a scoped comparison and a change such as common drop-off points, then name the outcomes to track."
    ],
    "outline": "Distinguish uptake from environmental performance and identify the environmental, social and financial dimensions. Include washing, additional travel, avoided disposable cups and the concern about users who cannot easily return cups. Compare the scheme with a defensible baseline. Explain why return rate alone cannot establish impact. Recommend a scoped comparison and a change such as common drop-off points, then name the outcomes to track.",
    "source": {
      "id": "l12",
      "page": 73
    },
    "concepts": [
      "sustainability-1",
      "sustainability-2",
      "sustainability-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-18",
    "topic": "sustainability",
    "skill": "Synthesize",
    "title": "Repair membership at an outdoor retailer",
    "case": "An outdoor retailer includes repairs in a membership. Some garments stay in use longer. Members also receive monthly purchase vouchers, and the company's units sold per member rise.",
    "prompt": "Recommend how to redesign and evaluate the membership. Explain what evidence would show genuine lifetime extension and where incentives might undermine it.",
    "criteria": [
      "Separate intended impact from effects in use. Link financial incentives to customer behaviour and experience.",
      "Use repair lifetime, membership incentives and increased sales as distinct observations. State which outcomes are still unknown.",
      "Compare substitution for new purchases with spending that would have occurred anyway, plus rebound or extra purchases.",
      "Propose a comparison period or pilot without vouchers and measure garment life, new purchases and repair costs."
    ],
    "outline": "Separate intended impact from effects in use. Link financial incentives to customer behaviour and experience. Use repair lifetime, membership incentives and increased sales as distinct observations. State which outcomes are still unknown. Compare substitution for new purchases with spending that would have occurred anyway, plus rebound or extra purchases. Propose a comparison period or pilot without vouchers and measure garment life, new purchases and repair costs.",
    "source": {
      "id": "l12",
      "page": 75
    },
    "concepts": [
      "sustainability-1",
      "sustainability-2",
      "sustainability-3",
      "outside-1"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-19",
    "topic": "digital",
    "skill": "Evaluate",
    "title": "Voice kiosks at a rail station",
    "case": "A rail operator pilots voice kiosks for ticket changes. They resolve simple changes faster, but recognition errors and privacy complaints are common when the station is crowded.",
    "prompt": "Compare voice self-service with staff assistance and a hybrid design. Recommend where to use each option and explain how to evaluate them.",
    "criteria": [
      "Explain why task and context influence the suitability of a digital interface and when a human handover adds value.",
      "Use speed for routine requests, failures in noise and privacy concerns when comparing options.",
      "Consider accessibility, error recovery and the cost of staffed service. State conditions in which the ranking could reverse.",
      "Pilot by task and time period. Track completion, repeat effort, time and customer confidence."
    ],
    "outline": "Explain why task and context influence the suitability of a digital interface and when a human handover adds value. Use speed for routine requests, failures in noise and privacy concerns when comparing options. Consider accessibility, error recovery and the cost of staffed service. State conditions in which the ranking could reverse. Pilot by task and time period. Track completion, repeat effort, time and customer confidence.",
    "source": {
      "id": "l12",
      "page": 102
    },
    "concepts": [
      "digital-1",
      "digital-2",
      "digital-3"
    ],
    "difficulty": "Advanced",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-20",
    "topic": "digital",
    "skill": "Design",
    "title": "Automatic substitutions in an office service",
    "case": "An office supply platform proposes an AI agent that automatically selects equivalent products when stock is low. Procurement staff worry that the suggested products may breach internal compatibility rules.",
    "prompt": "Design the approval and recovery interaction. Specify what the user sees, what the agent can act on and how you would test the design.",
    "criteria": [
      "Explain context-dependent design, how control affects interaction and where escalation is warranted.",
      "Connect compatibility constraints to why substitutions differ in risk. Describe what the approval screen needs to explain.",
      "Compare automation for verified equivalents with approval or escalation for ambiguous items. Consider additional effort and costs of mistakes.",
      "Prototype a low-risk and high-risk substitution. Test whether people understand, correct or reverse the action."
    ],
    "outline": "Explain context-dependent design, how control affects interaction and where escalation is warranted. Connect compatibility constraints to why substitutions differ in risk. Describe what the approval screen needs to explain. Compare automation for verified equivalents with approval or escalation for ambiguous items. Consider additional effort and costs of mistakes. Prototype a low-risk and high-risk substitution. Test whether people understand, correct or reverse the action.",
    "source": {
      "id": "l12",
      "page": 103
    },
    "concepts": [
      "digital-1",
      "digital-2",
      "digital-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 40,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-21",
    "topic": "b2b",
    "skill": "Diagnose",
    "title": "A predictable bill with an unpredictable workload",
    "case": "A commercial refrigeration supplier replaces per-visit billing with a fixed service subscription. Clients expect fewer interruptions, but the contract guarantees only a response within 24 hours. Field teams are carrying more emergency work.",
    "prompt": "Diagnose the gap between expectations and contracted responsibility. Explain why client value and supplier profitability could move in different directions.",
    "criteria": [
      "Distinguish product support from taking responsibility for customer operations, and explain value-in-use.",
      "Connect fixed billing and response promises to expectations of reliable refrigeration and to emergency workload.",
      "Compare poor expectation setting with pricing, operational capability or customer selection. Explain what each predicts.",
      "Recommend clarifying scope and collecting service cost, downtime and renewal data before changing the promise."
    ],
    "outline": "Distinguish product support from taking responsibility for customer operations, and explain value-in-use. Connect fixed billing and response promises to expectations of reliable refrigeration and to emergency workload. Compare poor expectation setting with pricing, operational capability or customer selection. Explain what each predicts. Recommend clarifying scope and collecting service cost, downtime and renewal data before changing the promise.",
    "source": {
      "id": "l12",
      "page": 88
    },
    "concepts": [
      "b2b-1",
      "b2b-2",
      "b2b-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-22",
    "topic": "b2b",
    "skill": "Synthesize",
    "title": "Leasing commercial kitchen equipment",
    "case": "A supplier wants to lease equipment to small kitchens with preventive maintenance included. Large kitchen chains request a guaranteed service window instead. A pilot route can serve only one region and the supplier has limited spare parts.",
    "prompt": "Recommend a pilot offer and target customer segment. Explain how the supplier’s responsibilities, operations and measures must change.",
    "criteria": [
      "Distinguish product-related and operations-related services. Connect the chosen offer to segment needs and value-in-use.",
      "Use regional capacity and spare-parts limits to specify what can be promised credibly.",
      "Compare fixed leasing revenue with exposure to emergency repair and promise failures. Justify the rejected offer.",
      "Set operating and financial criteria for extending or ending the pilot."
    ],
    "outline": "Distinguish product-related and operations-related services. Connect the chosen offer to segment needs and value-in-use. Use regional capacity and spare-parts limits to specify what can be promised credibly. Compare fixed leasing revenue with exposure to emergency repair and promise failures. Justify the rejected offer. Set operating and financial criteria for extending or ending the pilot.",
    "source": {
      "id": "l12",
      "page": 94
    },
    "concepts": [
      "b2b-1",
      "b2b-2",
      "b2b-3"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-23",
    "topic": "workshop",
    "skill": "Diagnose",
    "title": "No-show reminders that move demand",
    "case": "A municipal advice centre starts sending reminders. No-shows fall, but customers trade appointments informally, walk-ins rise and a new queue forms in the morning. Staff suggest increasing the number of reminders.",
    "prompt": "Use Cynefin to justify an investigative approach. Explain two possible mechanisms and say what observations could change your diagnosis.",
    "criteria": [
      "Distinguish a complicated causal mechanism from a complex pattern involving adaptation and feedback.",
      "Relate appointment trading and walk-ins to the new queue. Separate observations from the explanation.",
      "Explain when a stabilised scheduling pattern might support analysis, versus when an exploratory intervention is justified.",
      "Propose a small test and define useful evidence about demand shifting rather than merely reducing one count."
    ],
    "outline": "Distinguish a complicated causal mechanism from a complex pattern involving adaptation and feedback. Relate appointment trading and walk-ins to the new queue. Separate observations from the explanation. Explain when a stabilised scheduling pattern might support analysis, versus when an exploratory intervention is justified. Propose a small test and define useful evidence about demand shifting rather than merely reducing one count.",
    "source": {
      "id": "l12",
      "page": 106
    },
    "concepts": [
      "workshop-1",
      "workshop-2",
      "workshop-3"
    ],
    "difficulty": "Intermediate",
    "minutes": 35,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-24",
    "topic": "workshop",
    "skill": "Synthesize",
    "title": "A community hub redesign",
    "case": "A hub plans to extend evening hours because comments online are positive. Interviews with regular users describe good experiences, but bookings after 7 p.m. often go unused. Staff suspect different things on different days.",
    "prompt": "Integrate evidence about different modes of experience with a provisional Cynefin diagnosis. Design a small test and explain what would make you change course.",
    "criteria": [
      "Distinguish anticipated, lived and retrospective or vicarious reports. Explain the provisional problem domain.",
      "Link online enthusiasm, interviews and unused bookings to the distinct things they can tell you.",
      "Compare a known operational friction with patterns that emerge from interacting schedules, transport and staffing.",
      "Run a bounded trial and record who actually attends, what they report and when observed use changes."
    ],
    "outline": "Distinguish anticipated, lived and retrospective or vicarious reports. Explain the provisional problem domain. Link online enthusiasm, interviews and unused bookings to the distinct things they can tell you. Compare a known operational friction with patterns that emerge from interacting schedules, transport and staffing. Run a bounded trial and record who actually attends, what they report and when observed use changes.",
    "source": {
      "id": "l12",
      "page": 104
    },
    "concepts": [
      "workshop-1",
      "workshop-2",
      "workshop-3"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-25",
    "topic": "cx",
    "skill": "Synthesize",
    "title": "One hospital, two information systems",
    "case": "A hospital opens a waiting-time screen for walk-in blood tests. Some patients find it reassuring. Others leave when their displayed time increases. Staff say the clock is accurate, but a follow-up survey is sent only to people who complete their test.",
    "prompt": "Integrate customer context and measurement to assess the screen. Recommend a change and give a design for measuring its effects.",
    "criteria": [
      "Explain stimuli and responses, then use an outside-in perspective to widen the evidence beyond accuracy.",
      "Connect changing estimates and patient goals to reassurance or anxiety. Identify why completion-only surveys omit important perspectives.",
      "Compare uncertainty about timing with real delay and a changing patient mix. Discuss the limits of the available evidence.",
      "Test an explanation for changing estimates and collect completion, abandonment and experience measures from multiple groups."
    ],
    "outline": "Explain stimuli and responses, then use an outside-in perspective to widen the evidence beyond accuracy. Connect changing estimates and patient goals to reassurance or anxiety. Identify why completion-only surveys omit important perspectives. Compare uncertainty about timing with real delay and a changing patient mix. Discuss the limits of the available evidence. Test an explanation for changing estimates and collect completion, abandonment and experience measures from multiple groups.",
    "source": {
      "id": "l12",
      "page": 11
    },
    "concepts": [
      "cx-1",
      "cx-2",
      "cx-3",
      "outside-1",
      "outside-3"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-26",
    "topic": "centric",
    "skill": "Synthesize",
    "title": "One form for every repair",
    "case": "A housing cooperative builds a self-service repair form. Tenants can attach detailed recordings, but the maintenance team is rewarded for clearing tickets quickly. Repeat requests rise in buildings with intermittent faults.",
    "prompt": "Combine customer centricity and service climate to recommend an operating change. Explain how you would test whether the change improves outcomes.",
    "criteria": [
      "Distinguish organisational ownership and incentives from employees’ shared perceptions about what is supported.",
      "Connect the detailed form and incentives to handling recurring faults. Explain what useful tenant input needs after collection.",
      "Compare misaligned priorities with technical difficulty or missing staff capability. Consider the cost of keeping tickets open longer.",
      "Give one team follow-up responsibility for repeated faults. Track recurrence and repairs resolved, with resource and tenant-experience measures."
    ],
    "outline": "Distinguish organisational ownership and incentives from employees’ shared perceptions about what is supported. Connect the detailed form and incentives to handling recurring faults. Explain what useful tenant input needs after collection. Compare misaligned priorities with technical difficulty or missing staff capability. Consider the cost of keeping tickets open longer. Give one team follow-up responsibility for repeated faults. Track recurrence and repairs resolved, with resource and tenant-experience measures.",
    "source": {
      "id": "l12",
      "page": 18
    },
    "concepts": [
      "centric-1",
      "centric-2",
      "centric-3",
      "climate-1",
      "climate-2"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-27",
    "topic": "digital",
    "skill": "Synthesize",
    "title": "A booking assistant loses special requests",
    "case": "A museum adds an automated booking assistant to help schools organise trips. It books dates quickly, but requests for quiet entry are not passed to visitor staff. Confirmation emails say the visit is ready.",
    "prompt": "Integrate digital interaction, journey design and service climate. Recommend one change across the handover and a way to evaluate it.",
    "criteria": [
      "Explain the boundary of automation, the channel transition and the support staff need to act.",
      "Connect the lost quiet-entry request, confirmation and frontline work to one causal account.",
      "Compare changing the form with changing ownership and staff discretion. Consider how to spot remaining exceptions.",
      "Prototype a visible pending request and a staff confirmation loop. Track fulfilled arrangements, effort and school feedback."
    ],
    "outline": "Explain the boundary of automation, the channel transition and the support staff need to act. Connect the lost quiet-entry request, confirmation and frontline work to one causal account. Compare changing the form with changing ownership and staff discretion. Consider how to spot remaining exceptions. Prototype a visible pending request and a staff confirmation loop. Track fulfilled arrangements, effort and school feedback.",
    "source": {
      "id": "l12",
      "page": 86
    },
    "concepts": [
      "digital-1",
      "digital-2",
      "digital-3",
      "journey-3",
      "climate-2"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  },
  {
    "id": "case-v2-28",
    "topic": "recovery",
    "skill": "Synthesize",
    "title": "A billing fix that changes the customer journey",
    "case": "A co-working provider accidentally bills former members. Payments are reversed in two days, but some people receive automatic late-payment notices after the refund. The provider measures success by refund speed.",
    "prompt": "Use service recovery and journey analysis to recommend a fix. Explain evidence that the recovery has genuinely ended for customers.",
    "criteria": [
      "Separate payment compensation from the full recovery journey and from follow-up communications.",
      "Connect the reversals and notices across teams to a renewed failure and uncertainty about account closure.",
      "Compare suppressing notices with reconciling data at the source. Discuss errors each intervention could introduce.",
      "Name the owner of closure and test account reconciliation, confirmation and repeat contacts alongside refund time."
    ],
    "outline": "Separate payment compensation from the full recovery journey and from follow-up communications. Connect the reversals and notices across teams to a renewed failure and uncertainty about account closure. Compare suppressing notices with reconciling data at the source. Discuss errors each intervention could introduce. Name the owner of closure and test account reconciliation, confirmation and repeat contacts alongside refund time.",
    "source": {
      "id": "l12",
      "page": 48
    },
    "concepts": [
      "recovery-1",
      "recovery-2",
      "recovery-3",
      "journey-1",
      "journey-2"
    ],
    "difficulty": "Advanced",
    "minutes": 50,
    "origin": "Original practice case"
  }
];

export const CARD_PROMPTS = {
  "cx-1": [
    "What is an experience stimulus?",
    "A cue the customer encounters, such as a message, interface, staff action or physical environment.",
    "A clinic adds an animated arrow to its check-in screen. Which part is the stimulus?",
    "The animated arrow is the stimulus. Confusion or relief would be a customer response."
  ],
  "cx-2": [
    "Why can two people react differently to the same service cue?",
    "Their goals, expectations, past experience or immediate circumstances can differ.",
    "A four-minute security check is routine for one traveller and alarming for another. What context detail would you ask about first?",
    "Ask how close each traveller is to departure. The same delay has different consequences when time is tight."
  ],
  "cx-3": [
    "How does customer experience differ from a satisfaction judgement?",
    "Experience covers responses during or around an encounter. Satisfaction evaluates how well the encounter met an expectation or need.",
    "Someone enjoys a lively shop but later feels it fell short because a purchase was unavailable. Which observation is satisfaction?",
    "The later judgement that the visit fell short. Enjoying the atmosphere describes part of the experience."
  ],
  "centric-1": [
    "Name one structural barrier to putting the customer first.",
    "Silos can make each unit improve its own target while leaving nobody responsible for the journey as a whole.",
    "Three teams resolve their own portion of a complaint, but the customer has to coordinate all three. What organisational barrier best fits?",
    "Fragmented ownership. Local task completion leaves the overall outcome unowned."
  ],
  "centric-2": [
    "What makes a metric useful for implementing customer centricity?",
    "It ties accountable teams to a meaningful customer outcome they can influence.",
    "A help desk tracks calls per hour. What single metric would reveal whether customers get a lasting fix?",
    "Repeat contact for the same issue, or first-contact resolution checked against repeat contact."
  ],
  "centric-3": [
    "Why can a customer-centric service deliberately focus on one group?",
    "Different groups have different needs. Focusing makes it possible to design and allocate resources around a defined outcome.",
    "A meal service can either simplify ordering for repeat users or add support for first-time users. What should it compare before choosing?",
    "The importance and prevalence of each group's unmet task and the likely benefit of investing in it."
  ],
  "participation-1": [
    "What condition matters for effort to raise the value someone places on what they made?",
    "They need to complete the task successfully. More effort alone need not increase valuation.",
    "A user spends half an hour configuring a workspace but the setup fails to save. Why might the effort fail to increase their valuation?",
    "There is no successfully completed result for the user to value."
  ],
  "participation-2": [
    "What pattern of credit and blame describes self-serving bias?",
    "People may credit their own effort or ability for success and attribute failure to external causes.",
    "A traveller says a smooth itinerary was their planning skill but a poor itinerary was the booking tool's fault. What mechanism fits?",
    "Self-serving attribution of success to oneself and failure to the external tool."
  ],
  "participation-3": [
    "What should a firm compare before making customers do part of the work?",
    "The value of control or participation against the customer's time, effort and risk of failure.",
    "A volunteer app could require everyone to build a weekly rota. What single feature would protect people who want less involvement?",
    "Offer a usable default rota with an opt-in to customise it."
  ],
  "journey-1": [
    "Why study the whole journey when one touchpoint scores well?",
    "Earlier and later events can shape the overall experience even when that encounter works well.",
    "A booking website works smoothly, but customers are repeatedly refused entry at the venue. Which part of the journey needs evidence first?",
    "The transition from booking confirmation to admission."
  ],
  "journey-2": [
    "What distinguishes a controllable touchpoint from one the firm can influence?",
    "The firm can directly change its own touchpoint. An external actor retains decisions or actions in a touchpoint the firm only influences.",
    "An airline cannot change a railway operator's timetable. What can it still control for passengers connecting by train?",
    "Its own connection guidance, alerts and the options it offers when connections fail."
  ],
  "journey-3": [
    "What is a sign of a broken channel handover?",
    "Information or responsibility is lost when the customer changes channel, forcing work to be repeated or left unresolved.",
    "A customer enters their details online and is asked for all of them again at the branch. What should be investigated first?",
    "Whether the branch can retrieve the case, and where authorised information stops travelling."
  ],
  "tools-1": [
    "What can mystery shopping directly document?",
    "How a service was delivered in the observed encounter, such as whether staff followed a process.",
    "A test visitor asks about accessible entry at two museums. What can they compare from that visit?",
    "What the visitor actually encountered, such as time to help and the accuracy of directions."
  ],
  "tools-2": [
    "When is a service blueprint more useful than a customer journey map?",
    "A journey map shows the journey from the customer’s perspective. A service blueprint also maps the visible, backstage and support processes that deliver it.",
    "An admission QR code is generated correctly but gate access fails after nightly synchronisation. Which tool best traces the underlying handoff?",
    "A service blueprint can connect the gate interaction to the backstage synchronisation process."
  ],
  "tools-3": [
    "What distinguishes reported experience from an inference?",
    "A report is what the person says they experienced. An inference is the analyst's interpretation of what happened or why.",
    "A visitor leaves a queue without speaking. What can you record without assuming impatience?",
    "That the visitor left, when they left and what happened before they did."
  ],
  "recovery-1": [
    "What is a contractual service recovery preference?",
    "A preference for the remedy's tangible outcome, such as a refund, replacement or exchange.",
    "A customer needs the charge reversed and asks for no further contact. Which recovery preference is most directly expressed?",
    "Contractual. Their stated priority is the financial remedy."
  ],
  "recovery-2": [
    "Why ask about recovery preferences for each incident?",
    "What a customer needs can change with urgency, circumstances and how much effort they want to spend.",
    "A customer who previously chose replacement asks for a refund this time. What should staff do with the earlier preference?",
    "Use the current request to guide the remedy, while checking what the customer needs in this incident."
  ],
  "recovery-3": [
    "What evidence shows a recovery process reached its final stage?",
    "The promised fix was delivered and the customer could resume the relevant journey, or could move on with the issue resolved.",
    "A replacement ticket was issued. What fact would show the recovery worked for the visitor?",
    "The replacement ticket actually let the visitor attend as intended."
  ],
  "climate-1": [
    "What makes service climate a collective concept?",
    "It concerns employees' shared perceptions of expected, supported and rewarded service behaviour.",
    "A manager says service comes first, yet most staff report being penalised for taking time to help. Which evidence directly indicates climate?",
    "The shared staff perception that spending time on service is discouraged."
  ],
  "climate-2": [
    "How can system support change the service climate?",
    "Tools and workflows make desired service behaviour practically possible and show what the organisation supports.",
    "Staff are told to resolve billing problems but cannot see past invoices. What missing support should be addressed first?",
    "Access to the relevant invoice history, with permissions appropriate to the role."
  ],
  "climate-3": [
    "What distinguishes adapting behaviour from adapting the service offering?",
    "Behavioural adaptation changes how staff interact. Offering adaptation changes what is delivered.",
    "An employee speaks more slowly, then rearranges the appointment time. Which action changes the offering?",
    "Rescheduling the appointment. Speaking more slowly changes the interaction."
  ],
  "outside-1": [
    "What does an outside-in evaluation start from?",
    "The customer's goal and experience, then evidence of how the service helps them accomplish that goal.",
    "An app saves staff time but users still call to find eligibility rules. What customer outcome should the app team examine?",
    "Whether users can determine their eligibility confidently and complete the task."
  ],
  "outside-2": [
    "How can a satisfied customer still show low behavioural loyalty?",
    "The customer may evaluate one encounter positively but later switch because alternatives, prices or circumstances change.",
    "Membership ratings rise while renewals fall. What distinct outcome captures actual continued choice?",
    "Renewal behaviour, observed over time."
  ],
  "outside-3": [
    "Why combine customer reports with behavioural data?",
    "Reports help explain perceived experiences or motives. Behavioural data show what people did and can expose discrepancies.",
    "A portal has excellent survey scores but low completion. Which users would you seek out to investigate the gap?",
    "People who started and did not complete, including those who never reached the survey."
  ],
  "sustainability-1": [
    "Which three dimensions can an evaluation of sustainability consider?",
    "Environmental, social and economic (financial).",
    "A refill scheme cuts container purchases but excludes people who cannot carry glass. Which additional sustainability dimension is implicated?",
    "Social sustainability, including accessibility and inclusion."
  ],
  "sustainability-2": [
    "What is an additional-use or rebound effect in a sustainability evaluation?",
    "A change makes use easier or cheaper, inducing extra activity that can offset the intended benefit.",
    "Shared tools reduce the need to buy equipment, but short rentals cause many extra car trips. What counteracting effect should be estimated?",
    "Additional trips attributable to the scheme, alongside avoided purchases."
  ],
  "sustainability-3": [
    "Why measure the attractiveness and impact of a sustainable offering separately?",
    "Preference or uptake shows whether people choose it. Impact depends on what the choice changes in practice.",
    "Many commuters sign up for an employer bike programme. What single comparison helps assess its environmental effect?",
    "Compare which trips shift from higher-impact modes with what would have occurred without the programme."
  ],
  "digital-1": [
    "Why might an interface that works for repeat purchases fail for a first purchase?",
    "First-time customers often face greater uncertainty and different information or support needs.",
    "An app shows only a reorder button and short item names. Which kind of customer task best fits that design?",
    "A routine repeat purchase by someone who already understands the options."
  ],
  "digital-2": [
    "When is a human handover worth designing into automation?",
    "When the situation exceeds what the automation can resolve reliably, or the consequences require judgement, discretion or empathy.",
    "An automated ticket tool detects conflicting access requirements. What information should travel with the handover?",
    "The customer's stated requirements and the steps already taken, so staff can continue the case."
  ],
  "digital-3": [
    "What can an interaction prototype test before automation launches?",
    "Whether users understand the proposed action and can take the next step, correct it or reverse it.",
    "An office supply agent has already chosen a substitute. What behaviour would you observe to test whether undo is usable?",
    "Whether a user can find undo and successfully reverse the substitution without assistance."
  ],
  "b2b-1": [
    "What changes when a manufacturer moves toward servitization?",
    "It integrates products and services and builds capabilities to support value during use.",
    "A pump vendor starts offering installation, maintenance and operating advice. What aspect of value becomes more central?",
    "How the equipment performs in the customer's operation over time."
  ],
  "b2b-2": [
    "How does operational support differ from product support?",
    "Product support maintains the asset. Operational support helps deliver an outcome in the customer's activities.",
    "A vendor offers preventive maintenance or guaranteed cold-storage uptime. Which offer carries responsibility for an operational outcome?",
    "Guaranteed uptime, subject to the actual contract conditions."
  ],
  "b2b-3": [
    "Why can more service create customer value and still reduce supplier profit?",
    "Service delivery and risk may cost more than the supplier captures through revenue or retention.",
    "A subscription attracts customers with frequent emergency needs. Which comparison checks profitability?",
    "Recurring revenue and retention benefits against actual support capacity and the cost of serving those accounts."
  ],
  "workshop-1": [
    "What distinguishes anticipated from lived experience?",
    "Anticipated experience concerns what a person expects before an encounter. Lived experience concerns responses during it.",
    "A commuter predicts the kiosk will confuse them, then uses it confidently. Which evidence concerns lived experience?",
    "Their responses during actual use, such as proceeding confidently."
  ],
  "workshop-2": [
    "What distinguishes a complicated problem from a complex one in Cynefin?",
    "A complicated problem can be investigated by analysing causal mechanisms. In a complex problem, patterns emerge as interacting actors adapt.",
    "A new appointment rule changes how customers trade slots and moves a queue elsewhere. What investigative logic initially fits?",
    "A bounded probe with observation, if feedback and adaptation are producing the pattern."
  ],
  "workshop-3": [
    "What makes a prototype test answerable?",
    "A specific learning question and an observable outcome that can inform a design decision.",
    "A notice is meant to help visitors complete check-in. What would you observe to test that purpose?",
    "Whether visitors use the notice to complete the next check-in step without needing help."
  ]
};

// Short syllabus questions for retrieval before case practice.
export const THEORY_CARDS = [
  {
    "id": "theory-01",
    "topic": "cx",
    "conceptId": "cx-1",
    "kind": "Definitions",
    "front": "What is customer experience (CX)?",
    "back": "A customer's spontaneous responses and reactions to stimuli. These can include thoughts, feelings, sensations and behaviour.",
    "source": {
      "id": "l12",
      "page": 9
    }
  },
  {
    "id": "theory-02",
    "topic": "cx",
    "conceptId": "cx-2",
    "kind": "Differences",
    "front": "What is the difference between a service stimulus and customer context?",
    "back": "A stimulus is a cue the customer encounters. Context is what the customer brings to that encounter, such as goals, expectations or prior experience.",
    "source": {
      "id": "l12",
      "page": 11
    }
  },
  {
    "id": "theory-03",
    "topic": "cx",
    "conceptId": "cx-3",
    "kind": "Differences",
    "front": "What is the difference between perceived service quality and customer satisfaction?",
    "back": "Perceived service quality is a judgement of service excellence against expected quality. Satisfaction is a judgement of how well consumption fulfilled the customer's needs or expectations.",
    "source": {
      "id": "l12",
      "page": 68
    }
  },
  {
    "id": "theory-04",
    "topic": "centric",
    "conceptId": "centric-3",
    "kind": "Differences",
    "front": "What is the difference between a product-centric and a customer-centric approach?",
    "back": "Product centricity starts with the offering and its sales. Customer centricity starts with a target customer's needs and designs an offering to serve them.",
    "source": {
      "id": "l12",
      "page": 19
    }
  },
  {
    "id": "theory-05",
    "topic": "centric",
    "conceptId": "centric-1",
    "kind": "Models and dimensions",
    "front": "What four organisational barriers does the Path to Customer Centricity identify?",
    "back": "Culture, structure, processes and financial metrics.",
    "source": {
      "id": "s10",
      "page": 2
    }
  },
  {
    "id": "theory-06",
    "topic": "centric",
    "conceptId": "centric-2",
    "kind": "Models and dimensions",
    "front": "What four actions support a transition to customer centricity in Shah et al.'s framework?",
    "back": "Leadership commitment, organisational realignment, systems and process support, and revised financial metrics.",
    "source": {
      "id": "s10",
      "page": 2
    }
  },
  {
    "id": "theory-07",
    "topic": "participation",
    "conceptId": "participation-1",
    "kind": "Definitions",
    "front": "What is the IKEA effect?",
    "back": "People can value an item more when they helped make it. Successful completion is an important condition.",
    "source": {
      "id": "s18",
      "page": 1
    }
  },
  {
    "id": "theory-08",
    "topic": "participation",
    "conceptId": "participation-2",
    "kind": "Differences",
    "front": "What is the difference between the IKEA effect and self-serving bias?",
    "back": "The IKEA effect concerns the value people place on what they make. Self-serving bias concerns how they assign credit for success and blame for failure.",
    "source": {
      "id": "l12",
      "page": 30
    }
  },
  {
    "id": "theory-09",
    "topic": "participation",
    "conceptId": "participation-3",
    "kind": "Differences",
    "front": "What is the difference between customer participation in service design and in service delivery?",
    "back": "In design, the customer helps shape what the service will offer. In delivery, the customer contributes effort or information to producing or receiving the service.",
    "source": {
      "id": "l12",
      "page": 25
    }
  },
  {
    "id": "theory-10",
    "topic": "journey",
    "conceptId": "journey-1",
    "kind": "Differences",
    "front": "What is the difference between a touchpoint and a customer journey?",
    "back": "A touchpoint is one interaction or contact. A journey connects multiple encounters, actors and touchpoints over time.",
    "source": {
      "id": "l12",
      "page": 34
    }
  },
  {
    "id": "theory-11",
    "topic": "journey",
    "conceptId": "journey-1",
    "kind": "Models and dimensions",
    "front": "What are the three broad phases around the core service encounter?",
    "back": "Pre-core encounter, core encounter and post-core encounter.",
    "source": {
      "id": "s2",
      "page": 1
    }
  },
  {
    "id": "theory-12",
    "topic": "journey",
    "conceptId": "journey-3",
    "kind": "Definitions",
    "front": "What does omnichannel mean for the customer?",
    "back": "The service connects its channels so the customer can move between them without losing information or progress.",
    "source": {
      "id": "l12",
      "page": 86
    }
  },
  {
    "id": "theory-13",
    "topic": "tools",
    "conceptId": "tools-2",
    "kind": "Definitions",
    "front": "What is a service blueprint used for?",
    "back": "To map customer actions and the visible, backstage and support processes that deliver the service.",
    "source": {
      "id": "s7",
      "page": 8
    }
  },
  {
    "id": "theory-14",
    "topic": "tools",
    "conceptId": "tools-2",
    "kind": "Differences",
    "front": "In a service blueprint, what is the difference between frontstage and backstage actions?",
    "back": "Frontstage actions are visible to customers. Backstage actions support delivery outside the customer's view. The line of visibility separates them.",
    "source": {
      "id": "s7",
      "page": 8
    }
  },
  {
    "id": "theory-15",
    "topic": "tools",
    "conceptId": "tools-1",
    "kind": "Models and dimensions",
    "front": "Which five service quality dimensions can mystery shopping investigate?",
    "back": "Tangibles, reliability, responsiveness, assurance and empathy.",
    "source": {
      "id": "l12",
      "page": 43
    }
  },
  {
    "id": "theory-16",
    "topic": "tools",
    "conceptId": "tools-3",
    "kind": "Differences",
    "front": "What is the difference between observed behaviour and reported experience?",
    "back": "Observed behaviour is what the researcher sees the customer do. Reported experience is what the customer says they experienced.",
    "source": {
      "id": "l12",
      "page": 104
    }
  },
  {
    "id": "theory-17",
    "topic": "recovery",
    "conceptId": "recovery-1",
    "kind": "Definitions",
    "front": "What is service recovery?",
    "back": "Actions an organisation takes in response to a service failure.",
    "source": {
      "id": "l12",
      "page": 48
    }
  },
  {
    "id": "theory-18",
    "topic": "recovery",
    "conceptId": "recovery-1",
    "kind": "Differences",
    "front": "What is the difference between contractual, relational and interactive recovery preferences?",
    "back": "Contractual focuses on the tangible remedy. Relational focuses on tailored or prioritised treatment. Interactive focuses on the recovery process and the customer's role in it.",
    "source": {
      "id": "l12",
      "page": 57
    }
  },
  {
    "id": "theory-19",
    "topic": "recovery",
    "conceptId": "recovery-3",
    "kind": "Models and dimensions",
    "front": "What are the three phases of the service recovery journey?",
    "back": "Pre-recovery, recovery and post-recovery.",
    "source": {
      "id": "l12",
      "page": 54
    }
  },
  {
    "id": "theory-20",
    "topic": "climate",
    "conceptId": "climate-1",
    "kind": "Definitions",
    "front": "What is service climate?",
    "back": "Employees' shared perceptions of what the organisation expects, supports and rewards in relation to service quality.",
    "source": {
      "id": "s11",
      "page": 2
    }
  },
  {
    "id": "theory-21",
    "topic": "climate",
    "conceptId": "climate-1",
    "kind": "Differences",
    "front": "What is the difference between service climate and individual job satisfaction?",
    "back": "Service climate is a shared perception of organisational priorities and support for service. Job satisfaction is an employee's evaluation of their own job.",
    "source": {
      "id": "s11",
      "page": 2
    }
  },
  {
    "id": "theory-22",
    "topic": "outside",
    "conceptId": "outside-2",
    "kind": "Differences",
    "front": "What is the difference between customer satisfaction and customer loyalty?",
    "back": "Satisfaction is a judgement of fulfilment. Loyalty is an enduring commitment to choose the same provider again, even when alternatives are available.",
    "source": {
      "id": "l12",
      "page": 68
    }
  },
  {
    "id": "theory-23",
    "topic": "outside",
    "conceptId": "outside-1",
    "kind": "Differences",
    "front": "What is the difference between an outside-in and an inside-out evaluation of innovation?",
    "back": "Outside-in starts from how customers experience and value the change. Inside-out starts from what the firm intended, built or achieved internally.",
    "source": {
      "id": "l12",
      "page": 67
    }
  },
  {
    "id": "theory-24",
    "topic": "sustainability",
    "conceptId": "sustainability-1",
    "kind": "Differences",
    "front": "What is the difference between environmental and social sustainability?",
    "back": "Environmental sustainability concerns impacts on the natural environment. Social sustainability concerns effects on people, such as accessibility and fair participation.",
    "source": {
      "id": "l12",
      "page": 73
    }
  },
  {
    "id": "theory-25",
    "topic": "sustainability",
    "conceptId": "sustainability-3",
    "kind": "Differences",
    "front": "What is the difference between uptake and environmental impact?",
    "back": "Uptake counts who chooses or uses an option. Environmental impact depends on how actual use changes outcomes such as resource use or emissions.",
    "source": {
      "id": "l12",
      "page": 75
    }
  },
  {
    "id": "theory-26",
    "topic": "digital",
    "conceptId": "digital-2",
    "kind": "Definitions",
    "front": "What is the purpose of prototyping an avatar-to-human handover?",
    "back": "To see where automated handling should end and how the customer and employee experience the transfer.",
    "source": {
      "id": "l12",
      "page": 102
    }
  },
  {
    "id": "theory-27",
    "topic": "b2b",
    "conceptId": "b2b-1",
    "kind": "Differences",
    "front": "What is the difference between selling a product and selling a product-service system?",
    "back": "A product sale provides the asset. A product-service system integrates the asset with services that support value in use.",
    "source": {
      "id": "l12",
      "page": 90
    }
  },
  {
    "id": "theory-28",
    "topic": "b2b",
    "conceptId": "b2b-2",
    "kind": "Differences",
    "front": "What is the difference between maintenance and an uptime guarantee in servitization?",
    "back": "Maintenance supports the asset. An uptime guarantee commits the supplier to an operational outcome under the contract.",
    "source": {
      "id": "l12",
      "page": 88
    }
  },
  {
    "id": "theory-29",
    "topic": "workshop",
    "conceptId": "workshop-1",
    "kind": "Models and dimensions",
    "front": "What are the five modes of experience in the course framework?",
    "back": "Anticipated, lived, retrospective, cumulative and vicarious.",
    "source": {
      "id": "l12",
      "page": 105
    }
  },
  {
    "id": "theory-30",
    "topic": "workshop",
    "conceptId": "workshop-1",
    "kind": "Differences",
    "front": "What is the difference between vicarious and retrospective experience?",
    "back": "Vicarious experience comes from encountering someone else's experience, such as through a review. Retrospective experience is how you remember and interpret your own earlier encounter.",
    "source": {
      "id": "l12",
      "page": 105
    }
  },
  {
    "id": "theory-31",
    "topic": "workshop",
    "conceptId": "workshop-2",
    "kind": "Models and dimensions",
    "front": "What response does Cynefin recommend in a complex situation?",
    "back": "Probe, sense, respond. Try a bounded intervention, observe what emerges and adapt the response.",
    "source": {
      "id": "l12",
      "page": 106
    }
  }
];
