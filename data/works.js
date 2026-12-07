// Portfolio diagrams. Each entry describes one design decision within a project.
(function () {
  var english = document.documentElement.lang.toLowerCase().startsWith('en');
  function label(zh, en) { return english ? en : zh; }

  window.WORKS = [
    {
      slug: 'ad-timecodes', project: 'ad-review-agent',
      title: label('驳回意见定位到镜头', 'Locate a rejected ad scene'),
      question: label('平台退回一条成片，运营怎么知道该改哪一句、哪一帧？', 'How can an operator find the line or shot behind a platform rejection?'),
      note: label('将驳回说明映射到口播、字幕和画面时间码，标出风险类型，由运营补充或确认。', 'Map the rejection to timecoded narration, subtitles and visuals, classify the risk, and let the operator review or annotate it.'),
      steps: [label('读取驳回意见', 'Read rejection'), label('关联内容与时间码', 'Locate timecodes'), label('标注风险类别', 'Classify risk'), label('运营核对', 'Operator review')]
    },
    {
      slug: 'ad-production', project: 'ad-review-agent',
      title: label('成片制作前的确认', 'Approve edits before production'),
      question: label('改写的口播能否放进现有镜头，商品价格和期限有没有被误改？', 'Will the rewritten narration fit the shot while preserving verified prices and dates?'),
      note: label('改写使用已核实的商品事实并检查口播时长。运营确认文案与音画组合后再制作，留存已完成步骤以便重试。', 'Constrain the rewrite to verified facts and check its speaking time. Produce only after the operator approves the audiovisual plan; retain outputs for retries.'),
      steps: [label('核对商品事实', 'Verify facts'), label('校验口播时长', 'Check timing'), label('确认音画组合', 'Approve shots and audio'), label('制作与复检', 'Produce and review')]
    },
    {
      slug: 'rag-feedback', project: 'zhishu-rag',
      title: label('知识问答回测', 'Retrieval evaluation'),
      question: label('知识助手答错时，怎样区分是没有检索到资料，还是回答生成出了问题？', 'When a knowledge assistant gives a wrong answer, did retrieval miss the source or did generation go wrong?'),
      note: label('从对话日志回看失败问答，定位检索或回答环节，再把问题收入评测集用于回测。', 'Inspect failed exchanges in the conversation log, identify the affected stage, then include the question in the evaluation set.'),
      steps: [
        label('查看对话日志', 'Review a conversation'), label('定位错误环节', 'Locate the failure'),
        label('补入评测集', 'Add an evaluation case'), label('运行回测', 'Rerun the evaluation')
      ]
    },
    {
      slug: 'b2b-onboarding', project: 'lao-b2b',
      title: label('企业入驻到交易', 'From onboarding to trade'),
      question: label('一家企业既能采购又能供货，怎样区分它在平台里的两种身份？', 'How does the marketplace distinguish buyer and supplier roles for the same business?'),
      note: label('运营方是主租户，采购商和供应商是子租户。供应商提交商品审核，通过后上架；采购商浏览商品并下单。', 'The operator is the main tenant. A business can register as a supplier and buyer. Approved suppliers list reviewed products for buyers to order.'),
      steps: [label('按身份入驻', 'Onboard by role'), label('供应商提审', 'Submit listing'), label('审核后上架', 'Approve and list'), label('采购商下单', 'Buyer orders')]
    },
    {
      slug: 'moodisle-illustration', project: 'moodisle',
      title: label('段落配图推荐', 'Match an image to a paragraph'),
      question: label('一篇文章有多个段落，怎样让创作者看到贴合语义的配图建议？', 'How can a writer find images that suit each paragraph of an article?'),
      note: label('先按角色、情绪和近义词找素材，再由千问从最多 100 张候选中推荐图片和插入位置，允许逐段调整。', 'Retrieve by character, emotion and synonyms, then let Qwen recommend an image and placement from up to 100 candidates. The creator can edit each paragraph.'),
      steps: [label('素材召回', 'Retrieve assets'), label('语义匹配', 'Match meaning'), label('推荐插入位置', 'Suggest placement'), label('逐段调整', 'Edit paragraphs')]
    },
    {
      slug: 'moodisle-stickers', project: 'moodisle',
      title: label('表情制作与素材复用', 'Create and reuse stickers'),
      question: label('创作者做好的素材，怎样继续用于下一篇文章？', 'How can a creator reuse an asset in the next article?'),
      note: label('表情制作提供模板合成和 AI 生图两条路径。通过私人图库、主题素材夹和收藏整理素材，用于后续图文编辑。', 'Create a sticker with a template or an image model. Saved assets, private libraries and themed folders make the result available for later editing.'),
      steps: [label('选择制作方式', 'Choose creation mode'), label('合成或生成', 'Compose or generate'), label('整理素材', 'Organize assets'), label('复用于图文', 'Reuse in an article')]
    },
    {
      slug: 'meal-review', project: 'fitness-agent',
      title: label('餐照确认入账', 'Meal photo review'),
      question: label('用照片记饮食时，怎样让用户先核对识别结果？', 'How can someone check a meal estimate before it enters their food log?'),
      note: label('餐照先生成草稿。用户核对食物和份量，确认后才写入饮食记录。', 'A meal photo creates a draft. The user checks the food and portions before saving it to their log.'),
      steps: [
        label('上传餐照', 'Upload a photo'), label('识别成草稿', 'Draft an estimate'),
        label('核对食物与份量', 'Check portions'), label('确认并记入饮食', 'Save to food log')
      ]
    },
    {
      slug: 'playable-check', project: 'robi-ai',
      title: label('一句话到试玩', 'From brief to play'),
      question: label('玩家给出一个创意后，怎样走到可以实际操作的游戏？', 'How does a player move from a game idea to a build they can actually play?'),
      note: label('先约定玩法和操作，再生成工程。试玩是交付前的一步，可以用实际操作发现控制或关卡问题。', 'Agree on the mechanics and controls before generating the project. A playtest surfaces control and level issues before handoff.'),
      steps: [
        label('描述游戏创意', 'Describe the idea'), label('规划玩法', 'Plan the mechanics'),
        label('制作可运行工程', 'Build the project'), label('启动并试玩', 'Launch and play')
      ]
    }
  ];
})();
