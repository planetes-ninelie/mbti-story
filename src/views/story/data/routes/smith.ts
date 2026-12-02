// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'zuan_1',
  nodes: {
    zuan_1: {
      kind: 'narration',
      scene: 'armory',
      chapter: '第一章 · 入局 · 城南剑铺',
      text: '城南剑铺，炉火未熄，锤声余韵尚在。你右脸两道交叉刀疤被半边刘海遮住，正低头磨剑，沉默得像一块铁。铺中刀剑陈列，没人知道这间剑铺，是安谧城中最隐蔽的提艾刺探之所。',
      next: 'zuan_2',
    },
    zuan_2: {
      kind: 'dialogue',
      scene: 'armory',
      speaker: 'drummer',
      mood: 'calm',
      text: '（花魁锤从暗门入内，琵琶横抱，低声递来一份名单）今夜目标：弹劾兵部那位御史。老规矩，干净利落。……对了，铺门外还摸进来一个探子，是你自己处理，还是我引开？',
      options: [
        {
          text: '不动声色先灭口探子，一剑封喉，不留痕迹',
          next: 'zuan_3',
        },
        {
          text: '先与锤交换情报，核对名单后再动手',
          next: 'zuan_3',
        },
        {
          text: '推说剑未磨好，把今夜任务暂缓一夜',
          next: 'zuan_3',
        },
      ],
    },
    zuan_3: {
      kind: 'narration',
      scene: 'brothel',
      chapter: '第二章 · 波澜 · 暗线接头',
      text: '接连几夜，刺杀与接头在剑铺与画舫之间往返。来探底的探子被你一一识破除掉，锤在风月场中替你传回朝堂消息。你独来独往，话少而一针见血，无意义的事最讨厌做。两方势力都在借你这把暗刃，你却谁的情面都不欠。锤随口调侃，你只冷淡点头。',
      next: 'zuan_4',
    },
    zuan_4: {
      kind: 'dialogue',
      scene: 'brothel',
      speaker: 'drummer',
      mood: 'smile',
      text: '（锤拨了个琵琶音，与你逐条核对情报往来，桃花眼扫过你刀疤，随口调侃）那位质子画近来在安谧拉拢人心，上头的意思，往后咱们两个，或可替她铺路。你怎么看？',
      options: [
        {
          text: '确认情报无误，独自执行今夜刺杀',
          next: 'zuan_5',
        },
        {
          text: '应下日后效命质子画，暗线相护',
          next: 'zuan_5',
        },
        {
          text: '暂缓接头，先把眼前目标料理干净',
          next: 'zuan_5',
        },
      ],
    },
    zuan_5: {
      kind: 'narration',
      scene: 'armory',
      chapter: '第三章 · 定局 · 一剑封喉',
      text: '最终的目标已在掌握之中，剑铺炉火映着刃口寒光。你能动手绝不动口，出手便是必杀。同国的锤是你唯一交换情报的联络人，这安谧城中，你像一柄藏在剑铺里的暗刃，指向谁，谁便无声无息地倒下。',
      next: 'zuan_6',
    },
    zuan_6: {
      kind: 'dialogue',
      scene: 'armory',
      speaker: 'self',
      mood: 'cold',
      text: '（你把最后一剑磨利，抬眼看向暗门方向，声音极低）名单核对无误，今夜动手。多余的话不必说，明日铺里照常打铁，谁也别看出破绽。',
      options: [
        {
          text: '探子与目标先后伏诛，剑铺查不出痕迹',
          next: 'end_zuan_a',
        },
        {
          text: '与锤核对情报后分头行动，一同效命画',
          next: 'end_zuan_b',
        },
        {
          text: '嫌准备不足推迟任务，闭门磨剑再伺机',
          next: 'end_zuan_c',
        },
      ],
    },
    end_zuan_a: {
      kind: 'ending',
      scene: 'armory',
      text: '【结局 · 一剑封喉】\n探子与目标先后伏诛，剑铺上下查不出半点痕迹。你武功高强，能动手绝不动口，独来独往，话少而一针见血。同国的锤是你唯一交换情报的联络人；这安谧城中，你像一柄藏在剑铺里的暗刃，指向谁，谁便无声无息地倒下去。',
    },
    end_zuan_b: {
      kind: 'ending',
      scene: 'brothel',
      text: '【结局 · 暗线相护】\n你与锤核对情报后分头行动，今夜任务圆满。两人后来一同效命质子画，借她在安谧的身份铺开情报网。你依旧寡言，她依旧伶牙俐齿；剑铺与画舫之间，一条隐蔽的暗线，替画传回一桩桩朝堂消息。',
    },
    end_zuan_c: {
      kind: 'ending',
      scene: 'armory',
      text: '【结局 · 匠人底线】\n你推迟任务，只因为剑未磨利、准备不足。讨厌做无意义的事，是你的规矩；刺杀亦不例外。你闭门磨剑，把该传的情报留到次日。刺客的身份藏得极深，而这柄尚未出鞘的剑，比任何人都更有耐心。',
    },
  },
}
