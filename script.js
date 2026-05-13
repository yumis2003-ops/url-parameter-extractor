document.addEventListener('DOMContentLoaded', () => {
  const extractBtn = document.getElementById('extractBtn');
  const urlInput = document.getElementById('urlInput');
  const resultContainer = document.getElementById('resultContainer');
  const resultTable = document.getElementById('resultTable');
  const emptyState = document.getElementById('emptyState');
  const emptyMessage = document.getElementById('emptyMessage');
  const paramCount = document.getElementById('paramCount');

  extractBtn.addEventListener('click', () => {
    const urlString = urlInput.value.trim();
    if (!urlString) {
      showEmpty('Please enter a URL.');
      return;
    }

    try {
      // Normalize URL to handle strings that only contain queries or missing protocol
      let validUrlString = urlString;
      if (!/^https?:\/\//i.test(validUrlString)) {
         if (validUrlString.startsWith('?')) {
            validUrlString = 'http://dummy.com/' + validUrlString;
         } else if (validUrlString.includes('=')) {
            validUrlString = 'http://dummy.com/?' + validUrlString;
         } else {
            validUrlString = 'http://' + validUrlString;
         }
      }

      const url = new URL(validUrlString);
      const searchParams = new URLSearchParams(url.search);
      
      const params = [];
      for (const [key, value] of searchParams.entries()) {
        params.push({ key, value });
      }

      if (params.length === 0) {
        showEmpty('No query parameters found in the provided URL.');
        return;
      }

      renderParams(params);

    } catch (e) {
      showEmpty('Invalid URL format. Please ensure it is correctly formatted.');
    }
  });

  function showEmpty(message) {
    resultContainer.style.display = 'none';
    emptyState.style.display = 'block';
    emptyMessage.textContent = message;
  }

  function renderParams(params) {
    emptyState.style.display = 'none';
    resultContainer.style.display = 'block';
    
    paramCount.textContent = `${params.length} PARAM${params.length > 1 ? 'S' : ''}`;
    
    resultTable.innerHTML = '';
    params.forEach(param => {
      const row = document.createElement('div');
      row.className = 'markets-row';
      
      const keyCell = document.createElement('div');
      keyCell.className = 'col-key body-md';
      keyCell.textContent = param.key;
      
      const valueCell = document.createElement('div');
      valueCell.className = 'col-value number-md';
      valueCell.textContent = param.value;
      
      row.appendChild(keyCell);
      row.appendChild(valueCell);
      resultTable.appendChild(row);
    });
  }
});
