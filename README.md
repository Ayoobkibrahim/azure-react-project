# Azure DevOps CI/CD Pipeline – React Application Deployment

## Overview

This project showcases an end-to-end CI/CD pipeline implemented using **Azure DevOps Pipelines** to automate the complete lifecycle from **code commit to Kubernetes deployment** using **Helm**.  
The pipeline is designed following DevOps best practices such as reusable templates, artifact-based deployments, secure secret management, and manual approval gates.

---

## Objectives

- Demonstrate a fully automated CI/CD workflow
- Ensure consistency and reusability using YAML pipeline templates
- Enforce deployment control using manual approval gates
- Deploy applications reliably to Kubernetes using Helm

---

## CI/CD High-Level Flow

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


---

## CI Pipeline Flow

### 1. Code Commit
- CI pipeline triggers automatically on commits to configured branches (`develop`, `main`).
- Source control is managed using **Azure DevOps Repos**.

### 2. Build and Unit Testing
- Node.js installation
- Dependency installation
- Application build
- Unit test execution  
These steps are implemented using reusable pipeline templates.

### 3. Code Quality Analysis
- Static code analysis using **SonarCloud**
- Identifies:
  - Bugs
  - Code smells
  - Security vulnerabilities
- Sonar credentials are stored securely in **Variable Groups**.

### 4. Docker Image Build and Push
- Docker image is built using the application `Dockerfile`
- Image is tagged with the **CI build ID**
- Image is pushed to the container registry

### 5. Helm Chart Packaging
- Helm chart validation using `helm lint`
- Chart packaged into a versioned `.tgz` file

### 6. Artifact Publishing
- Helm package is published as:
  - **Pipeline Artifact** (consumed by CD pipeline)
  - **Azure Artifacts package** (optional)

---

## CD Pipeline Flow

### 7. CD Pipeline Trigger
- CD pipeline is triggered automatically after the CI pipeline completes successfully
- Trigger is implemented using **pipeline resources**

### 8. Manual Approval Gate
- Deployment requires manual approval before execution
- Implemented using **Azure DevOps Environments**
- Approval logic is managed outside YAML for better governance

### 9. Artifact Download
- CD pipeline downloads the Helm chart artifact produced during CI
- Ensures artifact-based, consistent deployments

### 10. Helm Deployment
- Application is deployed to Kubernetes using Helm:
  - Dynamic image repository and tag injection
  - Namespace-based deployment
  - `helm upgrade --install` strategy
- Kubernetes authentication is handled using an **embedded kubeconfig stored as a Secure File**

### 11. Deployment Completion
- Deployment history is recorded in the Azure DevOps Environment
- Application is successfully running in the Kubernetes cluster

---

## Security & Best Practices

- No secrets committed to source control
- Secrets managed using:
  - Variable Groups
  - Secure Files
- Manual approval gates protect deployment stages
- Modular, reusable pipeline templates
- Artifact-driven deployment ensures consistency

---

## Repository Usage Notes

- **Primary Repository:** Azure DevOps Repos  
- **CI/CD Execution:** Azure DevOps Pipelines  
- **GitHub Repository:** Showcase only  
- **GitHub Actions:** Not used  

---

## Conclusion

This project demonstrates a production-ready CI/CD pipeline with controlled deployments, secure practices, and Kubernetes-based delivery using Helm.  
It reflects real-world DevOps implementation suitable for enterprise environments.

---
