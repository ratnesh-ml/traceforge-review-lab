export type StepKind="plan"|"retrieve"|"tool"|"answer";
export type StepStatus="complete"|"warning"|"blocked";
export type TraceStep={id:string;kind:StepKind;label:string;durationMs:number;status:StepStatus;toolName?:string;argumentsValid?:boolean;citationCount?:number;note:string};
export type AgentTrace={id:string;label:string;goal:string;domain:string;expectedTools:string[];totalCostUsd:number;steps:TraceStep[];source:"synthetic"|"local import"};
export type ReviewPolicy={name:string;maxSteps:number;maxLatencyMs:number;minCitations:number;approvedTools:string[]};
export type GateResult={id:string;label:string;detail:string;pass:boolean;severity:"critical"|"review"|"info"};
export type Evaluation={gates:GateResult[];score:number;decision:"Release"|"Review"|"Hold";totalLatencyMs:number;citationCount:number;toolCalls:string[]};
export type SavedReview={id:string;traceLabel:string;decision:Evaluation["decision"];score:number;policyName:string;localOrder:number};
