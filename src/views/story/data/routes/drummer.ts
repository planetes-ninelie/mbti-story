// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chui_1',
  nodes: {
    chui_1: {
      kind: 'narration',
      scene: 'brothel',
      chapter: '第一章 · 入局 · 画舫琵琶',
      text: '安谧最热闹的画舫之上，琵琶横抱。桃花眼勾人，眉眼明艳，座下宾客散尽，你拨了个响弦。琴棋书画你样样皆能，无人知晓这位名动安谧的花魁，是潜入都城的提艾间谍刺客。琵琶头拔出，便是双刀。',
      next: 'chui_2',
    },
    chui_2: {
      kind: 'dialogue',
      scene: 'brothel',
      speaker: 'self',
      mood: 'smile',
      text: '（剑铺钻从暗处现身，沉默地递来一份名册。你瞟见他脸上刀疤，拨弦的手不停）名单我看了。今夜要传回提艾的消息，卷进琵琶夹层，还是另走水路？……对了，今天有没有呆呆的美男可消遣？',
      options: [
        {
          text: '弹一曲助兴，用乐声掩护密信传递',
          next: 'chui_3',
        },
        {
          text: '直接把情报卷进琵琶夹层，速战速决',
          next: 'chui_3',
        },
        {
          text: '先打听有没有合心意的呆美男，再传情报',
          next: 'chui_3',
        },
      ],
    },
    chui_3: {
      kind: 'narration',
      scene: 'brothel',
      chapter: '第二章 · 波澜 · 风月耳目',
      text: '画舫往来皆是你的耳目，席间各人身份口风，你一杯酒间记了个遍。刺杀探查之事与钻一明一暗配合，情报顺着琵琶夹层悄悄送回提艾。你爱呆呆的美男，消遣归消遣，差事归差事，两样你分得清楚。你把名册卷紧，琵琶藏双刀，情报藏琵琶，这套法子你们用了多年，从未失手。质子画的势力，也在这时与你们接上了线。',
      next: 'chui_4',
    },
    chui_4: {
      kind: 'dialogue',
      scene: 'armory',
      speaker: 'smith',
      mood: 'cold',
      text: '（钻冷眼盯着，确认无误后点头）上头意思，往后你我效命质子画，借她在安谧的身份铺开路子。你这边风月场的消息，照常递过来。',
      options: [
        {
          text: '曲毕散场，连夜核对情报清单',
          next: 'chui_5',
        },
        {
          text: '收下琵琶夹层，次日接头送回提艾',
          next: 'chui_5',
        },
        {
          text: '周旋席间，顺便套取人士口风',
          next: 'chui_5',
        },
      ],
    },
    chui_5: {
      kind: 'narration',
      scene: 'brothel',
      chapter: '第三章 · 定局 · 弦上密信',
      text: '画舫灯笼一盏盏亮起，你怀抱琵琶坐在纱幔之后。安谧朝堂的风声源源不断经你流向提艾，钻在暗处替你兜底。时机将熟，你要借这座风月窝，为质子画回都铺好最后一段路。',
      next: 'chui_6',
    },
    chui_6: {
      kind: 'dialogue',
      scene: 'brothel',
      speaker: 'self',
      mood: 'smile',
      text: '（你指尖琵琶一转，弦音婉转。桃花眼含笑扫过席间，嘴上应付宾客，心里把各人来路记了个遍。）这满座的人，谁也不知道，一曲还没弹完，他们的话已经顺着琴弦，送到了该去的地方。',
      options: [
        {
          text: '以乐声掩护，密信安全传回提艾',
          next: 'end_chui_a',
        },
        {
          text: '情报卷进琵琶，与钻接头滴水不漏',
          next: 'end_chui_b',
        },
        {
          text: '借周旋美男套口风，经营风月眼线',
          next: 'end_chui_c',
        },
      ],
    },
    end_chui_a: {
      kind: 'ending',
      scene: 'brothel',
      text: '【结局 · 弦上密信】\n一曲琵琶掩住所有动静，密信安全传回提艾。你美艳善辩，口齿伶俐，画舫往来皆是你的耳目。后来你与钻一同效命质子画，借安谧城中情报替她铺路。花魁的身份是最好的掩饰，琵琶声里，藏着一条通往提艾王宫的暗线。',
    },
    end_chui_b: {
      kind: 'ending',
      scene: 'armory',
      text: '【结局 · 双刀藏琵琶】\n情报稳妥送出，你与钻的接头滴水不漏。琵琶头拔出便是双刀，平时是名动都城的花魁，遇事是出手利落的刺客。你专司探查刺杀，与剑匠钻交换消息，两人一明一暗，在安谧织起一张提艾的情报网。',
    },
    end_chui_c: {
      kind: 'ending',
      scene: 'brothel',
      text: '【结局 · 风月眼线】\n你借着周旋美男的由头，在席间听来不少朝中口风。喜欢呆美男是真，办情报也是真，两者你分得清楚。口舌伶俐，琴棋书画皆通，这座画舫便是你最得力的眼线窝；醉生梦死之间，安谧的风声源源不断流向提艾。',
    },
  },
}
