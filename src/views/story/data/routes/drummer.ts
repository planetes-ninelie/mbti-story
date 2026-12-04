// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
import type { Story } from '../../types.ts'
export const story: Story = {
  start: 'chapter1',
  nodes: {
    chapter1: {
      kind: 'narration',
      scene: 'brothel',
      chapter: '第一章 · 少了一弦的曲子',
      text: '我在台上故意弹漏一个音。寻常看客只当是新曲，后排有个人却立刻起身，说明他知道那个音原是传给谁的。散场后他递来的不是密令，而是一串被扣下工钱的乐工名字。',
      next: 'memory',
    },
    memory: {
      kind: 'narration',
      text: '教我弹第一支曲的先生只剩三根能使力的手指。他总说一支曲只要有三个音弹得对，剩下的可以请观众用耳朵替你补完。我当然不服，悄悄学了城里最有名的曲谱，练得指甲剥去一层，登台时从头到尾一音不错，台下却只有倒茶的声音。\n先生让我下台去看看听曲的人。坐在最边上的船妇并非不想听，她一直盯着漏雨的窗沿，怕弄湿了怀中的账本；中间的脚夫往门口望，是在等一个迟到的同伴；打扮得最体面的那位客人，甚至刚刚收到了家里的丧信。我只顾把自己的曲弹对，却没有留出一个音让别人走进来。\n第二次上台我把中段放慢了半拍。船妇用手肘挪开茶盏，脚夫的同伴正巧在那一拍跨进门，最后那位客人低着头落了一滴泪。我没有因此成为了不起的乐师，只是从那天起，知道同一桌人原来能听见截然不同的曲。\n后来有人重金买我一双听得准的耳朵，叫我把席间的每句话都带回去。我答应过一些事，也因此欠过一些人。每当夜深收琵琶，总能想起先生那三根手指，他教的是让我听见旁人，可从没教我该把听见的每一句话卖给谁。',
      caption: '旧事 · 我的记忆',
      next: 'chapter1_scene',
    },
    chapter1_scene: {
      kind: 'narration',
      scene: 'brothel',
      text: '我走到后院，看见最年幼的击鼓手把吃剩的米糕藏进鼓肚。他还不知道鼓皮会返潮。以前我总说只替出得起价的人传话，今日却亲手把这份没有酬劳的名册塞进了琵琶袋。后院角门只开了一线，「钻」坐在门槛外，听我把漏掉的那个音补上。',
      next: 'chapter1_visit',
    },
    chapter1_visit: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '你少弹了一个音，谁听出来了？',
      next: 'chapter1_response',
    },
    chapter1_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '台下听错的人已经走了，留下的人才真正知道曲子该唱给谁。',
      next: 'chapter1_question',
    },
    chapter1_question: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'cold',
      text: '从前你只管递曲谱，今日这支曲打算替谁留一拍？',
      next: 'chapter1_reply',
    },
    chapter1_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '今夜这支曲子，我想替台下的人弹一次。',
      next: 'chapter1_answer',
    },
    chapter1_choice0: {
      kind: 'narration',
      text: '客人们各领走一行，账簿被扣也有人记得原数。',
      next: 'chapter1_choice0_letter',
    },
    chapter1_choice0_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「钻」的亲笔手记',
      text: '我的铺子开张时只接到一桩生意，是修一把断在中间的剪子。来客把两半剪子包在同一块布里，嘴上却说得极硬，说若修不好便罢了，不过两文钱的东西。我看断口已磨光，知道她把这东西来回拿出来看了许多次，才有今日这副若无其事的样子。\n我忙了一个下午，仍看得见接缝。她来取货时我把剪子藏进抽屉，想退她的钱，她却偏要看。她试着剪开一截粗线，忽然笑了，说先夫过去用它给孩子裁衣，总说它太钝，若修到一点痕也没有，倒不像原来的了。\n过了许久我才知道，她之所以肯走进一家没人光顾的新铺子，是因为看见我右脸上的疤。她说脸上的旧伤尚且能带着过日子，剪子上留一道印又有什么要紧。从那以后铺子里的旧物我都多问一句，这一道旧痕，客人究竟要不要留。\n后来来找我的人越来越少提剪子，只要我交出一件看不到来处的成品。我接过一些，也拒过一些，唯有那张两文钱的收条一直压在炉砖底下。有人拿来再贵重的铁，若先要我把收条扔进炉火，我都得想想这桩生意究竟要买走什么。',
      next: 'chapter2',
    },
    chapter1_choice1: {
      kind: 'narration',
      text: '「钻」透过铜制腰牌认出收钱人的来路。',
      next: 'chapter1_choice1_letter',
    },
    chapter1_choice1_letter: {
      kind: 'narration',
      scene: 'palace',
      caption: '来信 · 「虹」的亲笔手记',
      text: '我和哥哥初遇的那一天，雪把脚印盖得太快，我走几步就忘记自己从哪条巷子出来。最冷的时候我听见有人切萝卜，刀下每切一声，就有一小块雪从屋檐掉下来。我蹲在檐底数到了十九，以为第二十声便能闻见汤味。没想到先闻见的是一条带着草木气息的旧围巾。\n那条围巾是哥哥的，汤却是他拿刚买的鞋垫同人换的。许多年里他一直说那鞋垫本就不合脚，我也一直假装相信。山上过冬的头一年，我偷偷自己缝了一双，把边缘缝反了，只好塞进一只旧鼓里。等下山去找，鼓皮已经潮坏，里面只剩两团软软的棉絮。\n人们都说我运气好。我走山路时木剑恰巧勾住树杈，替我挡下滚石；我在河边打水，水桶恰好撞开一个暗流，把别人的行囊送回岸边。可我记得的好运不是这些，是我在数第二十声的时候，还真有人肯停下脚步，替一个陌生孩子把鞋垫换成热汤。\n所以我喜欢收各种无用的小玩意。少一只角的木马、系不上头发的短绳、颜色难看的小石子，只要有人说送给我，我就留着。谁知道哪一天，这件无用的小东西会变成另一个人愿意认得我的理由。',
      next: 'chapter2',
    },
    chapter1_answer: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'cold',
      text: '账放在这里，我替你认一认这枚扣。',
      options: [
        {
          text: '借点曲传出名册',
          next: 'chapter1_choice0',
        },
        {
          text: '亲自去找剑匠',
          next: 'chapter1_choice1',
        },
      ],
    },
    chapter2: {
      kind: 'narration',
      scene: 'palace',
      chapter: '第二章 · 不值钱的一句好话',
      text: '质子府的门房让我走后门，我偏偏抱着琵琶在正门外坐下弹了一支最笨的儿歌。过了很久，「画」亲自来开门，说她小时候也学过，只是每回唱到末句就被教习喝止。',
      next: 'chapter2_scene',
    },
    chapter2_scene: {
      kind: 'narration',
      scene: 'palace',
      text: '她请我把一封信送回「提艾」，信上却留着空白的署名。我问她是要我代作亲信，还是要我做一个能同她说实话的人。她拿起画笔签了名，墨迹晾干以前，谁也没有急着谈报酬。「画」摊开信纸给我看，压纸的小石上留着她握得太紧的指痕。',
      next: 'chapter2_visit',
    },
    chapter2_visit: {
      kind: 'dialogue',
      speaker: 'painter',
      mood: 'calm',
      text: '这封信若是送到了，你想要哪一份封赏？',
      next: 'chapter2_response',
    },
    chapter2_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '封赏先欠着，我想知道是谁要寄信，又想叫谁拿回信。',
      next: 'chapter2_question',
    },
    chapter2_question: {
      kind: 'dialogue',
      speaker: 'painter',
      mood: 'calm',
      text: '若我还不能在信纸上承认自己的姓名，你也肯替我跑这一趟吗？',
      next: 'chapter2_reply',
    },
    chapter2_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'smile',
      text: '名字签在这里，我就知道该把回信交给谁。',
      next: 'chapter2_answer',
    },
    chapter2_choice0: {
      kind: 'narration',
      text: '回城的车队多了几双认得乡音的耳朵。',
      next: 'chapter2_choice0_letter',
    },
    chapter2_choice0_letter: {
      kind: 'narration',
      scene: 'coast',
      caption: '来信 · 「画」的亲笔手记',
      text: '王妃从不夸我人物画得像。她指着满纸端正的五官，问我能不能凭这幅画认出一个背过身去的人。我赌气在院里坐了一整天，只画背影。送茶的宫人总用左肩抵门，浇花的人提水时手指会轻轻弹两下桶耳，而母亲走到门槛前，总有半步像是在等什么人。\n出质的诏书下来，教习拿来男子的衣裳，要求我把那些女儿家的小动作都藏好。我照着他的步子走了七趟，最后一趟在门槛前停住，他竟露出满意的神色。后来我想明白，他满意的是我看起来愿意服从，至于我像不像王子，恐怕从来没有人认真在意。\n出关那天我往车外看，熟悉的背影越来越小。我怀里揣着没有寄出的画，画上母亲等候的那半步仍留着空白。车夫怕我哭，给我一块带盐的糖，说人在路上失去水分容易病。我含了很久才尝出甜味，忽然想亲手给一个完全不相识的人画一幅画。\n到「安谧」以后我常在坊间写生。许多人以为这是被冷落的质子打发日子的闲情，其实我在记一个个将来愿不愿意替我作证的人。若我能认出他们背过身时的样子，或许有一天他们也会认出，我穿什么衣裳都还是我自己。',
      next: 'chapter3',
    },
    chapter2_choice1: {
      kind: 'narration',
      text: '她得以证明途中被截下的一封假信并非亲笔。',
      next: 'chapter2_choice1_letter',
    },
    chapter2_choice1_letter: {
      kind: 'narration',
      scene: 'coast',
      caption: '来信 · 「瓶」的亲笔手记',
      text: '我开铺的第一年，卖得最好的是一枚有缺口的铜镜。它先卖给要出嫁的姑娘，换回一条缀珠的发带；又从姑娘娘家收回来，卖给过关认人的脚夫。镜子在街上绕了三圈，最后回到我手里，缺口也磨得不扎手了。账房问我究竟从这笔生意里赚了多少，我举着算盘算了半日，竟然答不上来。\n那时边境有条古怪的规矩，货物过河须在册上留名，可人若没有货，连自己的名字也登记不上。一名没有行李的妇人跟我借铜镜，说她愿意在对岸把它原样还我。她拿不出抵押，我记性偏偏又很好，看得出她曾经在我的摊前顺走过一小串珠子。我把这两件事都记进账里，才将镜子交到她手上。\n黄昏我去对岸收账，她已经走了，只留下一包缝得扎实的旧布。布里没有镜子，是一份沿河十七处收税摊子的名目，每一项旁边都细细写着实付的钱。她偷过我的东西，也肯替我记最难记的这一笔。自那以后，有权买消息的人总想连提供消息的人一起买走，我总要故意算错一次，让那一串名字从账面上少下去。\n后来有人在珍宝阁看见一面缺角的铜镜，出十倍的价钱我也不肯卖。失而复得的东西，有时要等好几年才知道应当算在哪一栏。',
      next: 'chapter3',
    },
    chapter2_answer: {
      kind: 'dialogue',
      speaker: 'painter',
      mood: 'calm',
      text: '我小时候唱不完的那一句，你能替我补上吗？',
      options: [
        {
          text: '让乐工同行',
          next: 'chapter2_choice0',
        },
        {
          text: '与世子约定回信',
          next: 'chapter2_choice1',
        },
      ],
    },
    chapter3: {
      kind: 'narration',
      scene: 'coast',
      chapter: '第三章 · 散场的余音',
      text: '画舫最后一盏灯将熄时，我把琵琶放回旧木匣，才看见匣底密密地写满了曲名。原来我自以为只是来做一桩差事，已经在这里过完好几个季节。乐工们站在岸上，都在等我给下一场开价。',
      next: 'chapter3_scene',
    },
    chapter3_scene: {
      kind: 'narration',
      scene: 'coast',
      text: '远处的都城也有人等我送信。两个身份并不一定非得毁掉一个，难的是让两边的人都能听见我真正的声音。我调好那根故意弹错的弦，把最后一个音完整地交给了江面。「钻」来渡口接修补好的琵琶匣，见我仍舍不得合上它，便陪我坐下。',
      next: 'chapter3_visit',
    },
    chapter3_visit: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '炉子明早才开，你可以把这支曲子弹完。',
      next: 'chapter3_response',
    },
    chapter3_response: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'calm',
      text: '那明早重开炉火的时候，我的台子也还赶得及搭起来么？',
      next: 'chapter3_question',
    },
    chapter3_question: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '舍不得就留一张曲单，今日的末曲未必是最后一支。',
      next: 'chapter3_reply',
    },
    chapter3_reply: {
      kind: 'dialogue',
      speaker: 'self',
      mood: 'smile',
      text: '散了今日的场，也还可以有下一回。',
      next: 'last_scene',
    },
    last_scene: {
      kind: 'narration',
      text: '开船前，那个爱把米糕藏起来的小鼓手终于问我，他跟着乐班走究竟算乐工还是算密探。我原想逗他说要看今晚的调子是哪一个，见他紧攥行囊的模样，却一下子笑不出来。入行时也有人这样逗过我，等我知道两者有何不同，早已经替他送过三封不该送的信。我解开琵琶匣，将乐班的曲簿和密使的回执分放两处，让他自己挑一册看。他对那堆秘密只看了一眼，倒在鼓谱前蹲了好久，最后问这段反拍能不能改成正拍。船上忽然响起一段谁也没听过的新节奏。我按住琴弦，认认真真替他和完最后一拍。',
      next: 'chapter3_answer',
    },
    chapter3_choice0: {
      kind: 'ending',
      scene: 'coast',
      caption: '结局 · 护送世子',
      text: '我用乐班的车送「画」回到「提艾」，在城门前弹完当年未竟的儿歌。她记得每一句，也记得是谁替她传过信。',
    },
    chapter3_choice1: {
      kind: 'ending',
      scene: 'coast',
      caption: '结局 · 接管画舫',
      text: '我留在画舫，把台前的收入和台后的工钱记在同一册里。密信仍有人传递，乐工从此可以选择接与不接。',
    },
    chapter3_choice2: {
      kind: 'ending',
      scene: 'coast',
      caption: '结局 · 离开密网',
      text: '我把最后一张回执交给「钻」，抱着琵琶沿江献艺。第一首点来的曲子弹错了三回，台下的人却笑得很真心。',
    },
    chapter3_answer: {
      kind: 'dialogue',
      speaker: 'smith',
      mood: 'calm',
      text: '等你自己拿定主意，我陪你走到渡口。',
      options: [
        {
          text: '护送世子',
          next: 'chapter3_choice0',
        },
        {
          text: '接管画舫',
          next: 'chapter3_choice1',
        },
        {
          text: '离开密网',
          next: 'chapter3_choice2',
        },
      ],
    },
  },
  endingNotes: {
    chapter1_choice0:
      '乐工们在新曲里轮流报出自己应得的工钱，满堂听客跟着打了一回拍子。',
    chapter1_choice1:
      '那块用来认人的腰牌最终回到乐坊，改作了谁都可以领用的后台门牌。',
    chapter2_choice0:
      '同行的鼓手走过城门时嘴里还塞着米糕，终于不用再把吃的藏进鼓里。',
    chapter2_choice1: '世子寄回一封署着真名的信，封口上只有一朵歪歪扭扭的花。',
  },
}
