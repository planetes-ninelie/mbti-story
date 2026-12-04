// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第一章 · 方子上的空白',
      text: '太医院送来的药箱里少了一张病人的名帖，取而代之的是一瓣干花。我知道七郡主来过，却不想猜她究竟受了什么委屈。院里总有人替病人先说完症状，这一次我想等她自己开口。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '我学医的第一个春天，药圃里有一块木牌始终是空的。师父每日领我从它跟前走过去，问我今日看见什么变化。我把新芽、虫眼和被雨打弯的叶茎一一报给他，直到入夏他仍不点头。我有些恼，趁夜把每一株草都画了下来。第二天才看见，木牌的背面贴着许多求医人留下的小纸，写的是服后究竟有没有好一点。\n有一张纸上的字写得最轻，说不疼了，只是仍不敢回家。我以为这是病人气虚，另配了一帖调养的方子。她回来时拎着原封未动的药，一边道谢一边问我，可不可以在院里的空床上再住一晚。她怕的那个人就守在院门外，我在那里看了半日的草，却一眼也没看见他。\n从此我问诊时总给病人留一盏茶的工夫。旁人往往以为我在等脉息平稳，其实我在等陪同的人开口之前，病人能有一回自己决定说什么。很多时候等来的只是一句今夜会下雨，我也照样记在纸上。\n那块空木牌我一直带在药箱里。它提醒我，身为院判能给药草取名，能为伤口下断语，唯独不能代替一个人宣布她已经好了。若哪天有人把木牌翻过来，希望他看见的仍是那些活人的字迹。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'infirmary',
      text: '「蝶」坐在廊下，把我从前教她辨认的叶子一片片分开。她问我，若一个人的伤永远只能写成跌倒，哪一天才算真正痊愈。我把新病簿翻到第一页，将笔交到她手里。「蝶」指尖还沾着药叶的汁水，却终于肯让我看一眼她的伤口。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'calm',
      text: '以前见到你，我只想问伤几时才好。',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '疼痛能缓下来，写错的那一页也得有人改回来。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'calm',
      text: '那日我还看见一个人被领走，我可以把她的事也讲出来么？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'soft',
      text: '这页由你说，我只记我亲眼见到的。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '另有三人认出同一处伤因，愿意把病历合在一处。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'road',
      caption: '来信 · 「蝶」的亲笔手记',
      text: '儿时我有一件最喜欢的衣裳，衣角上绣了两只翅膀大小不一的蝴蝶。宫里擅长针线的人很多，母亲偏不许别人替她重绣，说若两只翅膀长得一模一样，怎么知道哪只是飞回来的那一只。我一直记得她说这话时笑的样子，却记不清后来那件衣裳丢在了哪一天。\n宗室宴会上，哥哥们叫我把花藏进别人的杯里，等长辈发现再指认是另一个孩子干的。他们把这当成游戏。我若不肯，受罚的便是替我梳头的侍女。那年我照着他们的意思指过一次人，那个被指认的孩子之后再也没有到我院中来过。人人都知道我爱哭，却没人问过我究竟为了谁哭。\n几年后在花市，我认出了长大后的她。她正在教小徒弟用竹篾弯一双不对称的翅膀。我本想上前叫住她，又怕她只得在街上向我行礼。我绕了一圈，从摊前买了一盏她做的灯。她接铜钱时看了我一眼，问我是不是还记得那只杯子。我点头，她于是把多收的两文退给了我。\n我一直带着那两文钱。想叫欺负过我的人付代价，也得承认有些亏欠在我自己身上。如果后来有人问我第一次学会不躲在花香里是什么时候，我想就是那日，我站在一个被我伤过的人面前，终于让她自己把话说完。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '他承认旧簿曾被退回重写，交出当年的草稿。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'road',
      caption: '来信 · 「伞」的亲笔手记',
      text: '我八岁时听大人们评过一场琴。长姐弹得最整齐，一位王兄的弦音则总在曲子的转折处慢半拍。满座都说那半拍是难得的风流，我也跟着鼓掌。散席以后去后院找点心，才发现替王兄调弦的小乐工跪在廊下，说错的那半拍是他没将弦上紧。\n我偷偷解下自己的伞柄替他垫膝盖，觉得自己已做了一件十分厚道的事。他谢过我，第二天却跪得更久，因为管事认出那伞柄出自王府，怪他越过自己去求情。我把一桩只要说句实话便可了结的事，硬是做成了又一份要他偿还的恩情。\n后来在兄姐面前，我总留有余地。棋上让半子，射箭时收一指，连替人解围也说得像一句恰巧路过的闲话。大家都愿同我来往，我也渐渐以为这样便算把事情照料周全。可我偶尔会想，若那半子落下去，究竟是谁在棋盘外替我捡回来。\n这些年我把记得的生辰都写在日历里，第一次添上一个没有封号的名字，就是那位乐工。他没教我琴，只教我在说一句总归值得之前，先问清楚究竟是谁在付那份代价。我的伞可以借给任何人，用不着他为我跪着还。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'calm',
      text: '我可以把当时看见的事情也写在这里吗？',
      options: [
        {
          text: '替伤者留存病历',
          next: 'chapter1_choice0',
        },
        {
          text: '去找当值的旧医官',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'road',
      chapter: '第二章 · 雨后的药圃',
      text: '山雨冲走了半畦药苗，宫中催讨的药材一味也不能少。我带学徒上山补种，经过山脚时认出一位被逐出宫的侍女。她靠替人洗衣过日子，手背上还有我多年前亲手缝合的旧伤。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'garden',
      text: '她说伤好得很，只是每逢下雨还会想起当初没人信她。我一直以为自己的温柔已经够好，直到此刻才明白我也曾用一张干净的纱布盖住一个难看的真相。回院后我重新打开那些写着无碍的病簿。同行的「蝶」在药圃边蹲下来，小声问我那位侍女当年的事情。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'calm',
      text: '她说不出口的那些话，我从前也一样说不出口。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '她肯把手伸给我诊脉，我却没有问过她愿不愿意留下记录。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'sad',
      text: '你若也会后悔，当年少写的东西，如今还来得及补吗？',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'soft',
      text: '我会为当年少写的那句话负责。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '院判出庭，伤者便不必孤身面对宗亲。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'garden',
      caption: '来信 · 「霸」的亲笔手记',
      text: '第一次有人叫我储君，是在一场火后。宫中库房烧塌了半面墙，管事们忙着争论该由哪一司领罚，没人记得先把被烟呛伤的织女抬到风口。我指挥人抬门板，连抬了六趟。第二天上奏的文书却说，长公主一见烟起就料中祸根，命令如神。连我亲手抬过的那块门板也写成了仪仗里的红漆舆。\n我叫人把奏折拿回来改。执笔人很惶恐，以为我嫌夸得不够。他问究竟谁先看见烟、哪一个人想出拆门板的主意。我一个都答不上来。那时我才懂得，别人把功劳全给我，有时是因为他们很清楚我也记不住本该得到功劳的人。\n后来我在几处王府都留下了自己的耳目。起初我说服自己，只是想知道下一回哪道门会先起烟。渐渐地，我连弟妹们同谁一起喝茶也知道。一个冬夜，妹妹来找我借剑穗，话到嘴边，先朝窗外望了一眼。我明明是她最亲近的长姐，却成了让她进门先看窗外的人。\n我把那块当年从烟里搬出来的旧门板留在殿后，赏赐名单照旧由两个人分别誊写。每逢有人说我天生该坐在最高处，我便去摸一摸木头上没有漆掉的指印。位置有高下，门板上的分量从来不因为站在哪一头便轻些。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '学徒当着家属另存一份记录，后来的人有了凭据。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'garden',
      caption: '来信 · 「法」的亲笔手记',
      text: '国神庙有一只碗，边沿裂开两道细纹。初接祭司衣冠的那年，师父把庙里最好的玉杯和这只碗一起给我，让我自己挑用哪一只盛茶。我挑了破碗，以为这是问我肯不肯守清贫。他叹了口气，把玉杯拿去给候在门外的产妇盛热水。后来我才知道，那只破碗轮到谁洗，谁的手指就会被划出一点血。\n从那以后我常在夜里去洗茶具。旁人总把一件寻常的小事当作修行，其实我是在数一天之中有多少人来过庙，他们喝了几杯，在怎样的地方停留。孩子们把甜渣留在碗底，士卒喝茶时总留出一只握缰的手，心里有话没说的人会把茶叶梗折成两截。隔着一只碗，人情竟比站在祭台上看得清楚。\n有一年冬祭，我在台上许诺春来会开新渠。第二年春汛冲毁了已经挖好的渠口，百姓把我送去的种子退了回来。他们没有说神明不灵，只问当日的诺言是否也随着水走了。我在渠边搭了三个月的草棚，直到第一株稻苗抽青，才有人愿意重新请我喝茶。\n这段旧事我很少在朝堂上讲。天命说起来只要两个字，兑现一句话，却可能花掉一个季节。若有人来求我替他宣示天命，我想先问他，愿意在那口漏水的渠边住多久。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'sad',
      text: '若她不愿意出来，你会替她把名字藏好吗？',
      options: [
        {
          text: '请求会审旧案',
          next: 'chapter2_choice0',
        },
        {
          text: '开设独立诊席',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'garden',
      chapter: '第三章 · 一灯两案',
      text: '夜诊的灯刚点亮，求医者与求证者同时到了门外。一个要我救仇人，一个要我在大堂上说出仇人的名字。我洗净双手，先叫学徒把时辰记下。医者可以先救眼前人，事后的证词却不能因此少去半个字。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'infirmary',
      text: '清晨「蝶」来收回自己的花瓣。她把花放进新簿封面，在我指尖轻轻碰了一下。她愿意走哪条路，终究该由她决定，而我也终于知道该怎样站在她身边。我将花瓣还给郡主，她在门边站了片刻，回身坐到诊席对面。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'calm',
      text: '我曾以为你教我辨药，是给我一条报仇的路。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '药叶能救人，也能叫人害怕，拿它的人仍是你自己。',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'soft',
      text: '若伤我的人明日到这里求医，你又会怎么办？',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '诊席上我替人治伤，诊席外我替自己的话署名。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '桌上放着两份求我签名的东西，一份是病人的家属替他写好的供词，一份是宗亲替我备好的平安脉案。两张纸的话都很客气，也都省去了让我听病人自己说话的工夫。我搬来一张矮凳，请最不擅长说话的学徒坐在床侧，自己把门敞开。过了很久，床上的人才用沙哑的嗓子说他渴了。侍候的人想拿药来，我从诊桌上倒给他一盏清水，认出他就是当年逼我改过伤簿的内侍。门外七公主的脚步停了一停。我将真实的脉象记下，等墨迹干透，才把另一本记旧伤的簿子也放到光下。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'infirmary',
      caption: '结局 · 出庭作证',
      text: '我穿着院判官服宣读补记的病历。判决落下那天，城南的洗衣人送来一件浆过的新衣。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'infirmary',
      caption: '结局 · 办一处民间诊所',
      text: '我把自己手记里的辨药歌教给学徒，先从认错时怎样改正写起。往后宫墙外的伤也有人记。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'infirmary',
      caption: '结局 · 留院重订病簿',
      text: '每份诊记留两联，病人带走其中一联。「蝶」来领取她的那页时，终于用的是自己的名字。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'butterfly',
      mood: 'soft',
      text: '原来我也可以选要留下什么。',
      options: [
        {
          text: '出庭作证',
          next: 'chapter3_choice0',
        },
        {
          text: '办一处民间诊所',
          next: 'chapter3_choice1',
        },
        {
          text: '留院重订病簿',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '伤者带走的那联记录一直夹在她自己的妆奁里，钥匙也在她手里。',
    chapter1_choice1:
      '旧医官后来收下第一个学徒，教的头一课是错字应怎样留痕改正。',
    chapter2_choice0: '后来出庭那天，我认出旁听席上坐着一个当年没敢求诊的人。',
    chapter2_choice1:
      '药圃旁的独立诊席留了下来，第一本新册的封面是一片晒干的药叶。',
  },
}
