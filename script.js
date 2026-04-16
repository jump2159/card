const copyButton = document.getElementById("copyEmailBtn");
const email = "poiuy@lsmetal.biz";

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = "복사 완료!";
  } catch (error) {
    copyButton.textContent = "복사 실패";
  }

  setTimeout(() => {
    copyButton.textContent = "이메일 복사";
  }, 1400);
});
