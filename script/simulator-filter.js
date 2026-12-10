const officialSimulators = ['Claude-Haiku-4-5', 'GPT-4o', 'Gemini-2.0-Flash', 'Bird-chat-8B'];
const simulatorOptions = new Map();
let selectedSimulators = new Set();

function simulatorId(name) {
  return name.trim().toLowerCase();
}

const officialSimulatorIds = officialSimulators.map(simulatorId);

function hasOnlyOfficialSimulators() {
  return selectedSimulators.size === officialSimulatorIds.length
    && officialSimulatorIds.every(id => selectedSimulators.has(id));
}

function simulatorFilterLabel() {
  const count = selectedSimulators.size;
  if (count === simulatorOptions.size) return 'All';
  if (hasOnlyOfficialSimulators()) return `Official (${count})`;
  if (count === 1) return simulatorOptions.get(selectedSimulators.values().next().value);
  return count ? `${count} selected` : 'None';
}

function setupSimulatorFilter(overallResults) {
  const {entries, paperBaselines} = window.taskCategoryResults;
  const otherSimulators = new Set(['Customized-User']);
  for (const groups of Object.values(overallResults)) {
    for (const {simulator, stages} of groups) {
      otherSimulators.add(simulator);
      for (const rows of Object.values(stages)) {
        for (const entry of rows) otherSimulators.add(entry.simulator || simulator);
      }
    }
  }
  for (const entry of [...entries, ...paperBaselines]) otherSimulators.add(entry.simulator);

  for (const name of [...officialSimulators, ...Array.from(otherSimulators).sort((a, b) => a.localeCompare(b))]) {
    const id = simulatorId(name);
    if (!simulatorOptions.has(id)) simulatorOptions.set(id, name);
  }

  const requested = (new URLSearchParams(window.location.search).get('userSimulator') || 'all')
    .split(',').map(simulatorId);
  const knownIds = requested.filter(id => simulatorOptions.has(id));
  if (requested.includes('all') || (!knownIds.length && !requested.includes('none'))) {
    selectedSimulators = new Set(simulatorOptions.keys());
  } else {
    selectedSimulators = new Set(knownIds);
  }

  const trigger = document.getElementById('simulator-filter');
  const label = document.getElementById('simulator-selection');
  const panel = document.getElementById('simulator-options');
  const picker = trigger.closest('.simulator-picker');
  const all = document.getElementById('simulators-all');
  const official = document.getElementById('simulators-official');
  const officialGroup = document.getElementById('official-simulator-options');
  const otherGroup = document.getElementById('other-simulator-options');
  const checkboxes = new Map();

  for (const [id, name] of simulatorOptions) {
    const option = document.createElement('label');
    option.className = 'simulator-option';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = id;
    option.append(checkbox, name);
    const group = officialSimulatorIds.includes(id) ? officialGroup : otherGroup;
    group.append(option);
    checkboxes.set(id, checkbox);
  }

  function updatePicker() {
    for (const [id, checkbox] of checkboxes) checkbox.checked = selectedSimulators.has(id);
    const selection = simulatorFilterLabel();
    label.textContent = selection;
    trigger.title = selection;
    all.setAttribute('aria-pressed', String(selectedSimulators.size === simulatorOptions.size));
    official.setAttribute('aria-pressed', String(hasOnlyOfficialSimulators()));
  }

  function applySelection() {
    updatePicker();
    const url = new URL(window.location.href);
    const names = [...simulatorOptions.keys()]
      .filter(id => selectedSimulators.has(id))
      .map(id => simulatorOptions.get(id));
    const value = names.length === simulatorOptions.size ? 'all' : names.join(',') || 'none';
    url.searchParams.set('userSimulator', value);
    window.history.replaceState({}, '', url);
    updateConfiguration();
    updateLeaderboard();
  }

  function setOpen(open) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  function selectPreset(ids) {
    selectedSimulators = new Set(ids);
    applySelection();
    setOpen(false);
    trigger.focus();
  }

  trigger.addEventListener('click', () => setOpen(panel.hidden));
  all.addEventListener('click', () => selectPreset(simulatorOptions.keys()));
  official.addEventListener('click', () => selectPreset(officialSimulatorIds));
  panel.addEventListener('change', ({target}) => {
    if (target.checked) selectedSimulators.add(target.value);
    else selectedSimulators.delete(target.value);
    applySelection();
  });
  document.addEventListener('pointerdown', event => {
    if (!panel.hidden && !picker.contains(event.target)) setOpen(false);
  });
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (panel.hidden || event.key !== 'Escape') return;
    event.preventDefault();
    setOpen(false);
    trigger.focus();
  });

  updatePicker();
}
