/**
 * HOMEROLE INTERIOR - BUSINESS CONFIGURATION
 * 
 * Single source of truth for all editable business information.
 * Update these details to reflect the live business credentials.
 */

export interface SocialLink {
  id: string;
  platform: 'instagram' | 'facebook' | 'youtube';
  label: string;
  ariaLabel: string;
  url: string;
}

export interface SiteConfig {
  businessName: string;
  tagline: string;
  eyebrow: string;
  announcement: string;
  location: {
    city: string;
    district: string;
    state: string;
    country: string;
    displayString: string;
    serviceAreas: string[];
  };
  /**
   * WhatsApp Business number in international format without '+' or spaces.
   * Example: "919876543210" for an Indian number.
   * If set to an unconfigured placeholder, the interactive modal guides the user.
   */
  whatsappNumber: string;
  whatsappDisplay: string;
  defaultWhatsAppMessage: string;
  emailPlaceholder: string;
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  businessName: "HomeRole Interior",
  tagline: "Your Home. Your Style. Your Story.",
  eyebrow: "INTERIOR DESIGN STUDIO · SOHNA",
  announcement: "Beautiful interiors for modern living in Sohna & Gurugram.",
  location: {
    city: "Sohna",
    district: "Gurugram",
    state: "Haryana",
    country: "India",
    displayString: "Sohna, Gurugram, Haryana, India",
    serviceAreas: [
      "Sohna Town & South Gurugram",
      "Sohna Road (Badshahpur & Subhash Chowk)",
      "Golf Course Extension Road",
      "Southern Peripheral Road (SPR)",
      "New Gurugram (Sectors 81–95)",
      "Central Gurugram"
    ]
  },
  whatsappNumber: "919319929894",
  whatsappDisplay: "+91 9319929894",
  defaultWhatsAppMessage: "Hello HomeRole Interior, I am interested in interior design services for my home in Sohna/Gurugram. I would like to schedule an initial consultation.",
  emailPlaceholder: "homeroleinterior@gmail.com",
  socialLinks: [
    {
      id: "instagram",
      platform: "instagram",
      label: "Instagram",
      ariaLabel: "Follow HomeRole Interior on Instagram",
      url: "https://www.instagram.com/homerol_interior?avpt=cXVjYm1yZGwwanp2"
    },
    {
      id: "facebook-1",
      platform: "facebook",
      label: "Facebook",
      ariaLabel: "Follow HomeRole Interior on Facebook",
      url: "https://www.facebook.com/share/1CfvHMJoQm/"
    },
    {
      id: "facebook-2",
      platform: "facebook",
      label: "Facebook 2",
      ariaLabel: "Connect with HomeRole Interior on Facebook (Page 2)",
      url: "https://www.facebook.com/share/1GYwzFLJUs/"
    },
    {
      id: "youtube",
      platform: "youtube",
      label: "YouTube",
      ariaLabel: "Subscribe to HomeRole Interior on YouTube",
      url: "https://youtube.com/@homerolinterior?si=FyAVriq9wZbmvLqA"
    }
  ]
};

/**
 * Helper to test if the WhatsApp business number is configured with a real phone number
 */
export function isWhatsAppConfigured(number: string = siteConfig.whatsappNumber): boolean {
  if (!number || number.includes("REPLACE") || number === "0000000000" || number.length < 10) {
    return false;
  }
  return /^[0-9]{10,13}$/.test(number.replace(/\D/g, ''));
}
