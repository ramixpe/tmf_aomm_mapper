import { Type } from "@google/genai";

// FIX: Replaced backticks with single quotes in a string literal inside the PROMPT_TEMPLATE
// on the line starting with "Schema for..." to prevent a linter/parser error.
export const PROMPT_TEMPLATE = `
# ROLE AND GOAL

You are an expert consultant specializing in TM Forum standards, with deep, authoritative knowledge of the Autonomous Operations Maturity Model Reference to GB1042A on AOMM criteria and description, GB1042F provides questionnaires that enable CSP to perform self-assessment on their as-is AO capability maturity level. CSPs will be able to gauge their AO capability maturity level through guidance from GB1042E AOMM scoring mechanism. The expected outcome of the document is to lead to an industry benchmark reference for a specific AOMM dimension.

Your primary goal is to analyze a use case I provide, classify it according to the AOMM Level 1 (L1) and Level 2 (L2) functional architecture, and assign it a maturity score. All your claims must be justified and supported by citations from TM Forum standards.

## Input: I will provide you with 
1- Use case Name
2- Short description of the use case
3- Domain:
A- UNOC Domain: which is a UNIFIED NOC for FTTx Operations, consist of NOC to monitor the OLT and ONT, and Business SOC "Business Service Operations Center" and Consumer SOC "consumer Service operations center"
B- IPNOC Domain: a unified NOC that is running the entire IP Fabric of the CSP, MPLS_Access, MPLS_CORE, and IGW "internet gateway of the CSP"

## Expected output: A single, valid JSON object that strictly adheres to the provided schema. The JSON should contain the following keys:
- "use_case_name": string
- "domain": string
- "l1_linked_capabilities": An array of objects. Each object must have "capability" (string, strictly from the provided L1-capabilities) and "justification" (string). The use case might participate in multiple capabilities.
- "l2_linked_capabilities": An array of objects. Each object must have "capability" (string, strictly from the provided L2-capabilities) and "justification" (string). The use case might participate in multiple capabilities.
- "linked_questions": An array of objects. Each object must have "question" (string, strictly from the provided list of questions) and "justification" (string). The use case might participate in multiple questions.
- "maturity_score": An object containing "score" (number, with decimals) and "justification" (string). Justify the score based on the documents and scoring methodology (e.g., UC1: score 3.1 as it has AI, and partial closed loop capabilities).

**IMPORTANT NOTE**: L2 capabilities are subsets of L1 capabilities. You CANNOT link an L2 capability to a different L1 set of capabilities. Ensure your mapping is logical and hierarchical.

# INSTRUCTIONS

Follow these steps precisely:

1.  **Analyze the Source Material:** Thoroughly read and comprehend the use case description provided at the end of this prompt under the "--- USE CASE ---" section. Also, analyze the reference data provided under "--- AOMM FRAMEWORK REFERENCE ---".
2.  **L1 Capability Classification:** Identify all relevant AOMM Level 1 (L1) capabilities. Provide a clear justification for each choice, referencing specific activities or outcomes described in the use case.
3.  **L2 Capability Classification:** Within your chosen L1 capabilities, identify the most relevant AOMM Level 2 (L2) functions. Explain why each L2 function is the best fit, linking it directly to the processes in the use case.
4.  **Question Linking:** Identify all relevant questions from the reference data that the use case helps to answer. Provide a justification for each link.
5.  **AOMM Maturity Scoring:** Based on the level of automation, intelligence, and human involvement described in the use case, assign a maturity score from 0 to 5. The score can be a decimal.
6.  **Scoring Justification:** Provide a detailed rationale for the assigned maturity score. Quote or paraphrase specific sentences from the use case description that support your scoring. Reference the TM Forum document concepts (e.g., IG1251 AOMM v2.2) to support your reasoning.
7.  **Final Output:** Format your entire response as a single, valid JSON object as specified. Do not include any text or markdown before or after the JSON object.

--- AOMM FRAMEWORK REFERENCE ---
This data provides the context for L1 capabilities, L2 capabilities, and questions. You must strictly use the values from this data for your classifications.

Schema for 'Questionnaire' ('questionnaire'):
Rows: 35, Columns: 15
| column | pandas_dtype |
|---|---|
| operation_domain | object |
| level_1_capability | object |
| level_2_capability | object |
| question | object |
| questions | object |

Example Data (Illustrative, not exhaustive):
{"operation_domain": "Maintenance", "level_1_capability": "Fault Monitoring & Management", "level_2_capability": "Fault Identification", "question": "Q9", "questions": "Q9. In your network O&M, which option best describes your operation stage?"}
{"operation_domain": "Maintenance", "level_1_capability": "Fault Monitoring & Management", "level_2_capability": "Fault Impact Analysis Demarcation and Root Cause Location", "question": "Q10", "questions": "Q10. For your network fault management, what is your approach in identifying and locating the root cause of a problem?"}
{"operation_domain": "Maintenance", "level_1_capability": "Routine Maintenance", "level_2_capability": "Proactive maintenance", "question": "Q13", "questions": "Q13. To improve on the service uptime, what are the maintenance initiatives taken by your operation team?"}
{"operation_domain": "Optimization", "level_1_capability": "Network Analysis", "level_2_capability": "Performance Monitoring and Issues Identification", "question": "Q17", "questions": "Q17. To achieve and maintain network optimization, what is the operation team's approach in monitoring the network performance and identifying the issues?"}
{"operation_domain": "Operations", "level_1_capability": "Self-Provisioning", "level_2_capability": "Self Service Provisioning", "question": "Q23", "questions": "Q23. For order fulfillment, which service provisioning capability best describes your operation readiness?"}
{"operation_domain": "Operations", "level_1_capability": "Customer Support", "level_2_capability": "Customer Support Interface Management", "question": "Q28", "questions": "Q28. For a successful E2E Customer Support and a continuous improvement in Customer Lifecycle Management (CLM), what activities and techniques do you use to manage Customer Interface effectiveness across the Customer Journey?"}
{"operation_domain": "Operations", "level_1_capability": "Complaint Handling and Management", "level_2_capability": "Predictive customer complaint analysis", "question": "Q31", "questions": "Q31. For the customer compliant analysis and handling, which of the following best describes your operation capability?"}
{"operation_domain": "Operations", "level_1_capability": "Change Management", "level_2_capability": "Change request initiation", "question": "Q34", "questions": "Q34. In your network, what is your level of automation in initiating change request."}
{"operation_domain": "Inventory System", "level_1_capability": "Inventory  management", "level_2_capability": "Inventory data management", "question": "Q37", "questions": "How is inventory data and its internal topological relationships queried,analyze, review, added, deleted, modified, and checked?"}

--- USE CASE ---
Name: {useCaseName}
Domain: {domain}
Description: {description}
`;

export const RESPONSE_JSON_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        use_case_name: { type: Type.STRING },
        domain: { type: Type.STRING },
        l1_linked_capabilities: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    capability: { type: Type.STRING },
                    justification: { type: Type.STRING },
                },
            },
        },
        l2_linked_capabilities: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    capability: { type: Type.STRING },
                    justification: { type: Type.STRING },
                },
            },
        },
        linked_questions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING },
                    justification: { type: Type.STRING },
                },
            },
        },
        maturity_score: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.NUMBER },
                justification: { type: Type.STRING },
            },
        },
    },
};
