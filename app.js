(function () {
  var STORAGE_KEY = 'phytosense';

  // Reset hook: clear saved data when ?reset=1 is present before reading it.
  var params = new URLSearchParams(location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.records)) {
          return parsed;
        }
      }
    } catch (e) {
      // Fall back to empty state if stored JSON cannot be parsed.
    }
    return { records: [] };
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function createDetailBox(label, value, extraClass) {
    var box = document.createElement('div');
    box.className = 'detail-item' + (extraClass ? ' ' + extraClass : '');

    var labelEl = document.createElement('span');
    labelEl.className = 'detail-label';
    labelEl.textContent = label;

    var valueEl = document.createElement('span');
    valueEl.className = 'detail-value';
    valueEl.textContent = value || 'Not set';

    box.appendChild(labelEl);
    box.appendChild(valueEl);
    return box;
  }

  function renderRecords(records) {
    var listEl = document.getElementById('records-list');
    var countEl = document.getElementById('record-count');
    listEl.innerHTML = '';
    countEl.textContent = records.length + (records.length === 1 ? ' record' : ' records');

    if (records.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No saved farm records yet. Fill in the form above and tap Save record.';
      listEl.appendChild(empty);
      return;
    }

    records.forEach(function (rec) {
      var card = document.createElement('article');
      card.className = 'record-card';

      var top = document.createElement('div');
      top.className = 'record-top';

      var cropEl = document.createElement('span');
      cropEl.className = 'record-crop';
      cropEl.textContent = rec.crop || 'Crop not set';

      var dateEl = document.createElement('span');
      dateEl.className = 'record-date';
      dateEl.textContent = rec.date || 'No date';

      top.appendChild(cropEl);
      top.appendChild(dateEl);

      var grid = document.createElement('div');
      grid.className = 'detail-grid';
      grid.appendChild(createDetailBox('Water level', rec.waterLevel, 'water'));
      grid.appendChild(createDetailBox('Soil condition', rec.soilCondition, 'soil'));
      grid.appendChild(createDetailBox('Nutrients', rec.nutrients, 'medicine'));
      grid.appendChild(createDetailBox('Plant symptoms', rec.symptoms, ''));

      card.appendChild(top);
      card.appendChild(grid);
      listEl.appendChild(card);
    });
  }

  var state = loadState();
  renderRecords(state.records);

  var form = document.getElementById('record-form');
  var statusEl = document.getElementById('form-status');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var record = {
      id: Date.now(),
      crop: document.getElementById('record-crop').value.trim(),
      date: document.getElementById('record-date').value.trim(),
      soilCondition: document.getElementById('record-soil').value.trim(),
      waterLevel: document.getElementById('record-water').value.trim(),
      nutrients: document.getElementById('record-nutrients').value.trim(),
      symptoms: document.getElementById('record-symptoms').value.trim()
    };

    state.records.unshift(record);
    saveState(state);
    renderRecords(state.records);
    form.reset();
    statusEl.textContent = 'Record saved on this phone.';
  });
})();
