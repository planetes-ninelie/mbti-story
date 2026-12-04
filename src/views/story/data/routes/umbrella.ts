// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第一章 · 借出去的一把伞',
      text: '雨中有人把我的油纸伞借给了一队宫人。来还伞的孩子怕我生气，说伞面沾了泥，愿意替我擦干净。我翻过伞骨，见上面贴着十几张写有门牌的小纸。原来他们在用这把伞传信，找那些被逐出宫的亲眷。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '我八岁时听大人们评过一场琴。长姐弹得最整齐，一位王兄的弦音则总在曲子的转折处慢半拍。满座都说那半拍是难得的风流，我也跟着鼓掌。散席以后去后院找点心，才发现替王兄调弦的小乐工跪在廊下，说错的那半拍是他没将弦上紧。\n我偷偷解下自己的伞柄替他垫膝盖，觉得自己已做了一件十分厚道的事。他谢过我，第二天却跪得更久，因为管事认出那伞柄出自王府，怪他越过自己去求情。我把一桩只要说句实话便可了结的事，硬是做成了又一份要他偿还的恩情。\n后来在兄姐面前，我总留有余地。棋上让半子，射箭时收一指，连替人解围也说得像一句恰巧路过的闲话。大家都愿同我来往，我也渐渐以为这样便算把事情照料周全。可我偶尔会想，若那半子落下去，究竟是谁在棋盘外替我捡回来。\n这些年我把记得的生辰都写在日历里，第一次添上一个没有封号的名字，就是那位乐工。他没教我琴，只教我在说一句总归值得之前，先问清楚究竟是谁在付那份代价。我的伞可以借给任何人，用不着他为我跪着还。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'garden',
      text: '我去七妹的小院吃茶，她把座位让给一个衣角湿透的宫女，自己只坐门槛。人们夸我记得所有王兄王姐的生辰，我却连这个宫女姓甚名谁也答不上来。我把茶盏放低，认真听完了她的故事。七妹朝那把油纸伞努了努嘴，故意学外人一本正经地叫我殿下。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'calm',
      text: '殿下还记得她们住哪一条街吗？',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '巷口有棵歪脖子树，我还记得，但不记得她是几月搬出去的。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'soft',
      text: '借用殿下的伞容易，可若回到家门口仍有人把守呢？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'soft',
      text: '伞借你们用，门牌由我记。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '多年没见过面的家人愿意替王府送来街坊的实话。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「蝶」的亲笔手记',
      text: '儿时我有一件最喜欢的衣裳，衣角上绣了两只翅膀大小不一的蝴蝶。宫里擅长针线的人很多，母亲偏不许别人替她重绣，说若两只翅膀长得一模一样，怎么知道哪只是飞回来的那一只。我一直记得她说这话时笑的样子，却记不清后来那件衣裳丢在了哪一天。\n宗室宴会上，哥哥们叫我把花藏进别人的杯里，等长辈发现再指认是另一个孩子干的。他们把这当成游戏。我若不肯，受罚的便是替我梳头的侍女。那年我照着他们的意思指过一次人，那个被指认的孩子之后再也没有到我院中来过。人人都知道我爱哭，却没人问过我究竟为了谁哭。\n几年后在花市，我认出了长大后的她。她正在教小徒弟用竹篾弯一双不对称的翅膀。我本想上前叫住她，又怕她只得在街上向我行礼。我绕了一圈，从摊前买了一盏她做的灯。她接铜钱时看了我一眼，问我是不是还记得那只杯子。我点头，她于是把多收的两文退给了我。\n我一直带着那两文钱。想叫欺负过我的人付代价，也得承认有些亏欠在我自己身上。如果后来有人问我第一次学会不躲在花香里是什么时候，我想就是那日，我站在一个被我伤过的人面前，终于让她自己把话说完。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '几份本不该存在的文书第一次摆到了宗室公案上。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「霸」的亲笔手记',
      text: '第一次有人叫我储君，是在一场火后。宫中库房烧塌了半面墙，管事们忙着争论该由哪一司领罚，没人记得先把被烟呛伤的织女抬到风口。我指挥人抬门板，连抬了六趟。第二天上奏的文书却说，长公主一见烟起就料中祸根，命令如神。连我亲手抬过的那块门板也写成了仪仗里的红漆舆。\n我叫人把奏折拿回来改。执笔人很惶恐，以为我嫌夸得不够。他问究竟谁先看见烟、哪一个人想出拆门板的主意。我一个都答不上来。那时我才懂得，别人把功劳全给我，有时是因为他们很清楚我也记不住本该得到功劳的人。\n后来我在几处王府都留下了自己的耳目。起初我说服自己，只是想知道下一回哪道门会先起烟。渐渐地，我连弟妹们同谁一起喝茶也知道。一个冬夜，妹妹来找我借剑穗，话到嘴边，先朝窗外望了一眼。我明明是她最亲近的长姐，却成了让她进门先看窗外的人。\n我把那块当年从烟里搬出来的旧门板留在殿后，赏赐名单照旧由两个人分别誊写。每逢有人说我天生该坐在最高处，我便去摸一摸木头上没有漆掉的指印。位置有高下，门板上的分量从来不因为站在哪一头便轻些。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'soft',
      text: '我记得，你若愿意，我们可以一起去。',
      options: [
        {
          text: '逐户替人送信',
          next: 'chapter1_choice0',
        },
        {
          text: '请长姐查驱逐令',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 闲人试弦',
      text: '宗室设宴试六艺，有人故意将一把走音的琴留给我。我照着旧习先弹错半拍，却听见屏后有人也跟着错了。那是个专门替我承担失误的小乐工，我每一次藏拙，他都得挨一次罚。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'archive',
      text: '宴散后「旗」仍在推演我若露锋会惊动哪些人。我没有催他，把修好的琴放在棋案旁，告诉他我今日只想替一个乐工弹完一曲。他听罢，亲手撤走一枚原可占先的子。「旗」把预演的几份急报压在棋盒下，最终只挑了其中一句问我。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'calm',
      text: '殿下有六艺之才，这件事迟早会传出去。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '若我一直装作不会弹，那位被人怪罪的乐工就永远得替我跑调。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'cold',
      text: '今日奏对一个音，明日便会有人追问殿下此前藏了多少。',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我可以藏自己的本事，不能借别人的脊梁来藏。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '王府的实力引来注目，乐工却得以正名。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'archive',
      caption: '来信 · 「旗」的亲笔手记',
      text: '少年时我在神庙檐下避雨，遇到一个白头的年轻人。他坐在石桌边收残局，只收白子，不收黑子。我以为他在等对手回来，便也跟着等。直到雨停他才把黑子一枚枚翻过来，底下压着的是十七个井口的水位。那天庙里的纸都拿去给灾民写路引了，他怕记错，只好借一盘棋记下没办完的事。那是我头一次见「法」。\n我替他找出两处数目矛盾的井口，自以为替他省了一趟路。他偏偏换上草鞋，把两处都走了一遍。我问他是不是信不过我的推演。他把我带到井边，一个老妇正用竹篮吊水，篮底漏得厉害，每回提起来只剩半瓢。簿子上的数可以相等，老人一天来回多少趟却未必相等。\n多年后入了王府，我仍然喜欢预先算尽各种可能。有人说这样做是得了天赋，也有人讨厌我连送礼该买几盒点心也要掂量。很少有人知道我把每次没算中的事都写在棋盘背面。第一条是井水，第二条是来迟的竹篮，第三条是那天我们陪老妇把最后两桶水提回去的时候，她留在我掌心里的一粒炒豆。\n我想为王爷铺的路，终归得让人踩着走。这些看起来不值一子的东西，才是我迟迟不敢在最后一着上落手的缘故。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '他带出众人的真本事，留下另一批愿为王府效力的人。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'archive',
      caption: '来信 · 「骨」的亲笔手记',
      text: '我头一回上通缉榜，是被人画错了斗笠。榜上的人把宽帽檐戴得端端正正，我却总爱向左边歪一点，因为右眼上方有个破洞，下雨时雨珠会刚好顺着睫毛滚下来。我在榜前看了很久，旁边的面摊老板认出我，悄悄塞来一团补帽子的油纸。他问我偷了什么。我说一口锅，他便点点头，好像完全懂得一个游侠为什么非得偷锅。\n其实那锅是客栈用来给脚夫们煮粥的。掌柜收了十家的米，煮出来的粥却能照见屋梁。我提着锅一路跑到县衙门前，想着让大家都看看锅底下那薄薄的一层。可真正等着喝粥的人也跟着我跑，有个孩子跑掉了鞋，追到县衙时粥已经凉透。我讨了个响亮的说法，那孩子却饿着肚子走了半条街。\n后来我特意回去还鞋。孩子已经不认得我，只问我能不能变一个把铜钱从右耳朵掏出来的戏法。我在街边学了一下午，最后还是面摊老板替我用袖子遮了一下才变成功。那一刻的笑声比整座县城看我揭穿掌柜时的喝彩都好听。\n我的仇家确实不少，记得我真模样的人也总比榜上画得多。每次准备再闹一次大笑话，我会先摸摸自己兜里，有没有够买一双小鞋的钱。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'cold',
      text: '若您愿意选在今日，我替您把可能发生的事写清。',
      options: [
        {
          text: '公开奏完旧曲',
          next: 'chapter2_choice0',
        },
        {
          text: '请乐工领奏',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'archive',
      chapter: '第三章 · 撑伞的人',
      text: '议储的长廊尽头坐着长姐，她让我把伞收起来，说今日天不会变。我抬头才发现自己一直攥着伞柄，仿佛只要松手，这些年积下来的爱戴便会一道散去。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'palace',
      text: '我把借来的门牌摊到众人面前，一块一块交还给对应的人。他们可以替我说话，也可以不说。等最后一个人穿过殿门，我才转身看向那把预留给我的椅子。长姐将门虚掩，把这条长廊留给我们姐弟说一句从未说过的实话。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '你替人撑了那么久的伞，真想要那个位置就自己说。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我确实想要，也确实怕叫人知道我想要。',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '那些借过伞的人若不全肯替你说话，你还敢当众讲么？',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'smile',
      text: '你们若还愿意撑这把伞，就同我站在一处。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '那块被人借来借去的门牌最后又回到我掌心，背面竟刻着一个很小的十七。儿时我把自己的东西都刻上排行，怕宫人弄混，也怕哪天再也分不到。长大后我最爱笑别人争先，却从未真的将那个数字磨掉。厅边有个乐工朝我作揖，他没有来替我劝进，只求若我往后再宴诸王，可以让他弹自己写的曲。我应下以后才发觉，他敢提这个请求，与我坐不坐最高的椅子也许并没有关系。王姐已将发言的次序交给我，我望着空出的那一级台阶，把伞柄在掌心转了一圈。倘若真的要争，我至少该用自己的名字开口。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'palace',
      caption: '结局 · 公开争储',
      text: '我以十七王爷的名义走上朝堂，先宣读自己对宗室问责的承诺。长姐仍是储君人选，我也终于成了可被公议的对手。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'palace',
      caption: '结局 · 辅佐长姐',
      text: '我保留异议权，与「霸」同署新令。雨季再来，借伞的人可以自己去见有权签字的人。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'palace',
      caption: '结局 · 守住王府',
      text: '我辞去礼部的虚衔，把王府前堂改为受理陈情之处。「旗」留下为我掌灯，这次我们都清楚要把路铺向哪里。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '我会听完，再作我的决定。',
      options: [
        {
          text: '公开争储',
          next: 'chapter3_choice0',
        },
        {
          text: '辅佐长姐',
          next: 'chapter3_choice1',
        },
        {
          text: '守住王府',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '后来王府收到的第一封街坊来信写错了我的封号，我还是认出了门牌。',
    chapter1_choice1:
      '当年签发驱逐令的宗亲亲自撤去封条，门内的家人一直站着看完。',
    chapter2_choice0: '那一曲过后，宫中再无人敢拿乐工的名声来给我垫脚。',
    chapter2_choice1:
      '领奏的乐工后来教我调过一次弦，这次我大大方方在众人面前弹错。',
  },
}
