document.addEventListener('DOMContentLoaded', () => {
  const fields = ['productName', 'description', 'netWeight', 'styleCode'];
  const statusEl = document.getElementById('status');

  // Load saved data
  chrome.storage.local.get(fields, (result) => {
    fields.forEach(field => {
      if (result[field]) {
        document.getElementById(field).value = result[field];
      }
    });
  });

  // Save data
  document.getElementById('saveBtn').addEventListener('click', () => {
    const data = {};
    fields.forEach(field => {
      data[field] = document.getElementById(field).value;
    });

    chrome.storage.local.set(data, () => {
      statusEl.textContent = 'Data saved locally!';
      statusEl.classList.remove('hidden');
      setTimeout(() => statusEl.classList.add('hidden'), 2000);
    });
  });

  // Trigger Autofill
  document.getElementById('autofillBtn').addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url.includes('supplier.meesho.com')) {
      alert('Please open the Meesho Supplier Panel first.');
      return;
    }

    const data = {};
    fields.forEach(field => {
      data[field] = document.getElementById(field).value;
    });

    // Send data to content script
    chrome.tabs.sendMessage(tab.id, { action: 'autofill', data }, (response) => {
      if (chrome.runtime.lastError) {
        console.error(chrome.runtime.lastError);
        alert('Could not connect to Meesho page. Try refreshing the Meesho tab.');
      } else {
        statusEl.textContent = 'Autofill started...';
        statusEl.classList.remove('hidden');
        setTimeout(() => statusEl.classList.add('hidden'), 2000);
      }
    });
  });
});
