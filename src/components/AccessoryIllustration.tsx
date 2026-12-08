// Unbranded category illustrations, not photographs of a recommended product.
export function AccessoryIllustration({ id }: { id: string }) {
  const paths: Record<string, string[]> = {
    "microfiber-cloths": [
      "M55 117l116-29 65 30-116 34zM55 117v13l65 34 116-33v-13",
      "M55 92l116-29 65 30-116 34zM55 92v13l65 34 116-33V93",
      "M55 67l116-29 65 30-116 34zM55 67v13l65 34 116-33V68",
      "M76 68l94-23 43 21",
    ],
    "tire-pressure-gauge": [
      "M108 44h52l17 21v38l-23 17v45h-48V89L88 74V57z",
      "M118 60h36v23h-36zM120 96h22v12h-22zM116 130h28M116 142h28",
      "M88 57L69 44 57 62l31 12M65 51l11 8",
    ],
    "floor-mats": [
      "M57 41h69l12 31-7 77H48l-4-69z",
      "M157 49h64l14 41-6 59h-81l-3-65z",
      "M61 75h56m-56 16h56m-56 16h56m-56 16h56",
      "M160 80h57m-57 16h57m-57 16h57m-57 16h57",
    ],
    "console-organizer": [
      "M52 62l153-20 35 89-158 25z",
      "M52 62v27l30 92 158-26v-24M82 156v25",
      "M68 72l126-17 28 65-128 20zM137 63l22 66M83 105l124-18",
    ],
    sunshade: [
      "M43 139l24-82q5-15 23-16h112q17 1 22 16l24 82z",
      "M83 46l-25 88M101 46l-14 88M119 46l-3 88M137 60l8 74M155 60l19 74M173 46l30 88M191 46l41 88",
      "M129 41v16h35V41",
    ],
    "mud-flaps": [
      "M68 40h59v103q-6 18-29 18H68zM163 40h59v121h-29q-24-2-30-20z",
      "M81 61h31v75M177 61h31v75",
    ],
    "screen-protector": [
      "M47 43h189v112H47z",
      "M56 52h171v94H56zM71 126l51-56M87 132l32-36",
      "M236 43l-23 23h23",
    ],
    "sentry-drive": [
      "M90 52h112q10 0 10 10v79q0 10-10 10H90q-10 0-10-10V62q0-10 10-10z",
      "M91 64h110M91 139h110M113 151v15q0 12 19 12h91q29 0 29-28V96",
      "M244 74h16v22h-16zM110 89h34M110 101h56",
    ],
    "tire-kit": [
      "M68 73h105q7 0 7 7v68q0 7-7 7H68q-7 0-7-7V80q0-7 7-7z",
      "M84 73V57h74v16M180 130h30q26 0 26-26V65",
      "M125 108a21 21 0 1 1-42 0 21 21 0 1 1 42 0M104 108l10-11M139 99h25M139 112h25",
    ],
    "mobile-connector": [
      "M83 51q-45-8-45 39v40q0 32 32 32h127q39 0 39-36V96",
      "M95 37h20q12 0 12 12v64q0 12-12 12H95q-12 0-12-12V49q0-12 12-12z",
      "M105 125v17M96 56h18M228 95l-10-26 10-23 24 11-8 28zM230 47l4-12 19 8-4 12",
    ],
  };
  return (
    <div className="accessory-art" aria-hidden="true">
      <svg
        viewBox="0 0 290 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {paths[id]?.map((d, i) => (
          <path d={d} key={i} />
        ))}
      </svg>
    </div>
  );
}
