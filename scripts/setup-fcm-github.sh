#!/usr/bin/env bash
# Run in Google Cloud Shell as project owner. No service-account keys are created.
set -euo pipefail
PROJECT=criticgaming-50759
NUMBER=849261154498
POOL=criticgaming-github-fcm
PROVIDER=github
ACCOUNT=criticgaming-fcm
EMAIL="$ACCOUNT@$PROJECT.iam.gserviceaccount.com"
actual=$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')
[[ "$actual" == "$NUMBER" ]] || { echo "Unexpected project number"; exit 1; }
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com fcm.googleapis.com --project="$PROJECT"
gcloud iam service-accounts describe "$EMAIL" --project="$PROJECT" >/dev/null 2>&1 || gcloud iam service-accounts create "$ACCOUNT" --project="$PROJECT" --display-name="CriticGaming push notifications"
gcloud iam workload-identity-pools describe "$POOL" --location=global --project="$PROJECT" >/dev/null 2>&1 || gcloud iam workload-identity-pools create "$POOL" --location=global --project="$PROJECT" --display-name="CriticGaming GitHub FCM"
# Only this repository, branch and exact workflow may impersonate the sender.
condition="assertion.repository_id=='1486083511' && assertion.repository_owner_id=='365694240' && assertion.ref=='refs/heads/main' && assertion.workflow_ref=='torettoblogg-sketch/notas-sinceras/.github/workflows/criticgaming-fcm.yml@refs/heads/main'"
mapping='google.subject=assertion.sub,attribute.repository_id=assertion.repository_id'
if gcloud iam workload-identity-pools providers describe "$PROVIDER" --workload-identity-pool="$POOL" --location=global --project="$PROJECT" >/dev/null 2>&1; then
  gcloud iam workload-identity-pools providers update-oidc "$PROVIDER" --workload-identity-pool="$POOL" --location=global --project="$PROJECT" --attribute-mapping="$mapping" --attribute-condition="$condition"
else
  gcloud iam workload-identity-pools providers create-oidc "$PROVIDER" --workload-identity-pool="$POOL" --location=global --project="$PROJECT" --issuer-uri="https://token.actions.githubusercontent.com" --attribute-mapping="$mapping" --attribute-condition="$condition"
fi
gcloud iam service-accounts add-iam-policy-binding "$EMAIL" --project="$PROJECT" --role=roles/iam.workloadIdentityUser --member="principalSet://iam.googleapis.com/projects/$NUMBER/locations/global/workloadIdentityPools/$POOL/attribute.repository_id/1486083511" --condition=None
gcloud projects add-iam-policy-binding "$PROJECT" --member="serviceAccount:$EMAIL" --role=roles/firebasecloudmessaging.admin --condition=None
echo 'Autorización configurada. La propagación de IAM puede tardar unos minutos.'
