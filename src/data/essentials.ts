import type { Category, CategoryId, Item } from "./checklist";

// Essentials have independent IDs: a broad visual check must not mark a
// more detailed technical check as complete when switching modes.
export const ESSENTIAL_CATEGORIES: Category[] = [
  { id: "exterior", label: "Walk around", count: 6 },
  { id: "interior", label: "Step inside", count: 6 },
  { id: "software", label: "Try the basics", count: 6 },
  { id: "docs", label: "Before you leave", count: 6 },
];
const rows: Record<string, [string, string][]> = {
  exterior: [
    [
      "Look over the bodywork",
      "Walk around in good light. Look for scratches, dents, chips, or finish differences and note where you find them.",
    ],
    [
      "Check the glass and lights",
      "Look at the windshield, roof glass, windows, and light housings for visible cracks or damage.",
    ],
    [
      "Open and close the doors",
      "Try each door. Check that it opens and closes normally and look for visibly uneven fit or loose seals.",
    ],
    [
      "Check the trunk and frunk",
      "Use the controls provided for your model. Check the storage areas and confirm both closures latch properly.",
    ],
    [
      "Look at all four wheels and tires",
      "Look for wheel scrapes, visible tire cuts or bulges, and missing trim. Ask your advisor about anything unusual.",
    ],
    [
      "Try the charge port door",
      "Open and close it using the vehicle controls. Look for visible damage. This does not verify charging performance.",
    ],
  ],
  interior: [
    [
      "Look over the seats and trim",
      "Check upholstery, dashboard, door panels, and headliner for visible marks, damage, or loose pieces.",
    ],
    [
      "Adjust your seat and mirrors",
      "Find a comfortable driving position and check that the fitted adjustment controls respond.",
    ],
    [
      "Check the seat belts",
      "Check that each belt pulls out, buckles, and retracts normally. Ask your advisor about any concern.",
    ],
    [
      "Try the windows",
      "Operate each window using its controls. Keep hands and objects clear of the openings.",
    ],
    [
      "Try heating and cooling",
      "Check airflow and try both temperature settings. Note unusual noises or a lack of response.",
    ],
    [
      "Check storage and floor space",
      "Open the glovebox and console. Look for loose trim or objects that could obstruct the pedals.",
    ],
  ],
  software: [
    [
      "Check the touchscreen",
      "Open a few menus. Look for visible screen damage and controls that do not respond.",
    ],
    [
      "Look for vehicle alerts",
      "Read any alerts on the screen and ask the advisor to explain unresolved warnings before you drive.",
    ],
    [
      "Check the camera views",
      "Open the camera views available on your model while safely parked. Note any blank or obstructed images.",
    ],
    [
      "Try the lights and signals",
      "With the vehicle parked, check the available exterior light and turn-signal controls. Ask for help checking the rear lights.",
    ],
    [
      "Try the audio",
      "Play audio at a comfortable volume and listen for obvious distortion or missing sound.",
    ],
    [
      "Connect the Tesla app",
      "Confirm the correct vehicle appears in your account. Set up your phone key if supported and check it with your advisor.",
    ],
  ],
  docs: [
    [
      "Match the car to your order",
      "Compare the VIN and ordered configuration with the vehicle and your delivery documents.",
    ],
    [
      "Check your keys",
      "Confirm the keys or key cards supplied for your order are present and work. Keep a backup available.",
    ],
    [
      "Confirm your ordered extras",
      "Check separately purchased equipment and accessories against your order. Included equipment varies by model and region.",
    ],
    [
      "Review your delivery paperwork",
      "Review the price, payment details, and documents provided. Ask your advisor to explain anything that differs from your agreement.",
    ],
    [
      "Record any concerns with your advisor",
      "Review your flagged items, take photos with your phone, and ask for written confirmation of any agreed follow-up.",
    ],
    [
      "Get ready for your first drive",
      "Check that you understand the controls, have enough charge for your route, and know how to contact service or roadside assistance.",
    ],
  ],
};
export const ESSENTIAL_ITEMS = Object.fromEntries(
  ESSENTIAL_CATEGORIES.map((c) => [
    c.id,
    rows[c.id].map(([title, spec], i) => ({
      id: `ESS_${c.id}_${i + 1}`,
      title,
      spec,
    })),
  ]),
) as Partial<Record<CategoryId, Item[]>>;
export const ESSENTIAL_IDS = ESSENTIAL_CATEGORIES.flatMap((c) =>
  ESSENTIAL_ITEMS[c.id]!.map((i) => i.id),
);
export const ESSENTIAL_TOTAL = ESSENTIAL_IDS.length;
