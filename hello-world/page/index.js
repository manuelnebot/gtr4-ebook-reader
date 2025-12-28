import { createWidget, widget, align, text_style } from '@zos/ui'

Page({
    build() {
        console.log('page build invoked')
        createWidget(widget.TEXT, {
            x: 0,
            y: 0,
            w: 466,
            h: 466,
            color: 0xffffff,
            text: 'Hello World\nAPI 3.5',
            text_size: 40,
            align_h: align.CENTER_H,
            align_v: align.CENTER_V,
        })
    },
    onInit() {
        console.log('page onInit invoked')
    },
    onDestroy() {
        console.log('page onDestroy invoked')
    },
})
