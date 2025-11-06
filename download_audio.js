const fs = require('fs')
const path = require('path')
const https = require('https')
const http = require('http')

// 读取practice.js文件
const practiceJsPath = path.join(__dirname, 'pages', 'practice', 'practice.js')
const practiceJsContent = fs.readFileSync(practiceJsPath, 'utf-8')

// 创建audio目录
const audioDir = path.join(__dirname, 'audio')
if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true })
}

// 提取所有audio URL和对应的romaji
const audioMap = new Map()
const patterns = [
  /{ char: '[^']*', romaji: '([^']+)', audio: '([^']+)' }/g,
  /{ char: "[^"]*", romaji: "([^"]+)", audio: "([^"]+)" }/g
]

patterns.forEach(pattern => {
  let match
  while ((match = pattern.exec(practiceJsContent)) !== null) {
    const romaji = match[1].trim()
    const audioUrl = match[2].trim()
    if (audioUrl && audioUrl.startsWith('http')) {
      audioMap.set(romaji, audioUrl)
    }
  }
})

console.log(`找到 ${audioMap.size} 个音频文件需要下载`)

// 下载函数
function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http
    const file = fs.createWriteStream(filepath)
    
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // 处理重定向
        return downloadFile(response.headers.location, filepath).then(resolve).catch(reject)
      }
      
      if (response.statusCode !== 200) {
        file.close()
        fs.unlinkSync(filepath)
        reject(new Error(`下载失败: ${response.statusCode}`))
        return
      }
      
      response.pipe(file)
      
      file.on('finish', () => {
        file.close()
        resolve()
      })
    }).on('error', (err) => {
      file.close()
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath)
      }
      reject(err)
    })
  })
}

// 下载所有音频文件
let downloadedCount = 0
let failedCount = 0
const downloadPromises = []

audioMap.forEach((url, romaji) => {
  const filename = `${romaji}.wav`
  const filepath = path.join(audioDir, filename)
  
  // 如果文件已存在，跳过
  if (fs.existsSync(filepath)) {
    console.log(`已存在: ${filename}`)
    downloadedCount++
    return
  }
  
  const promise = downloadFile(url, filepath)
    .then(() => {
      downloadedCount++
      console.log(`✓ 下载成功: ${filename} (${downloadedCount}/${audioMap.size})`)
    })
    .catch((err) => {
      failedCount++
      console.error(`✗ 下载失败: ${filename} - ${err.message}`)
    })
  
  downloadPromises.push(promise)
  
  // 限制并发数量，避免过多请求
  if (downloadPromises.length >= 5) {
    Promise.all(downloadPromises.splice(0, 5)).then(() => {
      // 继续下载
    })
  }
})

Promise.all(downloadPromises).then(() => {
  console.log(`\n下载完成!`)
  console.log(`成功: ${downloadedCount}, 失败: ${failedCount}`)
  
  // 更新practice.js，将audio URL改为本地路径
  console.log('\n开始更新practice.js...')
  let updatedContent = practiceJsContent
  
  audioMap.forEach((url, romaji) => {
    const localPath = `/audio/${romaji}.wav`
    // 替换audio字段
    const urlPattern = new RegExp(`(audio: ')([^']*${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(')`, 'g')
    updatedContent = updatedContent.replace(urlPattern, `$1${localPath}$3`)
    
    // 也替换双引号格式
    const urlPattern2 = new RegExp(`(audio: ")([^"]*${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(")`, 'g')
    updatedContent = updatedContent.replace(urlPattern2, `$1${localPath}$3`)
  })
  
  fs.writeFileSync(practiceJsPath, updatedContent, 'utf-8')
  console.log('practice.js已更新，所有audio字段已改为本地路径')
})






