// 青柏蜀光 · 开源共建
const app = getApp();

Page({
    data: {
        repos: [
            { name: 'qingbai-shuguang', desc: '数字平台主仓库：Web 主站 + 微信小程序完整源码', lang: 'JavaScript', stars: 12, forks: 3 },
            { name: 'cypress-archive', desc: '古柏档案与知识库数据结构、考证资料整理', lang: 'JSON', stars: 8, forks: 2 },
            { name: 'audio-guide', desc: '语音导览讲解词与音频资源清单', lang: 'Markdown', stars: 5, forks: 1 },
        ],
        steps: [
            { num: '1', title: '提功能建议', desc: '在社区论坛发帖，告诉我们你想要什么。' },
            { num: '2', title: '认领开发任务', desc: '在开源共建板块认领任务，Fork 项目开始动手。' },
            { num: '3', title: '补充内容', desc: '古柏档案、讲解词、研学课程，欢迎专业校对。' },
            { num: '4', title: '提交改进', desc: '发起 Pull Request，审核后合并，持续迭代。' },
        ],
        repoUrl: 'https://github.com/yizhipeiqi/qingbai-shuguang',
    },

    copyRepo() {
        wx.setClipboardData({
            data: this.data.repoUrl,
            success: () => wx.showToast({ title: '仓库地址已复制', icon: 'success' }),
        });
    },

    goForum() {
        wx.switchTab({ url: '/pages/forum/forum' });
    },
});
