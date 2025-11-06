// pages/practice/practice.js
// 注意：使用音频API需要在小程序后台配置合法域名
// 1. 登录微信公众平台 -> 开发 -> 开发管理 -> 开发设置
// 2. 在"服务器域名"中配置 request合法域名：https://qtoyservice.xdf.cn
// 3. 在"服务器域名"中配置 downloadFile合法域名：https://qtoyservice.xdf.cn（如果音频文件在其他域名）
Page({
  data: {
    // 平假名-清音（あ行到わ行）
    hiraganaBasic: [
      { char: 'あ', romaji: 'a', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/92b49f0d5c644f898db6cfae674334a3.wav' }, { char: 'い', romaji: 'i', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/57d74b57e4924f4daed682349b81e4b4.wav' }, { char: 'う', romaji: 'u', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9158859b525a4192aad65b02ca33efac.wav' }, { char: 'え', romaji: 'e', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/18f55b8f5d5e42f9bdbe6e692e740c0f.wav' }, { char: 'お', romaji: 'o', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f2c048b8d51448c5a52b9b8689eb96a5.wav' },
      { char: 'か', romaji: 'ka', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7eb84731f3474c4d9803062b8fea719c.wav' }, { char: 'き', romaji: 'ki', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/0d94878118574ad2b1e3e1715df14892.wav' }, { char: 'く', romaji: 'ku', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/652f0066958b41bb962f41a7f2b291e5.wav' }, { char: 'け', romaji: 'ke', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5063b5caefa741e4a870989a1a6e0b4a.wav' }, { char: 'こ', romaji: 'ko', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/28ef55c2f3a447b689eba61e60853cac.wav' },
      { char: 'さ', romaji: 'sa', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b2318f6c804345feaa9c041ce4ffc28a.wav' }, { char: 'し', romaji: 'shi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/46d32d040109476a8dfd844206bd4ef2.wav' }, { char: 'す', romaji: 'su', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1962fbc881e34477b4eb23d837bc3c59.wav' }, { char: 'せ', romaji: 'se', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8b1152313f4342419d21b15aa9912270.wav' }, { char: 'そ', romaji: 'so', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fa855b74d6354124b2bd50669acd3e88.wav' },
      { char: 'た', romaji: 'ta', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4f173d4b86494eeba8ea005ee776953e.wav' }, { char: 'ち', romaji: 'chi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1599b7a9802043eda9932df2d8c9baad.wav' }, { char: 'つ', romaji: 'tsu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/09a5de39daf846258205c3ad9249f971.wav' }, { char: 'て', romaji: 'te', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/021f5c9517a1422a91d192e24411c3a4.wav' }, { char: 'と', romaji: 'to', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/90f9c97dafae4511bdab80bb9b7902d1.wav' },
      { char: 'な', romaji: 'na', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/be8a9076387940eb93d6ead6e80163b6.wav' }, { char: 'に', romaji: 'ni', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/79b78a12c0884146938dc5b59ae1d8bb.wav' }, { char: 'ぬ', romaji: 'nu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/47608ef016264806b74c913cc06e83af.wav' }, { char: 'ね', romaji: 'ne', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/d0cee8a65d3948ee8afcfa0d6ed35540.wav' }, { char: 'の', romaji: 'no', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e849664396c54f759010f50318a0e98b.wav' },
      { char: 'は', romaji: 'ha', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/82a052e11a2048509fdcbd7684935ced.wav' }, { char: 'ひ', romaji: 'hi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a9888ad4ad2e4fea81fbb31333a497d9.wav' }, { char: 'ふ', romaji: 'fu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4bbf4d2f71de490f99cdf9688d77e180.wav' }, { char: 'へ', romaji: 'he', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/312e41863b964ddaaef5b1d361e47c2b.wav' }, { char: 'ほ', romaji: 'ho', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ee17f460948c4d6497776d84cf663b9b.wav' },
      { char: 'ま', romaji: 'ma', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9a182b2432b246fe8764e60e40e80b84.wav' }, { char: 'み', romaji: 'mi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1cc32eb7614644f7b280a19c30bc9a77.wav' }, { char: 'む', romaji: 'mu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/81dc3541509c43dd8641389c62aebd65.wav' }, { char: 'め', romaji: 'me', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4467c853acbd4aaf91229ccd694fa7ac.wav' }, { char: 'も', romaji: 'mo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f125ad6235aa4be1aaa3537c98e2efc5.wav' },
      { char: 'や', romaji: 'ya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8d92ec48fef147a3a4f94dcd8dd54192.wav' }, { char: 'ゆ', romaji: 'yu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/819e34adc3e24535bf05f3ecab34bc10.wav' }, { char: 'よ', romaji: 'yo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/d3fac7bdb4a047fd9216e8b02e40727e.wav' },
      { char: 'ら', romaji: 'ra', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/0ec0187d39694c6080b827bdb3688d19.wav' }, { char: 'り', romaji: 'ri', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/009086a0fe45499ba6067ccc57ae9dd0.wav' }, { char: 'る', romaji: 'ru', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7e9244ef5d264759879e117a83c8b6d7.wav' }, { char: 'れ', romaji: 're', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f76b9aec2f7f409f9cb522cfbec4cc37.wav' }, { char: 'ろ', romaji: 'ro', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/81b7e6d67e904409ad22475286fe7889.wav' },
      { char: 'わ', romaji: 'wa', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/381e451b8c4548e1a0eab1c0120e9865.wav' }, { char: 'を', romaji: 'wo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f2c048b8d51448c5a52b9b8689eb96a5.wav' }, { char: 'ん', romaji: 'n', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b815b0a195e445c8b86e9cd1127ccb93.wav' }
    ],
    // 平假名-浊音
    hiraganaDakuten: [
      { char: 'が', romaji: 'ga', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ec657929f7ef45b684d0b734351cb450.wav' }, { char: 'ぎ', romaji: 'gi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5ef15faa70274c08812dc623b79b37a8.wav' }, { char: 'ぐ', romaji: 'gu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ecf4587f99d74e1c9bdbb418dae0408f.wav' }, { char: 'げ', romaji: 'ge', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/01cbe83421864915a49668c4951e0713.wav' }, { char: 'ご', romaji: 'go', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/125c5d97c0a349fd87e2b22f4f00b6d4.wav' },
      { char: 'ざ', romaji: 'za', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/399c63d5b5174507829cc3f228e78e1a.wav' }, { char: 'じ', romaji: 'ji', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25103fb39690453e958903ca9f93cfdf.wav' }, { char: 'ず', romaji: 'zu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ffefebe9ea984d3e99366520fb45243e.wav' }, { char: 'ぜ', romaji: 'ze', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fbc7b81bb7ca4b3ca46c003c6afd96f0.wav' }, { char: 'ぞ', romaji: 'zo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f098c7d7631648ac87f2bc7b4a6f3d7c.wav' },
      { char: 'だ', romaji: 'da', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/29442f26730e4bdbabe69f4d6b275af0.wav' }, { char: 'ぢ', romaji: 'ji', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25103fb39690453e958903ca9f93cfdf.wav' }, { char: 'づ', romaji: 'zu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ffefebe9ea984d3e99366520fb45243e.wav' }, { char: 'で', romaji: 'de', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/2e44683b734e485e9519188f51f36b3d.wav' }, { char: 'ど', romaji: 'do', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9b780525a2914712978e584c264949d3.wav' },
      { char: 'ば', romaji: 'ba', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ac2ef73d73e746a685d133de79caf58d.wav' }, { char: 'び', romaji: 'bi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/159b3fa4520048eb88e27c0d102eb9e2.wav' }, { char: 'ぶ', romaji: 'bu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f378a6efb48049b6a5896294e9f446f9.wav' }, { char: 'べ', romaji: 'be', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/88e6ee02aaba4fe594d505281d8eb57d.wav' }, { char: 'ぼ', romaji: 'bo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1b3ee615568847469e359bc680cd1ff3.wav' },
      { char: 'ぱ', romaji: 'pa', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f365c08a46734f31b65df6dfee3a41e5.wav' }, { char: 'ぴ', romaji: 'pi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e2d9bf2e0b5b46f4a08e37e3803df7cb.wav' }, { char: 'ぷ', romaji: 'pu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/6f1e69185245428ebce4a818789354c8.wav' }, { char: 'ぺ', romaji: 'pe', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a2ba6d152a8e4df284d8bdaf540102cb.wav' }, { char: 'ぽ', romaji: 'po', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5247125f356d4cdbbe431085c37b8881.wav' }
    ],
    // 平假名-拗音
    hiraganaYouon: [
      { char: 'きゃ', romaji: 'kya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/505d8b960cbc4f97be3f1544512641aa.wav' }, { char: 'きゅ', romaji: 'kyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/c46be4b9cd36429fb19661f8d54a598a.wav' }, { char: 'きょ', romaji: 'kyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a557854e7f3f42ff93aa587a9d6fd671.wav' },
      { char: 'しゃ', romaji: 'sha', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/06879b132db04ee493b76df0bbb74fe9.wav' }, { char: 'しゅ', romaji: 'shu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4bb6fa3ad9d540fda6c2e7f629fb3ea5.wav' }, { char: 'しょ', romaji: 'sho', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/da43f60c83e649e7b6f4eeec45ebee2f.wav' },
      { char: 'ちゃ', romaji: 'cha', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9a90ad2bc0c4425a9f853de7640db985.wav' }, { char: 'ちゅ', romaji: 'chu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b80430f6354a434283b921fdac01cd74.wav' }, { char: 'ちょ', romaji: 'cho', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/3f7dd08d85fb4b7f8190dc2f46f29f35.wav' },
      { char: 'にゃ', romaji: 'nya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/072eeb8ed1f44d44a3001a3f8c8b6e8e.wav' }, { char: 'にゅ', romaji: 'nyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/6cf915b0ae9643ae95e08ead4edfaa92.wav' }, { char: 'にょ', romaji: 'nyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/acbf78f880964d5e8221dacf6136fbac.wav' },
      { char: 'ひゃ', romaji: 'hya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/cc0a244d5fe44f08be3ca8b5e660142b.wav' }, { char: 'ひゅ', romaji: 'hyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5907133cd78b4c93931bd77127e1ecc8.wav' }, { char: 'ひょ', romaji: 'hyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ac720a635ad84e11af37552b46f3bff5.wav' },
      { char: 'みゃ', romaji: 'mya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/741cf4a851244a6984e76109bb945cae.wav' }, { char: 'みゅ', romaji: 'myu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/640866c24fe04a3db66937ae4bc49724.wav' }, { char: 'みょ', romaji: 'myo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5df8e5ac956143888204dfd8eeb923d4.wav' },
      { char: 'りゃ', romaji: 'rya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8c220199f65540a7bbb0ebd7d8dd417e.wav' }, { char: 'りゅ', romaji: 'ryu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25ad35e30b45406982e17e4b1efa9a9b.wav' }, { char: 'りょ', romaji: 'ryo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/864873f0f7bb4b87aa8297962b5593ea.wav' },
      { char: 'ぎゃ', romaji: 'gya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/68e626d4ec1449e9b572004dd57008e9.wav' }, { char: 'ぎゅ', romaji: 'gyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/86f11d5c81ec49a58cf2c4259637d2b6.wav' }, { char: 'ぎょ', romaji: 'gyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/27459d50fd1148709d48c5629cb274cb.wav' },
      { char: 'じゃ', romaji: 'ja', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/351c3ee0b8a34097aeff537a8e971b4e.wav' }, { char: 'じゅ', romaji: 'ju', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b1e328afe44f4cd0a608ba854bed8787.wav' }, { char: 'じょ', romaji: 'jo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e95f36ed201545cc938928075577f2b9.wav' },
      { char: 'びゃ', romaji: 'bya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a868885c006247c3a8bba421c931a59e.wav' }, { char: 'びゅ', romaji: 'byu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9e20f2779fca43dea82b18d959c9ad1a.wav' }, { char: 'びょ', romaji: 'byo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fcf2b68bcac743668fe8f60147d77fd6.wav' },
      { char: 'ぴゃ', romaji: 'pya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/15f070a55a4d4633b565c710bd04eba7.wav' }, { char: 'ぴゅ', romaji: 'pyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/da012ad0f9be48ef90e676acdf602770.wav' }, { char: 'ぴょ', romaji: 'pyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f625b8b700534d409086b632d28bbedb.wav' }
    ],
    // 片假名-清音
    katakanaBasic: [
      { char: 'ア', romaji: 'a', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/92b49f0d5c644f898db6cfae674334a3.wav' }, { char: 'イ', romaji: 'i', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/57d74b57e4924f4daed682349b81e4b4.wav' }, { char: 'ウ', romaji: 'u', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9158859b525a4192aad65b02ca33efac.wav' }, { char: 'エ', romaji: 'e', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/18f55b8f5d5e42f9bdbe6e692e740c0f.wav' }, { char: 'オ', romaji: 'o', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f2c048b8d51448c5a52b9b8689eb96a5.wav' },
      { char: 'カ', romaji: 'ka', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7eb84731f3474c4d9803062b8fea719c.wav' }, { char: 'キ', romaji: 'ki', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/0d94878118574ad2b1e3e1715df14892.wav' }, { char: 'ク', romaji: 'ku', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/652f0066958b41bb962f41a7f2b291e5.wav' }, { char: 'ケ', romaji: 'ke', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5063b5caefa741e4a870989a1a6e0b4a.wav' }, { char: 'コ', romaji: 'ko', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/28ef55c2f3a447b689eba61e60853cac.wav' },
      { char: 'サ', romaji: 'sa', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b2318f6c804345feaa9c041ce4ffc28a.wav' }, { char: 'シ', romaji: 'shi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/46d32d040109476a8dfd844206bd4ef2.wav' }, { char: 'ス', romaji: 'su', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1962fbc881e34477b4eb23d837bc3c59.wav' }, { char: 'セ', romaji: 'se', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8b1152313f4342419d21b15aa9912270.wav' }, { char: 'ソ', romaji: 'so', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fa855b74d6354124b2bd50669acd3e88.wav' },
      { char: 'タ', romaji: 'ta', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4f173d4b86494eeba8ea005ee776953e.wav' }, { char: 'チ', romaji: 'chi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1599b7a9802043eda9932df2d8c9baad.wav' }, { char: 'ツ', romaji: 'tsu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/09a5de39daf846258205c3ad9249f971.wav' }, { char: 'テ', romaji: 'te', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/021f5c9517a1422a91d192e24411c3a4.wav' }, { char: 'ト', romaji: 'to', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/90f9c97dafae4511bdab80bb9b7902d1.wav' },
      { char: 'ナ', romaji: 'na', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/be8a9076387940eb93d6ead6e80163b6.wav' }, { char: 'ニ', romaji: 'ni', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/79b78a12c0884146938dc5b59ae1d8bb.wav' }, { char: 'ヌ', romaji: 'nu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/47608ef016264806b74c913cc06e83af.wav' }, { char: 'ネ', romaji: 'ne', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/d0cee8a65d3948ee8afcfa0d6ed35540.wav' }, { char: 'ノ', romaji: 'no', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e849664396c54f759010f50318a0e98b.wav' },
      { char: 'ハ', romaji: 'ha', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/82a052e11a2048509fdcbd7684935ced.wav' }, { char: 'ヒ', romaji: 'hi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a9888ad4ad2e4fea81fbb31333a497d9.wav' }, { char: 'フ', romaji: 'fu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4bbf4d2f71de490f99cdf9688d77e180.wav' }, { char: 'ヘ', romaji: 'he', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/312e41863b964ddaaef5b1d361e47c2b.wav' }, { char: 'ホ', romaji: 'ho', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ee17f460948c4d6497776d84cf663b9b.wav' },
      { char: 'マ', romaji: 'ma', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9a182b2432b246fe8764e60e40e80b84.wav' }, { char: 'ミ', romaji: 'mi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1cc32eb7614644f7b280a19c30bc9a77.wav' }, { char: 'ム', romaji: 'mu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/81dc3541509c43dd8641389c62aebd65.wav' }, { char: 'メ', romaji: 'me', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4467c853acbd4aaf91229ccd694fa7ac.wav' }, { char: 'モ', romaji: 'mo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f125ad6235aa4be1aaa3537c98e2efc5.wav' },
      { char: 'ヤ', romaji: 'ya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8d92ec48fef147a3a4f94dcd8dd54192.wav' }, { char: 'ユ', romaji: 'yu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/819e34adc3e24535bf05f3ecab34bc10.wav' }, { char: 'ヨ', romaji: 'yo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/d3fac7bdb4a047fd9216e8b02e40727e.wav' },
      { char: 'ラ', romaji: 'ra', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/0ec0187d39694c6080b827bdb3688d19.wav' }, { char: 'リ', romaji: 'ri', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/009086a0fe45499ba6067ccc57ae9dd0.wav' }, { char: 'ル', romaji: 'ru', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/7e9244ef5d264759879e117a83c8b6d7.wav' }, { char: 'レ', romaji: 're', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f76b9aec2f7f409f9cb522cfbec4cc37.wav' }, { char: 'ロ', romaji: 'ro', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/81b7e6d67e904409ad22475286fe7889.wav' },
      { char: 'ワ', romaji: 'wa', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/381e451b8c4548e1a0eab1c0120e9865.wav' }, { char: 'ヲ', romaji: 'wo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f2c048b8d51448c5a52b9b8689eb96a5.wav' }, { char: 'ン', romaji: 'n', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b815b0a195e445c8b86e9cd1127ccb93.wav' }
    ],
    // 片假名-浊音
    katakanaDakuten: [
      { char: 'ガ', romaji: 'ga', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ec657929f7ef45b684d0b734351cb450.wav' }, { char: 'ギ', romaji: 'gi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5ef15faa70274c08812dc623b79b37a8.wav' }, { char: 'グ', romaji: 'gu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ecf4587f99d74e1c9bdbb418dae0408f.wav' }, { char: 'ゲ', romaji: 'ge', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/01cbe83421864915a49668c4951e0713.wav' }, { char: 'ゴ', romaji: 'go', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/125c5d97c0a349fd87e2b22f4f00b6d4.wav' },
      { char: 'ザ', romaji: 'za', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/399c63d5b5174507829cc3f228e78e1a.wav' }, { char: 'ジ', romaji: 'ji', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25103fb39690453e958903ca9f93cfdf.wav' }, { char: 'ズ', romaji: 'zu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ffefebe9ea984d3e99366520fb45243e.wav' }, { char: 'ゼ', romaji: 'ze', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fbc7b81bb7ca4b3ca46c003c6afd96f0.wav' }, { char: 'ゾ', romaji: 'zo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f098c7d7631648ac87f2bc7b4a6f3d7c.wav' },
      { char: 'ダ', romaji: 'da', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/29442f26730e4bdbabe69f4d6b275af0.wav' }, { char: 'ヂ', romaji: 'ji', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25103fb39690453e958903ca9f93cfdf.wav' }, { char: 'ヅ', romaji: 'zu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ffefebe9ea984d3e99366520fb45243e.wav' }, { char: 'デ', romaji: 'de', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/2e44683b734e485e9519188f51f36b3d.wav' }, { char: 'ド', romaji: 'do', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9b780525a2914712978e584c264949d3.wav' },
      { char: 'バ', romaji: 'ba', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ac2ef73d73e746a685d133de79caf58d.wav' }, { char: 'ビ', romaji: 'bi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/159b3fa4520048eb88e27c0d102eb9e2.wav' }, { char: 'ブ', romaji: 'bu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f378a6efb48049b6a5896294e9f446f9.wav' }, { char: 'ベ', romaji: 'be', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/88e6ee02aaba4fe594d505281d8eb57d.wav' }, { char: 'ボ', romaji: 'bo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/1b3ee615568847469e359bc680cd1ff3.wav' },
      { char: 'パ', romaji: 'pa', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f365c08a46734f31b65df6dfee3a41e5.wav' }, { char: 'ピ', romaji: 'pi', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e2d9bf2e0b5b46f4a08e37e3803df7cb.wav' }, { char: 'プ', romaji: 'pu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/6f1e69185245428ebce4a818789354c8.wav' }, { char: 'ペ', romaji: 'pe', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a2ba6d152a8e4df284d8bdaf540102cb.wav' }, { char: 'ポ', romaji: 'po', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5247125f356d4cdbbe431085c37b8881.wav' }
    ],
    // 片假名-拗音
    katakanaYouon: [
      { char: 'キャ', romaji: 'kya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/505d8b960cbc4f97be3f1544512641aa.wav' }, { char: 'キュ', romaji: 'kyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/c46be4b9cd36429fb19661f8d54a598a.wav' }, { char: 'キョ', romaji: 'kyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a557854e7f3f42ff93aa587a9d6fd671.wav' },
      { char: 'シャ', romaji: 'sha', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/06879b132db04ee493b76df0bbb74fe9.wav' }, { char: 'シュ', romaji: 'shu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/4bb6fa3ad9d540fda6c2e7f629fb3ea5.wav' }, { char: 'ショ', romaji: 'sho', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/da43f60c83e649e7b6f4eeec45ebee2f.wav' },
      { char: 'チャ', romaji: 'cha', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9a90ad2bc0c4425a9f853de7640db985.wav' }, { char: 'チュ', romaji: 'chu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b80430f6354a434283b921fdac01cd74.wav' }, { char: 'チョ', romaji: 'cho', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/3f7dd08d85fb4b7f8190dc2f46f29f35.wav' },
      { char: 'ニャ', romaji: 'nya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/072eeb8ed1f44d44a3001a3f8c8b6e8e.wav' }, { char: 'ニュ', romaji: 'nyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/6cf915b0ae9643ae95e08ead4edfaa92.wav' }, { char: 'ニョ', romaji: 'nyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/acbf78f880964d5e8221dacf6136fbac.wav' },
      { char: 'ヒャ', romaji: 'hya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/cc0a244d5fe44f08be3ca8b5e660142b.wav' }, { char: 'ヒュ', romaji: 'hyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5907133cd78b4c93931bd77127e1ecc8.wav' }, { char: 'ヒョ', romaji: 'hyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/ac720a635ad84e11af37552b46f3bff5.wav' },
      { char: 'ミャ', romaji: 'mya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/741cf4a851244a6984e76109bb945cae.wav' }, { char: 'ミュ', romaji: 'myu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/640866c24fe04a3db66937ae4bc49724.wav' }, { char: 'ミョ', romaji: 'myo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/5df8e5ac956143888204dfd8eeb923d4.wav' },
      { char: 'リャ', romaji: 'rya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/8c220199f65540a7bbb0ebd7d8dd417e.wav' }, { char: 'リュ', romaji: 'ryu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/25ad35e30b45406982e17e4b1efa9a9b.wav' }, { char: 'リョ', romaji: 'ryo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/864873f0f7bb4b87aa8297962b5593ea.wav' },
      { char: 'ギャ', romaji: 'gya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/68e626d4ec1449e9b572004dd57008e9.wav' }, { char: 'ギュ', romaji: 'gyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/86f11d5c81ec49a58cf2c4259637d2b6.wav' }, { char: 'ギョ', romaji: 'gyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/27459d50fd1148709d48c5629cb274cb.wav' },
      { char: 'ジャ', romaji: 'ja', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/351c3ee0b8a34097aeff537a8e971b4e.wav' }, { char: 'ジュ', romaji: 'ju', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/b1e328afe44f4cd0a608ba854bed8787.wav' }, { char: 'ジョ', romaji: 'jo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/e95f36ed201545cc938928075577f2b9.wav' },
      { char: 'ビャ', romaji: 'bya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/a868885c006247c3a8bba421c931a59e.wav' }, { char: 'ビュ', romaji: 'byu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/9e20f2779fca43dea82b18d959c9ad1a.wav' }, { char: 'ビョ', romaji: 'byo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/fcf2b68bcac743668fe8f60147d77fd6.wav' },
      { char: 'ピャ', romaji: 'pya', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/15f070a55a4d4633b565c710bd04eba7.wav' }, { char: 'ピュ', romaji: 'pyu', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/da012ad0f9be48ef90e676acdf602770.wav' }, { char: 'ピョ', romaji: 'pyo', audio: 'https://qt-xyzoy.oss-cn-beijing.aliyuncs.com/oy/applet/20250325/f625b8b700534d409086b632d28bbedb.wav' }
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
  downloadAndPlayAudio(audioUrl, normalizedRomaji, retryCount = 0) {
    const audioCache = this.data.audioCache || {}
    
    // 先检查缓存中是否已有本地文件（避免重复下载）
    const cachedPath = audioCache[normalizedRomaji]
    if (cachedPath && 
        !cachedPath.startsWith('http://tmp/') && 
        !cachedPath.startsWith('http://') && 
        !cachedPath.startsWith('https://')) {
      // 缓存中有有效的本地文件，直接播放
      this.playAudio(cachedPath, normalizedRomaji)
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

    // 直接下载音频文件（URL已从数据结构中获取）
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
                  // 微信小程序中，可以直接使用文件名，系统会自动保存到用户目录
                  // 或者使用 wx.env.USER_DATA_PATH（如果可用）
                  let savedFilePath
                  try {
                    // 尝试使用 wx.env.USER_DATA_PATH
                    if (wx.env && wx.env.USER_DATA_PATH) {
                      savedFilePath = `${wx.env.USER_DATA_PATH}/${normalizedRomaji}_${Date.now()}.wav`
                    } else {
                      // 如果不可用，使用相对路径（系统会自动保存到用户目录）
                      savedFilePath = `${normalizedRomaji}_${Date.now()}.wav`
                    }
                  } catch (e) {
                    // 如果出错，使用相对路径
                    savedFilePath = `${normalizedRomaji}_${Date.now()}.wav`
                  }
                  
                  // 写入文件（writeFile 会自动创建目录）
                  fs.writeFile({
                    filePath: savedFilePath,
                    data: readRes.data,
                    success: () => {
                      // 更新缓存
                      const newAudioCache = { ...audioCache }
                      newAudioCache[normalizedRomaji] = savedFilePath
                      this.setData({
                        audioCache: newAudioCache
                      })
                      
                      setTimeout(() => {
                        this.playAudio(savedFilePath, this.data.currentQuestion.romaji || normalizedRomaji)
                      }, 300)
                    },
                    fail: (writeErr) => {
                      console.error('writeFile 也失败:', writeErr)
                      // 最后尝试：直接使用临时文件播放
                      this.fallbackToTempFile(tempFilePath, normalizedRomaji, audioUrl, retryCount)
                    }
                  })
                },
                fail: (readErr) => {
                  console.error('readFile 失败:', readErr)
                  // 如果读取也失败，尝试直接使用临时文件播放
                  this.fallbackToTempFile(tempFilePath, normalizedRomaji, audioUrl, retryCount)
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
  },

  // 备用方案：使用临时文件播放（当保存失败时）
  fallbackToTempFile(tempFilePath, normalizedRomaji, audioUrl, retryCount) {
    console.log('使用备用方案：尝试直接播放临时文件:', tempFilePath)
    
    // 先尝试使用临时文件播放
    setTimeout(() => {
      this.playAudio(tempFilePath, normalizedRomaji)
    }, 200)
    
    // 如果重试次数未达到上限，同时尝试重新下载（作为备用方案）
    if (retryCount < 1) {
      setTimeout(() => {
        console.log('尝试重新下载音频 (重试 ' + (retryCount + 1) + '/2):', normalizedRomaji)
        this.downloadAndPlayAudio(audioUrl, normalizedRomaji, retryCount + 1)
      }, 1000)
    } else {
      // 已达到重试上限，不再重新下载，避免死循环
      wx.showToast({
        title: '音频加载失败，请稍后重试',
        icon: 'none',
        duration: 2000
      })
    }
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
