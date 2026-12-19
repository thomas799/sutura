# Sutura — контекст для работы с кодом

SPA на React + Vite + TypeScript. 3D-сцена — three.js через @react-three/fiber и drei, состояние — Zustand, стили — Tailwind, контент валидируется zod. Бэкенда нет.

## Как устроены данные

- `public/models/skull.glb` — сгенерированный файл, его собирает `npm run prepare-model` (`scripts/prepare-model/`). Скрипт скачивает STL костей из BodyParts3D в `.cache/`, переводит в систему координат сцены (Y вверх, лицо смотрит в +Z, единица — 10 см), упрощает, вычисляет полосы швов и сжимает meshopt. Нормали в файл не пишутся, их пересчитывает клиент.
- Каждый узел GLB назван стабильным id: `meshId` части кости (`os_parietale_dextrum`) или id шва (`sutura_coronalis`). Эти же id используются в `src/features/atlas-content/config/*.json` и в сторе.
- Шов — отдельный меш: треугольники обеих костей, лежащие ближе `SUTURE_CONTACT_DISTANCE` к соседней кости, чуть сдвинутые наружу по нормали. Какие пары костей образуют шов, задаёт `SUTURE_BONE_PAIRS`.
- Контент: `bones.json` — анатомические кости (названия la/en/ru/uk, описание ru/uk, соседи, части по сторонам, необязательные `references`), `sutures.json` — швы. Сущность атласа — часть кости (меш) или шов. Ссылки на Википедию, Radiopaedia и TeachMeAnatomy в карточке строятся из названий (`info-panel/config.ts`); в `references` вручную добавляется литература вроде учебника.

## Структура `src/`

- `app/` — каркас страницы и глобальные горячие клавиши.
- `shared/` — сторы (`useAtlasStore` — выбор, видимость, слои, язык; `useDissectionStore` — сечение и разборка), тексты интерфейса ru/uk, общие типы.
- `features/atlas-content` — контент и функции поиска по нему.
- `features/viewer` — 3D-сцена. Код вне канваса управляет камерой через `setCameraView` и `focusEntity` (они используют `sceneRegistry`).
- `features/structure-panel`, `features/info-panel`, `features/toolbar`, `features/dissection-panel` — панели интерфейса.

## Сечения и разборка

- Сечение — одна плоскость отсечения three.js (`getSectionPlane`), общая для всех материалов; у рендерера включён `localClippingEnabled`. Raycast отсечение не учитывает, поэтому обработчики мыши сами отбрасывают попадания в отрезанную часть (`isPointClipped`).
- Разборка сдвигает каждую кость вдоль направления от центра черепа к центру кости; швы при разборке скрываются, потому что лежат на двух костях сразу.
