// 6 个核心方式：每个方式包含 2~3 个不同表现形式的递进互动环节
// kind: relax(身体松绑) | breathe(4-1-5呼吸) | holdWarm(长按4秒蓄暖) | ripple(声音水波纹) | mist(手指擦雾窗) |
//       bookTitle(定书名) | book(3D合书+推向一旁) | labelFloat(连送多念头) | cloudPause(10秒云朵留白) |
//       context(还原客观条件) | friendFlip(3D翻卡送给自己) | sort(可控/不可控分拣) | input(写一小步) | exit(去处)
var EXIT_COMMON = [
  { label: '投入刚才在做的事', to: 'back' },
  { label: '先休息一下', to: 'rest' },
  { label: '联系一个信任的人', to: 'people' },
  { label: '做一件手边的小事', to: 'small', night: '再躺一会儿，感受呼吸' }
];

var CONTENT = {
  home: {
    dayTitle: '又想起那个画面了吗？',
    daySub: '先停一下，回到此刻。',
    nightTitle: '这么晚了，又想起那个画面了吗？',
    nightSub: '先慢下来，陪自己待一会儿。',
    catLines: ['我在这儿陪着你。', '先喘口气。', '慢一点，没关系。', '慢慢来。', '看看手边，回到此刻。']
  },
  whispers: [
    '此刻也有人和你一样，正试着把一件放不下的事轻轻合上。',
    '此时此刻，有人也在窗边深吸了一口气。',
    '夜深的时候，很多人也在和脑海里的旧画面慢慢告别。',
    '你不是唯一一个会反复回想的人，慢慢来就好。',
    '此刻也有人在某个安静的角落，试着对自己温和一点。'
  ],
  feedbackUrl: '',
  guided: {
    scenePrompts: ['当时没说好的一句话', '一个后悔的决定', '一次尴尬或委屈的瞬间', '一段放不下的关系'],
    feelings: ['后悔', '懊恼', '委屈', '难过', '羞愧', '焦虑', '不甘心', '自责', '心里发堵', '说不清'],
    branches: [
      {
        key: 'step',
        tint: 'tint-amber',
        title: '还有一点能补救或澄清',
        desc: '分清可控范围，拆出一件具体的小动作',
        target: 'step'
      },
      {
        key: 'friend',
        tint: 'tint-rose',
        title: '事情过去了，但我一直在怪自己',
        desc: '看见当时的客观限制，把善意转送给此刻的自己',
        target: 'friend'
      },
      {
        key: 'book',
        tint: 'tint-blue',
        title: '已经无法改变，但画面停不下来',
        desc: '印在书页上，3D 合上书并推到桌面一旁',
        target: 'book'
      },
      {
        key: 'label',
        tint: 'tint-blue',
        title: '脑子停不下来，总想反复分析或假设',
        desc: '给冒出来的念头贴上标签送远，留出十秒空白',
        target: 'label'
      },
      {
        key: 'breathe',
        tint: 'tint-sage',
        title: '现在太累或太乱，先不想分析',
        desc: '松开身体紧绷、做 3 次呼吸，再长按捂暖双手',
        target: 'breathe'
      }
    ]
  },
  practiceMeta: {
    quick:   { name: '先缓 30 秒', state: '太乱了，只想先停 30 秒', desc: '3 次轻柔呼吸，完成后即可放下手机', dur: '30 秒', tint: 'tint-sage', dot: '#8FA98B' },
    notice:  { name: '短引导 · 回到眼前', state: '脑子还在反复想，不想写字', desc: '先认出念头，再把注意力带回眼前', dur: '约 1 分钟', tint: 'tint-blue', dot: '#7E9AA6' },
    breathe: { name: '轻柔慢呼吸', state: '身体紧绷、心跳快、坐立不安', desc: '松开身体紧绷、4-1-5 呼吸与长按蓄暖', dur: '约 2 分钟', tint: 'tint-sage', dot: '#8FA98B' },
    book:    { name: '把想法合进书里', state: '脑子不断播放过去的画面', desc: '给这页起个标题，3D 合上书推向一旁', dur: '约 2 分钟', tint: 'tint-amber', dot: '#C5A059' },
    friend:  { name: '如果是好朋友', state: '反复责怪自己', desc: '还原当时的限制，把给朋友的话翻面送给自己', dur: '约 2 分钟', tint: 'tint-rose', dot: '#C48A7E' },
    label:   { name: '贴个标签再放远', state: '总想继续分析某件事', desc: '连续送走盘旋的念头，再静看十秒云朵', dur: '约 2 分钟', tint: 'tint-blue', dot: '#7E9AA6' },
    step:    { name: '理出一小步', state: '确实有件事情需要处理', desc: '把改不了的交给过去，为能微调的写下一步', dur: '约 2 分钟', tint: 'tint-amber', dot: '#C5A059' },
    sense:   { name: '感官回到此刻', state: '很难集中注意力', desc: '听声音点起涟漪，再亲手擦开起雾的窗', dur: '约 2 分钟', tint: 'tint-blue', dot: '#7E9AA6' }
  },
  exploreOrder: ['breathe', 'book', 'friend', 'label', 'step', 'sense'],
  legacyAlias: {
    general: 'breathe', warm: 'breathe', water: 'sense', hunt: 'sense',
    replay: 'label', blame: 'friend', guided: 'breathe'
  },
  exploreGroups: [
    { key: 'body', title: '稳住身体', sub: '脑子很乱或深夜时，用呼吸、声音和触感回到当下', items: ['breathe', 'sense'] },
    { key: 'unhook', title: '放开画面', sub: '一直回放时，把念头合上、放远，留出空白', items: ['book', 'label'] },
    { key: 'kind', title: '友善与一小步', sub: '松开苛责，分清可控，轻轻迈出一小步', items: ['friend', 'step'] }
  ],
  practices: {
    notice: [
      {
        kind: 'noticeCard',
        title: '在心里轻轻说一句',
        quote: '我注意到，我又在反复想这件事了。现在先不用回答它。',
        text: '认出自己正在反复想，就够了。念头还在也没关系。',
        tags: ['一段回忆', '一个猜测', '苛刻的评价', '说不清'],
        nextLabel: '念头还在，也可以继续'
      },
      {
        kind: 'relax',
        title: '把注意力带回眼前',
        text: '选下面任意一件，停留几秒感受一下：',
        parts: [
          { label: '感受双脚与地面的接触', hint: '或者感受后背靠在椅背上的重量' },
          { label: '看一眼眼前离你最近的东西', hint: '在心里认出它的颜色和轮廓' }
        ],
        night: {
          title: '把注意力带回此刻的身体',
          text: '闭着眼也可以，选下面任意一件感受几秒：',
          parts: [
            { label: '感受身体压在床垫上的重量', hint: '让肩膀和下巴慢慢松下来' },
            { label: '感受被子贴着皮肤的温度', hint: '听一听房间里最轻的声音' }
          ]
        },
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', title: '念头还在，也可以先去做你选的事。', options: EXIT_COMMON }
    ],
    breathe: [
      {
        kind: 'relax',
        title: '先松开身体里的三处紧绷',
        text: '一边照着做，一边依次点亮它们。',
        parts: [
          { label: '松开皱着的眉心', hint: '让额头舒展开' },
          { label: '放下耸着的肩膀', hint: '让双肩自然下沉' },
          { label: '松开咬紧的牙关', hint: '舌尖轻轻放平' }
        ],
        nextLabel: '继续'
      },
      { kind: 'breathe', title: '跟着节奏，做 3 次轻柔呼吸', nextLabel: '继续' },
      {
        kind: 'holdWarm',
        title: '长按暖光，捂暖手心',
        text: '一只手放在胸口或额头，另一只手长按下方光圈 4 秒，感受温度慢慢散开。',
        night: { title: '长按月光，慢慢安静下来', text: '把一只手轻轻放在胸口，另一只手长按光圈 4 秒，让暖意散开。' },
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', title: '念头还在，也可以先去做你选的事。', options: EXIT_COMMON }
    ],
    sense: [
      {
        kind: 'ripple',
        title: '听见一种声音，就点起一圈涟漪',
        text: '安静听一听周围——远处的车声、空调声、自己的呼吸都算。每听到一种，就在水面点一下（点满 3 圈）。',
        target: 3,
        nextLabel: '继续'
      },
      {
        kind: 'mist',
        title: '用手指，慢慢擦开起雾的窗',
        text: '在下方雾气玻璃上轻轻滑动，看看此刻藏在底下的提示。',
        reveals: [
          '看看离你最近的一样东西，在心里说出它的颜色和材质。',
          '感受双脚踩在地面或身体靠在椅背上的重量，停留三秒。',
          '摸一下手边最近的表面，分辨它是偏凉还是偏暖、光滑还是粗糙。'
        ],
        nightReveals: [
          '感受此刻身体压在床垫上的重量，和被子贴着皮肤的温度。',
          '听一听夜里最轻的一种声音，只是听见它。',
          '把注意力移到脚底或手心，感受它们在被窝里慢慢放松下来。'
        ],
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', title: '念头还在，也可以先去做你选的事。', options: EXIT_COMMON }
    ],
    book: [
      {
        kind: 'bookTitle',
        title: '给脑海里的这一页，起个简短标题',
        text: '把它压缩成书页上的一句话，它只是过去的一页记录。',
        placeholder: '例如：今天开会没讲清楚的那段话',
        chips: ['反复回放的那句话', '一件遗憾的旧事', '刚才没做好的决定'],
        nextLabel: '印在书页上'
      },
      {
        kind: 'book',
        title: '合上这本书，推到桌面一旁',
        text: '越用力推开越容易弹回来。先合上它，再轻轻推到一边，把桌面空出来。',
        pageText: '反复回放的那件事',
        btn: '轻轻合上它',
        pushBtn: '推到桌面一旁',
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', title: '念头还在，也可以先去做你选的事。', options: EXIT_COMMON }
    ],
    label: [
      {
        kind: 'labelFloat',
        title: '给冒出来的念头贴个标签',
        text: '认出「我又被拉走了」，就够了。贴个标签，看着它飘远一点。',
        tags: ['一段回忆', '一个猜测', '苛刻的自我评价', '对未来的担心', '反复的假设'],
        btn: '让它飘远一点',
        nextLabel: '念头还在，也可以继续'
      },
      {
        kind: 'cloudPause',
        title: '留 10 秒空白，看云慢慢飘过',
        text: '念头像天气，你像天空。静静看着这 10 秒就好。',
        seconds: 10,
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', title: '念头还在，也可以先去做你选的事。', options: EXIT_COMMON }
    ],
    friend: [
      {
        kind: 'context',
        title: '回到当时，看看有哪些客观限制',
        text: '用现在的眼光苛责当时的自己并不公平。点选当时真实存在的条件：',
        factors: ['当时掌握的信息有限', '当时太累、太紧张或太仓促', '当时已经用了我能想到的办法', '这件事本来就很难十全十美'],
        nextLabel: '继续'
      },
      {
        kind: 'holdWarm',
        title: '先长按暖光，松开一点苛责',
        text: '把手轻轻放在胸口，长按下方光圈 4 秒，像安抚好朋友一样先稳住自己。',
        nextLabel: '继续'
      },
      {
        kind: 'friendFlip',
        title: '如果是好朋友遇到这件事，你会对他说什么？',
        text: '选一句或写一句安慰朋友的话，然后点击翻转卡片，把它转送给此刻的自己。',
        placeholder: '写一句温柔、说得出口的话',
        chips: ['当时的你已经尽力了', '犯错很正常，别太苛责自己', '这很难，我先陪着你', '累了就先歇会儿吧'],
        btn: '翻转卡片，送给自己',
        nextLabel: '选一个下一步'
      },
      {
        kind: 'exit',
        title: '念头还在，也可以先去做你选的事。',
        options: [
          { label: '做一件手边的小事', to: 'small', night: '再躺一会儿，感受呼吸' },
          { label: '先休息一下', to: 'rest' },
          { label: '联系一个信任的人', to: 'people' },
          { label: '投入刚才在做的事', to: 'back' }
        ]
      }
    ],
    step: [
      {
        kind: 'sort',
        title: '先分一分：哪些已经改不了，哪些还能微调？',
        text: '把注意力从“改不了的过去”收回来，放到此刻还能动的一小块上。',
        items: [
          '已经发生的结果或说出口的话',
          '别人当时的反应、情绪和看法',
          '现在还能补救、澄清或调整的部分',
          '接下来我照顾好自己、继续生活的方式'
        ],
        nextLabel: '继续'
      },
      {
        kind: 'input',
        title: '针对还能微调的部分，写下 5 分钟内能做的一小步',
        text: '只写一个具体的动作，写完可以直接存进「暂放一步」。',
        placeholder: '例如：明天上午发一句补充说明',
        chips: ['发一句补充说明', '发消息确认一下', '写进明天的安排'],
        nextLabel: '选一个下一步'
      },
      {
        kind: 'exit',
        title: '你想怎么安排这一步？',
        options: [
          { label: '现在就去做这一步', to: 'do' },
          { label: '稍后我自己决定', to: 'later' },
          { label: '先休息一下', to: 'rest' }
        ]
      }
    ]
  },
  sounds: [
    { key: 'rain', name: '细雨', desc: '轻轻敲在窗玻璃上的雨声' },
    { key: 'wind', name: '晚风', desc: '柔和起伏的林间微风' },
    { key: 'hearth', name: '暖炉', desc: '低沉温暖的室内白噪音' }
  ],
  exitLabel: {
    back: '投入刚才的事', rest: '先休息一下', people: '联系信任的人',
    small: '做一件小事', do: '去做这一步', later: '稍后再决定', end: '先到这里', parked: '存入暂放一步'
  },
  feelLabel: { easier: '更容易', same: '差不多', harder: '更难' },
  finishText: {
    back: '回到你刚才在做的事吧。',
    rest: '先休息，把手机放下。',
    people: '找一个你信任的人说两句。',
    small: '倒杯水，站起来伸展一下，或者看看窗外。',
    do: '去做这一步。',
    later: '这一步先放着，到时再决定。',
    parked: '这一步已经替你收进篮子，先歇一会儿吧。',
    end: '好，先到这里。'
  },
  finishNight: {
    small: '把手机放下，闭上眼睛。',
    back: '把手机放下，闭上眼睛。'
  },
  scenes: ['睡前', '一段对话结束后', '独处发呆时', '刚被批评之后'],
  actions: ['把手机放下', '喝口水，站起来走几步', '把手放在胸口慢呼吸', '投入一件手边的小事'],
  selfSentences: ['今晚先到这里，天亮再说', '这是个想法，不是结论', '先慢下来，明天再想']
};
