document.getElementById("export").onclick = () => {
  chrome.storage.local.get(null, (data) => {
    document.getElementById("output").innerText = JSON.stringify(data, null, 2);
  });
};
