export type Domain = "web" | "ai" | "systems";
export type DomainFilter = "all" | Domain;

export type PlateSpec =
    | {
          kind: "image";
          src: string;
          alt: string;
          caption: string;
          tag: string;
          position?: string;
          fit?: "cover" | "contain";
          tone?: "paper" | "ink";
      }
    | {
          kind: "diagram";
          name: "email" | "snuggle" | "onion" | "unmixer";
          alt: string;
          caption: string;
          tag: string;
      };

export type NoteBullet = {
    label: string;
    text: string;
};

export type WorkCopy = {
    shortName: string;
    subline: string;
    whatTitle: string;
    whatBody: string;
    proof: [string, string];
    plate: PlateSpec;
    notesLead: string;
    bullets: NoteBullet[];
    award?: string;
    liveNote?: string;
};
