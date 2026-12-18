// src/data/legal.js
//
// Business details shown on the Terms, Privacy and Refund pages.
// UK law asks a sole trader using a business name to show their own name and a
// postal address. Fill in ownerName and address; until then those lines are hidden.
// The address can be a business address service rather than a home address.

export const LEGAL = {
  tradingName: "Arabic Dictionary",
  ownerName: "", // the sole trader's own full name
  address: "", // postal address for letters and legal notices
  email: "aarabicdictionary@gmail.com",
  country: "United Kingdom",
  website: "www.arabicdictionary.online",
  lastUpdated: "18 December 2026",
};

// Sent to checkout and saved on the Stripe subscription with the buyer's consent.
// Change it whenever the Terms change in a way that matters for buyers.
export const TERMS_VERSION = "2026-12-18";
