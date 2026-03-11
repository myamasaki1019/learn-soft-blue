document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.getElementById("toggle");
  if (!checkbox) return;

  // 以前の状態を読み込んでチェックボックスに反映
  chrome.storage.local.get({ enabled: true }, (res) => {
    checkbox.checked = res.enabled;
  });

  // 変更があったら storage に保存
  checkbox.addEventListener("change", () => {
    chrome.storage.local.set({ enabled: checkbox.checked });
  });
});