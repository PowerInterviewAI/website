import type { Story } from '../en/story';

export const story: Story = {
  answer: {
    eyebrow: '模拟面试',
    title: '听听好回答是怎么说的',
    description: '开口作答后，报告会告诉你为什么得这个分，再结合你的亲身经历写出更好的版本。',
    question: '讲讲你在期限紧迫的情况下完成任务的一次经历。',
    weakLabel: '你的初次回答',
    strongLabel: '改进后的回答',
    weak: '有一次期限很紧，团队都很拼，最后总算做完了。',
    strong:
      '客户把上线日期提前了两周，我把范围压缩到他们必需的三个功能，调配了两名同事，最终按新日期顺利上线。',
    scoreLabel: '回答评分',
    replay: '重播',
    points: ['逐题评分', '回答单薄时会追问', '导出 DOCX 或 Markdown'],
  },
  tour: {
    title: '90 秒看懂全部功能',
    description:
      '模拟面试、实时帮助、编程面试，以及通话结束后的智能报告，全程英语旁白。片中人物均为虚构。',
    play: '播放 90 秒导览',
  },
  modes: {
    eyebrow: '一个应用，两种模式',
    title: '面试前与面试中，都能用上',
    description:
      '先和会给你打分的 AI 面试官练习，正式面试时再开着实时帮助。两者可以单独用，也可以搭配用。',
    shared: '两种模式读取同一份简历和职位描述，任一订阅均可无限使用。',
    mock: {
      tag: '面试前',
      title: '模拟面试',
      body: 'AI 面试官出声提问，追问单薄的回答，并为每个回答打分。',
      points: ['按你的岗位和职级出题', '每道题最多追问两次', '评分报告，每题附改进回答'],
      link: '了解模拟面试如何进行',
    },
    live: {
      tag: '面试中',
      title: '实时面试',
      body: '面试通话进行时，在 Zoom、Google Meet 或 Teams 旁显示实时转录和简短要点。',
      points: ['通话双方的声音都会转录', '建议基于你自己的简历', '截图即可获得编程帮助'],
      link: '了解实时帮助如何运作',
    },
  },
  live: {
    eyebrow: '实时面试',
    title: '通话进行中，要点随时奉上',
    description:
      '应用会同时聆听通话双方，并在一旁显示简短、切题的要点，内容取自你的简历和所应聘的职位。不会有机器人加入会议。',
    points: [
      {
        title: '双方声音，实时转录',
        body: '你的麦克风和通话音频，在对话进行时按说话人标注。',
      },
      {
        title: '源于你经历的建议',
        body: '每条建议都基于你的简历和职位描述，而非泛泛之谈。',
      },
      {
        title: '通话中切换语言',
        body: '建议立即随之切换，{count} 种语言任选。',
      },
      {
        title: '导出会话',
        body: '将摘要、转录和你的实时建议保存为 Word 或 Markdown 文件。',
      },
    ],
    imageAlt:
      '示例实时会话中的 Power Interview AI：面试官的每个问题以聊天气泡显示，下方附有建议回答',
    cta: '免费试用实时帮助',
    note: '请仅在允许使用 AI 工具的面试中使用实时帮助，并始终遵守各雇主的规定。',
  },
  roles: {
    eyebrow: '任何岗位',
    title: '你的岗位，你的问题。',
    description: '添加简历和职位描述，每道题都为你想要的职位量身定制。',
    controls: {
      previous: '上一个岗位',
      next: '下一个岗位',
      pause: '暂停幻灯片',
      play: '播放幻灯片',
      slide: '{n} / {total}',
    },
    items: {
      developer: {
        label: '开发',
        question: '请讲讲你会如何为公共 API 设计限流器。',
      },
      sales: {
        label: '销售',
        question: '季度末之前客户突然没了动静，你会如何把这单挽回来？',
      },
      nurse: {
        label: '护理',
        question: '两位患者同时需要你时，你如何安排护理的先后顺序？',
      },
      teacher: {
        label: '教师',
        question: '有学生跟不上全班进度，你会如何帮助他？',
      },
      finance: {
        label: '财务',
        question: '讲讲你有一次预测出错的经历，以及之后做了哪些调整。',
      },
    },
  },
  coding: {
    eyebrow: '面向开发者',
    title: '备战现场编程面试',
    description: '把任何编程题变成分步讲解，再练习按面试官期待的方式讲清思路。',
    steps: [
      {
        title: '截取题目',
        body: '最多添加六张题目、约束和示例的截图。',
      },
      {
        title: '查看思路',
        body: '参考解法以流式输出，代码带语法高亮。',
      },
      {
        title: '自己讲解',
        body: '讲清逻辑、边界情况和复杂度，直到融会贯通。',
      },
    ],
    panel: '代码建议',
    approachLabel: '思路',
    approach: '按起点排序，然后依次合并与上一个区间重叠的区间。',
    complexityLabel: '复杂度',
    note: '可用于练习，或用于允许使用 AI 工具的面试，并请始终遵守各雇主的规定。',
    cta: '练习编程面试',
  },
  notes: {
    eyebrow: '面试笔记',
    title: '笔记自己就写好了',
    description:
      '说话时无需动手记录。通话结束后，应用会把转录整理成结构化笔记，让你记得被问了什么，也清楚下一步该做什么。',
    points: [
      { title: 'AI 通话摘要', body: '讨论了哪些内容、你的亮点、待改进之处以及后续步骤。' },
      { title: '完整转录', body: '对话中的每一句话，都标注说话人和时间。' },
      { title: '你的实时建议', body: '你看到的要点，与其对应的问题并排保存。' },
      {
        title: 'Word 或 Markdown',
        body: '停止会话时，以及任何会丢弃内容的操作之前，都会提示你保存。',
      },
    ],
    panel: '面试笔记',
    sample: {
      title: '客户成功经理面试——Alex Rivera',
      date: '日期/时间：2026 年 3 月 12 日 05:21',
      summaryHeading: '摘要',
      summary: '讨论了客户挽回、续约规划和升级问题处理。回答具体，先讲结果。',
      strengths: { heading: '主要优势', items: ['案例清晰，结果先行', '跟进及时，用心周到'] },
      nextSteps: { heading: '后续步骤', items: ['发送补救计划示例', '准备续约相关指标'] },
      transcriptHeading: '转录',
      transcript: [
        { speaker: '面试官', text: '请讲一次你扭转客户不满的经历。' },
        {
          speaker: 'Alex Rivera',
          text: '我们最大的客户因交付延期非常不满。我当天就给对方打了电话，并商定了补救计划。',
        },
      ],
    },
    cta: '下次通话就能拿到笔记',
    note: '笔记来自实时会话：请仅在允许使用 AI 工具的面试中使用，并始终遵守各雇主的规定。',
  },
  checker: {
    label: '支持我的语言吗？',
    placeholder: '输入语言，例如“泰米尔语”或“தமிழ்”',
    voice: '语音和文字',
    written: '文字问题',
    none: '未找到。请试试英文名或该语言的本地名称。',
  },
};
