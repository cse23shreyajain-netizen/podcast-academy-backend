const lesson = (id, title, objectives, explanation, terminology, example, demonstration, commonMistakes, keyTakeaways, exercise) => ({
  id,
  title,
  objectives,
  explanation,
  terminology,
  example,
  demonstration,
  commonMistakes,
  keyTakeaways,
  exercise,
});

const question = (id, prompt, options, correctAnswer, explanation) => ({
  id,
  prompt,
  options,
  correctAnswer,
  explanation,
});

const courseModule = (id, title, description, content, questions) => ({
  id,
  title,
  description,
  lessons: [content],
  questions,
});

const assessment = (instructions, questions) => ({ instructions, questions });

const catalogue = [
  {
    title: "Microphone Basics for Podcasters",
    category: "Studio Microphone Technique",
    level: "beginner",
    duration: "3 weeks",
    shortDescription: "Choose, connect, and use a podcast microphone to capture clean, intelligible speech.",
    description: "Build a dependable first recording setup by understanding microphone transducers, common microphone types, pickup patterns, essential accessories, and a repeatable first-recording check. The course focuses on choosing equipment that fits the room and speaker rather than assuming that a more expensive microphone will solve every recording problem.",
    learningOutcomes: [
      "Explain how a microphone converts sound pressure into an electrical signal.",
      "Compare dynamic, condenser, USB, and XLR microphones for a given recording situation.",
      "Choose a suitable polar pattern and connect a basic recording chain safely.",
      "Record and review a short spoken introduction while identifying avoidable noise and distortion.",
    ],
    modules: [
      courseModule("microphone-signal", "How a microphone captures a voice", "Understand the path from spoken sound to a recordable signal.", lesson(
        "sound-to-signal", "From sound wave to recorded voice",
        ["Describe sound pressure and transduction in plain language.", "Identify the capsule, output, and role of the preamp.", "Explain why microphone placement and room sound affect perceived quality."],
        "A voice creates changing air pressure. A microphone capsule responds to that movement and converts it into an electrical signal; the design of the capsule determines how it responds to level, frequency, and direction. The signal then travels through a USB connection or an XLR cable into a recorder or audio interface, where a preamp raises it to a usable recording level. A microphone does not remove room echo or background noise: it captures the combination of the speaker, room, and nearby sources that reaches the capsule. This is why a sensible position and quiet recording space are part of microphone choice, not afterthoughts.",
        [{ term: "Transducer", definition: "A device that converts one form of energy into another; a microphone converts acoustic motion into an electrical signal." }, { term: "Capsule", definition: "The microphone element that responds to sound pressure." }],
        "A spoken introduction recorded close to a desk fan may contain more fan noise than a quieter microphone placed nearer to the speaker, because distance and room conditions change the sound reaching the capsule.",
        ["Speak a sentence at a comfortable level and listen to the room before connecting equipment.", "Trace the signal path from capsule to cable or USB output, then to the interface or recorder.", "Record ten seconds of room tone and note steady noise, reflections, and handling sounds.", "Compare the room-tone recording with a close spoken recording at the same playback volume."],
        ["Buying a microphone before checking the room and connection requirements.", "Assuming a microphone captures only the intended speaker.", "Confusing playback volume with the level that was recorded."],
        ["Every microphone captures a mix of wanted sound and nearby sound.", "The full signal chain includes a microphone output and a recording input.", "Room choice and position can matter as much as the microphone model."],
        "Make a labeled diagram of your own proposed microphone-to-recording-device chain. Record 15 seconds of speech and list three sounds besides the voice that the microphone captured."
      ), [
        question("signal-q1", "What does a microphone capsule primarily do?", ["Stores a finished audio file", "Converts sound-driven movement into an electrical signal", "Removes room reflections", "Sets the final listening volume"], 1, "The capsule is the sound-responsive transducer; recording and playback level are handled elsewhere in the signal chain."),
        question("signal-q2", "Why record room tone before a spoken take?", ["To measure the speaker's reading speed", "To identify steady background sound and room character", "To calibrate the listener's headphones automatically", "To increase the sample rate"], 1, "Room tone reveals persistent noise and acoustic character that may be masked while someone is speaking."),
      ]),
      courseModule("microphone-types-patterns", "Microphone types and pickup patterns", "Match microphone construction, connection, and directionality to the job.", lesson(
        "choose-mic-pattern", "Choose a microphone for the room and speaker",
        ["Distinguish dynamic and condenser designs at a practical level.", "Compare USB and XLR connection workflows.", "Interpret cardioid, omni, bidirectional, and supercardioid pickup patterns."],
        "Dynamic microphones use a moving element and are often chosen for robust handling and close spoken-word work; condenser microphones use a charged capsule design and can reveal quiet detail but also reveal room noise. USB describes a direct digital connection, while XLR describes a balanced analog connection that usually feeds an interface or mixer; either connection can produce useful speech when configured correctly. Polar patterns describe direction sensitivity: cardioid favors the front, omni responds around the microphone, bidirectional favors front and rear, and supercardioid narrows the front pickup while retaining a rear lobe. A pattern is a placement guide, not a promise that unwanted sound disappears.",
        [{ term: "Polar pattern", definition: "A map of how sensitive a microphone is to sound arriving from different directions." }, { term: "Balanced connection", definition: "An audio connection, commonly XLR, designed to reduce interference over suitable cable runs." }],
        "A solo host in a treated room may prefer a cardioid USB microphone for simplicity. Two people facing one another may use separate close microphones rather than relying on one omni microphone across a reflective table.",
        ["Write down speaker count, room noise, recording device, and portability needs.", "For each candidate microphone, confirm its connector and whether the recording device supplies required power.", "Point the intended speaking side toward the host and identify the pattern's less-sensitive direction.", "Record the same sentence at a consistent distance and compare room sound, handling noise, and intelligibility."],
        ["Choosing solely by a microphone's price or online popularity.", "Assuming USB and XLR describe sound quality rather than connection type.", "Placing a bidirectional microphone with its rear side facing a sound source that should be captured."],
        ["Choose the whole workflow, not just the microphone.", "The pattern influences what arrives from each direction.", "A quick comparison recording is more useful than guessing from specifications alone."],
        "Create a one-paragraph equipment recommendation for a noisy bedroom solo host and for a quiet two-person interview. State the connection, pattern, placement, and one trade-off for each."
      ), [
        question("types-q1", "Which statement correctly describes USB versus XLR?", ["USB always means condenser and XLR always means dynamic", "They describe connection workflows, not a guaranteed sound quality", "XLR microphones do not need a recording device", "USB microphones cannot record speech"], 1, "USB and XLR identify different connection paths; capsule type and sound quality are separate considerations."),
        question("types-q2", "Which pattern generally favors sound from the front while reducing sensitivity at the rear?", ["Omnidirectional", "Cardioid", "Bidirectional", "Figure-eight side null"], 1, "A cardioid pattern is most sensitive toward the front and less sensitive toward the rear."),
      ]),
      courseModule("first-recording", "Build and test a first recording setup", "Connect essential accessories, set a sensible level, and review a real take.", lesson(
        "record-introduction", "A repeatable first-recording checklist",
        ["Assemble a stable stand, pop filter, headphones, microphone, and recording input.", "Set an input level with speech rather than silence.", "Review a short recording for plosives, clipping, and handling noise."],
        "A basic spoken-word chain is microphone, suitable cable or USB lead, recording input, headphones, and software or a standalone recorder. A stand reduces handling noise; a pop filter helps control bursts of air from plosive consonants; closed-back headphones help monitor without sending much playback into the microphone. Begin with the input gain low, speak at the loudest expected level, and raise gain until the recording is comfortably strong without reaching digital clipping. Make a short test, listen through headphones, and adjust one variable at a time. Save a clean original before applying processing.",
        [{ term: "Input gain", definition: "The amount a preamp raises the signal before it is recorded." }, { term: "Clipping", definition: "Distortion caused when a signal exceeds the available digital or analog level." }, { term: "Plosive", definition: "A burst of air, often from P or B sounds, that can strike a microphone capsule." }],
        "If a host's enthusiastic greeting clips, lowering the playback fader later will not restore the flattened peaks. Reduce input gain or increase distance slightly, then record another test.",
        ["Mount the microphone securely and connect it to the correct input; enable phantom power only when the connected microphone requires it.", "Put the pop filter between the mouth and capsule and wear headphones at a comfortable monitoring level.", "Record the loudest expected phrase while adjusting gain so peaks remain below clipping.", "Record a two-minute introduction, replay it, mark distracting sounds, and make one targeted correction before a second take."],
        ["Turning up the headphone volume instead of adjusting recording input.", "Touching or moving the stand during the take.", "Applying effects before preserving an unprocessed source recording."],
        ["Stable mounting and correct connections prevent avoidable noise.", "Set gain using the loudest real speech.", "Listen back before calling a recording finished."],
        "Record a 2–3 minute podcast introduction. Submit the audio file plus a short note naming your microphone, connection, approximate position, one issue you heard, and the change you made in a retake."
      ), [
        question("first-q1", "What is the best way to set input gain?", ["Set it using the loudest expected spoken phrase", "Set it using silence only", "Maximize it and lower the track later", "Match it to the headphone volume"], 0, "Testing at the loudest expected speech helps leave headroom and avoid clipping."),
        question("first-q2", "What does a pop filter mainly help reduce?", ["Low battery warnings", "Air bursts from plosive consonants", "Room reverberation", "Digital sample-rate errors"], 1, "A pop filter reduces direct bursts of air that can create disruptive low-frequency plosives."),
      ]),
    ],
    practicalProject: {
      title: "Record a podcast introduction",
      instructions: "Record a 2–3 minute introduction for a real or proposed show. Select a microphone and pattern that suit your room, monitor the input, listen to the finished take, and document one improvement made after review.",
      submissionFormat: "Audio file or accessible audio link, plus a short setup note describing microphone/connection, placement, one listening observation, and the retake adjustment.",
      criteria: ["Speech is intelligible and not audibly clipped.", "The setup choice is explained in relation to speaker and room.", "The reflection identifies a specific sound issue and a practical response."],
    },
    finalAssessment: assessment("Choose the best answer for each question. Submit all responses together; review the explanations after submission.", [
      question("final-q1", "A USB connection tells you primarily about the microphone's:", ["Polar pattern", "Connection workflow", "Room treatment needs", "Maximum speaking distance"], 1, "USB identifies a direct digital connection workflow; it does not define pattern or room behavior."),
      question("final-q2", "A solo host records in a noisy room. Which first action is most useful?", ["Move closer while maintaining a comfortable speaking position and test the result", "Raise input gain to maximum", "Choose omni so the room sounds even", "Turn the headphones louder"], 0, "A closer position can improve the voice-to-room balance; test placement before changing other variables."),
      question("final-q3", "The waveform is distorted on loud words. What should be checked first?", ["Input gain during the loudest expected speech", "The title of the audio file", "The episode artwork", "The playback device's color setting"], 0, "Clipping at capture requires a lower input level or a better-managed signal at the source."),
      question("final-q4", "Why keep an unprocessed original recording?", ["It can be reviewed or edited again without relying on destructive processing", "It automatically removes noise", "It guarantees the recording is published", "It increases the microphone's polar pattern"], 0, "A clean source preserves options for later editing and troubleshooting."),
    ]),
  },
  {
    title: "Mic Placement and Room Control",
    category: "Studio Microphone Technique",
    level: "intermediate",
    duration: "4 weeks",
    shortDescription: "Use distance, angle, room treatment, and multi-speaker layouts to make recordings more consistent.",
    description: "Learn to shape the sound at capture by controlling microphone distance and angle, managing proximity effect and plosives, listening for room reflections, and planning setups for interviews. The emphasis is on repeatable, affordable adjustments rather than claiming that any room can be made silent.",
    learningOutcomes: ["Choose a consistent microphone distance and off-axis angle.", "Recognize proximity effect, sibilance, plosives, and reflections.", "Improve a reflective room with practical placement and treatment.", "Plan and test a two-person interview recording."],
    modules: [
      courseModule("distance-angle", "Distance, angle, and vocal tone", "Control tone and unwanted bursts at the source.", lesson(
        "mic-positioning", "Positioning a microphone for a steady voice",
        ["Relate distance to direct voice and room sound.", "Use angle and pop-filter spacing to manage plosives and sibilance.", "Recognize proximity effect as a distance-related tonal change."],
        "Moving closer generally makes direct speech stronger relative to room sound, but it can increase breath, mouth noise, and low-frequency proximity effect on directional microphones. Moving farther away includes more room reflections and makes small head movements more audible as level changes. A slight off-axis angle can soften plosive air and sharp sibilants while preserving intelligibility; the best angle depends on the voice and microphone, so listen rather than follow a rigid diagram. Mark a repeatable distance and keep the speaker's posture comfortable. Consistent position often matters more than a perfectly exact number of centimeters.",
        [{ term: "Proximity effect", definition: "A bass increase that can occur as a speaker moves close to certain directional microphones." }, { term: "Off-axis", definition: "A sound source positioned away from the microphone's most sensitive front direction." }],
        "A bass-heavy host can move slightly farther back or angle the microphone, then compare the same phrase. If articulation becomes thin, restore some direct alignment rather than applying extreme EQ immediately.",
        ["Place the mic on a stand and mark a comfortable speaking distance.", "Record a phrase at close, medium, and farther positions without changing gain.", "Repeat at a slight angle and compare P, B, and S sounds.", "Select a position that balances warmth, room sound, and intelligibility; document it for the next session."],
        ["Changing distance and gain simultaneously, making comparison impossible.", "Using extreme proximity for warmth without checking plosives or bass buildup.", "Treating a universal distance as correct for every voice, capsule, and room."],
        ["Distance changes direct-to-room balance and often tone.", "A small angle can reduce direct air bursts.", "Compare controlled takes before choosing a position."],
        "Create a three-position comparison with the same 20-second script. Note how voice level, room sound, bass, and consonants change; choose and justify one repeatable setup."
      ), [
        question("place-q1", "What is a likely effect of moving too far from the microphone in a reflective room?", ["The room contribution may become more prominent", "The microphone stops converting sound", "The recording becomes automatically mono", "Plosives are guaranteed to increase"], 0, "Greater distance often reduces the direct voice relative to reflected room sound."),
        question("place-q2", "Why compare placement takes at a consistent recording gain?", ["To isolate the effect of position", "To make the room silent", "To remove all sibilance", "To change the microphone type"], 0, "Holding gain and spoken material steady makes placement differences easier to hear."),
      ]),
      courseModule("room-acoustics", "Room reflections and affordable control", "Identify room problems and improve the recording position safely.", lesson(
        "room-control", "Listen to the room before treating it",
        ["Distinguish echo, reverberation, and early reflections by listening.", "Choose placement away from strong reflective surfaces and steady noise.", "Use soft furnishings as limited, practical acoustic treatment."],
        "A room adds reflections to the direct voice. A discrete repeated reflection may sound like an echo, while many closely spaced reflections create a sense of reverberation or coloration. Bare parallel surfaces, a hard desk, and a nearby wall can return sound to the microphone soon after the voice. First move the microphone and speaker away from the strongest reflection path, reduce avoidable noise sources, and record a test. Curtains, rugs, books, or purpose-made absorbers can reduce some reflections when placed strategically; thin household materials do not make a room soundproof and should never obstruct ventilation or create unsafe mounting.",
        [{ term: "Early reflection", definition: "A room reflection arriving shortly after the direct sound and potentially changing clarity or tone." }, { term: "Acoustic treatment", definition: "Materials and placement choices that alter reflections inside a room; it is different from soundproofing." }],
        "A host hears a hollow quality from a desk-facing microphone. Rotating the setup away from the hard wall and adding a rug under a reflective floor may improve the test more than covering the microphone with a blanket.",
        ["Clap once from the planned seat and listen for a distinct flutter or long decay; treat this as a clue, not a measurement.", "Record the same spoken phrase while facing different directions in the room.", "Move the mic away from hard boundaries and reflective desk surfaces where practical.", "Add safe, stable soft furnishings and make a new recording at matched gain to compare."],
        ["Calling acoustic treatment soundproofing.", "Placing soft material over electronics or around a person in a way that traps heat or restricts airflow.", "Treating the whole room without first locating the most audible reflection."],
        ["Room sound is part of the recording.", "Placement and source control are the first low-cost interventions.", "Treatment reduces reflections; it does not guarantee isolation from outside noise."],
        "Submit a room map showing the speaker, mic, hard surfaces, and noise sources. Include before/after 20-second recordings or a written observation if recording files are unavailable."
      ), [
        question("room-q1", "What does acoustic treatment primarily change?", ["Reflections inside the room", "The microphone's connector", "The audio file name", "The podcast host's RSS feed"], 0, "Treatment changes how sound reflects within a space; it does not replace correct cabling or publishing setup."),
        question("room-q2", "What is a soundproofing claim that should be avoided?", ["A rug may reduce some floor reflections", "A curtain may change some high-frequency reflections", "A thin blanket guarantees that outside noise cannot enter", "Microphone placement affects room sound"], 2, "A blanket cannot guarantee isolation; soundproofing requires controlling transmission through the room structure."),
      ]),
      courseModule("interview-setup", "Two-speaker recording and troubleshooting", "Design a two-person setup with intelligible, manageable tracks.", lesson(
        "two-person-setup", "Build a practical two-person interview setup",
        ["Choose separate microphones or a shared microphone with awareness of trade-offs.", "Reduce bleed and manage turn-taking through position and monitoring.", "Use a checklist to test both speakers before a full recording."],
        "Two close microphones usually give each speaker a controllable track, but they also capture some of one another and require enough inputs. A single shared microphone is simpler but demands careful seating, distance, and room control. Arrange speakers so each microphone's less-sensitive direction faces avoidable noise when the pattern allows, without pointing a rear lobe at a guest. Use headphones at a moderate level, confirm both channels record independently, and test conversation rather than only solo speech. Ask guests to avoid table taps and maintain a comfortable position; natural conversation is more reliable than forcing unnatural posture.",
        [{ term: "Bleed", definition: "Unwanted pickup of another sound source on a microphone or track." }, { term: "Channel", definition: "A discrete audio path or recorded track, such as one microphone input." }],
        "For two hosts at a table, separate close microphones on stable stands may reduce the need for aggressive editing. If only one input is available, a quiet room and a balanced shared-mic position become more important.",
        ["Count available inputs and confirm each microphone is compatible with the recorder.", "Place microphones so stands do not touch the table and guests can sit naturally.", "Record a one-minute conversation, including interruptions and a quiet voice.", "Listen to each channel separately, note bleed or level differences, and correct the setup before the interview."],
        ["Assuming two inputs are recording because two microphones are plugged in.", "Placing both microphones far away and trying to repair severe room sound later.", "Using headphones so loudly that playback leaks into microphones."],
        ["Plan around inputs, seating, and room before guests arrive.", "Test both voices in realistic conversation.", "Make a backup recording when the session is important and equipment permits."],
        "Create a two-person recording plan with a sketch, input list, test questions, and a one-minute sample. Identify one change made after listening."
      ), [
        question("interview-q1", "What should a pre-interview test verify?", ["Both voices are captured on the intended inputs at usable levels", "Only the recording title is correct", "The website has a privacy policy", "The final episode has been mastered"], 0, "A realistic test verifies the actual signal path and speaker levels before the full conversation."),
        question("interview-q2", "What is microphone bleed?", ["A track capturing sound from another source", "A type of podcast artwork", "A category slug", "A storage backup"], 0, "Bleed is cross-pickup between sources and should be managed through placement, patterns, and recording practice."),
      ]),
    ],
    practicalProject: { title: "Two-person podcast recording setup", instructions: "Plan, build, and test a two-speaker setup. Record a short interview sample that demonstrates deliberate microphone placement and one room-control decision.", submissionFormat: "A setup diagram, input list, sample recording or detailed test notes, and a reflection describing one problem and its correction.", criteria: ["Both voices are intelligible.", "The placement choices address the room and speaker arrangement.", "Testing is performed with realistic conversation, not silence alone."] },
    finalAssessment: assessment("Select one answer per question. Answers and explanations are returned after submission.", [
      question("final-q1", "A host sounds boomy only when very close to a directional mic. Which factor is plausible?", ["Proximity effect", "RSS validation", "Sample-rate conversion only", "A missing category"], 0, "Proximity effect can increase bass as a speaker moves close to certain directional microphones."),
      question("final-q2", "The room has a strong reflection from a nearby wall. What is a sensible first step?", ["Test a changed speaker/mic position and compare recordings", "Cover all equipment with fabric", "Increase gain", "Add more reverb"], 0, "Controlled placement comparisons help locate and reduce reflection problems safely."),
      question("final-q3", "For two hosts with separate close mics, what must be verified?", ["Each microphone records to its intended input", "Both microphones use the same polar pattern", "The final artwork is square", "The episode is already published"], 0, "Input assignment and independent recording are essential to a workable multichannel setup."),
      question("final-q4", "Why is a shared microphone a trade-off for an interview?", ["It can simplify equipment but makes individual control harder", "It always eliminates room sound", "It records separate isolated tracks automatically", "It removes the need to test"], 0, "One microphone can simplify routing but cannot provide the same per-speaker control as separate tracks."),
    ]),
  },
  {
    title: "Advanced Vocal Recording Techniques",
    category: "Studio Microphone Technique",
    level: "advanced",
    duration: "4 weeks",
    shortDescription: "Design consistent vocal sessions with gain staging, monitoring, multiple takes, and quality control.",
    description: "Develop a professional capture workflow for interviews and narration. You will manage headroom and noise floor, coach repeatable microphone technique across different voices, monitor in real time, organize takes, and diagnose problems before they become editing problems.",
    learningOutcomes: ["Set gain with headroom while controlling noise.", "Maintain consistent vocal tone across speakers and takes.", "Troubleshoot monitoring and recording faults systematically.", "Document and quality-check a complete spoken-word session."],
    modules: [
      courseModule("pro-workflow", "Professional session workflow and gain staging", "Prepare a session, set safe levels, and capture organized takes.", lesson(
        "gain-workflow", "Gain staging for spoken-word recording",
        ["Differentiate input gain from track and monitoring level.", "Manage peaks and noise floor without chasing a magic meter number.", "Create a repeatable session and take-labeling workflow."],
        "Gain staging is the management of signal level through each stage, from microphone preamp to recording track and output. Too much input can clip; too little may require later amplification that makes room noise more noticeable. Set gain while the speaker performs the loudest likely phrase and preserve headroom for emphasis, laughter, and unexpected peaks. A meter is evidence, not a substitute for listening: check for distortion, hum, and noise between phrases. Use a session template with sample rate and input routing verified, label takes consistently, and record a short slate that identifies the speaker, date, and take when useful.",
        [{ term: "Headroom", definition: "Available level margin before a signal reaches clipping." }, { term: "Noise floor", definition: "The background noise present when the wanted signal is absent or very quiet." }, { term: "Slate", definition: "A short spoken or written identifier used to organize a recording take." }],
        "A guest speaks softly, then laughs loudly. Setting gain only during the quiet answer risks clipping the laugh; test both behaviors and adjust mic distance and gain before the interview.",
        ["Verify session routing, file destination, and recording format before the guest arrives.", "Ask the speaker to perform a quiet sentence and the loudest expected line.", "Set preamp gain with enough headroom and listen to pauses for hum or room noise.", "Record a short test, inspect the meter and waveform, replay it, then document final settings."],
        ["Treating a numerical peak target as universally correct for every recorder and workflow.", "Fixing clipped capture by lowering a fader after the fact.", "Changing multiple gain stages without noting which control caused a change."],
        ["Set levels from realistic performance, not test-tone assumptions.", "Headroom protects expressive delivery.", "Good labels and a test take reduce editorial uncertainty."],
        "Build a session checklist and record quiet, normal, and emphatic lines. Annotate input settings, peak observations, noise-floor observations, and any corrective change."
      ), [
        question("gain-q1", "What does headroom provide?", ["Margin for louder moments before clipping", "Automatic removal of room reflections", "A second podcast category", "An RSS backup"], 0, "Headroom is level margin that helps accommodate unpredictable performance peaks."),
        question("gain-q2", "Why record a realistic loud phrase during setup?", ["To check the signal at likely peak performance", "To set the cover image", "To remove the noise floor", "To choose the show title"], 0, "A representative loud phrase tests whether input gain leaves sufficient margin."),
      ]),
      courseModule("vocal-consistency", "Vocal consistency and multiple takes", "Maintain continuity across voices, sessions, and edits.", lesson(
        "consistent-voice", "Record consistent takes across changing voices",
        ["Use reference playback and notes to maintain repeatable tone.", "Adapt mic technique for different vocal characteristics.", "Capture pickups that edit naturally with the original take."],
        "Consistency does not mean making every voice identical. It means controlling the variables that should remain stable: microphone, position, room, gain structure, headphone mix, and distance from the capsule. A low-pitched or close-miking voice may create strong proximity effect; a soft speaker may need a quieter room and careful monitoring; a bright voice may benefit from a slight angle rather than excessive processing. For pickups, preserve the original setup, provide the preceding line for context, match energy and pace, and record a few seconds of room tone. Session notes make these choices reproducible.",
        [{ term: "Pickup", definition: "A replacement or additional recording for a specific line or passage." }, { term: "Room tone", definition: "A recording of the room's natural background sound without the intended performance." }],
        "If a sentence is rerecorded after a break, a changed chair position can alter tone. Recheck the distance marker, headphone mix, and gain, then record the lead-in and full sentence rather than only a fragment.",
        ["Photograph or document the mic, chair, and control positions at the start of the session.", "Ask each speaker for a short reference sentence and adjust positioning individually.", "For a pickup, replay the previous line and match its pace, emphasis, and microphone distance.", "Capture room tone after the session and log any equipment or room changes."],
        ["Forcing a speaker to use an uncomfortable posture for consistency.", "Changing microphone position between takes without documenting it.", "Editing together lines with different room tone without listening for the transition."],
        ["Consistency is controlled repeatability, not identical voices.", "Different speakers may need different placement and gain.", "A pickup needs performance context and setup notes."],
        "Record an original paragraph and two pickups after moving away from the mic. Restore the setup using notes, then compare tone and transition quality."
      ), [
        question("consistency-q1", "What should remain consistent when recording a pickup?", ["Relevant mic position and performance context", "Only the file name", "The guest's exact breathing pattern", "The podcast category"], 0, "Position and context help the replacement line match the existing take."),
        question("consistency-q2", "Why keep room tone?", ["It can support edits and reveal the room's background sound", "It guarantees a silent recording", "It replaces a backup", "It automatically normalizes dialogue"], 0, "Room tone helps editors understand and manage the acoustic bed around dialogue."),
      ]),
      courseModule("monitor-troubleshoot", "Monitoring, interviews, and quality assurance", "Catch technical and performance issues while a session is still recoverable.", lesson(
        "session-quality", "Troubleshoot a session before it becomes an edit",
        ["Check input, monitoring, and recording paths independently.", "Recognize common hum, crackle, clipping, and channel-routing symptoms.", "Apply a documented one-change-at-a-time troubleshooting method."],
        "Monitoring is useful only when the path is understood: direct monitoring may bypass software latency, while software monitoring can introduce delay if the buffer is poorly configured. If audio is missing, check the selected input, channel arm, cable, mute state, and meter in that order. Hum can point to power or cable interactions; crackle can come from a loose connection or buffer load; clipping can occur at the preamp even if a later fader is low. Stop, preserve the take, change one likely cause, and record a fresh test. For interviews, keep a backup path when available and review the first minute before continuing.",
        [{ term: "Latency", definition: "Delay between an input signal and its monitored or recorded output." }, { term: "Signal path", definition: "The route audio takes from source through equipment and software to a recording or output." }],
        "A guest reports a distracting delay. Compare direct and software monitoring, check the session buffer, and avoid solving latency by changing the recording sample rate without understanding the project requirements.",
        ["Ask the speaker to talk while watching each input meter.", "Record a 20-second test and replay it through headphones, checking both channels.", "If a fault appears, preserve the file, check one connection or setting, then repeat the same test.", "At the end, audition the start, middle, and end of each recording and log any retake or issue."],
        ["Continuing a long interview after noticing a fault in the first minute.", "Changing several settings at once and losing the cause.", "Assuming monitoring proves that a file was actually written to disk."],
        ["Confirm that recording, not just monitoring, is working.", "Listen through the session instead of trusting meters alone.", "Preserve source files and document repairs or retakes."],
        "Create a fault log for a simulated disconnected input, clipping, and monitoring delay. For each, record symptom, first check, one corrective action, and a retest result."
      ), [
        question("monitor-q1", "A meter moves during speech but the saved file is silent. What should be verified?", ["The armed recording track and saved file path", "The course level", "The RSS title", "The speaker's microphone brand"], 0, "Monitoring activity alone does not prove that the correct track is being recorded or saved."),
        question("monitor-q2", "What is a reliable troubleshooting pattern?", ["Change one likely cause, then repeat a controlled test", "Change every setting at once", "Delete the source take immediately", "Increase all gains"], 0, "Controlled changes preserve evidence and identify which fix helped."),
      ]),
    ],
    practicalProject: { title: "Consistent interview recording", instructions: "Record a 5–10 minute conversation with at least two speaking styles. Demonstrate a documented setup, safe capture levels, monitoring checks, and a consistent pickup or retake.", submissionFormat: "Final audio file or link, session/setup notes, and a brief quality-control log identifying any issue and response.", criteria: ["Voices remain intelligible and are not audibly clipped.", "Setup choices are documented and adapted appropriately to speakers.", "The log shows a real monitoring and review process."] },
    finalAssessment: assessment("Answer each item based on the described recording situation. Feedback appears after submission.", [
      question("final-q1", "A signal is clipped at the preamp. Lowering the editing fader will:", ["Restore the clipped peaks", "Not restore distortion already captured", "Remove the room tone", "Change the microphone pattern"], 1, "Post-recording fader reduction changes playback level but does not restore clipped source detail."),
      question("final-q2", "A pickup sounds different from the original. Which check is most useful?", ["Compare mic distance, room, gain, and performance context", "Rename both files", "Raise every track", "Change the course duration"], 0, "These variables strongly affect continuity between takes."),
      question("final-q3", "A meter moves, but the file is silent. What is the next check?", ["Confirm track arming, routing, and the saved file", "Turn up the speakers only", "Change the podcast artwork", "Delete the project"], 0, "Input monitoring can work even when a track is not recording to the intended destination."),
      question("final-q4", "Why use a backup recording path for an important interview?", ["It can preserve a second source if the primary path fails", "It eliminates the need for a microphone", "It guarantees no editing is needed", "It makes every room silent"], 0, "A backup provides resilience against a failure in the primary recording chain."),
    ]),
  },
  {
    title: "Audio Leveling Fundamentals",
    category: "Audio Leveling",
    level: "beginner",
    duration: "3 weeks",
    shortDescription: "Read audio meters and balance dialogue with music without clipping or masking speech.",
    description: "Learn the difference between signal amplitude, playback volume, and perceived loudness. Use meters and listening to set clean levels, balance voice and music, recognize clipping, and export a reviewed podcast file.",
    learningOutcomes: ["Explain decibels, peaks, RMS, and loudness at a practical level.", "Read common audio meters without confusing them with playback volume.", "Balance dialogue and music while preserving intelligibility.", "Export and check a clean audio file."],
    modules: [
      courseModule("levels-decibels", "Amplitude, decibels, and meters", "Interpret level displays and avoid confusing different measurements.", lesson(
        "understand-levels", "Read the meter and trust the listening check",
        ["Distinguish amplitude, peak level, RMS, and perceived loudness.", "Understand that digital decibels use a reference point.", "Recognize clipping in meters and in sound."],
        "Amplitude describes signal size; a meter shows one or more views of that signal. A peak meter reacts to short high points, while an RMS-style display averages energy over time; perceived loudness also depends on frequency content, duration, and context. Digital systems commonly display dBFS, where 0 is the maximum representable digital level, so peaks that exceed it clip. A meter does not tell the whole story: a sustained quiet voice may feel too low even when its peaks look safe, and music can mask speech despite a lower peak. Listen at a consistent playback volume and use meters to support, not replace, judgment.",
        [{ term: "Decibel (dB)", definition: "A logarithmic way to describe a ratio between signal levels." }, { term: "dBFS", definition: "Digital full-scale decibels; 0 dBFS is the maximum representable digital level." }, { term: "Peak", definition: "The highest short-term signal level reached." }],
        "A short hand clap can create a high peak while the spoken sentence remains low in average energy. The peak and average tell different parts of the story.",
        ["Play a speech clip and watch a peak meter while noting louder syllables.", "Compare a brief clap peak with the average level of a spoken sentence.", "Listen for harshness or distortion at a safe playback level.", "Lower the source or input if it reaches digital full scale; preserve headroom before further processing."],
        ["Treating a meter reading as a complete measure of subjective loudness.", "Confusing the computer's speaker volume with the recorded signal level.", "Assuming that a normalized file cannot contain distortion."],
        ["Peak and average readings answer different questions.", "Digital full scale is a hard ceiling.", "Use listening and metering together."],
        "Describe the peak and average behavior of one speech clip and one music clip. Identify whether either contains audible clipping and state what you would adjust first."
      ), [
        question("levels-q1", "What does 0 dBFS represent in a digital audio system?", ["A common digital full-scale ceiling", "Absolute silence", "A guarantee of comfortable loudness", "The microphone's polar pattern"], 0, "0 dBFS is the maximum representable digital level; reaching or exceeding it can clip."),
        question("levels-q2", "Why can peak and average meters show different impressions?", ["They measure different aspects of signal behavior", "One measures the course level", "Peak meters show file names", "Average meters remove distortion"], 0, "Peaks capture short maxima while an average view reflects energy over a longer interval."),
      ]),
      courseModule("balance-and-clipping", "Clipping and voice/music balance", "Create a clear mix by managing sources and listening context.", lesson(
        "balance-voice-music", "Make dialogue clear over a music bed",
        ["Locate clipping at the source or mix bus.", "Set dialogue as the reference before introducing music.", "Use level automation and arrangement to prevent masking."],
        "A clean balance starts with intelligible speech. Set dialogue at a comfortable level, then introduce music quietly and raise it only until it supports the mood without masking consonants or changing the listener's attention. If the combined mix clips, reduce source or bus levels rather than relying on a limiter to hide an overloaded chain. Music can be lowered during narration and raised between sections; an arrangement change or shorter music passage may sound more natural than constant loudness. Check the mix on headphones and ordinary speakers because small playback systems can expose dialogue that is too quiet or bass-heavy.",
        [{ term: "Masking", definition: "One sound making another harder to hear, often because they overlap in frequency or time." }, { term: "Automation", definition: "Recorded or programmed changes to a control such as track level over time." }],
        "A low music bed may sound subtle on studio headphones but mask soft consonants on a phone speaker. Compare the same sentence with music muted, lowered, and ducked under speech.",
        ["Balance the voice alone and mark its quiet and emphasized sections.", "Add music at a low level and raise it only while speech remains easy to understand.", "Automate music lower under narration and higher in intentional pauses.", "Check the master meter and audition the result on two playback systems."],
        ["Mixing music by peak meter alone.", "Raising the master output to fix a voice track that is too low relative to music.", "Using heavy compression before understanding the original level differences."],
        ["Dialogue should remain intelligible throughout.", "The combined mix can clip even if individual tracks do not.", "Arrangement and automation are valid balancing tools."],
        "Create a 60-second voice-and-music mix with a short intro, narration, and outro. Submit the mix and a note describing where you automated music and how you checked clipping."
      ), [
        question("balance-q1", "What is a useful first step when balancing dialogue and music?", ["Set and review dialogue before adding the music bed", "Maximize both tracks", "Match their file sizes", "Add reverb to everything"], 0, "The voice provides the reference for whether supporting music masks speech."),
        question("balance-q2", "The combined master clips although each track is clean. What should be checked?", ["The summed mix level and bus chain", "Only the image dimensions", "The microphone polar pattern", "The episode description"], 0, "Summing multiple tracks can exceed the master ceiling even when individual tracks do not clip."),
      ]),
      courseModule("edit-export", "Basic editing and export review", "Deliver a file that plays correctly and preserves a clean source.", lesson(
        "export-clean-audio", "Edit, export, and verify a podcast file",
        ["Organize a simple edit without cutting natural speech.", "Choose an export format appropriate to the delivery need.", "Reopen or replay the rendered file to verify the result."],
        "A basic edit removes distracting false starts and long unwanted gaps while preserving breaths and conversational timing that help a voice feel natural. Keep an untouched source and work in a separate session or copy. Export settings depend on the intended host or delivery workflow; an uncompressed PCM file is useful as a high-quality master, while a compressed delivery file can reduce size. Check the required format before delivery instead of guessing. After export, play the rendered file from beginning to end, check the opening and ending for cuts, confirm channel count and duration, and keep a clear filename.",
        [{ term: "Render/export", definition: "Creating a playable audio file from the project and its processing." }, { term: "PCM", definition: "A common uncompressed digital audio representation." }],
        "A project timeline may sound correct while an export accidentally starts at the wrong marker. Reopening the exported file catches this before publication.",
        ["Save an untouched copy of the raw recording.", "Edit a short passage, leaving natural pauses where they support meaning.", "Export a master and, if required, a smaller delivery copy using the specified format.", "Play each exported file and check start, ending, speech clarity, duration, and channel layout."],
        ["Overwriting the only raw source.", "Assuming the export is correct because the editing session played correctly.", "Using an arbitrary delivery format without checking the destination requirements."],
        ["Protect original recordings.", "Export requirements depend on the destination.", "Verify the rendered file itself."],
        "Deliver a short, clean voice-and-music file plus a checklist showing source preservation, format chosen, duration, and playback verification."
      ), [
        question("export-q1", "Why should you listen to the exported file?", ["The render can differ from the session or use incorrect boundaries", "The file name changes the microphone", "Listening adds metadata automatically", "The export removes the need for a source copy"], 0, "The rendered output is the deliverable and should be checked directly."),
        question("export-q2", "Which practice protects future editing choices?", ["Keep an untouched raw recording", "Overwrite all source files", "Normalize every track immediately", "Delete the project after export"], 0, "An untouched original provides a fallback and supports later revisions."),
      ]),
    ],
    practicalProject: { title: "Balance voice and background music", instructions: "Balance a spoken recording with a music bed. Use deliberate level changes where narration and transitions need different support, then render and verify the result.", submissionFormat: "Rendered audio file, untouched source or session file where available, and a brief mix/export checklist.", criteria: ["Speech remains intelligible over music.", "The master does not audibly clip.", "The exported file is played back and checked."] },
    finalAssessment: assessment("Choose one answer per item and submit to receive explanations.", [
      question("final-q1", "What is the key difference between a peak meter and an average-style meter?", ["They describe different time behavior of signal level", "One is a microphone and the other is a cable", "They always display identical values", "An average meter is used only for artwork"], 0, "Peak and average-style measurements describe different aspects of the signal."),
      question("final-q2", "The voice becomes hard to understand when music enters. What is a sensible adjustment?", ["Lower or automate the music under speech", "Raise both tracks until they clip", "Increase the computer volume only", "Add more music"], 0, "Reducing or automating the music can restore dialogue intelligibility."),
      question("final-q3", "A loud transient clips the master. What should you do?", ["Reduce levels earlier in the chain and recheck the combined mix", "Lower only the playback volume", "Rename the project", "Ignore it if the file is short"], 0, "A clipped render needs a clean re-export with the overload corrected earlier in the chain."),
      question("final-q4", "What is a reliable export check?", ["Play the rendered file and verify its boundaries, duration, and sound", "Look only at the export dialog", "Assume the render matches the timeline", "Delete the master after export"], 0, "Listening to the actual output catches rendering and boundary mistakes."),
    ]),
  },
  {
    title: "Compression and EQ for Voice",
    category: "Audio Leveling",
    level: "intermediate",
    duration: "4 weeks",
    shortDescription: "Shape vocal clarity and dynamics with measured EQ, compression, and cleanup.",
    description: "Learn how frequency balance and dynamic range affect spoken-word clarity. Practice corrective EQ, compression controls, noise cleanup, and a repeatable processing order while keeping the voice natural and avoiding over-processing.",
    learningOutcomes: ["Identify low, mid, and high frequency problems by listening.", "Use EQ to make targeted, modest corrections.", "Explain threshold, ratio, attack, and release in a compressor.", "Combine cleanup, EQ, and compression while preserving natural speech."],
    modules: [
      courseModule("frequency-listening", "Frequency ranges and corrective EQ", "Diagnose tonal problems before reaching for equalization.", lesson(
        "eq-for-voice", "Use EQ to solve a specific vocal problem",
        ["Relate broad frequency regions to audible voice qualities.", "Use high-pass filtering cautiously to reduce unwanted low rumble.", "Make small EQ changes and compare level-matched bypass."],
        "Equalization changes the balance of frequencies. Low frequencies can contain useful warmth as well as desk bumps, traffic, and plosive energy; low mids may sound cloudy, while upper mids affect articulation and presence. These descriptions are listening cues, not fixed frequency recipes: voices and microphones differ. Start by identifying a repeatable problem, use a broad and modest change, then level-match the processed and unprocessed versions so louder does not automatically seem better. A high-pass filter can reduce irrelevant rumble but should not thin the speaker's voice. Correct recording position and noise source first whenever possible.",
        [{ term: "Equalization (EQ)", definition: "Changing the relative level of frequency regions in an audio signal." }, { term: "High-pass filter", definition: "A filter that attenuates frequencies below a chosen region." }],
        "A desk vibration produces low rumble between words. A gentle high-pass filter may reduce it, but if the speaker loses body, lower the cutoff or address the desk vibration at the source.",
        ["Listen to the raw voice at a comfortable level and write down one specific tonal issue.", "Use a narrow temporary boost only to locate a problem, then remove the boost and make a modest correction.", "A/B the EQ with matched playback loudness.", "Listen on headphones and a small speaker to confirm that speech remains full and intelligible."],
        ["Applying a preset without listening to the source.", "Cutting broad low frequencies until the voice becomes thin.", "Comparing a louder processed signal against a quieter raw signal."],
        ["EQ is a balance tool, not a substitute for a clean recording.", "Make the smallest change that solves an audible problem.", "Level-match comparisons."],
        "Process one raw voice passage using one corrective EQ decision. Submit a before/after excerpt and explain the audible problem, filter choice, and what you preserved."
      ), [
        question("eq-q1", "What should guide a corrective EQ change?", ["A specific audible problem in the recording", "The largest possible boost", "A preset name alone", "The file's creation date"], 0, "A targeted change should be tied to a problem heard in the source."),
        question("eq-q2", "Why level-match EQ bypass comparisons?", ["Louder playback can seem better even when the tone is not", "It changes the recording category", "It removes all background noise", "It increases sample rate"], 0, "Matched loudness makes tonal differences easier to judge fairly."),
      ]),
      courseModule("dynamics", "Compression and dynamic control", "Use compressor controls to manage vocal variation without flattening expression.", lesson(
        "voice-compression", "Set threshold, ratio, attack, and release by ear",
        ["Describe the purpose of threshold, ratio, attack, and release.", "Use gain reduction as evidence rather than a target to maximize.", "Preserve emphasis and pauses in spoken delivery."],
        "A compressor reduces level above a threshold according to a ratio. Attack controls how quickly it responds after the signal crosses the threshold; release controls how quickly it relaxes. These controls affect consonant punch, breaths, and perceived steadiness. Set the threshold so only louder phrases receive the intended control, choose a moderate ratio, and adjust attack and release while listening to natural speech. Makeup gain restores level after compression but can also raise room noise, so compare at matched loudness and inspect pauses. Compression should help listeners follow a voice, not make every syllable equally loud.",
        [{ term: "Threshold", definition: "The level above which a compressor begins reducing signal." }, { term: "Ratio", definition: "How much input level above threshold is reduced at the output." }, { term: "Attack/release", definition: "How quickly compression begins and recovers." }],
        "A host's occasional emphatic phrase jumps forward. Gentle compression can reduce that jump while leaving emphasis audible; excessive compression may pull breaths and room noise forward between phrases.",
        ["Choose a passage with quiet speech and a few emphasized words.", "Lower threshold gradually until only stronger phrases show gain reduction.", "Adjust attack and release while listening for softened consonants, pumping, or unnatural recovery.", "Add only enough makeup gain to compare at the original perceived loudness."],
        ["Using compression to repair clipping.", "Increasing makeup gain without checking breaths and room noise.", "Setting attack or release by a copied preset without monitoring the voice."],
        ["Compression controls dynamic variation above threshold.", "Gain reduction should support intelligibility, not erase performance.", "Check pauses and consonants as carefully as loud words."],
        "Create two versions of a voice passage: unprocessed and gently compressed. Explain which phrases changed and identify one setting that would make the result sound over-processed."
      ), [
        question("compression-q1", "What does compressor threshold control?", ["Where compression begins acting", "The final file name", "The microphone's pickup direction", "The episode's release date"], 0, "Threshold determines the level at which the compressor starts reducing signal."),
        question("compression-q2", "What can excessive makeup gain make more audible?", ["Room noise and breaths", "The title metadata", "Only the high-pass filter", "The number of course modules"], 0, "Makeup gain raises the whole output and may expose low-level noises between phrases."),
      ]),
      courseModule("cleanup-chain", "Noise cleanup and combined processing", "Build a transparent, repeatable processing chain.", lesson(
        "processing-workflow", "Combine cleanup, EQ, and compression thoughtfully",
        ["Distinguish source repair from processing.", "Choose an order that avoids worsening a noise problem.", "Use bypass and reference checks to prevent over-processing."],
        "The cleanest workflow begins with the source: remove a fan, stabilize a stand, or choose a quieter position before applying filters. Edit unwanted clicks and long pauses carefully; use noise reduction only when a consistent noise cannot be addressed at capture, because aggressive reduction can create watery artifacts. A practical chain may include edits, modest corrective EQ, compression, and final level adjustment, but there is no universal order for every recording. Process one stage at a time, keep a raw version, and compare the final voice against the untreated recording at matched level. Check breaths, sibilance, room tone, and word endings for artifacts.",
        [{ term: "Noise reduction", definition: "Processing intended to reduce unwanted steady or changing noise; excessive use can create artifacts." }, { term: "Artifact", definition: "An unwanted sound or texture introduced by editing or processing." }],
        "A constant computer fan is audible in pauses. Moving the computer or recording closer may produce a better result than applying strong denoising that smears consonants.",
        ["Identify whether noise is continuous, intermittent, or caused by handling.", "Correct what can be fixed at source, then edit isolated events.", "Apply modest EQ or compression only after source cleanup and listen for side effects.", "Compare processed and raw passages at matched loudness and keep a reversible session."],
        ["Using denoising so heavily that speech becomes metallic or watery.", "Compressing before controlling loud room noise, which can raise the noise between words.", "Removing every breath and pause until speech feels unnatural."],
        ["Fix the source before processing where practical.", "Every processor can introduce trade-offs.", "Preserve reversibility and compare at matched loudness."],
        "Take a noisy spoken clip and write a processing plan before editing. Identify which issue needs a source fix, which can be edited, and which might justify cautious processing."
      ), [
        question("workflow-q1", "Why should a steady fan be addressed at the source when possible?", ["Source control avoids artifacts from aggressive processing", "A fan changes the category slug", "Compression will always erase it", "The fan improves speech intelligibility"], 0, "Reducing noise at capture often sounds more natural than attempting heavy removal later."),
        question("workflow-q2", "What is a processing artifact?", ["An unwanted texture introduced by processing", "An audio category", "A microphone cable", "A quiz answer"], 0, "Artifacts are unintended sounds or textures caused by editing or signal processing."),
      ]),
    ],
    practicalProject: { title: "Process a raw spoken-word recording", instructions: "Take a raw voice recording with at least one tonal or dynamic issue. Create a natural-sounding processed version using deliberate cleanup, EQ, and compression choices.", submissionFormat: "Before/after audio excerpts, the editable session or settings notes, and a short explanation of each processing decision.", criteria: ["The voice remains natural and intelligible.", "Processing addresses a named problem rather than applying arbitrary presets.", "The comparison is level-matched and artifacts are checked."] },
    finalAssessment: assessment("Answer based on the audio problems described; explanations appear after you submit.", [
      question("final-q1", "A voice sounds thin after a high-pass filter. What should you do?", ["Revisit the cutoff and compare against the raw voice", "Raise the filter cutoff further", "Compress harder", "Delete the raw recording"], 0, "A filter can remove useful body; compare and use the smallest effective correction."),
      question("final-q2", "What happens when a signal crosses a compressor threshold?", ["It is reduced according to the ratio", "It is converted to an RSS feed", "The microphone changes type", "The file is automatically mastered"], 0, "Threshold and ratio describe how compression acts on signal above the threshold."),
      question("final-q3", "A recording has strong room noise between phrases. What is a risk of heavy compression?", ["It may make the noise more noticeable", "It will restore clipped peaks", "It will change the speaker's words", "It guarantees a clean room"], 0, "Compression and makeup gain can raise low-level material such as room noise."),
      question("final-q4", "How should processed and unprocessed versions be compared?", ["At approximately matched loudness", "At maximum playback volume only", "Without listening to the raw version", "By file size"], 0, "Matched loudness reduces the bias that louder playback often sounds better."),
    ]),
  },
  {
    title: "Mixing and Mastering a Podcast Episode",
    category: "Audio Leveling",
    level: "advanced",
    duration: "5 weeks",
    shortDescription: "Edit multitrack dialogue, balance music and effects, and deliver a checked podcast master.",
    description: "Plan a complete spoken-word mix from organized source tracks through dialogue editing, tonal and dynamic processing, automation, loudness review, true-peak awareness, export, and quality assurance. Delivery values should be checked against the actual platform and production brief rather than assumed.",
    learningOutcomes: ["Organize multitrack sessions and edit dialogue transparently.", "Balance speakers, music, and effects with automation.", "Explain integrated loudness and true-peak concepts.", "Export and quality-check a complete episode against delivery requirements."],
    modules: [
      courseModule("session-edit", "Session organization and dialogue editing", "Build a reliable multitrack session and prepare dialogue.", lesson(
        "organize-mix", "Organize tracks and edit for meaning",
        ["Create a clear multitrack layout and preserve source media.", "Edit false starts, pauses, and mouth noises without damaging meaning.", "Balance multiple speakers before adding decorative elements."],
        "A professional mix begins with a session that another editor can understand. Name tracks by role and speaker, color or group related material consistently, preserve the original media, and document sample-rate or routing decisions. Edit dialogue for meaning and flow: remove genuine mistakes and distracting gaps, but keep breaths and pauses that communicate thought. Crossfades can prevent clicks at edit boundaries, yet overly tight edits make conversation feel unnatural. Balance speakers and identify repair needs before adding music or effects. A clean dialogue edit creates a stable foundation for every later decision.",
        [{ term: "Crossfade", definition: "An overlap between adjacent audio regions that smooths a transition." }, { term: "Multitrack", definition: "A session containing multiple independently editable audio tracks." }],
        "A host's repeated sentence may be tightened with a short crossfade, while a guest's pause before an important answer may need to remain because it carries meaning.",
        ["Create tracks for each speaker, music, and effects; label and color them.", "Save a working session separately from raw recordings.", "Edit one dialogue passage while preserving meaningful breaths and turn-taking.", "Listen across every edit boundary for clicks, unnatural timing, or missing context."],
        ["Destructively replacing the only source files.", "Removing every pause and breath regardless of meaning.", "Adding music before understanding dialogue structure."],
        ["Organization is part of quality control.", "Editing should preserve meaning and natural cadence.", "Review every transition in context."],
        "Submit a session map and a 60-second edited dialogue excerpt. Mark one edit you kept for meaning and one you removed for clarity."
      ), [
        question("edit-q1", "Why preserve raw media and a separate working session?", ["To keep a recoverable source and reversible edit path", "To make the file louder", "To avoid naming tracks", "To change the category"], 0, "A clean source and working copy protect against destructive edits and support revisions."),
        question("edit-q2", "When should a conversational pause remain?", ["When it contributes meaning, timing, or emphasis", "Never", "Only when the meter clips", "When it hides the episode title"], 0, "Editing is not simply removing all silence; timing can communicate intent."),
      ]),
      courseModule("mix-process", "Dialogue, music, processing, and automation", "Shape the complete mix with controlled, auditable decisions.", lesson(
        "mix-elements", "Balance dialogue, music, and effects",
        ["Establish dialogue as the listener's primary anchor.", "Use processing and automation to handle changing scenes.", "Keep effects and music subordinate to the story."],
        "A mix is a sequence of priorities. Establish clear dialogue first, then introduce music and effects where they support structure, mood, or transitions. Use clip gain or automation for changing speaker levels before expecting compression to solve every jump. EQ and compression can help consistency, but repeated processors may add harshness, pumping, or noise. Check mono compatibility when delivery needs it and listen for effects that mask consonants or distract from a guest. Make a scene map so fades, music entrances, and exits are intentional rather than decorative.",
        [{ term: "Clip gain", definition: "A level adjustment applied to an audio region before later track processing." }, { term: "Automation", definition: "Time-based control changes such as a fade or music duck." }, { term: "Mono compatibility", definition: "How a stereo mix behaves when combined into a single channel." }],
        "Music can rise between interview segments and tuck below an important answer. Automation preserves the intended emotional change without forcing dialogue to compete with a constant bed.",
        ["Create a scene map showing speech, music, effects, and transitions.", "Set dialogue balance, then use clip gain for large phrase differences.", "Add processing one stage at a time and inspect both loud phrases and pauses.", "Automate music around speech and audition the result in stereo and, if required, mono."],
        ["Using effects to cover a weak edit.", "Compressing every track heavily without identifying the dynamic problem.", "Leaving music at one level under all dialogue."],
        ["The story determines the sound priorities.", "Automation can be more transparent than heavy processing.", "Check transitions and mono behavior when relevant."],
        "Mix a 2–3 minute scene with two speakers and a music transition. Submit a track map and identify the automation decisions that support clarity."
      ), [
        question("mix-q1", "What is a useful role for automation?", ["Make intentional time-based level changes such as music ducking", "Create an RSS feed", "Remove the need for editing", "Set microphone polar pattern"], 0, "Automation allows levels to change in context across a scene."),
        question("mix-q2", "What should guide the use of sound effects?", ["Whether they support the story without obscuring dialogue", "How many effects can fit in a scene", "The loudest possible level", "The cover-art color"], 0, "Effects should serve the episode and remain subordinate to intelligible speech."),
      ]),
      courseModule("master-delivery", "Loudness, true peak, and final delivery", "Prepare a technically sound master without claiming one universal platform target.", lesson(
        "master-check", "Measure and verify a final podcast master",
        ["Explain integrated loudness and true-peak measurements.", "Check the destination's current delivery specification.", "Perform a start-to-finish quality-control pass after rendering."],
        "Integrated loudness summarizes perceived program level over a measured duration, while sample peak shows the largest stored sample and true-peak estimation considers possible peaks between samples during conversion. These measurements help compare and protect a program, but there is no single number that is right for every platform, distribution workflow, or creative brief. Check the current destination specification and leave appropriate margin in the production chain. Confirm that limiter or peak control is not audibly distorting transients. Render a high-quality master, create any requested delivery copy, and listen through the rendered file for clicks, missing sections, channel errors, and bad fades.",
        [{ term: "LUFS", definition: "A loudness unit referenced to full scale, used to describe perceived program loudness." }, { term: "True peak", definition: "An estimate of signal peaks between digital samples that may exceed stored sample peaks." }, { term: "Quality assurance", definition: "A deliberate final check that the delivered file meets content and technical requirements." }],
        "A mix may satisfy a peak reading but still feel inconsistent in loudness between segments. Review the full episode and follow the actual delivery brief rather than chasing a measurement in isolation.",
        ["Read the current delivery brief and record required formats and measurements.", "Measure the complete program and inspect unusually loud sections or transitions.", "Apply peak control only as needed and listen for distortion or pumping.", "Render the master, reopen it, and perform a start-to-finish checklist before delivery."],
        ["Treating a platform target from memory as permanent.", "Using a limiter to conceal clipping earlier in the chain.", "Checking the session but not the final rendered file."],
        ["Loudness and true peak are related but different concepts.", "Specifications can differ and change.", "The rendered deliverable must be listened to and measured."],
        "Prepare a 10–15 minute episode master. Submit it with a delivery note listing the specification source/date, measured loudness and peak observations, format, and completed QC checks."
      ), [
        question("master-q1", "What does integrated loudness describe?", ["A program-level loudness measurement over its duration", "The course enrollment count", "The maximum sample peak only", "A microphone's frequency response"], 0, "Integrated loudness summarizes the perceived level of a program across a measurement interval."),
        question("master-q2", "Why check true peak in addition to sample peak?", ["Conversion can create inter-sample peaks above stored sample values", "True peak measures file title", "It removes all noise", "It is the same as duration"], 0, "True-peak estimation considers peaks that may occur between digital samples."),
      ]),
    ],
    practicalProject: { title: "Mix and master a podcast episode", instructions: "Produce a 10–15 minute episode with edited dialogue, appropriate music/effects, balanced speakers, and a delivery master checked against a current production specification.", submissionFormat: "Master audio, session or track map, delivery specification note, and a completed QC checklist.", criteria: ["Dialogue remains clear and balanced across speakers.", "Music and effects support rather than mask the content.", "Technical checks are documented and the rendered file is auditioned in full."] },
    finalAssessment: assessment("Select the most accurate response. Explanations appear after the assessment is submitted.", [
      question("final-q1", "What is the safest editing approach to original recordings?", ["Preserve raw media and edit a separate working session", "Overwrite raw tracks after each cut", "Delete all backups before mastering", "Flatten every track immediately"], 0, "Preserving sources keeps the edit reversible and recoverable."),
      question("final-q2", "A dialogue mix has inconsistent phrase levels. What is a reasonable first tool?", ["Clip gain or automation for the specific phrases", "Maximum compression on every track", "More background music", "A higher sample rate"], 0, "Targeted level control can address variation before heavy processing."),
      question("final-q3", "Which statement about LUFS targets is most responsible?", ["Check the current destination specification; no single target fits every workflow", "One fixed number is correct for all platforms forever", "LUFS measures only file duration", "Loudness measurement replaces listening"], 0, "Delivery requirements depend on the production brief and can change over time."),
      question("final-q4", "What must be checked after rendering?", ["The rendered file itself from beginning to end", "Only the session timeline", "Only the track colors", "Nothing if the meter looked fine"], 0, "The actual deliverable can contain boundary, routing, or rendering errors that are not obvious in-session."),
    ]),
  },
  {
    title: "Podcast Storytelling Basics",
    category: "Narrative Storytelling",
    level: "beginner",
    duration: "3 weeks",
    shortDescription: "Shape a focused podcast story with a clear audience, arc, voice, and memorable ending.",
    description: "Practice turning an idea into a short audio story. Identify a listener and central question, organize an opening, development, turning point, and conclusion, then use pacing and voice to guide attention without inventing facts or overstating what a story proves.",
    learningOutcomes: ["Choose a focused topic and intended listener.", "Outline a story with a clear beginning, development, and ending.", "Use pacing and vocal delivery to support meaning.", "Record and revise a short narrative episode."],
    modules: [
      courseModule("story-idea", "Find a story and define its listener", "Move from a broad topic to a clear promise for an audience.", lesson(
        "topic-to-question", "Find the question at the center of an episode",
        ["Narrow a broad topic into a specific story question.", "Describe a target listener and what they should understand.", "Separate verified facts from interpretation."],
        "A topic is a subject area; a story is a sequence of events, decisions, or discoveries that changes what a listener understands. Begin with a question that can be answered in one episode, then identify the people, evidence, and scenes needed to answer it. A useful audience description is more specific than an age group: it says what the listener already knows and why the question matters to them. Mark what is confirmed, what is uncertain, and whose perspective is missing. This prevents a compelling opening from promising an answer the reporting cannot support.",
        [{ term: "Central question", definition: "The focused question that organizes an episode and gives the listener a reason to continue." }, { term: "Audience promise", definition: "A clear statement of what an episode will help its intended listener discover or feel." }],
        "Instead of “an episode about local food,” ask how one neighborhood bakery changed its menu after a family recipe was lost, then verify the timeline with people and records.",
        ["Write three broad topics you care about.", "Turn each topic into one question answerable in a short episode.", "Name a likely listener and what they may already know.", "List facts to verify, sources to consult, and perspectives that could challenge your first idea."],
        ["Choosing a topic so broad that no episode can resolve it.", "Promising a mystery or conclusion before checking whether evidence supports it.", "Treating one person's interpretation as established fact."],
        ["A focused question gives the episode shape.", "Audience needs influence what context to explain.", "Separate evidence, memory, and interpretation."],
        "Create a one-page story brief with central question, intended listener, evidence needed, and one unresolved uncertainty."
      ), [
        question("idea-q1", "What makes a topic usable as an episode premise?", ["It can be focused into a question supported by available evidence", "It is as broad as possible", "It has a dramatic title only", "It requires no research"], 0, "A focused, researchable question helps an episode deliver on its audience promise."),
        question("idea-q2", "Why identify an intended listener?", ["It helps decide context, language, and what the episode should explain", "It guarantees downloads", "It replaces fact-checking", "It determines microphone polar pattern"], 0, "A listener profile helps the producer choose useful framing and explanation."),
      ]),
      courseModule("story-structure", "Structure an opening, arc, and ending", "Build progression without forcing a formula onto the subject.", lesson(
        "episode-arc", "Build a clear beginning, middle, and ending",
        ["Use an opening to establish a question or scene.", "Sequence context and developments toward a meaningful turn.", "Close by answering the promise while leaving honest complexity."],
        "An opening earns attention by introducing a concrete moment, tension, or question and then orienting the listener. The middle supplies enough context to understand what is at stake and develops through scenes, evidence, and consequences rather than a list of unrelated facts. A climax or turning point is the moment that changes the listener's understanding; it need not be sensational. The ending should pay off the opening question, state what remains uncertain, and give the story room to settle. Outline beats before writing polished narration so structure can change while it is inexpensive to revise.",
        [{ term: "Story arc", definition: "The progression of events or ideas that carries an episode from its opening question to its outcome." }, { term: "Turning point", definition: "A development that changes the direction or understanding of the story." }],
        "A story about restoring a community recording can open with a damaged tape, explain who made it and why it matters, reveal what listening uncovers, then close with what remains inaudible.",
        ["Write the listener's opening question in one sentence.", "Draft four beats: opening moment, necessary context, turning point, and outcome.", "For each beat, identify a scene, fact, or voice that supports it.", "Read the outline aloud and remove any beat that does not change understanding."],
        ["Opening with a long biography before presenting a reason to listen.", "Adding a climax that the reporting does not support.", "Ending by repeating the introduction without resolving the question."],
        ["Structure should clarify, not distort, the subject.", "Every beat needs a purpose.", "A satisfying ending can acknowledge uncertainty."],
        "Submit a 5–7 beat outline for a three-to-five-minute episode and annotate what each beat lets the listener learn."
      ), [
        question("structure-q1", "What should a turning point do?", ["Change or deepen the listener's understanding", "Repeat the title", "Add unrelated background music", "Replace all evidence"], 0, "A turning point advances the story by changing its direction or meaning."),
        question("structure-q2", "What makes an ending responsible?", ["It addresses the episode's promise and names unresolved questions honestly", "It claims certainty without evidence", "It introduces a new unrelated premise", "It repeats every fact"], 0, "A good ending provides payoff while making limits clear."),
      ]),
      courseModule("voice-pacing", "Voice, pacing, and story practice", "Turn a written outline into a clear spoken narrative.", lesson(
        "narration-delivery", "Use voice and pacing to guide attention",
        ["Mark pauses and emphasis based on meaning.", "Use sentence length and vocal variation to improve spoken clarity.", "Revise a recorded story by listening as an audience member."],
        "Audio storytelling depends on what listeners can follow without seeing the page. Short sentences can clarify complex information, while a pause gives a new image or important detail room to land. Vocal emphasis should reveal meaning rather than make every line sound dramatic. Vary pace for contrast, but slow down for names, unfamiliar terms, and important qualifications. Record a rough read before polishing every sentence: stumbling often reveals text written for the eye instead of the ear. Review with a transcript and mark confusing references, missing context, rushed transitions, and breaths that affect comprehension.",
        [{ term: "Pacing", definition: "The rate and spacing of information and speech through an episode." }, { term: "Signpost", definition: "A phrase or sound that helps a listener understand where they are in a story." }],
        "A sentence containing a date, two names, and a technical term may need splitting and a pause so listeners can retain the essential detail.",
        ["Read the outline aloud at a natural conversational pace.", "Underline unfamiliar terms and rewrite them in listener-friendly language.", "Mark only the pauses and words that carry meaning.", "Record a rough take, listen without reading along, and revise any line that is hard to follow."],
        ["Using constant high energy until every line sounds equally important.", "Reading long written sentences without checking breath or comprehension.", "Using music or sound effects to hide unclear narration."],
        ["Write for the ear and test by speaking.", "Pacing creates contrast and comprehension.", "Revision should respond to what a listener actually hears."],
        "Record a 3–5 minute narrative episode. Submit the audio, outline, and a short revision note identifying one change prompted by listening."
      ), [
        question("voice-q1", "Why read a draft aloud before polishing it?", ["It reveals awkward written phrasing and pacing problems", "It guarantees a viral episode", "It eliminates the need for an outline", "It creates a transcript automatically"], 0, "A spoken read exposes lines that look fine but are difficult to hear or say."),
        question("voice-q2", "When should a producer slow delivery?", ["For unfamiliar terms, names, and important qualifications", "At every word equally", "Only when music is playing", "Never"], 0, "Listeners need additional processing time for dense or unfamiliar information."),
      ]),
    ],
    practicalProject: { title: "Produce a short storytelling episode", instructions: "Develop a researched story with a clear audience promise, an opening, progression, turning point, and conclusion. Record a 3–5 minute episode and revise after listening.", submissionFormat: "Audio file or link, episode outline, source/verification notes, and a short reflection on one revision.", criteria: ["The central question and intended listener are clear.", "The sequence is understandable when heard without visuals.", "Claims and uncertainty are represented responsibly."] },
    finalAssessment: assessment("Choose one answer per question. Feedback is available after submission.", [
      question("final-q1", "How do you narrow a broad subject into a story?", ["Develop a focused, evidence-supported central question", "Add more unrelated topics", "Write a dramatic ending first", "Avoid identifying listeners"], 0, "A clear question gives research and structure a manageable focus."),
      question("final-q2", "What should the middle of a narrative episode accomplish?", ["Develop context and consequences that move the question forward", "Repeat the opening only", "Introduce unrelated facts", "Hide uncertainty"], 0, "The middle should advance understanding through relevant context and developments."),
      question("final-q3", "What is the best way to test whether narration works for audio?", ["Record or read it aloud and listen without relying on the page", "Check only spelling", "Add more sound effects", "Measure the file size"], 0, "Listening reveals issues that visual reading can hide."),
      question("final-q4", "A source disputes the episode's interpretation. What should the producer do?", ["Investigate and represent evidence and uncertainty fairly", "Ignore the source automatically", "Present opinion as fact", "Remove all context"], 0, "Responsible storytelling checks competing evidence and represents uncertainty accurately."),
    ]),
  },
  {
    title: "Scripting and Interview Craft",
    category: "Narrative Storytelling",
    level: "intermediate",
    duration: "4 weeks",
    shortDescription: "Research, outline, script, and conduct interviews that support an accurate audio story.",
    description: "Turn research into a usable episode script and a thoughtful interview. Develop open questions, listen actively, ask follow-ups without leading the guest, organize factual checks, and edit conversations into a narrative while preserving context and meaning.",
    learningOutcomes: ["Research a topic and organize sources for verification.", "Write an outline and narration that sound natural when spoken.", "Prepare open-ended interview questions and follow-ups.", "Edit interview material into a coherent, accurately contextualized story."],
    modules: [
      courseModule("research-script", "Research, outline, and spoken script", "Move from a research question to a flexible script.", lesson(
        "research-script", "Write a script that is researched and speakable",
        ["Keep a source trail for factual claims.", "Organize an episode outline before writing narration.", "Write narration that supports rather than repeats interview audio."],
        "Research begins with a focused question and a source log recording who said what, when, and where. Distinguish primary evidence, expert interpretation, and personal memory; each supports different kinds of claims. Build an outline from the evidence and listener journey, then write narration only where it connects scenes, explains context, or clarifies a transition. A script for audio uses short, speakable sentences and marks pronunciations or uncertainty for the host. Read it aloud and leave room for interview voices rather than scripting conclusions before hearing the answers.",
        [{ term: "Source log", definition: "A record of sources, relevant claims, dates, and verification notes." }, { term: "Narration", definition: "Host-spoken material that frames, connects, or explains a story." }],
        "A host may narrate that a policy changed after an interviewee's account, but should verify the date with a document rather than relying on the interview alone.",
        ["Write the research question and list evidence needed to answer it.", "Create a source log with claim, source, date, and verification status.", "Arrange evidence into an outline before drafting narration.", "Read the draft aloud and mark phrases that sound written rather than spoken."],
        ["Using narration to state an unverified interpretation as fact.", "Writing every interview answer into the script before the conversation.", "Depending on one source for a contested factual claim."],
        ["Keep the evidence trail visible.", "Narration should connect rather than duplicate.", "A spoken script remains flexible when new reporting changes the story."],
        "Submit a one-page outline, a short narration passage, and a source log for three factual claims."
      ), [
        question("script-q1", "What should a source log help a producer do?", ["Trace claims to sources and verification notes", "Measure microphone distance", "Replace all interviews", "Set playback volume"], 0, "A source log supports fact-checking and clear attribution."),
        question("script-q2", "Why draft an outline before polished narration?", ["The story structure can be tested before time is spent polishing prose", "Outlines remove the need for evidence", "It guarantees an interview", "It sets the file format"], 0, "An outline makes story logic easier to revise than fully polished narration."),
      ]),
      courseModule("interview-preparation", "Interview preparation and active listening", "Ask open questions and follow the guest's meaningful answers.", lesson(
        "interviewing", "Ask questions that invite useful answers",
        ["Distinguish open-ended questions from yes/no prompts.", "Prepare a sequence with context, specific examples, and follow-ups.", "Listen actively and avoid embedding an unverified conclusion in a question."],
        "A good interview begins with informed preparation but leaves space for discovery. Open questions invite description, while a focused follow-up asks for an example, sequence, or clarification. Avoid questions that assume disputed facts or ask a guest to agree with the host's interpretation. Listen for vague time references, contradictions, sensory details, and claims that need independent verification. Explain the interview's purpose and recording plan, ask permission for sensitive follow-ups, and leave a pause after the guest finishes so they can add a thought. A question list is a map, not a script to read mechanically.",
        [{ term: "Open-ended question", definition: "A prompt that invites explanation or description rather than a yes/no response." }, { term: "Follow-up", definition: "A question based on the guest's previous answer that requests detail, clarification, or an example." }],
        "Instead of “You were frightened, right?” ask “What did you notice first, and what did you do next?” The latter invites the guest's account without supplying an emotion.",
        ["Research the guest and prepare a sequence from context to specific events.", "Rewrite leading questions into neutral, open prompts.", "Conduct a short practice interview and use follow-ups to clarify one vague answer.", "Afterward, mark claims requiring corroboration and note any consent or context concerns."],
        ["Interrupting a meaningful pause with the next prepared question.", "Asking a leading question that embeds the desired answer.", "Treating a guest's recollection as independent verification of every claim."],
        ["Preparation improves listening; it should not replace it.", "Neutral questions reduce pressure toward a preferred answer.", "Interview audio still needs context and verification."],
        "Prepare eight questions for a real or practice guest, conduct a 10-minute interview, and annotate three answers with a useful follow-up or fact-check need."
      ), [
        question("interview-q1", "Which is the most open-ended prompt?", ["Did you enjoy the event?", "Was the room crowded?", "What changed after you arrived?", "You were nervous, weren't you?"], 2, "The third prompt invites a description without suggesting the desired emotion or answer."),
        question("interview-q2", "A guest makes a specific factual claim. What should the producer do?", ["Record it and assess whether it needs independent corroboration", "Assume it is verified", "Remove all attribution", "Ask a leading question"], 0, "Interview statements may need verification, depending on the claim and context."),
      ]),
      courseModule("edit-ethics", "Edit interviews into stories responsibly", "Shape material while preserving context, accuracy, and the guest's meaning.", lesson(
        "interview-editing", "Build a narrative from interview material",
        ["Select clips based on story function rather than drama alone.", "Preserve the meaning and context of a guest's words.", "Fact-check names, dates, and claims before finalizing the edit."],
        "Editing transforms a long conversation into a focused sequence, but cuts can change meaning if they remove qualifications or chronology. Transcribe or log candidate passages with timecodes, identify what each clip contributes, and keep enough surrounding context to understand it. Use narration to explain transitions and distinguish a guest's recollection from independently verified fact. Check names, dates, pronouns, and technical terms with appropriate sources; follow up with the guest when a clarification is needed and the production process allows it. A dramatic clip is not automatically the most representative or fair.",
        [{ term: "Timecode", definition: "A time reference that helps locate a moment in recorded media." }, { term: "Context", definition: "Surrounding information needed to understand what a statement means." }],
        "A guest says “I didn't think it would happen,” referring to a different event than the cut suggests. Restoring the previous sentence or adding a clear transition can prevent a misleading implication.",
        ["Log interview passages with timecodes and a note about each clip's story function.", "Arrange clips in a sequence that preserves chronology or clearly signals a time shift.", "Compare edited selections with the full answer for missing qualifications.", "Verify factual details and document unresolved uncertainty before publication."],
        ["Combining separate answers so they imply a statement the guest never made.", "Removing a qualification because it slows the pace.", "Presenting edited recollection as independently established fact."],
        ["Every cut carries meaning.", "Context and chronology protect accuracy.", "Verification is part of editing, not a final cosmetic step."],
        "Create a 2–3 minute interview-based sequence with timecoded source notes. Identify one cut you rejected because it changed meaning or removed needed context."
      ), [
        question("edit-q1", "What is a risk of removing a qualification from an interview answer?", ["The edited quote may imply a stronger or different claim", "The audio becomes stereo", "The microphone changes type", "The source log is automatically improved"], 0, "Contextual qualifications often limit the meaning of a statement."),
        question("edit-q2", "What is a responsible use of timecodes?", ["Make source moments traceable during review and editing", "Replace fact-checking", "Set loudness", "Publish a feed"], 0, "Timecodes help producers locate and verify the source material behind an edit."),
      ]),
    ],
    practicalProject: { title: "Research, interview, and shape an episode", instructions: "Research a focused topic, prepare a source log and script outline, conduct an interview, and edit the material into a structured episode while retaining context and ethical framing.", submissionFormat: "Episode audio or rough cut, source log, interview questions, outline/script, and a fact-check/context note.", criteria: ["Questions are open and not needlessly leading.", "The edit preserves meaning and identifies claims requiring verification.", "The episode has a clear structure and speakable narration."] },
    finalAssessment: assessment("Select one response per question. Submitted answers receive explanations.", [
      question("final-q1", "What makes a narration script suitable for audio?", ["It is understandable when spoken and supports the listener's path", "It uses the longest possible sentences", "It states conclusions before research", "It avoids transitions"], 0, "Spoken scripts should be clear aloud and should serve the narrative structure."),
      question("final-q2", "Why use a neutral follow-up?", ["It invites detail without supplying the answer", "It guarantees agreement", "It replaces verification", "It removes consent"], 0, "Neutral follow-ups help the guest provide their own account."),
      question("final-q3", "What should guide selection of an interview clip?", ["Its story function, accuracy, and context", "Only how dramatic it sounds", "The file size", "The host's preferred conclusion"], 0, "A useful clip contributes while representing the source fairly."),
      question("final-q4", "How should a disputed or unverified claim be handled?", ["Verify it and represent uncertainty or attribution clearly", "State it as fact", "Remove the source trail", "Assume the audience will know"], 0, "Verification and clear attribution prevent unsupported certainty."),
    ]),
  },
  {
    title: "Producing a Narrative Series",
    category: "Narrative Storytelling",
    level: "advanced",
    duration: "5 weeks",
    shortDescription: "Plan a multi-episode narrative with research systems, season arcs, sound design, and production controls.",
    description: "Develop a sustainable season concept and produce a coherent three-episode arc. Organize sources, characters, and narrative turns; direct narration and sound design; coordinate schedules; and evaluate consistency across episodes without manufacturing cliffhangers or overstating evidence.",
    learningOutcomes: ["Define a series premise and season-level question.", "Plan episode arcs with research and source tracking.", "Use sound design and narration to clarify rather than distort.", "Create a production calendar and cross-episode consistency checks."],
    modules: [
      courseModule("season-design", "Concept, season arc, and episode structure", "Design a series that can sustain multiple episodes.", lesson(
        "season-arc", "Build a season arc from evidence and scope",
        ["State the series concept and central season question.", "Map episode questions and meaningful developments.", "Use episode endings that invite continuation without false suspense."],
        "A series concept needs a subject, point of view, audience, and a reason the story benefits from more than one episode. Define the central season question, then give each episode a distinct question and evidence base. An arc may develop through chronology, investigation, or changing perspectives, but it should not promise a revelation that the reporting cannot support. Episode endings can summarize a meaningful unresolved decision or next reporting step without withholding essential context artificially. Before production, test whether the available access, sources, and timeline can sustain the scope.",
        [{ term: "Season arc", definition: "The progression of questions and discoveries across a multi-episode series." }, { term: "Episode engine", definition: "The repeatable story question or process that gives each installment a distinct purpose." }],
        "A three-part series about a restored oral-history archive might ask what was recorded, why a section was lost, and how the community interprets it now; each installment must offer its own evidence and payoff.",
        ["Write the series premise and central question in two sentences.", "Assign each planned episode a distinct question, key sources, and expected payoff.", "Identify what evidence would change or invalidate the current plan.", "Review episode endings for honest continuation rather than manufactured cliffhangers."],
        ["Planning episode count before checking access to evidence.", "Repeating the same background in every installment.", "Using a cliffhanger to conceal information already known."],
        ["A season is a sequence of distinct, connected questions.", "Scope should match the evidence and production resources.", "Continuation should be honest and earned."],
        "Submit a three-episode season map with each question, sources, turning point, ending, and a contingency if reporting changes."
      ), [
        question("season-q1", "What makes a useful episode engine?", ["A repeatable process that gives each episode a distinct question", "A repeated recap only", "A guaranteed dramatic twist", "A production logo"], 0, "An episode engine creates continuity while allowing each installment to advance the story."),
        question("season-q2", "When is a cliffhanger ethically weak?", ["When it withholds essential context only to manufacture suspense", "When the episode has a clear ending", "When a question remains honestly unresolved", "When sources disagree"], 0, "Suspense should not mislead listeners or conceal known information without a clear editorial reason."),
      ]),
      courseModule("research-characters", "Research, sources, and character arcs", "Maintain a verifiable evidence base and represent people with care.", lesson(
        "series-reporting", "Manage sources and character perspectives across episodes",
        ["Maintain source records that can be checked across a season.", "Track character perspectives without reducing people to plot devices.", "Plan fact checks and permissions as reporting continues."],
        "A series multiplies the number of dates, claims, relationships, and perspectives that must remain consistent. Keep a source database with claim, source, date, recording reference, and verification status; maintain a separate timeline so chronology is explicit. Character development should emerge from recorded choices and context, not a producer-imposed transformation. Seek perspectives that complicate the central assumption and consider privacy, consent, and potential harm before using intimate material. Revisit earlier episodes as new evidence changes the story, and log corrections needed in later installments.",
        [{ term: "Source management", definition: "A structured process for recording where claims, dates, and evidence came from." }, { term: "Character arc", definition: "The documented change in a person's perspective or circumstances over the course of a narrative." }],
        "A person described as “the skeptic” in episode one may later provide important evidence. A cross-episode fact log helps the series represent that change rather than locking the person into a role.",
        ["Build a timeline with dates, source links/recording references, and confidence notes.", "Create a perspective map showing whose voice is included and who is absent.", "Mark claims that require independent corroboration or renewed permission.", "After a new discovery, review earlier scripts and record corrections or changed framing."],
        ["Treating a person as a character type instead of a source with agency.", "Assuming a memory is precise without checking dates and records.", "Failing to update an earlier episode after the investigation changes."],
        ["Series reporting needs a durable audit trail.", "People should not be reduced to narrative functions.", "New evidence can require updates to earlier framing."],
        "Create a source/timeline sample for a proposed series and write how you would update an earlier episode if one key date changed."
      ), [
        question("reporting-q1", "Why keep a season-wide source log?", ["To maintain traceability and consistency across episodes", "To make edits more dramatic", "To replace all interviews", "To store student passwords"], 0, "A source log supports fact-checking as the story develops over time."),
        question("reporting-q2", "New evidence contradicts an earlier episode. What should happen?", ["Review and correct or contextualize the earlier framing", "Ignore it to preserve the arc", "Delete the source log", "Add an unrelated sound effect"], 0, "Responsible series production revisits published or planned claims when evidence changes."),
      ]),
      courseModule("sound-schedule", "Narration, sound design, and production", "Coordinate consistent episodes and design sound in service of meaning.", lesson(
        "series-production", "Direct narration and sound across a season",
        ["Set voice and sound-design conventions that serve the series.", "Create a production calendar with review and contingency time.", "Evaluate consistency and release readiness across episodes."],
        "Narration direction should give hosts playable intentions, pronunciation notes, and context rather than vague instructions to sound dramatic. Sound design can orient time, place, or transitions, but recreated or archival material must be clearly identified and must not imply evidence that does not exist. Create a season style sheet for music, transitions, naming, and loudness checks; treat it as a guide, not a reason to flatten every episode's emotional shape. Schedule reporting, recording, editing, fact-checking, approvals, and contingency time. Before release, listen across episode boundaries for repeated explanations, inconsistent names, abrupt sound changes, or unresolved corrections.",
        [{ term: "Sound design", definition: "Intentional use and arrangement of sound to clarify setting, transition, or meaning." }, { term: "Style sheet", definition: "A shared guide for recurring editorial and technical choices across a production." }],
        "A recurring musical transition can orient listeners between locations, while an unmarked recreation of a historical event could falsely sound like documentary evidence.",
        ["Write a one-page style sheet for narration, music, transitions, naming, and QC.", "Build a calendar with reporting, recording, editing, fact-check, and review milestones.", "Label archival, recreated, and present-day recordings clearly in notes and mixes.", "Listen to two consecutive episodes and mark continuity, repetition, and correction needs."],
        ["Using sound design to imply a scene that was not recorded or verified.", "Scheduling no time for fact checks or re-records.", "Applying a style rule even when it harms clarity or the story."],
        ["Sound should clarify and never fabricate evidence.", "A schedule needs review and contingency time.", "Season-level quality checks catch inconsistencies episode by episode review can miss."],
        "Submit a three-episode production calendar, style sheet, and one recorded episode segment with notes distinguishing documentary sound from designed elements."
      ), [
        question("production-q1", "How should a recreated sound scene be handled?", ["Label and mix it so it is not mistaken for documentary evidence", "Present it as an archival recording", "Avoid documenting it", "Use it to replace a source"], 0, "Clear labeling and editorial treatment prevent designed material from misrepresenting evidence."),
        question("production-q2", "Why include contingency time in a season schedule?", ["Reporting, approvals, or recording can change and require revisions", "It guarantees a particular audience size", "It removes the need for fact-checking", "It sets the RSS feed"], 0, "A realistic schedule accounts for uncertainty and revision needs."),
      ]),
    ],
    practicalProject: { title: "Plan and produce a three-episode narrative series", instructions: "Plan a season arc with a central question and distinct episode questions. Create a source and character map, production calendar, and style guide, then produce at least one recorded episode.", submissionFormat: "Season outline, episode briefs, source/timeline sample, calendar, style sheet, and one recorded episode or substantial excerpt.", criteria: ["Each episode has a distinct purpose and honest payoff.", "Research and perspective tracking are documented.", "Sound design and production plans do not misrepresent evidence."] },
    finalAssessment: assessment("Select the most accurate answer. Feedback is returned after submission.", [
      question("final-q1", "How should episode questions relate across a season?", ["They should be distinct but advance the central season question", "They should be identical", "They should depend on manufactured twists", "They should avoid evidence"], 0, "Connected but distinct questions provide both continuity and episode-level value."),
      question("final-q2", "What is the purpose of a cross-season source/timeline system?", ["Keep dates, claims, and supporting evidence traceable", "Replace interviews", "Set music volume", "Generate a listener count"], 0, "Traceable research supports consistency and corrections across episodes."),
      question("final-q3", "What is a responsible role for sound design?", ["Clarify place or transition without implying false evidence", "Make recreated audio sound archival without labeling", "Hide missing reporting", "Replace all narration"], 0, "Sound design should serve meaning and must not mislead about what was recorded."),
      question("final-q4", "Why perform a cross-episode QC listen?", ["It reveals continuity and repetition issues across boundaries", "It automatically fixes all edits", "It proves every claim", "It creates transcripts"], 0, "Listening across episodes catches inconsistencies that a single-episode review may miss."),
    ]),
  },
  {
    title: "Publishing Your First Podcast",
    category: "Distribution Setups",
    level: "beginner",
    duration: "2 weeks",
    shortDescription: "Prepare show artwork, descriptions, metadata, audio files, and a first publishing checklist.",
    description: "Learn the practical pieces of a podcast release: show identity, episode metadata, audio export, host workflow, directory discovery, and a final verification checklist. Requirements differ by host and directory, so students practice checking current instructions rather than assuming one universal setup.",
    learningOutcomes: ["Prepare accurate show and episode metadata.", "Choose a suitable artwork and audio-delivery workflow.", "Explain the relationship between hosting and directories.", "Complete a first-episode publication or safe simulation."],
    modules: [
      courseModule("show-profile", "Show identity, cover, and description", "Prepare clear, accurate information for a new show.", lesson(
        "show-metadata", "Create a useful podcast show profile",
        ["Write a concise show description for an intended listener.", "Prepare readable cover artwork using current destination specifications.", "Keep title, author, language, and ownership information accurate."],
        "A show profile helps listeners understand what the program offers and who makes it. Write a short description that states the subject, format, and audience benefit without unsupported claims. Artwork should remain legible at small sizes and meet the current host and directory requirements for dimensions and file type; those requirements can change, so check the destination before export. Use accurate show title, author, language, and contact details, and obtain permission for artwork and music you did not create. A profile is metadata, not a substitute for a strong episode or clear publishing workflow.",
        [{ term: "Metadata", definition: "Descriptive information attached to a show or episode, such as title, author, and summary." }, { term: "Cover artwork", definition: "The image used to identify a show in directories and player interfaces." }],
        "A square design may look detailed on a laptop but become unreadable as a small icon. Test the title at reduced size and simplify decorative text before delivery.",
        ["Draft a show description in plain language and read it as a prospective listener.", "Create artwork from owned or properly licensed assets.", "Check current host specifications for image size, format, and required fields.", "Review show title, author, language, and contact details for accuracy."],
        ["Using artwork or music without permission.", "Packing small artwork with text that cannot be read in a player.", "Promising awards, partnerships, or outcomes that do not exist."],
        ["Metadata should be accurate and useful.", "Check current destination specifications.", "Rights and permissions matter before publication."],
        "Prepare a show profile pack with title, description, author, language, cover mockup, and a checklist showing how you verified the host's current requirements."
      ), [
        question("profile-q1", "Why check the host's current artwork requirements?", ["Requirements can vary and change", "Artwork defines audio loudness", "All directories use one permanent format", "It replaces show metadata"], 0, "Hosts and directories can have different or updated specifications."),
        question("profile-q2", "Which show-description practice is responsible?", ["Describe the show accurately without unsupported claims", "Invent partnerships to build trust", "Use only keywords", "Copy another show's identity"], 0, "Accurate metadata sets a trustworthy expectation for listeners."),
      ]),
      courseModule("episode-preparation", "Episode titles, audio formats, and host workflow", "Prepare a publishable file and complete metadata.", lesson(
        "episode-release", "Prepare an episode for a hosting platform",
        ["Write an informative episode title and summary.", "Understand the difference between an editable project, master, and compressed delivery copy.", "Use the host's upload workflow and verify the published episode."],
        "An episode title should identify its subject and remain understandable outside the show context. A summary should tell listeners what they will hear without spoiling more than intended or making unsupported claims. Keep the editable session and a high-quality master; create a compressed delivery version only when required by the host. Audio formats and limits vary, so read the host's current documentation before export. After upload, check the title, summary, artwork, release date, playback, and episode order from the listener-facing page. A successful upload is not the same as a verified release.",
        [{ term: "Hosting platform", definition: "A service that stores podcast episodes and commonly creates or manages the show's RSS feed." }, { term: "Delivery copy", definition: "A rendered file prepared to meet a destination's requested format and constraints." }],
        "A producer may keep a high-quality WAV master and upload an MP3 only if that is what the chosen host requests; the exact choice should follow current host instructions.",
        ["Check the host's current accepted formats, size limits, and required metadata.", "Export a master and a destination-specific delivery copy as needed.", "Upload a test episode or use a clearly labeled simulation if no host account is available.", "Review the listener-facing playback, title, summary, artwork, and release state."],
        ["Assuming every host accepts the same file format or size.", "Publishing an episode with placeholder text or the wrong release date.", "Deleting the master after creating a compressed copy."],
        ["Keep masters and project files.", "Follow destination instructions instead of memory.", "Verify the public/listener view after upload."],
        "Prepare an episode release package with title, summary, audio file, artwork, release date, and evidence of either a safe simulation or a verified host preview."
      ), [
        question("episode-q1", "What is the best source for export requirements?", ["The chosen host's current documentation", "A guessed universal rule", "A microphone review", "A course title"], 0, "Destination-specific documentation is the correct source for current upload requirements."),
        question("episode-q2", "What should be checked after upload?", ["Listener-facing playback and episode metadata", "Only the upload progress bar", "Only the file name", "Nothing"], 0, "Post-upload verification catches metadata, playback, and publication-state errors."),
      ]),
      courseModule("directories-checklist", "Directories and first-release quality check", "Understand directory discovery and run a reliable release check.", lesson(
        "directory-discovery", "Understand hosting, RSS, and directories",
        ["Explain that directories generally use feed information to discover episodes.", "Follow the host's instructions for directory submission.", "Use a release checklist for content, rights, links, and playback."],
        "A hosting service stores audio and provides a feed or distribution workflow; listening directories use show information and episode data to list a podcast. Submission and verification steps differ between services. A directory may take time to review or refresh information, so check current status rather than interpreting a delay as a failed upload. Before release, confirm audio playback, metadata, rights for music and artwork, show links, and the intended publish time. If the platform offers a preview or private test, use it before making a public release.",
        [{ term: "Directory", definition: "A service or application where listeners can discover and follow podcasts." }, { term: "Release checklist", definition: "A repeatable list of editorial, technical, and metadata checks before publication." }],
        "An episode can be live at the host while a directory still displays older metadata. Verify both locations and allow for the service's stated update process.",
        ["Identify which host and directories the show will use.", "Read submission and feed-refresh guidance from each service.", "Check audio start/end, metadata, artwork, rights, and links before release.", "Verify the host page and directory listing after publication and record any pending review."],
        ["Assuming an upload means every directory has updated.", "Resubmitting repeatedly without checking the service's stated review process.", "Skipping rights and link checks because the episode plays."],
        ["Hosting and directory discovery are related but distinct.", "Review status can vary by destination.", "A documented checklist reduces avoidable release errors."],
        "Complete a first-release checklist for a real show or simulation. Mark what has been verified, where, and what remains pending."
      ), [
        question("directories-q1", "Why might a directory show old metadata after a host update?", ["Directory refresh and review timing can differ", "The microphone is incompatible", "Audio levels control artwork", "The host never stores information"], 0, "Directories may update on a schedule or after review; check their current guidance."),
        question("directories-q2", "Which check belongs on a first-release checklist?", ["Rights for artwork/music and listener-facing playback", "Only the host password", "Only the file extension", "None if the upload succeeded"], 0, "Rights and playback checks are part of a responsible release workflow."),
      ]),
    ],
    practicalProject: { title: "Prepare and publish a first episode", instructions: "Create a complete show profile and prepare one episode. Publish it through an available host or clearly simulate the workflow if you do not have a hosting account.", submissionFormat: "Show profile, artwork, episode metadata, audio delivery file, release checklist, and host preview or simulation notes.", criteria: ["Show and episode details are accurate.", "The chosen delivery format follows current host guidance.", "The listener-facing result or simulation is checked."] },
    finalAssessment: assessment("Select one answer per question. Explanations are shown after submission.", [
      question("final-q1", "What should a show description do?", ["Set an accurate expectation for intended listeners", "Claim unearned credentials", "Replace the episode audio", "Hide the show's subject"], 0, "A useful description clearly and accurately explains what the show offers."),
      question("final-q2", "Which file should be preserved for future revisions?", ["The high-quality master and editable source where available", "Only the compressed upload", "A screenshot of the upload", "The cover image only"], 0, "Preserving source and master files supports future edits and new deliveries."),
      question("final-q3", "What is a directory's role?", ["Help listeners discover and follow podcasts", "Record raw microphone audio", "Mix music", "Create student progress"], 0, "Directories provide discovery and listening access, separate from audio production."),
      question("final-q4", "A host upload is complete. What should the producer do next?", ["Verify playback and metadata in the listener-facing view", "Assume all directories are current", "Delete all source files", "Publish without checking"], 0, "Verification confirms the release appears and behaves as intended."),
    ]),
  },
  {
    title: "RSS Feeds and Hosting Setup",
    category: "Distribution Setups",
    level: "intermediate",
    duration: "3 weeks",
    shortDescription: "Understand podcast RSS structure, hosting, feed metadata, directory submission, and troubleshooting.",
    description: "Learn how a podcast feed connects a host to directories and applications. Examine show and episode metadata, configure a sample feed through a hosting interface or documented example, validate it with available tools, and troubleshoot common publication errors without exposing private feed credentials.",
    learningOutcomes: ["Explain the roles of host, feed, and directory.", "Identify key show and episode feed fields.", "Validate a sample RSS workflow and interpret common errors.", "Document safe feed migration and troubleshooting steps."],
    modules: [
      courseModule("rss-structure", "RSS feed structure and podcast metadata", "Understand how episode items and show information are represented.", lesson(
        "feed-anatomy", "Read a podcast RSS feed at a high level",
        ["Explain what RSS communicates to listening applications.", "Distinguish channel/show information from episode items.", "Recognize why stable identifiers and accurate enclosure data matter."],
        "RSS is a structured document that publishes updates; a podcast feed uses show-level fields and repeated episode items. Show information can include title, description, owner/contact details, language, and artwork, while each episode typically has its own title, summary, publication date, and audio enclosure reference. Feed formats and platform requirements evolve, so treat a host's current documentation as authoritative. A stable episode identifier helps applications distinguish an update from a new item. Public feed URLs can reveal unpublished show information, so handle access and migration details carefully.",
        [{ term: "RSS", definition: "A structured web feed format used to distribute updates such as podcast episodes." }, { term: "Enclosure", definition: "Feed information identifying the media file associated with an episode." }, { term: "GUID", definition: "A feed identifier used to distinguish an episode item." }],
        "If a host changes an episode audio file but preserves the episode identity, the feed should update that item rather than creating a duplicate episode; follow the host's documented behavior.",
        ["Inspect a public sample feed or a host-provided preview, not private credentials.", "Identify one show-level field and one episode-level field.", "Locate the media enclosure and episode identifier in the example.", "Record which fields the selected host manages automatically and which the publisher controls."],
        ["Editing a live feed manually without understanding the host workflow.", "Changing an episode identifier unintentionally and creating duplicate listings.", "Sharing private feed URLs or access tokens publicly."],
        ["A feed connects hosted audio and episode metadata to applications.", "Show-level and episode-level information have different scopes.", "Use current host guidance and protect private access details."],
        "Annotate a public or sanitized sample feed showing show metadata, an episode item, media reference, and identifier. Do not include private credentials."
      ), [
        question("rss-q1", "What does an episode enclosure identify?", ["The media resource associated with an episode", "The host's password", "The course category", "A student's quiz score"], 0, "The enclosure points to the episode media in the feed."),
        question("rss-q2", "Why keep an episode identifier stable during an update?", ["Applications can recognize the item rather than treating it as a new episode", "It changes the artwork automatically", "It validates the microphone", "It hides the feed"], 0, "Stable identity helps services distinguish an update from a separate episode."),
      ]),
      courseModule("hosting-setup", "Hosting configuration and directory submission", "Set up a host workflow and publish feed metadata carefully.", lesson(
        "host-setup", "Configure a show and distribute its feed",
        ["Compare host features relevant to storage, feed control, and analytics.", "Enter show and episode metadata accurately.", "Understand directory submission and ownership verification."],
        "Podcast hosts can differ in storage, editing tools, feed management, analytics, migration support, and cost. Choose based on needs and exportability rather than a claim that one service is universally best. Enter accurate show metadata and confirm each episode's media URL and publication date in the host preview. Directory submission often asks the publisher to provide the feed and verify ownership; the exact workflow varies by directory. Before migration, review how the host handles redirects, feed identity, episode identifiers, and media retention. Never post account credentials or private management links in a public project.",
        [{ term: "Feed redirect", definition: "A server instruction that points feed consumers from an old feed address to a new one." }, { term: "Ownership verification", definition: "A process used by a directory to confirm that a publisher controls a show or feed." }],
        "When moving hosts, a redirect and stable episode identity can help existing subscribers continue receiving the show, but exact requirements must be verified with both providers.",
        ["List the show's needs: episode volume, workflow, analytics, feed portability, and support.", "Configure a sample show using accurate metadata in a test or controlled environment.", "Preview the feed and verify a new episode item before directory submission.", "Document the host's current migration and ownership-verification instructions."],
        ["Choosing a host based only on a temporary promotion.", "Changing a feed address without planning continuity.", "Submitting a private account URL instead of the public feed URL."],
        ["Hosting choices affect portability and workflow.", "Preview metadata before distribution.", "Treat migration as a planned change with documented verification."],
        "Create a host comparison table and a distribution checklist for a sample show. Include how you would preserve continuity if the host changed."
      ), [
        question("hosting-q1", "What is a responsible host-selection criterion?", ["Fit to workflow, portability, needs, and current terms", "A claim that one host is always best", "Artwork color only", "An unverified endorsement"], 0, "Hosting selection depends on the producer's requirements and provider behavior."),
        question("hosting-q2", "Why plan a feed migration before changing hosts?", ["Subscribers and directories may depend on the existing feed identity", "It changes the microphone pattern", "It removes the need for a backup", "It guarantees new listeners"], 0, "A migration plan reduces disruption to existing feed consumers."),
      ]),
      courseModule("validate-troubleshoot", "Feed validation and troubleshooting", "Diagnose common feed problems using evidence and safe changes.", lesson(
        "feed-debugging", "Troubleshoot feed errors without guesswork",
        ["Check feed access, syntax, required metadata, and media enclosure behavior.", "Use a validator or host preview to narrow down an error.", "Change one field at a time and verify the resulting feed."],
        "A feed error can arise from inaccessible media, malformed structured data, missing required metadata, an invalid image reference, or a publishing state that has not refreshed. Start with the exact error text and the host preview; then confirm the feed and media are publicly reachable where intended. Use a feed validator or directory diagnostic when available, but interpret warnings in the context of the host and destination. Change one issue at a time and recheck. Keep a backup of the current feed configuration before a migration, and never paste tokens, credentials, or private control-panel links into public troubleshooting reports.",
        [{ term: "Feed validation", definition: "Checking a feed's structure and fields against expected rules or service requirements." }, { term: "HTTP status", definition: "A response code describing whether a web resource request succeeded or failed." }],
        "A new episode appears in the host dashboard but not a directory. Compare the public feed item, media accessibility, publication date, and directory refresh status before re-uploading.",
        ["Capture the exact error and identify which service produced it.", "Check the host preview and safely test public feed/media availability.", "Run an available validator and separate blocking errors from advisory warnings.", "Correct one field or access issue, then validate and document the result."],
        ["Changing many feed fields at once and losing the cause.", "Treating every validator warning as proof that distribution is broken.", "Publishing private feed access details while asking for help."],
        ["Use diagnostics to narrow the cause.", "Warnings and blocking errors are not identical.", "Protect private access information and document safe changes."],
        "Write a troubleshooting report for one simulated issue (missing episode, inaccessible enclosure, or stale metadata). Include evidence, correction, and verification without using secrets."
      ), [
        question("validate-q1", "What is the most useful first troubleshooting input?", ["The exact error and the service that reported it", "A guess about the microphone", "A new artwork file", "The admin password"], 0, "The exact error and source narrow which part of the feed workflow to inspect."),
        question("validate-q2", "Why change one feed setting at a time?", ["It preserves a clear link between the change and its result", "It guarantees directory approval", "It hides the feed", "It changes RSS into audio"], 0, "Controlled changes make troubleshooting evidence-based."),
      ]),
    ],
    practicalProject: { title: "Configure and validate a sample podcast feed", instructions: "Configure a sample show through a host or safe demonstration environment, inspect its feed metadata, validate it, and document directory distribution and migration considerations.", submissionFormat: "Sanitized feed excerpt or host preview, validation result, configuration checklist, and troubleshooting/migration notes. Exclude credentials and private access tokens.", criteria: ["Show and episode metadata are correctly identified.", "The feed/media path is validated using available diagnostics.", "The report protects credentials and distinguishes errors from warnings."] },
    finalAssessment: assessment("Choose the best answer. Feedback is provided after submission.", [
      question("final-q1", "What is the basic role of RSS in podcast distribution?", ["Publish structured show and episode information for feed consumers", "Record the host's voice", "Replace the audio file", "Track student course progress"], 0, "RSS communicates structured updates and episode information to applications."),
      question("final-q2", "What should be considered before changing hosts?", ["Feed continuity, redirects, identifiers, and current provider guidance", "Only the artwork color", "Deleting the old feed immediately", "Publishing credentials"], 0, "A migration affects feed consumers and needs a continuity plan."),
      question("final-q3", "A validator reports a warning. What should you do?", ["Interpret it against destination requirements and the actual feed behavior", "Assume every warning blocks distribution", "Ignore all diagnostics", "Change all metadata at once"], 0, "A warning may be advisory; verify its significance for the chosen workflow."),
      question("final-q4", "What should never be included in a public troubleshooting report?", ["Passwords, tokens, and private management URLs", "Sanitized error text", "Public episode title", "Non-sensitive validation result"], 0, "Credentials and private access details must remain private."),
    ]),
  },
  {
    title: "Growing and Measuring Your Show",
    category: "Distribution Setups",
    level: "advanced",
    duration: "4 weeks",
    shortDescription: "Interpret audience metrics, plan ethical promotion, and use evidence to improve a show's publishing strategy.",
    description: "Use analytics as imperfect evidence rather than a scorecard. Define a useful audience question, distinguish downloads from listeners and retention, design promotional experiments, plan a sustainable publishing cadence, and translate observed results into a measured next step.",
    learningOutcomes: ["Interpret common podcast analytics with their limitations.", "Choose metrics that relate to a clear audience or editorial question.", "Plan ethical promotional content and a sustainable schedule.", "Use a small experiment to improve a future episode or release."],
    modules: [
      courseModule("analytics-literacy", "Downloads, listeners, and retention", "Understand what analytics can and cannot tell you.", lesson(
        "read-analytics", "Read audience metrics without overstating them",
        ["Distinguish downloads, plays, unique listeners, and completion estimates.", "Check how a provider defines and filters metrics.", "Use retention patterns as questions for investigation, not proof of cause."],
        "Analytics labels differ by host and measurement method. A download may represent a file request rather than a person who listened fully; a unique-listener estimate depends on provider rules; completion or retention may be sampled or unavailable. Compare like with like over a consistent period and record the definition attached to each metric. A drop-off around a segment can suggest a question about pacing or relevance, but it does not by itself prove why listeners left. Combine quantitative patterns with listener feedback, episode context, and release changes before drawing conclusions.",
        [{ term: "Download", definition: "A measured request for an episode file under a provider's counting rules." }, { term: "Retention", definition: "An estimate of how much of an episode listeners continue through, as defined by a measurement service." }, { term: "Unique listener", definition: "A provider's estimate of distinct audience members within a stated window." }],
        "A download increase after a social post may reflect promotion, a directory feature, or season timing; compare other evidence before attributing the change to one post.",
        ["Choose a reporting window and write down each metric's provider definition.", "Compare episodes with similar release age and format.", "Mark retention changes alongside segment and promotion notes.", "Write one hypothesis and one additional data point needed before acting."],
        ["Calling every download a complete listen.", "Comparing episodes with different observation windows.", "Claiming causation from a single promotional event."],
        ["Metrics are defined by the provider.", "Patterns generate questions; they rarely explain cause alone.", "Context and consistent comparison matter."],
        "Analyze a small sample dataset or sanitized show report. State one reliable observation, one limitation, and one follow-up question without inferring an unsupported cause."
      ), [
        question("analytics-q1", "What can a download count safely establish?", ["A counted file request under that provider's rules", "That a person listened to every minute", "Why an audience left", "That a marketing tactic caused growth"], 0, "A download metric has a provider-specific definition and does not prove full listening."),
        question("analytics-q2", "What does a retention drop indicate most directly?", ["A point worth investigating in context", "The exact reason listeners left", "A guaranteed content failure", "The next episode's audience"], 0, "Retention can indicate where to investigate, but it does not establish cause."),
      ]),
      courseModule("audience-promotion", "Audience understanding and promotion", "Create relevant promotional work while respecting listener trust.", lesson(
        "promotion-plan", "Design promotion around a real listener need",
        ["Describe a specific listener and the value of an episode.", "Choose promotional formats suited to the message and available resources.", "Use accurate excerpts, permissions, and accessible text."],
        "Promotion works best when it helps a defined listener recognize why an episode matters. Choose a segment or insight that is representative, obtain permission for guest images or quotes where appropriate, and provide context so a short clip does not mislead. A caption, transcript excerpt, or image description can make promotional content more accessible. Select channels the intended audience actually uses rather than publishing everywhere by default. Track the release date and campaign activity so later analytics can be interpreted, but avoid promising that a specific post will produce a guaranteed number of listeners.",
        [{ term: "Call to action", definition: "A clear next step offered to an audience, such as listening, subscribing, or sharing feedback." }, { term: "Attribution", definition: "Acknowledging the source of a quote, image, sound, or idea." }],
        "A 20-second interview clip should include enough setup to preserve the guest's meaning and a caption that names the episode and offers a clear listening link.",
        ["Write a listener profile and one sentence describing the episode's value to them.", "Choose one excerpt and check that it is representative and cleared for use.", "Draft a caption, transcript text, image description, and one clear next step.", "Record where and when each promotional item is published for later comparison."],
        ["Using a sensational clip that changes the meaning of the full answer.", "Posting guest material without checking permissions.", "Adding several competing calls to action."],
        ["Promotion is an editorial extension of the show.", "Context and permission protect trust.", "A simple campaign log improves interpretation."],
        "Create a three-item promotion plan for one episode, including a representative excerpt, accessible caption, channel rationale, and tracking note."
      ), [
        question("promotion-q1", "What makes a promotional excerpt responsible?", ["It represents the episode and preserves the speaker's meaning", "It removes all context for shock value", "It uses any guest image without permission", "It promises a guaranteed download count"], 0, "Promotion should accurately represent the episode and respect source material."),
        question("promotion-q2", "Why keep a campaign log?", ["It helps compare promotion timing with later observations", "It proves causation automatically", "It replaces analytics definitions", "It sets microphone gain"], 0, "A log supplies context for interpreting later changes without proving a causal link."),
      ]),
      courseModule("schedule-experiment", "Publishing cadence and improvement experiments", "Turn evidence into sustainable, testable improvements.", lesson(
        "growth-experiment", "Plan a sustainable schedule and a useful test",
        ["Choose a cadence that fits production capacity and audience expectations.", "Define a testable change and an observable outcome.", "Review results with limitations before changing the show."],
        "A consistent publishing schedule is useful only if the team can sustain it without compromising reporting, editing, or rest. Estimate the full production cycle and build contingency time for guest availability and review. For improvement, change one meaningful variable at a time where possible: episode opening length, release-day promotion, or a clearer summary. Define the audience question, observation window, and comparison before the change. Small audiences and many outside influences limit conclusions, so treat results as directional evidence, repeat tests when appropriate, and include qualitative feedback.",
        [{ term: "Cadence", definition: "The planned frequency and rhythm of publishing episodes." }, { term: "Experiment", definition: "A structured test of a change, with a stated question and observation method." }],
        "If a show moves its release day and changes episode length in the same week, it becomes difficult to tell which change, if either, affected engagement.",
        ["Map the production hours and dependencies for a typical episode.", "Choose a cadence with realistic review and contingency time.", "Write one test question, one change, one observation window, and one success measure.", "After the test, record results, limitations, and the next step rather than claiming certainty."],
        ["Choosing a cadence solely to match a competitor.", "Changing multiple variables and attributing results to one.", "Treating a short-term increase as proof of long-term growth."],
        ["Sustainability is part of a publishing strategy.", "Define what you will observe before changing a variable.", "Use cautious conclusions and repeat when useful."],
        "Prepare a four-week growth plan with publishing tasks, one small experiment, a measurement window, likely confounders, and a decision rule."
      ), [
        question("growth-q1", "Why change one major variable at a time in a small test?", ["It makes the result easier to interpret", "It guarantees growth", "It removes outside influences", "It replaces a schedule"], 0, "Changing one variable improves interpretability, although it does not eliminate all confounders."),
        question("growth-q2", "What should a sustainable cadence account for?", ["Production, review, guest coordination, and contingency time", "Only the release date", "A competitor's schedule only", "Artwork color"], 0, "A sustainable plan includes the real work and dependencies behind each episode."),
      ]),
    ],
    practicalProject: { title: "Create an evidence-led show growth plan", instructions: "Analyze sample or real show data, note measurement limitations, identify an intended audience, and plan a sustainable promotion and publishing experiment.", submissionFormat: "A short analytics report, audience profile, promotional plan, four-week calendar, and experiment brief with measures and limitations.", criteria: ["Metric definitions and comparison windows are stated.", "Claims distinguish observation from causation.", "The plan is accessible, permission-aware, and sustainable."] },
    finalAssessment: assessment("Select one answer per question. Explanations follow submission.", [
      question("final-q1", "A download metric is best described as:", ["A provider-defined request measurement, not proof of full listening", "A guaranteed unique listener", "A causal explanation", "A rating of audio quality"], 0, "Download definitions vary and do not establish that the episode was fully heard."),
      question("final-q2", "Why include context with a promotional clip?", ["To avoid changing the meaning of the original material", "To guarantee a directory listing", "To alter RSS metadata", "To increase sample rate"], 0, "Context keeps an excerpt representative and fair to its source."),
      question("final-q3", "A show cannot meet its weekly deadline without rushed edits. What is a useful response?", ["Reassess cadence and production capacity", "Remove all fact checking", "Publish unfinished audio", "Add more social posts"], 0, "A sustainable schedule protects editorial and technical quality."),
      question("final-q4", "What is a responsible conclusion after one small promotional test?", ["Describe the observation and its limitations before deciding next steps", "Claim the post caused all growth", "Ignore the observation window", "Promise the same result next time"], 0, "Small tests offer limited evidence and should be interpreted cautiously."),
    ]),
  },
];

const finalModules = {
  "Microphone Basics for Podcasters": courseModule(
    "microphone-first-session",
    "Run a repeatable microphone setup check",
    "Apply microphone choice, connection, placement, and monitoring in a short recorded session.",
    lesson(
      "microphone-setup-check",
      "Prepare, record, and review a clean voice sample",
      ["Choose a microphone and connection that suit the room and equipment.", "Check placement, accessories, and monitoring before recording.", "Review a short test take for noise, intelligibility, and clipping."],
      "A reliable first recording comes from a repeatable check rather than a last-minute level adjustment. Confirm the microphone input in the recording application, connect headphones, mute unused inputs, and place the microphone so the speaker can maintain a consistent distance. Record a short sample at a conservative level, listen through headphones, and inspect the meter for unexpected peaks. If the take has noise or distortion, isolate one cause at a time: room sound, cable or input choice, placement, or gain. Keep the original test take so a revised setup can be compared fairly.",
      [{ term: "Test take", definition: "A short recording used to check the complete signal path before the main session." }, { term: "Signal path", definition: "The route audio takes from microphone through interface or device to the recording." }],
      "Before an interview, record the host saying a few lines at normal volume, then listen for room hum, plosives, and sudden peaks before inviting the guest to begin.",
      ["Connect the chosen microphone and select its input in the recording application.", "Set the microphone position and connect closed-back headphones.", "Record a 20-second sample at typical speaking volume.", "Listen back and note one strength and one change to test."],
      ["Changing microphone gain and distance at the same time.", "Judging a take only from a moving meter.", "Starting a long session before checking the recorded file."],
      ["A complete test includes playback, not just a meter check.", "Change one setup variable at a time.", "Keep the test recording as a comparison point."],
      "Create a one-page setup checklist for a solo recording and document a test take, the issue you heard, and the single adjustment you made."
    ),
    [
      question("microphone-check-q1", "What is the most useful final step in a microphone test?", ["Listen to the recorded sample", "Look only at the input name", "Increase gain until the meter is full", "Unplug headphones"], 0, "Playback verifies the captured sound, not only the selected device."),
      question("microphone-check-q2", "Why change one setup variable at a time when troubleshooting?", ["It makes the effect of each adjustment easier to identify", "It guarantees a noiseless room", "It removes the need to record a test", "It changes a dynamic microphone into a condenser"], 0, "Isolating a change helps identify which adjustment affected the result."),
    ]
  ),
  "Mic Placement and Room Control": courseModule(
    "placement-room-audit",
    "Audit and improve a real recording position",
    "Use listening tests and controlled adjustments to reduce room and placement problems.",
    lesson(
      "placement-room-audit-lesson",
      "Compare positions before treating the room",
      ["Identify reflections, background noise, and proximity effects by listening.", "Compare a small number of microphone positions consistently.", "Choose practical room changes that do not compromise safety or comfort."],
      "Room treatment is most effective when it addresses an observed problem at the recording position. Record the same short passage from a few practical positions while keeping microphone, input level, and speaking volume consistent. Listen for early reflections, low-frequency buildup, and noise from doors, fans, or equipment. A soft furnishing may reduce some reflected energy, but it will not block every sound or replace careful microphone placement. Avoid unsafe improvised overhead materials; prioritize stable furniture, clear walkways, ventilation, and a position away from obvious noise sources.",
      [{ term: "Early reflection", definition: "A nearby surface reflection that reaches the microphone shortly after the direct voice." }, { term: "Proximity effect", definition: "A low-frequency tonal increase that some directional microphones exhibit at close distances." }],
      "If a voice sounds hollow beside a bare wall, compare a position farther from that wall and angled away from a reflective surface before adding equipment.",
      ["Choose two or three safe positions in the room.", "Record the same 10-second sentence at each position without changing input gain.", "Listen at matched playback volume and note reflections, noise, and tonal changes.", "Select the clearest position and list one low-risk improvement."],
      ["Comparing takes recorded at different speaking volumes.", "Assuming a blanket can safely or completely isolate a room.", "Adding processing before locating the source of the reflection."],
      ["Position is part of the acoustic setup.", "Controlled comparisons make listening more useful.", "Room changes should be safe, measurable, and reversible."],
      "Submit a simple room-position sketch, three comparison notes, and a safe prioritized plan for improving one recording position."
    ),
    [
      question("placement-audit-q1", "For a fair comparison of two microphone positions, what should remain consistent?", ["The spoken passage and input gain", "The room and microphone must both change", "The second take must be louder", "The playback device must be removed"], 0, "Keeping the source and gain consistent helps isolate the position difference."),
      question("placement-audit-q2", "What should guide a room improvement?", ["A specific issue heard in a controlled recording", "The most expensive treatment available", "A visual guess alone", "A claim that one soft item blocks all sound"], 0, "A targeted change should address a problem observed at the recording position."),
    ]
  ),
  "Advanced Vocal Recording Techniques": courseModule(
    "advanced-session-quality",
    "Deliver a consistent multi-speaker recording session",
    "Coordinate preflight checks, backup capture, performance continuity, and quality review.",
    lesson(
      "advanced-session-quality-lesson",
      "Build a resilient session and quality-control record",
      ["Create a preflight checklist for a multi-track voice session.", "Use a practical backup and file-naming procedure.", "Review the recording for technical and continuity problems before teardown."],
      "A professional session is resilient when the recording can be recovered and reviewed later. Confirm each microphone is routed to its own intended track, record a brief isolated sample, and check that all tracks contain the expected voice. Where the equipment supports it, use a separate backup recorder or parallel capture and verify that it is actually recording. Agree on file names, take markers, and notes before the session. At the end, replay the beginning, a middle section, and the final section, then confirm saved files open before disconnecting equipment.",
      [{ term: "Preflight", definition: "A set of checks completed before recording begins." }, { term: "Backup capture", definition: "A separate recording path or copy intended to reduce the risk of losing a session." }],
      "For a remote guest recorded locally, ask the guest to confirm a short test file is saved and playable before the interview starts.",
      ["Label tracks and confirm microphone-to-track routing with a short test.", "Check headphone monitoring and ask each speaker to read at normal and emphatic volume.", "Start the primary capture and any planned backup, then verify both are recording.", "After recording, spot-check saved audio and create a concise session note."],
      ["Assuming a backup is active without checking its meters or file.", "Naming every take ambiguously as final.", "Packing equipment before verifying that session files open."],
      ["Routing, capture, and file verification are separate checks.", "A backup is useful only when its recording can be confirmed.", "Session notes make later editing more reliable."],
      "Create a multi-speaker preflight and wrap-up checklist with track assignments, backup verification, naming conventions, and three quality-control listening points."
    ),
    [
      question("advanced-session-q1", "How should an operator confirm a backup recorder is useful?", ["Verify it is capturing and that a saved sample can be played", "Assume it works because it is powered on", "Disconnect it before the session", "Use the same unclear filename for every recording"], 0, "A backup needs a verified capture and a playable file."),
      question("advanced-session-q2", "When should the saved recording be spot-checked?", ["Before disconnecting the equipment", "Only after deleting the session", "Never if meters moved", "Only when a guest asks"], 0, "Checking files while equipment is available makes recovery easier."),
    ]
  ),
  "Audio Leveling Fundamentals": courseModule(
    "leveling-export-check",
    "Measure, balance, and verify a spoken-word export",
    "Apply a repeatable meter-and-listening workflow from raw voice to delivered file.",
    lesson(
      "leveling-export-check-lesson",
      "Use meters and listening together",
      ["Distinguish peak readings from average or loudness measurements.", "Balance dialogue and supporting audio without masking speech.", "Check the exported file for clipping, silence, and playback problems."],
      "A meter answers a limited question, so pair it with listening. Peak meters help reveal brief high levels, while loudness measurements summarize perceived level over a defined period; neither alone tells whether every word is intelligible. Begin with clean source tracks, balance the voice before adding music, and listen on headphones and speakers at a comfortable level. Export to the requested format, reopen the exported file, and check the start, an ordinary section, and the ending. Preserve the original session so any correction can be made without relying on a flattened export.",
      [{ term: "Peak level", definition: "A measurement of the highest signal level reached over a meter's measurement window." }, { term: "Loudness", definition: "A perceptual measure of audio level calculated according to a specified method." }],
      "If a music bed makes consonants difficult to hear, lower or automate the music before applying more processing to the voice.",
      ["Play the raw voice and note its loudest peaks and quietest phrases.", "Balance voice and music while checking intelligibility at normal listening level.", "Measure the mix using the delivery specification provided for the project.", "Export, reopen, and listen through the beginning, middle, and end."],
      ["Treating one meter reading as a complete quality judgment.", "Raising the master fader to fix an unbalanced source.", "Assuming an export is correct without reopening it."],
      ["Peak and loudness measurements answer different questions.", "Intelligibility is checked by listening.", "Verify the delivered file independently of the session."],
      "Prepare a short mix report with meter observations, voice/music balance decisions, the delivery specification used, and export playback checks."
    ),
    [
      question("leveling-export-q1", "What does a peak meter help identify?", ["The highest signal level reached", "Whether every word is intelligible", "Why a listener stopped", "The correct music arrangement"], 0, "Peak meters report signal maxima, not complete perceptual quality."),
      question("leveling-export-q2", "Why reopen an exported file?", ["To verify the delivered file itself plays and sounds as expected", "To change the original recording automatically", "To prove the loudness standard is universal", "To delete the source session"], 0, "The export can differ from the session or have playback issues, so it needs a separate check."),
    ]
  ),
  "Compression and EQ for Voice": courseModule(
    "voice-processing-review",
    "Make and document restrained processing decisions",
    "Use level-matched comparisons to decide whether EQ or compression improves a voice.",
    lesson(
      "voice-processing-review-lesson",
      "Compare processed and unprocessed dialogue fairly",
      ["Identify a tonal or dynamic problem before choosing a processor.", "Match comparison loudness to avoid preferring the louder version.", "Document settings and preserve an unprocessed reference."],
      "Processing decisions should solve an audible problem rather than follow a preset by habit. First identify what is inconsistent: a low-frequency buildup, a narrow resonant tone, or phrases that vary too much in level. Make a modest adjustment, then level-match the processed and bypassed versions so loudness does not bias the comparison. Listen to full phrases, including breaths and emphatic words, and check that the treatment does not add harshness, pumping, or distracting noise. Keep a note of the source, adjustment, and reason so another editor can understand the choice.",
      [{ term: "Bypass comparison", definition: "A comparison between a processor's output and the unprocessed signal." }, { term: "Level matching", definition: "Adjusting comparison playback levels so loudness difference does not dominate judgment." }],
      "A compressor may make a quiet phrase easier to hear but also raise room noise; compare the pauses as well as the words.",
      ["Write one listening observation before inserting a processor.", "Apply a small EQ or compression change and note the relevant controls.", "Match output levels and compare the same phrase with processing on and bypassed.", "Check pauses, breaths, and loud phrases, then keep or undo the change."],
      ["Choosing settings by appearance rather than listening.", "Preferring the processed version only because it is louder.", "Removing every breath or transient without considering performance."],
      ["A processor should address a stated problem.", "Level matching supports fair comparison.", "Keep a clean reference and record the reason for the change."],
      "Submit a before/after voice-processing note with the problem identified, level-matched listening observations, settings, and a decision to retain or reject the treatment."
    ),
    [
      question("processing-review-q1", "Why level-match a bypass comparison?", ["To prevent loudness alone from biasing the decision", "To make the processor work faster", "To change the microphone pattern", "To guarantee a perfect mix"], 0, "A louder version can seem better even when its tonal quality is not."),
      question("processing-review-q2", "What should be checked after compression?", ["Pauses and room noise as well as spoken phrases", "Only the plugin window", "The cover artwork", "The RSS feed"], 0, "Compression can raise low-level noise, so listen beyond the words."),
    ]
  ),
  "Mixing and Mastering a Podcast Episode": courseModule(
    "episode-master-review",
    "Run a final mix and delivery quality review",
    "Review editorial continuity, technical measurements, metadata, and the final rendered episode.",
    lesson(
      "episode-master-review-lesson",
      "Use a documented delivery checklist",
      ["Check dialogue edits and transitions in context.", "Compare the render against the supplied technical delivery specification.", "Confirm the delivered file and session assets are organized and recoverable."],
      "Mastering is the final verification stage, not a substitute for a clean edit or balanced mix. Review the episode from beginning to end for abrupt edits, missing material, unintended silence, and transitions that distract from the story. Measure the final render against the actual delivery specification supplied for the destination; avoid assuming one loudness or peak target applies everywhere. Confirm sample rate, bit depth, channel layout, file name, and metadata as requested. Reopen the rendered file, listen through it, and keep the editable session and source assets organized separately from the delivery copy.",
      [{ term: "Render", definition: "A file produced by exporting the edited and mixed session." }, { term: "Delivery specification", definition: "The technical and naming requirements supplied for a particular destination or client." }],
      "A stereo episode may meet its measured target but still contain a clipped edit or a missing closing credit, so technical checks and full listening are both needed.",
      ["Read the actual delivery requirements and turn them into a checklist.", "Listen to the full render while checking edits, continuity, and credits.", "Measure the rendered file and verify format against the stated requirements.", "Reopen the file and confirm the session, source media, and delivery copy are organized."],
      ["Applying a remembered target without checking the current specification.", "Checking only a short excerpt rather than the whole render.", "Overwriting the editable session with a flattened delivery file."],
      ["The destination specification determines technical targets.", "Full-episode listening catches editorial problems.", "Keep source, session, and delivery files distinct."],
      "Create a final delivery checklist and annotate a sample episode review with editorial, measurement, format, and file-organization results."
    ),
    [
      question("master-review-q1", "Where should a delivery target come from?", ["The current destination or client specification", "A universal setting assumed for every platform", "The loudest available preset", "The artwork dimensions"], 0, "Delivery requirements depend on the destination and should be checked directly."),
      question("master-review-q2", "Why listen to the entire rendered episode?", ["To catch continuity and content problems outside a short sample", "To replace all meter checks", "To change the source recording", "To guarantee audience growth"], 0, "Full playback helps reveal edits, omissions, or transitions missed in spot checks."),
    ]
  ),
  "Podcast Storytelling Basics": courseModule(
    "story-revision",
    "Revise a short story for clarity and meaning",
    "Test story structure with a listener, preserve context, and make evidence-based revisions.",
    lesson(
      "story-revision-lesson",
      "Use a listener test to improve a narrative outline",
      ["State the audience promise and central question in plain language.", "Check that each section advances the story or adds necessary context.", "Revise for clarity without overstating evidence or removing essential nuance."],
      "A story outline is a working guide, not a requirement to force events into a predetermined arc. Ask a listener who has not seen the research to summarize the central question after hearing the opening. Mark where the outline introduces people, establishes stakes, supplies context, and changes the listener's understanding. If a section repeats information without adding meaning, shorten it; if a turn depends on a fact the audience has not heard, add context. Keep uncertainty and contradictory evidence visible rather than smoothing them away for dramatic effect.",
      [{ term: "Audience promise", definition: "The question, experience, or useful understanding a story signals it will provide." }, { term: "Story turn", definition: "A moment when new information changes the audience's understanding or expectation." }],
      "If a listener cannot explain why the opening question matters, add a concrete stake before introducing background detail.",
      ["Write a one-sentence audience promise and central question.", "Ask a listener to hear the opening and describe what they expect to learn.", "Mark each outline section as context, evidence, development, or resolution.", "Revise one confusing transition and note any uncertainty that must remain."],
      ["Adding suspense by withholding context needed for accuracy.", "Treating a dramatic moment as proof of a broader claim.", "Keeping every researched detail regardless of its story purpose."],
      ["A clear promise helps orient the audience.", "Structure should clarify evidence and stakes.", "Nuance and uncertainty are part of truthful storytelling."],
      "Submit a revised one-page outline, listener-test feedback, and a brief note describing how the revision improves clarity without changing the evidence."
    ),
    [
      question("story-revision-q1", "What is a useful outcome of testing an opening with a new listener?", ["Learning whether the central question and audience promise are clear", "Proving the story will become popular", "Verifying every historical source automatically", "Choosing a microphone polar pattern"], 0, "A listener test can reveal clarity and orientation, not predict success."),
      question("story-revision-q2", "How should an outline handle evidence that complicates the main narrative?", ["Keep necessary context and uncertainty visible", "Remove it to make the story simpler", "Replace it with a dramatic guess", "Move it outside the episode without explanation"], 0, "Story structure must not erase material context or uncertainty."),
    ]
  ),
  "Scripting and Interview Craft": courseModule(
    "interview-edit-review",
    "Shape an interview with context and editorial care",
    "Organize answers into a coherent sequence while protecting meaning, accuracy, and participant dignity.",
    lesson(
      "interview-edit-review-lesson",
      "Edit an interview without changing what was meant",
      ["Group excerpts by idea and narrative purpose.", "Preserve the question and context needed to interpret an answer.", "Flag factual claims and sensitive edits for review."],
      "An interview edit can improve flow while still representing the conversation fairly. Work from a transcript with time references and keep an untouched copy of the recording. Group answers by topic, then listen to each selected excerpt with the preceding question and surrounding context. Avoid joining separate answers in a way that implies a connection or certainty the speaker did not express. Fact-check claims that can be verified, note changes to sequence, and follow the production's consent and review process for sensitive material. Use room tone or a natural pause to make edits audible and comfortable rather than hiding a meaning-changing cut.",
      [{ term: "Select", definition: "A chosen interview passage considered for inclusion in an edit." }, { term: "Context edit", definition: "An edit that changes surrounding information and can affect how an answer is understood." }],
      "A concise answer can be moved earlier for clarity, but the edit should not remove a qualification that changes its meaning.",
      ["Duplicate the transcript and mark selected passages with time references.", "Group selections by topic and draft a sequence that serves the episode question.", "Listen to each excerpt with its original question and surrounding context.", "Flag factual checks, sensitive passages, and any sequence changes for review."],
      ["Combining separate answers as if they were one continuous statement.", "Removing a qualification because it slows the pacing.", "Treating a transcript alone as sufficient to judge tone or meaning."],
      ["The original audio remains the source of truth.", "Context and sequence influence meaning.", "Editorial notes support a careful review."],
      "Submit an interview edit map with time references, proposed sequence, context checks, fact-check flags, and a note on how the edit preserves the speaker's meaning."
    ),
    [
      question("interview-edit-q1", "What should an editor do before using a shortened interview answer?", ["Listen with the original question and surrounding context", "Rely only on the shortened transcript", "Join it to a different answer without notes", "Remove every qualification"], 0, "Surrounding audio helps determine whether the cut preserves meaning."),
      question("interview-edit-q2", "Why keep an untouched copy of the interview recording?", ["To retain a reliable source for checking and revising the edit", "To replace consent", "To avoid keeping edit notes", "To make all edits invisible"], 0, "A clean original supports verification and responsible revision."),
    ]
  ),
  "Producing a Narrative Series": courseModule(
    "series-continuity-review",
    "Review a season for continuity and responsible sourcing",
    "Track claims, sources, episode handoffs, and unresolved questions across a multi-episode narrative.",
    lesson(
      "series-continuity-review-lesson",
      "Build a season continuity and evidence ledger",
      ["Track recurring names, dates, claims, and source references across episodes.", "Identify information needed before an episode handoff makes sense.", "Record unresolved questions and corrections transparently."],
      "Long-form series create a continuity challenge: a claim introduced in one episode may be qualified later, and a new listener may encounter episodes out of order. Maintain a ledger with the claim, source, episode and time reference, confidence or limitation, and any later update. Check that each episode supplies enough context to follow its own argument without repeating the entire season. Where a fact changes or a correction is needed, document how it will be communicated. The ledger is an editorial aid, not a substitute for reviewing original sources or giving subjects fair context.",
      [{ term: "Evidence ledger", definition: "A structured record linking claims to sources, episode locations, and limitations." }, { term: "Continuity", definition: "Consistency of facts, terminology, timeline, and narrative information across episodes." }],
      "A season timeline can show that two episodes describe the same event from different sources and need an explicit explanation of the discrepancy.",
      ["List major claims, dates, people, and terms used in each episode.", "Link each factual claim to a source and episode time reference.", "Mark conflicts, uncertainties, and later developments for editorial review.", "Check the opening and ending of each episode for sufficient context and a clear handoff."],
      ["Treating an earlier episode's statement as verified solely because it was published.", "Hiding a correction in a later episode without identifying it.", "Assuming new listeners have heard every previous installment."],
      ["Continuity requires active tracking across episodes.", "Sources and limitations should remain traceable.", "Corrections deserve clear, timely handling."],
      "Create a season evidence ledger for three sample episodes, including claim-source links, timeline notes, one unresolved issue, and a proposed transparent correction workflow."
    ),
    [
      question("series-ledger-q1", "What does an evidence ledger help an editor do?", ["Trace claims to sources and episode locations", "Guarantee that every source is correct", "Replace all episode scripts", "Predict audience retention"], 0, "A ledger improves traceability but does not itself verify sources."),
      question("series-ledger-q2", "How should a material correction be handled?", ["Document it and communicate it clearly through an appropriate channel", "Silently replace audio without a record", "Wait until listeners notice", "Remove the source reference"], 0, "Transparent correction practices protect trust and create a record."),
    ]
  ),
  "Publishing Your First Podcast": courseModule(
    "first-release-check",
    "Complete a first-release readiness check",
    "Verify the show page, episode assets, accessibility, and published playback before promotion.",
    lesson(
      "first-release-check-lesson",
      "Confirm the episode is ready for listeners",
      ["Review title, description, show details, and artwork for accuracy.", "Check transcript or accessibility materials and confirm asset permissions.", "Verify the published episode plays and its links work."],
      "A first release is ready when both the editorial information and listener experience have been checked. Confirm that the episode title and summary describe the content accurately, artwork meets the host's current requirements, and any music, photos, or quotations have appropriate permissions. Prepare a transcript or other accessibility support where available and proofread names and links. After publishing, open the public episode page on a separate device or browser, test playback, and verify that the displayed description and episode details are correct before announcing the release.",
      [{ term: "Show notes", definition: "Episode-level description and links that provide context and resources to listeners." }, { term: "Release check", definition: "A post-publication review confirming the public episode and its supporting information work." }],
      "A link that worked in the editing document may be broken or private after publication, so test it from the public episode page.",
      ["Review title, description, credits, artwork, and permissions.", "Proofread transcript text, names, timestamps, and resource links.", "Publish the episode using the host's current workflow.", "Open the public page, play the episode, and test its links before promotion."],
      ["Announcing before confirming the public page is accessible.", "Using artwork or music without checking rights.", "Assuming a successful upload means the public player works."],
      ["Accurate metadata helps listeners understand an episode.", "Accessibility and permissions belong in the release workflow.", "A public playback check catches problems after upload."],
      "Submit a first-release checklist with reviewed metadata, accessibility and permission checks, and evidence that the public episode and its links were tested."
    ),
    [
      question("first-release-q1", "What should be checked after an episode is published?", ["Public playback and supporting links", "Only the upload progress bar", "The private editing session alone", "The number of followers"], 0, "A public check verifies what listeners actually receive."),
      question("first-release-q2", "Why review episode metadata for accuracy?", ["It helps listeners understand what the episode contains", "It guarantees a chart position", "It replaces audio quality checks", "It changes the recording level"], 0, "Accurate titles and descriptions set clear expectations for listeners."),
    ]
  ),
  "RSS Feeds and Hosting Setup": courseModule(
    "feed-change-management",
    "Manage feed changes with validation and rollback",
    "Plan safe metadata or host changes while preserving feed accessibility and subscriber continuity.",
    lesson(
      "feed-change-management-lesson",
      "Validate a feed change before announcing it",
      ["Record the current feed and host settings before a change.", "Check required metadata and episode enclosure links after editing.", "Plan a rollback and monitor directory refresh behavior."],
      "A hosting or feed change can affect how directories discover episodes, so it should be controlled and documented. Before making a change, record the current public feed URL, host settings, and a sample of recent episode enclosure links. Update one setting at a time and validate the resulting feed for required fields, stable item identifiers, and reachable media. Directories may refresh on their own schedules, so allow for propagation and monitor the old and new endpoints according to the host's migration guidance. Keep a rollback path until the new feed is confirmed in the intended destinations.",
      [{ term: "Enclosure", definition: "The feed item link and metadata that identify an episode media file." }, { term: "Feed redirect", definition: "A server response that points feed consumers from an old feed address to a new one." }],
      "After a host change, a valid feed document is not enough if its episode enclosure URLs still point to private or unavailable files.",
      ["Record the existing feed address, host configuration, and recent enclosure links.", "Make the planned change and inspect the public feed for required metadata.", "Open sample episode enclosure links and confirm expected access.", "Monitor directory status and retain the documented rollback until validated."],
      ["Changing feed and episode identifiers without a migration plan.", "Assuming directories update immediately.", "Removing the old feed before confirming the new destination."],
      ["Record the current state before changing a feed.", "Validate media links as well as feed syntax.", "Allow for directory refresh delays and preserve a rollback option."],
      "Write a feed-change runbook containing the current state, validation steps, monitoring window, rollback condition, and communication plan."
    ),
    [
      question("feed-change-q1", "What is a useful step before changing podcast hosting?", ["Record current feed settings and recent media links", "Delete the old feed immediately", "Change all identifiers without documentation", "Assume every directory refreshes instantly"], 0, "A known current state supports validation and recovery."),
      question("feed-change-q2", "What should be validated beyond feed syntax?", ["That episode enclosure links are reachable as expected", "Only the artwork color", "A guaranteed directory ranking", "The editor's microphone input"], 0, "A syntactically valid feed can still point to inaccessible media."),
    ]
  ),
  "Growing and Measuring Your Show": courseModule(
    "growth-review-and-next-test",
    "Turn an audience review into a measured next step",
    "Combine metric definitions, listener feedback, and production context into a cautious improvement decision.",
    lesson(
      "growth-review-lesson",
      "Separate observation from explanation",
      ["State what changed using consistent comparison windows.", "Combine analytics with qualitative feedback and production notes.", "Choose one next action and define how its result will be reviewed."],
      "An audience review is strongest when it distinguishes observations from explanations. Compare episodes at similar ages, using the same provider definitions and reporting window. Note changes to topic, episode length, release timing, promotion, and availability that could affect the result. Add listener messages or interview feedback as a separate kind of evidence rather than treating a few comments as representative of everyone. Then choose a low-risk next action, state what evidence would support continuing it, and set a review date. The result remains provisional when the audience is small or several factors changed together.",
      [{ term: "Comparison window", definition: "A consistent period used to compare measurements across episodes or tests." }, { term: "Confounder", definition: "A factor that changes alongside a test and may also influence the observed result." }],
      "If a new episode has both a shorter runtime and a large guest promotion, an increase in downloads cannot be attributed to runtime alone.",
      ["Choose a set of comparable episodes and record their observation windows.", "List metric definitions and contextual changes for each release.", "Summarize listener feedback separately from measured counts.", "Recommend one next test with a review date and a cautious interpretation rule."],
      ["Comparing a new episode's first day with another episode's full month.", "Treating a few comments as representative of all listeners.", "Claiming causation when several release factors changed together."],
      ["Consistent windows make comparisons more meaningful.", "Contextual information limits overclaiming.", "A useful next step can be small and reviewable."],
      "Submit an audience review with a comparable data table, contextual notes, feedback summary, one proposed action, and a date and rule for evaluating it."
    ),
    [
      question("growth-review-q1", "What makes two episode measurements more comparable?", ["Consistent definitions and observation windows", "Different providers and time spans", "One episode with promotion and one without notes", "Only comparing episode titles"], 0, "Consistent measurement conditions reduce avoidable comparison errors."),
      question("growth-review-q2", "What is a responsible conclusion when multiple factors changed?", ["Describe the observation and acknowledge that attribution is uncertain", "Credit one factor with certainty", "Ignore the comparison window", "Guarantee the next result"], 0, "Multiple simultaneous changes limit causal conclusions."),
    ]
  ),
};

for (const course of catalogue) {
  const module = finalModules[course.title];
  if (!module) throw new Error(`No applied-practice module is defined for "${course.title}"`);
  course.modules.push(module);
}

module.exports = catalogue;
