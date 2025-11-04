// pages/index/index.js
Page({
  data: {
    // 清音（あ行到わ行）
    hiraganaBasic: [
      { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' }, { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' },
      { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' }, { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' },
      { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' }, { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' },
      { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' }, { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' },
      { char: 'な', romaji: 'na' }, { char: 'に', romaji: 'ni' }, { char: 'ぬ', romaji: 'nu' }, { char: 'ね', romaji: 'ne' }, { char: 'の', romaji: 'no' },
      { char: 'は', romaji: 'ha' }, { char: 'ひ', romaji: 'hi' }, { char: 'ふ', romaji: 'fu' }, { char: 'へ', romaji: 'he' }, { char: 'ほ', romaji: 'ho' },
      { char: 'ま', romaji: 'ma' }, { char: 'み', romaji: 'mi' }, { char: 'む', romaji: 'mu' }, { char: 'め', romaji: 'me' }, { char: 'も', romaji: 'mo' },
      { char: 'や', romaji: 'ya' }, { char: 'ゆ', romaji: 'yu' }, { char: 'よ', romaji: 'yo' },
      { char: 'ら', romaji: 'ra' }, { char: 'り', romaji: 'ri' }, { char: 'る', romaji: 'ru' }, { char: 'れ', romaji: 're' }, { char: 'ろ', romaji: 'ro' },
      { char: 'わ', romaji: 'wa' }, { char: 'を', romaji: 'wo' }, { char: 'ん', romaji: 'n' }
    ],
    // 浊音
    hiraganaDakuten: [
      { char: 'が', romaji: 'ga' }, { char: 'ぎ', romaji: 'gi' }, { char: 'ぐ', romaji: 'gu' }, { char: 'げ', romaji: 'ge' }, { char: 'ご', romaji: 'go' },
      { char: 'ざ', romaji: 'za' }, { char: 'じ', romaji: 'ji' }, { char: 'ず', romaji: 'zu' }, { char: 'ぜ', romaji: 'ze' }, { char: 'ぞ', romaji: 'zo' },
      { char: 'だ', romaji: 'da' }, { char: 'ぢ', romaji: 'ji' }, { char: 'づ', romaji: 'zu' }, { char: 'で', romaji: 'de' }, { char: 'ど', romaji: 'do' },
      { char: 'ば', romaji: 'ba' }, { char: 'び', romaji: 'bi' }, { char: 'ぶ', romaji: 'bu' }, { char: 'べ', romaji: 'be' }, { char: 'ぼ', romaji: 'bo' },
      { char: 'ぱ', romaji: 'pa' }, { char: 'ぴ', romaji: 'pi' }, { char: 'ぷ', romaji: 'pu' }, { char: 'ぺ', romaji: 'pe' }, { char: 'ぽ', romaji: 'po' }
    ],
    // 拗音
    hiraganaYouon: [
      { char: 'きゃ', romaji: 'kya' }, { char: 'きゅ', romaji: 'kyu' }, { char: 'きょ', romaji: 'kyo' },
      { char: 'しゃ', romaji: 'sha' }, { char: 'しゅ', romaji: 'shu' }, { char: 'しょ', romaji: 'sho' },
      { char: 'ちゃ', romaji: 'cha' }, { char: 'ちゅ', romaji: 'chu' }, { char: 'ちょ', romaji: 'cho' },
      { char: 'にゃ', romaji: 'nya' }, { char: 'にゅ', romaji: 'nyu' }, { char: 'にょ', romaji: 'nyo' },
      { char: 'ひゃ', romaji: 'hya' }, { char: 'ひゅ', romaji: 'hyu' }, { char: 'ひょ', romaji: 'hyo' },
      { char: 'みゃ', romaji: 'mya' }, { char: 'みゅ', romaji: 'myu' }, { char: 'みょ', romaji: 'myo' },
      { char: 'りゃ', romaji: 'rya' }, { char: 'りゅ', romaji: 'ryu' }, { char: 'りょ', romaji: 'ryo' },
      { char: 'ぎゃ', romaji: 'gya' }, { char: 'ぎゅ', romaji: 'gyu' }, { char: 'ぎょ', romaji: 'gyo' },
      { char: 'じゃ', romaji: 'ja' }, { char: 'じゅ', romaji: 'ju' }, { char: 'じょ', romaji: 'jo' },
      { char: 'びゃ', romaji: 'bya' }, { char: 'びゅ', romaji: 'byu' }, { char: 'びょ', romaji: 'byo' },
      { char: 'ぴゃ', romaji: 'pya' }, { char: 'ぴゅ', romaji: 'pyu' }, { char: 'ぴょ', romaji: 'pyo' }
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
    finalScore: 0
  },

  onLoad() {
    this.showTypeSelector()
  },

  // 显示练习类型选择器
  showTypeSelector() {
    wx.showActionSheet({
      itemList: ['基本五十音', '浊音', '拗音', '全部混合'],
      success: (res) => {
        const types = ['basic', 'dakuten', 'youon', 'all']
        this.setData({
          practiceType: types[res.tapIndex]
        })
        this.startPractice()
      }
    })
  },

  // 开始练习
  startPractice() {
    let allQuestions = []
    
    if (this.data.practiceType === 'basic') {
      allQuestions = this.data.hiraganaBasic
    } else if (this.data.practiceType === 'dakuten') {
      allQuestions = this.data.hiraganaDakuten
    } else if (this.data.practiceType === 'youon') {
      allQuestions = this.data.hiraganaYouon
    } else {
      // 全部混合
      allQuestions = [
        ...this.data.hiraganaBasic,
        ...this.data.hiraganaDakuten,
        ...this.data.hiraganaYouon
      ]
    }

    // 随机打乱题目顺序
    allQuestions = this.shuffleArray([...allQuestions])
    
    // 根据设定的题目数量选择题目
    const questionCount = Math.min(this.data.questionCount, allQuestions.length)
    const selectedQuestions = allQuestions.slice(0, questionCount)

    this.setData({
      questions: selectedQuestions,
      currentIndex: 0,
      correctCount: 0,
      totalCount: selectedQuestions.length,
      isFinished: false,
      answerRecords: [],
      userAnswer: '',
      showResult: false
    })

    this.nextQuestion()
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
      correctAnswer: ''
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
      // 处理特殊情况：し/じ可以用shi/ji，ち可以用chi，つ可以用tsu等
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
    this.showTypeSelector()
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
