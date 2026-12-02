// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'gu_1',
  nodes: {
    gu_1: {
      kind: 'narration',
      scene: 'road',
      chapter: '第一章 · 入局 · 官道茶棚',
      text: '官道茶棚，斗笠压得低低。你刚捉弄完一名强占民田的员外，把贿银塞回被赶出门的农户手里。风从山道吹过，你拄着斗笠，正琢磨下一桩热闹往哪儿凑。身后忽然一阵拳风。',
      next: 'gu_2',
    },
    gu_2: {
      kind: 'dialogue',
      scene: 'road',
      speaker: 'swordsman',
      mood: 'angry',
      text: '（一拳风先到，剑横在你面前，怒目相向）光天化日，你这恶少又在欺压掌柜！——等等，认错人了。',
      options: [
        {
          text: '不打不相识，拉两人去路边酒楼喝一杯',
          next: 'gu_3',
        },
        {
          text: '勾起兴趣：那员外背后是哪一位王族？顺藤摸瓜去查',
          next: 'gu_3',
        },
        {
          text: '顺口打听：安谧宫里当年失踪的五王子，可有传闻',
          next: 'gu_3',
        },
      ],
    },
    gu_3: {
      kind: 'narration',
      scene: 'border',
      chapter: '第二章 · 波澜 · 仇家与旧闻',
      text: '虹在旁边噗嗤笑出声，你挑眉看热闹。你三两人结伴，一路行侠捉弄权贵，仇家也越结越多。酒肆茶坊里，你偶尔听见旁人提起早年宫中那位夭折的五王子，说者无心，你这听斗笠的却记下了。山道漫漫，身世这团雾，被你一点点拨开缝隙。',
      next: 'gu_4',
    },
    gu_4: {
      kind: 'dialogue',
      scene: 'teahouse',
      speaker: 'vessel',
      mood: 'cold',
      text: '（行商瓶摇扇从旁经过，听见“五王子”三字，单眼镜后目光一闪，却只抛来一句不痛不痒的话）公子问这个做什么？陈年旧事，知道得多，死得快。……你倒不像寻常游侠，身上那股底子，藏不住。',
      options: [
        {
          text: '笑一笑打岔，不追问她话里的意思',
          next: 'gu_5',
        },
        {
          text: '追着她问当年王宫旧事的细节',
          next: 'gu_5',
        },
        {
          text: '把疑问压下，先把眼前这趟热闹管完',
          next: 'gu_5',
        },
      ],
    },
    gu_5: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第三章 · 定局 · 斗笠故人',
      text: '顺着线索查到王府外缘，伞远远瞥来一眼，折扇在伞柄上轻轻一敲。那目光不像看寻常江湖客，倒像在认一个失散多年的故人。你摸了摸斗笠系带，江湖自在与王族血脉，第一次在你心里打了个照面。',
      next: 'gu_6',
    },
    gu_6: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'umbrella',
      mood: 'soft',
      text: '（伞含笑拱手，语气温和）这位游侠面生得很，却莫名让人觉得亲近。如不嫌弃，改日可到王府喝杯茶。朝中近来不太平，公子一个人在外行走，也多保重。',
      options: [
        {
          text: '与剑虹结伴闯江湖，身世暂且搁下',
          next: 'end_gu_a',
        },
        {
          text: '不露身份远远退开，查清自己来历再回来',
          next: 'end_gu_b',
        },
        {
          text: '记下瓶的闪躲，暗自立下回王族的心',
          next: 'end_gu_c',
        },
      ],
    },
    end_gu_a: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 江湖三人】\n你、剑、虹就此结伴。虹和你天马行空，一肚子教训坏人的鬼点子；剑每次黑脸抓人，抓着抓着连青楼伙计都跟他熟了。你四处游山玩水，爱凑热闹，搞砸了也不觉得是大事。至于身世——江湖虽远，你倒也不急着回去。',
    },
    end_gu_b: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 斗笠故人】\n伞那一眼让你心里埋下了疑影。你继续在江湖上闯荡，却开始刻意打听安谧宗室旧事。流落民间多年，你早已习惯游侠自在，可血脉里那点王族印记，终究不是一顶斗笠能遮住的。',
    },
    end_gu_c: {
      kind: 'ending',
      scene: 'border',
      text: '【结局 · 身世谜局】\n瓶的闪躲证实了你的来历并非寻常。你把斗笠压得更低，一边继续捉弄权贵，一边悄悄收集当年王子宫闱的线索。仇家虽多，你浑不在意；只是偶尔午夜酒醒，会想起自己究竟姓甚名谁。',
    },
  },
}
