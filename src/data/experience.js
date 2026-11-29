import gotoLogo from "../components/pages/experience/assets/1.png";
import tokpedLogo from "../components/pages/experience/assets/5.png";
import dokuLogo from "../components/pages/experience/assets/4.png";

export const EXPERIENCE_LIST = [
  {
    header: "GoTo Group",
    role: "Software Engineer (Full-Time)",
    tenure: "Aug 2022 - Present",
    logo: gotoLogo,
    text:
      "Building and maintaining services for Midtrans, GoTo’s payment gateway business entity ~USD 2B+ in monthly transaction value.",
    detail: {
      stacks:
        "Java, Kotlin (springboot), Kafka, Ruby on Rails, RabbitMQ, React, Alicloud, HAProxy, Istio, Kong Gateway, Grafana, Kibana, MySQL, Postgres, MongoDB",
      descriptions: [
        "Building and maintaining services for Midtrans, GoTo’s payment gateway business entity ~USD 2B+ in monthly transaction value.",
        "Led a critical payout service migration to Alibaba Cloud, ~50% cost reduction on cloud provider switch cost for a system processing ~1M+ daily payout requests.",
        "Led cloud cost further reduction by consolidating staging databases in payment clusters, reduced 272 VM to 24 VM, generating ~USD 10K in monthly savings.",
        "Delivered new payout features as part of strategic merchant onboarding deals, enabling ~USD 30M in monthly transaction volume.",
        "Resolved regulator-mandated security findings, ensuring compliance for remittance and disbursement licenses supporting high-margin transaction products.",
        "Deprecated, unified, and rewrote legacy services to reduce technical debt and improve developer productivity.",
        "Handled day-to-day production operations, covering merchant integrations issues, incident response, downtime management, and post-mortem improvements for reducing manual operational toil.",
        "Onboarded and mentored new engineers by improving documentation, workflows, and hands-on support for live merchant issues.",
      ],
    },
  },
  {
    header: "Tokopedia",
    role: "Backend Engineer (intern)",
    tenure: "Aug 2021 – Feb 2022",
    logo: tokpedLogo,
    text:
      "Worked on backend services for Tokopedia’s logistics orchestration platform, optimizing routing cost and SLA.",
    detail: {
      stacks: "Go, Consul KV, Redis, NSQ, MySQL, Grafana, Datadog",
      descriptions: [
        "Worked on backend services for “Logistic Orchestra”, Tokopedia’s logistics orchestration platform optimizing multi-vendor, multi-mile routing for cost and SLA efficiency.",
        "Built job processors and alerting systems for SLA monitoring across vendors, incorporating recurring production issues into metrics and dashboards to surface delayed shipments across logistics stages.",
        "Implemented dynamic configuration rollouts using Consul KV to enable experimentation without service redeployment.",
      ],
    },
  },
  {
    header: "DOKU",
    role: "QA Automation (intern)",
    tenure: "March 2021 – Aug 2021",
    logo: dokuLogo,
    text:
      "Maintained large-scale automated test suites using Katalon Studio (Java/Groovy).",
    detail: {
      stacks: "Katalon Studio, Java/Groovy, MS. Excel",
      descriptions: [
        "Maintained large-scale automated test suites using Katalon Studio (Java/Groovy).",
        "Automated payment integration tests for virtual account flows across multiple banks.",
      ],
    },
  },
];

export const EXPERIENCE_DETAIL_BY_HEADER = EXPERIENCE_LIST.reduce(
  (acc, item) => {
    acc[item.header] = item.detail;
    return acc;
  },
  {}
);
