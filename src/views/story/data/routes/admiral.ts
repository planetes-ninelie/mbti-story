// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chi_1',
  nodes: {
    chi_1: {
      kind: 'narration',
      scene: 'coast',
      chapter: '第一章 · 入局 · 海防城楼',
      text: '海防城楼，海风猎猎。你眉眼上挑，折扇收拢在手，俯视城下稽查队列。提艾海防总部由你统领多年，及笄之年便破格上任——这港口进出的每一条船，都逃不过你的眼。半点岔子，你都不肯放过。',
      next: 'chi_2',
    },
    chi_2: {
      kind: 'dialogue',
      scene: 'coast',
      speaker: 'self',
      mood: 'angry',
      text: '（下属快步登城禀报：一支商船私藏兵器，押运名册指向安谧某王党。折扇在你掌心一合，你冷笑一声）夹带军械过我海防，好大的胆子。查，人赃并获，一条船都不许放出去。',
      options: [
        {
          text: '当场扣船拿人，稽查到底，绝不放行',
          next: 'chi_3',
        },
        {
          text: '先上报朝堂，顺藤摸瓜查出背后主使',
          next: 'chi_3',
        },
        {
          text: '暗地把消息递一份给长公主霸，投桃报李',
          next: 'chi_3',
        },
      ],
    },
    chi_3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 波澜 · 说情与暗流',
      text: '扣下的商船牵出朝中王党，几名说情的人先后登城，或软语疏通，或暗示海防位置不保。你疑心病重，记仇更深，每一句求情都记下。军械背后是哪一国、哪一党，你要的是证据，不是情面。',
      next: 'chi_4',
    },
    chi_4: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'self',
      mood: 'calm',
      text: '（密信辗转送到霸手中。你借着海防之便，把安谧王党私运军械的线索递了过去。霸回赠一句：“总司做事，我信得过。”同为女子，你最欣赏她这种干脆利落的行事作风。信末只问：海防这道关，能替她守到几时。',
      options: [
        {
          text: '压住案卷只拿爪牙，不碰朝堂上层',
          next: 'chi_5',
        },
        {
          text: '继续彻查到底，把主使一并揪出来',
          next: 'chi_5',
        },
        {
          text: '正式与帝姬一党暗通声气，互通消息',
          next: 'chi_5',
        },
      ],
    },
    chi_5: {
      kind: 'narration',
      scene: 'coast',
      chapter: '第三章 · 定局 · 铁面关卡',
      text: '海风再起，又一支船队待查。王党与安谧帝姬两方都在等你的态度。你折扇一展，眼底没半分犹疑——海防规矩是你的底线，而赏识归赏识，站队也需算清利弊。这道关卡，你要亲自守定。',
      next: 'chi_6',
    },
    chi_6: {
      kind: 'dialogue',
      scene: 'coast',
      speaker: 'self',
      mood: 'angry',
      text: '（你独立城楼，对着麾下海防军朗声开口）海防稽查，一丝一毫不许漏。今日谁若在我眼皮底下夹带私货，不论背后是谁，先扣船拿人，再谈其余。……诸位听明白了么？',
      options: [
        {
          text: '当场扣船人赃并获，走私者无一漏网',
          next: 'end_chi_a',
        },
        {
          text: '查清军械牵连，压下案卷留待日后清算',
          next: 'end_chi_b',
        },
        {
          text: '暗地归向霸党，海防成为帝姬境外臂膀',
          next: 'end_chi_c',
        },
      ],
    },
    end_chi_a: {
      kind: 'ending',
      scene: 'coast',
      text: '【结局 · 铁面海防】\n你当场扣船，人赃并获，私运军械者无一漏网。海防稽查的规矩在你手中寸步不让，疑心病重，记仇也深，港口上下无人敢在你面前耍花样。你所守的这道海防线，成了两国博弈最硬的一道关卡。',
    },
    end_chi_b: {
      kind: 'ending',
      scene: 'coast',
      text: '【结局 · 探而不发】\n你查清军械背后的朝堂牵连，却压下案卷只拿爪牙。腹黑记仇是你的本色，你知道真到上层，牵一发而动全身。先把人证物证记牢，留待日后储位落定时，再一并算总账。',
    },
    end_chi_c: {
      kind: 'ending',
      scene: 'coast',
      text: '【结局 · 站队帝姬】\n你暗地归向霸一党，海防成了帝姬在境外的一道臂膀。你欣赏她行事果断，也愿为她盯住安谧诸王在外勾结的蛛丝马迹。折扇开合之间，你已在两国储局中，站定了自己的位置。',
    },
  },
}
