// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'archive',
      chapter: '第一章 · 东宫停了一盏灯',
      text: '父王召我去看宗谱，殿里只点了半数的灯。他一页页翻到我出生的那年，叫我亲手摸摸装订时多出来的针孔。送养文书已在他手里，他没有问我知不知道，只问我还能把太子二字用多久。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '东宫的旧戏台下藏着一排身高刻痕。妹妹每年都要同我比一次，有一年她穿了底厚的靴子，硬是多出半寸。我没有揭穿，只在刻痕旁画了一只歪歪扭扭的小靴。父王偶尔从那里经过，见我们蹲在地上弄脏衣摆，也不过说一声别耽误晚课。\n后来戏台翻修，管事问这些旧木料该如何处置。妹妹已经在异国，我特意绕过去看，才发现最早那几年的标记旁边都是同一个人的手笔。那时我们尚不会写字，有人替我们把年岁一笔笔记下。字形和父王批我的第一份功课时分毫不差。\n谁都知道东宫的东西总有来处，一口好剑、一匹快马，都得有人先在呈单上签字。可我一直以为那些歪斜的刻痕原不必有人批准。我把那段旧木头锯下来留在案旁，有一日父王认出它，竟问我是不是真的还记得自己那年有多高。我随口应了一句，却没看见他的手在木头上停了多久。\n如今有人打算靠一份文书量尽我的一生，我最想问的竟不是王位归谁，而是替我记下那第一寸身量的人，究竟在什么时候决定把手收了回去。有些话坐在王座上也未必问得出口，我愿趁还有机会，先走到那块旧木头跟前。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'temple',
      text: '我穿过长廊，往日同我饮酒的侍从早把酒盏收起。只有妹妹「画」出关前留下的一串风铃仍响着。我忽然明白她为什么在临行那天一遍遍问我，若有人把我们换个名字，我们还认不认得彼此。我带着那串风铃去了神庙，门内等我的是「法」，门外是捧着空瓢的人。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'oracle',
      mood: 'calm',
      text: '殿下可以来问我，但庙外排队的人也在等一个答复。',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '有人等水，有人等着听孤何时被废，先生看见的可都是同一群人？',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'oracle',
      mood: 'soft',
      text: '臣所见的是今晚亲自来问话的人，殿下所求又是谁的答复？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'angry',
      text: '孤要的答复，不能让一本宗谱替天下人说。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '「法」答应出席，同时要求把灾民的请愿列在祭辞前。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'temple',
      caption: '来信 · 「法」的亲笔手记',
      text: '国神庙有一只碗，边沿裂开两道细纹。初接祭司衣冠的那年，师父把庙里最好的玉杯和这只碗一起给我，让我自己挑用哪一只盛茶。我挑了破碗，以为这是问我肯不肯守清贫。他叹了口气，把玉杯拿去给候在门外的产妇盛热水。后来我才知道，那只破碗轮到谁洗，谁的手指就会被划出一点血。\n从那以后我常在夜里去洗茶具。旁人总把一件寻常的小事当作修行，其实我是在数一天之中有多少人来过庙，他们喝了几杯，在怎样的地方停留。孩子们把甜渣留在碗底，士卒喝茶时总留出一只握缰的手，心里有话没说的人会把茶叶梗折成两截。隔着一只碗，人情竟比站在祭台上看得清楚。\n有一年冬祭，我在台上许诺春来会开新渠。第二年春汛冲毁了已经挖好的渠口，百姓把我送去的种子退了回来。他们没有说神明不灵，只问当日的诺言是否也随着水走了。我在渠边搭了三个月的草棚，直到第一株稻苗抽青，才有人愿意重新请我喝茶。\n这段旧事我很少在朝堂上讲。天命说起来只要两个字，兑现一句话，却可能花掉一个季节。若有人来求我替他宣示天命，我想先问他，愿意在那口漏水的渠边住多久。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '愿意赴约的人带来真实消息，也有人带着父王的耳目。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'temple',
      caption: '来信 · 「机」的亲笔手记',
      text: '我二十岁那年第一次点冬衣。册上二百四十人，库里二百四十件，我当着全营的面报了无误。夜里巡帐，却见一个兵士披着两层夏衣坐在火盆边。他不肯告诉我把冬衣给了谁，只请我摸一摸最小那件衣裳的肩。我才知道那件衣裳原先发给一个已经长高的孩子，领到它的人都穿不上，又谁都不敢承认自己领了不合身的东西。\n次日我命裁衣的人到营中给每个人重新量肩。有个兵士始终不肯脱下外袍，衣匠隔着衣裳便说他左肩比右肩低半寸。他的肩伤是替上官牵马时摔的，若被查出，伤饷要从那个上官的俸中出。两件看似全无关系的小事，竟只隔着一层布。\n这件事后来写进兵部的规程，底下列的却是我的官衔，而不是最先让我摸那件衣裳的兵士。我回营找他，才发现自己甚至不记得他的籍贯。送给两百四十个人的衣裳都数对了，我却漏掉了其中一个人。\n这几年每次核账，我在数字旁总留一条窄边，专记哪一个人亲手碰过这笔数。别人的卷宗照抄起来容易，空白处这些细小的名字最难补。若有一天连我自己也得被人查，这些窄边就该由后来者亲自打开。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'oracle',
      mood: 'soft',
      text: '臣愿听殿下讲完今夜发生的事。',
      options: [
        {
          text: '到神庙求祭议',
          next: 'chapter1_choice0',
        },
        {
          text: '召集东宫旧属',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'temple',
      chapter: '第二章 · 香案前的条件',
      text: '「法」没有跪。他请我同他沿着庙中的木廊走一圈，看看那些在墙上留下掌印的孩子。他说民心不像印泥，按下去便是我的。我很想笑他天真，可我认出其中一只歪歪斜斜的手印，那是儿时的我自己。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'east',
      text: '回到东宫，密使呈上的信揭开了「画」的身世。我本可拿这件事逼她永远留在异国，却记起父王照着针孔数我余日的手指。我必须亲自选一次，要不要做同样的事。我让人把祭议条款送还神庙，国师随来使入东宫，要取一句我亲口应下的话。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'oracle',
      mood: 'calm',
      text: '你可以令我在祭台上站到日落，不能命令别人相信。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '你要我在井边当众许诺，我若做到了，储君也仍须受人追问么？',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'oracle',
      mood: 'calm',
      text: '倘若殿下的妹妹明日就回来，她想看见的是怎样的东宫？',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '我的位置靠什么撑着，我会让她亲眼看。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '百姓在观礼前已经知道太子应下了哪些责任。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'east',
      caption: '来信 · 「画」的亲笔手记',
      text: '王妃从不夸我人物画得像。她指着满纸端正的五官，问我能不能凭这幅画认出一个背过身去的人。我赌气在院里坐了一整天，只画背影。送茶的宫人总用左肩抵门，浇花的人提水时手指会轻轻弹两下桶耳，而母亲走到门槛前，总有半步像是在等什么人。\n出质的诏书下来，教习拿来男子的衣裳，要求我把那些女儿家的小动作都藏好。我照着他的步子走了七趟，最后一趟在门槛前停住，他竟露出满意的神色。后来我想明白，他满意的是我看起来愿意服从，至于我像不像王子，恐怕从来没有人认真在意。\n出关那天我往车外看，熟悉的背影越来越小。我怀里揣着没有寄出的画，画上母亲等候的那半步仍留着空白。车夫怕我哭，给我一块带盐的糖，说人在路上失去水分容易病。我含了很久才尝出甜味，忽然想亲手给一个完全不相识的人画一幅画。\n到「安谧」以后我常在坊间写生。许多人以为这是被冷落的质子打发日子的闲情，其实我在记一个个将来愿不愿意替我作证的人。若我能认出他们背过身时的样子，或许有一天他们也会认出，我穿什么衣裳都还是我自己。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '她回国时带着那封信，当面对照我的承诺。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'east',
      caption: '来信 · 「旗」的亲笔手记',
      text: '少年时我在神庙檐下避雨，遇到一个白头的年轻人。他坐在石桌边收残局，只收白子，不收黑子。我以为他在等对手回来，便也跟着等。直到雨停他才把黑子一枚枚翻过来，底下压着的是十七个井口的水位。那天庙里的纸都拿去给灾民写路引了，他怕记错，只好借一盘棋记下没办完的事。那是我头一次见「法」。\n我替他找出两处数目矛盾的井口，自以为替他省了一趟路。他偏偏换上草鞋，把两处都走了一遍。我问他是不是信不过我的推演。他把我带到井边，一个老妇正用竹篮吊水，篮底漏得厉害，每回提起来只剩半瓢。簿子上的数可以相等，老人一天来回多少趟却未必相等。\n多年后入了王府，我仍然喜欢预先算尽各种可能。有人说这样做是得了天赋，也有人讨厌我连送礼该买几盒点心也要掂量。很少有人知道我把每次没算中的事都写在棋盘背面。第一条是井水，第二条是来迟的竹篮，第三条是那天我们陪老妇把最后两桶水提回去的时候，她留在我掌心里的一粒炒豆。\n我想为王爷铺的路，终归得让人踩着走。这些看起来不值一子的东西，才是我迟迟不敢在最后一着上落手的缘故。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'oracle',
      mood: 'calm',
      text: '先把许给守井人的话兑现，再谈你的冠。',
      options: [
        {
          text: '公开祭祷条款',
          next: 'chapter2_choice0',
        },
        {
          text: '给妹妹写一封亲笔信',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'east',
      chapter: '第三章 · 门开之后',
      text: '我率东宫旧部入宫，向父王索要监国的印玺。宫门开时没有想象中的欢呼，只有内侍把旧王的朝靴从台阶上收走。父王坐在空殿里问我敢不敢坐下。我等了那么多年才走到这里，忽然发现王座上方漏着一线雨，打湿了他背后的一块衣料。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'east',
      text: '余波未平，「画」便带着自己的支持者回到都城。我收到拘押她的请示和她递来的朝见帖，两张纸用的竟是同一种儿时的梅花笺。谁掌权，谁就有权决定另一张纸还能不能见到天光。「画」越过门槛，朝见帖擦着我的指尖落在两份实录之间。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'painter',
      mood: 'calm',
      text: '哥哥，你知道我的身世，我也见过父王留下的文书。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '你从城外走进来，身后有多少人也在等我的话？',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'painter',
      mood: 'cold',
      text: '他们想听我们亲口说，也想有一天还能读到今日真正说过什么。',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '传我的话，今日朝会要留两份实录。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '内侍捧来两盏照旧例要进给父王和储君的热茶，走到殿中突然不知道该把哪一盏递给谁。父王伸手接过凉得快的那只，像从前宴散以后留给我的样子。刹那间我几乎愿意相信，只要我跪下行礼，身高的刻痕和那年多出来的半寸就还在旧戏台上。但门外答应随我入宫的人也有父母，一道废储诏令下来，他们的家门同样保不住。妹妹站在殿阶上，没有叫我太子，也没有叫我哥哥。她等的是我接下来凭什么留下他们的性命，又凭什么拿走。茶气散尽，我听见杯盖终于在自己手里落了底。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'east',
      caption: '结局 · 履约称王',
      text: '我在祭议和百官的见证下受印，命人把父王的退位文书连同我的身世一并公示。往后每一次用印，人们都可以问我凭什么。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'east',
      caption: '结局 · 弑父夺位',
      text: '我逼父王交出王印，那场争执最终夺去了他的性命。我称王那天便下令囚住来争位的「画」，也失去了那个愿意叫我哥哥的人。她的盟友带走朝见帖，故事传遍两岸。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'east',
      caption: '结局 · 与妹妹约法',
      text: '我暂摄国政，让「画」带着自己的支持者列席公议。二人之间的亲情难复当初，但天下人看见宫门还开着。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'painter',
      mood: 'cold',
      text: '今日若还有一句真话，我们就当着大家说。',
      options: [
        {
          text: '履约称王',
          next: 'chapter3_choice0',
        },
        {
          text: '弑父夺位',
          next: 'chapter3_choice1',
        },
        {
          text: '与妹妹约法',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '旧祭辞仍在神庙门前，故意把灾民所请排在王号上方的那一行从未移走。',
    chapter1_choice1:
      '东宫来赴约的旧属后来有人辞官，有人留下，我让史官照实记下每个人的去向。',
    chapter2_choice0:
      '井边的人至今保存着祭礼上的条款，春汛时便拿来向东宫索要答复。',
    chapter2_choice1:
      '妹妹随身留下了那封亲笔信，后来有关我的记载里多了一份无人能改的证词。',
  },
}
