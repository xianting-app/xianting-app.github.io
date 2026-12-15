// 6 个核心方式 + 默认不写字短引导（notice）
// kind: noticeCard | relax | breathe | holdWarm | ripple | mist |
//       book | labelFloat | cloudPause | friendFlip | context | stepAsk | input | exit
var EXIT_COMMON = [
  { label: '投入刚才在做的事', to: 'back' },
  { label: '先休息一下', to: 'rest' },
  { label: '联系一个信任的人', to: 'people' },
  { label: '做一件手边的小事', to: 'small', night: '放空一会儿，准备休息' }
];

var CONTENT = {
  home: {
    dayTitle: '脑子又在反复想了吗？',
    daySub: '先停一下，回到此刻。',
    nightTitle: '这么晚了，脑子又在反复想吗？',
    nightSub: '先慢下来，陪自己待一会儿。',
    catLines: ['我在这儿陪着你。', '先喘口气。', '慢一点，没关系。', '看看手边，回到此刻。']
  },
  whispers: [
    '你不是唯一一个会反复回想的人，慢慢来就好。',
    '反复回想很常见，先停一下就很好。',
    '念头还在，也可以慢慢回到眼前的生活。'
  ],
  feedbackUrl: '',
  guided: {
    scenePrompts: ['一句话', '一个决定', '一个瞬间', '一段关系'],
    feelings: ['后悔', '懊恼', '委屈', '难过', '羞愧', '焦虑', '不甘心', '自责', '心里发堵', '说不清'],
    branches: [
      {
        key: 'step',
        tint: 'tint-amber',
        title: '现在可能有一件小事能做',
        desc: '看看有没有能做的具体一步，没有也可以先停下',
        target: 'step'
      },
      {
        key: 'friend',
        tint: 'tint-rose',
        title: '我一直在怪自己',
        desc: '先对自己说一句温和的话，再选看当时的条件',
        target: 'friend'
      },
      {
        key: 'book',
        tint: 'tint-blue',
        title: '脑子一直在回放',
        desc: '把它合进一页书里，轻轻推到桌面一旁',
        target: 'book'
      },
      {
        key: 'label',
        tint: 'tint-blue',
        title: '总想继续分析或假设',
        desc: '给念头贴个标签，再留十秒空白',
        target: 'label'
      },
      {
        key: 'breathe',
        tint: 'tint-sage',
        title: '现在太累或太乱，先不想分析',
        desc: '松开身体紧绷，跟着呼吸 30 秒',
        target: 'breathe'
      }
    ]
  },
  practiceMeta: {
    quick:   { name: '跟着呼吸 30 秒', state: '太乱了，只想先呼吸 30 秒', desc: '3 次轻柔呼吸，想停时随时可以停', dur: '30 秒', tint: 'tint-sage', dot: '#8FA98B' },
    notice:  { name: '短引导 · 回到眼前', state: '脑子还在反复想，不想写字', desc: '先认出念头，再把注意力带回眼前', dur: '约 1 分钟', tint: 'tint-blue', dot: '#7E9AA6' },
    breathe: { name: '轻柔慢呼吸', state: '身体紧绷、心跳快、坐立不安', desc: '松开身体紧绷、慢呼吸与长按光圈', dur: '约 1~2 分钟', tint: 'tint-sage', dot: '#8FA98B' },
    book:    { name: '把想法合进书里', state: '脑子不断播放过去的画面', desc: '把这一页合上，轻轻推到桌面一旁', dur: '约 1 分钟', tint: 'tint-amber', dot: '#C5A059' },
    friend:  { name: '如果是好朋友', state: '反复责怪自己', desc: '先对自己说一句温和的话，把苛责松开一点', dur: '约 2 分钟', tint: 'tint-rose', dot: '#C48A7E' },
    label:   { name: '贴个标签再放远', state: '总想继续分析某件事', desc: '给冒出来的念头贴个标签，留出十秒空白', dur: '约 1 分钟', tint: 'tint-blue', dot: '#7E9AA6' },
    step:    { name: '理出一小步', state: '确实有件事情需要处理', desc: '看看现在有没有一件具体的小事可以做', dur: '约 1 分钟', tint: 'tint-amber', dot: '#C5A059' },
    sense:   { name: '感官回到此刻', state: '很难集中注意力', desc: '听声音点起涟漪，再擦开起雾的窗', dur: '约 2 分钟', tint: 'tint-blue', dot: '#7E9AA6' }
  },
  exploreOrder: ['breathe', 'book', 'friend', 'label', 'step', 'sense'],
  legacyAlias: {
    general: 'breathe', warm: 'breathe', water: 'sense', hunt: 'sense',
    replay: 'label', blame: 'friend', guided: 'breathe'
  },
  practices: {
    notice: [
      {
        kind: 'noticeCard',
        title: '在心里轻轻说一句',
        quote: '我注意到，我又在反复想这件事了。现在先不用回答它。',
        text: '认出这个念头。它还在，也可以继续。',
        tags: ['一段回忆', '一个猜测', '苛刻的评价', '说不清'],
        nextLabel: '念头还在，也可以继续'
      },
      {
        kind: 'relax',
        noCount: true,
        title: '把注意力带回眼前',
        text: '选一样，留意几秒就好。也可以直接继续。',
        parts: [
          { label: '感受双脚与地面的接触', hint: '或者感受身体靠在椅背上的重量' },
          { label: '看一眼眼前离你最近的东西', hint: '在心里认出它的颜色和轮廓' }
        ],
        night: {
          title: '把注意力带回此刻',
          text: '选一样，留意几秒就好。也可以直接继续。',
          parts: [
            { label: '感受双脚与地面的接触', hint: '或者感受身体靠在椅背上的重量' },
            { label: '看一眼眼前离你最近的东西', hint: '或者听一听房间里最轻的声音' },
            { label: '如果你已经躺下', hint: '感受身体压在床垫上的重量和被子的温度' }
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
      { kind: 'breathe', title: '跟着节奏，慢呼吸几次', nextLabel: '继续' },
      {
        kind: 'holdWarm',
        title: '长按光圈，停留几秒',
        text: '可以把一只手放在胸口，另一只手按住下方光圈 4 秒，想多停一会儿可以再按一次。',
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
        text: '在下方雾气玻璃上轻轻滑动，看看底下的提示。',
        reveals: [
          '看看离你最近的一样东西，在心里说出它的颜色和材质。',
          '感受双脚踩在地面或身体靠在椅背上的重量，停留三秒。',
          '摸一下手边最近的表面，分辨它是偏凉还是偏暖、光滑还是粗糙。'
        ],
        nightReveals: [
          '听一听周围最轻的一种声音，只是听见它。',
          '感受双手和肩膀此刻的位置，试着把肩膀往下放一点。',
          '如果你已经躺下，感受身体压在床垫上的重量和被子的温度。'
        ],
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', title: '念头还在，也可以先去做你选的事。', options: EXIT_COMMON }
    ],
    book: [
      {
        kind: 'book',
        title: '合上这本书，推到桌面一旁',
        text: '把反复想的事当成过去的一页。合上它，再轻轻推到一边，把桌面空出来。',
        pageText: '反复想的那件事',
        placeholder: '给这页换个标题（可选）',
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
        text: '认出这个念头。它还在，也可以继续。',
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
        kind: 'friendFlip',
        title: '先对自己说一句温和的话',
        text: '可以用下面这句，也可以换成如果是好朋友遇到这件事，你会对他说的话。',
        defaultQuote: '我知道这件事对我很重要。我可以先不继续责怪自己。',
        placeholder: '或者写一句你自己说得出口的话',
        chips: ['我知道这件事对我很重要。我可以先不继续责怪自己。', '当时的你已经尽力了', '这很难，我先陪着你', '累了就先歇会儿吧'],
        btn: '翻转卡片，送给自己',
        nextLabel: '继续'
      },
      {
        kind: 'context',
        title: '也可以看看当时的客观条件（选做）',
        text: '用现在的眼光评判当时的自己并不公平。选几条，或者直接跳过继续：',
        factors: ['当时掌握的信息有限', '当时太累、太紧张或太仓促', '当时已经用了我能想到的办法', '这件事本来就很难十全十美'],
        nextLabel: '继续'
      },
      {
        kind: 'holdWarm',
        title: '长按光圈，停留几秒',
        text: '把手轻轻放在胸口，按住下方光圈 4 秒，想多停一会儿可以再按一次。',
        nextLabel: '选一个下一步'
      },
      {
        kind: 'exit',
        title: '念头还在，也可以先去做你选的事。',
        options: [
          { label: '做一件手边的小事', to: 'small', night: '放空一会儿，准备休息' },
          { label: '先休息一下', to: 'rest' },
          { label: '联系一个信任的人', to: 'people' },
          { label: '投入刚才在做的事', to: 'back' }
        ]
      }
    ],
    step: [
      {
        kind: 'stepAsk',
        title: '现在有一件具体的小事可以做吗？',
        text: '只看眼下能不能动一小步。如果现在做不了或不确定，可以直接先停下。'
      },
      {
        kind: 'input',
        title: '写下 5 分钟内能做的一小步',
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
    later: '这一步先放着，需要时再处理。',
    parked: '这一步已经存进「暂放一步」，先歇一会儿吧。',
    end: '好，先到这里。'
  },
  finishNight: {
    small: '可以放下手机，准备休息了。',
    back: '可以放下手机，准备休息了。'
  },
  scenes: ['睡前', '一段对话结束后', '独处发呆时', '刚被批评之后'],
  actions: ['把手机放下', '喝口水，站起来走几步', '把手放在胸口慢呼吸', '投入一件手边的小事'],
  selfSentences: ['今晚先到这里，天亮再说', '这是个想法，不是结论', '先慢下来，明天再想']
};
