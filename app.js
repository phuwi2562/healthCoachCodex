const roleData = {
  mi: {
    title: "MI: คุยให้คนไข้เห็นเหตุผลของตนเอง",
    description:
      "เหมาะกับพยาบาลและสหวิชาชีพที่ต้องช่วยผู้ป่วยสำรวจความลังเล เลือกเป้าหมาย และสร้างแผนเปลี่ยนพฤติกรรมโดยเคารพการตัดสินใจของผู้ป่วย",
    heading: "เริ่มบทสนทนาแบบ MI",
    principles: [
      ["O", "ถามปลายเปิด ไม่ตัดสิน"],
      ["A", "ชื่นชมจุดแข็งที่เห็นจริง"],
      ["R", "สะท้อนทั้งความกังวลและความหวัง"],
      ["S", "สรุปให้เห็นเหตุผลของผู้ป่วยเอง"],
    ],
  },
  bi: {
    title: "BI: สั้น ชัด ช่วยเลือกก้าวแรก",
    description:
      "เหมาะกับบุคลากรสาธารณสุขที่มีเวลาจำกัดในการเยี่ยมบ้าน ใช้โครง 5A เพื่อประเมิน ให้คำแนะนำแบบขออนุญาต และนัดติดตาม",
    heading: "สนทนาสั้นแบบ BI",
    principles: [
      ["Ask", "ถามพฤติกรรมและบริบท"],
      ["Advise", "แนะนำแบบสั้นและเฉพาะตัว"],
      ["Assess", "ประเมินความพร้อม"],
      ["Assist", "ช่วยทำแผนและ Arrange ติดตาม"],
    ],
  },
  ba: {
    title: "BA: คำพูดง่าย ใช้ได้จริงสำหรับ อสม.",
    description:
      "เหมาะกับ อสม. เน้นการทักทาย ฟังอย่างตั้งใจ ชวนเลือกเป้าหมายเล็ก ชมความพยายาม และแจ้งทีมสุขภาพเมื่อพบความเสี่ยง",
    heading: "บทพูดง่ายสำหรับ อสม.",
    principles: [
      ["ทัก", "เริ่มด้วยความห่วงใย"],
      ["ฟัง", "ให้เขาเล่าก่อน"],
      ["ชวน", "เลือกทำทีละเรื่อง"],
      ["ชม", "ย้ำกำลังใจและนัดดูต่อ"],
    ],
  },
};

const patientLabels = {
  risk: "กลุ่มเสี่ยงจากการคัดกรอง",
  diabetes: "เบาหวานหรือเสี่ยงน้ำตาลสูง",
  hypertension: "ความดันโลหิตสูงหรือเสี่ยงความดันสูง",
  dyslipidemia: "ไขมันในเลือดสูง",
  obesity: "น้ำหนักเกินหรือรอบเอวสูง",
};

const behaviorData = {
  food: {
    label: "อาหาร หวาน มัน เค็ม",
    risk: "อาหารหวาน มัน เค็ม อาจทำให้น้ำตาล ความดัน น้ำหนัก หรือไขมันคุมยากขึ้น",
    smallSteps: ["ลดน้ำหวาน 1 แก้วต่อวัน", "ชิมก่อนเติมน้ำปลา/น้ำตาล", "เพิ่มผักครึ่งจานใน 1 มื้อต่อวัน"],
  },
  activity: {
    label: "กิจกรรมทางกาย",
    risk: "การขยับตัวน้อยทำให้คุมน้ำหนัก น้ำตาล ความดัน และความแข็งแรงได้ยาก",
    smallSteps: ["เดินสะสมวันละ 10 นาที", "ลุกยืดเหยียดทุก 1 ชั่วโมง", "ทำงานบ้านที่ออกแรงเพิ่มขึ้นเล็กน้อย"],
  },
  medicine: {
    label: "กินยาและมาตามนัด",
    risk: "การขาดยา ข้ามยา หรือขาดนัด อาจทำให้อาการกำเริบหรือเกิดภาวะแทรกซ้อนได้",
    smallSteps: ["วางยาไว้จุดเดิมทุกวัน", "ให้คนในบ้านช่วยเตือน", "จดวันนัดไว้ในปฏิทินหรือโทรศัพท์"],
  },
  tobacco: {
    label: "บุหรี่หรือยาสูบ",
    risk: "ยาสูบเพิ่มความเสี่ยงโรคหัวใจ หลอดเลือด สมอง ปอด และทำให้ NCD คุมยากขึ้น",
    smallSteps: ["เลื่อนมวนแรกออกไป 30 นาที", "ลดพื้นที่สูบในบ้าน", "ขอคำปรึกษาเลิกบุหรี่จากหน่วยบริการ"],
  },
  alcohol: {
    label: "แอลกอฮอล์",
    risk: "แอลกอฮอล์อาจกระทบความดัน น้ำตาล ไขมัน ตับ การนอน และความปลอดภัย",
    smallSteps: ["กำหนดวันที่ไม่ดื่ม", "หลีกเลี่ยงการซื้อเก็บไว้ที่บ้าน", "ชวนคนใกล้ตัวช่วยเตือนในวันที่เสี่ยง"],
  },
  stress: {
    label: "นอนหลับและความเครียด",
    risk: "นอนน้อยหรือเครียดเรื้อรังอาจทำให้กินยาไม่สม่ำเสมอ กินมากขึ้น และควบคุมโรคยาก",
    smallSteps: ["เข้านอนเวลาใกล้เคียงกัน", "ลดจอก่อนนอน 30 นาที", "หายใจช้า ๆ 3 นาทีเมื่อรู้สึกเครียด"],
  },
};

const state = {
  role: "mi",
  group: "risk",
  behavior: "food",
  readiness: 5,
};

const els = {
  roles: document.querySelectorAll(".role"),
  title: document.getElementById("roleTitle"),
  description: document.getElementById("roleDescription"),
  principles: document.getElementById("principles"),
  group: document.getElementById("patientGroup"),
  behavior: document.getElementById("behavior"),
  readiness: document.getElementById("readinessRange"),
  readinessText: document.getElementById("readinessText"),
  scriptHeading: document.getElementById("scriptHeading"),
  scriptOutput: document.getElementById("scriptOutput"),
  reset: document.getElementById("resetButton"),
  copy: document.getElementById("copyScript"),
  savePlan: document.getElementById("savePlan"),
  clientName: document.getElementById("clientName"),
  goalText: document.getElementById("goalText"),
  supportText: document.getElementById("supportText"),
  followUp: document.getElementById("followUp"),
  savedPlans: document.getElementById("savedPlans"),
  install: document.getElementById("installButton"),
};

function readinessLabel(value) {
  if (value <= 3) return `${value}/10 ยังไม่พร้อม`;
  if (value <= 6) return `${value}/10 กำลังลังเล`;
  if (value <= 8) return `${value}/10 พร้อมเริ่ม`;
  return `${value}/10 พร้อมมาก`;
}

function scriptForState() {
  const role = roleData[state.role];
  const behavior = behaviorData[state.behavior];
  const group = patientLabels[state.group];
  const steps = behavior.smallSteps.map((step) => `“${step}”`).join(" / ");

  if (state.role === "mi") {
    return [
      ["เปิดบทสนทนา", `วันนี้อยากชวนคุยเรื่อง${behavior.label}นิดหนึ่งนะคะ/ครับ ในมุมของพี่ เรื่องนี้กระทบชีวิตประจำวันอย่างไรบ้าง`],
      ["สะท้อน", `ฟังดูเหมือนพี่รู้ว่า${behavior.risk} แต่ก็ยังมีข้อจำกัดในบ้าน/งานที่ทำให้เปลี่ยนยาก`],
      ["ดึงแรงจูงใจ", `ถ้าพี่อยากให้สุขภาพของ${group}ดีขึ้นอีกนิด เหตุผลสำคัญที่สุดของพี่คืออะไร`],
      ["ถามความพร้อม", `จาก 0 ถึง 10 ตอนนี้พี่ให้ความพร้อมอยู่ที่ ${state.readiness} เพราะอะไรถึงไม่ต่ำกว่านั้น`],
      ["วางแผน", `ใน 7 วันนี้ พี่อยากลองก้าวเล็ก ๆ ข้อไหนก่อน เช่น ${steps} หรือมีวิธีที่เหมาะกับบ้านพี่มากกว่านี้`],
      ["สรุป", `ขอสรุปนะคะ/ครับ พี่อยากดูแลสุขภาพเพราะเหตุผลของพี่เอง และจะลองทำ 1 เรื่องเล็ก ๆ ก่อน เราจะนัดดูผลกันครั้งหน้า`],
    ];
  }

  if (state.role === "bi") {
    return [
      ["Ask", `ขอถามเรื่อง${behavior.label}ช่วง 1 สัปดาห์ที่ผ่านมาเป็นอย่างไรบ้างคะ/ครับ`],
      ["Advise", `ขออนุญาตให้ข้อมูลสั้น ๆ นะคะ/ครับ ${behavior.risk} ถ้าลดได้ทีละนิดจะช่วยลดความเสี่ยงของ${group}`],
      ["Assess", `ตอนนี้ความพร้อมของพี่อยู่ที่ ${state.readiness}/10 คิดว่ามีอะไรช่วยให้ขยับขึ้นได้อีก 1 คะแนน`],
      ["Assist", `ลองเลือก 1 ข้อที่ทำได้จริงในบ้านก่อน เช่น ${steps} แล้วให้คนใกล้ตัวช่วยเตือนได้ไหม`],
      ["Arrange", `เราจะติดตามอีกครั้งใน 1-2 สัปดาห์ ดูว่าอะไรทำได้ อะไรติดขัด แล้วปรับแผนร่วมกัน`],
    ];
  }

  return [
    ["ทัก", `สวัสดีค่ะ/ครับ วันนี้มาเยี่ยมด้วยความห่วงใย อยากฟังว่าช่วงนี้สุขภาพและเรื่อง${behavior.label}เป็นอย่างไรบ้าง`],
    ["ฟัง", "พี่เล่าได้เต็มที่นะคะ/ครับ อะไรที่ทำได้ดีอยู่แล้ว อะไรที่ยังลำบาก เดี๋ยวเราค่อย ๆ คิดด้วยกัน"],
    ["ชวน", `ถ้าจะเริ่มเพียง 1 อย่างใน 7 วันนี้ พี่อยากลองอะไรที่ไม่ยากเกินไป เช่น ${steps}`],
    ["ชม", "สิ่งที่พี่ตั้งใจทำสำคัญมากค่ะ/ครับ แม้เริ่มเล็ก ๆ ก็ถือว่าเริ่มดูแลตัวเองแล้ว"],
    ["ส่งต่อเมื่อจำเป็น", "ถ้ามีอาการเจ็บหน้าอก หอบมาก ซึม แขนขาอ่อนแรง แผลรุนแรง หรืออาการผิดปกติ ให้รีบแจ้งทีม รพ.สต./หน่วยบริการทันที"],
  ];
}

function render() {
  const role = roleData[state.role];
  els.title.textContent = role.title;
  els.description.textContent = role.description;
  els.scriptHeading.textContent = role.heading;
  els.readinessText.textContent = readinessLabel(state.readiness);

  els.roles.forEach((button) => {
    button.classList.toggle("active", button.dataset.role === state.role);
  });

  els.principles.innerHTML = role.principles
    .map(([title, text]) => `<div class="principle"><strong>${title}</strong><span>${text}</span></div>`)
    .join("");

  els.scriptOutput.innerHTML = scriptForState()
    .map(([title, text]) => `<div class="line-card"><strong>${title}</strong><p>${text}</p></div>`)
    .join("");
}

function getPlans() {
  return JSON.parse(localStorage.getItem("ncdCoachPlans") || "[]");
}

function renderPlans() {
  const plans = getPlans();
  if (!plans.length) {
    els.savedPlans.innerHTML = "";
    return;
  }

  els.savedPlans.innerHTML = plans
    .slice(0, 5)
    .map(
      (plan) => `
        <div class="saved-plan">
          <strong>${plan.client || "ไม่ระบุชื่อ"} · ${plan.date}</strong>
          <p>${plan.goal}</p>
          <p>ผู้ช่วย: ${plan.support || "ยังไม่ระบุ"} · ติดตาม: ${plan.followUp || "ยังไม่กำหนด"}</p>
        </div>
      `,
    )
    .join("");
}

els.roles.forEach((button) => {
  button.addEventListener("click", () => {
    state.role = button.dataset.role;
    render();
  });
});

els.group.addEventListener("change", (event) => {
  state.group = event.target.value;
  render();
});

els.behavior.addEventListener("change", (event) => {
  state.behavior = event.target.value;
  render();
});

els.readiness.addEventListener("input", (event) => {
  state.readiness = Number(event.target.value);
  render();
});

els.reset.addEventListener("click", () => {
  state.role = "mi";
  state.group = "risk";
  state.behavior = "food";
  state.readiness = 5;
  els.group.value = state.group;
  els.behavior.value = state.behavior;
  els.readiness.value = state.readiness;
  render();
});

els.copy.addEventListener("click", async () => {
  const text = scriptForState().map(([title, line]) => `${title}: ${line}`).join("\n");
  await navigator.clipboard.writeText(text);
  els.copy.textContent = "คัดลอกแล้ว";
  window.setTimeout(() => {
    els.copy.textContent = "คัดลอก";
  }, 1400);
});

els.savePlan.addEventListener("click", () => {
  const goal = els.goalText.value.trim();
  if (!goal) {
    els.goalText.focus();
    return;
  }

  const plans = getPlans();
  plans.unshift({
    client: els.clientName.value.trim(),
    goal,
    support: els.supportText.value.trim(),
    followUp: els.followUp.value,
    date: new Date().toLocaleDateString("th-TH"),
  });
  localStorage.setItem("ncdCoachPlans", JSON.stringify(plans.slice(0, 20)));
  els.goalText.value = "";
  els.supportText.value = "";
  els.followUp.value = "";
  renderPlans();
});

let deferredPrompt;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  els.install.hidden = false;
});

els.install.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  els.install.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

render();
renderPlans();
