// Pure Vanilla ES Module — Данте Алигьери «Божественная комедия» (Архив)

const SOURCE_TEXT_URL = 'dante.txt';
const STORAGE_KEYS = {
  theme: 'dante_archive_theme',
  fontSize: 'dante_archive_font_size',
  bookmark: 'dante_archive_bookmark',
  readIds: 'dante_archive_read_ids',
};

const CANTICA_META = {
  inferno: {
    id: 'inferno',
    rawName: 'АД',
    title: 'Ад',
    romanNum: 'I',
    latinTitle: 'Inferno',
    shortCode: 'А.',
    countLabel: '34 песни',
    description:
      'Спуск Данте и Вергилия сквозь врата отчаяния и девять сужающихся кругов подземной бездны — от сумрачного леса и Лимба до ледяного озера Коцит.',
    cantoPlaceholderCount: 34,
  },
  purgatorio: {
    id: 'purgatorio',
    rawName: 'ЧИСТИЛИЩЕ',
    title: 'Чистилище',
    romanNum: 'II',
    latinTitle: 'Purgatorio',
    shortCode: 'Ч.',
    countLabel: '33 песни',
    description:
      'Восхождение по семи уступам очищения от берегов антиподов к вершине горы, где поэта встречает Беатриче в цветущем Земном Раю.',
    cantoPlaceholderCount: 33,
  },
  paradiso: {
    id: 'paradiso',
    rawName: 'РАЙ',
    title: 'Рай',
    romanNum: 'III',
    latinTitle: 'Paradiso',
    shortCode: 'Р.',
    countLabel: '33 песни',
    description:
      'Вознесение сквозь девять движущихся сфер света — от Луны до Перводвигателя — к недвижному Эмпирею и сиянию Райской розы.',
    cantoPlaceholderCount: 33,
  },
};

const COSMOLOGY_DATA = {
  inferno: {
    title: 'ТОПОГРАФИЯ АДА · ДЕВЯТЬ КРУГОВ',
    description:
      'Огромная воронкообразная бездна под Иерусалимом, образованная падением Люцифера. Чем глубже круг, тем тяжелее грех и теснее пространство муки.',
    levels: [
      { id: 'inf-0', name: 'Преддверие и Река Ахерон', sub: 'Ничтожные духи, не знавшие ни добра, ни зла', cantica: 'inferno', canto: 3 },
      { id: 'inf-1', name: 'Круг I · Лимб', sub: 'Нехрещеные младенцы и великие мудрецы древности', cantica: 'inferno', canto: 4 },
      { id: 'inf-2', name: 'Круг II · Сладострастники', sub: 'Минос, адский вихрь, Франческа и Паоло', cantica: 'inferno', canto: 5 },
      { id: 'inf-3', name: 'Круг III · Чревоугодники', sub: 'Цербер, вечный ледяной дождь и град', cantica: 'inferno', canto: 6 },
      { id: 'inf-4', name: 'Круг IV · Скупцы и расточители', sub: 'Плутос, вечное катание тяжких камней', cantica: 'inferno', canto: 7 },
      { id: 'inf-5', name: 'Круг V · Гневливые', sub: 'Стигийское болото, город Дит', cantica: 'inferno', canto: 8 },
      { id: 'inf-6', name: 'Круг VI · Еретики', sub: 'Раскаленные гробницы, Фарината дельи Уберти', cantica: 'inferno', canto: 10 },
      { id: 'inf-7', name: 'Круг VII · Насильники', sub: 'Флегетон, лес самоубийц, палящие пески', cantica: 'inferno', canto: 12 },
      { id: 'inf-8', name: 'Круг VIII · Злые щели (Обманщики)', sub: 'Десять рвов от сводников до фальшивомонетчиков', cantica: 'inferno', canto: 18 },
      { id: 'inf-9', name: 'Круг IX · Ледяное озеро Коцит', sub: 'Каина, Антенора, Толомея, Джудекка и Люцифер', cantica: 'inferno', canto: 32 },
    ],
  },
  purgatorio: {
    title: 'ТОПОГРАФИЯ ЧИСТИЛИЩА · СЕМЬ УСТУПОВ',
    description:
      'Островная гора в Южном полушарии, омываемая океаном. Души восходят вверх через покаяние и очищение семи смертных грехов к Земному Раю.',
    levels: [
      { id: 'pur-0', name: 'Предчистилище', sub: 'Катон Утический, берег ожидания и запоздавшие', cantica: 'purgatorio', canto: 1 },
      { id: 'pur-1', name: 'Уступ I · Гордецы', sub: 'Тяжкие каменные плиты и барельефы смирения', cantica: 'purgatorio', canto: 10 },
      { id: 'pur-2', name: 'Уступ II · Завистники', sub: 'Сшитые проволокой веки и власяницы', cantica: 'purgatorio', canto: 13 },
      { id: 'pur-3', name: 'Уступ III · Гневливые', sub: 'Едкий, непроницаемый дым гнева', cantica: 'purgatorio', canto: 15 },
      { id: 'pur-4', name: 'Уступ IV · Уныние', sub: 'Неутомимый бег в духовном рвении', cantica: 'purgatorio', canto: 18 },
      { id: 'pur-5', name: 'Уступ V · Скупцы и расточители', sub: 'Лицом в прах со связанными руками и ногами', cantica: 'purgatorio', canto: 19 },
      { id: 'pur-6', name: 'Уступ VI · Чревоугодники', sub: 'Измождение под древами плодов и влаги', cantica: 'purgatorio', canto: 22 },
      { id: 'pur-7', name: 'Уступ VII · Сладострастники', sub: 'Стена очистительного пламени', cantica: 'purgatorio', canto: 25 },
      { id: 'pur-8', name: 'Земной Рай · Лета и Эвноя', sub: 'Мательда, таинственное шествие и явление Беатриче', cantica: 'purgatorio', canto: 28 },
    ],
  },
  paradiso: {
    title: 'КОСМОГРАФИЯ РАЯ · ДЕСЯТЬ НЕБЕС',
    description:
      'Девять прозрачных концентрических сфер Птолемеевой астрономии, вращающихся вокруг Земли и охваченных бесконечным светом Эмпирея.',
    levels: [
      { id: 'par-1', name: 'I Небо · Луна', sub: 'Не до конца исполнившие обет (Пиккарда Донати)', cantica: 'paradiso', canto: 2 },
      { id: 'par-2', name: 'II Небо · Меркурий', sub: 'Деятельные и честолюбивые (Юстиниан)', cantica: 'paradiso', canto: 5 },
      { id: 'par-3', name: 'III Небо · Венера', sub: 'Любящие сердца (Карл Мартелл, Куницца)', cantica: 'paradiso', canto: 8 },
      { id: 'par-4', name: 'IV Небо · Солнце', sub: 'Богословы и мудрецы (Фома Аквинский, Бонавентура)', cantica: 'paradiso', canto: 10 },
      { id: 'par-5', name: 'V Небо · Марс', sub: 'Воители за веру (Каччагвида, предок Данте)', cantica: 'paradiso', canto: 14 },
      { id: 'par-6', name: 'VI Небо · Юпитер', sub: 'Справедливые правители и Орел Правосудия', cantica: 'paradiso', canto: 18 },
      { id: 'par-7', name: 'VII Небо · Сатурн', sub: 'Созерцатели и Золотая лестница (Петр Дамиани)', cantica: 'paradiso', canto: 21 },
      { id: 'par-8', name: 'VIII Небо · Звездное небо', sub: 'Торжество Христа и экзамен о Вере, Надежде, Любви', cantica: 'paradiso', canto: 23 },
      { id: 'par-9', name: 'IX Небо · Перводвигатель (Кристальное)', sub: 'Девять ангельских чинов вокруг Божественной точки', cantica: 'paradiso', canto: 27 },
      { id: 'par-10', name: 'X Небо · Эмпирей', sub: 'Райская роза, святой Бернард и созерцание Троицы', cantica: 'paradiso', canto: 30 },
    ],
  },
};

// =========================================================
// APPLICATION STATE
// =========================================================
const state = {
  corpus: null, // { preface, sections: [...], abbreviations, totalVerses, totalNotes }
  sectionById: new Map(),
  activeView: 'dossier', // 'dossier' | 'reader' | 'index' | 'cosmology'
  activeSectionId: 'inferno-1',
  tocFilter: 'all',
  indexFilter: 'all',
  cosmoRealm: 'inferno',
  cosmoActiveLevelId: 'inf-0',
  notesOpen: true,
  fontSize: 18.5,
  theme: 'paper',
  readIds: new Set(),
  pendingHighlightVerse: null,
  pendingHighlightNoteIndex: null,
};

// =========================================================
// UTILITIES: ENCODING, ROMAN NUMERALS, ESCAPING
// =========================================================
function decodeTextBuffer(buffer) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    return new TextDecoder('utf-8').decode(buffer);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toRoman(num) {
  const pairs = [
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let res = '';
  for (const [val, sym] of pairs) {
    while (n >= val) {
      res += sym;
      n -= val;
    }
  }
  return res;
}

function fromRoman(roman) {
  const map = { I: 1, V: 5, X: 10, L: 50 };
  const s = roman.trim().toUpperCase();
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = map[s[i]] || 0;
    const next = map[s[i + 1]] || 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

function normalizeWhitespace(str) {
  return str.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

// =========================================================
// PARSER FOR /assets/aistudio/dante_404ecec6.txt
// =========================================================
function parseVerseRange(prefix) {
  // Matches e.g. "1.", "13-15.", "47 – 51.", "107-108."
  const m = prefix.match(/^(\d+)(?:\s*[-–—]\s*(\d+))?\.?$/);
  if (!m) return null;
  const start = parseInt(m[1], 10);
  const end = m[2] ? parseInt(m[2], 10) : start;
  return { start, end, label: m[2] ? `${start}–${end}` : `${start}` };
}

function parseNotesSection(notesLines) {
  const abbrLines = [];
  const canticaNotes = {
    inferno: [],
    purgatorio: [],
    paradiso: [],
  };

  let inAbbr = false;
  let currentCantica = null;
  let currentCantoEntry = null;

  for (let i = 0; i < notesLines.length; i++) {
    const raw = notesLines[i].replace(/\u00a0/g, ' ').trim();
    if (!raw) continue;

    if (raw === 'notes' || raw === 'Примечания' || raw === 'М. ЛОЗИНСКИЙ') {
      continue;
    }

    if (raw === 'СОКРАЩЕНИЯ') {
      inAbbr = true;
      continue;
    }

    if (raw === 'АД') {
      inAbbr = false;
      currentCantica = 'inferno';
      currentCantoEntry = null;
      continue;
    }
    if (raw === 'ЧИСТИЛИЩЕ') {
      inAbbr = false;
      currentCantica = 'purgatorio';
      currentCantoEntry = null;
      continue;
    }
    if (raw === 'РАЙ') {
      inAbbr = false;
      currentCantica = 'paradiso';
      currentCantoEntry = null;
      continue;
    }

    if (inAbbr) {
      abbrLines.push(raw);
      continue;
    }

    if (!currentCantica) continue;

    if (/^ПЕСНЬ\s+/.test(raw)) {
      currentCantoEntry = {
        heading: raw,
        argument: '',
        notes: [],
      };
      canticaNotes[currentCantica].push(currentCantoEntry);
      continue;
    }

    if (!currentCantoEntry) continue;

    // Check if this line starts a numbered note: e.g., "1. ...", "31-60. ...", "47 – 51. ..."
    const noteMatch = raw.match(/^(\d+(?:\s*[-–—]\s*\d+)?)\.\s*(.+)$/);
    if (noteMatch) {
      const range = parseVerseRange(noteMatch[1]);
      currentCantoEntry.notes.push({
        verseLabel: range ? range.label : noteMatch[1],
        startVerse: range ? range.start : 1,
        endVerse: range ? range.end : 1,
        text: noteMatch[2].trim(),
      });
    } else if (!currentCantoEntry.argument && currentCantoEntry.notes.length === 0) {
      currentCantoEntry.argument = raw;
    } else if (currentCantoEntry.notes.length > 0) {
      // Continuation paragraph of previous note
      const last = currentCantoEntry.notes[currentCantoEntry.notes.length - 1];
      last.text += '\n' + raw;
    }
  }

  return {
    abbreviations: abbrLines,
    canticaNotes,
  };
}

function parsePreface(prefaceLines) {
  const blocks = [];
  const footnotes = [];
  let author = 'К. Державин';

  let i = 0;
  while (i < prefaceLines.length) {
    const raw = prefaceLines[i].replace(/\u00a0/g, ' ');
    const trimmed = raw.trim();

    if (!trimmed || trimmed === 'Предисловие') {
      i++;
      continue;
    }
    if (/^\(К\.\s*ДЕРЖАВИН\)$/i.test(trimmed)) {
      author = 'К. Державин';
      i++;
      continue;
    }
    if (trimmed.startsWith('[СОКРАЩЕНИЯ')) {
      break;
    }

    // Detect indented verse quotations inside preface (start with tabs)
    if (raw.startsWith('\t\t')) {
      const quoteLines = [];
      while (i < prefaceLines.length && (prefaceLines[i].startsWith('\t\t') || !prefaceLines[i].trim())) {
        const ql = prefaceLines[i].replace(/\u00a0/g, ' ').trim();
        if (ql) quoteLines.push(ql);
        i++;
        if (i < prefaceLines.length && !prefaceLines[i].startsWith('\t\t') && !prefaceLines[i].trim()) {
          // peek next non-empty line
          let k = i;
          while (k < prefaceLines.length && !prefaceLines[k].trim()) k++;
          if (k < prefaceLines.length && /^\([«"].+[»"]/.test(prefaceLines[k].trim())) {
            const ref = prefaceLines[k].replace(/\u00a0/g, ' ').trim();
            blocks.push({ type: 'quote', lines: quoteLines, ref });
            i = k + 1;
            break;
          } else {
            blocks.push({ type: 'quote', lines: quoteLines, ref: '' });
            break;
          }
        }
      }
      continue;
    }

    // Parse inline {footnote} markers in preface paragraphs
    const processedText = trimmed.replace(/\{([^}]+)\}/g, (_, noteBody) => {
      const idx = footnotes.length + 1;
      footnotes.push({
        verseLabel: `Прим. ${idx}`,
        startVerse: idx,
        endVerse: idx,
        text: noteBody.trim(),
      });
      return `[[FN:${idx}]]`;
    });

    blocks.push({ type: 'paragraph', text: processedText });
    i++;
  }

  return {
    id: 'preface',
    type: 'preface',
    canticaId: 'preface',
    canticaTitle: 'Вводная статья',
    cantoNum: 0,
    romanNum: 'Введ.',
    title: 'Предисловие к «Божественной комедии»',
    argument: `Вступительный историко-литературный очерк (${author})`,
    blocks,
    notes: footnotes,
    verseCount: 0,
  };
}

function parseBodyCantos(bodyLines, canticaNotes) {
  const sections = [];
  const canticaCounters = { inferno: 0, purgatorio: 0, paradiso: 0 };
  let currentCanticaId = null;
  let currentCanto = null;
  let currentStanza = [];
  let expectedVerseNum = 1;

  function flushStanza() {
    if (currentCanto && currentStanza.length > 0) {
      currentCanto.stanzas.push(currentStanza);
      currentStanza = [];
    }
  }

  function flushCanto() {
    flushStanza();
    if (currentCanto) {
      sections.push(currentCanto);
      currentCanto = null;
    }
  }

  for (let i = 0; i < bodyLines.length; i++) {
    const raw = bodyLines[i].replace(/\u00a0/g, ' ');
    const trimmed = raw.trim();

    if (/^Спасибо, что скачали книгу|^Оставить отзыв|^Все книги автора|^Другие книги серии/i.test(trimmed)) {
      continue;
    }

    if (/^\*\s*АД\s*\*$/.test(trimmed)) {
      flushCanto();
      currentCanticaId = 'inferno';
      continue;
    }
    if (/^\*\s*ЧИСТИЛИЩЕ\s*\*$/.test(trimmed)) {
      flushCanto();
      currentCanticaId = 'purgatorio';
      continue;
    }
    if (/^\*\s*РАЙ\s*\*$/.test(trimmed)) {
      flushCanto();
      currentCanticaId = 'paradiso';
      continue;
    }

    if (!currentCanticaId) continue;

    if (/^ПЕСНЬ\s+/.test(trimmed)) {
      flushCanto();
      const idx = canticaCounters[currentCanticaId];
      canticaCounters[currentCanticaId] = idx + 1;
      const cantoNum = idx + 1;

      // Strip the inline [...] block attached to canto titles
      const cleanTitle = trimmed.replace(/\s*\[[\s\S]*$/, '').trim();
      const noteBucket = canticaNotes[currentCanticaId][idx] || {
        argument: '',
        notes: [],
      };

      currentCanto = {
        id: `${currentCanticaId}-${cantoNum}`,
        type: 'canto',
        canticaId: currentCanticaId,
        canticaTitle: CANTICA_META[currentCanticaId].title,
        cantoNum,
        romanNum: toRoman(cantoNum),
        title: cleanTitle.charAt(0) + cleanTitle.slice(1).toLowerCase(),
        upperTitle: cleanTitle,
        argument: noteBucket.argument,
        notes: noteBucket.notes,
        stanzas: [],
        verseCount: 0,
      };
      expectedVerseNum = 1;
      continue;
    }

    if (!currentCanto) continue;

    if (!trimmed) {
      flushStanza();
      continue;
    }

    // Parse verse line (e.g. "1 Земную жизнь..." or unnumbered continuation line)
    const verseMatch = trimmed.match(/^(\d+)\s+(.+)$/);
    let explicitNum = null;
    let lineText = trimmed;
    let verseNum = expectedVerseNum;

    if (verseMatch) {
      explicitNum = parseInt(verseMatch[1], 10);
      lineText = verseMatch[2].trim();
      verseNum = explicitNum;
      expectedVerseNum = explicitNum + 1;
    } else {
      expectedVerseNum += 1;
    }

    currentCanto.verseCount = Math.max(currentCanto.verseCount, verseNum);
    currentStanza.push({
      num: verseNum,
      displayNum: explicitNum,
      text: lineText,
    });
  }

  flushCanto();
  return sections;
}

function parseDivineComedy(rawText) {
  const lines = rawText.split(/\r?\n/);
  const notesStartIdx = lines.findIndex((l) => l.trim() === 'notes');
  const firstCanticaIdx = lines.findIndex((l) => /^\*\s*АД\s*\*$/.test(l.trim()));

  const prefaceLines = lines.slice(0, firstCanticaIdx > -1 ? firstCanticaIdx : lines.length);
  const bodyLines = lines.slice(
    firstCanticaIdx > -1 ? firstCanticaIdx : 0,
    notesStartIdx > -1 ? notesStartIdx : lines.length
  );
  const notesLines = notesStartIdx > -1 ? lines.slice(notesStartIdx) : [];

  const parsedNotes = parseNotesSection(notesLines);
  const preface = parsePreface(prefaceLines);
  const cantos = parseBodyCantos(bodyLines, parsedNotes.canticaNotes);
  const sections = [preface, ...cantos];

  let totalVerses = 0;
  let totalNotes = preface.notes.length;
  for (const c of cantos) {
    totalVerses += c.verseCount;
    totalNotes += c.notes.length;
  }

  return {
    preface,
    cantos,
    sections,
    abbreviations: parsedNotes.abbreviations,
    totalVerses,
    totalNotes,
  };
}

// =========================================================
// PERSISTENCE & NAVIGATION
// =========================================================
function loadPreferences() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme === 'paper' || savedTheme === 'sepia' || savedTheme === 'ink') {
    state.theme = savedTheme;
  }
  const savedSize = parseFloat(localStorage.getItem(STORAGE_KEYS.fontSize) || '');
  if (!Number.isNaN(savedSize) && savedSize >= 15 && savedSize <= 24) {
    state.fontSize = savedSize;
  }
  try {
    const savedRead = JSON.parse(localStorage.getItem(STORAGE_KEYS.readIds) || '[]');
    if (Array.isArray(savedRead)) {
      state.readIds = new Set(savedRead);
    }
  } catch {
    state.readIds = new Set();
  }
  applyTheme(state.theme);
  applyFontSize(state.fontSize);
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.setTheme === theme);
  });
}

function applyFontSize(size) {
  const clamped = Math.min(24, Math.max(15, size));
  state.fontSize = clamped;
  document.documentElement.style.setProperty('--reader-font-size', `${clamped}px`);
  localStorage.setItem(STORAGE_KEYS.fontSize, String(clamped));
}

function saveBookmark(sectionId) {
  localStorage.setItem(STORAGE_KEYS.bookmark, sectionId);
  updateBookmarkButtons();
}

function updateBookmarkButtons() {
  const bookmarkId = localStorage.getItem(STORAGE_KEYS.bookmark);
  const continueBtn = document.getElementById('btn-continue-reading');
  if (!continueBtn) return;

  if (bookmarkId && state.sectionById.has(bookmarkId)) {
    const sec = state.sectionById.get(bookmarkId);
    continueBtn.hidden = false;
    continueBtn.textContent =
      sec.type === 'preface'
        ? 'Продолжить · Предисловие'
        : `Продолжить · ${sec.canticaTitle}, Песнь ${sec.romanNum}`;
  } else {
    continueBtn.hidden = true;
  }
}

function updateReadProgressUI() {
  const readCantosCount = Array.from(state.readIds).filter((id) => id !== 'preface').length;
  const footerProgress = document.getElementById('footer-progress');
  if (footerProgress) {
    footerProgress.textContent = `Прочитано: ${readCantosCount} / 100 песен`;
  }
  const toggleReadBtn = document.getElementById('btn-toggle-read');
  if (toggleReadBtn) {
    const isRead = state.readIds.has(state.activeSectionId);
    toggleReadBtn.classList.toggle('is-active', isRead);
    toggleReadBtn.textContent = isRead ? 'Прочитано ✓' : 'Отметить прочитанной';
  }
}

function syncHash() {
  let hash = `#${state.activeView}`;
  if (state.activeView === 'reader') {
    hash = `#reader/${state.activeSectionId}`;
  } else if (state.activeView === 'cosmology') {
    hash = `#cosmology/${state.cosmoRealm}`;
  }
  if (window.location.hash !== hash) {
    history.replaceState(null, '', hash);
  }
}

function navigateToView(viewName) {
  state.activeView = viewName;
  document.querySelectorAll('.view-section').forEach((el) => {
    el.classList.toggle('is-visible', el.id === `view-${viewName}`);
  });
  document.querySelectorAll('.nav-link[data-nav]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.nav === viewName);
  });

  const progressBar = document.getElementById('reading-progress-bar');
  if (progressBar && viewName !== 'reader') {
    progressBar.style.width = '0%';
  }

  if (viewName === 'reader' && state.corpus) {
    renderReaderSection(state.activeSectionId);
  } else if (viewName === 'index' && state.corpus) {
    renderFullIndex();
  } else if (viewName === 'cosmology') {
    renderCosmologyView();
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
  syncHash();
}

function openSectionInReader(sectionId, opts = {}) {
  if (!state.sectionById.has(sectionId)) return;
  state.activeSectionId = sectionId;
  state.pendingHighlightVerse = opts.verse || null;
  state.pendingHighlightNoteIndex = typeof opts.noteIdx === 'number' ? opts.noteIdx : null;
  saveBookmark(sectionId);
  navigateToView('reader');
  closeTocDrawer();
}

// =========================================================
// RENDERING: DOSSIER HOME VIEW
// =========================================================
function renderDossier() {
  if (!state.corpus) return;

  const statsEl = document.getElementById('corpus-stats');
  if (statsEl) {
    statsEl.textContent = `${state.corpus.cantos.length} песен · ${state.corpus.totalVerses.toLocaleString('ru-RU')} стихов · ${state.corpus.totalNotes.toLocaleString('ru-RU')} примечаний`;
  }
  const structEl = document.getElementById('stat-structure');
  if (structEl) {
    structEl.textContent = `3 кантики · ${state.corpus.cantos.length} песен · ${state.corpus.totalVerses.toLocaleString('ru-RU')} стихов`;
  }

  const grid = document.getElementById('dossier-canticas-grid');
  if (!grid) return;

  const canticas = ['inferno', 'purgatorio', 'paradiso'];
  grid.innerHTML = canticas
    .map((cid) => {
      const meta = CANTICA_META[cid];
      const cantos = state.corpus.cantos.filter((c) => c.canticaId === cid);
      const miniButtons = cantos
        .map((c) => {
          const isRead = state.readIds.has(c.id);
          return `<button type="button" class="canto-mini-btn ${isRead ? 'is-read' : ''}" data-open-section="${c.id}" title="${escapeHtml(c.title)}">${c.romanNum}</button>`;
        })
        .join('');

      return `
        <article class="cantica-card">
          <div class="cantica-card-top">
            <span class="cantica-num">КАНТИКА ${meta.romanNum} · ${meta.latinTitle.toUpperCase()}</span>
            <span class="cantica-count mono-val">${cantos.length} песен</span>
          </div>
          <h3 class="cantica-title">${meta.title}</h3>
          <p class="cantica-desc">${meta.description}</p>
          <div class="cantica-quick-strip" aria-label="Быстрый переход по песням: ${meta.title}">
            ${miniButtons}
          </div>
          <button type="button" class="cantica-open-btn" data-open-section="${cid}-1">
            Открыть «${meta.title}» с Песни I
          </button>
        </article>
      `;
    })
    .join('');

  updateBookmarkButtons();
}

// =========================================================
// RENDERING: READER TOC, READING SHEET & NOTES
// =========================================================
function renderReaderToc() {
  if (!state.corpus) return;
  const listEl = document.getElementById('reader-toc-list');
  if (!listEl) return;

  const filter = state.tocFilter;
  const groups = [];

  if (filter === 'all' || filter === 'preface') {
    groups.push({ label: 'Вступительная статья', items: [state.corpus.preface] });
  }
  for (const cid of ['inferno', 'purgatorio', 'paradiso']) {
    if (filter === 'all' || filter === cid) {
      groups.push({
        label: `${CANTICA_META[cid].romanNum}. ${CANTICA_META[cid].title}`,
        items: state.corpus.cantos.filter((c) => c.canticaId === cid),
      });
    }
  }

  listEl.innerHTML = groups
    .map(
      (g) => `
      <div class="toc-group">
        <div class="toc-group-label">${escapeHtml(g.label)}</div>
        ${g.items
          .map((item) => {
            const active = item.id === state.activeSectionId ? 'is-active' : '';
            const isRead = state.readIds.has(item.id);
            const label = item.type === 'preface' ? 'Предисловие' : `${item.romanNum}. ${item.title}`;
            return `
              <button type="button" class="toc-item ${active}" data-open-section="${item.id}">
                <span class="toc-item-top">
                  <span class="toc-item-title">${escapeHtml(label)}</span>
                  ${isRead ? '<span class="toc-read-mark">✓</span>' : ''}
                </span>
                ${item.argument ? `<span class="toc-item-arg">${escapeHtml(item.argument)}</span>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>
    `
    )
    .join('');
}

function buildVerseNoteMap(notes) {
  // Maps line number -> array of note indices that start at that line
  const map = new Map();
  notes.forEach((n, idx) => {
    const anchorLine = n.startVerse;
    if (!map.has(anchorLine)) {
      map.set(anchorLine, []);
    }
    map.get(anchorLine).push({ noteIdx: idx, label: n.verseLabel });
  });
  return map;
}

function formatNoteHtmlWithCrossRefs(text) {
  // Safely escape text first, then enhance explicit citations like "А., II, 70" or "Ч., XXVIII, 121-133" or "Р., XXVII, 22-27"
  const escaped = escapeHtml(text);
  return escaped.replace(
    /\b([АЧР])\.\s*,\s*([IVXL]+)(?:\s*,\s*(\d+)(?:\s*[-–—]\s*\d+)?)?/g,
    (full, code, roman, verse) => {
      const cid = code === 'А' ? 'inferno' : code === 'Ч' ? 'purgatorio' : 'paradiso';
      const cantoNum = fromRoman(roman);
      if (!cantoNum) return full;
      const targetId = `${cid}-${cantoNum}`;
      const vAttr = verse ? `data-xref-verse="${verse}"` : '';
      return `<button type="button" class="note-xref-link" data-xref-section="${targetId}" ${vAttr}>${full}</button>`;
    }
  );
}

function renderNotesMargin(section) {
  const listEl = document.getElementById('reader-notes-list');
  const badgeEl = document.getElementById('notes-count-badge');
  if (!listEl || !badgeEl) return;

  badgeEl.textContent = String(section.notes.length);

  const legendHtml =
    section.type === 'canto' && state.corpus.abbreviations.length
      ? `<div class="notes-legend"><strong>Сокращения:</strong> ${escapeHtml(state.corpus.abbreviations.join(' '))}</div>`
      : '';

  if (section.notes.length === 0) {
    listEl.innerHTML = `${legendHtml}<p class="notes-empty">К этому разделу примечания отсутствуют.</p>`;
    return;
  }

  const cardsHtml = section.notes
    .map((n, idx) => {
      const paragraphs = n.text
        .split('\n')
        .map((p) => `<p class="note-text">${formatNoteHtmlWithCrossRefs(p)}</p>`)
        .join('');
      const jumpBtn =
        section.type === 'canto'
          ? `<button type="button" class="note-jump-btn" data-jump-verse="${n.startVerse}">к ст. ${escapeHtml(n.verseLabel)} ↑</button>`
          : '';
      return `
        <div class="note-card" id="note-card-${idx}" data-note-idx="${idx}">
          <div class="note-ref-row">
            <span class="note-verse-ref">ст. ${escapeHtml(n.verseLabel)}</span>
            ${jumpBtn}
          </div>
          ${paragraphs}
        </div>
      `;
    })
    .join('');

  listEl.innerHTML = `${legendHtml}${cardsHtml}`;
}

function renderReaderSection(sectionId) {
  if (!state.corpus || !state.sectionById.has(sectionId)) return;
  const section = state.sectionById.get(sectionId);
  const idxInAll = state.corpus.sections.findIndex((s) => s.id === sectionId);
  const prevSec = idxInAll > 0 ? state.corpus.sections[idxInAll - 1] : null;
  const nextSec = idxInAll < state.corpus.sections.length - 1 ? state.corpus.sections[idxInAll + 1] : null;

  const breadcrumb = document.getElementById('reader-breadcrumb');
  if (breadcrumb) {
    breadcrumb.textContent =
      section.type === 'preface'
        ? 'Предисловие К. Державина'
        : `${section.canticaTitle} · Песнь ${section.romanNum}`;
  }

  const col = document.getElementById('reading-column');
  if (!col) return;

  const kicker =
    section.type === 'preface'
      ? 'ВСТУПИТЕЛЬНАЯ СТАТЬЯ · К. ДЕРЖАВИН'
      : `КАНТИКА ${CANTICA_META[section.canticaId].romanNum} · ${section.canticaTitle.toUpperCase()} · ${section.verseCount} СТ.`;

  let contentHtml = '';
  if (section.type === 'preface') {
    let firstParaRendered = false;
    const blocksHtml = section.blocks
      .map((blk) => {
        if (blk.type === 'quote') {
          const lines = blk.lines.map((l) => `<span class="prose-quote-line">${escapeHtml(l)}</span>`).join('');
          const ref = blk.ref ? `<span class="prose-quote-ref">${escapeHtml(blk.ref)}</span>` : '';
          return `<blockquote class="prose-quote">${lines}${ref}</blockquote>`;
        }
        const cls = !firstParaRendered ? 'prose-paragraph is-dropcap' : 'prose-paragraph';
        firstParaRendered = true;
        const escaped = escapeHtml(blk.text).replace(
          /\[\[FN:(\d+)\]\]/g,
          (_, num) =>
            `<button type="button" class="note-anchor-btn" data-focus-note="${Number(num) - 1}">[прим. ${num}]</button>`
        );
        return `<p class="${cls}">${escaped}</p>`;
      })
      .join('');
    contentHtml = `<div class="prose-body">${blocksHtml}</div>`;
  } else {
    const noteMap = buildVerseNoteMap(section.notes);
    const stanzasHtml = section.stanzas
      .map((stanza, sIdx) => {
        const rowsHtml = stanza
          .map((line) => {
            const noteRefs = noteMap.get(line.num) || [];
            const anchors = noteRefs
              .map(
                (nr) =>
                  `<button type="button" class="note-anchor-btn" data-focus-note="${nr.noteIdx}" title="Примечание к стиху ${escapeHtml(nr.label)}">[прим. ${escapeHtml(nr.label)}]</button>`
              )
              .join('');
            return `
              <div class="verse-row" id="verse-${line.num}" data-verse-num="${line.num}">
                <span class="verse-num">${line.displayNum !== null ? line.displayNum : ''}</span>
                <span class="verse-text">${escapeHtml(line.text)}${anchors}</span>
              </div>
            `;
          })
          .join('');
        return `<div class="terzina" data-stanza-idx="${sIdx}">${rowsHtml}</div>`;
      })
      .join('');
    contentHtml = `<div class="poem-body">${stanzasHtml}</div>`;
  }

  const prevHtml = prevSec
    ? `<button type="button" class="canto-nav-btn is-prev" data-open-section="${prevSec.id}">
         <span class="canto-nav-dir">← Предыдущая</span>
         <span class="canto-nav-name">${prevSec.type === 'preface' ? 'Предисловие' : `${prevSec.canticaTitle} · ${prevSec.romanNum}`}</span>
       </button>`
    : '<div></div>';

  const nextHtml = nextSec
    ? `<button type="button" class="canto-nav-btn is-next" data-open-section="${nextSec.id}">
         <span class="canto-nav-dir">Следующая →</span>
         <span class="canto-nav-name">${nextSec.canticaTitle} · ${nextSec.romanNum}</span>
       </button>`
    : '';

  col.innerHTML = `
    <header class="canto-header">
      <p class="canto-kicker">${escapeHtml(kicker)}</p>
      <h1 class="canto-title">${escapeHtml(section.title)}</h1>
      ${section.argument ? `<p class="canto-argument">${escapeHtml(section.argument)}</p>` : ''}
    </header>
    ${contentHtml}
    <nav class="canto-footer-nav" aria-label="Переход между песнями">
      ${prevHtml}
      ${nextHtml}
    </nav>
  `;

  renderNotesMargin(section);
  renderReaderToc();
  updateReadProgressUI();

  // Scroll active TOC item into view smoothly
  const activeTocBtn = document.querySelector('#reader-toc-list .toc-item.is-active');
  if (activeTocBtn) {
    activeTocBtn.scrollIntoView({ block: 'nearest' });
  }

  // Handle pending deep-link highlights (from search or cross-reference)
  if (state.pendingHighlightVerse) {
    const targetVerse = state.pendingHighlightVerse;
    state.pendingHighlightVerse = null;
    requestAnimationFrame(() => highlightAndScrollVerse(targetVerse));
  }
  if (state.pendingHighlightNoteIndex !== null) {
    const targetNote = state.pendingHighlightNoteIndex;
    state.pendingHighlightNoteIndex = null;
    requestAnimationFrame(() => highlightAndScrollNote(targetNote));
  }
}

function highlightAndScrollVerse(verseNum) {
  const row = document.getElementById(`verse-${verseNum}`);
  if (!row) return;
  row.classList.add('is-highlighted-line');
  row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => row.classList.remove('is-highlighted-line'), 2600);
}

function highlightAndScrollNote(noteIdx) {
  setNotesPanelOpen(true);
  const card = document.getElementById(`note-card-${noteIdx}`);
  if (!card) return;
  document.querySelectorAll('.note-card.is-highlighted').forEach((el) => el.classList.remove('is-highlighted'));
  card.classList.add('is-highlighted');
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => card.classList.remove('is-highlighted'), 2800);
}

function setNotesPanelOpen(open) {
  state.notesOpen = open;
  const layout = document.querySelector('.reader-layout');
  const toggleBtn = document.getElementById('toggle-notes-panel');
  if (layout) layout.classList.toggle('is-notes-collapsed', !open);
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.classList.toggle('is-active', open);
  }
}

function closeTocDrawer() {
  const toc = document.getElementById('reader-toc');
  const btn = document.getElementById('toggle-toc-drawer');
  if (toc) toc.classList.remove('is-open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// =========================================================
// RENDERING: FULL INDEX VIEW (100 CANTOS)
// =========================================================
function renderFullIndex() {
  if (!state.corpus) return;
  const container = document.getElementById('full-index-container');
  if (!container) return;

  const filter = state.indexFilter;
  const blocks = [];

  if (filter === 'all') {
    const p = state.corpus.preface;
    blocks.push(`
      <div class="index-cantica-block">
        <h2 class="index-cantica-heading">Вступительная статья</h2>
        <div class="index-rows">
          <button type="button" class="index-row" data-open-section="${p.id}">
            <span class="index-row-code">ВВЕД.</span>
            <span class="index-row-title">Предисловие</span>
            <span class="index-row-arg">${escapeHtml(p.argument)}</span>
            <span class="index-row-meta">${p.notes.length} прим.</span>
          </button>
        </div>
      </div>
    `);
  }

  for (const cid of ['inferno', 'purgatorio', 'paradiso']) {
    if (filter !== 'all' && filter !== cid) continue;
    const meta = CANTICA_META[cid];
    const cantos = state.corpus.cantos.filter((c) => c.canticaId === cid);
    const rows = cantos
      .map(
        (c) => `
        <button type="button" class="index-row" data-open-section="${c.id}">
          <span class="index-row-code">${meta.shortCode} ${c.romanNum}</span>
          <span class="index-row-title">${escapeHtml(c.title)}</span>
          <span class="index-row-arg">${escapeHtml(c.argument || '—')}</span>
          <span class="index-row-meta">${c.verseCount} ст. · ${c.notes.length} прим.</span>
        </button>
      `
      )
      .join('');

    blocks.push(`
      <div class="index-cantica-block">
        <h2 class="index-cantica-heading">Кантика ${meta.romanNum} · ${meta.title}</h2>
        <div class="index-rows">${rows}</div>
      </div>
    `);
  }

  container.innerHTML = blocks.join('');
}

// =========================================================
// RENDERING: INTERACTIVE COSMOLOGY ATLAS
// =========================================================
function buildCosmologySvg(realm, activeLevelId) {
  const levels = COSMOLOGY_DATA[realm].levels;

  if (realm === 'inferno') {
    // Inverted 10-band architectural funnel
    const bands = levels
      .map((lvl, idx) => {
        const y1 = 24 + idx * 34;
        const y2 = y1 + 30;
        const inset1 = idx * 13;
        const inset2 = (idx + 1) * 13;
        const xL1 = 26 + inset1;
        const xR1 = 334 - inset1;
        const xL2 = 26 + inset2;
        const xR2 = 334 - inset2;
        const isActive = lvl.id === activeLevelId;
        return `
          <g class="cosmo-zone ${isActive ? 'is-active' : ''}" data-cosmo-level="${lvl.id}">
            <polygon
              points="${xL1},${y1} ${xR1},${y1} ${xR2},${y2} ${xL2},${y2}"
              fill="${isActive ? 'var(--accent-soft)' : 'transparent'}"
              stroke="${isActive ? 'var(--accent)' : 'currentColor'}"
              stroke-opacity="${isActive ? '1' : '0.42'}"
              stroke-width="${isActive ? '1.5' : '1'}"
            />
            <text x="180" y="${y1 + 19}" text-anchor="middle" class="svg-label">
              ${escapeHtml(idx === 0 ? 'ПРЕДДВЕРИЕ' : `КРУГ ${toRoman(idx)}`)}
            </text>
          </g>
        `;
      })
      .join('');

    return `
      <svg class="cosmo-svg" viewBox="0 0 360 390" fill="none" role="img" aria-label="Схема девяти кругов Ада">
        <rect x="8" y="8" width="344" height="374" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" />
        ${bands}
        <text x="180" y="374" text-anchor="middle" class="svg-label">ЦЕНТР ЗЕМЛИ · ЛЮЦИФЕР</text>
      </svg>
    `;
  }

  if (realm === 'purgatorio') {
    // Stepped sacred mountain from bottom (shore) to top (Earthly Paradise)
    const total = levels.length;
    const bands = levels
      .map((lvl, idx) => {
        // idx 0 at bottom, idx 8 at summit
        const yBottom = 352 - idx * 35;
        const yTop = yBottom - 31;
        const halfWBottom = 148 - idx * 14;
        const halfWTop = 148 - (idx + 1) * 14;
        const isActive = lvl.id === activeLevelId;
        const label =
          idx === 0 ? 'ПРЕДЧИСТИЛИЩЕ' : idx === total - 1 ? 'ЗЕМНОЙ РАЙ' : `УСТУП ${toRoman(idx)}`;
        return `
          <g class="cosmo-zone ${isActive ? 'is-active' : ''}" data-cosmo-level="${lvl.id}">
            <polygon
              points="${180 - halfWTop},${yTop} ${180 + halfWTop},${yTop} ${180 + halfWBottom},${yBottom} ${180 - halfWBottom},${yBottom}"
              fill="${isActive ? 'var(--accent-soft)' : 'transparent'}"
              stroke="${isActive ? 'var(--accent)' : 'currentColor'}"
              stroke-opacity="${isActive ? '1' : '0.42'}"
              stroke-width="${isActive ? '1.5' : '1'}"
            />
            <text x="180" y="${yTop + 19}" text-anchor="middle" class="svg-label">${label}</text>
          </g>
        `;
      })
      .join('');

    return `
      <svg class="cosmo-svg" viewBox="0 0 360 390" fill="none" role="img" aria-label="Схема горы Чистилища">
        <rect x="8" y="8" width="344" height="374" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" />
        ${bands}
        <line x1="24" y1="358" x2="336" y2="358" stroke="currentColor" stroke-opacity="0.35" stroke-width="1" />
        <text x="180" y="374" text-anchor="middle" class="svg-label">ОКЕАН ЮЖНОГО ПОЛУШАРИЯ</text>
      </svg>
    `;
  }

  // Paradiso: 10 concentric spheres (outermost Empyrean -> inward or Earth at center)
  // Draw from outermost (idx 9: Empyrean) inward so inner rings sit cleanly on top for hit testing
  const rings = [...levels]
    .reverse()
    .map((lvl, revIdx) => {
      const idx = levels.length - 1 - revIdx; // 9 down to 0
      const r = 24 + idx * 14;
      const isActive = lvl.id === activeLevelId;
      return `
        <g class="cosmo-zone ${isActive ? 'is-active' : ''}" data-cosmo-level="${lvl.id}">
          <circle
            cx="180"
            cy="192"
            r="${r}"
            fill="${isActive ? 'var(--accent-soft)' : 'var(--surface)'}"
            stroke="${isActive ? 'var(--accent)' : 'currentColor'}"
            stroke-opacity="${isActive ? '1' : '0.4'}"
            stroke-width="${isActive ? '1.6' : '0.9'}"
          />
        </g>
      `;
    })
    .join('');

  return `
    <svg class="cosmo-svg" viewBox="0 0 360 390" fill="none" role="img" aria-label="Схема десяти небес Рая">
      <rect x="8" y="8" width="344" height="374" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" />
      ${rings}
      <circle cx="180" cy="192" r="7" fill="var(--accent)" />
      <text x="180" y="28" text-anchor="middle" class="svg-label">ЭМПИРЕЙ · РАЙСКАЯ РОЗА (X)</text>
      <text x="180" y="372" text-anchor="middle" class="svg-label">ЗЕМЛЯ В ЦЕНТРЕ · СФЕРЫ I–IX</text>
    </svg>
  `;
}

function renderCosmologyView() {
  const realm = state.cosmoRealm;
  const data = COSMOLOGY_DATA[realm];
  if (!data) return;

  if (!data.levels.some((l) => l.id === state.cosmoActiveLevelId)) {
    state.cosmoActiveLevelId = data.levels[0].id;
  }

  document.querySelectorAll('[data-cosmo-realm]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.cosmoRealm === realm);
  });

  const stage = document.getElementById('cosmology-svg-stage');
  const titleEl = document.getElementById('cosmo-realm-title');
  const descEl = document.getElementById('cosmo-realm-desc');
  const listEl = document.getElementById('cosmo-levels-list');

  if (stage) stage.innerHTML = buildCosmologySvg(realm, state.cosmoActiveLevelId);
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.description;
  if (listEl) {
    listEl.innerHTML = data.levels
      .map((lvl) => {
        const isActive = lvl.id === state.cosmoActiveLevelId ? 'is-active' : '';
        return `
          <button
            type="button"
            class="cosmo-level-item ${isActive}"
            data-cosmo-level="${lvl.id}"
            data-open-section="${lvl.cantica}-${lvl.canto}"
          >
            <div>
              <div class="cosmo-level-name">${escapeHtml(lvl.name)}</div>
              <div class="cosmo-level-sub">${escapeHtml(lvl.sub)}</div>
            </div>
            <span class="cosmo-level-canto">Песнь ${toRoman(lvl.canto)} →</span>
          </button>
        `;
      })
      .join('');
  }
}

// =========================================================
// SEARCH MODAL & FULL-TEXT INDEX
// =========================================================
function openSearchModal() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('archive-search-input');
  if (!modal) return;
  modal.hidden = false;
  if (input) {
    input.focus();
    input.select();
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) modal.hidden = true;
}

function highlightQuerySafe(text, query) {
  const escaped = escapeHtml(text);
  const safeQuery = escapeHtml(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!safeQuery) return escaped;
  return escaped.replace(new RegExp(`(${safeQuery})`, 'gi'), '<mark>$1</mark>');
}

function runArchiveSearch() {
  const input = document.getElementById('archive-search-input');
  const scopeEl = document.getElementById('archive-search-scope');
  const metaEl = document.getElementById('search-meta-bar');
  const resultsEl = document.getElementById('search-results');
  if (!input || !scopeEl || !metaEl || !resultsEl || !state.corpus) return;

  const q = input.value.trim();
  const scope = scopeEl.value;

  if (q.length < 2) {
    metaEl.textContent = 'Введите минимум 2 символа для поиска по всем 100 песням и комментариям.';
    resultsEl.innerHTML = '';
    return;
  }

  const qLower = q.toLowerCase();
  const hits = [];
  const MAX_HITS = 80;

  if (scope === 'all' || scope === 'preface') {
    const p = state.corpus.preface;
    p.blocks.forEach((blk) => {
      if (hits.length >= MAX_HITS) return;
      const txt = blk.type === 'quote' ? blk.lines.join(' ') : blk.text.replace(/\[\[FN:\d+\]\]/g, '');
      if (txt.toLowerCase().includes(qLower)) {
        hits.push({
          sectionId: p.id,
          cite: 'Предисловие К. Державина',
          snippet: txt.length > 210 ? `${txt.slice(0, 210)}…` : txt,
        });
      }
    });
  }

  for (const canto of state.corpus.cantos) {
    if (hits.length >= MAX_HITS) break;

    if (scope === 'all' || scope === 'verses') {
      if (canto.argument && canto.argument.toLowerCase().includes(qLower)) {
        hits.push({
          sectionId: canto.id,
          cite: `${canto.canticaTitle} · Песнь ${canto.romanNum} · Содержание`,
          snippet: canto.argument,
        });
      }
      for (const stanza of canto.stanzas) {
        if (hits.length >= MAX_HITS) break;
        for (const line of stanza) {
          if (line.text.toLowerCase().includes(qLower)) {
            hits.push({
              sectionId: canto.id,
              verse: line.num,
              cite: `${canto.canticaTitle} · Песнь ${canto.romanNum} · ст. ${line.num}`,
              snippet: stanza.map((s) => s.text).join(' / '),
            });
            break;
          }
        }
      }
    }

    if ((scope === 'all' || scope === 'notes') && hits.length < MAX_HITS) {
      canto.notes.forEach((note, nIdx) => {
        if (hits.length >= MAX_HITS) return;
        if (note.text.toLowerCase().includes(qLower)) {
          hits.push({
            sectionId: canto.id,
            noteIdx: nIdx,
            cite: `${canto.canticaTitle} · Песнь ${canto.romanNum} · Примечание к ст. ${note.verseLabel}`,
            snippet: note.text.length > 220 ? `${note.text.slice(0, 220)}…` : note.text,
          });
        }
      });
    }
  }

  metaEl.textContent =
    hits.length >= MAX_HITS
      ? `Показаны первые ${MAX_HITS} совпадений по запросу «${q}»`
      : `Найдено совпадений: ${hits.length}`;

  if (hits.length === 0) {
    resultsEl.innerHTML =
      '<div class="search-hit"><div class="search-hit-text">Ничего не найдено. Попробуйте изменить запрос или область поиска.</div></div>';
    return;
  }

  resultsEl.innerHTML = hits
    .map(
      (h) => `
      <button
        type="button"
        class="search-hit"
        data-search-jump="${h.sectionId}"
        ${h.verse ? `data-jump-v="${h.verse}"` : ''}
        ${typeof h.noteIdx === 'number' ? `data-jump-n="${h.noteIdx}"` : ''}
      >
        <div class="search-hit-cite">${escapeHtml(h.cite)}</div>
        <div class="search-hit-text">${highlightQuerySafe(h.snippet, q)}</div>
      </button>
    `
    )
    .join('');
}

// =========================================================
// EVENT WIRING & BOOTSTRAP
// =========================================================
function updateScrollProgress() {
  const bar = document.getElementById('reading-progress-bar');
  if (!bar || state.activeView !== 'reader') return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  bar.style.width = `${pct.toFixed(1)}%`;
}

function bindEvents() {
  // Delegated click handler
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      navigateToView(navBtn.getAttribute('data-nav'));
      return;
    }

    const openSecBtn = target.closest('[data-open-section]');
    if (openSecBtn) {
      openSectionInReader(openSecBtn.getAttribute('data-open-section'));
      return;
    }

    const themeBtn = target.closest('[data-set-theme]');
    if (themeBtn) {
      applyTheme(themeBtn.getAttribute('data-set-theme'));
      return;
    }

    if (target.closest('[data-open-search]')) {
      openSearchModal();
      return;
    }

    const tocTab = target.closest('[data-toc-filter]');
    if (tocTab) {
      state.tocFilter = tocTab.getAttribute('data-toc-filter');
      document.querySelectorAll('[data-toc-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === tocTab);
      });
      renderReaderToc();
      return;
    }

    const indexFilterBtn = target.closest('[data-index-filter]');
    if (indexFilterBtn) {
      state.indexFilter = indexFilterBtn.getAttribute('data-index-filter');
      document.querySelectorAll('[data-index-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === indexFilterBtn);
      });
      renderFullIndex();
      return;
    }

    const cosmoRealmBtn = target.closest('[data-cosmo-realm]');
    if (cosmoRealmBtn) {
      state.cosmoRealm = cosmoRealmBtn.getAttribute('data-cosmo-realm');
      renderCosmologyView();
      syncHash();
      return;
    }

    const cosmoLevelEl = target.closest('[data-cosmo-level]');
    if (cosmoLevelEl && !cosmoLevelEl.hasAttribute('data-open-section')) {
      state.cosmoActiveLevelId = cosmoLevelEl.getAttribute('data-cosmo-level');
      renderCosmologyView();
      return;
    }

    const focusNoteBtn = target.closest('[data-focus-note]');
    if (focusNoteBtn) {
      highlightAndScrollNote(Number(focusNoteBtn.getAttribute('data-focus-note')));
      return;
    }

    const jumpVerseBtn = target.closest('[data-jump-verse]');
    if (jumpVerseBtn) {
      highlightAndScrollVerse(Number(jumpVerseBtn.getAttribute('data-jump-verse')));
      return;
    }

    const xrefBtn = target.closest('[data-xref-section]');
    if (xrefBtn) {
      const secId = xrefBtn.getAttribute('data-xref-section');
      const v = xrefBtn.getAttribute('data-xref-verse');
      openSectionInReader(secId, { verse: v ? Number(v) : null });
      return;
    }

    const searchJumpBtn = target.closest('[data-search-jump]');
    if (searchJumpBtn) {
      const secId = searchJumpBtn.getAttribute('data-search-jump');
      const v = searchJumpBtn.getAttribute('data-jump-v');
      const n = searchJumpBtn.getAttribute('data-jump-n');
      closeSearchModal();
      openSectionInReader(secId, {
        verse: v ? Number(v) : null,
        noteIdx: n !== null ? Number(n) : null,
      });
    }
  });

  // Static buttons
  document.getElementById('btn-start-reading')?.addEventListener('click', () => {
    openSectionInReader('inferno-1');
  });

  document.getElementById('btn-continue-reading')?.addEventListener('click', () => {
    const bookmarkId = localStorage.getItem(STORAGE_KEYS.bookmark);
    openSectionInReader(bookmarkId || 'inferno-1');
  });

  document.getElementById('font-dec')?.addEventListener('click', () => {
    applyFontSize(state.fontSize - 1);
  });

  document.getElementById('font-inc')?.addEventListener('click', () => {
    applyFontSize(state.fontSize + 1);
  });

  document.getElementById('btn-toggle-read')?.addEventListener('click', () => {
    const id = state.activeSectionId;
    if (state.readIds.has(id)) {
      state.readIds.delete(id);
    } else {
      state.readIds.add(id);
    }
    localStorage.setItem(STORAGE_KEYS.readIds, JSON.stringify(Array.from(state.readIds)));
    updateReadProgressUI();
    renderReaderToc();
    renderDossier();
  });

  document.getElementById('toggle-notes-panel')?.addEventListener('click', () => {
    setNotesPanelOpen(!state.notesOpen);
  });
  document.getElementById('close-notes-panel')?.addEventListener('click', () => {
    setNotesPanelOpen(false);
  });

  document.getElementById('toggle-toc-drawer')?.addEventListener('click', () => {
    const toc = document.getElementById('reader-toc');
    const btn = document.getElementById('toggle-toc-drawer');
    if (!toc) return;
    const isOpen = toc.classList.toggle('is-open');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
  });
  document.getElementById('close-toc-drawer')?.addEventListener('click', closeTocDrawer);

  // Search modal listeners
  document.getElementById('close-search-modal')?.addEventListener('click', closeSearchModal);
  document.getElementById('search-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeSearchModal();
  });
  document.getElementById('archive-search-input')?.addEventListener('input', runArchiveSearch);
  document.getElementById('archive-search-scope')?.addEventListener('change', runArchiveSearch);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeSearchModal();
      closeTocDrawer();
    }
  });

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
}

function restoreFromHash() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) {
    navigateToView('dossier');
    return;
  }
  const parts = hash.split('/');
  if (parts[0] === 'reader' && parts[1] && state.sectionById.has(parts[1])) {
    openSectionInReader(parts[1]);
  } else if (parts[0] === 'index') {
    navigateToView('index');
  } else if (parts[0] === 'cosmology') {
    if (parts[1] && COSMOLOGY_DATA[parts[1]]) {
      state.cosmoRealm = parts[1];
    }
    navigateToView('cosmology');
  } else {
    navigateToView('dossier');
  }
}

async function initApp() {
  loadPreferences();
  bindEvents();

  if (window.innerWidth <= 1160) {
    setNotesPanelOpen(false);
  }

  try {
    const response = await fetch(SOURCE_TEXT_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const buffer = await response.arrayBuffer();
    const rawText = decodeTextBuffer(buffer);
    const corpus = parseDivineComedy(rawText);

    state.corpus = corpus;
    state.sectionById = new Map(corpus.sections.map((s) => [s.id, s]));

    renderDossier();
    renderReaderToc();
    restoreFromHash();
  } catch (err) {
    const loadingEl = document.getElementById('reader-loading');
    if (loadingEl) {
      loadingEl.textContent = 'Не удалось загрузить архивный текст произведения.';
    }
    const statsEl = document.getElementById('corpus-stats');
    if (statsEl) {
      statsEl.textContent = 'Ошибка загрузки файла';
    }
    console.error('Archive load error:', err);
  }
}

initApp();
