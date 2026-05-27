const quizList = [
  {question:"面对任务时，你更倾向于",optionA:"立刻动手执行，先做再说",optionB:"先思考规划，想好再做",scoreA:1,scoreB:4},
  {question:"在团队中你更擅长",optionA:"带动大家表达、推进节奏",optionB:"配合他人、和睦协作",scoreA:2,scoreB:3},
  {question:"解决问题时你更喜欢",optionA:"用传统成熟的方法",optionB:"尝试新颖的新思路",scoreA:7,scoreB:5},
  {question:"做事的核心准则是",optionA:"紧盯最终结果，完成目标",optionB:"注重过程细节，不出差错",scoreA:6,scoreB:7},
  {question:"遇到团队分歧你会",optionA:"主动出面统筹、做决策",optionB:"温和调和、照顾大家情绪",scoreA:8,scoreB:9},
  {question:"面对压力挫折你会",optionA:"咬牙坚持，快速调整状态",optionB:"冷静思考，复盘问题原因",scoreA:10,scoreB:4},
  {question:"空闲时间你更愿意",optionA:"主动拓展人脉、社交交流",optionB:"独处学习、提升自我",scoreA:3,scoreB:4},
  {question:"处理工作你习惯",optionA:"快速落地，高效完成",optionB:"精细打磨，追求完美",scoreA:1,scoreB:7},
  {question:"团队活动中你常是",optionA:"主导组织、带动氛围",optionB:"积极配合、融入集体",scoreA:2,scoreB:9},
  {question:"面对新挑战你更看重",optionA:"突破创新，尝试新可能",optionB:"达成目标，拿到结果",scoreA:5,scoreB:6},
  {question:"与人相处你更偏向",optionA:"热情主动，善于破冰",optionB:"温和包容，善于倾听",scoreA:3,scoreB:9},
  {question:"工作遇到阻碍你会",optionA:"坚持推进，绝不轻易放弃",optionB:"思考变通，更换方法",scoreA:10,scoreB:5},
  {question:"规划事务你擅长",optionA:"定核心目标，抓重点",optionB:"细化流程，抓细节",scoreA:6,scoreB:7},
  {question:"公开场合你更愿意",optionA:"主动表达、输出观点",optionB:"默默观察、吸收学习",scoreA:2,scoreB:4},
  {question:"团队管理中你擅长",optionA:"统筹分工、把控全局",optionB:"安抚情绪、凝聚人心",scoreA:8,scoreB:3},
  {question:"完成任务你优先",optionA:"快速执行，落地闭环",optionB:"严谨核对，杜绝失误",scoreA:1,scoreB:7},
  {question:"认知成长上你喜欢",optionA:"深挖原理，持续学习",optionB:"灵活变通，创新运用",scoreA:4,scoreB:5},
  {question:"面对竞争你心态",optionA:"目标明确，全力冲刺",optionB:"心态平稳，从容应对",scoreA:6,scoreB:10},
  {question:"协作中你更擅长",optionA:"带动团队节奏",optionB:"配合团队氛围",scoreA:2,scoreB:9},
  {question:"解决难题你习惯",optionA:"坚持死磕到底",optionB:"换思路创新突破",scoreA:10,scoreB:5},
  {question:"日常做事风格",optionA:"行动派，拒绝拖延",optionB:"思考派，三思后行",scoreA:1,scoreB:4},
  {question:"社交场景中你是",optionA:"主动社交，链接他人",optionB:"被动温和，静待相处",scoreA:3,scoreB:9},
  {question:"工作核心追求",optionA:"结果落地，高效产出",optionB:"细节完美，质量优先",scoreA:6,scoreB:7},
  {question:"团队需要决策时",optionA:"主动拍板，承担责任",optionB:"征求意见，温和协商",scoreA:8,scoreB:3},
  {question:"面对新事物",optionA:"好奇探索，乐于创新",optionB:"谨慎学习，稳步掌握",scoreA:5,scoreB:4},
  {question:"遭遇批评挫折",optionA:"快速抗压，调整重来",optionB:"冷静复盘，改进不足",scoreA:10,scoreB:4},
  {question:"带动他人方面",optionA:"擅长说服、影响他人",optionB:"擅长陪伴、包容他人",scoreA:2,scoreB:9},
  {question:"任务拆解能力",optionA:"聚焦目标，拆分阶段",optionB:"细化细节，完善流程",scoreA:6,scoreB:7},
  {question:"执行事务态度",optionA:"果断落地，不纠结",optionB:"严谨细致，多核对",scoreA:1,scoreB:7},
  {question:"团队困境中你会",optionA:"主动牵头解决问题",optionB:"积极配合稳定局面",scoreA:8,scoreB:10},
  {question:"思维模式偏向",optionA:"灵活发散，脑洞多",optionB:"逻辑严谨，善复盘",scoreA:5,scoreB:4},
  {question:"人际相处核心",optionA:"主动维系人脉关系",optionB:"真诚待人顺其自然",scoreA:3,scoreB:9},
  {question:"做事优先级",optionA:"先完成，再优化",optionB:"先完美，再交付",scoreA:1,scoreB:7},
  {question:"目标感表现",optionA:"紧盯结果，绝不摆烂",optionB:"稳步推进，心态平和",scoreA:6,scoreB:10},
  {question:"公众表达欲",optionA:"乐于分享，带动他人",optionB:"低调内敛，专注自我",scoreA:2,scoreB:4},
  {question:"团队统筹能力",optionA:"擅长组织分工带队",optionB:"擅长协作配合补位",scoreA:8,scoreB:3},
  {question:"解决僵局方式",optionA:"创新思路打破困境",optionB:"坚持深耕慢慢突破",scoreA:5,scoreB:10},
  {question:"学习成长方式",optionA:"系统学习积累认知",optionB:"实践试错创新迭代",scoreA:4,scoreB:5},
  {question:"抗压能力体现",optionA:"高压下稳定输出",optionB:"逆境中心态自愈",scoreA:10,scoreB:9},
  {question:"工作主导性",optionA:"主动推进掌控节奏",optionB:"被动配合完成任务",scoreA:6,scoreB:1},
  {question:"与人沟通风格",optionA:"直接果断，高效表达",optionB:"温和委婉，照顾情绪",scoreA:2,scoreB:9},
  {question:"细节处理态度",optionA:"抓大放小，重结果",optionB:"面面俱到，重细节",scoreA:6,scoreB:7},
  {question:"面对未知挑战",optionA:"勇敢尝试，敢于创新",optionB:"谨慎规划，稳步执行",scoreA:5,scoreB:4},
  {question:"团队责任担当",optionA:"主动担责带队前行",optionB:"做好本职配合团队",scoreA:8,scoreB:3},
  {question:"拖延应对方式",optionA:"立刻行动杜绝拖延",optionB:"规划时间有序完成",scoreA:1,scoreB:6},
  {question:"情绪抗压表现",optionA:"挫折不内耗快速恢复",optionB:"冷静思考梳理问题",scoreA:10,scoreB:4},
  {question:"社交优势",optionA:"擅长链接各类人脉",optionB:"擅长维系深度关系",scoreA:3,scoreB:9},
  {question:"思维优势",optionA:"创新变通不拘一格",optionB:"逻辑缜密条理清晰",scoreA:5,scoreB:7},
  {question:"影响力表现",optionA:"善于带动团队氛围",optionB:"善于稳定团队心态",scoreA:2,scoreB:10},
  {question:"自我要求",optionA:"目标至上持续冲刺",optionB:"稳步精进完善自我",scoreA:6,scoreB:4},
  {question:"任务繁杂时你会",optionA:"快速取舍优先落地",optionB:"细致梳理逐一完善",scoreA:1,scoreB:7},
  {question:"团队冲突处理",optionA:"果断决策终止矛盾",optionB:"温和调解化解分歧",scoreA:8,scoreB:9},
  {question:"学习新技能",optionA:"实操试错快速上手",optionB:"理论学习吃透原理",scoreA:5,scoreB:4},
  {question:"压力场景心态",optionA:"越压越勇坚持到底",optionB:"平稳从容稳步推进",scoreA:10,scoreB:6},
  {question:"人际优势偏向",optionA:"外向主动善于破冰",optionB:"内向真诚善于共情",scoreA:3,scoreB:9},
  {question:"工作创新态度",optionA:"喜欢优化迭代创新",optionB:"遵循标准稳定输出",scoreA:5,scoreB:7},
  {question:"带队能力体现",optionA:"统筹全局分配资源",optionB:"凝聚人心团结团队",scoreA:8,scoreB:3},
  {question:"执行效率追求",optionA:"高效快速完成交付",optionB:"精准无误高质量交付",scoreA:1,scoreB:7},
  {question:"表达影响力",optionA:"言辞有说服力号召力",optionB:"态度温和让人信服",scoreA:2,scoreB:9},
  {question:"成长核心方式",optionA:"突破舒适区创新尝试",optionB:"深耕领域积累沉淀",scoreA:5,scoreB:4},
  {question:"目标执行状态",optionA:"一旦定目标全力冲刺",optionB:"循序渐进稳步达成",scoreA:6,scoreB:10},
  {question:"细节把控习惯",optionA:"事后复盘核对查漏",optionB:"事前规划规避问题",scoreA:7,scoreB:4},
  {question:"团队角色偏好",optionA:"领导者、组织者",optionB:"协作者、配合者",scoreA:8,scoreB:3},
  {question:"解决问题思维",optionA:"灵活变通多方案尝试",optionB:"逻辑推导找最优解",scoreA:5,scoreB:4},
  {question:"抗压表现区别",optionA:"行动上坚持不放弃",optionB:"心态上平稳不焦虑",scoreA:10,scoreB:9},
  {question:"社交处事风格",optionA:"主动主动拓展圈层",optionB:"深耕少数深度关系",scoreA:3,scoreB:7},
  {question:"工作交付标准",optionA:"按时高效优先交付",optionB:"完美细致优先质量",scoreA:1,scoreB:7},
  {question:"公众影响力",optionA:"擅长引领他人节奏",optionB:"擅长安抚他人情绪",scoreA:2,scoreB:10},
  {question:"自我提升方向",optionA:"突破创新提升能力",optionB:"夯实基础沉淀能力",scoreA:5,scoreB:6},
  {question:"团队协作价值",optionA:"统筹全局创造价值",optionB:"配合支撑稳定价值",scoreA:8,scoreB:3},
  {question:"面对未知问题",optionA:"大胆尝试创新解法",optionB:"严谨分析稳妥解决",scoreA:5,scoreB:4},
  {question:"挫折后的状态",optionA:"快速重启继续战斗",optionB:"复盘总结优化改进",scoreA:10,scoreB:7},
  {question:"人际沟通价值",optionA:"链接资源整合人脉",optionB:"温暖他人维系和谐",scoreA:3,scoreB:9},
  {question:"做事核心思维",optionA:"结果导向抓重点",optionB:"过程导向重细节",scoreA:6,scoreB:7},
  {question:"团队决策场景",optionA:"果断决策推动落地",optionB:"充分协商兼顾全员",scoreA:8,scoreB:3},
  {question:"行动思维对比",optionA:"先行动再优化",optionB:"先思考再行动",scoreA:1,scoreB:4},
  {question:"氛围带动能力",optionA:"活跃气氛带动全员",optionB:"稳定氛围安抚人心",scoreA:2,scoreB:10},
  {question:"创新与守旧",optionA:"乐于改变突破常规",optionB:"坚守规范稳定可靠",scoreA:5,scoreB:7},
  {question:"目标坚持度",optionA:"不达目的绝不罢休",optionB:"顺势调整灵活变通",scoreA:6,scoreB:5},
  {question:"共情能力表现",optionA:"善于理解他人需求",optionB:"善于把控整体局势",scoreA:9,scoreB:8},
  {question:"工作节奏把控",optionA:"快节奏高效落地",optionB:"慢节奏精细打磨",scoreA:1,scoreB:7},
  {question:"学习思维特点",optionA:"举一反三灵活运用",optionB:"循序渐进系统掌握",scoreA:5,scoreB:4},
  {question:"高压工作状态",optionA:"越困难越有动力",optionB:"平稳心态从容应对",scoreA:10,scoreB:9},
  {question:"社交能力侧重",optionA:"广交友善于联动",optionB:"深交友善于共情",scoreA:3,scoreB:9},
  {question:"团队引领方式",optionA:"靠能力决策引领",optionB:"靠包容凝聚引领",scoreA:8,scoreB:3},
  {question:"问题解决侧重",optionA:"快速解决当下问题",optionB:"根治问题杜绝复发",scoreA:1,scoreB:7},
  {question:"个人影响力",optionA:"言语行动带动他人",optionB:"性格品质感染他人",scoreA:2,scoreB:10},
  {question:"目标规划能力",optionA:"擅长定大目标冲刺",optionB:"擅长拆小目标落地",scoreA:6,scoreB:1},
  {question:"创新思维场景",optionA:"常规事也想优化创新",optionB:"难题才会尝试创新",scoreA:5,scoreB:4},
  {question:"情绪抗压能力",optionA:"逆境中积极进取",optionB:"顺境中稳步沉淀",scoreA:10,scoreB:6},
  {question:"人际相处原则",optionA:"主动付出维系关系",optionB:"真诚平等顺其自然",scoreA:3,scoreB:9},
  {question:"工作严谨程度",optionA:"高效优先容错可控",optionB:"完美优先零容错",scoreA:1,scoreB:7},
  {question:"团队统筹风格",optionA:"强势果断推进目标",optionB:"温和协调兼顾全员",scoreA:8,scoreB:3},
  {question:"认知升级方式",optionA:"实践创新迭代认知",optionB:"读书学习沉淀认知",scoreA:5,scoreB:4},
  {question:"压力应对核心",optionA:"坚持硬扛突破困境",optionB:"调整心态化解压力",scoreA:10,scoreB:9},
  {question:"公众表现欲望",optionA:"乐于展示自我影响他人",optionB:"乐于默默精进提升自我",scoreA:2,scoreB:6},
  {question:"细节关注范围",optionA:"关注全局关键细节",optionB:"关注全程所有细节",scoreA:7,scoreB:4},
  {question:"目标坚定程度",optionA:"目标恒定绝不摇摆",optionB:"灵活适配适时调整",scoreA:6,scoreB:5},
  {question:"协作角色定位",optionA:"主导者掌控方向",optionB:"配合者稳定后方",scoreA:8,scoreB:10},
  {question:"行动果断程度",optionA:"遇事立刻行动落地",optionB:"遇事深思熟虑再动",scoreA:1,scoreB:7},
  {question:"思维灵活度",optionA:"脑洞大善于变通",optionB:"逻辑强善于梳理",scoreA:5,scoreB:4},
  {question:"人脉价值认知",optionA:"人脉是重要资源",optionB:"真诚是核心底色",scoreA:3,scoreB:9},
  {question:"挫折成长方式",optionA:"咬牙坚持历练成长",optionB:"复盘反思迭代成长",scoreA:10,scoreB:7},
  {question:"团队带动方式",optionA:"用目标激励团队",optionB:"用温暖凝聚团队",scoreA:2,scoreB:3},
  {question:"做事优先级判断",optionA:"优先完成核心目标",optionB:"优先完善所有细节",scoreA:6,scoreB:7},
  {question:"创新接受度",optionA:"拥抱变化喜欢新鲜",optionB:"坚守稳定抗拒改动",scoreA:5,scoreB:4},
  {question:"带队责任认知",optionA:"主动承担所有责任",optionB:"分工协作共担责任",scoreA:8,scoreB:10},
  {question:"执行心态",optionA:"积极主动自发执行",optionB:"依规按序稳妥执行",scoreA:1,scoreB:6},
  {question:"情绪感染力",optionA:"活泼积极带动氛围",optionB:"沉稳温柔安抚人心",scoreA:2,scoreB:9},
  {question:"自我提升认知",optionA:"突破自我追求创新",optionB:"夯实自我追求稳定",scoreA:5,scoreB:7},
  {question:"长期做事风格",optionA:"持续冲刺突破上限",optionB:"稳步深耕沉淀积累",scoreA:6,scoreB:4},
  {question:"细节纠错能力",optionA:"快速发现问题漏洞",optionB:"深度分析问题根源",scoreA:7,scoreB:10},
  {question:"社交处事能力",optionA:"擅长统筹社交局面",optionB:"擅长维护社交关系",scoreA:8,scoreB:3},
  {question:"解题思维差异",optionA:"多维度创新尝试",optionB:"标准化逻辑求解",scoreA:5,scoreB:4},
  {question:"逆境心态差异",optionA:"越挫越勇积极进取",optionB:"淡定从容平稳度过",scoreA:10,scoreB:9},
  {question:"工作交付偏好",optionA:"快速迭代持续优化",optionB:"一次到位完美交付",scoreA:1,scoreB:7},
  {question:"团队影响力差异",optionA:"靠能力引领方向",optionB:"靠人品凝聚人心",scoreA:2,scoreB:3},
  {question:"目标思维差异",optionA:"聚焦结果极致冲刺",optionB:"兼顾过程稳步成长",scoreA:6,scoreB:10},
  {question:"学习创新差异",optionA:"学以致用灵活创新",optionB:"深耕理论夯实认知",scoreA:5,scoreB:4},
  {question:"综合协作特质",optionA:"敢担当、善引领、强执行",optionB:"善共情、稳心态、重细节",scoreA:8,scoreB:9}
];

const dimensionWeights = {
  1: 1.08,
  2: 1.06,
  3: 1.02,
  4: 1.05,
  5: 1.09,
  6: 1.10,
  7: 1.07,
  8: 1.04,
  9: 0.98,
  10: 0.90
};

const dimensionInfo = {
  1: { name: "执行力", description: "你行动力极强，想到目标就会立刻落地，不拖延、不内耗，擅长把想法快速转化为结果。遇到任务能够持续推进，抗压落地能力强，是团队中靠谱的执行者，擅长闭环各类事务。", brief: "行动派，高效落地" },
  2: { name: "影响力", description: "你擅长带动他人、表达观点、掌控节奏，在人群中容易成为焦点。善于说服、共情和调动氛围，能够快速凝聚团队注意力，适合带动集体完成目标。", brief: "善于表达，带动他人" },
  3: { name: "人际交往", description: "你天生擅长联结他人，待人温和包容，懂得换位思考。擅长维护人际关系、破冰沟通，能快速和陌生人建立信任，适配各类协作场景。", brief: "善于联结，温和包容" },
  4: { name: "学习思考", description: "你好奇心强、乐于吸收新知识，擅长独立思考、复盘总结。对待事物愿意深挖原理，持续迭代自我，拥有很强的认知成长能力和逻辑复盘思维。", brief: "好奇心强，善于思考" },
  5: { name: "创新创造", description: "你思维灵活、脑洞开阔，不被固有规则束缚。擅长提出新想法、新方案，喜欢突破常规解决问题，面对难题更愿意尝试创新路径。", brief: "思维活跃，敢于创新" },
  6: { name: "目标导向", description: "你结果意识极强，做事聚焦核心目标，不被琐事干扰。擅长拆解目标、把控进度、紧盯结果，自律性强，始终以最终成果作为做事标准。", brief: "目标明确，结果至上" },
  7: { name: "细节把控", description: "你心思缜密、严谨细致，善于发现细节漏洞。做事追求规整、精准、少出错，擅长核对、复盘、优化细节，有效规避各类失误风险。", brief: "严谨细致，注重细节" },
  8: { name: "领导力", description: "你具备统筹全局的能力，擅长分工、决策、带队统筹。遇事敢于承担责任，能够统筹资源、协调人员、把控整体方向，具备天然的带队潜质。", brief: "统筹全局，善于带队" },
  9: { name: "亲和力", description: "你性格温和、情绪稳定，待人友善包容，让人容易亲近。擅长倾听、共情他人，团队中能够调和氛围、缓解矛盾，是绝佳的协作伙伴。", brief: "温和友善，善于共情" },
  10: { name: "抗压坚韧", description: "你心态稳定、抗挫折能力强，面对压力和失败不易内耗。擅长快速调整状态、持续坚持，困境中依然能稳步推进事务，韧性极强。", brief: "心态稳定，抗压坚韧" }
};

let currentQuestionIndex = 0;
let scores = {};
let answers = [];
let consecutiveSameAnswers = 0;
let lastAnswer = null;

function initScores() {
  scores = {};
  for (let i = 1; i <= 10; i++) {
    scores[i] = 0;
  }
}

function goToIntro() {
  window.location.href = 'intro.html';
}

function goToHome() {
  localStorage.removeItem('quizAnswers');
  localStorage.removeItem('quizResult');
  window.location.href = 'index.html';
}

function startQuiz() {
  initScores();
  currentQuestionIndex = 0;
  answers = [];
  consecutiveSameAnswers = 0;
  lastAnswer = null;
  localStorage.removeItem('quizAnswers');
  localStorage.removeItem('quizResult');
  window.location.href = 'quiz.html';
}

function initQuiz() {
  const storedAnswers = localStorage.getItem('quizAnswers');
  if (storedAnswers) {
    try {
      answers = JSON.parse(storedAnswers);
      currentQuestionIndex = answers.length;
      initScores();
      answers.forEach((answer, index) => {
        const question = quizList[index];
        if (answer === 'A') {
          scores[question.scoreA] += dimensionWeights[question.scoreA];
        } else {
          scores[question.scoreB] += dimensionWeights[question.scoreB];
        }
      });
    } catch (e) {
      initScores();
      answers = [];
      currentQuestionIndex = 0;
    }
  }
  
  if (currentQuestionIndex >= quizList.length) {
    window.location.href = 'loading.html';
    return;
  }
  
  showQuestion();
}

function showQuestion() {
  const question = quizList[currentQuestionIndex];
  
  document.getElementById('questionText').textContent = question.question;
  document.getElementById('optionAText').textContent = question.optionA;
  document.getElementById('optionBText').textContent = question.optionB;
  document.getElementById('currentNum').textContent = currentQuestionIndex + 1;
  document.getElementById('totalNum').textContent = quizList.length;
  
  const progress = ((currentQuestionIndex + 1) / quizList.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
}

function selectOption(option) {
  const question = quizList[currentQuestionIndex];
  
  if (option === 'A') {
    scores[question.scoreA] += dimensionWeights[question.scoreA];
  } else {
    scores[question.scoreB] += dimensionWeights[question.scoreB];
  }
  
  answers.push(option);
  
  if (option === lastAnswer) {
    consecutiveSameAnswers++;
  } else {
    consecutiveSameAnswers = 1;
    lastAnswer = option;
  }
  
  localStorage.setItem('quizAnswers', JSON.stringify(answers));
  
  if (currentQuestionIndex >= quizList.length - 1) {
    calculateResults();
  } else {
    currentQuestionIndex++;
    setTimeout(showQuestion, 300);
  }
}

function calculateResults() {
  const isInvalid = consecutiveSameAnswers >= 15;
  
  const maxPossibleScore = 120 * 1.10;
  
  const normalizedScores = Object.keys(scores).map(key => ({
    id: parseInt(key),
    rawScore: scores[key],
    normalizedScore: ((scores[key] / maxPossibleScore) * 100).toFixed(1),
    weight: dimensionWeights[key]
  }));
  
  normalizedScores.sort((a, b) => {
    const scoreDiff = parseFloat(b.normalizedScore) - parseFloat(a.normalizedScore);
    if (scoreDiff !== 0) return scoreDiff;
    return b.weight - a.weight;
  });
  
  const top5 = normalizedScores.slice(0, 5);
  
  const result = {
    isInvalid: isInvalid,
    scores: normalizedScores,
    top5: top5,
    completedAt: new Date().toISOString()
  };
  
  localStorage.setItem('quizResult', JSON.stringify(result));
  
  window.location.href = 'loading.html';
}

function initLoading() {
  setTimeout(() => {
    window.location.href = 'result.html';
  }, 2000);
}

function initResult() {
  const result = localStorage.getItem('quizResult');
  
  if (!result) {
    window.location.href = 'index.html';
    return;
  }
  
  try {
    const data = JSON.parse(result);
    
    if (data.isInvalid) {
      document.getElementById('invalidWarning').style.display = 'block';
      document.getElementById('resultContent').style.display = 'none';
      return;
    }
    
    displayResults(data);
  } catch (e) {
    window.location.href = 'index.html';
  }
}

function displayResults(data) {
  const container = document.getElementById('strengthsList');
  
  data.top5.forEach((item, index) => {
    const dimension = dimensionInfo[item.id];
    
    const card = document.createElement('div');
    card.className = 'strength-card';
    card.style.animationDelay = index * 0.1 + 's';
    
    card.innerHTML = `
      <div class="strength-header">
        <span class="strength-name">${index + 1}. ${dimension.name}</span>
        <span class="strength-score">${item.normalizedScore}</span>
      </div>
      <p class="strength-description">${dimension.description}</p>
      <p class="strength-brief">天赋优势：${dimension.brief}</p>
    `;
    
    container.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname;
  
  if (currentPage.includes('quiz.html')) {
    initQuiz();
  } else if (currentPage.includes('loading.html')) {
    initLoading();
  } else if (currentPage.includes('result.html')) {
    initResult();
  }
});