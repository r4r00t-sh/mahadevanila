export function getPaymentMode() {
  return "offline" as const;
}

export function describePaymentSetup() {
  return {
    mode: "offline" as const,
    razorpayKeysPresent: false,
    webhookSecretPresent: false,
  };
}
