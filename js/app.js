(() => {
  const $ = id => document.getElementById(id);

  // Basic form: validate required title/description and show submission state.
  $("basic-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const status = $("basic-status");
    if (!form.reportValidity()) return;
    status.textContent = "Bug Report Submitted";
    status.classList.add("success");
  });

  // Premium category selection.
  let selectedType = "UI";
  document.querySelectorAll(".type-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".type-btn").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      selectedType = button.dataset.type;
    });
  });

  // Premium priority selection.
  let selectedPriority = "Low";
  document.querySelectorAll(".priority-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".priority-btn").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      selectedPriority = button.dataset.priority;
    });
  });

  // Live description character counter.
  $("premium-description").addEventListener("input", event => {
    $("char-count").textContent = `${event.target.value.length}/500`;
  });

  // Screenshot upload preview, with image-only validation and cleanup.
  let screenshotUrl = null;
  $("screenshot").addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      $("upload-hint").textContent = "Please select an image file";
      return;
    }
    if (screenshotUrl) URL.revokeObjectURL(screenshotUrl);
    screenshotUrl = URL.createObjectURL(file);
    $("preview-image").src = screenshotUrl;
    $("preview-name").textContent = file.name;
    $("preview").hidden = false;
    $("upload-hint").textContent = "Screenshot attached";
  });

  $("remove-image").addEventListener("click", () => {
    $("screenshot").value = "";
    $("preview").hidden = true;
    $("preview-image").removeAttribute("src");
    $("upload-hint").textContent = "Click to upload image";
    if (screenshotUrl) URL.revokeObjectURL(screenshotUrl);
    screenshotUrl = null;
  });

  // Premium submit follows the loading -> success behavior visible in the video.
  $("premium-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const button = $("premium-submit");
    const status = $("premium-status");
    if (button.classList.contains("loading")) return;
    button.classList.add("loading");
    button.disabled = true;
    button.innerHTML = "<span>⟳</span> Submitting...";
    status.textContent = "";
    window.setTimeout(() => {
      button.classList.remove("loading");
      button.disabled = false;
      button.innerHTML = "<span>✓</span> Submit Bug";
      status.textContent = `Bug Report Submitted · ${selectedType} · ${selectedPriority} Priority`;
      status.classList.add("success");
    }, 1200);
  });
})();
