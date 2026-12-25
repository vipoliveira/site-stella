"use strict";

// Nada aqui faz requisição de rede nem grava dados no navegador.
// A inscrição só acontece quando a pessoa envia o e-mail preparado.

const RECIPIENT = "vinicius@vipoliveira.xyz";
const SUBJECT = "Lista de espera: Histórias do Amanhã";

const form = document.getElementById("waitlist");
const nameInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-erro");
const result = document.getElementById("resultado");
const resultTitle = document.getElementById("resultado-titulo");
const message = document.getElementById("mensagem");
const openEmail = document.getElementById("abrir-email");
const copyButton = document.getElementById("copiar");
const statusText = document.getElementById("status");

function buildMessage(name, email) {
  const lines = [
    "Olá! Quero entrar na lista de espera do Histórias do Amanhã.",
    "",
  ];
  if (name) lines.push(`Nome: ${name}`);
  lines.push(
    `E-mail: ${email}`,
    "",
    "Entendo que o produto está em validação e que não substitui acompanhamento profissional."
  );
  return lines.join("\n");
}

function buildMailto(body) {
  const subject = encodeURIComponent(SUBJECT);
  const encodedBody = encodeURIComponent(body.replace(/\n/g, "\r\n"));
  return `mailto:${RECIPIENT}?subject=${subject}&body=${encodedBody}`;
}

function setEmailError(text) {
  emailError.textContent = text;
  if (text) {
    emailInput.setAttribute("aria-invalid", "true");
  } else {
    emailInput.removeAttribute("aria-invalid");
  }
}

function getEmailError() {
  if (emailInput.validity.valueMissing) return "Digite seu e-mail.";
  if (!emailInput.validity.valid) {
    return "Confira o e-mail. Ele deve ter o formato nome@dominio.com.";
  }
  return "";
}

form.noValidate = true;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const error = getEmailError();
  setEmailError(error);
  if (error) {
    emailInput.focus();
    return;
  }

  const body = buildMessage(nameInput.value.trim(), emailInput.value.trim());
  const mailto = buildMailto(body);

  message.value = body;
  openEmail.href = mailto;
  statusText.textContent = "";
  result.hidden = false;
  resultTitle.focus();

  window.location.href = mailto;
});

// Editar um campo invalida a mensagem já preparada.
form.addEventListener("input", () => {
  setEmailError("");
  result.hidden = true;
});

copyButton.addEventListener("click", async () => {
  const text = `Para: ${RECIPIENT}\nAssunto: ${SUBJECT}\n\n${message.value}`;
  statusText.textContent = "";
  try {
    await navigator.clipboard.writeText(text);
    statusText.textContent =
      `Mensagem copiada. Agora cole em um e-mail e envie para ${RECIPIENT}.`;
  } catch {
    // Clipboard indisponível (sem HTTPS ou sem permissão): deixa o texto selecionado.
    message.focus();
    message.select();
    statusText.textContent =
      `Não foi possível copiar automaticamente. O texto está selecionado: copie e envie para ${RECIPIENT}.`;
  }
});
