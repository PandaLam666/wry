// pages/practice/practice.js
// 注意：使用音频API需要在小程序后台配置合法域名
// 1. 登录微信公众平台 -> 开发 -> 开发管理 -> 开发设置
// 2. 在"服务器域名"中配置 request合法域名：https://qtoyservice.xdf.cn
// 3. 在"服务器域名"中配置 downloadFile合法域名：https://qtoyservice.xdf.cn（如果音频文件在其他域名）
Page({
  data: {
    // 平假名-清音（あ行到わ行）
    hiraganaBasic: [
      { char: 'あ', romaji: 'a', audio: '/audio/a.wav' }, { char: 'い', romaji: 'i', audio: '/audio/i.wav' }, { char: 'う', romaji: 'u', audio: '/audio/u.wav' }, { char: 'え', romaji: 'e', audio: '/audio/e.wav' }, { char: 'お', romaji: 'o', audio: '/audio/o.wav' },
      { char: 'か', romaji: 'ka', audio: '/audio/ka.wav' }, { char: 'き', romaji: 'ki', audio: '/audio/ki.wav' }, { char: 'く', romaji: 'ku', audio: '/audio/ku.wav' }, { char: 'け', romaji: 'ke', audio: '/audio/ke.wav' }, { char: 'こ', romaji: 'ko', audio: '/audio/ko.wav' },
      { char: 'さ', romaji: 'sa', audio: '/audio/sa.wav' }, { char: 'し', romaji: 'shi', audio: '/audio/shi.wav' }, { char: 'す', romaji: 'su', audio: '/audio/su.wav' }, { char: 'せ', romaji: 'se', audio: '/audio/se.wav' }, { char: 'そ', romaji: 'so', audio: '/audio/so.wav' },
      { char: 'た', romaji: 'ta', audio: '/audio/ta.wav' }, { char: 'ち', romaji: 'chi', audio: '/audio/chi.wav' }, { char: 'つ', romaji: 'tsu', audio: '/audio/tsu.wav' }, { char: 'て', romaji: 'te', audio: '/audio/te.wav' }, { char: 'と', romaji: 'to', audio: '/audio/to.wav' },
      { char: 'な', romaji: 'na', audio: '/audio/na.wav' }, { char: 'に', romaji: 'ni', audio: '/audio/ni.wav' }, { char: 'ぬ', romaji: 'nu', audio: '/audio/nu.wav' }, { char: 'ね', romaji: 'ne', audio: '/audio/ne.wav' }, { char: 'の', romaji: 'no', audio: '/audio/no.wav' },
      { char: 'は', romaji: 'ha', audio: '/audio/ha.wav' }, { char: 'ひ', romaji: 'hi', audio: '/audio/hi.wav' }, { char: 'ふ', romaji: 'fu', audio: '/audio/fu.wav' }, { char: 'へ', romaji: 'he', audio: '/audio/he.wav' }, { char: 'ほ', romaji: 'ho', audio: '/audio/ho.wav' },
      { char: 'ま', romaji: 'ma', audio: '/audio/ma.wav' }, { char: 'み', romaji: 'mi', audio: '/audio/mi.wav' }, { char: 'む', romaji: 'mu', audio: '/audio/mu.wav' }, { char: 'め', romaji: 'me', audio: '/audio/me.wav' }, { char: 'も', romaji: 'mo', audio: '/audio/mo.wav' },
      { char: 'や', romaji: 'ya', audio: '/audio/ya.wav' }, { char: 'ゆ', romaji: 'yu', audio: '/audio/yu.wav' }, { char: 'よ', romaji: 'yo', audio: '/audio/yo.wav' },
      { char: 'ら', romaji: 'ra', audio: '/audio/ra.wav' }, { char: 'り', romaji: 'ri', audio: '/audio/ri.wav' }, { char: 'る', romaji: 'ru', audio: '/audio/ru.wav' }, { char: 'れ', romaji: 're', audio: '/audio/re.wav' }, { char: 'ろ', romaji: 'ro', audio: '/audio/ro.wav' },
      { char: 'わ', romaji: 'wa', audio: '/audio/wa.wav' }, { char: 'を', romaji: 'wo', audio: '/audio/wo.wav' }, { char: 'ん', romaji: 'n', audio: '/audio/n.wav' }
    ],
    // 平假名-浊音
    hiraganaDakuten: [
      { char: 'が', romaji: 'ga', audio: '/audio/ga.wav' }, { char: 'ぎ', romaji: 'gi', audio: '/audio/gi.wav' }, { char: 'ぐ', romaji: 'gu', audio: '/audio/gu.wav' }, { char: 'げ', romaji: 'ge', audio: '/audio/ge.wav' }, { char: 'ご', romaji: 'go', audio: '/audio/go.wav' },
      { char: 'ざ', romaji: 'za', audio: '/audio/za.wav' }, { char: 'じ', romaji: 'ji', audio: '/audio/ji.wav' }, { char: 'ず', romaji: 'zu', audio: '/audio/zu.wav' }, { char: 'ぜ', romaji: 'ze', audio: '/audio/ze.wav' }, { char: 'ぞ', romaji: 'zo', audio: '/audio/zo.wav' },
      { char: 'だ', romaji: 'da', audio: '/audio/da.wav' }, { char: 'ぢ', romaji: 'ji', audio: '/audio/ji.wav' }, { char: 'づ', romaji: 'zu', audio: '/audio/zu.wav' }, { char: 'で', romaji: 'de', audio: '/audio/de.wav' }, { char: 'ど', romaji: 'do', audio: '/audio/do.wav' },
      { char: 'ば', romaji: 'ba', audio: '/audio/ba.wav' }, { char: 'び', romaji: 'bi', audio: '/audio/bi.wav' }, { char: 'ぶ', romaji: 'bu', audio: '/audio/bu.wav' }, { char: 'べ', romaji: 'be', audio: '/audio/be.wav' }, { char: 'ぼ', romaji: 'bo', audio: '/audio/bo.wav' },
      { char: 'ぱ', romaji: 'pa', audio: '/audio/pa.wav' }, { char: 'ぴ', romaji: 'pi', audio: '/audio/pi.wav' }, { char: 'ぷ', romaji: 'pu', audio: '/audio/pu.wav' }, { char: 'ぺ', romaji: 'pe', audio: '/audio/pe.wav' }, { char: 'ぽ', romaji: 'po', audio: '/audio/po.wav' }
    ],
    // 平假名-拗音
    hiraganaYouon: [
      { char: 'きゃ', romaji: 'kya', audio: '/audio/kya.wav' }, { char: 'きゅ', romaji: 'kyu', audio: '/audio/kyu.wav' }, { char: 'きょ', romaji: 'kyo', audio: '/audio/kyo.wav' },
      { char: 'しゃ', romaji: 'sha', audio: '/audio/sha.wav' }, { char: 'しゅ', romaji: 'shu', audio: '/audio/shu.wav' }, { char: 'しょ', romaji: 'sho', audio: '/audio/sho.wav' },
      { char: 'ちゃ', romaji: 'cha', audio: '/audio/cha.wav' }, { char: 'ちゅ', romaji: 'chu', audio: '/audio/chu.wav' }, { char: 'ちょ', romaji: 'cho', audio: '/audio/cho.wav' },
      { char: 'にゃ', romaji: 'nya', audio: '/audio/nya.wav' }, { char: 'にゅ', romaji: 'nyu', audio: '/audio/nyu.wav' }, { char: 'にょ', romaji: 'nyo', audio: '/audio/nyo.wav' },
      { char: 'ひゃ', romaji: 'hya', audio: '/audio/hya.wav' }, { char: 'ひゅ', romaji: 'hyu', audio: '/audio/hyu.wav' }, { char: 'ひょ', romaji: 'hyo', audio: '/audio/hyo.wav' },
      { char: 'みゃ', romaji: 'mya', audio: '/audio/mya.wav' }, { char: 'みゅ', romaji: 'myu', audio: '/audio/myu.wav' }, { char: 'みょ', romaji: 'myo', audio: '/audio/myo.wav' },
      { char: 'りゃ', romaji: 'rya', audio: '/audio/rya.wav' }, { char: 'りゅ', romaji: 'ryu', audio: '/audio/ryu.wav' }, { char: 'りょ', romaji: 'ryo', audio: '/audio/ryo.wav' },
      { char: 'ぎゃ', romaji: 'gya', audio: '/audio/gya.wav' }, { char: 'ぎゅ', romaji: 'gyu', audio: '/audio/gyu.wav' }, { char: 'ぎょ', romaji: 'gyo', audio: '/audio/gyo.wav' },
      { char: 'じゃ', romaji: 'ja', audio: '/audio/ja.wav' }, { char: 'じゅ', romaji: 'ju', audio: '/audio/ju.wav' }, { char: 'じょ', romaji: 'jo', audio: '/audio/jo.wav' },
      { char: 'びゃ', romaji: 'bya', audio: '/audio/bya.wav' }, { char: 'びゅ', romaji: 'byu', audio: '/audio/byu.wav' }, { char: 'びょ', romaji: 'byo', audio: '/audio/byo.wav' },
      { char: 'ぴゃ', romaji: 'pya', audio: '/audio/pya.wav' }, { char: 'ぴゅ', romaji: 'pyu', audio: '/audio/pyu.wav' }, { char: 'ぴょ', romaji: 'pyo', audio: '/audio/pyo.wav' }
    ],
    // 片假名-清音
    katakanaBasic: [
      { char: 'ア', romaji: 'a', audio: '/audio/a.wav' }, { char: 'イ', romaji: 'i', audio: '/audio/i.wav' }, { char: 'ウ', romaji: 'u', audio: '/audio/u.wav' }, { char: 'エ', romaji: 'e', audio: '/audio/e.wav' }, { char: 'オ', romaji: 'o', audio: '/audio/o.wav' },
      { char: 'カ', romaji: 'ka', audio: '/audio/ka.wav' }, { char: 'キ', romaji: 'ki', audio: '/audio/ki.wav' }, { char: 'ク', romaji: 'ku', audio: '/audio/ku.wav' }, { char: 'ケ', romaji: 'ke', audio: '/audio/ke.wav' }, { char: 'コ', romaji: 'ko', audio: '/audio/ko.wav' },
      { char: 'サ', romaji: 'sa', audio: '/audio/sa.wav' }, { char: 'シ', romaji: 'shi', audio: '/audio/shi.wav' }, { char: 'ス', romaji: 'su', audio: '/audio/su.wav' }, { char: 'セ', romaji: 'se', audio: '/audio/se.wav' }, { char: 'ソ', romaji: 'so', audio: '/audio/so.wav' },
      { char: 'タ', romaji: 'ta', audio: '/audio/ta.wav' }, { char: 'チ', romaji: 'chi', audio: '/audio/chi.wav' }, { char: 'ツ', romaji: 'tsu', audio: '/audio/tsu.wav' }, { char: 'テ', romaji: 'te', audio: '/audio/te.wav' }, { char: 'ト', romaji: 'to', audio: '/audio/to.wav' },
      { char: 'ナ', romaji: 'na', audio: '/audio/na.wav' }, { char: 'ニ', romaji: 'ni', audio: '/audio/ni.wav' }, { char: 'ヌ', romaji: 'nu', audio: '/audio/nu.wav' }, { char: 'ネ', romaji: 'ne', audio: '/audio/ne.wav' }, { char: 'ノ', romaji: 'no', audio: '/audio/no.wav' },
      { char: 'ハ', romaji: 'ha', audio: '/audio/ha.wav' }, { char: 'ヒ', romaji: 'hi', audio: '/audio/hi.wav' }, { char: 'フ', romaji: 'fu', audio: '/audio/fu.wav' }, { char: 'ヘ', romaji: 'he', audio: '/audio/he.wav' }, { char: 'ホ', romaji: 'ho', audio: '/audio/ho.wav' },
      { char: 'マ', romaji: 'ma', audio: '/audio/ma.wav' }, { char: 'ミ', romaji: 'mi', audio: '/audio/mi.wav' }, { char: 'ム', romaji: 'mu', audio: '/audio/mu.wav' }, { char: 'メ', romaji: 'me', audio: '/audio/me.wav' }, { char: 'モ', romaji: 'mo', audio: '/audio/mo.wav' },
      { char: 'ヤ', romaji: 'ya', audio: '/audio/ya.wav' }, { char: 'ユ', romaji: 'yu', audio: '/audio/yu.wav' }, { char: 'ヨ', romaji: 'yo', audio: '/audio/yo.wav' },
      { char: 'ラ', romaji: 'ra', audio: '/audio/ra.wav' }, { char: 'リ', romaji: 'ri', audio: '/audio/ri.wav' }, { char: 'ル', romaji: 'ru', audio: '/audio/ru.wav' }, { char: 'レ', romaji: 're', audio: '/audio/re.wav' }, { char: 'ロ', romaji: 'ro', audio: '/audio/ro.wav' },
      { char: 'ワ', romaji: 'wa', audio: '/audio/wa.wav' }, { char: 'ヲ', romaji: 'wo', audio: '' }, { char: 'ン', romaji: 'n', audio: '/audio/n.wav' }
    ],
    // 片假名-浊音
    katakanaDakuten: [
      { char: 'ガ', romaji: 'ga', audio: '/audio/ga.wav' }, { char: 'ギ', romaji: 'gi', audio: '/audio/gi.wav' }, { char: 'グ', romaji: 'gu', audio: '/audio/gu.wav' }, { char: 'ゲ', romaji: 'ge', audio: '/audio/ge.wav' }, { char: 'ゴ', romaji: 'go', audio: '/audio/go.wav' },
      { char: 'ザ', romaji: 'za', audio: '/audio/za.wav' }, { char: 'ジ', romaji: 'ji', audio: '/audio/ji.wav' }, { char: 'ズ', romaji: 'zu', audio: '/audio/zu.wav' }, { char: 'ゼ', romaji: 'ze', audio: '/audio/ze.wav' }, { char: 'ゾ', romaji: 'zo', audio: '/audio/zo.wav' },
      { char: 'ダ', romaji: 'da', audio: '/audio/da.wav' }, { char: 'ヂ', romaji: 'ji', audio: '/audio/ji.wav' }, { char: 'ヅ', romaji: 'zu', audio: '/audio/zu.wav' }, { char: 'デ', romaji: 'de', audio: '/audio/de.wav' }, { char: 'ド', romaji: 'do', audio: '/audio/do.wav' },
      { char: 'バ', romaji: 'ba', audio: '/audio/ba.wav' }, { char: 'ビ', romaji: 'bi', audio: '/audio/bi.wav' }, { char: 'ブ', romaji: 'bu', audio: '/audio/bu.wav' }, { char: 'ベ', romaji: 'be', audio: '/audio/be.wav' }, { char: 'ボ', romaji: 'bo', audio: '/audio/bo.wav' },
      { char: 'パ', romaji: 'pa', audio: '/audio/pa.wav' }, { char: 'ピ', romaji: 'pi', audio: '/audio/pi.wav' }, { char: 'プ', romaji: 'pu', audio: '/audio/pu.wav' }, { char: 'ペ', romaji: 'pe', audio: '/audio/pe.wav' }, { char: 'ポ', romaji: 'po', audio: '/audio/po.wav' }
    ],
    // 片假名-拗音
    katakanaYouon: [
      { char: 'キャ', romaji: 'kya', audio: '/audio/kya.wav' }, { char: 'キュ', romaji: 'kyu', audio: '/audio/kyu.wav' }, { char: 'キョ', romaji: 'kyo', audio: '/audio/kyo.wav' },
      { char: 'シャ', romaji: 'sha', audio: '/audio/sha.wav' }, { char: 'シュ', romaji: 'shu', audio: '/audio/shu.wav' }, { char: 'ショ', romaji: 'sho', audio: '/audio/sho.wav' },
      { char: 'チャ', romaji: 'cha', audio: '/audio/cha.wav' }, { char: 'チュ', romaji: 'chu', audio: '/audio/chu.wav' }, { char: 'チョ', romaji: 'cho', audio: '/audio/cho.wav' },
      { char: 'ニャ', romaji: 'nya', audio: '/audio/nya.wav' }, { char: 'ニュ', romaji: 'nyu', audio: '/audio/nyu.wav' }, { char: 'ニョ', romaji: 'nyo', audio: '/audio/nyo.wav' },
      { char: 'ヒャ', romaji: 'hya', audio: '/audio/hya.wav' }, { char: 'ヒュ', romaji: 'hyu', audio: '/audio/hyu.wav' }, { char: 'ヒョ', romaji: 'hyo', audio: '/audio/hyo.wav' },
      { char: 'ミャ', romaji: 'mya', audio: '/audio/mya.wav' }, { char: 'ミュ', romaji: 'myu', audio: '/audio/myu.wav' }, { char: 'ミョ', romaji: 'myo', audio: '/audio/myo.wav' },
      { char: 'リャ', romaji: 'rya', audio: '/audio/rya.wav' }, { char: 'リュ', romaji: 'ryu', audio: '/audio/ryu.wav' }, { char: 'リョ', romaji: 'ryo', audio: '/audio/ryo.wav' },
      { char: 'ギャ', romaji: 'gya', audio: '/audio/gya.wav' }, { char: 'ギュ', romaji: 'gyu', audio: '/audio/gyu.wav' }, { char: 'ギョ', romaji: 'gyo', audio: '/audio/gyo.wav' },
      { char: 'ジャ', romaji: 'ja', audio: '/audio/ja.wav' }, { char: 'ジュ', romaji: 'ju', audio: '/audio/ju.wav' }, { char: 'ジョ', romaji: 'jo', audio: '/audio/jo.wav' },
      { char: 'ビャ', romaji: 'bya', audio: '/audio/bya.wav' }, { char: 'ビュ', romaji: 'byu', audio: '/audio/byu.wav' }, { char: 'ビョ', romaji: 'byo', audio: '/audio/byo.wav' },
      { char: 'ピャ', romaji: 'pya', audio: '/audio/pya.wav' }, { char: 'ピュ', romaji: 'pyu', audio: '/audio/pyu.wav' }, { char: 'ピョ', romaji: 'pyo', audio: '/audio/pyo.wav' }
    ],
    // 当前题目
    currentQuestion: null,
    // 用户输入的答案
    userAnswer: '',
    // 当前题目索引
    currentIndex: 0,
    // 所有题目
    questions: [],
    // 是否显示结果
    showResult: false,
    // 答题结果（正确/错误）
    resultMessage: '',
    // 正确答案
    correctAnswer: '',
    // 是否已结束
    isFinished: false,
    // 正确数量
    correctCount: 0,
    // 总题目数
    totalCount: 0,
    // 答题记录
    answerRecords: [],
    // 选择的练习类型
    practiceType: 'all', // 'basic', 'dakuten', 'youon', 'all'
    // 题目数量
    questionCount: 20,
    // 最终分数
    finalScore: 0,
    // 假名类型
    script: 'hiragana', // 'hiragana', 'katakana', 'both'
    // 是否翻转（显示对应的平假名或片假名）
    isFlipped: false,
    // 当前显示的字符（用于翻转显示）
    displayChar: '',
    // 音频缓存（key: romaji, value: 本地文件路径）
    audioCache: {}
  },

  onLoad(options) {
    // 从页面参数获取假名类型和测试类型
    const script = options.script || 'hiragana'
    const practiceType = options.practiceType || 'all'
    this.setData({
      script: script,
      practiceType: practiceType
    })
    this.startPractice()
  },

  // 返回首页
  goHome() {
    wx.navigateBack({
      delta: 2
    })
  },

  // 开始练习
  startPractice() {
    let allQuestions = []
    
    // 根据假名类型和练习类型选择题目
    if (this.data.script === 'hiragana') {
      // 平假名模式
      if (this.data.practiceType === 'basic') {
        allQuestions = this.data.hiraganaBasic
      } else if (this.data.practiceType === 'dakuten') {
        allQuestions = this.data.hiraganaDakuten
      } else if (this.data.practiceType === 'youon') {
        allQuestions = this.data.hiraganaYouon
      } else {
        allQuestions = [
          ...this.data.hiraganaBasic,
          ...this.data.hiraganaDakuten,
          ...this.data.hiraganaYouon
        ]
      }
    } else if (this.data.script === 'katakana') {
      // 片假名模式
      if (this.data.practiceType === 'basic') {
        allQuestions = this.data.katakanaBasic
      } else if (this.data.practiceType === 'dakuten') {
        allQuestions = this.data.katakanaDakuten
      } else if (this.data.practiceType === 'youon') {
        allQuestions = this.data.katakanaYouon
      } else {
        allQuestions = [
          ...this.data.katakanaBasic,
          ...this.data.katakanaDakuten,
          ...this.data.katakanaYouon
        ]
      }
         } else {
       // 平片对比模式：将平假名和片假名单独作为题目，混合在一起
       const hiraganaQuestions = []
       const katakanaQuestions = []
       
       if (this.data.practiceType === 'basic') {
         hiraganaQuestions.push(...this.data.hiraganaBasic)
         katakanaQuestions.push(...this.data.katakanaBasic)
       } else if (this.data.practiceType === 'dakuten') {
         hiraganaQuestions.push(...this.data.hiraganaDakuten)
         katakanaQuestions.push(...this.data.katakanaDakuten)
       } else if (this.data.practiceType === 'youon') {
         hiraganaQuestions.push(...this.data.hiraganaYouon)
         katakanaQuestions.push(...this.data.katakanaYouon)
       } else {
         hiraganaQuestions.push(
           ...this.data.hiraganaBasic,
           ...this.data.hiraganaDakuten,
           ...this.data.hiraganaYouon
         )
         katakanaQuestions.push(
           ...this.data.katakanaBasic,
           ...this.data.katakanaDakuten,
           ...this.data.katakanaYouon
         )
       }
       
       // 直接将平假名和片假名题目合并，不做对比处理
       allQuestions = [...hiraganaQuestions, ...katakanaQuestions]
     }

    // 随机打乱题目顺序
    allQuestions = this.shuffleArray([...allQuestions])
    
    // 根据设定的题目数量选择题目
    const questionCount = Math.min(this.data.questionCount, allQuestions.length)
    let selectedQuestions = allQuestions.slice(0, questionCount)

    // 为每个题目添加对应的平假名和片假名信息（用于翻转）
    selectedQuestions = selectedQuestions.map(q => {
      const enhanced = { ...q }
      // 查找对应的平假名和片假名
      const findInArray = (arr, romaji) => arr.find(item => item.romaji === romaji)
      
      // 如果是平假名，找对应的片假名
      if (this.data.hiraganaBasic.find(item => item.char === q.char) || 
          this.data.hiraganaDakuten.find(item => item.char === q.char) ||
          this.data.hiraganaYouon.find(item => item.char === q.char)) {
        enhanced.hiragana = q.char
        // 查找对应的片假名
        const katakanaMatch = findInArray(this.data.katakanaBasic, q.romaji) ||
                             findInArray(this.data.katakanaDakuten, q.romaji) ||
                             findInArray(this.data.katakanaYouon, q.romaji)
        enhanced.katakana = katakanaMatch ? katakanaMatch.char : ''
      } 
      // 如果是片假名，找对应的平假名
      else if (this.data.katakanaBasic.find(item => item.char === q.char) || 
               this.data.katakanaDakuten.find(item => item.char === q.char) ||
               this.data.katakanaYouon.find(item => item.char === q.char)) {
        enhanced.katakana = q.char
        // 查找对应的平假名
        const hiraganaMatch = findInArray(this.data.hiraganaBasic, q.romaji) ||
                             findInArray(this.data.hiraganaDakuten, q.romaji) ||
                             findInArray(this.data.hiraganaYouon, q.romaji)
        enhanced.hiragana = hiraganaMatch ? hiraganaMatch.char : ''
      }
      
      return enhanced
    })

    this.setData({
      questions: selectedQuestions,
      currentIndex: 0,
      correctCount: 0,
      totalCount: selectedQuestions.length,
      isFinished: false,
      answerRecords: [],
      userAnswer: '',
      showResult: false,
      isFlipped: false,
      audioCache: this.data.audioCache || {} // 保留已有的缓存，不清空
    })

    // 不在这里批量下载，改为点击时才下载
    // this.downloadAudios(selectedQuestions)
    
    this.nextQuestion()
  },

  // 从API获取音频列表并下载
  downloadAudios(questions) {
    try {
      // 从API获取音频列表
      wx.request({
        url: 'https://qtoyservice.xdf.cn/api/cardLdy/list',
        method: 'GET',
        header: {
          'content-type': 'application/json'
        },
        success: (res) => {
          console.log('API响应:', res.data)
          if (res.statusCode === 200 && res.data) {
            // 处理不同的数据结构
            let audioList = []
            if (Array.isArray(res.data)) {
              audioList = res.data
            } else if (res.data.data && Array.isArray(res.data.data)) {
              audioList = res.data.data
            } else if (res.data.list && Array.isArray(res.data.list)) {
              audioList = res.data.list
            } else if (res.data.items && Array.isArray(res.data.items)) {
              audioList = res.data.items
            }

            // 构建音频映射表（key: romaji或char, value: audioUrl）
            const audioMap = {}
            audioList.forEach(item => {
              // 根据API返回的数据结构，尝试多种可能的字段名
              const key = item.romaji || item.char || item.text || item.name || item.label
              const audioUrl = item.audioUrl || item.audio || item.url || item.src || item.sound || item.voice
              
              if (key && audioUrl) {
                // 将key转换为小写以便匹配
                const normalizedKey = key.toLowerCase().trim()
                audioMap[normalizedKey] = audioUrl
              }
            })

            console.log('音频映射表:', audioMap)
            console.log('需要下载的题目:', questions.map(q => q.romaji))

            // 下载需要的音频文件
            this.downloadQuestionAudios(questions, audioMap)
          } else {
            console.error('获取音频列表失败:', res)
            wx.showToast({
              title: '音频加载失败',
              icon: 'none'
            })
          }
        },
        fail: (err) => {
          console.error('请求音频API失败:', err)
          wx.showToast({
            title: '网络请求失败',
            icon: 'none'
          })
        }
      })
    } catch (error) {
      console.error('下载音频失败:', error)
    }
  },

  // 下载题目所需的音频文件
  downloadQuestionAudios(questions, audioMap) {
    const audioCache = { ...this.data.audioCache } // 复制现有缓存
    const downloadPromises = []

    questions.forEach((question) => {
      const romaji = question.romaji
      const normalizedRomaji = romaji ? romaji.toLowerCase().trim() : ''
      const audioUrl = audioMap[normalizedRomaji]

      if (audioUrl && !audioCache[romaji]) {
        // 如果缓存中没有，则下载
        const downloadPromise = new Promise((resolve, reject) => {
          wx.downloadFile({
            url: audioUrl,
            success: (res) => {
              if (res.statusCode === 200) {
                const filePath = res.tempFilePath
                
                                  // 保存到本地永久存储（可选）
                  const fs = wx.getFileSystemManager()
                  fs.saveFile({
                    filePath: filePath,
                    success: (res) => {
                      audioCache[romaji] = res.savedFilePath
                      console.log(`音频保存成功: ${romaji}`)
                      resolve(res.savedFilePath)
                    },
                    fail: (saveErr) => {
                      // 如果保存失败，使用临时文件
                      audioCache[romaji] = filePath
                      console.log(`音频下载成功（临时）: ${romaji}`)
                      resolve(filePath)
                    }
                  })
              } else {
                console.error(`音频下载失败: ${romaji}`, res)
                reject(new Error(`下载失败: ${romaji}`))
              }
            },
            fail: (err) => {
              console.error(`音频下载失败: ${romaji}`, err)
              reject(err)
            }
          })
        })
        downloadPromises.push(downloadPromise)
      }
    })

    // 更新缓存（分批更新，避免频繁setData）
    if (downloadPromises.length > 0) {
      Promise.all(downloadPromises).then(() => {
        this.setData({
          audioCache: audioCache
        })
        console.log(`音频下载完成，共下载 ${downloadPromises.length} 个文件`)
      }).catch((err) => {
        // 即使部分失败，也更新已下载的缓存
        this.setData({
          audioCache: audioCache
        })
        console.error('部分音频下载失败:', err)
      })
    }
  },

  // 打乱数组顺序
  shuffleArray(array) {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  },

  // 下一题
  nextQuestion() {
    if (this.data.currentIndex >= this.data.questions.length) {
      this.finishPractice()
      return
    }

    const question = this.data.questions[this.data.currentIndex]
    this.setData({
      currentQuestion: question,
      userAnswer: '',
      showResult: false,
      resultMessage: '',
      correctAnswer: '',
      isFlipped: false,
      displayChar: question.char
    })
  },

  // 翻转题卡
  flipCard() {
    const question = this.data.currentQuestion
    if (!question) return
    
    // 如果题目有对应的平假名和片假名，则翻转
    if (question.hiragana && question.katakana) {
      const isFlipped = !this.data.isFlipped
      const displayChar = isFlipped ? question.katakana : question.hiragana
      this.setData({
        isFlipped: isFlipped,
        displayChar: displayChar
      })
    } else {
      // 如果当前题目没有对应的平假名或片假名，尝试动态查找
      const findKatakana = (arr) => arr.find(item => item.romaji === question.romaji)
      const findHiragana = (arr) => arr.find(item => item.romaji === question.romaji)
      
      const katakanaMatch = findKatakana(this.data.katakanaBasic) ||
                           findKatakana(this.data.katakanaDakuten) ||
                           findKatakana(this.data.katakanaYouon)
      const hiraganaMatch = findHiragana(this.data.hiraganaBasic) ||
                           findHiragana(this.data.hiraganaDakuten) ||
                           findHiragana(this.data.hiraganaYouon)
      
      if (katakanaMatch && hiraganaMatch) {
        const isFlipped = !this.data.isFlipped
        // 判断当前显示的是平假名还是片假名（基于原始字符或当前显示字符）
        const currentChar = this.data.displayChar || question.char
        const isHiragana = currentChar === hiraganaMatch.char
        const displayChar = isFlipped ? 
                           (isHiragana ? katakanaMatch.char : hiraganaMatch.char) :
                           (isHiragana ? hiraganaMatch.char : katakanaMatch.char)
        this.setData({
          isFlipped: isFlipped,
          displayChar: displayChar
        })
      }
    }
  },

  // 播放发音
  playPronunciation() {
    const question = this.data.currentQuestion
    if (!question) return

    // 获取要朗读的文本（罗马音）
    const romaji = question.romaji || ''

    if (!romaji) {
      wx.showToast({
        title: '无法获取发音',
        icon: 'none'
      })
      return
    }

          const normalizedRomaji = romaji.toLowerCase().trim()
      const audioCache = this.data.audioCache || {}

      // 先检查缓存中是否已有本地文件（排除临时路径和网络URL）
      const cachedPath = audioCache[normalizedRomaji]
      if (cachedPath && 
          !cachedPath.startsWith('http://tmp/') && 
          !cachedPath.startsWith('http://') && 
          !cachedPath.startsWith('https://')) {
        // 缓存中有有效的本地文件，直接播放
        this.playAudio(cachedPath, romaji)
        return
      }
      
      // 如果缓存中是临时路径，清除缓存并重新下载
      if (cachedPath && cachedPath.startsWith('http://tmp/')) {
        console.warn('缓存中的临时路径无效，清除并重新下载:', normalizedRomaji)
        const newAudioCache = { ...audioCache }
        delete newAudioCache[normalizedRomaji]
        this.setData({
          audioCache: newAudioCache
        })
      }

    // 从question.audio获取音频URL（已直接配置在数据中）
    let audioUrl = question.audio

    if (!audioUrl) {
      wx.showToast({
        title: '暂无音频',
        icon: 'none',
        duration: 1500
      })
      console.warn('音频未配置:', romaji)
      return
    }

    // 如果是网络URL，下载到缓存并播放
    if (audioUrl.startsWith('http://') || audioUrl.startsWith('https://')) {
      this.downloadAndPlayAudio(audioUrl, normalizedRomaji)
    } else {
      // 如果是本地文件路径，直接播放
      this.playAudio(audioUrl, romaji)
    }
  },

      // 播放音频
    playAudio(audioPath, romaji) {
      if (!audioPath) {
        console.error('音频路径为空', romaji)
        wx.showToast({
          title: '音频路径无效',
          icon: 'none'
        })
        return
      }

      // 如果之前有音频正在播放，先销毁
      if (this.currentAudioContext) {
        try {
          this.currentAudioContext.stop()
        } catch (e) {
          console.warn('销毁上一个音频上下文失败', e)
        }
      }

      // 真机上临时文件路径（http://tmp/）可能无法播放，需要重新下载
      // if (audioPath.startsWith('http://tmp/')) {
      //   console.warn('检测到临时文件路径，需要重新下载:', audioPath)
      //   // 尝试从question中获取原始URL重新下载
      //   const question = this.data.currentQuestion
      //   if (question && question.audio) {
      //     const normalizedRomaji = (question.romaji || '').toLowerCase().trim()
      //     this.downloadAndPlayAudio(question.audio, normalizedRomaji)
      //     return
      //   } else {
      //     wx.showToast({
      //       title: '音频文件无效，请重试',
      //       icon: 'none'
      //     })
      //     return
      //   }
      // }

      const audioContext = wx.createInnerAudioContext()
      this.currentAudioContext = audioContext
      
      const finalPath = audioPath
      audioContext.src = finalPath
      audioContext.autoplay = true
    
    // 在iOS系统中，设置obeyMuteSwitch为false，允许在静音时也能播放
    // 参考：https://developers.weixin.qq.com/community/develop/doc/0002aacd44481009a867e32b75b409
    audioContext.obeyMuteSwitch = false
    
    // 设置音量（0-1之间），确保音量不为0
    audioContext.volume = 1
    
    audioContext.onPlay(() => {
      console.log('开始播放语音:', romaji)
    })
    
    audioContext.onError((res) => {
      console.error('播放语音失败:', {
        romaji: romaji,
        audioPath: finalPath,
        errCode: res.errCode,
        errMsg: res.errMsg,
        fullError: res
      })
      
      audioContext.destroy()
      this.currentAudioContext = null
      
      let errorMsg = '播放失败，请重试'
      // 根据错误码给出更具体的提示
      if (res.errCode === 10001) {
        errorMsg = '系统错误，请重启小程序'
      } else if (res.errCode === 10002) {
        errorMsg = '网络错误，请检查网络连接'
      } else if (res.errCode === 10003) {
        errorMsg = '文件错误，文件可能已损坏或不存在'
        // 真机上可能是文件路径问题，尝试提示重新下载
        if (finalPath.startsWith('http://tmp/') || finalPath.startsWith('wxfile://')) {
          console.warn('可能是文件路径问题，建议清除缓存后重新下载')
        }
      } else if (res.errCode === 10004) {
        errorMsg = '格式错误，不支持该音频格式'
      } else if (res.errMsg) {
        const errMsgStr = res.errMsg.toString()
        if (errMsgStr.includes('decode')) {
          errorMsg = '音频解码失败，文件格式可能不正确'
        } else if (errMsgStr.includes('not found') || errMsgStr.includes('不存在')) {
          errorMsg = '音频文件不存在，请重新下载'
        } else if (errMsgStr.includes('permission') || errMsgStr.includes('权限')) {
          errorMsg = '没有播放权限，请检查设备设置'
        } else {
          errorMsg = '播放失败: ' + errMsgStr
        }
      }
      
      wx.showToast({
        title: errorMsg,
        icon: 'none',
        duration: 3000
      })
    })
    
    audioContext.onEnded(() => {
      audioContext.destroy()
      if (this.currentAudioContext === audioContext) {
        this.currentAudioContext = null
      }
    })

    audioContext.onStop(() => {
      if (this.currentAudioContext === audioContext) {
        this.currentAudioContext = null
      }
    })
  },

  // 下载并播放音频
  downloadAndPlayAudio(audioUrl, normalizedRomaji) {
    const audioCache = this.data.audioCache || {}
    
    // 显示加载提示
    wx.showLoading({
      title: '加载音频中...',
      mask: true
    })

    // 直接下载音频文件（URL已从数据结构中获取）
    wx.downloadFile({
      url: audioUrl,
      success: (res) => {
        wx.hideLoading()
        if (res.statusCode === 200) {
          const tempFilePath = res.tempFilePath
          const fs = wx.getFileSystemManager()

                    // 保存到本地永久存储（真机上必须保存才能播放）
          fs.saveFile({
            filePath: tempFilePath,
            success: (saveRes) => {
              // 更新缓存
              const newAudioCache = { ...audioCache }
              const savedFilePath = saveRes.savedFilePath
              newAudioCache[normalizedRomaji] = savedFilePath
              this.setData({
                audioCache: newAudioCache
              })
              
              // 在真机上，需要延迟更长时间确保文件系统同步完成
              // 根据官方文档，文件保存后需要等待文件系统就绪
              setTimeout(() => {
                this.playAudio(savedFilePath, this.data.currentQuestion.romaji || normalizedRomaji)
              }, 300)
            },
            fail: (saveErr) => {
              console.error('保存音频文件失败:', {
                romaji: normalizedRomaji,
                tempFilePath: tempFilePath,
                error: saveErr
              })
              
              // 真机上临时文件可能无法播放，尝试重新下载
              wx.showToast({
                title: '文件保存失败，请重试',
                icon: 'none',
                duration: 2000
              })
              
              // 延迟后重新下载
              setTimeout(() => {
                console.log('尝试重新下载音频:', normalizedRomaji)
                this.downloadAndPlayAudio(audioUrl, normalizedRomaji)
              }, 2000)
            }
          })
        } else {
          wx.showToast({
            title: '下载失败，请重试',
            icon: 'none'
          })
          console.error('下载音频失败，状态码:', res.statusCode)
        }
      },
      fail: (err) => {
        wx.hideLoading()
        let errorMsg = '下载失败，请检查网络'
        
        // 如果是域名校验错误，给出更明确的提示
        if (err.errMsg && err.errMsg.includes('downloadFile:fail')) {
          if (err.errMsg.includes('域名')) {
            errorMsg = '请在开发工具中关闭域名校验：详情->本地设置->不校验合法域名'
            console.error('域名校验错误:', err)
          } else {
            errorMsg = '下载失败：' + (err.errMsg || '未知错误')
          }
        }
        
        wx.showToast({
          title: errorMsg,
          icon: 'none',
          duration: 3000
        })
        console.error('下载音频失败:', err)
      }
    })
  },

  // 旧的API请求方法（已废弃，保留以防需要）
  downloadAndPlayAudioOld(romaji) {
    // 先从API获取音频列表
    wx.request({
      url: 'https://qtoyservice.xdf.cn/api/cardLdy/list',
      method: 'POST',
      data: {
        languageType: 1,
        type: '0'
      },
      header: {
        'content-type': 'application/json'
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data) {
          // 处理不同的数据结构
          let audioList = []
          if (Array.isArray(res.data)) {
            audioList = res.data
          } else if (res.data.data && Array.isArray(res.data.data)) {
            audioList = res.data.data
          } else if (res.data.list && Array.isArray(res.data.list)) {
            audioList = res.data.list
          } else if (res.data.items && Array.isArray(res.data.items)) {
            audioList = res.data.items
          }

          // 查找对应的音频URL
          const normalizedRomaji = romaji.toLowerCase().trim()
          let audioUrl = null
          
          audioList.forEach(item => {
            const key = item.romaji || item.char || item.text || item.name || item.label
            if (key && key.toLowerCase().trim() === normalizedRomaji) {
              audioUrl = item.audioUrl || item.audio || item.url || item.src || item.sound || item.voice
            }
          })

          if (audioUrl) {
            // 下载音频文件
            wx.downloadFile({
              url: audioUrl,
              success: (downloadRes) => {
                if (downloadRes.statusCode === 200) {
                  const filePath = downloadRes.tempFilePath
                  
                                      // 保存到本地永久存储
                    const fs = wx.getFileSystemManager()
                    fs.saveFile({
                      filePath: filePath,
                      success: (res) => {
                        // 更新缓存
                        const audioCache = { ...this.data.audioCache }
                        audioCache[romaji] = res.savedFilePath
                        this.setData({
                          audioCache: audioCache
                        })
                        
                        // 播放音频
                        this.playAudio(res.savedFilePath, romaji)
                        console.log(`音频下载并保存成功: ${romaji}`)
                      },
                      fail: (saveErr) => {
                        // 如果保存失败，使用临时文件
                        const audioCache = { ...this.data.audioCache }
                        audioCache[romaji] = filePath
                        this.setData({
                          audioCache: audioCache
                        })
                        
                        // 播放音频
                        this.playAudio(filePath, romaji)
                        console.log(`音频下载成功（临时）: ${romaji}`)
                      }
                    })
                } else {
                  wx.showToast({
                    title: '音频下载失败',
                    icon: 'none'
                  })
                }
              },
              fail: (err) => {
                console.error(`音频下载失败: ${romaji}`, err)
                wx.showToast({
                  title: '音频下载失败',
                  icon: 'none'
                })
              }
            })
          } else {
            wx.showToast({
              title: '未找到音频',
              icon: 'none'
            })
          }
        } else {
          wx.showToast({
            title: '获取音频列表失败',
            icon: 'none'
          })
        }
      },
      fail: (err) => {
        console.error('请求音频API失败:', err)
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
      }
    })
  },

  // 输入答案
  onInputAnswer(e) {
    this.setData({
      userAnswer: e.detail.value.toLowerCase().trim()
    })
  },

  // 提交答案
  submitAnswer() {
    if (!this.data.userAnswer) {
      wx.showToast({
        title: '请输入答案',
        icon: 'none'
      })
      return
    }

    const currentQ = this.data.currentQuestion
    const userAnswer = this.data.userAnswer.toLowerCase().trim()
    const correctAnswer = currentQ.romaji.toLowerCase().trim()
    
    // 检查答案是否正确（支持多种答案形式）
    let isCorrect = false
    if (userAnswer === correctAnswer) {
      isCorrect = true
    } else {
      // 处理特殊情况
      const alternativeAnswers = {
        'shi': ['si'],
        'chi': ['ti'],
        'tsu': ['tu'],
        'ji': ['zi', 'di'],
        'zu': ['du'],
        'fu': ['hu'],
        'sha': ['sya'],
        'shu': ['syu'],
        'sho': ['syo'],
        'cha': ['tya', 'cya'],
        'chu': ['tyu', 'cyu'],
        'cho': ['tyo', 'cyo'],
        'ja': ['zya', 'dya'],
        'ju': ['zyu', 'dyu'],
        'jo': ['zyo', 'dyo']
      }
      
      if (alternativeAnswers[correctAnswer]) {
        isCorrect = alternativeAnswers[correctAnswer].includes(userAnswer)
      }
    }

    // 记录答题结果
    const record = {
      char: currentQ.char,
      correctAnswer: correctAnswer,
      userAnswer: userAnswer,
      isCorrect: isCorrect
    }
    const records = [...this.data.answerRecords, record]
    
    this.setData({
      showResult: true,
      resultMessage: isCorrect ? '正确！' : '错误',
      correctAnswer: correctAnswer,
      answerRecords: records,
      correctCount: isCorrect ? this.data.correctCount + 1 : this.data.correctCount
    })

    // 1.5秒后自动进入下一题
    setTimeout(() => {
      if (this.data.currentIndex < this.data.questions.length - 1) {
        this.setData({
          currentIndex: this.data.currentIndex + 1
        })
        this.nextQuestion()
      } else {
        this.finishPractice()
      }
    }, 1500)
  },

  // 完成练习
  finishPractice() {
    const score = Math.round(this.data.correctCount / this.data.totalCount * 100)
    this.setData({
      isFinished: true,
      showResult: false,
      finalScore: score
    })
  },

  // 重新开始
  restart() {
    wx.navigateBack({
      delta: 1
    })
  },

  // 查看答题详情
  viewDetails() {
    let detailText = '答题详情：\n\n'
    this.data.answerRecords.forEach((record, index) => {
      const status = record.isCorrect ? '✓' : '✗'
      detailText += `${index + 1}. ${record.char} - 正确答案: ${record.correctAnswer}, 你的答案: ${record.userAnswer} ${status}\n`
    })
    
    wx.showModal({
      title: '答题详情',
      content: detailText,
      showCancel: false
    })
  }
})
