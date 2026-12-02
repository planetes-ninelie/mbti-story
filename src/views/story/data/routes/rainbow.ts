// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'hong_1',
  nodes: {
    hong_1: {
      kind: 'narration',
      scene: 'road',
      chapter: '第一章 · 入局 · 山道结伴',
      text: '山道上，你用筷子半卷着天生卷发，木剑背在身后，犬牙露着，一路蹦蹦跳跳跟在哥哥剑身后。风把卷毛吹得乱糟糟，你却浑不在意，正琢磨今晚去哪座镇子凑热闹。刚下山那会儿你快冻死在寒冬里，是剑把你认作了妹妹。',
      next: 'hong_2',
    },
    hong_2: {
      kind: 'dialogue',
      scene: 'brothel',
      speaker: 'self',
      mood: 'plead',
      text: '（酒馆里，你和骨又闹着要去听曲。剑黑着脸推门进来抓人，青楼熟客探头跟他打招呼。你躲在骨身后探出脑袋）哥，就一杯！喝完我就回去练剑！……骨哥说那边新来个弹琵琶的，可好听了。',
      options: [
        {
          text: '乖乖收声，跟哥哥回去练功',
          next: 'hong_3',
        },
        {
          text: '再赖一杯，鼓着腮帮讨价还价',
          next: 'hong_3',
        },
        {
          text: '拉骨凑一起，琢磨个教训镇上恶霸的新点子',
          next: 'hong_3',
        },
      ],
    },
    hong_3: {
      kind: 'narration',
      scene: 'road',
      chapter: '第二章 · 波澜 · 好运与护短',
      text: '你们一行人在镇上落脚，你凭着一身怪力和离谱的运气，几次莫名其妙躲过危机：横梁塌了你正好躲开，恶犬扑来被你一胳膊扫开。只是有人酒后拿话编排你哥哥剑，你当场就翻了脸——骂谁都可以，骂你哥，会死得很惨。',
      next: 'hong_4',
    },
    hong_4: {
      kind: 'dialogue',
      scene: 'road',
      speaker: 'swordsman',
      mood: 'soft',
      text: '（剑按住你要冲出去的肩膀，眉头微皱）虹，够了。你力气大，真动手要出人命。受两句闲言不碍事，别为我惹上不能收场的仇家。……你护着我，我都知道，可你也得顾着自己。',
      options: [
        {
          text: '咽下火气，听哥哥的话收手',
          next: 'hong_5',
        },
        {
          text: '暗地记下那人，找机会替哥哥出口气',
          next: 'hong_5',
        },
        {
          text: '拽上骨，两个人一起想个不伤人的教训法子',
          next: 'hong_5',
        },
      ],
    },
    hong_5: {
      kind: 'narration',
      scene: 'road',
      chapter: '第三章 · 定局 · 体术担当',
      text: '镇上恶霸又来欺压摊贩，这一回再躲不开。剑术你只是平平，可真到搏命，你一双拳头比木剑还管用。幸运值再高，也不能总靠躲；你攥紧木剑，准备站到哥哥身边，把这恶徒拦下来。',
      next: 'hong_6',
    },
    hong_6: {
      kind: 'dialogue',
      scene: 'road',
      speaker: 'wanderer',
      mood: 'smile',
      text: '（骨凑过来压低声音）我有个主意：咱们先扮作被欺负的客商，引恶霸上门，你再一板子把他拍翻。保证他丢人丢到姥姥家。怎么样，敢不敢跟我配合？',
      options: [
        {
          text: '兴奋摩拳擦掌，等天黑就动手',
          next: 'end_hong_a',
        },
        {
          text: '乖乖练体术与剑，跟哥哥踏踏实实行走江湖',
          next: 'end_hong_b',
        },
        {
          text: '被哥哥拎回去，路上还回头跟骨挥手约下次',
          next: 'end_hong_c',
        },
      ],
    },
    end_hong_a: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 鬼搭档】\n你和骨一拍即合，教训恶霸的点子一个接一个。剑每次跟在后面收拾残局，从无奈到习惯。你体术强横，力气奇大，浑不把风险放在眼里；所幸命好，次次化险为夷。江湖这碗饭，你吃得热热闹闹。',
    },
    end_hong_b: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 兄妹同行】\n你跟回哥哥身边，老老实实练体术与剑。你剑术一般，力气却大得惊人，真到搏命时一双手比木剑还管用。你最在乎哥哥，谁若骂剑一句，你会让对方死得很惨。这一路兄妹相依，江湖再冷你也不怕。',
    },
    end_hong_c: {
      kind: 'ending',
      scene: 'road',
      text: '【结局 · 幸运小侠】\n你赖不掉那杯酒，被哥哥拎回客栈，却一路笑嘻嘻。你幸运值高得离谱，好几次莫名其妙躲过危机，自己都没当回事。想法满天飞，鬼点子一箩筐，偶尔伪善一下哄人开心，日子过得热闹又自在。',
    },
  },
}
