/**
 * YUGMA 2027 — Version 3.0
 * Centralised Event Configuration
 *
 * Update links, official announcements, dates, and prize totals here.
 * Leave any field empty ("") while awaiting official announcement — the UI
 * gracefully renders clean placeholder states without broken links or fake data.
 */

export const EVENT_CONFIG = {
  brand: {
    name: "YUGMA",
    year: "2027",
    version: "3.0",
    versionLabel: "VERSION 3.0",
    fullTitle: "YUGMA 2027 — Version 3.0",
    tagline: "National-Level Technology Festival & 24-Hour AI Hackathon",
    organizer: "Department of Information Science & Engineering",
    association: "IEEE Computer Society Student Chapter",
    institution: "Jawaharlal Nehru New College of Engineering (JNNCE)",
    institutionShort: "JNNCE",
    campusAddress: "Navule, Shivamogga, Karnataka – 577204, India",
    previousEditionLabel: "YUGMA 2.0 Archive",
    previousEditionUrl: "https://jnnce.ac.in/techfest/yugma2.0.html",
  },

  /**
   * Official Event Schedule Status
   * Do not invent dates. Update `dateDisplay` and `countdownTargetIso` once announced.
   */
  schedule: {
    editionStatus: "Dates To Be Announced",
    dateDisplay: "Date TBA • 2027 Edition",
    durationLabel: "24-Hour Flagship Hackathon (Proposed Format)",
    venueShort: "JNNCE Campus, Shivamogga",
    countdownTargetIso: "", // e.g. "2027-07-24T09:00:00+05:30" when announced
  },

  /**
   * Flagship Hackathon Configuration
   */
  hackathon: {
    name: "Flagship AI Hackathon",
    subtitle: "Edition 3.0 — Official Title & Theme To Be Announced",
    prizePoolDisplay: "TBA",
    prizePoolLabel: "Official Prize Pool To Be Announced",
    teamSizeDisplay: "TBA",
    registrationFeeDisplay: "TBA",
    registrationStatus: "Coming Soon",
    registrationUrl: "", // Paste official Google Form / Devfolio / Portal URL here
    brochureUrl: "",     // Paste official PDF brochure URL here
    rulebookUrl: "",     // Paste official rulebook URL here
    submissionUrl: "",   // Paste project submission portal URL here
  },

  /**
   * Verified Official Contact & Social Channels
   * Email sourced from official JNNCE YUGMA 2.0 reference page.
   * Leave social URLs empty ("") until official 2027 links are confirmed.
   */
  contact: {
    email: "iseieeejnnce@gmail.com",
    mapsUrl: "https://maps.google.com/?q=Jawaharlal+Nehru+New+College+of+Engineering+Navule+Shivamogga",
    websiteUrl: "https://jnnce.ac.in",
    social: {
      instagram: "",
      linkedin: "",
      youtube: "",
      x: "",
    },
  },
};
