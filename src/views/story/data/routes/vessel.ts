// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'ping_1',
  nodes: {
    ping_1: {
      kind: 'narration',
      scene: 'teahouse',
      chapter: '第一章 · 入局 · 珍宝阁',
      text: '安谧边境，珍宝阁内香囊盈架，铜铃随门帘轻晃。你摇着古董团扇，把今日收来的各路消息分门别类——有真有假，价钱各异。宝石单眼镜后的目光扫过门外，一道熟悉的身影掀帘而入。',
      next: 'ping_2',
    },
    ping_2: {
      kind: 'dialogue',
      scene: 'teahouse',
      speaker: 'banner',
      mood: 'cold',
      text: '（谋士旗在你对面落座，指尖敲了敲桌面）昨日我交给你的那份边军布防，转头就出现在西市另一位客人案上。你倒是把我的情报，卖得很痛快。',
      options: [
        {
          text: '笑着把一份新情报抛过去抵账：“这份抵你那份，如何？”',
          next: 'ping_3',
        },
        {
          text: '不急辩解，先反问他：“这次你要买的，又是哪一路消息？”',
          next: 'ping_3',
        },
        {
          text: '搪塞旗，转而先探听提艾海防近来的动向',
          next: 'ping_3',
        },
      ],
    },
    ping_3: {
      kind: 'narration',
      scene: 'border',
      chapter: '第二章 · 波澜 · 关道风声',
      text: '三日后，边境风声骤紧。你经手的几条消息不知走漏了哪一环，竟牵动安谧与提艾两边的眼线。商队在关口被截查，你夹在两方之间，每一句话都可能成把柄。夜里，长公主府的密令悄悄送到你手上。',
      next: 'ping_4',
    },
    ping_4: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'sovereign',
      mood: 'cold',
      text: '（霸倚在案前，长剑在侧，声音不高）瓶，你替我做过的事，我都记着。如今外头查得紧，你那条明面上和旗往来的路，还走不走得下去，自己掂量。我只要结果。',
      options: [
        {
          text: '应下继续为她盯紧旗与伞',
          next: 'ping_5',
        },
        {
          text: '讨价还价，先求一条安全脱身的商路',
          next: 'ping_5',
        },
        {
          text: '含糊其辞，两面都不得罪',
          next: 'ping_5',
        },
      ],
    },
    ping_5: {
      kind: 'narration',
      scene: 'teahouse',
      chapter: '第三章 · 定局 · 恩债分明',
      text: '风波渐息，你重新坐回珍宝阁案后。旗看穿你两头周旋，却不点破；霸的恩情压在心头，边境商路又牵连着提艾眼线。这一回，你要把自己这枚棋子，落在谁的棋盘上。',
      next: 'ping_6',
    },
    ping_6: {
      kind: 'dialogue',
      scene: 'teahouse',
      speaker: 'banner',
      mood: 'cold',
      text: '（旗收起身畔残棋，抬眼看你）情报一道，人心一颗。你到底替谁跑腿，我心里有数。今日你给句准话，日后便不必再来回兜圈子。',
      options: [
        {
          text: '把旗递来的半真半假情报转手送入长公主府',
          next: 'end_ping_a',
        },
        {
          text: '还清欠霸的恩情，此后只为自己买卖消息',
          next: 'end_ping_b',
        },
        {
          text: '抽身退向边境商路，做个谁都摸不透的孤商',
          next: 'end_ping_c',
        },
      ],
    },
    end_ping_a: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 假戏真做】\n你把旗递来的情报转手送入长公主府。旗明知你在两头周旋，却仍由着你——他知道你最终要还的那笔恩情，记在霸名下。边境风声渐紧，你这枚游走黑白之间的棋子，反而成了两方都不敢轻动的人。',
    },
    end_ping_b: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 恩债难偿】\n你回到长公主府复命。霸只淡淡看你一眼：“你替我做的事，不必日日挂在嘴上。”可你心里清楚，那日若不是她出手相救，你早已成了边境无名尸。情债比情报更难还，你只能继续替她盯着旗，也盯着伞。',
    },
    end_ping_c: {
      kind: 'ending',
      scene: 'border',
      text: '【结局 · 边境孤商】\n你凭着三寸不烂之舌从关卡脱身，也因此被海防列入重点盘查名册。商路收窄，情报网反而向江湖与提艾民间延展。你摇着团扇继续走南闯北，真假消息经你之手，再无人能辨全貌。',
    },
  },
}
