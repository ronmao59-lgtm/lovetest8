export enum Dimension {
  EmotionalDependency = '情感依赖度',
  SocialControl = '社交控制欲',
  SpatialPossessiveness = '空间占有欲',
  TrustSecurity = '信任安全感',
  ExpressionStyle = '表达方式'
}

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  options: {
    text: string;
    score: number;
  }[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "当伴侣没有及时回复你的消息时，你的第一反应通常是？",
    dimension: Dimension.TrustSecurity,
    options: [
      { text: "觉得对方可能在忙，晚点再说", score: 1 },
      { text: "稍微有点失落，但能自我调节", score: 2 },
      { text: "开始胡思乱想，猜测对方在做什么", score: 3 },
      { text: "感到焦虑，会连续发送多条消息确认", score: 4 },
      { text: "极度愤怒或恐惧，怀疑对方故意冷落或背叛", score: 5 }
    ]
  },
  {
    id: 2,
    text: "你是否希望掌握伴侣所有社交账号的密码？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "完全不需要，那是对方的隐私", score: 1 },
      { text: "如果对方主动给可以，不强求", score: 2 },
      { text: "觉得交换密码能增加信任感", score: 3 },
      { text: "希望能随时查看，以确保没有秘密", score: 4 },
      { text: "必须掌握，否则会感到极度不安", score: 5 }
    ]
  },
  {
    id: 3,
    text: "当伴侣参加只有异性朋友的聚会时，你会？",
    dimension: Dimension.SpatialPossessiveness,
    options: [
      { text: "完全信任，祝对方玩得开心", score: 1 },
      { text: "心里有点酸，但表现大方", score: 2 },
      { text: "要求对方随时报备行踪", score: 3 },
      { text: "限制对方参加此类活动的频率", score: 4 },
      { text: "坚决反对，甚至因此发生激烈争吵", score: 5 }
    ]
  },
  {
    id: 4,
    text: "你如何看待伴侣保留前任留下的纪念品？",
    dimension: Dimension.EmotionalDependency,
    options: [
      { text: "那是过去的一部分，无所谓", score: 1 },
      { text: "不太喜欢，但尊重对方的处理方式", score: 2 },
      { text: "会询问原因，表达自己的介意", score: 3 },
      { text: "要求对方将其收起来或扔掉", score: 4 },
      { text: "认为这是对现任的不忠，必须彻底清除", score: 5 }
    ]
  },
  {
    id: 5,
    text: "在日常生活中，你是否经常询问伴侣“你爱我吗”？",
    dimension: Dimension.ExpressionStyle,
    options: [
      { text: "偶尔开玩笑问问", score: 1 },
      { text: "在某些浪漫时刻会问", score: 2 },
      { text: "每天都会问，作为一种习惯", score: 3 },
      { text: "频繁询问，以此获得安全感", score: 4 },
      { text: "不停确认，如果对方回答稍显迟疑就会崩溃", score: 5 }
    ]
  },
  {
    id: 6,
    text: "当伴侣想要独自去旅行或出差时，你的感受是？",
    dimension: Dimension.SpatialPossessiveness,
    options: [
      { text: "支持对方有独立空间", score: 1 },
      { text: "会想念，但能接受", score: 2 },
      { text: "希望能视频通话保持联系", score: 3 },
      { text: "感到被抛弃，情绪低落", score: 4 },
      { text: "极力阻挠，甚至以分手相要挟", score: 5 }
    ]
  },
  {
    id: 7,
    text: "你会翻看伴侣的手机通话记录或聊天记录吗？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "从不翻看", score: 1 },
      { text: "偶尔在对方面前扫一眼", score: 2 },
      { text: "趁对方不注意时偶尔偷看", score: 3 },
      { text: "经常翻看，甚至会查阅删除记录", score: 4 },
      { text: "每天必查，不放过任何蛛丝马迹", score: 5 }
    ]
  },
  {
    id: 8,
    text: "如果伴侣夸奖另一位异性很有魅力，你会？",
    dimension: Dimension.TrustSecurity,
    options: [
      { text: "客观评价，甚至一起讨论", score: 1 },
      { text: "心里有点不舒服，但不会表现出来", score: 2 },
      { text: "反问对方“那我呢？”", score: 3 },
      { text: "表现出明显的醋意，冷嘲热讽", score: 4 },
      { text: "认为对方变心了，大发雷霆", score: 5 }
    ]
  },
  {
    id: 9,
    text: "你是否希望伴侣在社交媒体上频繁发布你们的合影？",
    dimension: Dimension.ExpressionStyle,
    options: [
      { text: "随缘，不强求", score: 1 },
      { text: "希望偶尔发一下，证明关系稳定", score: 2 },
      { text: "认为这是主权的宣示，很重要", score: 3 },
      { text: "如果对方不发，会怀疑对方想装单身", score: 4 },
      { text: "强制要求对方设置成头像或背景", score: 5 }
    ]
  },
  {
    id: 10,
    text: "当伴侣和朋友出去玩没带你时，你会？",
    dimension: Dimension.EmotionalDependency,
    options: [
      { text: "自己找点乐子，享受独处", score: 1 },
      { text: "偶尔发个消息问问情况", score: 2 },
      { text: "不停发消息，询问什么时候回家", score: 3 },
      { text: "感到孤独和被冷落，情绪化表达", score: 4 },
      { text: "夺命连环call，直到对方回家为止", score: 5 }
    ]
  },
  {
    id: 11,
    text: "你如何看待伴侣拥有你完全不认识的“密友”？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "正常，每个人都有自己的圈子", score: 1 },
      { text: "希望能介绍给我认识", score: 2 },
      { text: "会私下调查这个人的背景", score: 3 },
      { text: "限制他们单独见面的机会", score: 4 },
      { text: "要求对方断绝与该朋友的往来", score: 5 }
    ]
  },
  {
    id: 12,
    text: "你会因为伴侣穿了一件你认为“太暴露”的衣服而生气吗？",
    dimension: Dimension.SpatialPossessiveness,
    options: [
      { text: "尊重对方的穿衣自由", score: 1 },
      { text: "委婉建议换一件", score: 2 },
      { text: "表现出不悦，希望对方只穿给自己看", score: 3 },
      { text: "严厉批评，甚至强制要求更换", score: 4 },
      { text: "认为对方在勾引别人，上升到道德层面", score: 5 }
    ]
  },
  {
    id: 13,
    text: "当伴侣在忙工作无法陪你时，你会？",
    dimension: Dimension.EmotionalDependency,
    options: [
      { text: "理解并支持，不打扰", score: 1 },
      { text: "虽然想陪，但能克制", score: 2 },
      { text: "抱怨对方不够关心自己", score: 3 },
      { text: "通过闹脾气来吸引对方注意力", score: 4 },
      { text: "认为工作比我重要，怀疑感情变淡", score: 5 }
    ]
  },
  {
    id: 14,
    text: "你是否会通过伴侣的消费记录来推测其行踪？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "从不关注这些细节", score: 1 },
      { text: "偶尔看到会顺便问一句", score: 2 },
      { text: "经常查看账单，核对时间地点", score: 3 },
      { text: "一旦发现不明消费，立即质问", score: 4 },
      { text: "监控每一笔开支，要求对方解释所有去向", score: 5 }
    ]
  },
  {
    id: 15,
    text: "如果伴侣在路上多看了某个路人一眼，你会？",
    dimension: Dimension.TrustSecurity,
    options: [
      { text: "完全没注意或不在意", score: 1 },
      { text: "调侃一句“看入迷了吧”", score: 2 },
      { text: "心里不爽，开始生闷气", score: 3 },
      { text: "当街质问，让对方难堪", score: 4 },
      { text: "认为对方心不在焉，甚至怀疑其忠诚度", score: 5 }
    ]
  },
  {
    id: 16,
    text: "你是否希望伴侣在任何时候都秒回你的消息？",
    dimension: Dimension.ExpressionStyle,
    options: [
      { text: "不要求，看到回就行", score: 1 },
      { text: "希望在非工作时间能快点回", score: 2 },
      { text: "如果超过半小时不回就会焦虑", score: 3 },
      { text: "认为秒回是爱一个人的基本表现", score: 4 },
      { text: "如果不秒回，就会认为对方在背叛或不爱了", score: 5 }
    ]
  },
  {
    id: 17,
    text: "你如何看待伴侣在聚会上成为焦点？",
    dimension: Dimension.SpatialPossessiveness,
    options: [
      { text: "为对方感到骄傲", score: 1 },
      { text: "开心之余有点小小的危机感", score: 2 },
      { text: "希望能时刻守在对方身边", score: 3 },
      { text: "觉得对方在招蜂引蝶，感到愤怒", score: 4 },
      { text: "提前离场或故意破坏气氛", score: 5 }
    ]
  },
  {
    id: 18,
    text: "你会要求伴侣删除某些你认为“有威胁”的异性好友吗？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "不会，信任对方的处理能力", score: 1 },
      { text: "表达担忧，看对方反应", score: 2 },
      { text: "强烈要求删除，否则不罢休", score: 3 },
      { text: "趁对方不注意偷偷删掉", score: 4 },
      { text: "要求对方清空所有异性联系人", score: 5 }
    ]
  },
  {
    id: 19,
    text: "当伴侣提到某个同事很优秀时，你会？",
    dimension: Dimension.TrustSecurity,
    options: [
      { text: "虚心学习，认可对方的眼光", score: 1 },
      { text: "礼貌回应，不深谈", score: 2 },
      { text: "开始拿自己和那个同事比较", score: 3 },
      { text: "怀疑他们之间有暧昧关系", score: 4 },
      { text: "禁止对方再提到这个人的名字", score: 5 }
    ]
  },
  {
    id: 20,
    text: "你是否觉得伴侣的业余时间应该全部属于你？",
    dimension: Dimension.EmotionalDependency,
    options: [
      { text: "每个人都应该有自己的空间", score: 1 },
      { text: "大部分时间在一起就好", score: 2 },
      { text: "如果对方去陪别人，我会很难过", score: 3 },
      { text: "认为恋爱就应该时刻粘在一起", score: 4 },
      { text: "对方任何不带我的活动都是对我的伤害", score: 5 }
    ]
  },
  {
    id: 21,
    text: "你会通过定位软件实时查看伴侣的位置吗？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "从不使用此类功能", score: 1 },
      { text: "为了安全，偶尔查看", score: 2 },
      { text: "经常查看，以确保对方没撒谎", score: 3 },
      { text: "强制要求对方开启实时共享", score: 4 },
      { text: "一旦定位消失或异常，立即报警或疯狂寻找", score: 5 }
    ]
  },
  {
    id: 22,
    text: "你是否会因为伴侣没在朋友圈发你的照片而觉得他不爱你？",
    dimension: Dimension.ExpressionStyle,
    options: [
      { text: "完全不会，生活是自己的", score: 1 },
      { text: "有点小失落，但能理解", score: 2 },
      { text: "会暗示对方发一张", score: 3 },
      { text: "认为这是在给别人留机会", score: 4 },
      { text: "大吵大闹，认为这是不爱的铁证", score: 5 }
    ]
  },
  {
    id: 23,
    text: "当伴侣在洗澡或睡觉时，你会翻看他的手机吗？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "绝对不会，尊重隐私", score: 1 },
      { text: "偶尔好奇心驱使看一眼", score: 2 },
      { text: "经常看，已经成了习惯", score: 3 },
      { text: "会破解对方的指纹或面部识别来查看", score: 4 },
      { text: "不仅看手机，还会查电脑和社交账号", score: 5 }
    ]
  },
  {
    id: 24,
    text: "如果伴侣要和老同学聚会（有男有女），你会？",
    dimension: Dimension.SpatialPossessiveness,
    options: [
      { text: "祝他玩得开心", score: 1 },
      { text: "询问有哪些人参加", score: 2 },
      { text: "要求带上你一起去", score: 3 },
      { text: "规定回家的时间，迟到就生气", score: 4 },
      { text: "找各种理由阻止他去", score: 5 }
    ]
  },
  {
    id: 25,
    text: "你是否觉得伴侣的所有秘密都应该告诉你？",
    dimension: Dimension.TrustSecurity,
    options: [
      { text: "每个人都有保留秘密的权利", score: 1 },
      { text: "希望大事不隐瞒", score: 2 },
      { text: "认为坦诚是爱的基础，不应有秘密", score: 3 },
      { text: "如果发现对方有秘密，会感到背叛", score: 4 },
      { text: "穷追猛打，直到对方交代所有隐私", score: 5 }
    ]
  },
  {
    id: 26,
    text: "当伴侣夸奖某个明星长得帅/漂亮时，你会？",
    dimension: Dimension.TrustSecurity,
    options: [
      { text: "一起欣赏，审美一致", score: 1 },
      { text: "开玩笑说“那你去找他吧”", score: 2 },
      { text: "心里不舒服，觉得自己不够好", score: 3 },
      { text: "表现出明显的愤怒，认为对方花心", score: 4 },
      { text: "认为对方在精神出轨", score: 5 }
    ]
  },
  {
    id: 27,
    text: "你会干涉伴侣的社交圈，比如不喜欢他和某人玩？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "尊重他的选择", score: 1 },
      { text: "委婉表达对某人的看法", score: 2 },
      { text: "经常说那个人的坏话", score: 3 },
      { text: "强制要求他减少和那个人的往来", score: 4 },
      { text: "如果不绝交就分手", score: 5 }
    ]
  },
  {
    id: 28,
    text: "你是否会因为伴侣没接电话而反复拨打？",
    dimension: Dimension.ExpressionStyle,
    options: [
      { text: "打一个就行，等他回", score: 1 },
      { text: "过半小时再打一个", score: 2 },
      { text: "连续打三四个，直到接通", score: 3 },
      { text: "夺命连环call，打到关机为止", score: 4 },
      { text: "打给他的同事或朋友询问去向", score: 5 }
    ]
  },
  {
    id: 29,
    text: "你如何看待伴侣的异性同事发工作以外的消息？",
    dimension: Dimension.SocialControl,
    options: [
      { text: "正常社交，不在意", score: 1 },
      { text: "会问问聊了什么", score: 2 },
      { text: "要求对方当面回复，或者由你来回复", score: 3 },
      { text: "认为对方在勾引，要求伴侣拉黑", score: 4 },
      { text: "去对方单位闹事或私下警告对方", score: 5 }
    ]
  },
  {
    id: 30,
    text: "你是否觉得伴侣的手机壁纸必须是你的照片？",
    dimension: Dimension.ExpressionStyle,
    options: [
      { text: "随他喜欢，风景也挺好", score: 1 },
      { text: "希望是合照", score: 2 },
      { text: "如果不是我，会觉得他不重视我", score: 3 },
      { text: "强制要求设置，并随时检查", score: 4 },
      { text: "认为这是忠诚的象征，不设就是不爱", score: 5 }
    ]
  }
];

export const getResultLevel = (score: number) => {
  if (score <= 60) return {
    label: '低程度占有欲',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    description: '你在关系中非常大方且自信，给予伴侣充分的自由与信任。'
  };
  if (score <= 90) return {
    label: '中等程度占有欲',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    description: '你对伴侣有一定的占有欲，这通常源于对关系的重视，但仍能保持理性。'
  };
  if (score <= 120) return {
    label: '较高程度占有欲',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    description: '你的占有欲已经开始影响到双方的个人空间，可能让伴侣感到压力。'
  };
  return {
    label: '高程度占有欲',
    color: 'text-red-600',
    bg: 'bg-red-50',
    description: '你的占有欲非常强烈，可能带有较强的控制倾向，需要引起警惕。'
  };
};
