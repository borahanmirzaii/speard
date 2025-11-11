# Kubernetes Deployment Guide

This directory contains Kubernetes manifests for deploying the Social Content Creator app to OrbStack Kubernetes or any Kubernetes cluster.

## Prerequisites

- OrbStack with Kubernetes enabled, or
- Any Kubernetes cluster (minikube, kind, etc.)
- Docker installed
- kubectl configured

## Deployment Steps

### 1. Start Kubernetes (OrbStack)

```bash
orb start k8s
```

### 2. Build Docker Image

```bash
# From project root
docker build -t social-content-app:latest .
```

**Note**: With OrbStack, the Docker image is automatically available to Kubernetes.

### 3. Create Secrets

Create secrets from your `.env.local` file:

```bash
kubectl create secret generic app-secrets --from-env-file=.env.local
```

Or create secrets manually using the `secrets.example.yaml` template:

```bash
# Edit secrets.example.yaml with your actual values
# Then apply it:
kubectl apply -f k8s/secrets.example.yaml
```

### 4. Deploy Application

Apply all manifests:

```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml  # Optional
```

### 5. Verify Deployment

Check pod status:

```bash
kubectl get pods
kubectl get services
kubectl get deployments
```

Watch logs:

```bash
kubectl logs -f deployment/social-content-app
```

### 6. Access the Application

#### Option 1: Port Forward

```bash
kubectl port-forward service/social-content-app-service 3000:80
```

Then visit: http://localhost:3000

#### Option 2: LoadBalancer (OrbStack)

Get the external IP:

```bash
kubectl get service social-content-app-service
```

Access directly via the EXTERNAL-IP shown.

#### Option 3: Ingress

If you applied the ingress manifest, add to `/etc/hosts`:

```
127.0.0.1 social-content-app.local
```

Then visit: http://social-content-app.local

## Updating the Application

After making code changes:

```bash
# Rebuild image
docker build -t social-content-app:latest .

# Restart deployment
kubectl rollout restart deployment/social-content-app

# Check rollout status
kubectl rollout status deployment/social-content-app
```

## Scaling

Scale replicas up or down:

```bash
kubectl scale deployment/social-content-app --replicas=3
```

## Troubleshooting

### Check pod logs:

```bash
kubectl logs -f deployment/social-content-app
```

### Describe pod for events:

```bash
kubectl describe pod <pod-name>
```

### Check secrets:

```bash
kubectl get secrets
kubectl describe secret app-secrets
```

### Delete and redeploy:

```bash
kubectl delete -f k8s/
kubectl apply -f k8s/
```

## Cleanup

Remove all resources:

```bash
kubectl delete -f k8s/
kubectl delete secret app-secrets
```

Stop Kubernetes (OrbStack):

```bash
orb stop k8s
```
