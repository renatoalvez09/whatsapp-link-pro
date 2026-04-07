const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const resultInput = document.getElementById("result");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const openBtn = document.getElementById("openBtn");
const saveTemplateBtn = document.getElementById("saveTemplateBtn");
const templatesList = document.getElementById("templatesList");
const qrCodeContainer = document.getElementById("qrcode");

let qrCodeInstance = null;

function sanitizePhone(phone) {
  return phone.replace(/\D/g, "");
}

function generateWhatsAppLink() {
  const phone = sanitizePhone(phoneInput.value.trim());
  const message = messageInput.value.trim();

  if (!phone) {
    alert("Digite um número válido com DDI e DDD.");
    return "";
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

function renderQRCode(link) {
  qrCodeContainer.innerHTML = "";

  if (!link) return;

  qrCodeInstance = new QRCode(qrCodeContainer, {
    text: link,
    width: 180,
    height: 180
  });
}

function handleGenerate() {
  const link = generateWhatsAppLink();
  if (!link) return;

  resultInput.value = link;
  renderQRCode(link);
}

function handleCopy() {
  const link = resultInput.value;
  if (!link) {
    alert("Gere um link primeiro.");
    return;
  }

  navigator.clipboard.writeText(link)
    .then(() => alert("Link copiado com sucesso!"))
    .catch(() => alert("Não foi possível copiar o link."));
}

function handleOpen() {
  const link = resultInput.value;
  if (!link) {
    alert("Gere um link primeiro.");
    return;
  }

  window.open(link, "_blank");
}

function getTemplates() {
  return JSON.parse(localStorage.getItem("wa_templates")) || [];
}

function saveTemplates(templates) {
  localStorage.setItem("wa_templates", JSON.stringify(templates));
}

function renderTemplates() {
  const templates = getTemplates();
  templatesList.innerHTML = "";

  if (templates.length === 0) {
    templatesList.innerHTML = "<li>Nenhuma mensagem salva ainda.</li>";
    return;
  }

  templates.forEach((template, index) => {
    const li = document.createElement("li");
    li.className = "template-item";

    const span = document.createElement("span");
    span.className = "template-text";
    span.textContent = template;
    span.addEventListener("click", () => {
      messageInput.value = template;
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Excluir";
    deleteBtn.addEventListener("click", () => {
      const updatedTemplates = getTemplates().filter((_, i) => i !== index);
      saveTemplates(updatedTemplates);
      renderTemplates();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    templatesList.appendChild(li);
  });
}

function handleSaveTemplate() {
  const message = messageInput.value.trim();

  if (!message) {
    alert("Digite uma mensagem para salvar.");
    return;
  }

  const templates = getTemplates();

  if (templates.includes(message)) {
    alert("Essa mensagem já foi salva.");
    return;
  }

  templates.push(message);
  saveTemplates(templates);
  renderTemplates();
  alert("Mensagem salva com sucesso!");
}

generateBtn.addEventListener("click", handleGenerate);
copyBtn.addEventListener("click", handleCopy);
openBtn.addEventListener("click", handleOpen);
saveTemplateBtn.addEventListener("click", handleSaveTemplate);

renderTemplates();