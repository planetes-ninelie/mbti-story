// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'ba_1',
  nodes: {
    ba_1: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第一章 · 入局 · 长公主府',
      text: '长公主府内，长剑悬于壁上。案头堆着各路人马送来的密报，你提笔逐一批阅，眉峰不扬。宫中眼线的回报一封接一封，储位之争，已经摆到了明面上。你是年纪最长的王女，这把椅子，你志在必得。',
      next: 'ba_2',
    },
    ba_2: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'vessel',
      mood: 'calm',
      text: '（心腹瓶掀帘进来，团扇收起，压低声音）殿下。十七王爷伞私下联络了禁军一位副统领，往来密信已被人截下。他藏得深，可这一步，终究露了头。',
      options: [
        {
          text: '结果导向：直接召伞入宫，当面把密信掷在他面前',
          next: 'ba_3',
        },
        {
          text: '先不动声色，悄悄收束伞在禁军与宫外的兵权',
          next: 'ba_3',
        },
        {
          text: '连夜召丞相机与海防总司尺，商议对策',
          next: 'ba_3',
        },
      ],
    },
    ba_3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 波澜 · 眼线反被拔',
      text: '你的动作引来了诸王反扑。几名安插在宫外的眼线先后被拔除，密报送进府中的路子一条条被掐断。疑心是你的护身甲，也是你的煎熬——你必须在最短时间内分清，谁是真心归附，谁是装出来的温顺。',
      next: 'ba_4',
    },
    ba_4: {
      kind: 'dialogue',
      scene: 'armory',
      speaker: 'minister',
      mood: 'calm',
      text: '（机捧着卷宗入内，白头微垂）殿下要收禁军兵权，臣已拟好三处交接章程。只是王上近来对臣多有裁抑，臣出面，怕反而打草惊蛇。请殿下示下，这盘棋，是先收外围，还是先稳军中。',
      options: [
        {
          text: '与机商定，借海防尺的人手从外围迂回',
          next: 'ba_5',
        },
        {
          text: '要他把可行对策逐条列清，你只要结果',
          next: 'ba_5',
        },
        {
          text: '先按兵不动，再观察诸王几日动向',
          next: 'ba_5',
        },
      ],
    },
    ba_5: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第三章 · 定局 · 帝姬临朝',
      text: '内外臂膀渐渐归位，朝中人心向背已可看清。伞的温和面皮下藏着城府，其余各王各有盘算。你立在长公主府的长剑之下，知道正面收拢权柄的时机，已经到了。',
      next: 'ba_6',
    },
    ba_6: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'admiral',
      mood: 'angry',
      text: '（尺折扇一合，锋芒毕露）殿下赏识，臣自当效力。海防虽在提艾地界，安谧诸王若敢在外勾结，臣的关卡第一道不放过。只是这朝中之事，还需殿下拿主意——何时收网，臣听您一句话。',
      options: [
        {
          text: '召伞入宫对峙，让朝中看清谁有帝王作风',
          next: 'end_ba_a',
        },
        {
          text: '循序渐进，先收外围兵权，再图禁军与朝堂',
          next: 'end_ba_b',
        },
        {
          text: '内外相护，把眼线与诸王势力逐一拔除',
          next: 'end_ba_c',
        },
      ],
    },
    end_ba_a: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 帝姬临朝】\n你没有当场撕破脸，却把伞那副温和面皮记在心里。你行事果决，对策从不拐弯抹角，朝中各派系很快看清：这位长公主才是最有帝王作风的人。机与尺先后归入你麾下，剑悬于壁，只待储位一声定音。',
    },
    end_ba_b: {
      kind: 'ending',
      scene: 'armory',
      text: '【结局 · 循序渐进】\n你采纳机的章程，先收外围兵权，再图禁军。隐忍与制衡并用，你让伞摸不清你的底牌，也让王上挑不出你的错处。瓶在暗中替你盯着各方，情报网一寸寸收紧。储位未明，可朝中人心已渐渐向你偏斜。',
    },
    end_ba_c: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 内外相护】\n机掌兵权，尺镇海防，你得了内外两道臂膀。你依旧做那个能干和善、有威严的大姐，暗地里却把诸王的眼线一一拔除。疑心重是你的护身甲，也是你的枷锁——可在这深宫之中，不疑人，便只能被人所图。',
    },
  },
}
