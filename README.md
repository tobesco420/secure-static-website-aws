# Nexa Analytical Sciences - Secure Static Website on AWS

![AWS](https://img.shields.io/badge/AWS-Cloud-orange)
![CloudFormation](https://img.shields.io/badge/AWS-CloudFormation-orange)
![Amazon S3](https://img.shields.io/badge/Amazon-S3-green)
![CloudFront](https://img.shields.io/badge/Amazon-CloudFront-orange)
![Status](https://img.shields.io/badge/Status-Completed-success)


## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Technologies Used](#technologies-used)
- [Project Objectives](#project-objectives)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Deployment Instructions](#deployment-instructions)
- [Testing and Validation](#testing-and-validation)
- [Security Considerations](#security-considerations)
- [Cost Considerations](#cost-considerations)
- [Cleanup Instructions](#cleanup-instructions)
- [Lessons Learned](#lessons-learned)
- [Screenshots](#screenshots)


## Overview

This project demonstrates the deployment of a secure static website on Amazon Web Services (AWS) using AWS CloudFormation. 
The website is stored in a private Amazon S3 bucket and delivered through Amazon CloudFront. CloudFront uses Orign Access Control (OAC) to securely retrieve website content from S3 without exposing the bucket to public access. 
The infrastructure is provisioned using a YAML-based CloudFormation, while files are uploaded separately using AWS CLI.

## Architecture

```mermaid
flowchart  TD
     A[Website Visitor] --> B[Amazon CloudFront]
     B --> C[Origin Access Control]
     C --> D[Private Amazon S3 Bucket]
     D --> E[index.html, style.css, script.js]
```

## Technologies Used

- **Amazon S3:** Stores the static website files in a private bucket.
- **Amazon CloudFront:** Distribute website content to visitors.
- **CloudFront Origin Access Control (OAC):** Secures communication between CloudFront and the private S3 bucket. 
- **AWS CloudFormation:** Provisions and manages the AWS infrastructure using a YAML template .
- **AWS CLI:** Uploads website files to the S3 bucket. 
- **HTML, CSS AND JavaScript:** Used to build the website's frontend.

## Project Objectives

- Deploy a static website using AWS CloudFormation.
- Store website files in a private Amazon S3 bucket.
- Configure CloudFront to distribute website content securely.
- Implement Origin Access Control (OAC) to prevent direct public access to the S3 bucket.
- Enforce HTTPS and apply security response headers.
- Validate website accessibility through the CloudFront distribution.


## Prerequisites

The following tools and knowledge are required to reproduce this project:

- An AWS account.
- AWS CLI installed and configured with appropriate credentials.
- Basic understanding of Amazon S3 and CloudFront.
- Basic knowledge of AWS CloudFormation and YAML.
- A code editor such as Visual Studio Code.


## Project Structure

```text
secure-static-website-aws/
    ├── images/
    │   ├── cloudformation-stack.png
    │   ├── cloudfront-distribution.png
    │   ├── s3-bucket-policy.png
    │   └── website.png
    ├── index.html
    ├── main.yaml
    ├── script.js
    ├── style.css
    └── README.md
```

## Deployment Instructions

### 1. Clone the Repository

```bash
git Clone https://github.com/tobesco420/secure-static-website-aws.git
```

### 2. Configure AWS CLI

Configure the AWS CLI with your AWS credentials:

```bash
aws configure
```

Verify that the credentials are working:

```bash
aws sts get-caller-identity
```

### 3. Deploy the CloudFormation Stack

Deploy the infrastructure using the AWS CloudFormation template:

```bash
aws cloudformation deploy \
  --template-file main.yaml \
  --stack-name nexa-analytical-science
```

### 4. Upload Website Files to Amazon S3

Upload the website files to the S3 bucket using the AWS CLI:

```bash
aws s3 sync . s3://nexa-analytcal-science-tobesco-2026 \
  --exclude "main.yaml" \
  --exclude "README.md"
```

### 5. Access the Website

After the CloudFront distribution has been deployed, retrieve its domain name from the CloudFormation stack outputs.

Open the CloudFront distribution URL in a web browser to access the website:

```text
https://<cloudfront-domain-name>
```

## Testing and Validation

The following tests were performed to verify the deployment:

- **CloudFront accessibility:** Confirmed that the website loads successfully through the CloudFront distribution, returning an HTTP 200 response.
- **S3 access restriction:** Confirmed that direct access to the S3 bucket objects is denied, returning an HTTP 403 response.

## Security Considerations

The following security measures were implemented:

- **S3 Block Public Access:** Prevents public access to the S3 bucket.
- **Server-Side Encryption (SSE-S3):** Encrypts objects stored in the S3 bucket using Amazon S3-managed encryption keys.
- **Origin Access Control (OAC):** Allows CloudFront to securely access the private S3 origin.
- **Restrictive Bucket Policy:** Grants the CloudFront distribution permission to retrieve objects from the bucket.
- **HTTPS Redirection:** Redirects HTTP requests to HTTPS.
- **Security Response Headers:** Implements Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options and Referrer-Policy.
- **Bucket Ownership Controls:** Uses BucketOwnerEnforced to disable S3 ACLs and enforce bucket-owner ownership.


## Cost Considerations

The project may incur AWS charges from the following services:

- **Amazon S3:** Storage capacity and request charges.
- **Amazon CloudFront:** Data transfer and HTTP/HTTPS request charges.

CloudFormation does not incur additional charges for creating or managing the stack; charges are associated with the AWS resources it provisions.

To minimise unnecessary costs, delete the resources when they are no longer required.

## Cleanup Instructions

### 1. Empty the S3 Bucket

Before deleting the CloudFormation stack, remove all objects from the S3 bucket:

```bash
aws s3 rm s3://nexa-analytcal-science-tobesco-2026 --recursive
```

### 2. Delete the CloudFormation Stack

After emptying the bucket, delete the CloudFormation stack:

```bash
aws cloudformation delete-stack \
  --stack-name nexa-analytical-science
```

## Lessons Learned

Through this project, I gained practical experience in:

- Provisioning and managing AWS infrastructure using CloudFormation.
- Configuring Amazon CloudFront with Origin Access Control to securely access a private S3 bucket.
- Implementing restrictive bucket policies and controlling access to AWS resources.
- Enforcing HTTPS and configuring security response headers.
- Deploying website assets using the AWS CLI.
- Testing and validating cloud infrastructure and access restrictions.
- Understanding the relationship between infrastructure provisioning and updating website files.

## Screenshots

### CloudFormation Stack
![CloudFormation Stack](images/Cloudformation-stack.png)

### S3 Bucket Policy
![S3 Bucket Policy](images/s3-bucket-policy.png)

### CloudFront Distribution

![CloudFront Distribution](images/cloudfront-distribution.png)

### Live Website

![Nexa Analytical Sciences Website](images/website.png)
