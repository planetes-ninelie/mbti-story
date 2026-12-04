// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'armory',
      chapter: '第一章 · 消失的一页',
      text: '兵部移交印信时，送交宰相府的箱子多了三斤。我让人当面称第二次，差的分量恰是一册旧军籍。掌秤的小吏额上全是汗，他说这册人早已除名，何必多问。我认得其中一个名字，那人昨天才替我牵过马。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '我二十岁那年第一次点冬衣。册上二百四十人，库里二百四十件，我当着全营的面报了无误。夜里巡帐，却见一个兵士披着两层夏衣坐在火盆边。他不肯告诉我把冬衣给了谁，只请我摸一摸最小那件衣裳的肩。我才知道那件衣裳原先发给一个已经长高的孩子，领到它的人都穿不上，又谁都不敢承认自己领了不合身的东西。\n次日我命裁衣的人到营中给每个人重新量肩。有个兵士始终不肯脱下外袍，衣匠隔着衣裳便说他左肩比右肩低半寸。他的肩伤是替上官牵马时摔的，若被查出，伤饷要从那个上官的俸中出。两件看似全无关系的小事，竟只隔着一层布。\n这件事后来写进兵部的规程，底下列的却是我的官衔，而不是最先让我摸那件衣裳的兵士。我回营找他，才发现自己甚至不记得他的籍贯。送给两百四十个人的衣裳都数对了，我却漏掉了其中一个人。\n这几年每次核账，我在数字旁总留一条窄边，专记哪一个人亲手碰过这笔数。别人的卷宗照抄起来容易，空白处这些细小的名字最难补。若有一天连我自己也得被人查，这些窄边就该由后来者亲自打开。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'armory',
      text: '我从库房走到校场，没有让随从通报。士卒们正在用木筹排队领冬衣，最后十七人各自把筹子折成两半，分给了账上没有名字的同袍。我的军纪管得住站姿，却管不住一支被政令擦掉的队伍。「尺」从港上赶到校场，折扇夹着第一批冬衣装船那天的存单。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'admiral',
      mood: 'calm',
      text: '丞相若要验数，就来看看港上真正等衣的人。',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '给我一份靠港时记下的数，我的册子上只留着离营的数。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'admiral',
      mood: 'calm',
      text: '差的那十七份衣裳，可有十七个领不到的人肯站出来？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '丞相的印先留在这里，给我把人一个个带来。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '账外士卒有了领饷凭据，代价是营官们要为旧账答辩。',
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
      text: '旧兵部移交时的封缄成为后来追查改册人的证据。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'border',
      caption: '来信 · 「瓶」的亲笔手记',
      text: '我开铺的第一年，卖得最好的是一枚有缺口的铜镜。它先卖给要出嫁的姑娘，换回一条缀珠的发带；又从姑娘娘家收回来，卖给过关认人的脚夫。镜子在街上绕了三圈，最后回到我手里，缺口也磨得不扎手了。账房问我究竟从这笔生意里赚了多少，我举着算盘算了半日，竟然答不上来。\n那时边境有条古怪的规矩，货物过河须在册上留名，可人若没有货，连自己的名字也登记不上。一名没有行李的妇人跟我借铜镜，说她愿意在对岸把它原样还我。她拿不出抵押，我记性偏偏又很好，看得出她曾经在我的摊前顺走过一小串珠子。我把这两件事都记进账里，才将镜子交到她手上。\n黄昏我去对岸收账，她已经走了，只留下一包缝得扎实的旧布。布里没有镜子，是一份沿河十七处收税摊子的名目，每一项旁边都细细写着实付的钱。她偷过我的东西，也肯替我记最难记的这一笔。自那以后，有权买消息的人总想连提供消息的人一起买走，我总要故意算错一次，让那一串名字从账面上少下去。\n后来有人在珍宝阁看见一面缺角的铜镜，出十倍的价钱我也不肯卖。失而复得的东西，有时要等好几年才知道应当算在哪一栏。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'admiral',
      mood: 'calm',
      text: '海防的账我敢摊开，兵部那本也请你自己翻。',
      options: [
        {
          text: '按营重造军册',
          next: 'chapter1_choice0',
        },
        {
          text: '保存原册副本',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'border',
      chapter: '第二章 · 关外的来函',
      text: '「安谧」储君人选寄来一封只谈冬衣的公函。「霸」逐项列出本国欠交的过境布料，连运送折损都单独写明。我将公函放在两份含糊其辞的本国回文旁边，第一次承认自己为何敬重这位长公主。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'archive',
      text: '王上召我问话，没有提军册，只问两国的冬天究竟哪里更冷。我俯身摸了摸官袍内补了两次的袖口。军士在雪里站一夜不会因为那雪落在国界这边便少冷一分。回府后我重读「霸」随公函附的亲笔信，信上的条件写得明明白白。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '你若肯在交割文书上写实数，我便在另一侧署名。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我愿署名，但不会让此事变作私下递出的效忠书。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '写明你代表谁，有异议的人也就知道该向谁开口。',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '臣的职责在「提艾」，臣的账也经得起两国一起算。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '边镇两边都留下签收，没人能将援助说成私相授受。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「霸」的亲笔手记',
      text: '第一次有人叫我储君，是在一场火后。宫中库房烧塌了半面墙，管事们忙着争论该由哪一司领罚，没人记得先把被烟呛伤的织女抬到风口。我指挥人抬门板，连抬了六趟。第二天上奏的文书却说，长公主一见烟起就料中祸根，命令如神。连我亲手抬过的那块门板也写成了仪仗里的红漆舆。\n我叫人把奏折拿回来改。执笔人很惶恐，以为我嫌夸得不够。他问究竟谁先看见烟、哪一个人想出拆门板的主意。我一个都答不上来。那时我才懂得，别人把功劳全给我，有时是因为他们很清楚我也记不住本该得到功劳的人。\n后来我在几处王府都留下了自己的耳目。起初我说服自己，只是想知道下一回哪道门会先起烟。渐渐地，我连弟妹们同谁一起喝茶也知道。一个冬夜，妹妹来找我借剑穗，话到嘴边，先朝窗外望了一眼。我明明是她最亲近的长姐，却成了让她进门先看窗外的人。\n我把那块当年从烟里搬出来的旧门板留在殿后，赏赐名单照旧由两个人分别誊写。每逢有人说我天生该坐在最高处，我便去摸一摸木头上没有漆掉的指印。位置有高下，门板上的分量从来不因为站在哪一头便轻些。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '老卒的口供揭出倒卖旧衣的一整条账链。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「旗」的亲笔手记',
      text: '少年时我在神庙檐下避雨，遇到一个白头的年轻人。他坐在石桌边收残局，只收白子，不收黑子。我以为他在等对手回来，便也跟着等。直到雨停他才把黑子一枚枚翻过来，底下压着的是十七个井口的水位。那天庙里的纸都拿去给灾民写路引了，他怕记错，只好借一盘棋记下没办完的事。那是我头一次见「法」。\n我替他找出两处数目矛盾的井口，自以为替他省了一趟路。他偏偏换上草鞋，把两处都走了一遍。我问他是不是信不过我的推演。他把我带到井边，一个老妇正用竹篮吊水，篮底漏得厉害，每回提起来只剩半瓢。簿子上的数可以相等，老人一天来回多少趟却未必相等。\n多年后入了王府，我仍然喜欢预先算尽各种可能。有人说这样做是得了天赋，也有人讨厌我连送礼该买几盒点心也要掂量。很少有人知道我把每次没算中的事都写在棋盘背面。第一条是井水，第二条是来迟的竹篮，第三条是那天我们陪老妇把最后两桶水提回去的时候，她留在我掌心里的一粒炒豆。\n我想为王爷铺的路，终归得让人踩着走。这些看起来不值一子的东西，才是我迟迟不敢在最后一着上落手的缘故。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'sovereign',
      mood: 'calm',
      text: '我赏识你看清了哪笔账该由谁来担。',
      options: [
        {
          text: '公开交割布料',
          next: 'chapter2_choice0',
        },
        {
          text: '先听缺衣者陈述',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第三章 · 交出去的兵符',
      text: '议政殿里，收兵符的人已站在我的座位后面。我放下官帽，让他当着众人清点库中印数。过去我总想把所有事情都握在手里，今日却发现真正能留下的是一套换个人也能查清的账。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'road',
      text: '归家的路上有个年轻兵士叫住我，举起袖子给我看新缝的营号。他还没有听说朝堂上发生了什么。他只知道今年冬衣终于按名册发到自己手里。那一刻，我反倒可以平心静气地走回殿中。「尺」把马停在路边，她一路从港口赶来，只想知道我是否还认这批衣。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'admiral',
      mood: 'calm',
      text: '他们收了你的兵符，也收不走士卒身上的冬衣。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我过去以为符印在我手里便算尽职，原来领衣的人还得走那么远。',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'admiral',
      mood: 'calm',
      text: '若只能带走一样，你带走那道符还是他们的名字？',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '臣可以还符，不能把活人还给一本空账。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '交割册最后一张纸比前面的薄，照着天光能看出多年擦去的旧数。我一直以为错都出在接我职的人手里，直到认出纸角那枚我年轻时常按反的私印。那年我急着整军，将未到校场的人一概记作缺额，连染病卧床的也没有另起一栏。今日有人借这旧规抹掉新兵的名字，第一笔竟是我自己开的头。我请书吏重新磨墨，旁人还当我要追填军功，目光全挪到已交出去的兵符上。我端端正正把自己旧日的职衔写回差错旁。此后要我留下还是要我去职，都得让领不到衣的人先看过这一行。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'road',
      caption: '结局 · 交符保册',
      text: '我交还兵符时带走一份准许公开的军籍。自此每年冬衣发到何人手中，各营都可查验。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'road',
      caption: '结局 · 担任两岸监交',
      text: '我以「提艾」丞相的名义与「霸」共署交割章程。边境的第一场雪落下时，两岸校场都换好了冬衣。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'road',
      caption: '结局 · 留下接受廷议',
      text: '我列出自己任兵部尚书时漏查的第一笔旧账。指摘我的人得以发言，那些被除名的士卒也得以回来。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'admiral',
      mood: 'calm',
      text: '丞相还要我送哪份文书？',
      options: [
        {
          text: '交符保册',
          next: 'chapter3_choice0',
        },
        {
          text: '担任两岸监交',
          next: 'chapter3_choice1',
        },
        {
          text: '留下接受廷议',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '新军册送到最后一营那天，曾经没有名字的士卒亲自点完了人数。',
    chapter1_choice1:
      '兵部旧封缄留在案卷里，那位肯替我保管副本的小吏终于升任了主簿。',
    chapter2_choice0:
      '两岸交割的首批布上有两种官印，裁成冬袍以后已经分不清哪匹来自哪里。',
    chapter2_choice1:
      '那个不肯再穿旧衣的老卒回乡时，背上终于有一件为他量过尺寸的新袍。',
  },
}
