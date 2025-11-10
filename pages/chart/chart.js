// pages/chart/chart.js
const audioPlayer = require('../../utils/audioPlayer.js')

Page({
  data: {
    script: 'hiragana', // 'hiragana', 'katakana', 'both'
    currentTab: 'basic', // 'basic', 'dakuten', 'youon'
    // 音频缓存（key: romaji, value: 本地文件路径）
    audioCache: {},
    // 当前音频上下文
    currentAudioContext: null,
    
    // 平假名-清音
    hiraganaBasic: [
      [
        { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' }, { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' }
      ],
      [
        { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' }, { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' }
      ],
      [
        { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' }, { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' }
      ],
      [
        { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' }, { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' }
      ],
      [
        { char: 'な', romaji: 'na' }, { char: 'に', romaji: 'ni' }, { char: 'ぬ', romaji: 'nu' }, { char: 'ね', romaji: 'ne' }, { char: 'の', romaji: 'no' }
      ],
      [
        { char: 'は', romaji: 'ha' }, { char: 'ひ', romaji: 'hi' }, { char: 'ふ', romaji: 'fu' }, { char: 'へ', romaji: 'he' }, { char: 'ほ', romaji: 'ho' }
      ],
      [
        { char: 'ま', romaji: 'ma' }, { char: 'み', romaji: 'mi' }, { char: 'む', romaji: 'mu' }, { char: 'め', romaji: 'me' }, { char: 'も', romaji: 'mo' }
      ],
      [
        { char: 'や', romaji: 'ya' }, { char: '', romaji: '' }, { char: 'ゆ', romaji: 'yu' }, { char: '', romaji: '' }, { char: 'よ', romaji: 'yo' }
      ],
      [
        { char: 'ら', romaji: 'ra' }, { char: 'り', romaji: 'ri' }, { char: 'る', romaji: 'ru' }, { char: 'れ', romaji: 're' }, { char: 'ろ', romaji: 'ro' }
      ],
      [
        { char: 'わ', romaji: 'wa' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: 'を', romaji: 'wo' }
      ],
      [
        { char: 'ん', romaji: 'n' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ]
    ],
    
    // 平假名-浊音
    hiraganaDakuten: [
      [
        { char: 'が', romaji: 'ga' }, { char: 'ぎ', romaji: 'gi' }, { char: 'ぐ', romaji: 'gu' }, { char: 'げ', romaji: 'ge' }, { char: 'ご', romaji: 'go' }
      ],
      [
        { char: 'ざ', romaji: 'za' }, { char: 'じ', romaji: 'ji' }, { char: 'ず', romaji: 'zu' }, { char: 'ぜ', romaji: 'ze' }, { char: 'ぞ', romaji: 'zo' }
      ],
      [
        { char: 'だ', romaji: 'da' }, { char: 'ぢ', romaji: 'ji' }, { char: 'づ', romaji: 'zu' }, { char: 'で', romaji: 'de' }, { char: 'ど', romaji: 'do' }
      ],
      [
        { char: 'ば', romaji: 'ba' }, { char: 'び', romaji: 'bi' }, { char: 'ぶ', romaji: 'bu' }, { char: 'べ', romaji: 'be' }, { char: 'ぼ', romaji: 'bo' }
      ],
      [
        { char: 'ぱ', romaji: 'pa' }, { char: 'ぴ', romaji: 'pi' }, { char: 'ぷ', romaji: 'pu' }, { char: 'ぺ', romaji: 'pe' }, { char: 'ぽ', romaji: 'po' }
      ]
    ],
    
    // 平假名-拗音
    hiraganaYouon: [
      [
        { char: 'きゃ', romaji: 'kya' }, { char: 'きゅ', romaji: 'kyu' }, { char: 'きょ', romaji: 'kyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'しゃ', romaji: 'sha' }, { char: 'しゅ', romaji: 'shu' }, { char: 'しょ', romaji: 'sho' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ちゃ', romaji: 'cha' }, { char: 'ちゅ', romaji: 'chu' }, { char: 'ちょ', romaji: 'cho' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'にゃ', romaji: 'nya' }, { char: 'にゅ', romaji: 'nyu' }, { char: 'にょ', romaji: 'nyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ひゃ', romaji: 'hya' }, { char: 'ひゅ', romaji: 'hyu' }, { char: 'ひょ', romaji: 'hyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'みゃ', romaji: 'mya' }, { char: 'みゅ', romaji: 'myu' }, { char: 'みょ', romaji: 'myo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'りゃ', romaji: 'rya' }, { char: 'りゅ', romaji: 'ryu' }, { char: 'りょ', romaji: 'ryo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ぎゃ', romaji: 'gya' }, { char: 'ぎゅ', romaji: 'gyu' }, { char: 'ぎょ', romaji: 'gyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'じゃ', romaji: 'ja' }, { char: 'じゅ', romaji: 'ju' }, { char: 'じょ', romaji: 'jo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'びゃ', romaji: 'bya' }, { char: 'びゅ', romaji: 'byu' }, { char: 'びょ', romaji: 'byo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ぴゃ', romaji: 'pya' }, { char: 'ぴゅ', romaji: 'pyu' }, { char: 'ぴょ', romaji: 'pyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ]
    ],
    
    // 片假名-清音
    katakanaBasic: [
      [
        { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' }, { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' }
      ],
      [
        { char: 'カ', romaji: 'ka' }, { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' }, { char: 'ケ', romaji: 'ke' }, { char: 'コ', romaji: 'ko' }
      ],
      [
        { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' }, { char: 'ス', romaji: 'su' }, { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' }
      ],
      [
        { char: 'タ', romaji: 'ta' }, { char: 'チ', romaji: 'chi' }, { char: 'ツ', romaji: 'tsu' }, { char: 'テ', romaji: 'te' }, { char: 'ト', romaji: 'to' }
      ],
      [
        { char: 'ナ', romaji: 'na' }, { char: 'ニ', romaji: 'ni' }, { char: 'ヌ', romaji: 'nu' }, { char: 'ネ', romaji: 'ne' }, { char: 'ノ', romaji: 'no' }
      ],
      [
        { char: 'ハ', romaji: 'ha' }, { char: 'ヒ', romaji: 'hi' }, { char: 'フ', romaji: 'fu' }, { char: 'ヘ', romaji: 'he' }, { char: 'ホ', romaji: 'ho' }
      ],
      [
        { char: 'マ', romaji: 'ma' }, { char: 'ミ', romaji: 'mi' }, { char: 'ム', romaji: 'mu' }, { char: 'メ', romaji: 'me' }, { char: 'モ', romaji: 'mo' }
      ],
      [
        { char: 'ヤ', romaji: 'ya' }, { char: '', romaji: '' }, { char: 'ユ', romaji: 'yu' }, { char: '', romaji: '' }, { char: 'ヨ', romaji: 'yo' }
      ],
      [
        { char: 'ラ', romaji: 'ra' }, { char: 'リ', romaji: 'ri' }, { char: 'ル', romaji: 'ru' }, { char: 'レ', romaji: 're' }, { char: 'ロ', romaji: 'ro' }
      ],
      [
        { char: 'ワ', romaji: 'wa' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: 'ヲ', romaji: 'wo' }
      ],
      [
        { char: 'ン', romaji: 'n' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ]
    ],
    
    // 片假名-浊音
    katakanaDakuten: [
      [
        { char: 'ガ', romaji: 'ga' }, { char: 'ギ', romaji: 'gi' }, { char: 'グ', romaji: 'gu' }, { char: 'ゲ', romaji: 'ge' }, { char: 'ゴ', romaji: 'go' }
      ],
      [
        { char: 'ザ', romaji: 'za' }, { char: 'ジ', romaji: 'ji' }, { char: 'ズ', romaji: 'zu' }, { char: 'ゼ', romaji: 'ze' }, { char: 'ゾ', romaji: 'zo' }
      ],
      [
        { char: 'ダ', romaji: 'da' }, { char: 'ヂ', romaji: 'ji' }, { char: 'ヅ', romaji: 'zu' }, { char: 'デ', romaji: 'de' }, { char: 'ド', romaji: 'do' }
      ],
      [
        { char: 'バ', romaji: 'ba' }, { char: 'ビ', romaji: 'bi' }, { char: 'ブ', romaji: 'bu' }, { char: 'ベ', romaji: 'be' }, { char: 'ボ', romaji: 'bo' }
      ],
      [
        { char: 'パ', romaji: 'pa' }, { char: 'ピ', romaji: 'pi' }, { char: 'プ', romaji: 'pu' }, { char: 'ペ', romaji: 'pe' }, { char: 'ポ', romaji: 'po' }
      ]
    ],
    
    // 片假名-拗音
    katakanaYouon: [
      [
        { char: 'キャ', romaji: 'kya' }, { char: 'キュ', romaji: 'kyu' }, { char: 'キョ', romaji: 'kyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'シャ', romaji: 'sha' }, { char: 'シュ', romaji: 'shu' }, { char: 'ショ', romaji: 'sho' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'チャ', romaji: 'cha' }, { char: 'チュ', romaji: 'chu' }, { char: 'チョ', romaji: 'cho' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ニャ', romaji: 'nya' }, { char: 'ニュ', romaji: 'nyu' }, { char: 'ニョ', romaji: 'nyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ヒャ', romaji: 'hya' }, { char: 'ヒュ', romaji: 'hyu' }, { char: 'ヒョ', romaji: 'hyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ミャ', romaji: 'mya' }, { char: 'ミュ', romaji: 'myu' }, { char: 'ミョ', romaji: 'myo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'リャ', romaji: 'rya' }, { char: 'リュ', romaji: 'ryu' }, { char: 'リョ', romaji: 'ryo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ギャ', romaji: 'gya' }, { char: 'ギュ', romaji: 'gyu' }, { char: 'ギョ', romaji: 'gyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ジャ', romaji: 'ja' }, { char: 'ジュ', romaji: 'ju' }, { char: 'ジョ', romaji: 'jo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ビャ', romaji: 'bya' }, { char: 'ビュ', romaji: 'byu' }, { char: 'ビョ', romaji: 'byo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ],
      [
        { char: 'ピャ', romaji: 'pya' }, { char: 'ピュ', romaji: 'pyu' }, { char: 'ピョ', romaji: 'pyo' }, { char: '', romaji: '' }, { char: '', romaji: '' }
      ]
    ]
  },

  onLoad(options) {
    const script = options.script || 'hiragana'
    this.setData({
      script: script
    })
  },

  // 返回首页
  goHome() {
    wx.navigateBack({
      delta: 1
    })
  },

  // 切换标签
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      currentTab: tab
    })
  },

  // 获取当前显示的数据
  getCurrentData() {
    const { script, currentTab } = this.data
    if (script === 'both') {
      // 平片对比模式
      const hiraganaData = this.data[`hiragana${currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}`]
      const katakanaData = this.data[`katakana${currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}`]
      return hiraganaData.map((row, index) => {
        return row.map((cell, cellIndex) => {
          const katakanaCell = katakanaData[index] ? katakanaData[index][cellIndex] : null
          return {
            hiragana: cell.char,
            katakana: katakanaCell ? katakanaCell.char : '',
            romaji: cell.romaji
          }
        })
      })
    } else {
      return this.data[`${script}${currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}`]
    }
  },

  // 播放音频（点击音标时调用）
  playAudio(e) {
    const romaji = e.currentTarget.dataset.romaji
    
    if (!romaji) {
      return
    }

    // 使用公共音频播放工具
    audioPlayer.playAudio(this, romaji)
  }
})

