# PR-02 | Automated Cloud Portfolio Website

![Next.js](https://img.shields.io/badge/Next.js-000000)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4)
![AWS Amplify](https://img.shields.io/badge/AWS-Amplify-FF9900)
![CI/CD](https://img.shields.io/badge/CI%2FCD-Automated-green)

## Project Overview

This project is a professional cloud engineering portfolio website
designed to showcase practical experience in AWS cloud architecture,
Infrastructure as Code, infrastructure automation, and DevOps.

The application is developed using Next.js, TypeScript, and Tailwind CSS
and hosted on AWS Amplify through an automated CI/CD pipeline.

Beyond serving as a professional portfolio, the project demonstrates
a complete cloud application delivery lifecycle, from local development
and version control to automated cloud deployment.

The architecture separates application development from infrastructure
management through two independent GitHub repositories and CI/CD
pipelines.

## Project Links

- [Live Portfolio Website](https://main.dji8qlwf4kuq3.amplifyapp.com)
- [Application Repository](https://github.com/Natnaels-Git/Portfolio-app)
- [Infrastructure Repository](https://github.com/Natnaels-Git/portfolio-infrastructure)

## Project Objectives

- Build a professional and responsive cloud engineering portfolio.
- Showcase practical AWS and DevOps implementations.
- Deploy a statically generated Next.js application to AWS.
- Implement automated application builds and deployments.
- Separate application code from cloud infrastructure code.
- Establish a maintainable and scalable project structure.
- Demonstrate Git branching and pull request workflows.
- Minimize infrastructure complexity and operational costs.

## Application Features

- Responsive website layout.
- Professional introduction and profile.
- Technical skills and technology showcase.
- Cloud engineering project portfolio.
- Professional experience and educational background.
- GitHub and LinkedIn integration.
- Reusable, data-driven project cards.
- Support for multiple repositories per project.
- HTTPS-enabled cloud hosting.
- Automated website updates through CI/CD.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend application framework |
| TypeScript | Type-safe application development |
| React | Reusable user interface components |
| Tailwind CSS | Application styling |
| CSS | Custom layout and responsive design |
| AWS Amplify | Managed hosting and application CI/CD |
| Git | Source code version control |
| GitHub | Repository management and pull requests |
| AWS CDK | Supporting cloud infrastructure |
| GitHub Actions | Independent infrastructure CI/CD |
| AWS CloudFormation | Infrastructure provisioning |

## Application Architecture

```mermaid
flowchart TD
    DEV["Developer - VS Code"]
    LOCAL["Local Next.js Application"]
    GIT["Git Version Control"]
    FEATURE["Feature Branch"]
    PR["Pull Request"]
    MAIN["Main Branch"]

    subgraph AWS["AWS Cloud - us-east-1"]
        AMPLIFY["AWS Amplify"]
        INSTALL["Install Dependencies"]
        BUILD["Next.js Production Build"]
        EXPORT["Static Website Artifacts"]
        HOST["Managed Static Website Hosting"]

        AMPLIFY --> INSTALL
        INSTALL --> BUILD
        BUILD --> EXPORT
        EXPORT --> HOST
    end

    DEV --> LOCAL
    LOCAL --> GIT
    GIT --> FEATURE
    FEATURE --> PR
    PR --> MAIN
    MAIN -->|"GitHub App Integration"| AMPLIFY
    HOST -->|"HTTPS"| USERS["Website Visitors"]
```

## Dual Repository Architecture

The project separates application development from infrastructure
management to establish independent development and deployment
lifecycles.

| Repository | Responsibility |
|---|---|
| Portfolio-app | Website source code, application features, styling, and static build configuration |
| portfolio-infrastructure | AWS resource provisioning, CDK configuration, IAM integration, infrastructure testing, and infrastructure CI/CD |

```mermaid
flowchart TB
    DEV["Developer"]

    APP["Application Repository"]
    INFRA["Infrastructure Repository"]

    AMPLIFY["AWS Amplify Application CI/CD"]
    ACTIONS["GitHub Actions Infrastructure CI/CD"]
    OIDC["AWS IAM and OIDC"]
    CDK["AWS CDK"]
    CFN["AWS CloudFormation"]

    WEBSITE["Live Portfolio Website"]

    DEV --> APP
    DEV --> INFRA

    APP --> AMPLIFY
    ACTIONS --> OIDC
    OIDC --> CDK
    CDK --> CFN

    INFRA --> ACTIONS
    CFN -->|"Provision and manage"| AMPLIFY
    AMPLIFY --> WEBSITE
```

Application changes are deployed independently without requiring
infrastructure redeployment.

Infrastructure changes are managed through AWS CDK and a separate
GitHub Actions workflow.

Detailed infrastructure architecture, security configuration,
automated testing, and deployment documentation are available in
the infrastructure repository.

## Application CI/CD Pipeline

AWS Amplify automatically builds and deploys the application when
changes are merged into the main branch.

The application delivery workflow consists of:

1. Develop and test changes locally.
2. Create a Git feature branch.
3. Commit and push application changes.
4. Create a pull request.
5. Review and merge changes into main.
6. Trigger the AWS Amplify build pipeline.
7. Install application dependencies.
8. Generate the production static website.
9. Deploy the website to AWS Amplify Hosting.

The application pipeline does not require manual AWS CDK deployment
for routine website updates.

## Static Website Configuration

The application uses Next.js static export functionality.

The Next.js configuration includes:

```typescript
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};
```

During the production build, Next.js generates static website
artifacts in the `out` directory.

AWS Amplify publishes these artifacts through its managed hosting
environment.

This approach avoids the need for dedicated application servers
and reduces infrastructure management requirements.

## Repository Structure

```text
portfolio-app/
|
|-- app/
|   |-- page.tsx
|   |-- layout.tsx
|   |-- globals.css
|
|-- public/
|   |-- profile.webp
|
|-- next.config.ts
|-- package.json
|-- package-lock.json
|-- tsconfig.json
|-- .gitignore
|-- README.md
```

## Local Development

### Prerequisites

- Node.js 22
- npm
- Git
- A code editor such as Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/Natnaels-Git/Portfolio-app.git
cd Portfolio-app
```

### Install Dependencies

```bash
npm ci
```

### Start the Development Server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

### Generate a Production Build

```bash
npm run build
```

The production-ready static website is generated in the `out`
directory.

## Project Validation

The application delivery pipeline was successfully validated
through multiple website updates.

These included:

- Improving project repository button styling.
- Updating project descriptions and completion statuses.
- Adding multiple repository links to individual project cards.
- Implementing reusable repository button rendering.
- Validating local development and production builds.
- Automatically deploying application changes through AWS Amplify.

The independent infrastructure pipeline was also validated through
an actual AWS resource modification deployed using GitHub Actions,
AWS CDK, and CloudFormation.

## Design Decisions

### Static Website Hosting

Static hosting was selected to reduce operational complexity,
infrastructure maintenance, and unnecessary compute costs.

### Independent Repositories

Application and infrastructure code are maintained separately
to demonstrate independent development and deployment lifecycles.

### Automated Deployment

AWS Amplify provides automated application delivery, reducing
manual deployment tasks and improving deployment consistency.

### Reusable Project Components

Project information and repository links are managed through
structured application data, allowing additional projects to
be introduced without repeatedly modifying the rendering logic.

## Security and Cost Considerations

- HTTPS-enabled managed website hosting.
- GitHub App integration for application repository connectivity.
- No AWS credentials embedded in frontend application code.
- Infrastructure credentials managed independently.
- Static hosting without dedicated EC2 instances or databases.
- Managed hosting to reduce operational overhead.

AWS hosting and supporting services may incur charges depending
on usage and account eligibility.

## Future Improvements

- Configure a custom domain and DNS.
- Add additional cloud engineering projects.
- Introduce automated application testing.
- Add pull request build validation for the application.
- Implement website monitoring and analytics.
- Improve accessibility and performance testing.
- Expand project documentation and architecture visualizations.

## Skills Demonstrated

- Cloud application deployment.
- AWS Amplify hosting.
- CI/CD pipeline implementation.
- Infrastructure and application separation.
- Git branching and pull request workflows.
- TypeScript and Next.js development.
- Static website generation.
- Cloud cost optimization.
- Responsive website design.
- Technical project documentation.

## Project Status

**Core implementation completed.**

Both application and infrastructure CI/CD pipelines have been
successfully implemented and validated.

Additional projects and platform improvements will be introduced
as the portfolio continues to evolve.

## Author

**Natnael Negash**

Cloud Engineering and DevOps Portfolio

- [Live Portfolio](https://main.dji8qlwf4kuq3.amplifyapp.com)
- [GitHub](https://github.com/Natnaels-Git)
- [LinkedIn](https://www.linkedin.com/in/natnael-negash-879770171)