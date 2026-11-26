import { Platform } from 'react-native';
import * as RNIap from 'react-native-iap';

/**
 * Google Play / App Store Subscription Product IDs (SKUs).
 * Create these exact Subscription IDs in Google Play Console -> Monetize -> Products -> Subscriptions.
 */
export const IAP_SUBSCRIPTION_SKUS = {
  yearly: process.env.EXPO_PUBLIC_IAP_YEARLY_SKU || 'whiteswan_premium_yearly',
  monthly: process.env.EXPO_PUBLIC_IAP_MONTHLY_SKU || 'whiteswan_premium_monthly',
};

export const ALL_SUBSCRIPTION_SKUS = [
  IAP_SUBSCRIPTION_SKUS.yearly,
  IAP_SUBSCRIPTION_SKUS.monthly,
];

/**
 * Map a local plan ID ('yearly' | 'monthly') to its Google Play / App Store SKU.
 */
export const getSkuForPlanId = (planId) => {
  return planId === 'monthly'
    ? IAP_SUBSCRIPTION_SKUS.monthly
    : IAP_SUBSCRIPTION_SKUS.yearly;
};

/**
 * Initialize connection to Google Play Billing / StoreKit.
 */
export const initIapConnection = async () => {
  try {
    const connected = await RNIap.initConnection();
    if (Platform.OS === 'android' && typeof RNIap.flushFailedPurchasesCachedAsPendingAndroid === 'function') {
      await RNIap.flushFailedPurchasesCachedAsPendingAndroid().catch(() => {});
    }
    return { success: Boolean(connected) };
  } catch (err) {
    return {
      success: false,
      error: err?.message || 'Store billing is unavailable on this build.',
    };
  }
};

/**
 * Close the billing connection.
 */
export const endIapConnection = async () => {
  try {
    await RNIap.endConnection();
  } catch (_) {}
};

/**
 * Fetch subscription details (including Android offerToken and localized price) from Google Play / App Store.
 */
export const fetchStoreSubscriptions = async () => {
  try {
    const items = await RNIap.getSubscriptions({ skus: ALL_SUBSCRIPTION_SKUS });
    return Array.isArray(items) ? items : [];
  } catch (err) {
    console.warn('fetchStoreSubscriptions error:', err?.message || err);
    return [];
  }
};

/**
 * Extract display price string from a store subscription object.
 */
export const getFormattedStorePrice = (storeSub) => {
  if (!storeSub) return null;
  if (Platform.OS === 'android') {
    const phases = storeSub.subscriptionOfferDetails?.[0]?.pricingPhases?.pricingPhaseList;
    if (Array.isArray(phases) && phases.length > 0) {
      return phases[0]?.formattedPrice || null;
    }
  }
  return storeSub.localizedPrice || null;
};

/**
 * Initiate a subscription purchase via Google Play Billing (Android) or StoreKit (iOS).
 */
export const purchasePlanWithStore = async (sku, storeSub) => {
  if (Platform.OS === 'android') {
    const offerToken = storeSub?.subscriptionOfferDetails?.[0]?.offerToken;
    if (!offerToken) {
      throw new Error(
        `Subscription "${sku}" is not configured or active in Google Play Console yet.`
      );
    }
    return RNIap.requestSubscription({
      sku,
      subscriptionOffers: [{ sku, offerToken }],
    });
  }

  return RNIap.requestSubscription({ sku });
};

/**
 * Acknowledge / finish a completed subscription transaction so Google Play does not refund it after 3 days.
 */
export const completeStoreTransaction = async (purchase) => {
  if (!purchase) return;
  return RNIap.finishTransaction({
    purchase,
    isConsumable: false,
  });
};

/**
 * Check active subscriptions for the current Google Play / Apple ID account.
 */
export const restoreStoreSubscriptions = async () => {
  const purchases = await RNIap.getAvailablePurchases();
  return Array.isArray(purchases)
    ? purchases.filter((p) => ALL_SUBSCRIPTION_SKUS.includes(p.productId))
    : [];
};

export { purchaseUpdatedListener, purchaseErrorListener } from 'react-native-iap';

