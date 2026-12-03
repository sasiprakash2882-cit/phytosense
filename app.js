(function () {
  var STORAGE_KEY = 'phytosense';

  // Reset hook: clear saved data when ?reset=1 is present before reading it.
  var params = new URLSearchParams(location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  var SAMPLE_RECORDS = [
    {
      crop: 'Coconut',
      date: '2/12/2026',
      waterLevel: 'Medium',
      soilCondition: 'Dry',
      nutrients: 'Low Nitrogen',
      symptoms: 'Shrunken trees',
      isSample: true
    }
  ];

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
      // Ignore malformed storage and fall back to sample data.
    }
    return { records: SAMPLE_RECORDS.slice() };
  }

  function createDetailBox(label, value, extraClass) {
    var box = document.createElement('div');
    box.className = 'detail-item' + (extraClass ? ' ' + extraClass : '');

    var labelEl = document.createElement('span');
    labelEl.className = 'detail-label';
    labelEl.textContent = label;

    var valueEl = document.createElement('span');
    valueEl.className = 'detail-value';
    valueEl.textContent = value;

    box.appendChild(labelEl);
    box.appendChild(valueEl);
    return box;
  }

  function renderRecords(records) {
    var listEl = document.getElementById('records-list');
    var countEl = document.getElementById('record-count');
    listEl.innerHTML = '';
    countEl.textContent = records.length + (records.length === 1 ? ' record' : ' records');

    records.forEach(function (rec) {
      var card = document.createElement('article');
      card.className = 'record-card';

      var top = document.createElement('div');
      top.className = 'record-top';

      var cropEl = document.createElement('span');
      cropEl.className = 'record-crop';
      cropEl.textContent = rec.crop;

      var right = document.createElement('div');
      var dateEl = document.createElement('span');
      dateEl.className = 'record-date';
      dateEl.textContent = rec.date;
      right.appendChild(dateEl);

      if (rec.isSample) {
        var badge = document.createElement('span');
        badge.className = 'pill pill-medicine';
        badge.style.marginLeft = '8px';
        badge.textContent = 'Sample';
        right.appendChild(badge);
      }

      top.appendChild(cropEl);
      top.appendChild(right);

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
})();
