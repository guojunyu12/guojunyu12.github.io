// A curated snapshot of Junyu Guo's public GitHub projects.
(function () {
  const works = document.getElementById('works');
  if (!works || document.getElementById('github')) return;

  const english = document.documentElement.lang.startsWith('en');
  const t = (zh, en) => english ? en : zh;
  const profile = 'https://github.com/guojunyu12';
  const projects = [
    {
      repo: 'Robi-AI',
      name: 'Robi AI',
      format: t('macOS 应用', 'macOS application'),
      description: t(
        '基于 Innate Labs 的 Noobi.ai 扩展。输入游戏点子，在同一个工作台查看生成进度、试玩并提出修改。',
        'A fork of Noobi.ai by Innate Labs. Describe a game idea, follow the build, play the result and ask for changes in the same workbench.'
      ),
      artifact: '/blob/main/docs/images/robi-workbench.png',
      artifactLabel: t('看《萤火补给站》工作台截图', 'View the Firefly Supply Station workbench')
    },
    {
      repo: 'Personal-Agent',
      name: t('健身 Personal Agent', 'Fitness Personal Agent'),
      format: t('本地 Web 应用', 'Local web application'),
      description: t(
        '在 hubooooooo 的个人助理项目上加入训练打卡、餐照核对和周复盘。对话、图像识别和知识检索可分别配置模型。',
        'An extension of hubooooooo’s Personal-Agent for workout logs, meal photo review and weekly summaries. Chat, vision and retrieval models are configured separately.'
      ),
      artifact: '/blob/main/config/fitness_models.example.json',
      artifactLabel: t('看模型配置示例', 'View the model configuration example')
    },
    {
      repo: 'GEO-Automation-Skill-Pack',
      name: t('GEO 自动化工具包', 'GEO Automation Skill Pack'),
      format: t('命令行脚本与模板', 'CLI scripts and templates'),
      description: t(
        '用五个 Skill 把客户资料整理成关键词、文章提纲和多平台候选稿。团队可按模板记录豆包的实际回答，再决定如何调整内容。',
        'Five skills turn a client brief into keywords, article outlines and platform-specific drafts. Templates help editors log Doubao’s actual answers and decide what to revise.'
      ),
      artifact: '/blob/main/templates/article-brief.template.md',
      artifactLabel: t('看文章提纲模板', 'View the article brief template')
    }
  ];

  const section = document.createElement('section');
  section.id = 'github';
  section.className = 'sec github-projects';
  section.setAttribute('aria-labelledby', 'github-heading');
  const header = document.createElement('div');
  header.className = 'sec-h';
  const title = document.createElement('h2');
  title.id = 'github-heading';
  title.textContent = t('GitHub 作品', 'GitHub projects');
  const profileLink = document.createElement('a');
  profileLink.className = 'gh-profile';
  profileLink.href = profile;
  profileLink.textContent = t('GitHub 主页', 'GitHub profile');
  header.append(title, profileLink);
  section.append(header);

  const list = document.createElement('ul');
  list.className = 'gh-projects';
  for (const project of projects) {
    const item = document.createElement('li');
    const format = document.createElement('p');
    format.className = 'gh-format';
    format.textContent = project.format;
    const heading = document.createElement('h3');
    const repoLink = document.createElement('a');
    repoLink.href = profile + '/' + project.repo;
    repoLink.textContent = project.name;
    repoLink.setAttribute('aria-label', t('查看 GitHub 仓库', 'View GitHub repository') + ' · ' + project.name);
    heading.append(repoLink);
    const description = document.createElement('p');
    description.className = 'gh-description';
    description.textContent = project.description;
    const sampleLink = document.createElement('a');
    sampleLink.className = 'gh-example';
    sampleLink.href = repoLink.href + project.artifact;
    sampleLink.textContent = project.artifactLabel;
    item.append(format, heading, description, sampleLink);
    list.append(item);
  }
  section.append(list);
  works.after(section);
})();
