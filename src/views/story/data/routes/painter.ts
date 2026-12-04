// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第一章 · 家书上的空格',
      text: '送别宴上，他们让我扮作王子，照着一张写好的家书给父王请安。家书上连我应该在哪个字旁落泪都标出来了。我把眼泪忍住，偏偏在纸上留下了一滴墨，盖住了那个他们替我选好的称呼。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '王妃从不夸我人物画得像。她指着满纸端正的五官，问我能不能凭这幅画认出一个背过身去的人。我赌气在院里坐了一整天，只画背影。送茶的宫人总用左肩抵门，浇花的人提水时手指会轻轻弹两下桶耳，而母亲走到门槛前，总有半步像是在等什么人。\n出质的诏书下来，教习拿来男子的衣裳，要求我把那些女儿家的小动作都藏好。我照着他的步子走了七趟，最后一趟在门槛前停住，他竟露出满意的神色。后来我想明白，他满意的是我看起来愿意服从，至于我像不像王子，恐怕从来没有人认真在意。\n出关那天我往车外看，熟悉的背影越来越小。我怀里揣着没有寄出的画，画上母亲等候的那半步仍留着空白。车夫怕我哭，给我一块带盐的糖，说人在路上失去水分容易病。我含了很久才尝出甜味，忽然想亲手给一个完全不相识的人画一幅画。\n到「安谧」以后我常在坊间写生。许多人以为这是被冷落的质子打发日子的闲情，其实我在记一个个将来愿不愿意替我作证的人。若我能认出他们背过身时的样子，或许有一天他们也会认出，我穿什么衣裳都还是我自己。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'brothel',
      text: '到了「安谧」，质子府给我的第一件东西竟是一册别人的日常起居录。前一位主人每月都在同一天生病，每次都用同一种药。我翻到末页才明白，那是他唯一能出门看望朋友的借口。我头一回拿着出诊的帖子走进乐坊，「锤」抱着琵琶打量了我很久。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'drummer',
      mood: 'calm',
      text: '殿下来听曲，为什么一直在画台下的人？',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '台上人人记得你的曲，台下却有人连姓名也不曾被记过。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'drummer',
      mood: 'smile',
      text: '殿下自己的出行也是别人替你记，难道就从来不想改一笔？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '若连出门的理由都由他们写，我就另起一本。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '质子府真正可支用的银钱第一次落在我眼前。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'armory',
      caption: '来信 · 「锤」的亲笔手记',
      text: '教我弹第一支曲的先生只剩三根能使力的手指。他总说一支曲只要有三个音弹得对，剩下的可以请观众用耳朵替你补完。我当然不服，悄悄学了城里最有名的曲谱，练得指甲剥去一层，登台时从头到尾一音不错，台下却只有倒茶的声音。\n先生让我下台去看看听曲的人。坐在最边上的船妇并非不想听，她一直盯着漏雨的窗沿，怕弄湿了怀中的账本；中间的脚夫往门口望，是在等一个迟到的同伴；打扮得最体面的那位客人，甚至刚刚收到了家里的丧信。我只顾把自己的曲弹对，却没有留出一个音让别人走进来。\n第二次上台我把中段放慢了半拍。船妇用手肘挪开茶盏，脚夫的同伴正巧在那一拍跨进门，最后那位客人低着头落了一滴泪。我没有因此成为了不起的乐师，只是从那天起，知道同一桌人原来能听见截然不同的曲。\n后来有人重金买我一双听得准的耳朵，叫我把席间的每句话都带回去。我答应过一些事，也因此欠过一些人。每当夜深收琵琶，总能想起先生那三根手指，他教的是让我听见旁人，可从没教我该把听见的每一句话卖给谁。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '我记住三条能在城门关闭后送出家书的水路。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'armory',
      caption: '来信 · 「钻」的亲笔手记',
      text: '我的铺子开张时只接到一桩生意，是修一把断在中间的剪子。来客把两半剪子包在同一块布里，嘴上却说得极硬，说若修不好便罢了，不过两文钱的东西。我看断口已磨光，知道她把这东西来回拿出来看了许多次，才有今日这副若无其事的样子。\n我忙了一个下午，仍看得见接缝。她来取货时我把剪子藏进抽屉，想退她的钱，她却偏要看。她试着剪开一截粗线，忽然笑了，说先夫过去用它给孩子裁衣，总说它太钝，若修到一点痕也没有，倒不像原来的了。\n过了许久我才知道，她之所以肯走进一家没人光顾的新铺子，是因为看见我右脸上的疤。她说脸上的旧伤尚且能带着过日子，剪子上留一道印又有什么要紧。从那以后铺子里的旧物我都多问一句，这一道旧痕，客人究竟要不要留。\n后来来找我的人越来越少提剪子，只要我交出一件看不到来处的成品。我接过一些，也拒过一些，唯有那张两文钱的收条一直压在炉砖底下。有人拿来再贵重的铁，若先要我把收条扔进炉火，我都得想想这桩生意究竟要买走什么。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'drummer',
      mood: 'smile',
      text: '你要是能记住乐工的脸，我就把真正的账给你看。',
      options: [
        {
          text: '向书吏学记账',
          next: 'chapter1_choice0',
        },
        {
          text: '借问诊走访街市',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'armory',
      chapter: '第二章 · 画完一双手',
      text: '「钻」送来的画笔摆在两只空茶盏之间，「锤」坐在窗边调弦。我起初把他们当作两件终于到手的筹码，直到画到他们的手才发现，一只手上全是烫过的白痕，另一只手的指甲磨得几乎见肉。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'armory',
      text: '我把原拟的效忠誓词收起来，请他们在画纸背面各写一个想要的条件。纸上传回来时只有两行，一行要按时付钱，另一行要有权拒绝。我第一次觉得自己的情报网有了可以站住的根。「钻」把约书推回来，手指点在一处还没有填满的空白上。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '东西能改，条件也能改，签之前想清楚。',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '我从前总等父王把条件写完，后来才发觉纸背还有地方。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '若你真想让人追随，纸背写下的两行，你准备让谁签？',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '这两条，也适用于我以后请来的每一个人。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '商路上的人带来母妃旧日书信的下落。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'east',
      caption: '来信 · 「墨」的亲笔手记',
      text: '东宫的旧戏台下藏着一排身高刻痕。妹妹每年都要同我比一次，有一年她穿了底厚的靴子，硬是多出半寸。我没有揭穿，只在刻痕旁画了一只歪歪扭扭的小靴。父王偶尔从那里经过，见我们蹲在地上弄脏衣摆，也不过说一声别耽误晚课。\n后来戏台翻修，管事问这些旧木料该如何处置。妹妹已经在异国，我特意绕过去看，才发现最早那几年的标记旁边都是同一个人的手笔。那时我们尚不会写字，有人替我们把年岁一笔笔记下。字形和父王批我的第一份功课时分毫不差。\n谁都知道东宫的东西总有来处，一口好剑、一匹快马，都得有人先在呈单上签字。可我一直以为那些歪斜的刻痕原不必有人批准。我把那段旧木头锯下来留在案旁，有一日父王认出它，竟问我是不是真的还记得自己那年有多高。我随口应了一句，却没看见他的手在木头上停了多久。\n如今有人打算靠一份文书量尽我的一生，我最想问的竟不是王位归谁，而是替我记下那第一寸身量的人，究竟在什么时候决定把手收了回去。有些话坐在王座上也未必问得出口，我愿趁还有机会，先走到那块旧木头跟前。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '乐坊以自己的信誉担保，将回国的消息送出关。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'east',
      caption: '来信 · 「蝶」的亲笔手记',
      text: '儿时我有一件最喜欢的衣裳，衣角上绣了两只翅膀大小不一的蝴蝶。宫里擅长针线的人很多，母亲偏不许别人替她重绣，说若两只翅膀长得一模一样，怎么知道哪只是飞回来的那一只。我一直记得她说这话时笑的样子，却记不清后来那件衣裳丢在了哪一天。\n宗室宴会上，哥哥们叫我把花藏进别人的杯里，等长辈发现再指认是另一个孩子干的。他们把这当成游戏。我若不肯，受罚的便是替我梳头的侍女。那年我照着他们的意思指过一次人，那个被指认的孩子之后再也没有到我院中来过。人人都知道我爱哭，却没人问过我究竟为了谁哭。\n几年后在花市，我认出了长大后的她。她正在教小徒弟用竹篾弯一双不对称的翅膀。我本想上前叫住她，又怕她只得在街上向我行礼。我绕了一圈，从摊前买了一盏她做的灯。她接铜钱时看了我一眼，问我是不是还记得那只杯子。我点头，她于是把多收的两文退给了我。\n我一直带着那两文钱。想叫欺负过我的人付代价，也得承认有些亏欠在我自己身上。如果后来有人问我第一次学会不躲在花香里是什么时候，我想就是那日，我站在一个被我伤过的人面前，终于让她自己把话说完。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '你握笔的那只手，不用替旁人发抖。',
      options: [
        {
          text: '签下双方的约定',
          next: 'chapter2_choice0',
        },
        {
          text: '先付首月报酬',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'east',
      chapter: '第三章 · 回国的颜色',
      text: '城门下挂着兄长新换的旗号，接我的仪仗里却没有一个熟悉的人。我取出那封写着我身世的旧信，纸角已经磨软。王妃与侍卫的往事不能替我决定今日要不要踏进自己的故国。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'east',
      text: '我让随行的人分别选择留在城外还是陪我进门。有人解下我的佩符还给我，我向他道谢。到了此刻才知道，留下的人若有转身离开的资格，那一句殿下才真正属于我。进殿时「墨」遣开了替他执笔的人，要我看着他的眼睛说话。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'prince',
      mood: 'calm',
      text: '你回来了，城门外等的那些人知道你打算说什么吗？',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '他们知道我来讨一个说话的位置，也知道你未必肯给。',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'prince',
      mood: 'cold',
      text: '那你想怎样走进这道门，随我的仪仗，还是和他们并肩？',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'cold',
      text: '请把门开在白日里，我要当着城里人的面回家。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '宫门内摆着两张案，一张放王子的玉册，另一张放未嫁王女往来的名录。执笔人把我领到两张案中间，呆站半天，不晓得该向哪边请示。我自己取了一张空纸，先画下门外三个人的背影。其一会向左歪，是这些日子替人赶车磨伤了肩，其一握着琵琶，向来不愿在台下先低头，还有一个总把右脸藏进光影的交界处。他们肯送我回国，却谁也没有把自己交给我做赌注。我收起这幅画，请执笔人在两个旧册旁各放一张椅子。哥哥看出我还想添第三张，目光落在我空着的手上，那里原先攥着父王给的虚名。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'east',
      caption: '结局 · 公开争位',
      text: '我当众递上自己的治理章程和身世文书，承认没有血缘可以担保我。朝议第一次为这个被送走的女儿留了位置。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'east',
      caption: '结局 · 接受拘押后申辩',
      text: '宫门在我身后关上，城外的同伴依约公开了约书。禁闭的日子里，我收到越来越多署着真名的家信。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'east',
      caption: '结局 · 争取封地自治',
      text: '我带着愿意同行的人返回边城，把第一张地契交给重开作坊的匠人。那块土地成了我日后再入朝堂的凭据。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'prince',
      mood: 'cold',
      text: '亲缘的事不必藏了，我想听你的打算。',
      options: [
        {
          text: '公开争位',
          next: 'chapter3_choice0',
        },
        {
          text: '接受拘押后申辩',
          next: 'chapter3_choice1',
        },
        {
          text: '争取封地自治',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '教我记账的书吏寄来一张空白支用单，这次由我自己填想要的数。',
    chapter1_choice1:
      '每逢城门早闭，那三条水路上仍有一条小船替远行的人送家书。',
    chapter2_choice0:
      '母妃那封旧信终于回到我手中，纸尾是侍卫画的一朵不成样子的小花。',
    chapter2_choice1:
      '乐坊头回收到不必抵押乐器的现钱，把那个日子记作了开张日。',
  },
}
