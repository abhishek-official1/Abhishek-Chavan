type Instrument = { title: string; action: string; rest: string; active: string };

export const instruments = {
  specimen: { title: "Cell specimen", action: "Section the cell", rest: "A schematic cell rests in a specimen well.", active: "A cutaway exposes the nucleus and internal structures." },
  research: { title: "Specimen drawer", action: "Open drawer", rest: "Research specimens sit in a cabinet drawer.", active: "The drawer slides forward to expose the samples." },
  projects: { title: "Project carousel", action: "Turn carousel", rest: "A turntable holds three distinct project objects.", active: "The carousel turns to bring another tray forward." },
  experience: { title: "Timeline carriage", action: "Advance carriage", rest: "The carriage starts at the first station.", active: "The carriage travels along the rail to the last station." },
  education: { title: "Calibration gauge", action: "Set reference", rest: "The dial starts away from its reference mark.", active: "The needle moves to the reference mark." },
  about: { title: "Bench microscope", action: "Adjust focus", rest: "The microscope objective sits above the slide.", active: "The objective lowers toward the slide." },
  notes: { title: "Lab notebook", action: "Open notebook", rest: "The lab notebook is closed.", active: "The cover opens to expose the ruled pages." },
  contact: { title: "Signal terminals", action: "Bridge terminals", rest: "Two terminals sit on opposite ends of a circuit.", active: "The bridge completes the circuit and lights the signal path." },
  datahub: { title: "Question to cited answer", action: "Trace citations", rest: "The blue question card, source cards, and response card represent the three stages of the workflow.", active: "The retrieved source cards fan out and the citation markers light up on the response." },
  genomics: { title: "Gene-panel combs", action: "Align panels", rest: "The two combs represent different sets of measured genes.", active: "The combs align around positions they have in common." },
  signal: { title: "Paper trace scanner", action: "Scan paper", rest: "A paper trace sits beneath a scanner head.", active: "The head crosses the paper and lights the scan area." },
  structure: { title: "Molecular specimen holder", action: "Rotate fold", rest: "A specimen holder frames a schematic molecular fold.", active: "The mounted trace turns to show the fold from a different angle." },
  vision: { title: "Imaging station", action: "Switch lighting", rest: "A sample tray sits under a neutral light.", active: "A warm light changes the apparent color of the samples." },
  rhythm: { title: "ECG recorder", action: "Show trace", rest: "A portable ECG recorder is connected by a lead.", active: "The display shows a schematic waveform." },
  respira: { title: "Respiratory bellows", action: "Expand bellows", rest: "The mechanical bellows starts compressed.", active: "The ribs separate as the bellows expands." },
  systems: { title: "Asset tag reader", action: "Scan tag", rest: "An inventory tag is positioned near a reader.", active: "The reader moves toward the tag and lights up." },
  forecast: { title: "Forecast plotter", action: "Compare forecasts", rest: "The plotter shows a single projected path.", active: "Alternative paths appear beyond the observation boundary." },
  language: { title: "Token tray", action: "Show word weights", rest: "A row of tiles represents words in a review.", active: "Colored bars show which words contribute to the prediction." },
  lost: { title: "Interrupted circuit", action: "Check gap", rest: "A marker rests beside a break in the ring.", active: "The marker swings toward the interruption." },
} as const satisfies Record<string, Instrument>;

export type InstrumentMotif = keyof typeof instruments;
export type PageMotif = Exclude<InstrumentMotif, "specimen">;
