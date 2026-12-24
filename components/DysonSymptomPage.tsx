import Link from "next/link";
import { DysonStructuredData } from "./DysonStructuredData";
import { ManufacturerPage } from "./ManufacturerPage";
import { PolicyTable } from "./PolicyTable";
import {
  ActionChecklist,
  QuickAnswer,
  RelatedLinks,
} from "./ReferenceCallouts";
import { Sources } from "./Sources";

type SymptomPage = {
  slug: string;
  title: string;
  metadataTitle: string;
  metadataDescription: string;
  intro: string;
  shortAnswer: {
    body: string;
    bullets: string[];
  };
  usuallyMeans: string[][];
  smallerFixes: string[][];
  biggerRepair: string[][];
  checklist: string[];
  repairReplace: {
    body: string;
    rows: string[][];
  };
};

export const dysonSymptomPages: Record<string, SymptomPage> = {
  "battery-not-holding-charge": {
    slug: "battery-not-holding-charge",
    title: "Dyson battery not holding charge after warranty",
    metadataTitle: "Dyson Battery Not Holding Charge After Warranty",
    metadataDescription:
      "A practical Dyson battery guide for post-warranty owners, focused on when the issue looks like a battery swap and when it may point to a larger repair decision.",
    intro:
      "If your Dyson charges normally and only the runtime has dropped, a replacement battery may be worth pricing. If it will not charge, cuts out, or has several problems, confirm the fault before buying a battery.",
    shortAnswer: {
      body:
        "Short runtime after a full charge is a reason to investigate the battery, especially if the vacuum otherwise works normally. Failure to charge can also involve the charger, dock, or machine. A new battery is a poor first purchase if you have not narrowed down which part is at fault.",
      bullets: [
        "A weak or short-running battery can still be a contained replacement-part issue.",
        "Charging problems, sudden cut-outs, or repeated failures after a battery change point to a larger repair question.",
        "The decision changes once the battery is no longer the only worn or uncertain part of the machine.",
      ],
    },
    usuallyMeans: [
      [
        "Short runtime after a full charge",
        "Often starts as a battery-age question",
        "The decision is more contained if the rest of the machine still works normally.",
      ],
      [
        "Machine stops soon after starting",
        "Could be battery load, airflow restriction, or protection behavior",
        "The same symptom can look like battery trouble while the cause sits elsewhere.",
      ],
      [
        "Battery will not charge or hold charge",
        "May involve the battery, charger, dock, or charging path",
        "That distinction matters before treating it as a simple parts order.",
      ],
    ],
    smallerFixes: [
      [
        "Battery pack",
        "The symptom is mainly shorter runtime or a clear failure to hold charge",
        "This stays more manageable when the machine behaves normally with power available.",
      ],
      [
        "Charger or dock contact",
        "Charging is inconsistent or the machine does not seem to take power",
        "This is still a narrower issue if the machine itself runs normally once charged.",
      ],
      [
        "Filter or airflow restriction",
        "The machine cuts out under load and makes the battery look weaker than it is",
        "This is why battery symptoms should be separated from airflow symptoms before pricing a repair.",
      ],
    ],
    biggerRepair: [
      [
        "Main-body charging fault",
        "A new battery or charger does not settle the problem",
        "The repair stops being a battery lookup and becomes a machine-body decision.",
      ],
      [
        "Control or power fault",
        "The machine shuts down unpredictably instead of only showing reduced runtime",
        "Intermittent behavior can make the repair harder to compare with a simple part replacement.",
      ],
      [
        "Battery is one of several aging signs",
        "Runtime, suction, attachments, or body wear are all declining",
        "Fixing one battery issue may not restore confidence in the whole machine.",
      ],
    ],
    checklist: [
      "Separate short runtime from failure to charge; those are not the same repair question.",
      "Check whether the machine still loses power after basic airflow and filter issues are ruled out.",
      "Confirm whether the issue follows the battery, the charger, or the machine body before comparing repair paths.",
      "If the machine has several aging problems at once, treat the battery as part of a larger repair-or-replace decision.",
    ],
    repairReplace: {
      body:
        "Battery problems are easier to justify when the fault is narrow and the rest of the machine still feels strong. Replacement starts to enter the conversation when a battery fix would only solve one problem on a machine that is already showing broader wear, repeated cut-outs, or uncertain charging behavior.",
      rows: [
        [
          "Repair still looks contained",
          "The likely fix is a battery, charger, or another clear power-path part.",
          "The rest of the machine still works well enough to make one more repair feel proportionate.",
        ],
        [
          "Replacement starts to matter",
          "The battery issue sits alongside weak suction, repeated shutdowns, or other aging signs.",
          "The next spend may not restore the machine enough to avoid another repair soon.",
        ],
      ],
    },
  },
  "keeps-pulsing": {
    slug: "keeps-pulsing",
    title: "Dyson keeps pulsing after warranty",
    metadataTitle: "Dyson Keeps Pulsing After Warranty",
    metadataDescription:
      "A post-warranty guide to Dyson pulsing, focused on airflow restrictions, replacement parts, and when the symptom may point to a larger repair.",
    intro:
      "Dyson pulsing after warranty usually raises one question first: is this still an airflow or upkeep problem, or has it moved into a repair that costs more than a simple filter or blockage fix?",
    shortAnswer: {
      body:
        "Most Dyson pulsing searches start with a machine that starts and stops in short bursts. That often points toward airflow restriction or protection behavior, but the important part is what remains after the simpler causes are ruled out. If the pulsing continues after the obvious maintenance path, the repair can move from a small fix into motor, control, or main-body territory.",
      bullets: [
        "Pulsing often begins as an airflow restriction question.",
        "A filter, blockage, bin seal, or cleaner-head issue is very different from an internal fault.",
        "After warranty, the cost question changes once pulsing does not respond to the smaller fixes.",
      ],
    },
    usuallyMeans: [
      [
        "Starts and stops repeatedly",
        "Usually connected to airflow restriction or protection behavior at first",
        "The visible symptom does not tell you whether the repair is small or large.",
      ],
      [
        "Pulsing mainly on certain attachments",
        "May point to a cleaner head, wand, or attachment restriction",
        "That is a narrower path than a machine that pulses across every setup.",
      ],
      [
        "Pulsing returns after basic upkeep",
        "The issue may sit deeper than the filter or visible blockage",
        "This is where repair cost and service path start to matter more.",
      ],
    ],
    smallerFixes: [
      [
        "Filter or airflow restriction",
        "Pulsing appears with reduced airflow or after maintenance has been delayed",
        "This is the most contained version of the problem when it resolves cleanly.",
      ],
      [
        "Cleaner head or attachment blockage",
        "The machine behaves differently depending on the tool attached",
        "The repair may stay tied to one part instead of the whole machine.",
      ],
      [
        "Bin, seal, or fit issue",
        "The machine has air leaks, poor seating, or a part that is not locking in cleanly",
        "This can still be a parts issue if the main body is not the source.",
      ],
    ],
    biggerRepair: [
      [
        "Motor or airflow system fault",
        "Pulsing continues after filters, blockages, and attachments are ruled out",
        "The symptom may be smaller than the repair behind it.",
      ],
      [
        "Control or sensor behavior",
        "The machine reacts inconsistently rather than simply losing airflow",
        "That can push the repair toward service handling instead of a visible part.",
      ],
      [
        "Repeated pulsing on an older machine",
        "The issue keeps returning with other wear signs",
        "The question becomes whether another repair restores enough value.",
      ],
    ],
    checklist: [
      "Separate pulsing on one attachment from pulsing across the whole machine.",
      "Look for a clear airflow restriction before treating the issue as an internal fault.",
      "If the symptom returns after maintenance, compare repair paths instead of only searching for a part.",
      "If pulsing sits alongside weak suction or cutting out, read it as a broader machine-confidence issue.",
    ],
    repairReplace: {
      body:
        "Pulsing is worth treating as a smaller repair when it traces back to airflow, filters, seals, or one attachment. Replacement starts to make more sense when the machine keeps pulsing after the simpler path, especially if the repair is likely to involve the main body, motor area, or repeated service handling.",
      rows: [
        [
          "Repair still looks contained",
          "The pulsing is tied to airflow, maintenance, or one replaceable part.",
          "The repair is still about restoring a specific blocked or worn area.",
        ],
        [
          "Replacement starts to matter",
          "The pulsing continues after the simple checks or appears with several other symptoms.",
          "The repair may be moving into a larger machine-body or service decision.",
        ],
      ],
    },
  },
  "loses-suction": {
    slug: "loses-suction",
    title: "Dyson losing suction after warranty",
    metadataTitle: "Dyson Losing Suction After Warranty",
    metadataDescription:
      "A post-warranty guide to Dyson suction loss, focused on whether the issue is airflow upkeep, a replacement part, or a larger repair decision.",
    intro:
      "Loss of suction after warranty is not automatically a major repair. The decision turns on whether airflow is being restricted by a contained issue or whether the machine has a body, seal, cyclone, or motor-related problem behind the weak suction.",
    shortAnswer: {
      body:
        "Most people searching for Dyson losing suction want to know whether the machine just needs upkeep or whether the repair is about to get expensive. Weak suction can start with filters, blockages, seals, or attachments, but it becomes a different decision when suction loss appears across the whole machine or returns after the obvious airflow path has been handled.",
      bullets: [
        "Suction loss is often an airflow-path problem before it is a replacement decision.",
        "The repair grows when the issue moves from one blocked or worn part into the body, cyclone, seals, or motor area.",
        "After warranty, the useful question is whether suction can be restored with a contained fix or whether the whole machine is aging.",
      ],
    },
    usuallyMeans: [
      [
        "Weak pickup or poor airflow",
        "Often starts with filters, blockages, or a restricted airflow path",
        "This stays smaller if the issue is limited and clears cleanly.",
      ],
      [
        "Suction changes by attachment",
        "May point to a cleaner head, wand, hose, or tool issue",
        "That is different from a machine that loses suction everywhere.",
      ],
      [
        "Suction stays weak across the machine",
        "May point toward seals, cyclone, body fit, or a deeper airflow fault",
        "That is where cost and repair scope start to jump.",
      ],
    ],
    smallerFixes: [
      [
        "Filter or blockage path",
        "Airflow improves after routine maintenance or clearing a restriction",
        "The issue stays closer to upkeep than repair economics.",
      ],
      [
        "Cleaner head, wand, or hose",
        "Loss of suction changes when a specific part is attached or removed",
        "This can stay a parts decision if the main unit is still strong.",
      ],
      [
        "Bin fit or seal seating",
        "Air leaks or poor seating are visible around removable parts",
        "A visible fit issue is more contained than an internal airflow fault.",
      ],
    ],
    biggerRepair: [
      [
        "Cyclone or body leak",
        "Suction remains weak even when common restrictions are ruled out",
        "The repair may involve more than a small consumable part.",
      ],
      [
        "Motor or internal airflow fault",
        "Weak suction appears with pulsing, overheating behavior, or shutdowns",
        "This moves the decision toward service handling and repair cost ranges.",
      ],
      [
        "Multiple worn parts",
        "Seals, attachments, filters, and runtime all feel weaker",
        "One fix may not bring the machine back enough to justify the spend.",
      ],
    ],
    checklist: [
      "Separate suction loss on one tool from suction loss across the whole machine.",
      "Check whether airflow improves after the normal filter and blockage path before pricing a repair.",
      "Look for seal, bin, wand, or cleaner-head clues before assuming a motor problem.",
      "If weak suction appears with pulsing or cutting out, treat it as a larger repair decision.",
    ],
    repairReplace: {
      body:
        "Suction loss is easier to repair when one airflow restriction or one worn part explains the problem. Replacement becomes more relevant when suction loss is one part of a wider decline, especially if the likely repair involves the body, cyclone, motor area, or more than one worn component.",
      rows: [
        [
          "Repair still looks contained",
          "The suction problem is tied to a filter, blockage, attachment, seal, or another clear part.",
          "The repair is still about one weak point in the airflow path.",
        ],
        [
          "Replacement starts to matter",
          "The machine has weak suction across setups or several airflow-related problems at once.",
          "The cost may move beyond a simple part and into a larger assembly or service path.",
        ],
      ],
    },
  },
  "wont-turn-on": {
    slug: "wont-turn-on",
    title: "Dyson won't turn on after warranty",
    metadataTitle: "Dyson Won't Turn On After Warranty",
    metadataDescription:
      "A post-warranty guide for a Dyson that will not turn on, focused on power-path clues, repair scope, and when replacement may enter the decision.",
    intro:
      "A Dyson that will not turn on after warranty can be a simple power-path issue, but it can also be the point where battery, switch, control, or main-body repair costs start to matter.",
    shortAnswer: {
      body:
        "Most searches for a Dyson that will not turn on start with the hope that the problem is a battery, charger, or reset-type issue. The more important post-warranty question is what happens after the obvious power path is ruled out. If the machine still stays dead, the repair may involve controls, switching, or the main body rather than a simple replacement part.",
      bullets: [
        "A dead machine is not automatically the same as a dead battery.",
        "The repair stays smaller when the problem is tied to charging, contact, or a clear replaceable part.",
        "The decision gets bigger when the machine still will not power on after the obvious power-path clues are checked.",
      ],
    },
    usuallyMeans: [
      [
        "No response from the machine",
        "Could be battery, charger, contact, switch, or internal control behavior",
        "The symptom is clear, but the repair size is not clear yet.",
      ],
      [
        "Will not turn on after charging",
        "May point away from simple low battery and toward charging path or machine-body fault",
        "That is where parts lookup can stop being enough.",
      ],
      [
        "Turns on briefly, then stops",
        "May overlap with battery load, airflow restriction, or protection behavior",
        "This may be closer to cutting out than a simple no-power issue.",
      ],
    ],
    smallerFixes: [
      [
        "Battery or charger",
        "The machine shows charging or runtime behavior that points to the power supply path",
        "This is more contained when the main body behaves normally with known-good power.",
      ],
      [
        "Dock or contact issue",
        "Charging behavior is inconsistent or depends on how the machine is seated",
        "The repair may stay outside the main body if contact or charging hardware is the issue.",
      ],
      [
        "Airflow protection overlap",
        "The machine starts briefly but stops under load",
        "This should be separated from a true no-power fault before pricing service.",
      ],
    ],
    biggerRepair: [
      [
        "Switch or trigger fault",
        "Power fails to engage even when charging appears normal",
        "The repair may involve the control area rather than a battery swap.",
      ],
      [
        "Main-body power electronics",
        "Battery and charger clues do not explain the failure",
        "This is where repair cost can move into major-repair territory.",
      ],
      [
        "Dead machine plus other aging signs",
        "The no-power issue appears on a machine already showing weak suction, poor runtime, or repeated faults",
        "One repair may not restore confidence in the machine.",
      ],
    ],
    checklist: [
      "Separate a true no-power fault from a machine that turns on briefly and then cuts out.",
      "Confirm whether charging behavior points to the battery, charger, dock, or the machine body.",
      "If battery and charger clues do not explain the failure, compare repair options instead of only searching for parts.",
      "If the machine is already worn in other ways, treat the no-power fault as a repair-versus-replacement decision.",
    ],
    repairReplace: {
      body:
        "A no-power issue is more repairable when it points to a battery, charger, dock, or other clear part. Replacement becomes part of the decision when the failure looks internal, when the repair path is uncertain, or when the machine already has enough wear that another major repair may not restore much confidence.",
      rows: [
        [
          "Repair still looks contained",
          "The issue appears tied to battery, charging, contacts, or another clear power-path part.",
          "The repair is still a targeted fix rather than a broad machine diagnosis.",
        ],
        [
          "Replacement starts to matter",
          "The machine remains dead after the obvious power-path causes are ruled out.",
          "The repair may involve the main body, controls, or a costlier service path.",
        ],
      ],
    },
  },
  "cutting-out": {
    slug: "cutting-out",
    title: "Dyson cutting out after warranty",
    metadataTitle: "Dyson Cutting Out After Warranty",
    metadataDescription:
      "A post-warranty guide to a Dyson cutting out, focused on the difference between airflow, battery, protection behavior, and larger repair decisions.",
    intro:
      "A Dyson cutting out after warranty usually sits between three possibilities: airflow restriction, battery or power drop, or a larger fault that needs repair evaluation rather than another quick parts search.",
    shortAnswer: {
      body:
        "Most people searching for Dyson cutting out are trying to find out whether the machine is protecting itself, losing power, or developing an internal fault. After warranty, the important split is whether the cut-out follows a simple pattern or whether it keeps happening after filters, airflow, battery, and obvious load issues have been separated.",
      bullets: [
        "Cutting out can be airflow, battery load, protection behavior, or internal repair territory.",
        "The repair stays smaller when the trigger is clear and tied to one part or one condition.",
        "It becomes a bigger decision when cut-outs are intermittent, recurring, or paired with weak suction or pulsing.",
      ],
    },
    usuallyMeans: [
      [
        "Stops during use",
        "Often starts with airflow restriction, battery load, or protection behavior",
        "The first question is whether the shutoff follows a repeatable pattern.",
      ],
      [
        "Cuts out on high load or certain tools",
        "May point toward battery strain, cleaner-head resistance, or airflow restriction",
        "That can stay narrower than a machine that cuts out in every setup.",
      ],
      [
        "Cuts out randomly",
        "May point toward control, power, or internal machine behavior",
        "Unpredictable cut-outs make repair scope harder to compare.",
      ],
    ],
    smallerFixes: [
      [
        "Filter or blockage",
        "Cut-outs happen with restricted airflow or under load",
        "This is still the smaller version if airflow work resolves the behavior.",
      ],
      [
        "Battery under load",
        "The machine runs briefly, then stops when demand rises",
        "This may stay a battery decision if the rest of the machine is stable.",
      ],
      [
        "Cleaner head or attachment resistance",
        "The issue appears with one tool more than others",
        "That can point to a part or attachment path rather than a full machine repair.",
      ],
    ],
    biggerRepair: [
      [
        "Main-body or control fault",
        "Cut-outs happen without a clear airflow, tool, or battery pattern",
        "The repair may need service handling instead of a simple parts lookup.",
      ],
      [
        "Motor-area issue",
        "Cutting out appears with pulsing, weak suction, heat, or repeated shutdowns",
        "The symptom may be tied to a larger internal repair.",
      ],
      [
        "Recurring shutdown on an older machine",
        "The machine has a history of battery, suction, or power problems",
        "Another repair may not solve the wider confidence problem.",
      ],
    ],
    checklist: [
      "Separate cutting out under load from cutting out at random.",
      "Look at whether the issue changes by tool, power mode, or battery state before comparing repair costs.",
      "If cutting out appears with pulsing or weak suction, treat airflow and motor-load issues together.",
      "If the shutdown pattern is unpredictable, compare repair options and replacement pressure rather than only looking for a part.",
    ],
    repairReplace: {
      body:
        "Cutting out is easier to justify repairing when the pattern points to a clear airflow, battery, or attachment issue. Replacement starts to matter when the machine shuts down unpredictably, has several symptoms at once, or needs a repair path that may involve controls, motor area, or the main body.",
      rows: [
        [
          "Repair still looks contained",
          "The cut-out follows a clear pattern tied to airflow, battery load, or one attachment.",
          "The repair still looks like a targeted fix rather than a whole-machine problem.",
        ],
        [
          "Replacement starts to matter",
          "The machine cuts out unpredictably or alongside several other signs of decline.",
          "The repair may become a larger service decision with less confidence afterward.",
        ],
      ],
    },
  },
};

const relatedLinks = [
  { href: "/dyson", label: "Dyson warranty and repair question hub" },
  {
    href: "/dyson/warranty-expired/usa",
    label: "Dyson warranty claim after expiration",
  },
  {
    href: "/dyson/common-problems/usa",
    label: "Dyson common problems after warranty",
  },
  {
    href: "/dyson/cost-ranges/usa",
    label: "Dyson repair costs after warranty",
  },
  {
    href: "/dyson/repair-options/usa",
    label: "Dyson after-warranty service options",
  },
  {
    href: "/dyson/replace-vs-repair/usa",
    label: "Repair or replace a Dyson after warranty",
  },
];

const symptomLinks = [
  {
    href: "/dyson/battery-not-holding-charge/usa",
    label: "Dyson battery not holding charge after warranty",
  },
  {
    href: "/dyson/keeps-pulsing/usa",
    label: "Dyson keeps pulsing after warranty",
  },
  {
    href: "/dyson/loses-suction/usa",
    label: "Dyson losing suction after warranty",
  },
  {
    href: "/dyson/wont-turn-on/usa",
    label: "Dyson won't turn on after warranty",
  },
  {
    href: "/dyson/cutting-out/usa",
    label: "Dyson cutting out after warranty",
  },
];

export function DysonSymptomLinks({
  title = "Dyson symptom pages after warranty",
}: {
  title?: string;
}) {
  return <RelatedLinks title={title} links={symptomLinks} />;
}

export function DysonSymptomPage({ page }: { page: SymptomPage }) {
  return (
    <ManufacturerPage
      title={page.title}
      compactHeader
      intro={page.intro}
      region="usa"
      manufacturer="Dyson"
      extraNavItems={[{ name: "Parts", slug: "parts-support" }]}
    >
      <DysonStructuredData
        title={page.title}
        description={page.metadataDescription}
        path={`/dyson/${page.slug}/usa`}
        region="usa"
      />
      <QuickAnswer title="Short answer" bullets={page.shortAnswer.bullets}>
        <p>{page.shortAnswer.body}</p>
        {page.slug === "battery-not-holding-charge" && (
          <ul>
            <li>Battery confirmed? <Link href="/dyson/parts-support/usa">Find parts by model</Link>.</li>
            <li>Fault still unclear? <Link href="/dyson/repair-options/usa">Compare service options</Link>.</li>
            <li>Several faults or a high quote? <Link href="/dyson/replace-vs-repair/usa">Decide whether to repair or replace</Link>.</li>
          </ul>
        )}
      </QuickAnswer>

      <h3>What this symptom usually means</h3>
      <PolicyTable
        headers={["What you notice", "What it usually suggests", "Why it matters after warranty"]}
        rows={page.usuallyMeans}
      />

      <h3>Smaller-fix possibilities</h3>
      <PolicyTable
        headers={["Possible cause", "When it fits the symptom", "Why it stays more contained"]}
        rows={page.smallerFixes}
      />

      <h3>When it may become a bigger repair</h3>
      <PolicyTable
        headers={["What changes", "What it looks like", "Why the decision gets bigger"]}
        rows={page.biggerRepair}
      />

      <section className="grid-2">
        <ActionChecklist
          title="What to check before paying for repair"
          items={page.checklist}
        />

        <RelatedLinks title="Related Dyson pages" links={relatedLinks} />
      </section>

      <h3>Repair vs replacement considerations</h3>
      <p>{page.repairReplace.body}</p>
      <PolicyTable
        headers={["Decision direction", "What points that way", "What it changes"]}
        rows={page.repairReplace.rows}
      />

      <section className="editorial-note">
        <strong>Where this fits in the Dyson section.</strong>
        <p>
          This page is only a symptom-level starting point. If the issue is
          still about coverage, start with{" "}
          <Link href="/dyson/warranty-expired/usa">
            Dyson warranty claim after expiration
          </Link>
          . If it has already become a paid repair question, compare{" "}
          <Link href="/dyson/cost-ranges/usa">
            Dyson repair cost ranges
          </Link>{" "}
          with{" "}
          <Link href="/dyson/repair-options/usa">
            Dyson repair options after warranty
          </Link>
          .
        </p>
      </section>

      <Sources
        items={[
          { label: "Dyson Support", href: "https://www.dyson.com/support" },
          {
            label: "Dyson Spare Parts",
            href: "https://www.dyson.com/support/journey/spare-parts",
          },
        ]}
      />
    </ManufacturerPage>
  );
}
