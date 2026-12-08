export const FEATURED_PICKS = ["floor-mats", "console-organizer", "sunshade"];
export const PICK_COPY: Record<
  string,
  { title: string; tag: string; why: string; skip: string; fit: string }
> = {
  "floor-mats": {
    title: "All-weather floor mats",
    tag: "For messy everyday life",
    why: "A practical place to start if wet shoes, mud, or spills are part of your routine.",
    skip: "Your current mats already handle your weather and cleanup needs.",
    fit: "Match the model, model year, seating configuration, and cabin generation.",
  },
  "console-organizer": {
    title: "A console organizer",
    tag: "For the little things",
    why: "Keep keys, cards, and small essentials within reach instead of at the bottom of the console.",
    skip: "You prefer an open console or keep your things in a bag.",
    fit: "Console designs vary. Match the tray to your exact console and model year.",
  },
  sunshade: {
    title: "A fitted windshield shade",
    tag: "For outdoor parking",
    why: "Worth a look when your car regularly sits in direct sun at work or at home.",
    skip: "You usually park under cover.",
    fit: "Choose the windshield fit for your model and generation, not a universal size.",
  },
  "mud-flaps": {
    title: "Mud flaps",
    tag: "For gravel and slush",
    why: "Consider them if your usual roads throw debris onto the lower bodywork.",
    skip: "The car already has suitable flaps installed.",
    fit: "Check the body generation and mounting points; inspect what is already fitted.",
  },
  "screen-protector": {
    title: "A screen protector",
    tag: "A matter of preference",
    why: "Compare matte and clear finishes if you want a different feel or finish on the display.",
    skip: "You are happy with the bare screen and its existing coating.",
    fit: "Confirm screen dimensions and coating compatibility for your exact vehicle.",
  },
  "sentry-drive": {
    title: "Recording storage",
    tag: "Only if you need an upgrade",
    why: "Consider more storage if the drive already in your car does not meet your recording needs.",
    skip: "The existing drive works well and has enough capacity.",
    fit: "Check the recording-storage requirements in your vehicle manual.",
  },
  "tire-kit": {
    title: "A tire inflator & repair kit",
    tag: "For your roadside plan",
    why: "Compare roadside equipment alongside the assistance coverage you already have.",
    skip: "You prefer to rely on roadside assistance rather than carry repair equipment.",
    fit: "Confirm the vehicle outlet voltage, power limits, and tire compatibility before buying.",
  },
  "mobile-connector": {
    title: "Portable charging",
    tag: "Plan around your outlets",
    why: "Consider a portable option when you have a suitable charging location away from your regular setup.",
    skip: "Your current charging setup already covers the places you visit.",
    fit: "Match the vehicle, region, electrical supply, and adapter. Ask an installer about unfamiliar outlets.",
  },
};
