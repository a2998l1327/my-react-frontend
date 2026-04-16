import { useState } from 'react'

function App() {
  const [message, setMessage] = useState("等待 API 回應...")

  const testApi = async () => {
    try {
      // 這裡我們先預留 API 網址，稍後會修改
      const response = await fetch('https://my-python-api-6etx.onrender.com/api/hello')
      const data = await response.json()
      setMessage(data.message)
    } catch (error) {
      setMessage("連線失敗，請確認 API 是否啟動")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">我的第一個雲端專案</h1>
      <div className="bg-white p-6 rounded-lg shadow-lg text-center">
        <p className="text-gray-700 mb-4">{message}</p>
        <button 
          onClick={testApi}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          測試 API 連線
        </button>
      </div>
    </div>
  )
}

export default App