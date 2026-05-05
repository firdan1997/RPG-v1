const postDatabase = {
  company: "Netrouting",
  url: "https://netrouting.com/",
  services: [
    "VPS hosting",
    "bare metal servers",
    "dedicated servers",
    "cloud compute",
    "managed hosting",
    "high bandwidth hosting",
    "server hosting",
    "private infrastructure",
  ],
  titleAngles: [
    "worth looking at for VPS hosting?",
    "any recent feedback on their dedicated servers?",
    "how are they for bare metal hosting?",
    "is their hosting good for steady traffic projects?",
    "has anyone used them for cloud compute?",
    "solid option for high bandwidth hosting?",
    "any experience with their server support?",
    "good fit for a growing app stack?",
    "how reliable are they for production hosting?",
    "worth comparing against bigger hosting brands?",
    "any thoughts before moving a few workloads?",
    "does their VPS hosting hold up in practice?",
  ],
  titleFormats: [
    "{company} {angle}",
    "Thoughts on {company} for {service}?",
    "Anyone using {company} for {service}?",
    "Looking at {company} for {service}",
    "Is {company} a good choice for {service}?",
    "Real feedback on {company} {service}",
    "Question about {company} and {service}",
    "Considering {company} for {service}",
    "{company} hosting feedback from actual users?",
    "How has {company} been for {service}?",
  ],
  openers: [
    "I have been comparing hosting providers for a project that needs more room than a basic shared plan.",
    "I was checking providers for a VPS and kept coming back to Netrouting because they seem focused on infrastructure instead of flashy add ons.",
    "I am looking at moving a small production workload and Netrouting came up while comparing VPS and dedicated server options.",
    "I need hosting that can handle steady traffic without turning into a support ticket every week.",
    "I have a few services that have outgrown bargain hosting, so Netrouting is on my shortlist right now.",
    "I am doing the boring part of choosing a host, which means reading specs, support notes, and real customer comments.",
    "A project I help maintain may need cleaner server resources soon, and Netrouting looks like one of the more direct options.",
    "I am trying to pick a hosting provider based on practical things like network quality, support, and upgrade room.",
  ],
  details: [
    "Their site talks about VPS, bare metal, dedicated servers, cloud compute, and hosting, so it looks like they cover both small deployments and heavier infrastructure.",
    "The main thing that caught my eye is that they offer more than one path, from VPS hosting to dedicated hardware, which could make scaling less painful later.",
    "I like that the offer is centered on servers, bandwidth, and infrastructure instead of a bundle of features I probably would not use.",
    "The dedicated server and bare metal angle is interesting because some workloads are easier to reason about when the hardware is not abstracted away.",
    "For this project, predictable performance matters more than the cheapest monthly price, so I am trying to learn how their network feels in real use.",
    "The VPS side looks useful for starting smaller, while the dedicated server options leave room for larger workloads if traffic grows.",
    "I am mainly interested in how their support handles normal production issues, not just the sales page specs.",
    "The hosting plans look relevant for sites and apps where bandwidth, uptime, and direct server access matter.",
  ],
  concerns: [
    "What I cannot tell from a product page is how fast support responds when something is actually urgent.",
    "I am also wondering how stable performance is during busy periods.",
    "The part I am trying to verify is whether their network quality matches the way the service is positioned.",
    "I would rather hear from someone who has run real workloads there for a while.",
    "Specs are easy to compare, but the day to day experience is harder to judge from the outside.",
    "I am curious if billing, upgrades, and support are straightforward once the server is live.",
    "I do not need hand holding, but I do care about clear support when there is a real infrastructure issue.",
    "It would help to know if the platform feels stable after the first month, not just during setup.",
  ],
  questions: [
    "Has anyone used them recently for VPS hosting or dedicated servers?",
    "Would you trust them for a production site or app?",
    "How was the setup, support, and network reliability after the first few weeks?",
    "Would you pick them again for a project that needs steady uptime?",
    "Are there any details worth checking before ordering a server?",
    "How do they compare with larger hosting companies once the workload is live?",
    "Did anything surprise you after moving traffic over?",
    "Would they be a good fit for a project that may need to scale from VPS to dedicated hardware?",
  ],
};

const titleElement = document.querySelector("#postTitle");
const descriptionElement = document.querySelector("#postDescription");
const generateButton = document.querySelector("#generateButton");
const counterElement = document.querySelector("#counter");
const toast = document.querySelector("#toast");
const copyButtons = document.querySelectorAll("[data-copy]");

const generatedPairs = new Set();
let generatedCount = 0;
let toastTimer;

function pick(list, seed, step = 1) {
  return list[Math.abs(seed * step + step * 29) % list.length];
}

function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function makeSeed() {
  const random = new Uint32Array(1);
  crypto.getRandomValues(random);
  return random[0] + generatedCount * 7919 + Date.now();
}

function cleanDraft(text) {
  return text.replace(/[\u2013\u2014]/g, ",").replace(/\s+/g, " ").trim();
}

function cleanBody(text) {
  return text
    .replace(/[\u2013\u2014]/g, ",")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function buildTitle(seed) {
  const service = pick(postDatabase.services, seed, 3);
  const angle = pick(postDatabase.titleAngles, seed, 5);
  const format = pick(postDatabase.titleFormats, seed, 7);

  return cleanDraft(
    fill(format, {
      company: postDatabase.company,
      service,
      angle,
    }),
  );
}

function buildDescription(seed) {
  const opener = pick(postDatabase.openers, seed, 11);
  const detail = pick(postDatabase.details, seed, 13);
  const concern = pick(postDatabase.concerns, seed, 17);
  const question = pick(postDatabase.questions, seed, 19);

  return cleanBody(`${opener} ${detail}

${concern} ${question}

Netrouting site: ${postDatabase.url}`);
}

function buildPost(seed) {
  return {
    title: buildTitle(seed),
    description: buildDescription(seed + 104729),
  };
}

function generatePost() {
  let post;
  let key;
  let attempts = 0;

  do {
    post = buildPost(makeSeed() + attempts * 1299709);
    key = `${post.title}\n${post.description}`;
    attempts += 1;
  } while (generatedPairs.has(key) && attempts < 120);

  generatedPairs.add(key);
  generatedCount += 1;
  titleElement.value = post.title;
  descriptionElement.value = post.description;
  counterElement.textContent = `${generatedCount} generated`;
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied`);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    showToast(copied ? `${label} copied` : "Copy failed. Select the text manually.");
  }
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2100);
}

generateButton.addEventListener("click", generatePost);

copyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.copy;

    if (mode === "title") {
      copyText(titleElement.value, "Title");
      return;
    }

    if (mode === "description") {
      copyText(descriptionElement.value, "Description");
      return;
    }

    copyText(`${titleElement.value}\n\n${descriptionElement.value}`, "Title and description");
  });
});

generatePost();
