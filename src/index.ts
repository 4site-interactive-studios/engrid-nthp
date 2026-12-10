import {
  Options,
  App,
  DonationFrequency,
  DonationAmount,
} from "@4site/engrid-scripts"; // Uses ENGrid via NPM
// import { Options, App, DonationFrequency } from "../../engrid/packages/scripts"; // Uses ENGrid via Visual Studio Workspace

import "./sass/main.scss";
import { customScript } from "./scripts/main";
import { MembershipBenefitsModal } from "./scripts/membership-benefits-modal";
import DonationLightboxForm from "./scripts/donation-lightbox-form";
import { setAchAvailability } from "./scripts/ach-available";
import { MembershipBenefitsWidget } from "./scripts/membership-benefits-widget";
import { premiumGiftCheckbox } from "./scripts/premium-gift-checkbox";

const options: Options = {
  applePay: false,
  CapitalizeFields: true,
  ClickToExpand: true,
  CurrencySymbol: "$",
  DecimalSeparator: ".",
  ThousandsSeparator: ",",
  MediaAttribution: true,
  SkipToMainContentLink: true,
  SrcDefer: true,
  PreferredPaymentMethod: {
    preferredPaymentMethodField: "supporter.NOT_TAGGED_128",
    defaultPaymentMethod: ["card"],
  },
  ProgressBar: true,
  Placeholders: {
    ".en__field--donationAmt.en__field--withOther .en__field__input--other":
      "Other",
  },
  Debug: App.getUrlParameter("debug") == "true" ? true : false,
  MinAmount: 5,
  MaxAmount: 25000,
  MinAmountMessage: "Minimum gift amount is $5",
  MaxAmountMessage: "Maximum gift amount is $25,000",
  VGS: {
    "transaction.ccnumber": {
      css: {
        "@font-face": {
          "font-family": "Gibson",
          "font-style": "normal",
          "font-weight": "400",
          "font-display": "swap",
          src: `url("https://acb0a5d73b67fccd4bbe-c2d8138f0ea10a18dd4c43ec3aa4240a.ssl.cf5.rackcdn.com/10028/gibson-light-webfont.woff2") format("woff2"), url("https://acb0a5d73b67fccd4bbe-c2d8138f0ea10a18dd4c43ec3aa4240a.ssl.cf5.rackcdn.com/10028/gibson-light-webfont.woff") format("woff")`,
          "unicode-range":
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
        },
      },
    },
    "transaction.ccvv": {
      css: {
        "@font-face": {
          "font-family": "Gibson",
          "font-style": "normal",
          "font-weight": "400",
          "font-display": "swap",
          src: `url("https://acb0a5d73b67fccd4bbe-c2d8138f0ea10a18dd4c43ec3aa4240a.ssl.cf5.rackcdn.com/10028/gibson-light-webfont.woff2") format("woff2"), url("https://acb0a5d73b67fccd4bbe-c2d8138f0ea10a18dd4c43ec3aa4240a.ssl.cf5.rackcdn.com/10028/gibson-light-webfont.woff") format("woff")`,
          "unicode-range":
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
        },
      },
    },
  },
  onLoad: () => {
    new MembershipBenefitsModal();
    new MembershipBenefitsWidget();
    premiumGiftCheckbox();
    customScript(App, DonationFrequency);

    (<any>window).DonationLightboxForm = DonationLightboxForm;
    if (App.getBodyData("subtheme") === "multistep") {
      new DonationLightboxForm(DonationAmount, DonationFrequency, App);
    }
  },
  onResize: () => console.log("Starter Theme Window Resized"),
};
// Temporary ENgrid showif-ach-available copy; remove after upgrading past v0.28.14 to a release that includes it.
// Not in onLoad because onLoad runs too late. By then ENgrid has already decided which payment option to select, using the button's visibility at that moment.
if (document.readyState !== "loading") {
  setAchAvailability();
} else {
  document.addEventListener("DOMContentLoaded", setAchAvailability);
}
new App(options);
