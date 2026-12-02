"use strict";

// 取得教學頁面的元素
const a = document.getElementById("a");
const p = document.getElementById("p");
const login = document.getElementById("login");
const warning = document.getElementById("warning");
const passwordToggle = document.getElementById("password-toggle");

// 確認兩個測試欄位均非空白
function validate() {
    login.disabled = !(a.value.trim() && p.value.trim());
}

a.addEventListener("input", validate);
p.addEventListener("input", validate);

passwordToggle.addEventListener("click", () => {
    const showPassword = p.type === "password";
    p.type = showPassword ? "text" : "password";
    passwordToggle.setAttribute("aria-pressed", String(showPassword));
    passwordToggle.setAttribute("aria-label", showPassword ? "パスワードを隠す" : "パスワードを表示");
});

// 清空測試資料並顯示模擬警示，不傳送資料
login.addEventListener("click", () => {
    if (login.disabled) {
        return;
    }

    a.value = "";
    p.value = "";
    validate();
    warning.showModal();
});

// 關閉警示視窗
document.getElementById("close").addEventListener("click", () => {
    warning.close();
});

// 初始化
validate();
