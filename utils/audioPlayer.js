// utils/audioPlayer.js
// 公共音频播放工具，供 chart 和 practice 页面共用

// 音频 URL 映射（根据 romaji 查找音频 URL）
const audioUrlMap = {
  'a': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/92b49f0d5c644f898db6cfae674334a3.wav',
  'i': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/57d74b57e4924f4daed682349b81e4b4.wav',
  'u': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9158859b525a4192aad65b02ca33efac.wav',
  'e': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/18f55b8f5d5e42f9bdbe6e692e740c0f.wav',
  'o': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f2c048b8d51448c5a52b9b8689eb96a5.wav',
  'ka': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7eb84731f3474c4d9803062b8fea719c.wav',
  'ki': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/0d94878118574ad2b1e3e1715df14892.wav',
  'ku': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/652f0066958b41bb962f41a7f2b291e5.wav',
  'ke': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5063b5caefa741e4a870989a1a6e0b4a.wav',
  'ko': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/28ef55c2f3a447b689eba61e60853cac.wav',
  'sa': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b2318f6c804345feaa9c041ce4ffc28a.wav',
  'shi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/46d32d040109476a8dfd844206bd4ef2.wav',
  'su': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1962fbc881e34477b4eb23d837bc3c59.wav',
  'se': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8b1152313f4342419d21b15aa9912270.wav',
  'so': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fa855b74d6354124b2bd50669acd3e88.wav',
  'ta': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4f173d4b86494eeba8ea005ee776953e.wav',
  'chi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1599b7a9802043eda9932df2d8c9baad.wav',
  'tsu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/09a5de39daf846258205c3ad9249f971.wav',
  'te': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/021f5c9517a1422a91d192e24411c3a4.wav',
  'to': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/90f9c97dafae4511bdab80bb9b7902d1.wav',
  'na': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/be8a9076387940eb93d6ead6e80163b6.wav',
  'ni': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/79b78a12c0884146938dc5b59ae1d8bb.wav',
  'nu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/47608ef016264806b74c913cc06e83af.wav',
  'ne': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/d0cee8a65d3948ee8afcfa0d6ed35540.wav',
  'no': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e849664396c54f759010f50318a0e98b.wav',
  'ha': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/82a052e11a2048509fdcbd7684935ced.wav',
  'hi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a9888ad4ad2e4fea81fbb31333a497d9.wav',
  'fu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4bbf4d2f71de490f99cdf9688d77e180.wav',
  'he': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/312e41863b964ddaaef5b1d361e47c2b.wav',
  'ho': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ee17f460948c4d6497776d84cf663b9b.wav',
  'ma': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9a182b2432b246fe8764e60e40e80b84.wav',
  'mi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1cc32eb7614644f7b280a19c30bc9a77.wav',
  'mu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/81dc3541509c43dd8641389c62aebd65.wav',
  'me': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4467c853acbd4aaf91229ccd694fa7ac.wav',
  'mo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f125ad6235aa4be1aaa3537c98e2efc5.wav',
  'ya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8d92ec48fef147a3a4f94dcd8dd54192.wav',
  'yu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/819e34adc3e24535bf05f3ecab34bc10.wav',
  'yo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/d3fac7bdb4a047fd9216e8b02e40727e.wav',
  'ra': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/0ec0187d39694c6080b827bdb3688d19.wav',
  'ri': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/009086a0fe45499ba6067ccc57ae9dd0.wav',
  'ru': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7e9244ef5d264759879e117a83c8b6d7.wav',
  're': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f76b9aec2f7f409f9cb522cfbec4cc37.wav',
  'ro': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/81b7e6d67e904409ad22475286fe7889.wav',
  'wa': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/381e451b8c4548e1a0eab1c0120e9865.wav',
  'wo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f2c048b8d51448c5a52b9b8689eb96a5.wav',
  'n': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b815b0a195e445c8b86e9cd1127ccb93.wav',
  'ga': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ec657929f7ef45b684d0b734351cb450.wav',
  'gi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5ef15faa70274c08812dc623b79b37a8.wav',
  'gu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ecf4587f99d74e1c9bdbb418dae0408f.wav',
  'ge': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/01cbe83421864915a49668c4951e0713.wav',
  'go': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/125c5d97c0a349fd87e2b22f4f00b6d4.wav',
  'za': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/399c63d5b5174507829cc3f228e78e1a.wav',
  'ji': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25103fb39690453e958903ca9f93cfdf.wav',
  'zu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ffefebe9ea984d3e99366520fb45243e.wav',
  'ze': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fbc7b81bb7ca4b3ca46c003c6afd96f0.wav',
  'zo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f098c7d7631648ac87f2bc7b4a6f3d7c.wav',
  'da': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/29442f26730e4bdbabe69f4d6b275af0.wav',
  'di': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f9e366fa54c54ea09c7c3037c94ca311.wav',
  'du': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7a9da168089c4f63b9979208e3f59b51.wav',
  'de': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/2e44683b734e485e9519188f51f36b3d.wav',
  'do': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9b780525a2914712978e584c264949d3.wav',
  'ba': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ac2ef73d73e746a685d133de79caf58d.wav',
  'bi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/159b3fa4520048eb88e27c0d102eb9e2.wav',
  'bu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f378a6efb48049b6a5896294e9f446f9.wav',
  'be': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/88e6ee02aaba4fe594d505281d8eb57d.wav',
  'bo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1b3ee615568847469e359bc680cd1ff3.wav',
  'pa': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f365c08a46734f31b65df6dfee3a41e5.wav',
  'pi': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e2d9bf2e0b5b46f4a08e37e3803df7cb.wav',
  'pu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/6f1e69185245428ebce4a818789354c8.wav',
  'pe': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a2ba6d152a8e4df284d8bdaf540102cb.wav',
  'po': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5247125f356d4cdbbe431085c37b8881.wav',
  'kya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/505d8b960cbc4f97be3f1544512641aa.wav',
  'kyu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/c46be4b9cd36429fb19661f8d54a598a.wav',
  'kyo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a557854e7f3f42ff93aa587a9d6fd671.wav',
  'sha': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/06879b132db04ee493b76df0bbb74fe9.wav',
  'shu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4bb6fa3ad9d540fda6c2e7f629fb3ea5.wav',
  'sho': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/da43f60c83e649e7b6f4eeec45ebee2f.wav',
  'cha': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9a90ad2bc0c4425a9f853de7640db985.wav',
  'chu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b80430f6354a434283b921fdac01cd74.wav',
  'cho': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/3f7dd08d85fb4b7f8190dc2f46f29f35.wav',
  'nya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/072eeb8ed1f44d44a3001a3f8c8b6e8e.wav',
  'nyu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/6cf915b0ae9643ae95e08ead4edfaa92.wav',
  'nyo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/acbf78f880964d5e8221dacf6136fbac.wav',
  'hya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/cc0a244d5fe44f08be3ca8b5e660142b.wav',
  'hyu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5907133cd78b4c93931bd77127e1ecc8.wav',
  'hyo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ac720a635ad84e11af37552b46f3bff5.wav',
  'mya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/741cf4a851244a6984e76109bb945cae.wav',
  'myu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/640866c24fe04a3db66937ae4bc49724.wav',
  'myo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5df8e5ac956143888204dfd8eeb923d4.wav',
  'rya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8c220199f65540a7bbb0ebd7d8dd417e.wav',
  'ryu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25ad35e30b45406982e17e4b1efa9a9b.wav',
  'ryo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/864873f0f7bb4b87aa8297962b5593ea.wav',
  'gya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/68e626d4ec1449e9b572004dd57008e9.wav',
  'gyu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/86f11d5c81ec49a58cf2c4259637d2b6.wav',
  'gyo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/27459d50fd1148709d48c5629cb274cb.wav',
  'ja': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/351c3ee0b8a34097aeff537a8e971b4e.wav',
  'ju': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b1e328afe44f4cd0a608ba854bed8787.wav',
  'jo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e95f36ed201545cc938928075577f2b9.wav',
  'bya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a868885c006247c3a8bba421c931a59e.wav',
  'byu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9e20f2779fca43dea82b18d959c9ad1a.wav',
  'byo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fcf2b68bcac743668fe8f60147d77fd6.wav',
  'pya': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/15f070a55a4d4633b565c710bd04eba7.wav',
  'pyu': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/da012ad0f9be48ef90e676acdf602770.wav',
  'pyo': 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f625b8b700534d409086b632d28bbedb.wav'
}

/**
 * 根据 romaji 获取音频 URL
 */
function getAudioUrl(romaji) {
  const normalizedRomaji = (romaji || '').toLowerCase().trim()
  return audioUrlMap[normalizedRomaji] || null
}

/**
 * 播放音频文件
 * @param {Object} pageInstance - 页面实例（this）
 * @param {String} audioPath - 音频文件路径
 * @param {String} romaji - 罗马音（用于日志）
 */
function playAudioFile(pageInstance, audioPath, romaji) {
  if (!audioPath) {
    console.error('音频路径为空', romaji)
    wx.showToast({
      title: '音频路径无效',
      icon: 'none'
    })
    return
  }

  // 如果之前有音频正在播放，先停止
  if (pageInstance.currentAudioContext) {
    try {
      pageInstance.currentAudioContext.stop()
      if (pageInstance.currentAudioContext.destroy) {
        pageInstance.currentAudioContext.destroy()
      }
    } catch (e) {
      console.warn('停止上一个音频失败', e)
    }
  }

  const audioContext = wx.createInnerAudioContext()
  pageInstance.currentAudioContext = audioContext
  
  audioContext.src = audioPath
  audioContext.autoplay = true
  audioContext.obeyMuteSwitch = false
  audioContext.volume = 1
  
  audioContext.onPlay(() => {
    console.log('开始播放语音:', romaji)
  })
  
  audioContext.onError((res) => {
    console.error('播放语音失败:', {
      romaji: romaji,
      audioPath: audioPath,
      errCode: res.errCode,
      errMsg: res.errMsg
    })
    
    audioContext.destroy()
    pageInstance.currentAudioContext = null
    
    let errorMsg = '播放失败，请重试'
    if (res.errCode === 10001) {
      errorMsg = '系统错误，请重启小程序'
    } else if (res.errCode === 10002) {
      errorMsg = '网络错误，请检查网络连接'
    } else if (res.errCode === 10003) {
      errorMsg = '文件错误，文件可能已损坏或不存在'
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
    if (pageInstance.currentAudioContext === audioContext) {
      pageInstance.currentAudioContext = null
    }
  })

  audioContext.onStop(() => {
    if (pageInstance.currentAudioContext === audioContext) {
      pageInstance.currentAudioContext = null
    }
  })
}

/**
 * 下载并播放音频
 * @param {Object} pageInstance - 页面实例（this）
 * @param {String} audioUrl - 音频 URL
 * @param {String} normalizedRomaji - 标准化的罗马音（小写，去空格）
 * @param {String} romaji - 原始罗马音（用于显示）
 * @param {Number} retryCount - 重试次数
 */
function downloadAndPlayAudio(pageInstance, audioUrl, normalizedRomaji, romaji, retryCount = 0) {
  const audioCache = pageInstance.data.audioCache || {}
  
  // 先检查缓存中是否已有本地文件（避免重复下载）
  const cachedPath = audioCache[normalizedRomaji]
  if (cachedPath && 
      !cachedPath.startsWith('http://tmp/') && 
      !cachedPath.startsWith('http://') && 
      !cachedPath.startsWith('https://')) {
    // 缓存中有有效的本地文件，直接播放
    playAudioFile(pageInstance, cachedPath, romaji)
    return
  }
  
  // 限制重试次数，避免死循环（最多重试2次）
  if (retryCount >= 2) {
    wx.hideLoading()
    wx.showToast({
      title: '音频加载失败，请稍后重试',
      icon: 'none',
      duration: 3000
    })
    console.error('音频下载重试次数过多，停止重试:', normalizedRomaji)
    return
  }
  
  // 显示加载提示
  wx.showLoading({
    title: '加载音频中...',
    mask: true
  })

  // 直接下载音频文件
  wx.downloadFile({
    url: audioUrl,
    success: (res) => {
      wx.hideLoading()
      if (res.statusCode === 200) {
        const tempFilePath = res.tempFilePath
        const fs = wx.getFileSystemManager()

        // 保存到本地永久存储（真机上必须保存才能播放）
        // 先尝试使用 saveFile（标准方法）
        fs.saveFile({
          filePath: tempFilePath,
          success: (saveRes) => {
            // 更新缓存
            const newAudioCache = { ...audioCache }
            const savedFilePath = saveRes.savedFilePath
            newAudioCache[normalizedRomaji] = savedFilePath
            pageInstance.setData({
              audioCache: newAudioCache
            })
            
            // 在真机上，需要延迟更长时间确保文件系统同步完成
            setTimeout(() => {
              playAudioFile(pageInstance, savedFilePath, romaji)
            }, 300)
          },
          fail: (saveErr) => {
            console.warn('saveFile 失败，尝试使用 readFile + writeFile 方式:', {
              romaji: normalizedRomaji,
              tempFilePath: tempFilePath,
              error: saveErr
            })
            
            // 如果 saveFile 失败（可能是 http://tmp/ 路径问题），尝试读取文件内容后写入
            fs.readFile({
              filePath: tempFilePath,
              success: (readRes) => {
                // 使用用户数据目录保存文件
                let savedFilePath
                try {
                  if (wx.env && wx.env.USER_DATA_PATH) {
                    savedFilePath = `${wx.env.USER_DATA_PATH}/${normalizedRomaji}_${Date.now()}.wav`
                  } else {
                    savedFilePath = `${normalizedRomaji}_${Date.now()}.wav`
                  }
                } catch (e) {
                  savedFilePath = `${normalizedRomaji}_${Date.now()}.wav`
                }
                
                // 写入文件
                fs.writeFile({
                  filePath: savedFilePath,
                  data: readRes.data,
                  success: () => {
                    // 更新缓存
                    const newAudioCache = { ...audioCache }
                    newAudioCache[normalizedRomaji] = savedFilePath
                    pageInstance.setData({
                      audioCache: newAudioCache
                    })
                    
                    setTimeout(() => {
                      playAudioFile(pageInstance, savedFilePath, romaji)
                    }, 300)
                  },
                  fail: (writeErr) => {
                    console.error('writeFile 也失败:', writeErr)
                    // 最后尝试：直接使用临时文件播放
                    setTimeout(() => {
                      playAudioFile(pageInstance, tempFilePath, romaji)
                    }, 200)
                    
                    // 如果重试次数未达到上限，尝试重新下载
                    if (retryCount < 1) {
                      setTimeout(() => {
                        downloadAndPlayAudio(pageInstance, audioUrl, normalizedRomaji, romaji, retryCount + 1)
                      }, 1000)
                    }
                  }
                })
              },
              fail: (readErr) => {
                console.error('readFile 失败:', readErr)
                // 如果读取也失败，尝试直接使用临时文件播放
                setTimeout(() => {
                  playAudioFile(pageInstance, tempFilePath, romaji)
                }, 200)
                
                // 如果重试次数未达到上限，尝试重新下载
                if (retryCount < 1) {
                  setTimeout(() => {
                    downloadAndPlayAudio(pageInstance, audioUrl, normalizedRomaji, romaji, retryCount + 1)
                  }, 1000)
                }
              }
            })
          }
        })
      } else {
        wx.hideLoading()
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
}

/**
 * 播放音频（根据 romaji 或 audioUrl）
 * @param {Object} pageInstance - 页面实例（this）
 * @param {String} romaji - 罗马音
 * @param {String} audioUrl - 音频 URL（可选，如果不提供则根据 romaji 查找）
 */
function playAudio(pageInstance, romaji, audioUrl = null) {
  if (!romaji) {
    wx.showToast({
      title: '无法获取发音',
      icon: 'none'
    })
    return
  }

  const normalizedRomaji = romaji.toLowerCase().trim()
  const audioCache = pageInstance.data.audioCache || {}

  // 先检查缓存中是否已有本地文件（排除临时路径和网络URL）
  const cachedPath = audioCache[normalizedRomaji]
  if (cachedPath && 
      !cachedPath.startsWith('http://tmp/') && 
      !cachedPath.startsWith('http://') && 
      !cachedPath.startsWith('https://')) {
    // 缓存中有有效的本地文件，直接播放
    playAudioFile(pageInstance, cachedPath, romaji)
    return
  }
  
  // 如果缓存中是临时路径，清除缓存并重新下载
  if (cachedPath && cachedPath.startsWith('http://tmp/')) {
    console.warn('缓存中的临时路径无效，清除并重新下载:', normalizedRomaji)
    const newAudioCache = { ...audioCache }
    delete newAudioCache[normalizedRomaji]
    pageInstance.setData({
      audioCache: newAudioCache
    })
  }

  // 获取音频 URL
  let finalAudioUrl = audioUrl
  if (!finalAudioUrl) {
    finalAudioUrl = getAudioUrl(romaji)
  }

  if (!finalAudioUrl) {
    wx.showToast({
      title: '暂无音频',
      icon: 'none',
      duration: 1500
    })
    console.warn('音频未配置:', romaji)
    return
  }

  // 如果是网络URL，下载到缓存并播放
  if (finalAudioUrl.startsWith('http://') || finalAudioUrl.startsWith('https://')) {
    downloadAndPlayAudio(pageInstance, finalAudioUrl, normalizedRomaji, romaji)
  } else {
    // 如果是本地文件路径，直接播放
    playAudioFile(pageInstance, finalAudioUrl, romaji)
  }
}

module.exports = {
  getAudioUrl,
  playAudioFile,
  downloadAndPlayAudio,
  playAudio
}


