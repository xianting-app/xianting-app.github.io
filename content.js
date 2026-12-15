// 证据主轴：认出反刍（Awareness）→ 减少卷入（Disengagement）→ 重新投入生活（Re-engagement）
// 核心方式：贴个标签再放远（Detached Mindfulness）、理出一小步（RFCBT 具体化思考）
// 辅助方式：如果是好朋友（现实自我同情）、感官回到此刻（Attention Refocusing）、把想法合进书里（心理距离）、轻柔慢呼吸
var EXIT_COMMON = [
  { label: '继续手头的一件小事', to: 'back' },
  { label: '休息一会儿', to: 'rest' },
  { label: '联系一个信任的人', to: 'people' },
  { label: '准备睡觉', to: 'sleep', day: '倒杯水或站起来走几步' }
];

var CONTENT = {
  home: {
    dayTitle: '脑子又在反复想了吗？',
    daySub: '先停一下，把注意力带回此刻。',
    nightTitle: '这么晚了，脑子又在反复想吗？',
    nightSub: '先停一下，今晚不必得出结论。',
    catLines: ['先停一下。', '慢一点，没关系。', '看看手边，回到此刻。', '念头还在，也可以先歇会儿。']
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
        key: 'label',
        tint: 'tint-blue',
        title: '总想继续分析、假设或停不下来',
        desc: '认出这个念头，减少继续卷入（核心方式）',
        target: 'label'
      },
      {
        key: 'step',
        tint: 'tint-amber',
        title: '想知道现在还能不能补救或处理',
        desc: '从抽象自责转成具体问题，看看有没有一小步能做（核心方式）',
        target: 'step'
      },
      {
        key: 'friend',
        tint: 'tint-rose',
        title: '我一直在苛责自己',
        desc: '承认当时的现实限制，减少过度自我攻击',
        target: 'friend'
      },
      {
        key: 'sense',
        tint: 'tint-blue',
        title: '脑子很乱，很难集中注意力',
        desc: '听两种声音、留意一处身体接触，把注意力带回周围',
        target: 'sense'
      },
      {
        key: 'book',
        tint: 'tint-amber',
        title: '过去的画面一直在回放',
        desc: '把这一页合上放在一旁，不必用力推走',
        target: 'book'
      },
      {
        key: 'breathe',
        tint: 'tint-sage',
        title: '身体紧绷、心慌，先不想思考',
        desc: '松开身体紧绷，跟着呼吸 30 秒',
        target: 'breathe'
      }
    ]
  },
  practiceMeta: {
    quick:   { name: '跟着呼吸 30 秒', state: '先停 30 秒，调整呼吸', desc: '3 次轻柔呼吸，想停时随时可以停', dur: '30 秒', tint: 'tint-sage', dot: '#8FA98B' },
    notice:  { name: '带我缓一下', state: '认出反刍 → 减少卷入 → 回到生活', desc: '零输入短引导，三步把注意力带回眼前', dur: '约 1 分钟', tint: 'tint-blue', dot: '#7E9AA6' },
    label:   { name: '贴个标签再放远', state: '总想继续分析、停不下来', desc: '认出念头、减少回应，留出十秒空白', dur: '约 1 分钟', tint: 'tint-blue', dot: '#7E9AA6', core: true },
    step:    { name: '理出一小步', state: '想补救，或一直在问「为什么」', desc: '从抽象评价转到具体行动，没有事做就停止分析', dur: '约 1 分钟', tint: 'tint-amber', dot: '#C5A059', core: true },
    friend:  { name: '如果是好朋友', state: '反复责怪自己', desc: '先承认当时的现实限制，减少过度自我攻击', dur: '约 1~2 分钟', tint: 'tint-rose', dot: '#C48A7E' },
    sense:   { name: '感官回到此刻', state: '注意力散乱、陷在脑海里', desc: '听两种声音、留意一处身体接触，回到周围环境', dur: '约 1 分钟', tint: 'tint-blue', dot: '#7E9AA6' },
    book:    { name: '把想法合进书里', state: '过去的画面不断回放', desc: '把这一页合上放在一旁，手空出来继续生活', dur: '约 1 分钟', tint: 'tint-amber', dot: '#C5A059' },
    breathe: { name: '轻柔慢呼吸', state: '身体紧绷、心跳快、坐立不安', desc: '松开身体紧绷、慢呼吸与长按光圈', dur: '约 1~2 分钟', tint: 'tint-sage', dot: '#8FA98B' }
  },
  exploreGroups: [
    { key: 'core', title: '核心方式（优先试用）', sub: '针对反刍维持过程：减少卷入，或从抽象分析转向具体行动', items: ['label', 'step'] },
    { key: 'aux', title: '辅助方式', sub: '减少自我攻击、调整注意力或先稳住身体状态', items: ['friend', 'sense', 'book', 'breathe'] }
  ],
  legacyAlias: {
    general: 'breathe', warm: 'breathe', water: 'sense', hunt: 'sense',
    replay: 'label', blame: 'friend', guided: 'notice'
  },
  practices: {
    notice: [
      { kind: 'preCheck' },
      {
        kind: 'noticeCard',
        stage: '第 1 步 · 认出反刍',
        title: '在心里轻轻说一句',
        quote: '我注意到，我又在反复想这件事了。现在先不用回答它。',
        text: '认出自己正在重复思考，就够了。念头还在也没关系。',
        tags: ['反复问为什么', '一直在怪自己', '回放过去画面', '反复假设'],
        nextLabel: '念头还在，也可以继续'
      },
      {
        kind: 'relax',
        noCount: true,
        stage: '第 2 步 · 减少卷入',
        title: '把注意力轻轻带回周围',
        text: '选一样，留意几秒就好。也可以直接继续。',
        parts: [
          { label: '安静听一听周围的两种声音', hint: '远处的车声、空调声、自己的呼吸都算' },
          { label: '感受双脚与地面或身体与椅背的接触', hint: '留意那一点重量和支撑感' }
        ],
        night: {
          stage: '第 2 步 · 减少卷入',
          title: '把注意力轻轻带回此刻',
          text: '选一样，留意几秒就好。也可以直接继续。',
          parts: [
            { label: '听一听周围最轻的一种声音', hint: '只是听见它，不必分辨' },
            { label: '感受双脚或后背此刻的支撑感', hint: '让肩膀自然往下放一点' },
            { label: '如果你已经躺下', hint: '感受身体压在床垫上的重量和被子的温度' }
          ]
        },
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', stage: '第 3 步 · 重新投入生活', title: '此刻，我想把注意力放回哪里？', options: EXIT_COMMON }
    ],
    label: [
      { kind: 'preCheck' },
      {
        kind: 'labelFloat',
        stage: '去中心化观察',
        title: '这个念头又出现了',
        text: '你可以认出它，但不需要继续跟着它走。贴个标签，让它存在片刻。',
        tags: ['一段回忆', '一个猜测', '苛刻的自我评价', '对未来的担心', '反复的假设'],
        btn: '让它飘远一点',
        nextLabel: '念头还在，也可以继续'
      },
      {
        kind: 'cloudPause',
        stage: '留出空白',
        title: '留 10 秒空白，看云慢慢飘过',
        text: '不需要强迫念头消失，只是不继续回应它。',
        seconds: 10,
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', stage: '重新投入生活', title: '此刻，我想把注意力放回哪里？', options: EXIT_COMMON }
    ],
    step: [
      { kind: 'preCheck' },
      {
        kind: 'stepAsk',
        stage: '具体化思考',
        title: '把抽象自责换成具体问题',
        text: '先离开「我为什么总做不好」，只看眼下：现在有一件真实、具体、能处理的小事吗？'
      },
      {
        kind: 'input',
        stage: '具体一小步',
        title: '写下 5 分钟内能做的一件具体小事',
        text: '只写一个具体的动作，写完可以直接存进「暂放一步」。',
        placeholder: '例如：明天上午发一句补充说明',
        chips: ['发一句补充说明', '发消息确认一下', '写进明天的安排'],
        nextLabel: '选一个下一步'
      },
      {
        kind: 'exit',
        stage: '重新投入生活',
        title: '你想怎么安排这一步？',
        options: [
          { label: '现在就去做这一步', to: 'do' },
          { label: '稍后我自己决定', to: 'later' },
          { label: '先休息一会儿', to: 'rest' }
        ]
      }
    ],
    friend: [
      { kind: 'preCheck' },
      {
        kind: 'context',
        stage: '承认现实限制',
        title: '先承认当时的现实条件',
        text: '不需要勉强自己觉得当时做得很好，先如实看看哪些条件客观存在：',
        factors: [
          '当时我不知道所有的信息',
          '我确实有些地方没有处理好',
          '当时太累、太紧张或太仓促',
          '一次失误不需要代表我整个人'
        ],
        nextLabel: '继续'
      },
      {
        kind: 'selfKind',
        stage: '减少自我攻击',
        title: '选一句你此刻说得出口的话',
        text: '重点是停下继续攻击自己，可以直接选下面一句，也可以跳过。',
        choices: [
          '我知道这件事对我很重要，我可以先不继续责怪自己。',
          '有没做好的地方，但我不需要用这件事否定全部的自己。',
          '事情已经发生了，我现在先照顾好此刻的自己。'
        ],
        placeholder: '或者自己改写一句（可选）',
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', stage: '重新投入生活', title: '此刻，我想把注意力放回哪里？', options: EXIT_COMMON }
    ],
    sense: [
      { kind: 'preCheck' },
      {
        kind: 'senseQuick',
        stage: '注意力转向周围',
        title: '把注意力主动转回周围环境',
        text: '先静听周围的 2 种声音，再留意 1 处身体接触感，然后就可以自然结束。',
        contacts: [
          { label: '感受双脚踩在地面，或身体靠在椅背上的重量' },
          { label: '摸一下手边最近的表面，留意它是凉还是暖' }
        ],
        nightContacts: [
          { label: '感受双手和肩膀此刻的位置，让肩膀往下放一点' },
          { label: '如果你已经躺下，感受身体压在床垫上的重量和被子温度' }
        ],
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', stage: '重新投入生活', title: '此刻，我想把注意力放回哪里？', options: EXIT_COMMON }
    ],
    book: [
      { kind: 'preCheck' },
      {
        kind: 'book',
        stage: '拉开心理距离',
        title: '把这一页合上，轻轻放在一旁',
        text: '合上它不是为了假装没发生，而是让手空出来，可以继续眼前的生活。',
        pageText: '反复想的那件事',
        placeholder: '给这页换个标题（可选）',
        btn: '轻轻合上它',
        pushBtn: '推到桌面一旁',
        nextLabel: '选一个下一步'
      },
      { kind: 'exit', stage: '重新投入生活', title: '此刻，我想把注意力放回哪里？', options: EXIT_COMMON }
    ],
    breathe: [
      { kind: 'preCheck' },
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
      { kind: 'exit', stage: '重新投入生活', title: '此刻，我想把注意力放回哪里？', options: EXIT_COMMON }
    ]
  },
  sounds: [
    { key: 'rain', name: '细雨', desc: '轻轻敲在窗玻璃上的雨声' },
    { key: 'wind', name: '晚风', desc: '柔和起伏的林间微风' },
    { key: 'hearth', name: '暖炉', desc: '低沉温暖的室内白噪音' }
  ],
  exitLabel: {
    back: '继续手头小事', rest: '休息一会儿', people: '联系信任的人',
    sleep: '准备睡觉', small: '做一件小事', do: '去做这一步',
    later: '稍后再决定', end: '先到这里', parked: '存入暂放一步'
  },
  feelLabel: { easier: '更容易', same: '差不多', harder: '更难' },
  finishText: {
    back: '回到你刚才在做的事吧。',
    rest: '先休息一会儿，把手机放下。',
    people: '找一个你信任的人说两句。',
    sleep: '可以放下手机，准备睡觉了。',
    small: '倒杯水，站起来伸展一下，或者看看窗外。',
    do: '去做这一步。',
    later: '这一步先放着，需要时再处理。',
    parked: '这一步已经存进「暂放一步」，先歇一会儿吧。',
    end: '好，先到这里。'
  },
  finishNight: {
    small: '可以放下手机，准备休息了。',
    back: '可以放下手机，准备休息了。',
    sleep: '可以放下手机，准备睡觉了。'
  },
  scenes: ['睡前躺下时', '一段对话结束后', '独处发呆时', '刚被批评之后', '突然开始问「为什么」时'],
  actions: ['把手机放下', '喝口水，站起来走几步', '把注意力转到周围两种声音', '投入一件手边的小事'],
  selfSentences: ['今晚先到这里，不必得出结论', '这是个念头，不是事实', '现在没有必须解决的事']
};
