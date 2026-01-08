document.getElementById("import").onclick = async () => {
  const raw = document.getElementById("json").value;
  const pwd = document.getElementById("pwd").value;
  const msg = document.getElementById("msg");

  Storage.get("passwordHash", null, async (hash) => {
    if (!hash || !(await verifyPassword(pwd, hash))) {
      msg.innerText = "Password incorrect.";
      return;
    }

    try {
      const data = JSON.parse(raw);
      chrome.storage.local.set(data, () => {
        msg.innerText = "Data imported successfully.";
      });
    } catch {
      msg.innerText = "Invalid JSON.";
    }
  });
};
