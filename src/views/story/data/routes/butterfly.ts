// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第一章 · 绣错的花',
      text: '我拆开一枚封了七年的香囊，里面不是香料，而是母亲替我收着的一小截衣袖。那天他们把我推到池边，宫人们都说我自己失足。袖上偏有另一只手攥紧时留下的五道褶子。有人记得，只是没有人敢把它摊开。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '儿时我有一件最喜欢的衣裳，衣角上绣了两只翅膀大小不一的蝴蝶。宫里擅长针线的人很多，母亲偏不许别人替她重绣，说若两只翅膀长得一模一样，怎么知道哪只是飞回来的那一只。我一直记得她说这话时笑的样子，却记不清后来那件衣裳丢在了哪一天。\n宗室宴会上，哥哥们叫我把花藏进别人的杯里，等长辈发现再指认是另一个孩子干的。他们把这当成游戏。我若不肯，受罚的便是替我梳头的侍女。那年我照着他们的意思指过一次人，那个被指认的孩子之后再也没有到我院中来过。人人都知道我爱哭，却没人问过我究竟为了谁哭。\n几年后在花市，我认出了长大后的她。她正在教小徒弟用竹篾弯一双不对称的翅膀。我本想上前叫住她，又怕她只得在街上向我行礼。我绕了一圈，从摊前买了一盏她做的灯。她接铜钱时看了我一眼，问我是不是还记得那只杯子。我点头，她于是把多收的两文退给了我。\n我一直带着那两文钱。想叫欺负过我的人付代价，也得承认有些亏欠在我自己身上。如果后来有人问我第一次学会不躲在花香里是什么时候，我想就是那日，我站在一个被我伤过的人面前，终于让她自己把话说完。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'infirmary',
      text: '我去太医院找「护」。她把旧伤簿推到我面前，让我找出属于自己的那页。我翻了二十几页，每一页都有人摔倒，每一页都写着意外。原来我一直当作私仇的事，也发生在另一群不曾相识的人身上。「护」把窗子打开一条缝，屋里除了草木气和我衣袖的花香，再没有旁人。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'healer',
      mood: 'calm',
      text: '你只管说那天的池水有多冷，用不着先替别人找理由。',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我说池水冷，他们便说我生来怕冷，连我的话也有旁人替我解释。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'healer',
      mood: 'soft',
      text: '那就在这里照你的意思记一回，伤簿摊开了。',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'sad',
      text: '我来取回我的名字，也想知道谁被擦掉了。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '她带来另一截袖口，两块布边竟能合成一朵完整的花。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'teahouse',
      caption: '来信 · 「护」的亲笔手记',
      text: '我学医的第一个春天，药圃里有一块木牌始终是空的。师父每日领我从它跟前走过去，问我今日看见什么变化。我把新芽、虫眼和被雨打弯的叶茎一一报给他，直到入夏他仍不点头。我有些恼，趁夜把每一株草都画了下来。第二天才看见，木牌的背面贴着许多求医人留下的小纸，写的是服后究竟有没有好一点。\n有一张纸上的字写得最轻，说不疼了，只是仍不敢回家。我以为这是病人气虚，另配了一帖调养的方子。她回来时拎着原封未动的药，一边道谢一边问我，可不可以在院里的空床上再住一晚。她怕的那个人就守在院门外，我在那里看了半日的草，却一眼也没看见他。\n从此我问诊时总给病人留一盏茶的工夫。旁人往往以为我在等脉息平稳，其实我在等陪同的人开口之前，病人能有一回自己决定说什么。很多时候等来的只是一句今夜会下雨，我也照样记在纸上。\n那块空木牌我一直带在药箱里。它提醒我，身为院判能给药草取名，能为伤口下断语，唯独不能代替一个人宣布她已经好了。若哪天有人把木牌翻过来，希望他看见的仍是那些活人的字迹。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '我看出每逢宗室宴会就有孩子受伤，证据指向整套旧规。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'teahouse',
      caption: '来信 · 「霸」的亲笔手记',
      text: '第一次有人叫我储君，是在一场火后。宫中库房烧塌了半面墙，管事们忙着争论该由哪一司领罚，没人记得先把被烟呛伤的织女抬到风口。我指挥人抬门板，连抬了六趟。第二天上奏的文书却说，长公主一见烟起就料中祸根，命令如神。连我亲手抬过的那块门板也写成了仪仗里的红漆舆。\n我叫人把奏折拿回来改。执笔人很惶恐，以为我嫌夸得不够。他问究竟谁先看见烟、哪一个人想出拆门板的主意。我一个都答不上来。那时我才懂得，别人把功劳全给我，有时是因为他们很清楚我也记不住本该得到功劳的人。\n后来我在几处王府都留下了自己的耳目。起初我说服自己，只是想知道下一回哪道门会先起烟。渐渐地，我连弟妹们同谁一起喝茶也知道。一个冬夜，妹妹来找我借剑穗，话到嘴边，先朝窗外望了一眼。我明明是她最亲近的长姐，却成了让她进门先看窗外的人。\n我把那块当年从烟里搬出来的旧门板留在殿后，赏赐名单照旧由两个人分别誊写。每逢有人说我天生该坐在最高处，我便去摸一摸木头上没有漆掉的指印。位置有高下，门板上的分量从来不因为站在哪一头便轻些。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'healer',
      mood: 'soft',
      text: '这本簿子由我保管，你想来添上一句，门总为你开着。',
      options: [
        {
          text: '找回当年缝衣的宫人',
          next: 'chapter1_choice0',
        },
        {
          text: '保存整册伤簿',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'teahouse',
      chapter: '第二章 · 没有绣完的另一半',
      text: '春宴设在旧池旁。有人照例笑我胆小，我举着茶盏没有退。等台上的人讲完那些体面的故事，我才问起一张空椅子。那是曾替我作证的女孩子坐过的地方，她被逐出宫时，连自己的衣裳都没有来得及带。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'lantern',
      text: '散席后我循着香囊上的针脚找到了她。她在城南替人缝灯笼，不愿跟我回去。她说我有长姐可以倚靠，她只有这间铺子。我握着匕首坐在门外，第一次弄明白我不该连她的沉默也据为己有。从灯铺回宫时长姐一直等在旧池边，我把那个缝灯人的话从头复述给她。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '我能给你一道命令，却不能替你要回来一句真心的道歉。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我答应那位缝灯人，把要不要露面的事还给她自己选。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '长姐可以等，你当时究竟是怎样向她许的诺？',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'soft',
      text: '你若愿意，我就把你的话带去；你想留在这里，我也会记得这盏灯。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '审案时我以自己的封号为这份匿名证词担责。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「画」的亲笔手记',
      text: '王妃从不夸我人物画得像。她指着满纸端正的五官，问我能不能凭这幅画认出一个背过身去的人。我赌气在院里坐了一整天，只画背影。送茶的宫人总用左肩抵门，浇花的人提水时手指会轻轻弹两下桶耳，而母亲走到门槛前，总有半步像是在等什么人。\n出质的诏书下来，教习拿来男子的衣裳，要求我把那些女儿家的小动作都藏好。我照着他的步子走了七趟，最后一趟在门槛前停住，他竟露出满意的神色。后来我想明白，他满意的是我看起来愿意服从，至于我像不像王子，恐怕从来没有人认真在意。\n出关那天我往车外看，熟悉的背影越来越小。我怀里揣着没有寄出的画，画上母亲等候的那半步仍留着空白。车夫怕我哭，给我一块带盐的糖，说人在路上失去水分容易病。我含了很久才尝出甜味，忽然想亲手给一个完全不相识的人画一幅画。\n到「安谧」以后我常在坊间写生。许多人以为这是被冷落的质子打发日子的闲情，其实我在记一个个将来愿不愿意替我作证的人。若我能认出他们背过身时的样子，或许有一天他们也会认出，我穿什么衣裳都还是我自己。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '她最终自行来到听审席，并亲自决定什么时候开口。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「伞」的亲笔手记',
      text: '我八岁时听大人们评过一场琴。长姐弹得最整齐，一位王兄的弦音则总在曲子的转折处慢半拍。满座都说那半拍是难得的风流，我也跟着鼓掌。散席以后去后院找点心，才发现替王兄调弦的小乐工跪在廊下，说错的那半拍是他没将弦上紧。\n我偷偷解下自己的伞柄替他垫膝盖，觉得自己已做了一件十分厚道的事。他谢过我，第二天却跪得更久，因为管事认出那伞柄出自王府，怪他越过自己去求情。我把一桩只要说句实话便可了结的事，硬是做成了又一份要他偿还的恩情。\n后来在兄姐面前，我总留有余地。棋上让半子，射箭时收一指，连替人解围也说得像一句恰巧路过的闲话。大家都愿同我来往，我也渐渐以为这样便算把事情照料周全。可我偶尔会想，若那半子落下去，究竟是谁在棋盘外替我捡回来。\n这些年我把记得的生辰都写在日历里，第一次添上一个没有封号的名字，就是那位乐工。他没教我琴，只教我在说一句总归值得之前，先问清楚究竟是谁在付那份代价。我的伞可以借给任何人，用不着他为我跪着还。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '你希望长姐替你站在前面，还是替你守住身后的门？',
      options: [
        {
          text: '让她匿名递词',
          next: 'chapter2_choice0',
        },
        {
          text: '留下宫门通行牌',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第三章 · 春灯照旧池',
      text: '长姐为我留了屏风后的座位，我绕到前面坐下。对席的人仍把我当作从前那个爱哭的孩子，甚至递来手帕叫我擦眼睛。我接过手帕，包起母亲留下的半截衣袖，让众人看清是谁家的绣纹。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'tribunal',
      text: '宗亲们开始互相推诿，有人求我替他指认另一个人。我听着他们争先恐后递来的借口，忽然觉得多年压在胸口的石头轻了一点。最后的处置由我亲口说出，这一次没人能替我写成意外。长姐走下旁听席，坐到我身旁，把折起来的那块手帕收进了自己袖里。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '你想让他们尝到的那份恐惧，我听明白了。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我以为见到他们低头会痛快一些，可这块手帕怎么还是湿的？',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '你可以恨他们，也可以在这儿哭，没有人要你挑一样。',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我记得你们每一个人，也记得自己本来想过怎样的日子。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '末席的王兄终于认出我袖边的旧绣样，张口喊了小时候专用来取笑我的乳名。他喊完自己先怕了，回头要找同他一起笑的人，席上却没有一个人肯迎他的眼睛。七年前我盼的就是这一刻。真等到它来了，我却先听见屏风后那个曾替我捞鞋的宫人在发抖。她赔进去的半生，从来没有人问过该怎样归还。我把藏在袖里的匕首连鞘搁到桌上，没让谁替我移开。宗亲们有的盯着证词，有的只盯着那柄东西。我可以叫他们怕我到死，也可以逼他们活着记住自己做过的事。长姐没有替我出声，连院判也只在帘外等着，我终于有了一段真正属于自己的安静。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'tribunal',
      caption: '结局 · 公开宗室罪证',
      text: '我逐项读完证词，看着曾经随口命人生死的王兄被夺去封号。走出门时我仍有恨意，可那份判词已再也抹不掉。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'tribunal',
      caption: '结局 · 向诸王讨血债',
      text: '我当众念完名单，昔日串通一气的王兄争相揭发彼此，到最后一个也没能从这场争储里全身而退。旧池再无人取笑我，我却仍旧记得母亲当年替我缝袖口的手。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'tribunal',
      caption: '结局 · 同受害者另立院规',
      text: '我将匿名证词锁进公档，把钥匙交给她们。曾经藏匕首的袖中多了一盏灯的图样，城南的人随时可以来找我。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '今日你可以亲自作主，我留下来听你的决定。',
      options: [
        {
          text: '公开宗室罪证',
          next: 'chapter3_choice0',
        },
        {
          text: '向诸王讨血债',
          next: 'chapter3_choice1',
        },
        {
          text: '同受害者另立院规',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0: '再见缝衣的宫人时，她替我把两片旧袖口缝成了一只新香囊。',
    chapter1_choice1:
      '太医院旧簿上的伤痕连成一条线，后来再无人能把它们一笔写作意外。',
    chapter2_choice0:
      '灯铺的主人没有出席那场审讯，却寄了一盏只绣半朵花的灯给我。',
    chapter2_choice1:
      '旧池解冻时，她用那块通行牌带女儿进宫看花，天黑以前自己选择了离开。',
  },
}
