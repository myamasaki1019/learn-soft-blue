// ユーザーが ON にしたら body にクラスを追加、OFF なら削除するヘルパー
function setEnabled(enabled) {
  if (!document.body) return;
  if (enabled) {
    document.body.classList.add("learn-soft-blue-enabled");
  } else {
    document.body.classList.remove("learn-soft-blue-enabled");
  }
}

// ストレージから設定を読み込み、状態を反映する
function loadStateAndApply() {
  chrome.storage.local.get({ enabled: true }, (result) => {
    setEnabled(result.enabled);
  });
}

// 初期表示時
loadStateAndApply();

document.addEventListener("DOMContentLoaded", loadStateAndApply);

// 他のページで設定が変わった場合にも対応
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.enabled) {
    setEnabled(changes.enabled.newValue);
  }
});