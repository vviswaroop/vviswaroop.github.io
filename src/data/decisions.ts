export interface Decision {
  id: string;
  question: string;
  context: string;
  options: [string, string];
  /** Index of the option chosen, or null while the question is open. */
  taken: 0 | 1 | null;
  contribution: string;
  principle: string;
  plate?: 'platform' | 'identity' | 'reliability';
  tools?: string;
  details?: string[];
  closing?: string;
  note: { title: string; url: string };
}

export const decisions: Decision[] = [
  {
    id: 'identity',
    question: 'Keep managed identity, or own it?',
    context: 'B2B multi-tenancy, enterprise SSO, and fine-grained permissions were pushing beyond the existing managed identity setup.',
    options: ['Keep AWS Cognito', 'Own it with ORY, keeping login, tokens, and permissions separate'],
    taken: 1,
    contribution: 'I led the architecture and migration from AWS Cognito to ORY, separating authentication, OAuth2 token flows, and relationship-based authorization.',
    principle: 'Make each boundary explicit, with clear ownership for the teams integrating with it.',
    plate: 'identity',
    tools: 'ORY Hydra, Kratos, Keto, OAuth2',
    details: [
      'Modeled tenant boundaries and token flows across services.',
      'Built predictable self-service onboarding for application integrations.',
      'Used Keto for relationship-based access control.',
    ],
    closing: 'Moving providers was one part of the work. Deciding where authentication ends, authorization begins, and product teams take responsibility was the more lasting part.',
    note: { title: 'Identity platforms fail at the frontend boundary', url: '/blog/2025-12-21-identity-platforms-fail-at-the-frontend-boundary-part-1-the-boundary-problem/' },
  },
  {
    id: 'multi-cloud',
    question: 'How should many teams ship to two clouds?',
    context: 'More teams meant more deployment scripts, console changes, and coordination. Delivery had to stay understandable as the number of teams grew.',
    options: ['One delivery path, with cloud differences kept visible', 'Keep adding scripts and console changes'],
    taken: 0,
    contribution: 'I designed a multi-tenant GitOps platform across EKS and GKE, with tenant quotas, network policies, promotion pipelines, and operational readiness in the templates.',
    principle: 'Standardize the delivery contract. Keep the cloud-specific tradeoffs visible.',
    plate: 'platform',
    tools: 'Argo CD, Kustomize, Helm, EKS, GKE',
    details: [
      'Tenant-aware namespaces with resource quotas and network policies.',
      'Promotion pipelines that account for blast radius before production.',
      'Logging, metrics, and SLO definitions embedded in deployment templates.',
    ],
    closing: 'The operational differences between clouds still matter. A consistent delivery path should make those differences explicit, rather than pretend they don’t exist.',
    note: { title: 'Argo CD vs Flux in production', url: '/blog/2025-12-22-argo-cd-vs-flux-in-production/' },
  },
  {
    id: 'reliability',
    question: 'Where should the safety checks live?',
    context: 'Manual review gates created delays, while operational expectations stayed disconnected from the way teams shipped.',
    options: ['In manual review gates', 'In the workflow, with SLOs owned alongside product teams'],
    taken: 1,
    contribution: 'I embedded policy checks in CI, co-owned SLOs and incident runbooks with product teams, and recorded cost and reliability tradeoffs in ADRs.',
    principle: 'Put guardrails in the workflow. Put learning back into the next change.',
    plate: 'reliability',
    tools: 'OPA, SLOs, GitOps, runbooks, ADRs',
    note: { title: 'Six years of observability lessons', url: '/blog/2026-01-10-observability-on-aws-at-scale-six-years-of-lessons-from-opensearch-eks-and-production-reality/' },
  },
  {
    id: 'agents',
    question: 'What may an AI agent do on someone’s behalf?',
    context: 'I’m exploring how autonomous workflows should act for people. This one is an open question, not production work.',
    options: ['Borrow the person’s full access', 'Get a narrow identity and an isolated place to run'],
    taken: null,
    contribution: 'I’m exploring how autonomous workflows should act on behalf of users, with scoped identity and isolated execution.',
    principle: 'What has to be true before an agent is allowed to act?',
    note: { title: 'Why AI agents will break your identity platform', url: '/blog/2026-03-28-why-ai-agents-will-break-your-identity-platform/' },
  },
];
