const regionMeta = {
  neck: {
    label: "Neck",
    muscles: ["Upper trapezius", "Levator scapulae", "Sternocleidomastoid"],
    stretches: ["Upper trap side-bend stretch", "Levator scapulae stretch", "Chin tuck drill"]
  },
  shoulderLeft: {
    label: "Left shoulder",
    muscles: ["Deltoid", "Rotator cuff", "Upper trapezius"],
    stretches: ["Cross-body posterior shoulder stretch", "Doorway pec stretch", "Sleeper stretch (gentle)"]
  },
  shoulderRight: {
    label: "Right shoulder",
    muscles: ["Deltoid", "Rotator cuff", "Upper trapezius"],
    stretches: ["Cross-body posterior shoulder stretch", "Doorway pec stretch", "Sleeper stretch (gentle)"]
  },
  chest: {
    label: "Chest",
    muscles: ["Pectoralis major", "Pectoralis minor", "Serratus anterior"],
    stretches: ["Doorway pec stretch", "Foam roller chest opener", "Deep breathing rib expansion"]
  },
  upperBack: {
    label: "Upper back",
    muscles: ["Rhomboids", "Middle trapezius", "Latissimus dorsi"],
    stretches: ["Child's pose with side reach", "Thread-the-needle", "Wall lat stretch"]
  },
  lowerBack: {
    label: "Lower back",
    muscles: ["Erector spinae", "Quadratus lumborum", "Multifidus"],
    stretches: ["Knees-to-chest", "Supine lumbar rotation", "QL standing side stretch"]
  },
  abdomen: {
    label: "Abdomen",
    muscles: ["Rectus abdominis", "Obliques", "Transversus abdominis"],
    stretches: ["Cobra stretch (gentle)", "Standing side bend", "Diaphragmatic breathing"]
  },
  hipLeft: {
    label: "Left hip",
    muscles: ["Hip flexors", "Glute medius", "Piriformis"],
    stretches: ["Half-kneeling hip flexor stretch", "Figure-4 glute stretch", "90/90 hip rotation"]
  },
  hipRight: {
    label: "Right hip",
    muscles: ["Hip flexors", "Glute medius", "Piriformis"],
    stretches: ["Half-kneeling hip flexor stretch", "Figure-4 glute stretch", "90/90 hip rotation"]
  },
  upperArmLeft: {
    label: "Left upper arm",
    muscles: ["Biceps", "Triceps", "Deltoid"],
    stretches: ["Overhead triceps stretch", "Biceps wall stretch", "Shoulder extension hold"]
  },
  upperArmRight: {
    label: "Right upper arm",
    muscles: ["Biceps", "Triceps", "Deltoid"],
    stretches: ["Overhead triceps stretch", "Biceps wall stretch", "Shoulder extension hold"]
  },
  forearmLeft: {
    label: "Left forearm",
    muscles: ["Wrist flexors", "Wrist extensors", "Brachioradialis"],
    stretches: ["Wrist flexor stretch", "Wrist extensor stretch", "Forearm pronation/supination mobility"]
  },
  forearmRight: {
    label: "Right forearm",
    muscles: ["Wrist flexors", "Wrist extensors", "Brachioradialis"],
    stretches: ["Wrist flexor stretch", "Wrist extensor stretch", "Forearm pronation/supination mobility"]
  },
  wristLeft: {
    label: "Left wrist",
    muscles: ["Forearm flexor group", "Forearm extensor group", "Thenar muscles"],
    stretches: ["Gentle wrist circles", "Prayer stretch", "Reverse prayer stretch"]
  },
  wristRight: {
    label: "Right wrist",
    muscles: ["Forearm flexor group", "Forearm extensor group", "Thenar muscles"],
    stretches: ["Gentle wrist circles", "Prayer stretch", "Reverse prayer stretch"]
  },
  thighLeft: {
    label: "Left thigh",
    muscles: ["Quadriceps", "Hamstrings", "Adductors"],
    stretches: ["Standing quad stretch", "Hamstring strap stretch", "Cossack adductor stretch"]
  },
  thighRight: {
    label: "Right thigh",
    muscles: ["Quadriceps", "Hamstrings", "Adductors"],
    stretches: ["Standing quad stretch", "Hamstring strap stretch", "Cossack adductor stretch"]
  },
  kneeLeft: {
    label: "Left knee",
    muscles: ["Quadriceps tendon area", "Hamstrings", "Calf complex"],
    stretches: ["Gentle hamstring stretch", "Calf wall stretch", "Quad stretch (pain free range)"]
  },
  kneeRight: {
    label: "Right knee",
    muscles: ["Quadriceps tendon area", "Hamstrings", "Calf complex"],
    stretches: ["Gentle hamstring stretch", "Calf wall stretch", "Quad stretch (pain free range)"]
  },
  calfLeft: {
    label: "Left calf",
    muscles: ["Gastrocnemius", "Soleus", "Tibialis posterior"],
    stretches: ["Straight-knee calf wall stretch", "Bent-knee soleus stretch", "Ankle dorsiflexion pulses"]
  },
  calfRight: {
    label: "Right calf",
    muscles: ["Gastrocnemius", "Soleus", "Tibialis posterior"],
    stretches: ["Straight-knee calf wall stretch", "Bent-knee soleus stretch", "Ankle dorsiflexion pulses"]
  }
};

const selected = new Set();
const bodyMap = document.getElementById("bodyMap");
const selectedRegionsEl = document.getElementById("selectedRegions");
const intakeForm = document.getElementById("intakeForm");
const resultsEl = document.getElementById("results");

bodyMap.addEventListener("click", (event) => {
  const regionEl = event.target.closest(".region");
  if (!regionEl) return;

  const key = regionEl.dataset.region;
  if (selected.has(key)) {
    selected.delete(key);
    regionEl.classList.remove("active");
  } else {
    selected.add(key);
    regionEl.classList.add("active");
  }

  renderSelected();
});

intakeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selected.size) {
    resultsEl.className = "results";
    resultsEl.innerHTML = "<p>Select at least one region first.</p>";
    return;
  }

  const form = new FormData(intakeForm);
  const profile = {
    age: Number(form.get("age")) || null,
    painType: form.get("painType"),
    onset: form.get("onset"),
    trainingLoad: form.get("trainingLoad"),
    warnings: form.getAll("warning")
  };

  renderResults(profile);
});

function renderSelected() {
  if (!selected.size) {
    selectedRegionsEl.innerHTML = "";
    return;
  }

  selectedRegionsEl.innerHTML = Array.from(selected)
    .map((key) => `<span class="chip">${regionMeta[key].label}</span>`)
    .join("");
}

function renderResults(profile) {
  const hasWarning = profile.warnings.length > 0;
  const highRiskPain = profile.painType === "sharp" && profile.onset === "sudden";
  const shouldAvoidStretch = hasWarning || highRiskPain;
  const intensityHint = profile.trainingLoad === "high"
    ? "Recent high load suggests soreness may be overuse-related; keep intensity low."
    : "Use slow, controlled breathing and stay in pain-free range.";

  const blocks = Array.from(selected).map((key) => {
    const info = regionMeta[key];
    const status = shouldAvoidStretch ? "warn" : "ok";
    const statusText = shouldAvoidStretch ? "Hold stretching for now" : "Gentle stretching is reasonable";
    const stretchList = shouldAvoidStretch
      ? ["Prioritize rest and light pain-free movement.", "Use ice/heat based on comfort.", "Get clinical assessment before stretching aggressively."]
      : info.stretches;

    return `
      <article class="result-group">
        <span class="status ${status}">${statusText}</span>
        <h3>${info.label}</h3>
        <p><strong>Likely muscles involved:</strong> ${info.muscles.join(", ")}</p>
        <p><strong>Suggested approach:</strong> ${intensityHint}</p>
        <p><strong>Try:</strong></p>
        <ul>${stretchList.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    `;
  });

  const safetyBanner = shouldAvoidStretch
    ? `<p class="status warn">Warning signs present or sharp sudden pain. Avoid self-stretching until evaluated by a professional.</p>`
    : "";

  resultsEl.className = "results";
  resultsEl.innerHTML = safetyBanner + blocks.join("");
}
