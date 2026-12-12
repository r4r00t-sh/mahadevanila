export function getPaymentMode() {
  return "offline" as const;
}

export function getPaymentProvider() {
  return {
    publicKeyId: () => null as string | null,
  };
}

export function isOnlineCheckoutActive() {
  return false;
}
