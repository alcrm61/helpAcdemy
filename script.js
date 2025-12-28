// ====== CONFIG RÁPIDA ======
const CONFIG = {
  pixKey: "fef9d1f9-ddf9-4374-b262-a076bde073b3",
  goal: 1500,     // meta
  raised: 0       // você pode atualizar manualmente aqui
};

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function updateProgress() {
  const pct = clamp((CONFIG.raised / CONFIG.goal) * 100, 0, 100);

  document.getElementById("pixKey").textContent = CONFIG.pixKey;

  document.getElementById("goalLabel").textContent = formatBRL(CONFIG.goal);
  document.getElementById("raisedLabel").textContent = formatBRL(CONFIG.raised);

  document.getElementById("progressFill").style.width = `${pct.toFixed(1)}%`;
  document.getElementById("progressText").textContent = `${pct.toFixed(1)}% do objetivo`;
  document.getElementById("progressNumbers").textContent =
    `${formatBRL(CONFIG.raised)} / ${formatBRL(CONFIG.goal)}`;
}

async function copyPix() {
  const key = CONFIG.pixKey;
  const hint = document.getElementById("copyHint");
  try {
    await navigator.clipboard.writeText(key);
    hint.textContent = "Chave copiada! Agora é só colar no seu banco e confirmar o PIX.";
  } catch {
    hint.textContent = "Não consegui copiar automaticamente. Selecione e copie a chave manualmente.";
  }
}

function setupChips() {
  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const amount = chip.getAttribute("data-amount");
      const hint = document.getElementById("copyHint");
      hint.textContent = `Sugestão selecionada: R$ ${amount}. Você pode inserir esse valor ao fazer o PIX.`;
    });
  });
}

document.getElementById("copyBtn").addEventListener("click", copyPix);
document.getElementById("year").textContent = new Date().getFullYear();

setupChips();
updateProgress();
