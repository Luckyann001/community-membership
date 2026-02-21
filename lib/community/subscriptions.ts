export async function createCheckoutSession(_userId: string): Promise<string> {
  return "/billing/checkout-placeholder";
}

export async function syncSubscriptionStatus(_payload: unknown): Promise<void> {
  return;
}

export async function hasActiveMembership(_userId: string): Promise<boolean> {
  return true;
}
