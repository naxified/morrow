export interface NewsletterSignup {
  email: string;
  /** Welcome code for 15% off, null once it has been used */
  discountCode: string | null;
  alreadySubscribed: boolean;
}

export interface DiscountCheck {
  code: string;
  valid: boolean;
  percentOff: number;
}
