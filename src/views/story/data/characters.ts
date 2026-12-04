// 由 scripts/demo-data.mjs 从角色设定与剧本生成。
export const characters = [
  {
    id: 'vessel',
    name: '瓶',
    mbti: 'INTP',
    title: '边境行商',
    gender: '女',
    nation: '安谧',
    color: '#9a7bbf',
    intro:
      '「瓶」是「安谧」边境的行商。团扇摇得越慢，她开出的价钱往往越高。宝石单眼镜下，过关的货与打听货的人都逃不过她的眼睛。谋士「旗」是她最常照面的买主，而长公主「霸」救过她的命。',
  },
  {
    id: 'banner',
    name: '旗',
    mbti: 'INTJ',
    title: '谋士',
    gender: '男',
    nation: '安谧',
    color: '#5b8fc4',
    intro:
      '「旗」是「安谧」十七王爷「伞」的幕僚。他落座总先抚平袖口，再把棋盘转向来客。王府的每一步进退都经过他的推演，唯有隔着国境的旧友「法」，还记得他也曾在棋局中认输。',
  },
  {
    id: 'sovereign',
    name: '霸',
    mbti: 'ENTJ',
    title: '帝姬',
    gender: '女',
    nation: '安谧',
    color: '#c47bb0',
    intro:
      '「霸」是「安谧」长公主，也是公认的王位继承人。额间一点福痣，寝殿常悬长剑。她能听完最末一席的陈情，也会让耳目把诸王的动静逐一送来，尤其是十七王爷「伞」的。',
  },
  {
    id: 'wanderer',
    name: '骨',
    mbti: 'ENTP',
    title: '游侠',
    gender: '男',
    nation: '安谧',
    color: '#a07bbf',
    intro:
      '「骨」是戴斗笠闯江湖的「安谧」游侠。他爱笑，爱管闲事，挑的偏是有权势的人。宗室早已为五王子办过丧礼，谁也想不到，那顶压住高马尾的旧斗笠下面，竟是族谱上已故的人。',
  },
  {
    id: 'oracle',
    name: '法',
    mbti: 'INFJ',
    title: '国师',
    gender: '男',
    nation: '提艾',
    color: '#5bbf9a',
    intro:
      '「法」是「提艾」大祭司，而立白发，眉心有天印。来庙里求雨的人常能喝到他亲自沏的茶。庙门向百姓开，祭台却被东宫盯上了，太子「墨」正等他给储位一个说法。',
  },
  {
    id: 'butterfly',
    name: '蝶',
    mbti: 'INFP',
    title: '郡主',
    gender: '女',
    nation: '安谧',
    color: '#63bf8a',
    intro:
      '「蝶」是「安谧」七公主，与长姐「霸」自幼亲近。她母族势微，曾受诸王欺凌。衣袖间的花香常引来蝴蝶，那把贴身的小匕首却少有人见过。她记得每一道旧伤，也记得每一个旁观的人。',
  },
  {
    id: 'swordsman',
    name: '剑',
    mbti: 'ENFJ',
    title: '剑客',
    gender: '男',
    nation: '提艾',
    color: '#4fae78',
    intro:
      '「剑」是出身「提艾」的年轻剑客，嘴角下有颗痣，背一柄铁剑。他与义妹「虹」皆是孤儿，一同上山习武。下山后他最先听见的往往是求救声，最晚说出口的往往是自己的委屈。',
  },
  {
    id: 'rainbow',
    name: '虹',
    mbti: 'ENFP',
    title: '剑客',
    gender: '女',
    nation: '提艾',
    color: '#6fc48f',
    intro:
      '「虹」出身「提艾」，用筷子拢着卷发，说话一笑就露出犬牙。她和义兄「剑」一同学武，一柄木剑练得马马虎虎，一双手却能扛起旁人抬不动的重物。她护短，也最爱跟「骨」凑热闹。',
  },
  {
    id: 'minister',
    name: '机',
    mbti: 'ISTJ',
    title: '丞相',
    gender: '男',
    nation: '提艾',
    color: '#5b8fb8',
    intro:
      '「机」是「提艾」丞相，曾任兵部尚书，弱冠白头。他习惯在卷宗旁亲笔记下每一处出入，军中无人敢在他的账上虚报一名士卒。他暗自赏识「安谧」长公主「霸」，本国王上也一直提防着他手中的兵权。',
  },
  {
    id: 'healer',
    name: '护',
    mbti: 'ISFJ',
    title: '院判',
    gender: '女',
    nation: '安谧',
    color: '#63b8a0',
    intro:
      '「护」是「安谧」太医院院判，目光澄澈，善辨药性，也精于用毒。她常把草药带给七公主「蝶」辨认。病簿可以藏进柜里，曾经亲眼见过的伤，她却一直记得。',
  },
  {
    id: 'admiral',
    name: '尺',
    mbti: 'ESTJ',
    title: '海防总司',
    gender: '女',
    nation: '提艾',
    color: '#5b9fc4',
    intro:
      '「尺」及笄便执掌「提艾」海防。折扇一合，港上最有权势的船也得停下验货。她对含糊的承诺寸步不让，却愿意同「安谧」长公主「霸」谈实实在在的条件。',
  },
  {
    id: 'umbrella',
    name: '伞',
    mbti: 'ESFJ',
    title: '王爷',
    gender: '男',
    nation: '安谧',
    color: '#7b9ec4',
    intro:
      '「伞」是「安谧」最年幼的十七王爷，眉间有福痣，常携一把柄中藏剑的油纸伞。旁人只记得他的好脾气，幕僚「旗」却知道，他的六艺足以与长姐「霸」匹敌，也从未真正放下储位。',
  },
  {
    id: 'smith',
    name: '钻',
    mbti: 'ISTP',
    title: '剑匠',
    gender: '男',
    nation: '安谧',
    color: '#c4a35b',
    intro:
      '「钻」在「安谧」城南开剑铺，右脸两道交叉旧疤常被刘海遮住。客人拿铁料找他，另一条线上的人拿密令找他。他是潜伏的杀手，平素只肯同花魁「锤」交换几句实话。',
  },
  {
    id: 'painter',
    name: '画',
    mbti: 'ISFP',
    title: '世子',
    gender: '女',
    nation: '提艾',
    color: '#c4a35b',
    intro:
      '「画」是被送往「安谧」为质的「提艾」世子。她奉命女扮男装，右眼下有颗小痣。哥哥「墨」远在故国，她只能自己结识盟友。她画下的人，有一天会决定是否陪她回去争位。',
  },
  {
    id: 'prince',
    name: '墨',
    mbti: 'ESTP',
    title: '太子',
    gender: '男',
    nation: '提艾',
    color: '#c49a4f',
    intro:
      '「墨」是「提艾」太子，剑眉狐眼，笑时露出虎牙。王上查明他并非亲生，废储就在朝夕之间。妹妹「画」远在异乡，他仍佩着旧剑赴宴，等着事先召来的东宫旧部。',
  },
  {
    id: 'drummer',
    name: '锤',
    mbti: 'ESFP',
    title: '花魁',
    gender: '女',
    nation: '提艾',
    color: '#d4b25f',
    intro:
      '「锤」是「提艾」派驻「安谧」的密探，以花魁身份栖身画舫。她有一双桃花眼，能从满堂喧声里听见熟人漏弹的一个音。琵琶藏着双刀，与剑匠「钻」交换的曲单里则藏着另一份差事。',
  },
] as const
