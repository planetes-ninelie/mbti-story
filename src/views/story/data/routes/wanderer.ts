// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'teahouse',
      chapter: '第一章 · 歪斗笠',
      text: '客栈把最便宜的座位摆在漏雨处，却向没带伞的脚夫收檐下钱。我将自己的斗笠挂在掌柜头顶的漏处，叫他也尝尝一顶斗笠要付几次账。正笑着，一枚拳头已到了眼前。出手的侠客收住拳，我的烧饼却结结实实掉进了水盆。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '我头一回上通缉榜，是被人画错了斗笠。榜上的人把宽帽檐戴得端端正正，我却总爱向左边歪一点，因为右眼上方有个破洞，下雨时雨珠会刚好顺着睫毛滚下来。我在榜前看了很久，旁边的面摊老板认出我，悄悄塞来一团补帽子的油纸。他问我偷了什么。我说一口锅，他便点点头，好像完全懂得一个游侠为什么非得偷锅。\n其实那锅是客栈用来给脚夫们煮粥的。掌柜收了十家的米，煮出来的粥却能照见屋梁。我提着锅一路跑到县衙门前，想着让大家都看看锅底下那薄薄的一层。可真正等着喝粥的人也跟着我跑，有个孩子跑掉了鞋，追到县衙时粥已经凉透。我讨了个响亮的说法，那孩子却饿着肚子走了半条街。\n后来我特意回去还鞋。孩子已经不认得我，只问我能不能变一个把铜钱从右耳朵掏出来的戏法。我在街边学了一下午，最后还是面摊老板替我用袖子遮了一下才变成功。那一刻的笑声比整座县城看我揭穿掌柜时的喝彩都好听。\n我的仇家确实不少，记得我真模样的人也总比榜上画得多。每次准备再闹一次大笑话，我会先摸摸自己兜里，有没有够买一双小鞋的钱。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'teahouse',
      text: '掌柜埋怨我坏了规矩，门外的姑娘却把从桌腿底下翻出来的旧价牌举得老高。原来涨价从来没有立过文书。「剑」替我买了个烧饼，他妹妹「虹」还惦记着湿的那个能不能拿去钓鱼。那侠客就是「剑」，另外买来的烧饼还烫着，两人谁都不肯先伸手。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'swordsman',
      mood: 'calm',
      text: '方才是我出手太急，这个烧饼算我赔的。',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '少侠再把烧饼往前递一点，我好看看上头有没有拳印。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'swordsman',
      mood: 'soft',
      text: '就算有也是我欠你的，咱们按江湖规矩该怎么还？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'smile',
      text: '赔饼就算交朋友，拜师学挨揍可得另算。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '脚夫把一枚旧宫门牌给我，说小时候见过戴它的孩子。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'temple',
      caption: '来信 · 「伞」的亲笔手记',
      text: '我八岁时听大人们评过一场琴。长姐弹得最整齐，一位王兄的弦音则总在曲子的转折处慢半拍。满座都说那半拍是难得的风流，我也跟着鼓掌。散席以后去后院找点心，才发现替王兄调弦的小乐工跪在廊下，说错的那半拍是他没将弦上紧。\n我偷偷解下自己的伞柄替他垫膝盖，觉得自己已做了一件十分厚道的事。他谢过我，第二天却跪得更久，因为管事认出那伞柄出自王府，怪他越过自己去求情。我把一桩只要说句实话便可了结的事，硬是做成了又一份要他偿还的恩情。\n后来在兄姐面前，我总留有余地。棋上让半子，射箭时收一指，连替人解围也说得像一句恰巧路过的闲话。大家都愿同我来往，我也渐渐以为这样便算把事情照料周全。可我偶尔会想，若那半子落下去，究竟是谁在棋盘外替我捡回来。\n这些年我把记得的生辰都写在日历里，第一次添上一个没有封号的名字，就是那位乐工。他没教我琴，只教我在说一句总归值得之前，先问清楚究竟是谁在付那份代价。我的伞可以借给任何人，用不着他为我跪着还。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '木匠在旧价牌背面找到宫中五殿的匠印。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'temple',
      caption: '来信 · 「虹」的亲笔手记',
      text: '我和哥哥初遇的那一天，雪把脚印盖得太快，我走几步就忘记自己从哪条巷子出来。最冷的时候我听见有人切萝卜，刀下每切一声，就有一小块雪从屋檐掉下来。我蹲在檐底数到了十九，以为第二十声便能闻见汤味。没想到先闻见的是一条带着草木气息的旧围巾。\n那条围巾是哥哥的，汤却是他拿刚买的鞋垫同人换的。许多年里他一直说那鞋垫本就不合脚，我也一直假装相信。山上过冬的头一年，我偷偷自己缝了一双，把边缘缝反了，只好塞进一只旧鼓里。等下山去找，鼓皮已经潮坏，里面只剩两团软软的棉絮。\n人们都说我运气好。我走山路时木剑恰巧勾住树杈，替我挡下滚石；我在河边打水，水桶恰好撞开一个暗流，把别人的行囊送回岸边。可我记得的好运不是这些，是我在数第二十声的时候，还真有人肯停下脚步，替一个陌生孩子把鞋垫换成热汤。\n所以我喜欢收各种无用的小玩意。少一只角的木马、系不上头发的短绳、颜色难看的小石子，只要有人说送给我，我就留着。谁知道哪一天，这件无用的小东西会变成另一个人愿意认得我的理由。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'swordsman',
      mood: 'soft',
      text: '你若还肯一道走，我想听听那块旧价牌的故事。',
      options: [
        {
          text: '替脚夫讨回钱',
          next: 'chapter1_choice0',
        },
        {
          text: '追问价牌来历',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'temple',
      chapter: '第二章 · 一个已经死去的人',
      text: '我在祠堂外看见自己的祭日贴在墙上。生辰差了半个月，怕雷这一条倒写得极准。纸角被一个小童撕去折成船，我蹲下来问他船往哪儿去，他说五王子都死了，船自然哪里都能去。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'teahouse',
      text: '深夜我回到客栈，两位新朋友正用筷子搭一座小小的祠堂，叫我亲手推倒。我笑着伸出手，落到半空却怎么也推不下去。「虹」把筷子一根根拆散，陪我坐到灯油见底。哥哥去添灯油，「虹」没有跟去，只把我的斗笠翻来覆去地看。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'rainbow',
      mood: 'calm',
      text: '我见过你的活人模样，哪张纸也不能说我看错了。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '这张纸连我怕雷都知道，倒比有些活人还熟悉我。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'rainbow',
      mood: 'calm',
      text: '那便找一个记得你怕雷的人，听听她怎么说。',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我想亲自问问，是谁替我活完了这一生。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '她认出我怕雷时捏耳垂的小动作。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'road',
      caption: '来信 · 「剑」的亲笔手记',
      text: '师父教我练剑，最难的一课是在山道上走一百遍，每一趟都记下自己让过哪些人。我头两日记得极清楚，第三日却漏掉一个每天替我们劈柴的老人。我答辩说他从来不走在道中央，怎么能算我让过的人。师父反问我，若一个人一辈子都得先让你，你要到哪一天才看得见他。\n下山的时候，我带着一把铁剑和两套换洗衣裳。「虹」把自己的木剑倒插在竹篓里，一边走一边敲出奇怪的节拍。我总怕她撞着来往的人，不知不觉又把路中央的位置让给自己。是她从路边一团灌木里听见了细小的哭声。一个采笋人跌伤了脚，旁边每一双看起来走得很正的脚都错过了他。\n我们合力把人抬回村。主人家拿出仅剩的一壶酒，我坚持不肯收，妹妹却痛快地坐下喝了半杯。等到出村我才问她，明知那家人家境不好，怎么还敢受谢。她说如果我们什么都不要，伤者下回见到我们便只能一直低着头。半杯酒换得以后能平视相逢，是笔好买卖。\n我学武原是想把走歪的事情扶正，可天下的路并不都照山门的方向延伸。有人肯让我停下来听一会儿，已经是给我的第一份指点。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '十几户人靠我的祭田过活，突然认亲会断了他们的口粮。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'road',
      caption: '来信 · 「霸」的亲笔手记',
      text: '第一次有人叫我储君，是在一场火后。宫中库房烧塌了半面墙，管事们忙着争论该由哪一司领罚，没人记得先把被烟呛伤的织女抬到风口。我指挥人抬门板，连抬了六趟。第二天上奏的文书却说，长公主一见烟起就料中祸根，命令如神。连我亲手抬过的那块门板也写成了仪仗里的红漆舆。\n我叫人把奏折拿回来改。执笔人很惶恐，以为我嫌夸得不够。他问究竟谁先看见烟、哪一个人想出拆门板的主意。我一个都答不上来。那时我才懂得，别人把功劳全给我，有时是因为他们很清楚我也记不住本该得到功劳的人。\n后来我在几处王府都留下了自己的耳目。起初我说服自己，只是想知道下一回哪道门会先起烟。渐渐地，我连弟妹们同谁一起喝茶也知道。一个冬夜，妹妹来找我借剑穗，话到嘴边，先朝窗外望了一眼。我明明是她最亲近的长姐，却成了让她进门先看窗外的人。\n我把那块当年从烟里搬出来的旧门板留在殿后，赏赐名单照旧由两个人分别誊写。每逢有人说我天生该坐在最高处，我便去摸一摸木头上没有漆掉的指印。位置有高下，门板上的分量从来不因为站在哪一头便轻些。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'rainbow',
      mood: 'calm',
      text: '你要是不想笑，我就陪你坐着，斗笠借我挡一会儿风。',
      options: [
        {
          text: '约见旧乳母',
          next: 'chapter2_choice0',
        },
        {
          text: '查祭田账',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'road',
      chapter: '第三章 · 门外的人',
      text: '十七王爷在祭祠门外等我，脚边放着一顶比我的更破的旧斗笠。他说以前有人把它扣在小王子脸上，骗过了挨个数孩子的宫人。原来我以为的遗弃也可能是某个人费尽心思的道别。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'temple',
      text: '天边亮起鱼肚白的时候，祠堂里传来扫地声。我隔着门听了一会儿，终于想起当年抱着自己的那双手是什么温度。无论他们打算如何称呼我，我要先为那些守着空坟过日子的人讨一句实话。十七弟没有喊我的封号，只指了指手上那顶旧斗笠。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'umbrella',
      mood: 'calm',
      text: '我幼时见过那顶斗笠，破口的地方夹着一根红线。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '破处是我自己咬的，小时候怕黑，得咬着什么才敢过门。',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'umbrella',
      mood: 'soft',
      text: '如今门开着，你还要咬着那道破口才能进去吗？',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'smile',
      text: '族谱上可以多一行字，江湖上可不能少一个我。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '祠堂里供着一碗我从小就讨厌的甜粥。守祠人摸不清这位殿下爱吃什么，只知道照上一辈留下的单子办。我端起来喝了一口，甜得牙疼，却舍不得立刻放下。童年里真有人记错过我的口味，偏偏这个记错的人也曾把我护在怀里。门外有人在争该先称我殿下还是先叫我骗子，我却同守祠人聊起米价，他说祠里每月领米，附近几家人才得以过冬。若我今日活回来，明日起谁去领这袋米？我把碗底喝净，将自己一路上积的几枚铜板压在供案的角上。江湖最烦算命，这一回我得替自己把活着的账算清。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'temple',
      caption: '结局 · 为五王子正名',
      text: '我让宗正把失踪二字写回旧档。祭田改作学田，原来守祠的人一个不少，王府的门牌则留在了门槛上。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'temple',
      caption: '结局 · 继续走江湖',
      text: '我只在旧乳母家吃了一顿饭，她把那顶斗笠补好给我。次日官道上，三个朋友又为谁来付茶钱吵了起来。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'temple',
      caption: '结局 · 留下祭田契约',
      text: '我以五王子的身份只签了一次字，把祭田交给原来的佃户。随后我摘下冠带，跟等得打呵欠的朋友出了城。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'umbrella',
      mood: 'soft',
      text: '你想进门认亲，我作证，你想留在门外，我也作证。',
      options: [
        {
          text: '为五王子正名',
          next: 'chapter3_choice0',
        },
        {
          text: '继续走江湖',
          next: 'chapter3_choice1',
        },
        {
          text: '留下祭田契约',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0: '我把寻回的宫牌还给脚夫，请他往后只拿它压腌菜坛。',
    chapter1_choice1:
      '木匠把旧价牌送回客栈，那枚宫印留在背面，朝外的一面端端正正写着价钱。',
    chapter2_choice0:
      '乳母塞来的芝麻饼仍热，我的两位朋友为最后一口猜了三次拳。',
    chapter2_choice1:
      '秋收时，守祭田的人寄来一小袋新米，收信人只写了游侠二字。',
  },
}
