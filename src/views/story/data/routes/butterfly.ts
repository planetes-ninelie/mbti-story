// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'die_1',
  nodes: {
    die_1: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第一章 · 入局 · 花间药囊',
      text: '御花园内，花香随风吹散，花蝶绕着你衣袂翻飞。你垂着眼，长睫毛在雾眉下投出浅影。袖中那把匕首冰凉贴身，听着宫女低声说起今日哪位王子又在宴上笑谈欺辱旁支宗室。',
      next: 'die_2',
    },
    die_2: {
      kind: 'dialogue',
      scene: 'garden',
      speaker: 'healer',
      mood: 'soft',
      text: '（院判护悄悄将一只药囊塞进你手中，声音温柔却意味深长）郡主，这里头几味药，慢的可扰人神智，快的可夺人性命。药性我都写在笺上了。……您受的委屈，我都看在眼里。',
      options: [
        {
          text: '借力打力：栽赃一位王子，让他们彼此狗咬狗',
          next: 'die_3',
        },
        {
          text: '不再周旋，在仇人的酒里直接下药，亲手了结',
          next: 'die_3',
        },
        {
          text: '先去寻长公主霸庇护，积蓄力量再慢慢算账',
          next: 'die_3',
        },
      ],
    },
    die_3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 波澜 · 宗室内斗',
      text: '你的计策一步步铺开。几位王子因一桩“赃物”在宴上反目，互相攀咬，满殿哗然。护又暗中授你更隐蔽的药理，哪些药扰神、哪些药藏迹，一一讲透。你立在霸身后垂眼含笑，袖中手指却攥得发白。',
      next: 'die_4a',
    },
    die_4a: {
      kind: 'dialogue',
      scene: 'garden',
      speaker: 'butterfly',
      mood: 'sad',
      text: '（蝶垂着眼，指尖攥住袖角，声音低得几乎听不见）嬷嬷，我以前总哭，哭到没人当回事。',
      next: 'die_4',
    },
    die_4: {
      kind: 'dialogue',
      scene: 'garden',
      speaker: 'healer',
      mood: 'soft',
      text: '（护取出银针，先替她处理颈间腕间旧伤，动作轻缓，手上一顿，把药膏敷好，声音更低）此草慢损神智，彼花可催心疾。被人欺到头上，药碗未必不能端回去。郡主，怎么用，您自己掂量。',
      options: [
        {
          text: '冷眼旁观他们自相残杀，待两败俱伤再补刀',
          next: 'die_5',
        },
        {
          text: '收下烈性药材，用最干净的方式一一料理',
          next: 'die_5',
        },
        {
          text: '靠在长姐羽翼下，把恨意先压回心底',
          next: 'die_5',
        },
      ],
    },
    die_5: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第三章 · 定局 · 蝶影清算',
      text: '争储之风愈烈，当年欺辱过你的王子，或死于私斗，或陷于构陷。花间只剩一只蝴蝶静静落过。你握紧袖中匕首，知道清算的时辰到了——温柔小白花的皮相之下，账一笔一笔，你记得清清楚楚。',
      next: 'die_6',
    },
    die_6: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'sovereign',
      mood: 'soft',
      text: '（霸拂去你肩上花瓣，语气是难得的温和）妹妹，有我在，没人能再动你。可你要想清楚，藏在我羽翼之下，便不能再自己伸刀子。……那些人混账，我自会替你收拾，你不必脏了自己的手。',
      options: [
        {
          text: '趁他们内斗害死一人后，寻到尸体迅速补刀',
          next: 'end_die_a',
        },
        {
          text: '借护教药理，隐秘料理余下仇人不留痕迹',
          next: 'end_die_b',
        },
        {
          text: '低头应下，靠长姐庇护，把恨意压得更深',
          next: 'end_die_c',
        },
      ],
    },
    end_die_a: {
      kind: 'ending',
      scene: 'garden',
      text: '【结局 · 蝶影暗刺】\n你看着那些王子为争夺储位彼此攻讦、自相残害。其中一人死于私斗，你赶在人前寻到尸体，迅速补上最后一刀，再悄悄退开，花间只余一只蝴蝶。温柔小白花的皮相下，账一笔一笔，你记得清清楚楚。',
    },
    end_die_b: {
      kind: 'ending',
      scene: 'garden',
      text: '【结局 · 药香藏刃】\n你借着护教的药理，一一料理当年欺辱过你的王子。手段隐蔽，验不出毒，查不到你头上。身上花香依旧，花蝶依旧绕身，可那樱桃小口里吐出的，早已不是柔弱的哀求。复仇之路，你走到了头也不回头。',
    },
    end_die_c: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 长姐羽翼】\n你靠在霸身侧，做回那个与世无争的七公主。可心底那道疤没有愈合，只是被你按得更深。你明白护教你的药理并非只为自保，便把这些本事都收着，等哪一天长姐护不住你了，自己再握刀。',
    },
  },
}
