'use client';

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        {/* 头部区域 */}
        <header className="flex flex-col items-center mb-16 pt-8">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl mb-6">
            <Image
              src="/images/avatar.jpg"
              alt="糊涂娃"
              layout="fill"
              objectFit="cover"
              className="rounded-full"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            糊涂娃
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-2 text-center">
            Android技术专家 | AI智能体开发者
          </p>
        </header>

        <main className="max-w-4xl mx-auto">
          {/* 个人介绍卡片 */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 transition-all hover:shadow-xl">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-lg px-3 py-1 mr-3">关于我</span>
            </h2>
            <div className="prose prose-blue dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                10年Android技术开发经验，专注于AI编程和AI智能体。担任大厂程序员，致力于推动 AI 与技术融合发展。
              </p>
            </div>
          </section>

          {/* 技能展示卡片 */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 transition-all hover:shadow-xl">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-lg px-3 py-1 mr-3">我的技能</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
                <h3 className="font-semibold text-lg text-blue-800 dark:text-blue-200 mb-2">编程语言</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  精通 Java、Kotlin、TypeScript 等现代技术栈
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-4">
                <h3 className="font-semibold text-lg text-purple-800 dark:text-purple-200 mb-2">架构设计</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  有大型应用架构设计经验
                </p>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/30 rounded-lg p-4">
                <h3 className="font-semibold text-lg text-amber-800 dark:text-amber-200 mb-2">AI技术</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  深入研究 AI 与技术融合，专注 AI IDE、CLI等前沿技术
                </p>
              </div>
            </div>
          </section>

          {/* 联系方式卡片 */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-all hover:shadow-xl">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <span className="bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200 rounded-lg px-3 py-1 mr-3">联系我</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a 
                href="https://github.com/yzp-linkfuture" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="w-12 h-12 mb-3">
                  <Image src="/github-icon.svg" alt="GitHub" width={48} height={48} />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white">GitHub</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">yzp-linkfuture</p>
              </a>
              
              <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-12 h-12 mb-3">
                  <Image src="/wechat-icon.svg" alt="微信" width={48} height={48} />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white">微信</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">hutuwa100</p>
                <button 
                  className="mt-2 text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition-colors"
                  onClick={() => document.getElementById('wechat-modal')?.classList.remove('hidden')}
                >
                  查看二维码
                </button>
              </div>
              
              <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-12 h-12 mb-3">
                  <Image src="/mp-icon.svg" alt="公众号" width={48} height={48} />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white">公众号</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">糊涂娃AI编程</p>
              </div>
            </div>
          </section>
        </main>

        {/* 微信二维码模态框 */}
        <div id="wechat-modal" className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">微信二维码</h3>
              <button 
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                onClick={() => document.getElementById('wechat-modal')?.classList.add('hidden')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                <Image 
                  src="/images/wechat-qr.jpg" 
                  alt="微信二维码" 
                  layout="fill" 
                  objectFit="contain" 
                />
              </div>
            </div>
            <p className="text-center text-gray-600 dark:text-gray-300 mt-4">
              扫码添加微信
            </p>
          </div>
        </div>

        {/* 页脚 */}
        <footer className="text-center text-gray-600 dark:text-gray-400 text-sm mt-12 pb-8">
          <p>© {new Date().getFullYear()} 糊涂娃. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}