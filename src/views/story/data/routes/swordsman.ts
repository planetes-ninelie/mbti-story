// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'jian_1',
  nodes: {
    jian_1: {
      kind: 'narration',
      scene: 'road',
      chapter: '第一章 · 入局 · 小镇客栈',
      text: '山下小镇，铁剑负背。龙须高马尾随风，右嘴角那颗食禄痣沉静醒目。你带着虹下山闯荡，一路行侠仗义。镇口哭声传来，你按住剑柄，循声而去——客栈掌柜正哭诉被恶少勒索。你刚要出手，虹已经一拳把人砸翻在地，结果砸错了人。骨在旁看热闹不嫌事大，你抚额。',
      next: 'jian_2',
    },
    jian_2: {
      kind: 'dialogue',
      scene: 'road',
      speaker: 'rainbow',
      mood: 'plead',
      text: '（虹吐了吐舌头，慌忙赔笑）哥，我、我力气没收住……这位大侠，真对不住啊。',
      options: [
        {
          text: '先赔礼认错，再顺藤摸瓜查明真正的恶少',
          next: 'jian_3',
        },
        {
          text: '把欺压百姓的真凶扭送官府，按规矩来',
          next: 'jian_3',
        },
        {
          text: '追上凑热闹的骨，三人结伴把这事管到底',
          next: 'jian_3',
        },
      ],
    },
    jian_3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 波澜 · 权贵牵线',
      text: '顺着恶少往上查，线索竟牵出王府家奴。你把人押到官府，案卷层层上递，几位豪门大人先后派人来说情压案。你察觉这市井背后站着的，是你一柄铁剑未必劈得动的权贵。虹和骨却越闹越起劲。',
      next: 'jian_4',
    },
    jian_4: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'umbrella',
      mood: 'smile',
      text: '（伞闻报赶来，含笑打圆场）家奴失礼，本王自会管束。这位大侠初来乍到，不知城中水深浅，何必为几个泼皮坏了江湖和气？真要论公道，这城里的公道，可不是拳头能讲清的。',
      options: [
        {
          text: '不接受私了，盯着这股权贵势力查到底',
          next: 'jian_5',
        },
        {
          text: '先保下虹与骨，避免两人卷入深仇',
          next: 'jian_5',
        },
        {
          text: '按规矩递状纸，相信官府能给百姓交代',
          next: 'jian_5',
        },
      ],
    },
    jian_5: {
      kind: 'narration',
      scene: 'road',
      chapter: '第三章 · 定局 · 剑指不平',
      text: '说情的人越来越多，被勒索的掌柜却仍跪在镇口。你握剑的手稳如磐石——你下山本就是为打抱不平，危机察觉得再快，若退一步，寻常百姓便再无依靠。该为这口剑，做个了断了。',
      next: 'jian_6',
    },
    jian_6: {
      kind: 'dialogue',
      scene: 'road',
      speaker: 'wanderer',
      mood: 'smile',
      text: '（骨晃晃斗笠，率先走出几步）走，查那恶少背后的靠山！我最爱掀这种大人物的底。你俩一个出剑一个出力，我出主意，正好凑一桌。……你这脸色，不会是想认怂吧？',
      options: [
        {
          text: '无奈摇头，却还是跟上这对活宝结伴而行',
          next: 'end_jian_a',
        },
        {
          text: '独自直面权贵，为寻常百姓把这口剑磨下去',
          next: 'end_jian_b',
        },
        {
          text: '拉着兄妹二人按规矩告官，一条路走到底',
          next: 'end_jian_c',
        },
      ],
    },
    end_jian_a: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 三人同行】\n误会解开，你、骨、虹结为同道。你行侠仗义，察觉危机最快；骨天马行空出主意；虹力气奇大兜底。江湖路远，你这一路再不是孤剑单影，只是总免不了要去把两个惹事的家伙从酒馆里捞出来。',
    },
    end_jian_b: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 剑指权贵】\n一桩客栈勒索牵出王府家奴，你看清市井恶少背后站着的是哪一层权贵。你依旧按规矩办事，却不再天真地以为一纸官牒能压住所有不公。铁剑在背，你准备为寻常百姓，把这口剑一直磨下去。',
    },
    end_jian_c: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 江湖结伴】\n你嘴上嫌骨胡闹，心里却认了这个不打不相识的朋友。虹和他凑在一起就有一堆鬼点子，你每次黑脸抓人，抓着抓着连青楼伙计都跟你熟了。渐渐地，你自己也会跟着他们去喝一杯——侠客的江湖，原来也有热闹。',
    },
  },
}
