import { createCn } from "cn/config"

/**
 * Class merging that knows the Quantix type scale (globals.css @utility text-*). Without this, a
 * custom size like `text-h3` is mistaken for a color and dropped when merged with `text-fg`.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "h1", "h2", "h3", "h4", "body-lg", "body", "body-sm", "metric", "label", "meta"] },
      ],
    },
  },
})
