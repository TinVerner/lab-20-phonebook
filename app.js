const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const fs = require('fs/promises');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'phonebook.json');
const PHONE_REGEX = /^\+375\d{9}$/;

function normalizePhone(value) {
  const trimmed = (value || '').trim();
  if (/^375\d{9}$/.test(trimmed)) {
    return `+${trimmed}`;
  }
  return trimmed;
}

function isValidPhone(phone) {
  return PHONE_REGEX.test(phone);
}

function parseEntryBody(body) {
  const name = (body.name || '').trim();
  const phone = normalizePhone(body.phone);

  if (!name || !isValidPhone(phone)) {
    return null;
  }

  return { name, phone };
}

function enrichEntries(entries) {
  return entries.map((entry) => ({
    ...entry,
    line: `${entry.name} — ${entry.phone}`
  }));
}

async function readPhonebook() {
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  const data = JSON.parse(raw);

  data.entries = data.entries.map((entry) => {
    if (entry.name && entry.phone) {
      return entry;
    }

    if (entry.line) {
      const phoneMatch = entry.line.match(/(\+375\d{9})/);
      const name = entry.line.replace(/\s*—?\s*(\+375\d{9}).*$/, '').replace(/,\s*тел\..*$/, '').trim();
      return {
        id: entry.id,
        name: name || entry.line,
        phone: phoneMatch ? phoneMatch[1] : '+375000000000'
      };
    }

    return entry;
  });

  return data;
}

async function writePhonebook(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function renderIndex(res, data, extra = {}) {
  res.render('index', {
    title: 'Телефонный справочник',
    entries: enrichEntries(data.entries),
    rowsDisabled: false,
    showAddLink: true,
    ...extra
  });
}

app.engine(
  'hbs',
  engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'views', 'partials'),
    helpers: {
      refuseButton() {
        return '<a class="btn btn-refuse" href="/">Отказаться</a>';
      }
    }
  })
);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res, next) => {
  try {
    const data = await readPhonebook();
    renderIndex(res, data);
  } catch (err) {
    next(err);
  }
});

app.get('/Add', async (req, res, next) => {
  try {
    const data = await readPhonebook();
    res.render('add', {
      title: 'Добавление записи',
      entries: enrichEntries(data.entries),
      rowsDisabled: true,
      phonePattern: '\\+375[0-9]{9}',
      phonePlaceholder: '+375334567890'
    });
  } catch (err) {
    next(err);
  }
});

app.get('/Update', async (req, res, next) => {
  try {
    const id = Number(req.query.id);
    const data = await readPhonebook();
    const entry = data.entries.find((item) => item.id === id);

    if (!entry) {
      return res.redirect('/');
    }

    res.render('update', {
      title: 'Изменение записи',
      entries: enrichEntries(data.entries),
      rowsDisabled: true,
      selectedId: entry.id,
      selectedName: entry.name,
      selectedPhone: entry.phone,
      phonePattern: '\\+375[0-9]{9}',
      phonePlaceholder: '+375334567890',
      useUpdateScript: true
    });
  } catch (err) {
    next(err);
  }
});

app.post('/Add', async (req, res, next) => {
  try {
    const parsed = parseEntryBody(req.body);
    if (!parsed) {
      return res.redirect('/Add');
    }

    const data = await readPhonebook();
    data.entries.push({ id: data.nextId, ...parsed });
    data.nextId += 1;
    await writePhonebook(data);
    renderIndex(res, data);
  } catch (err) {
    next(err);
  }
});

app.post('/Update', async (req, res, next) => {
  try {
    const id = Number(req.body.id);
    const parsed = parseEntryBody(req.body);
    const data = await readPhonebook();
    const entry = data.entries.find((item) => item.id === id);

    if (!entry || !parsed) {
      return res.redirect(`/Update?id=${id}`);
    }

    entry.name = parsed.name;
    entry.phone = parsed.phone;
    await writePhonebook(data);
    renderIndex(res, data);
  } catch (err) {
    next(err);
  }
});

app.post('/Delete', async (req, res, next) => {
  try {
    const id = Number(req.body.id);
    const data = await readPhonebook();
    data.entries = data.entries.filter((item) => item.id !== id);
    await writePhonebook(data);
    renderIndex(res, data);
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Внутренняя ошибка сервера');
});

app.listen(PORT, () => {
  console.log(`Приложение 20-01: http://localhost:${PORT}`);
});
