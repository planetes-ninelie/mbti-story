// 由 scripts/demo-data.mjs 从参考 Demo 生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'san_1',
  nodes: {
    san_1: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第一章 · 入局 · 王府回廊',
      text: '王府回廊，你撑着一把油纸伞缓步而行。路过的王兄王姐一一含笑行礼，眉间福痣温润。人人都说十七王爷闲散和善，与谁都处得来；只有书房里摊开的势力图，知道你藏在伞下的，是怎样一副城府。谋士旗在书房为你摊开布局图，烛火映着各派党羽圈注，你指尖轻敲伞柄，听他分析：霸掌眼线，机握兵权，尺镇海防；其余诸王各有盘算。',
      next: 'san_2',
    },
    san_2: {
      kind: 'dialogue',
      scene: 'palace',
      speaker: 'banner',
      mood: 'calm',
      text: '（谋士旗在书房摊开布局图，烛火映着各派党羽圈注）王爷，这局棋，您打算何时落子？',
      options: [
        {
          text: '继续藏拙，韬光养晦，暗中观察各派动作',
          next: 'san_3',
        },
        {
          text: '主动结交机、尺等军方重臣，扩张实力',
          next: 'san_3',
        },
        {
          text: '出手照拂受欺的郡主蝶，收拢宗室人心',
          next: 'san_3',
        },
      ],
    },
    san_3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 波澜 · 伞下锋芒',
      text: '你依旧笑语逢人，六艺功底却在几次不经意间显露端倪，朝中开始有人重新打量这位十七王爷。旗替你周旋人脉，你记性极好，谁帮过你、谁轻慢过你，都记得清清楚楚。你设宴结交机，席间言辞往来，你察觉这位掌兵丞相心向霸党，未必肯为你所用。表面越闲散，底下织的网越密。',
      next: 'san_4',
    },
    san_4: {
      kind: 'dialogue',
      scene: 'armory',
      speaker: 'minister',
      mood: 'cold',
      text: '（机白头微垂，不卑不亢）王爷礼遇，臣心领了。只是兵权之事，臣只认能定安谧大局的人，不敢轻易站队。',
      options: [
        {
          text: '不勉强，转为迂回结交机麾下中层军官',
          next: 'san_5',
        },
        {
          text: '继续隐藏实力，只做温和闲散的十七王爷',
          next: 'san_5',
        },
        {
          text: '借照拂蝶之名，把旁支宗室拉到自己身边',
          next: 'san_5',
        },
      ],
    },
    san_5: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第三章 · 定局 · 宗室人心',
      text: '储位之争愈发明目张胆，你的人脉与声名都已悄悄成形。伞不离手，笑意不改，可朝堂上下渐渐有人意识到，这位最小的王子或许并不像看上去那般无害。伞柄在掌中，剑随时可以拔出来。',
      next: 'san_6',
    },
    san_6: {
      kind: 'dialogue',
      scene: 'garden',
      speaker: 'self',
      mood: 'soft',
      text: '（蝶被几位王子当众嘲弄，你适时上前撑伞隔开，温声解围。雾眉垂着的七公主屈膝道谢，你看见她袖中微鼓，却只当作没看见。）七妹妹别怕，有本王在，他们不敢太过放肆。',
      options: [
        {
          text: '继续藏拙，等一个撑伞而出的时机',
          next: 'end_san_a',
        },
        {
          text: '缓结军中人心，人情一点一点做在底层',
          next: 'end_san_b',
        },
        {
          text: '善待旁支，把宗室人心拢到自己门下',
          next: 'end_san_c',
        },
      ],
    },
    end_san_a: {
      kind: 'ending',
      scene: 'palace',
      text: '【结局 · 伞下潜龙】\n你依旧做那个与世无争的十七王爷，伞不离手，笑语逢人。实力深藏不露，布局全交给旗去执行。朝中上下还当你是闲散公子，只有书房那卷势力图，一天天被你圈满。争储之心，你压在伞柄之下，等一个撑伞而出的时机。',
    },
    end_san_b: {
      kind: 'ending',
      scene: 'armory',
      text: '【结局 · 缓结兵权】\n机不肯归附，你便退而结纳中层军官，把人情一点一点做在军中。你记性极好，谁帮过你、谁辱过你，都记得清清楚楚。表面和气，暗中把人脉织成一张网，只待时机成熟，伞柄拔出便是长剑。',
    },
    end_san_c: {
      kind: 'ending',
      scene: 'garden',
      text: '【结局 · 宗室人心】\n你照拂蝶，善待旁支，博来宽厚仁善的名声。诸王王姐都觉得十七弟可靠，却无人察觉你城府之深。蝶的隐忍你看在眼里，不点破，只把这份善缘留作日后宗室推举时的一笔人情。储位之路，你走得温和，也走得沉稳。',
    },
  },
}
