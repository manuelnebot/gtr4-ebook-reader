# Zepp OS Development Reference (API 3.6 / GTR 4)

## 1. Environment & Tools
- **Node.js**: Required v16.0+. (Current: v18.x recommended)
- **Zeus CLI**: Build tool.
  - Install: `npm i @zeppos/zeus-cli -g`
  - Check version: `zeus -v`
- **Zepp OS Simulator**: Required for local testing.
  - Run simulator separately.
  - Download "Amazfit GTR 4" device definition inside the simulator.

## 2. Project Creation (CLI)
Create a new project using Zeus:
```bash
zeus create <project-name>
```
**Interactive Selections:**
1. Select **APP** (Mini Program).
2. Select **OS 3.0 API (and above)**.
3. Select **Empty** template (or Hello World if available, but we'll build from scratch).

## 3. Directory Structure
```text
project-root/
├── app.js              # App lifecycle logic
├── app.json            # Global configuration (targets, permissions, router)
├── assets/             # Images, fonts (e.g., assets/gtr4/image.png)
├── page/               # UI pages
│   ├── index.js        # Logic for the main page
│   └── index.view.js   # (Optional) UI layout definition
└── package.json        # NPM dependencies
```

## 4. Configuration (GTR 4 / API 3.6)
**`app.json`** critical settings for GTR 4:
```json
{
  "runtime": {
    "apiVersion": {
      "compatible": "3.6.0",
      "target": "3.6.0",
      "minVersion": "3.6.0"
    }
  },
  "targets": {
    "gtr4": {
      "module": {
        "designWidth": 466
      },
      "platforms": [
        { "name": "gtr4", "deviceSource": 7930112 },
        { "name": "gtr4", "deviceSource": 7930113 },
        { "name": "gtr4", "deviceSource": 7864577 }
      ]
    }
  }
}
```

## 5. Build & Run
- **Start Dev Server**:
  ```bash
  zeus dev
  ```
  *Note: Simulator must be running.*
- **Build Package (.zab verify)**:
  ```bash
  zeus build
  ```

## 6. Hello World Snippet (API 3.6)
**`page/index.js`**:
```javascript
import { createWidget, widget, align } from '@zeppos/ui';

Page({
  build() {
    createWidget(widget.TEXT, {
      x: 0,
      y: 0,
      w: 466,
      h: 466,
      color: 0xffffff,
      text: 'Hello World\nAPI 3.6',
      text_size: 40,
      align_h: align.CENTER_H,
      align_v: align.CENTER_V,
    });
  },
});
```
