# Sutura — контекст для работы с кодом

SPA на React + Vite + TypeScript. 3D-сцена — three.js через @react-three/fiber и drei, состояние — Zustand, стили — Tailwind, контент валидируется zod. Бэкенда нет.

## Как устроены данные

- `public/models/skull.glb` — сгенерированный файл, его собирает `npm run prepare-model` (`scripts/prepare-model/`). Скрипт скачивает STL костей из BodyParts3D в `.cache/`, переводит в систему координат сцены (Y вверх, лицо смотрит в +Z, единица — 10 см), упрощает, вычисляет полосы швов и сжимает meshopt. Нормали в файл не пишутся, их пересчитывает клиент.
- Каждый узел GLB назван стабильным id: `meshId` части кости (`os_parietale_dextrum`), id шва (`sutura_coronalis`) или `pointId` краниометрической точки (`landmark_bregma`). Эти же id используются в `src/features/atlas-content/config/*.json` и в сторе.
- Шов — отдельный меш: треугольники обеих костей, лежащие ближе `SUTURE_CONTACT_DISTANCE` к соседней кости, чуть сдвинутые наружу по нормали. Какие пары костей образуют шов, задаёт `SUTURE_BONE_PAIRS`.
- Точка — пустой узел GLB без геометрии. Скрипт ставит его в среднее самых внешних вершин, где все кости из `LANDMARK_BONES` сходятся ближе `LANDMARK_CONTACT_DISTANCE`. Клиент рисует на этом месте сферу и прячет её при разборке и в отрезанной части.
- Контент: `bones.json` — анатомические кости (названия la/en/ru/uk, описание ru/uk, соседи, части по сторонам, необязательные `references`), `sutures.json` — швы, `landmarks.json` — точки (парные разбиты на `points` по сторонам, как части костей). Сущность атласа — часть кости, шов или точка. Ссылки на Википедию, Radiopaedia и TeachMeAnatomy в карточке строятся из названий (`info-panel/config.ts`); в `references` вручную добавляется литература вроде учебника.

## Структура `src/`

- `app/` — каркас страницы и глобальные горячие клавиши.
- `shared/` — сторы (`useAtlasStore` — выбор, видимость, слои, язык; `useDissectionStore` — сечение и разборка), тексты интерфейса ru/uk, общие типы.
- `features/atlas-content` — контент и функции поиска по нему.
- `features/viewer` — 3D-сцена. Код вне канваса управляет камерой через `setCameraView` и `focusEntity` (они используют `sceneRegistry`).
- `features/structure-panel`, `features/info-panel`, `features/toolbar`, `features/dissection-panel` — панели интерфейса.
- `features/help` — подсказка первого запуска; факт закрытия хранится в `localStorage`.

## Сечения и разборка

- Сечение — одна плоскость отсечения three.js (`getSectionPlane`), общая для всех материалов; у рендерера включён `localClippingEnabled`. Raycast отсечение не учитывает, поэтому обработчики мыши сами отбрасывают попадания в отрезанную часть (`isPointClipped`).
- Разборка сдвигает каждую кость вдоль направления от центра черепа к центру кости; швы при разборке скрываются, потому что лежат на двух костях сразу.

## Публикация

- GitHub Pages (`.github/workflows/pages.yml`) отдаёт сайт из подпапки `/sutura/`, поэтому сборка там идёт с `--base=/sutura/`. Пути к файлам из `public/` строить через `import.meta.env.BASE_URL`.
- Cloudflare (`wrangler.jsonc`) отдаёт сборку из корня домена как статические ассеты Workers.
