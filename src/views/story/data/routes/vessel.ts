// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'teahouse',
      chapter: '第一章 · 一枚无价签',
      text: '珍宝阁开门时，门槛外躺着一只旧秤盘。盘底的铜钱排成半月，是从前随我跑边路的姑娘们约定的暗号。那年河口决堤，「霸」掏出自己的私印，为我们这一船没有路引的人担保。我把秤盘扶正，才看见每枚钱背后都刻了一个小小的“欠”。有人想买我记着的那笔债。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '我开铺的第一年，卖得最好的是一枚有缺口的铜镜。它先卖给要出嫁的姑娘，换回一条缀珠的发带；又从姑娘娘家收回来，卖给过关认人的脚夫。镜子在街上绕了三圈，最后回到我手里，缺口也磨得不扎手了。账房问我究竟从这笔生意里赚了多少，我举着算盘算了半日，竟然答不上来。\n那时边境有条古怪的规矩，货物过河须在册上留名，可人若没有货，连自己的名字也登记不上。一名没有行李的妇人跟我借铜镜，说她愿意在对岸把它原样还我。她拿不出抵押，我记性偏偏又很好，看得出她曾经在我的摊前顺走过一小串珠子。我把这两件事都记进账里，才将镜子交到她手上。\n黄昏我去对岸收账，她已经走了，只留下一包缝得扎实的旧布。布里没有镜子，是一份沿河十七处收税摊子的名目，每一项旁边都细细写着实付的钱。她偷过我的东西，也肯替我记最难记的这一笔。自那以后，有权买消息的人总想连提供消息的人一起买走，我总要故意算错一次，让那一串名字从账面上少下去。\n后来有人在珍宝阁看见一面缺角的铜镜，出十倍的价钱我也不肯卖。失而复得的东西，有时要等好几年才知道应当算在哪一栏。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'teahouse',
      text: '我让伙计照常沏茶，把秤盘放在最显眼的地方。最先来问价的人连珠子真假都不辨，只问能不能把账底一起带走。我把单眼镜转过半圈，从镜面里看见他袖口沾着渡口的红泥。那人刚出门，「旗」便放下茶盏，冲我指了指他鞋底留下的泥。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'calm',
      text: '我给你的那份假消息，只在渡口换过一次手。',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我给你看钱背上的记号，你替我认一认是谁接的手。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'cold',
      text: '印泥是王府的，人却未必是王府的，你打算把哪一半卖给我？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '银钱买的是消息，连卖消息的人也要一并买去，就该另谈价钱。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '跑船人认出了自己的钱，拿一张原始税票来换。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'border',
      caption: '来信 · 「尺」的亲笔手记',
      text: '我被破格任命的头一天，属官们送来一柄足足有半人高的扇子，说我站到栈桥尽头只消挥一下，来往船只便会明白谁作主。我试着举起它，迎面的海风险些把我连人送进水里。大家都很客气地装作没看见，只有一个补网的女孩蹲在桥下，笑得连梭子也掉了。\n我把扇子交给她，问她若想让远处的船看见，该站在哪里。她把我领到一根再寻常不过的石柱旁，那里恰好背风，手里哪怕只举一条破布，也比在最高处张牙舞爪来得清楚。那天我回去改了三处哨位，功劳簿上却只写着总司巡视有方。\n到了秋汛，女孩的父亲因渔船越线被扣。她来衙门找我，我一眼认出她，本想立刻给一张放行的手令，她却把我的手推了回去。她要的是查清线该画在哪里，不是让她家成为唯一可以越线的人。我们冒雨回到栈桥，才看见新移的哨位把旧日的航道遮了半截。\n这几年我查细节查得近乎刻薄。有人把它说成女子掌权必得比旁人心硬，真正让我再三核对的却是那一日，一张轻飘飘就能写下去的手令，险些叫一个比我更懂海的人平白欠我一辈子的人情。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '票号认出钱封出自内府，但从此把我的账也列入盘查。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'border',
      caption: '来信 · 「机」的亲笔手记',
      text: '我二十岁那年第一次点冬衣。册上二百四十人，库里二百四十件，我当着全营的面报了无误。夜里巡帐，却见一个兵士披着两层夏衣坐在火盆边。他不肯告诉我把冬衣给了谁，只请我摸一摸最小那件衣裳的肩。我才知道那件衣裳原先发给一个已经长高的孩子，领到它的人都穿不上，又谁都不敢承认自己领了不合身的东西。\n次日我命裁衣的人到营中给每个人重新量肩。有个兵士始终不肯脱下外袍，衣匠隔着衣裳便说他左肩比右肩低半寸。他的肩伤是替上官牵马时摔的，若被查出，伤饷要从那个上官的俸中出。两件看似全无关系的小事，竟只隔着一层布。\n这件事后来写进兵部的规程，底下列的却是我的官衔，而不是最先让我摸那件衣裳的兵士。我回营找他，才发现自己甚至不记得他的籍贯。送给两百四十个人的衣裳都数对了，我却漏掉了其中一个人。\n这几年每次核账，我在数字旁总留一条窄边，专记哪一个人亲手碰过这笔数。别人的卷宗照抄起来容易，空白处这些细小的名字最难补。若有一天连我自己也得被人查，这些窄边就该由后来者亲自打开。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'cold',
      text: '先别开价，告诉我今天少了哪一条船。',
      options: [
        {
          text: '把旧秤送到渡口',
          next: 'chapter1_choice0',
        },
        {
          text: '留下来访者的定钱',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'border',
      chapter: '第二章 · 半张收条',
      text: '关口只放行空车，队尾却有一辆装满纸灯的车往外走。车把式叫得出我的乳名。他把手搭在车辕上一动不动，等我自己掀开灯罩。灯骨上糊的竟是裁成细条的旧路引，每张都有我商号的红印。有人借我的名头卖人过关。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'border',
      text: '入夜我到河边找那些路引原来的主人。妇人正在锅里熬浆糊，两只手破得握不住勺子。她并不怨我收过路钱，她怨的是大家明明在船上，却被账房写成已经沉了河。她问我，死人的账是不是特别好算。我携着一叠空收条去见微服到关口的「霸」，她揭开车帘，请我上车谈价。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '你替我做事的日子，账房从没记下你的名字。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '没记名字的人最便宜，也最容易从账上抹掉。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '若我只许你替自己的商号担保，你还肯签吗？',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '这一回我替活着的人开收据。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '滞渡的人得以回家，往后每笔坏账也有人来找我。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'teahouse',
      caption: '来信 · 「霸」的亲笔手记',
      text: '第一次有人叫我储君，是在一场火后。宫中库房烧塌了半面墙，管事们忙着争论该由哪一司领罚，没人记得先把被烟呛伤的织女抬到风口。我指挥人抬门板，连抬了六趟。第二天上奏的文书却说，长公主一见烟起就料中祸根，命令如神。连我亲手抬过的那块门板也写成了仪仗里的红漆舆。\n我叫人把奏折拿回来改。执笔人很惶恐，以为我嫌夸得不够。他问究竟谁先看见烟、哪一个人想出拆门板的主意。我一个都答不上来。那时我才懂得，别人把功劳全给我，有时是因为他们很清楚我也记不住本该得到功劳的人。\n后来我在几处王府都留下了自己的耳目。起初我说服自己，只是想知道下一回哪道门会先起烟。渐渐地，我连弟妹们同谁一起喝茶也知道。一个冬夜，妹妹来找我借剑穗，话到嘴边，先朝窗外望了一眼。我明明是她最亲近的长姐，却成了让她进门先看窗外的人。\n我把那块当年从烟里搬出来的旧门板留在殿后，赏赐名单照旧由两个人分别誊写。每逢有人说我天生该坐在最高处，我便去摸一摸木头上没有漆掉的指印。位置有高下，门板上的分量从来不因为站在哪一头便轻些。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '他们推举船娘作证，官方便再也不能只找我一个人谈价。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'teahouse',
      caption: '来信 · 「骨」的亲笔手记',
      text: '我头一回上通缉榜，是被人画错了斗笠。榜上的人把宽帽檐戴得端端正正，我却总爱向左边歪一点，因为右眼上方有个破洞，下雨时雨珠会刚好顺着睫毛滚下来。我在榜前看了很久，旁边的面摊老板认出我，悄悄塞来一团补帽子的油纸。他问我偷了什么。我说一口锅，他便点点头，好像完全懂得一个游侠为什么非得偷锅。\n其实那锅是客栈用来给脚夫们煮粥的。掌柜收了十家的米，煮出来的粥却能照见屋梁。我提着锅一路跑到县衙门前，想着让大家都看看锅底下那薄薄的一层。可真正等着喝粥的人也跟着我跑，有个孩子跑掉了鞋，追到县衙时粥已经凉透。我讨了个响亮的说法，那孩子却饿着肚子走了半条街。\n后来我特意回去还鞋。孩子已经不认得我，只问我能不能变一个把铜钱从右耳朵掏出来的戏法。我在街边学了一下午，最后还是面摊老板替我用袖子遮了一下才变成功。那一刻的笑声比整座县城看我揭穿掌柜时的喝彩都好听。\n我的仇家确实不少，记得我真模样的人也总比榜上画得多。每次准备再闹一次大笑话，我会先摸摸自己兜里，有没有够买一双小鞋的钱。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'soft',
      text: '你要保这些人，就得有人肯签这张保单。',
      options: [
        {
          text: '拿商号作保',
          next: 'chapter2_choice0',
        },
        {
          text: '请船户联名',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'teahouse',
      chapter: '第三章 · 算盘最后一格',
      text: '回到珍宝阁，架上的首饰一件也没少，抽屉里却多了两本一样厚的账。一册记我替「旗」卖过的消息，一册记「霸」替我垫付过的过河钱。我对到最后一页才发现，两册最后一行都空着，等的是同一个人的名字。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'teahouse',
      text: '天亮前我独自摆上三只茶盏，把代表商队的那一盏推到主位。今日谁来买边关的消息，都得先听船娘把名单从头念完。算盘珠停在木框那一刻，我第一次觉得安静也值钱。「旗」推门进来，没有去坐那只留给主顾的椅子。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'calm',
      text: '你把代表商队的茶盏摆在主位，是打算请谁做东？',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '看谁愿意先把茶倒给船娘，这个主位便由谁坐。',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'calm',
      text: '那么长公主替你付的那笔钱，今日也该上桌了。',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '恩情我认，别人的性命不能拿来抵利息。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '茶将凉时，一个带孩子的船娘走了进来。我认得孩子手上的银镯，那是我两年前卖给他娘的，镯上还留着开价时故意多凿的一道浅痕。孩子把手伸到桌上，以为大人要用银子赎回名字。我伸手替他扣好镯子，请他猜一猜秤盘上的铜钱到底有几枚。他一枚一枚数，屋子里的人便跟着安静下来。数到最后，他发现藏在盘沿下面的那一枚没有刻字。我从前遇到不肯署名的线人，就将这枚钱推到对方手里，钱能换一顿饭，也能叫掌柜知道不该再问。原来我开珍宝阁之前，早已替自己定过一条规矩。我把那枚钱翻过来，摆在两本账的中间。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'teahouse',
      caption: '结局 · 把账交给船户',
      text: '船娘接过我的算盘，第一笔生意是替失去路引的人讨回通行钱。以后的价目贴在两岸码头，再没人能够暗中卖掉一个人的名字。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'teahouse',
      caption: '结局 · 偿还旧恩',
      text: '我交出密账，请「霸」以盖印的免税文书交换。恩债结了，两岸的货船却第一次有了过冬的余钱。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'teahouse',
      caption: '结局 · 重订消息的价钱',
      text: '「旗」带走一册隐去人名的商情。珍宝阁从此只卖行情，买主再大的官印，也买不到藏在船舱里的那条命。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'banner',
      mood: 'calm',
      text: '我可以买你的消息，这份名单由你自己收好。',
      options: [
        {
          text: '把账交给船户',
          next: 'chapter3_choice0',
        },
        {
          text: '偿还旧恩',
          next: 'chapter3_choice1',
        },
        {
          text: '重订消息的价钱',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '入冬那天，船娘将旧秤盘悬在渡口，过河的人都认得那一弯铜钱。',
    chapter1_choice1:
      '票号盘查过珍宝阁三回，第四回来的人递上一封揭发内府的密信。',
    chapter2_choice0:
      '后来真有一笔保单要我赔，来领钱的正是关口那辆纸灯车的主人。',
    chapter2_choice1:
      '船户们把第一封联名书挂在船头，谁都能认出自己按过的指印。',
  },
}
