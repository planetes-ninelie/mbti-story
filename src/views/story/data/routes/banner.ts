// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'qi_1',
  nodes: {
    qi_1: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第一章 · 入局 · 王府残棋',
      text: '十七王府后院，落子声清脆。你端坐棋盘前，对面是王爷伞。案上摊着半张朝堂势力图，诸王党羽的名字被你逐一圈出。夜已经深了，你却毫无倦意——这盘棋，你已替他铺了多年。',
      next: 'qi_2',
    },
    qi_2: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'umbrella',
      mood: 'smile',
      text: '（伞把玩着伞柄，含笑开口）先生替我筹谋这些日子，我都记着。只是长公主霸近来动作频频，禁军里都有她的人。依先生看，我该先动哪一处？',
      options: [
        {
          text: '先断霸安插在外的眼线，剪除其耳目',
          next: 'qi_3',
        },
        {
          text: '修书旧识法，在提艾散布流言，搅乱她外援',
          next: 'qi_3',
        },
        {
          text: '留条后路，先照拂郡主蝶，收拢宗室人心',
          next: 'qi_3',
        },
      ],
    },
    qi_3: {
      kind: 'narration',
      scene: 'temple',
      chapter: '第二章 · 波澜 · 旧识来书',
      text: '布局铺开后，阻力比预想中来得快。王上似有所察，朝中几位老臣被逐一问询；你与提艾国师法的旧日书信，也在此时辗转送到你案头。那一头储位之争已是水火，这一头，你的棋路不能露半分破绽。',
      next: 'qi_4',
    },
    qi_4: {
      kind: 'dialogue',
      scene: 'temple',
      speaker: 'oracle',
      mood: 'calm',
      text: '（法执茗不语，隔着千里传书，字句仍沉静）多年不见，你仍在替人执棋。我这国师之位自身难保，你求我搅乱安谧，怕是找错了人。……你我旧识，我只劝你一句，棋下得太深，容易把自己也压进去。',
      options: [
        {
          text: '婉言辞谢，不把旧识拖下水',
          next: 'qi_5',
        },
        {
          text: '另寻外力，借人事慢慢蚕食各派',
          next: 'qi_5',
        },
        {
          text: '记下蝶这步棋，替她在伞面前留体面',
          next: 'qi_5',
        },
      ],
    },
    qi_5: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第三章 · 定局 · 落子无悔',
      text: '朝堂风向一日三变，伞的实力藏在温润笑意之下，你的布局却已步步到位。眼线、宗室、外援，三条线逐一落定。你抬眼看向棋盘，最后一子，该往何处放。',
      next: 'qi_6',
    },
    qi_6: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'umbrella',
      mood: 'soft',
      text: '（伞倾身过来，声音压得很低）先生这些日子没日没夜为我铺路，我都看在眼里。下一步，是继续藏着，还是该让朝中有些人看看我的分量了？',
      options: [
        {
          text: '定下调子：先敛锋芒，逐一拔除霸的外围眼线',
          next: 'end_qi_a',
        },
        {
          text: '不扰旧识，改走安谧内部路线，借卷宗人事渐进',
          next: 'end_qi_b',
        },
        {
          text: '看穿蝶的隐忍，不点破，替伞记下这层宗室人情',
          next: 'end_qi_c',
        },
      ],
    },
    end_qi_a: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 谋定而后动】\n你替伞定下调子：先敛锋芒，逐一拔除霸的外围眼线，再图禁军与朝堂。你布局从不出错，忠心给了这位王爷，其余人等皆是棋盘上的子。夜深复盘棋谱时你也清楚——这盘棋一旦落子，便没有悔棋的余地。',
    },
    end_qi_b: {
      kind: 'ending',
      scene: 'temple',
      text: '【结局 · 旧识不涉局】\n你没有强求法出手。旧日交情归交情，家国立场归立场。回到王府，你改走安谧内部路线，借卷宗与人事慢慢蚕食各派。法在提艾被墨逼迫站队的消息传来时，你对着棋盘沉默良久，终究什么也没做。',
    },
    end_qi_c: {
      kind: 'ending',
      scene: 'garden',
      text: '【结局 · 袖底藏锋】\n你看穿蝶的隐忍与报复心，却没有点破。你替她在伞面前留了体面，也替伞记下这七公主是可收拢的宗室。棋路之外，你第一次生出一丝犹疑，可很快把它按回心底，继续为伞铺路。',
    },
  },
}
