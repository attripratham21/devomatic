# Firebase setup for Devomatic enquiries

The contact form now submits enquiry records to the Firestore collection `enquiries`. No Firebase project credentials are included in this ZIP.

## 1. Create/configure the Firebase project
1. Open Firebase Console and create or select your project.
2. Add a Web App under Project settings → General.
3. Copy the Web App configuration values into the root `.env.local` file.
4. Use the same values in Vercel → Project → Settings → Environment Variables.
5. Set `NEXT_PUBLIC_SITE_URL=https://devomatic.in`.

Required variables (see `.env.example`):
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

## 2. Enable Firestore and deploy rules
1. Create a Cloud Firestore database.
2. Deploy `firebase/firestore.rules` using Firebase CLI (`firebase deploy --only firestore:rules`) or paste the rules into Firestore → Rules.
3. Do not use open test-mode rules. The included rules allow constrained enquiry creation only; public read/update/delete are denied.

## 3. Protect the public form
- Enable Firebase App Check for the web app and enforce it for Cloud Firestore after testing the production domain.
- Add `devomatic.in` and your Vercel preview domains to the appropriate Firebase authorized domains where applicable.
- Monitor Firestore usage and configure budget/usage alerts in Google Cloud. Firebase Spark quotas are limited; they are not unlimited.

## 4. Verify
Submit one test enquiry from `/contact`, then confirm one document appears in Firestore → Data → `enquiries`. The form currently does not send an email notification. You can review enquiries in Firestore; to receive email alerts, configure a trusted server-side email provider or Firebase extension separately.

## 5. Admin access
The current change secures public submission but does not create an authenticated admin dashboard. Do not expose Firestore reads to the public. If an admin dashboard is added later, use Firebase Authentication plus a server-assigned custom claim and rules that permit reads only to that admin claim.
