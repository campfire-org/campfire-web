import enUS from './en-US.json'
import zhCN from './zh-CN.json'

for (const i in enUS) {
  if (Object.hasOwnProperty.call(enUS, i)) {
    if (typeof zhCN[i] !== 'string') {
      zhCN[i] = enUS[i]
    }
  }
}

export default {
  'en-US': enUS,
  'zh-CN': zhCN,
}
