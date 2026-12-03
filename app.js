(function () {
  var STORAGE_KEY = 'phytosense';

  // Reset hook: clear saved data when ?reset=1 is present before reading it.
  var params = new URLSearchParams(location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  function makeRefImage(title, accent, motif) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140">' +
      '<rect width="240" height="140" rx="10" fill="#ebf5ee"/>' +
      '<rect x="8" y="8" width="224" height="124" rx="8" fill="#ffffff" stroke="#cfe2d5"/>' +
      '<path d="M120 112 V54" stroke="#5b3a29" stroke-width="8" stroke-linecap="round"/>' +
      motif +
      '<rect x="14" y="106" width="212" height="22" rx="6" fill="' + accent + '"/>' +
      '<text x="120" y="121" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">' +
      title +
      '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  var DISEASE_GUIDE = {
    Coconut: {
      Shrunken: {
        disease: 'Crown Choking (Boron Deficiency) / Check Root Wilt',
        medicine: 'Borax 50 g per palm (or Magnesium sulphate 500 g if Root Wilt)',
        guidance: 'Apply 50 g Borax mixed with compost around the palm basin twice a year and water steadily. If older leaves also droop and turn yellow, manage Root Wilt with 5 kg neem cake and 500 g Magnesium sulphate per palm.',
        refAlt: 'Reference illustration showing shrunken crinkled coconut crown fronds',
        refImage: makeRefImage(
          'Coconut: Shrunken Crown',
          '#0f766e',
          '<path d="M120 56 C104 42, 92 48, 86 58" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 56 C136 42, 148 48, 154 58" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 56 C112 36, 126 32, 122 46" stroke="#d97706" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<circle cx="112" cy="48" r="4" fill="#d97706"/><circle cx="130" cy="49" r="4" fill="#d97706"/>'
        )
      },
      'Yellowing leaves': {
        disease: 'Basal Stem Rot / Thanjavur Wilt (Ganoderma)',
        medicine: 'Trichoderma viride 50 g + Neem cake 5 kg per palm',
        guidance: 'Dig an isolation trench around infected palms and avoid flood irrigation from sick trees to healthy trees. Apply Trichoderma viride with 5 kg neem cake in the root zone.',
        refAlt: 'Reference illustration showing yellowing lower coconut leaves',
        refImage: makeRefImage(
          'Coconut: Yellowing Leaves',
          '#b45309',
          '<path d="M120 56 C92 52, 74 66, 68 82" stroke="#d97706" stroke-width="6" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 56 C148 52, 166 66, 172 82" stroke="#d97706" stroke-width="6" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 52 C100 32, 86 34, 78 44" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 52 C140 32, 154 34, 162 44" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>'
        )
      },
      'Rotting bud / Wilting shoot': {
        disease: 'Bud Rot (Phytophthora palmivora)',
        medicine: 'Bordeaux mixture 1% (or Copper oxychloride 2.5 g/litre)',
        guidance: 'Remove rotting central spindle tissue carefully, clean the crown, and apply Bordeaux paste or spray 1% Bordeaux mixture on the crown before and during rainy weather.',
        refAlt: 'Reference illustration showing rotting central coconut shoot',
        refImage: makeRefImage(
          'Coconut: Bud Rot',
          '#991b1b',
          '<path d="M120 56 C96 44, 78 52, 72 68" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 56 C144 44, 162 52, 168 68" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 56 L120 30" stroke="#991b1b" stroke-width="7" stroke-linecap="round"/>'
        )
      },
      'Brown leaf spots': {
        disease: 'Grey Leaf Blight (Pestalotiopsis palmarum)',
        medicine: 'Mancozeb 75% WP (2 g/litre) or Copper oxychloride (2.5 g/litre)',
        guidance: 'Prune and burn heavily spotted older fronds, improve soil drainage and potassium supply, and spray Mancozeb 2 g per litre of water.',
        refAlt: 'Reference illustration showing brown spots on coconut leaves',
        refImage: makeRefImage(
          'Coconut: Leaf Blight Spots',
          '#164e32',
          '<path d="M120 56 C90 42, 70 50, 62 66" stroke="#237a4b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 56 C150 42, 170 50, 178 66" stroke="#237a4b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
          '<circle cx="84" cy="52" r="4" fill="#92400e"/><circle cx="156" cy="52" r="4" fill="#92400e"/>' +
          '<circle cx="100" cy="48" r="3" fill="#92400e"/><circle cx="142" cy="48" r="3" fill="#92400e"/>'
        )
      }
    },
    Corn: {
      Shrunken: {
        disease: 'Maize Dwarf Mosaic / Stunt',
        medicine: 'Imidacloprid 17.8% SL (0.5 ml/litre) for vector control',
        guidance: 'Remove severely stunted plants early, keep field edges free of grassy weeds, and spray Imidacloprid to control aphids and leafhoppers spreading the virus.',
        refAlt: 'Reference illustration showing shrunken stunted corn plant',
        refImage: makeRefImage(
          'Corn: Stunted Plant',
          '#0f766e',
          '<path d="M120 96 C106 82, 92 84, 86 90" stroke="#237a4b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 82 C134 68, 148 70, 154 78" stroke="#d97706" stroke-width="5" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 68 C108 58, 98 60, 94 68" stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round"/>'
        )
      },
      'Long grey-green leaf lesions': {
        disease: 'Turcicum Leaf Blight',
        medicine: 'Mancozeb 75% WP (2.5 g/litre)',
        guidance: 'Spray Mancozeb as soon as long boat-shaped grey-green lesions appear on lower leaves. Repeat after 15 days if weather stays humid.',
        refAlt: 'Reference illustration showing long blight spots on corn leaf',
        refImage: makeRefImage(
          'Corn: Turcicum Leaf Blight',
          '#164e32',
          '<path d="M64 68 Q120 34 176 68 Q120 86 64 68 Z" fill="#40916c"/>' +
          '<ellipse cx="105" cy="64" rx="18" ry="5" fill="#d1d5db"/>' +
          '<ellipse cx="144" cy="66" rx="14" ry="4" fill="#d1d5db"/>'
        )
      },
      'Chewed whorl / frass': {
        disease: 'Fall Armyworm (Spodoptera frugiperda)',
        medicine: 'Emamectin benzoate 5% SG (0.4 g/litre)',
        guidance: 'Spray Emamectin benzoate directly into the central leaf whorl in early morning or evening. Check young plants weekly for fresh leaf holes and sawdust-like frass.',
        refAlt: 'Reference illustration showing chewed holes in corn whorl',
        refImage: makeRefImage(
          'Corn: Fall Armyworm',
          '#b45309',
          '<path d="M120 96 C92 70, 86 48, 80 34" stroke="#237a4b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
          '<path d="M120 96 C148 70, 154 48, 160 34" stroke="#237a4b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
          '<circle cx="96" cy="54" r="5" fill="#fef3c7"/><circle cx="144" cy="50" r="5" fill="#fef3c7"/>' +
          '<circle cx="120" cy="66" r="4" fill="#92400e"/>'
        )
      },
      'White streaks / downy growth': {
        disease: 'Downy Mildew (Peronosclerospora sorghi)',
        medicine: 'Metalaxyl + Mancozeb (2 g/litre)',
        guidance: 'Uproot and destroy infected seedlings to stop spread. Spray Metalaxyl + Mancozeb at 20 days after sowing and ensure proper field drainage.',
        refAlt: 'Reference illustration showing pale streaks on corn leaf',
        refImage: makeRefImage(
          'Corn: Downy Mildew',
          '#0369a1',
          '<path d="M64 68 Q120 34 176 68 Q120 86 64 68 Z" fill="#237a4b"/>' +
          '<line x1="82" y1="62" x2="158" y2="62" stroke="#f8fafc" stroke-width="3"/>' +
          '<line x1="90" y1="70" x2="152" y2="70" stroke="#f8fafc" stroke-width="3"/>'
        )
      }
    }
  };

  var ALL_SYMPTOMS = [
    'Shrunken',
    'Yellowing leaves',
    'Rotting bud / Wilting shoot',
    'Brown leaf spots',
    'Long grey-green leaf lesions',
    'Chewed whorl / frass',
    'White streaks / downy growth'
  ];

  var DEFAULT_PHOTO = makeRefImage(
    'No Photo Added',
    '#4b6355',
    '<rect x="92" y="34" width="56" height="44" rx="6" fill="#d7efe0" stroke="#237a4b" stroke-width="2"/>' +
    '<circle cx="110" cy="50" r="5" fill="#237a4b"/>' +
    '<path d="M98 72 L114 56 L128 68 L136 60 L144 72 Z" fill="#237a4b"/>'
  );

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
          if (!Array.isArray(parsed.searches)) {
            parsed.searches = [];
          }
          return parsed;
        }
      }
    } catch (e) {
      // Fall back to empty state if stored JSON cannot be parsed.
    }
    return { records: [], searches: [] };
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

  function populateSymptomOptions(crop) {
    var symptomSelect = document.getElementById('disease-symptom');
    var current = symptomSelect.value;
    var options = crop && DISEASE_GUIDE[crop] ? Object.keys(DISEASE_GUIDE[crop]) : ALL_SYMPTOMS;

    symptomSelect.innerHTML = '';
    var placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Select symptom';
    symptomSelect.appendChild(placeholder);

    options.forEach(function (sym) {
      var opt = document.createElement('option');
      opt.value = sym;
      opt.textContent = sym;
      symptomSelect.appendChild(opt);
    });

    if (options.indexOf(current) !== -1) {
      symptomSelect.value = current;
    }
  }

  function renderDiseaseResult(entry, userPhoto) {
    var resultEl = document.getElementById('disease-result');
    resultEl.innerHTML = '';
    resultEl.hidden = false;

    var title = document.createElement('h3');
    title.className = 'disease-title';
    title.textContent = 'Possible disease: ' + entry.disease;
    resultEl.appendChild(title);

    var compare = document.createElement('div');
    compare.className = 'photo-compare';

    var userBox = document.createElement('div');
    userBox.className = 'compare-box';
    var userLabel = document.createElement('span');
    userLabel.className = 'detail-label';
    userLabel.textContent = 'Your plant photo';
    var userImg = document.createElement('img');
    userImg.src = userPhoto || DEFAULT_PHOTO;
    userImg.alt = userPhoto ? 'Uploaded plant photo' : 'No photo uploaded';
    userBox.appendChild(userLabel);
    userBox.appendChild(userImg);

    var refBox = document.createElement('div');
    refBox.className = 'compare-box';
    var refLabel = document.createElement('span');
    refLabel.className = 'detail-label';
    refLabel.textContent = 'Reference image';
    var refImg = document.createElement('img');
    refImg.src = entry.refImage;
    refImg.alt = entry.refAlt;
    refBox.appendChild(refLabel);
    refBox.appendChild(refImg);

    compare.appendChild(userBox);
    compare.appendChild(refBox);
    resultEl.appendChild(compare);

    var medBox = document.createElement('div');
    medBox.className = 'medicine-box';

    var medLabel = document.createElement('span');
    medLabel.className = 'detail-label';
    medLabel.textContent = 'Proper medicine';

    var medName = document.createElement('div');
    medName.className = 'medicine-name';
    medName.textContent = entry.medicine;

    var guideText = document.createElement('p');
    guideText.className = 'guidance-text';
    guideText.textContent = 'Guidance: ' + entry.guidance;

    medBox.appendChild(medLabel);
    medBox.appendChild(medName);
    medBox.appendChild(guideText);
    resultEl.appendChild(medBox);
  }

  function renderSavedSearches(searches) {
    var wrap = document.getElementById('saved-searches-wrap');
    var list = document.getElementById('saved-searches-list');
    list.innerHTML = '';

    if (!searches || searches.length === 0) {
      wrap.hidden = true;
      return;
    }

    wrap.hidden = false;
    searches.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'search-item';

      var thumb = document.createElement('img');
      thumb.src = item.photo || DEFAULT_PHOTO;
      thumb.alt = item.crop + ' ' + item.symptom + ' photo';

      var meta = document.createElement('div');
      meta.className = 'search-meta';

      var title = document.createElement('strong');
      title.textContent = item.crop + ' · ' + item.symptom + ' -> ' + item.disease;

      var med = document.createElement('span');
      med.textContent = 'Medicine: ' + item.medicine;

      meta.appendChild(title);
      meta.appendChild(med);

      row.appendChild(thumb);
      row.appendChild(meta);
      list.appendChild(row);
    });
  }

  function compressPhoto(file, callback) {
    var reader = new FileReader();
    reader.onload = function () {
      var rawDataUrl = reader.result;
      var img = new Image();
      img.onload = function () {
        try {
          var maxW = 320;
          var scale = img.width > maxW ? maxW / img.width : 1;
          var canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          var ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          callback(canvas.toDataURL('image/jpeg', 0.65));
        } catch (err) {
          callback(rawDataUrl);
        }
      };
      img.onerror = function () {
        callback(rawDataUrl);
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  }

  var state = loadState();
  renderRecords(state.records);
  renderSavedSearches(state.searches);
  populateSymptomOptions('');

  var selectedPhotoDataUrl = '';
  var diseaseCropEl = document.getElementById('disease-crop');
  var diseaseSymptomEl = document.getElementById('disease-symptom');
  var diseasePhotoEl = document.getElementById('disease-photo');
  var previewWrap = document.getElementById('photo-preview-wrap');
  var previewImg = document.getElementById('photo-preview');
  var diseaseStatusEl = document.getElementById('disease-status');

  diseaseCropEl.addEventListener('change', function () {
    populateSymptomOptions(diseaseCropEl.value);
  });

  diseasePhotoEl.addEventListener('change', function () {
    var file = diseasePhotoEl.files && diseasePhotoEl.files[0];
    if (!file) {
      selectedPhotoDataUrl = '';
      previewWrap.hidden = true;
      return;
    }
    compressPhoto(file, function (dataUrl) {
      selectedPhotoDataUrl = dataUrl;
      previewImg.src = dataUrl;
      previewWrap.hidden = false;
    });
  });

  document.getElementById('disease-form').addEventListener('submit', function (event) {
    event.preventDefault();
    var crop = diseaseCropEl.value;
    var symptom = diseaseSymptomEl.value;

    if (!crop || !symptom) {
      diseaseStatusEl.textContent = 'Please select both a crop and a plant symptom.';
      return;
    }

    var cropGuide = DISEASE_GUIDE[crop] || {};
    var match = cropGuide[symptom];
    if (!match) {
      diseaseStatusEl.textContent = 'Select a symptom listed for ' + crop + '.';
      return;
    }

    renderDiseaseResult(match, selectedPhotoDataUrl);
    diseaseStatusEl.textContent = 'Disease check complete and saved offline.';

    state.searches.unshift({
      crop: crop,
      symptom: symptom,
      disease: match.disease,
      medicine: match.medicine,
      photo: selectedPhotoDataUrl
    });
    if (state.searches.length > 20) {
      state.searches = state.searches.slice(0, 20);
    }
    try {
      saveState(state);
    } catch (e) {
      // If storage is full with images, keep search metadata without photo.
      state.searches[0].photo = '';
      saveState(state);
    }
    renderSavedSearches(state.searches);
  });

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
