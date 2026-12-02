// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'fa_1',
  nodes: {
    fa_1: {
      kind: 'narration',
      scene: 'temple',
      chapter: '第一章 · 入局 · 国神庙',
      text: '提艾国神庙，铜炉焚香缭绕。白发垂落肩头，额间天印纹沉静如石。你独坐阶前品茗，听着庙外百姓为储位之争惶惶奔走。国师之尊，民心所系，可你心里清楚，这尊位已是风中之烛。',
      next: 'fa_2',
    },
    fa_2: {
      kind: 'dialogue',
      scene: 'temple',
      speaker: 'prince',
      mood: 'smile',
      text: '（太子墨佩剑而入，虎牙一露，开门见山）国师大人。孤这储位，还需大人一场祭祷定天命。朝中局势大人看得见——大人若肯站过来，日后风光，孤不会忘了您。',
      options: [
        {
          text: '沉默良久，终是应下为墨做法（被迫站队）',
          next: 'fa_3',
        },
        {
          text: '托辞天意难测，以祭祀为由拖延时日',
          next: 'fa_3',
        },
        {
          text: '不动声色，暗中联络安谧的机与霸另寻出路',
          next: 'fa_3',
        },
      ],
    },
    fa_3: {
      kind: 'narration',
      scene: 'temple',
      chapter: '第二章 · 波澜 · 香火与威逼',
      text: '庙外香火越旺，庙里的压力越重。墨的人日日在殿前徘徊，百姓却仍把你视作祈福的依靠。你感同身受着两方的苦与欲求，越是深知民心，越不愿轻易把这威望押给任何一党。旧日识旗的书信，也在此时辗转而至。',
      next: 'fa_4',
    },
    fa_4: {
      kind: 'dialogue',
      scene: 'border',
      speaker: 'banner',
      mood: 'cold',
      text: '（信上字迹冷静）法兄，安谧帝姬霸欲借你民心牵制提艾朝堂。你我旧识，我只问一句：这一步，你敢不敢迈。……提艾若乱，最先受苦的，是庙里这些信你的百姓。',
      options: [
        {
          text: '攥紧茶盏，在两国之间权衡自己的站位',
          next: 'fa_5',
        },
        {
          text: '以缓待变，先保全亲信与典籍脱身',
          next: 'fa_5',
        },
        {
          text: '回书旧识，只谈百姓生计，不涉朝堂立场',
          next: 'fa_5',
        },
      ],
    },
    fa_5: {
      kind: 'narration',
      scene: 'temple',
      chapter: '第三章 · 定局 · 祭司之择',
      text: '墨逼宫在即，庙中长明灯一盏盏亮起。你站在香炉青烟里，终于看清：这一次站队由不得你全凭本心。国师的威望、百姓的安危、旧识的棋局，三样压在一身，你必须选一个方向。',
      next: 'fa_6',
    },
    fa_6: {
      kind: 'dialogue',
      scene: 'temple',
      speaker: 'prince',
      mood: 'angry',
      text: '（墨按剑逼近一步，笑意淡了）大人考虑了这些时日，也该给孤一个准话了。天命在谁，本就在孤的兵权手里；大人的祭祷，不过是让天下人安心罢了。',
      options: [
        {
          text: '应下为墨登储祭祀，民心威望尽付太子一党',
          next: 'end_fa_a',
        },
        {
          text: '继续拖延，把能保全的人典籍逐步转移',
          next: 'end_fa_b',
        },
        {
          text: '借安谧之势制衡，为百姓留一条后路',
          next: 'end_fa_c',
        },
      ],
    },
    end_fa_a: {
      kind: 'ending',
      scene: 'temple',
      text: '【结局 · 被迫称臣】\n你为墨登储之位祭祀祷告，民心与威望尽付太子一党。白发垂落，天印纹下的眉眼再无波澜。你知道这是权柄压下来的站队，由不得你选；庙外百姓的香火仍旺，庙里的人，却已把自己祭给了储位之争。',
    },
    end_fa_b: {
      kind: 'ending',
      scene: 'temple',
      text: '【结局 · 以缓待变】\n你用祭祀礼仪把墨的请求一拖再拖，暗中却把能保全的亲信与典籍逐步转移。你精通占卜，最懂“观势”二字——如今之势，不值得你把整座神庙押上去。墨在等，你也在等，看谁先沉不住气。',
    },
    end_fa_c: {
      kind: 'ending',
      scene: 'border',
      text: '【结局 · 旧识棋局】\n你没有立刻答复旗。你一生信的是感应与人心，而非权谋算计。安谧若能借你的威望制衡提艾，提艾朝堂又会如何反制？你品着冷茶，预见自己终将被夹在两国之间，唯盼百姓少受些兵燹。',
    },
  },
}
