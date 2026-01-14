Overview
The pipeline automates the process from code commit to Kubernetes deployment using Helm, while following DevOps best practices such as reusable templates, artifact-based deployment, and manual approval gates.

Objective
Demonstrate a fully automated CI/CD workflow
Ensure consistency and reusability using pipeline templates
Enforce deployment control using manual approvals
Deploy applications reliably to Kubernetes using Helm
CI/CD Flow
Code Commit
→ CI Pipeline
→ Build & Test
→ Sonar Scan
→ Docker Image Build & Push
→ Helm Chart Package
→ Artifact Publish
→ CD Pipeline Trigger
→ Manual Approval
→ Helm Deployment

CI Pipeline Flow
1. Code Commit
The CI pipeline is triggered automatically on code commits to configured branches.

2. Build and Unit Testing
Node.js is installed
Dependencies are installed
Application is built
Unit tests are executed
3. Code Quality Analysis
Static code analysis is performed using SonarCloud to identify:

Bugs
Code smells
Security vulnerabilities
Secrets required for scanning are stored securely in Variable Groups.

4. Docker Image Build and Push
Docker image is built using the application Dockerfile
Image is tagged using the CI build ID
Image is pushed to the container registry
Image tag is stored as an output variable
5. Helm Chart Packaging
Helm chart is validated using helm lint
Chart is packaged into a versioned .tgz file
6. Artifact Publishing
The Helm package is published as:

Pipeline artifact (used by CD)
Azure Artifacts package
CD Pipeline Flow
7. CD Pipeline Trigger
The CD pipeline is automatically triggered after the CI pipeline completes successfully using pipeline resources.

8. Manual Approval Gate
Before deployment begins, the pipeline waits for manual approval.

Implementation:

Approval is configured via Azure DevOps Environments
Approval logic is handled outside YAML
9. Artifact Download
The CD pipeline downloads the Helm chart artifact produced during CI.

10. Helm Deployment
The application is deployed to Kubernetes using Helm:

Dynamic image repository and tag injection
Namespace-based deployment
Upgrade or install strategy
11. Deployment Completion
After successful deployment:

Pipeline execution completes
Deployment history is recorded in the environment
Application is live in the cluster
