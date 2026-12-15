/* ==========================================================================
   mugbya 工具箱 · 项目数据
   ==========================================================================

   这是整站唯一的数据源。新增、下架、改链接、改状态，只改这个文件。

   字段说明：
   - id            唯一标识，不要重复
   - name          产品名（英文原名）
   - subtitle      一句话定位
   - tagline       卡片上的主标语
   - description   介绍（2~3 句）
   - category      对应下方 categories 里的 id
   - status        状态 key，见 assets/app.js 里的 STATUS 映射
   - statusLabel   可选，覆盖默认状态文案
   - featured      true = 出现在首屏「快速入口」
   - icon          assets/app.js 里的图标 key
   - accent        卡片强调色（十六进制）
   - tags          技术栈 / 关键词（最多显示 5 个）
   - links         可选：[{ label, href, type: "website" | "github" | "releases" }]
                   数组第一项会渲染成主按钮，其余为次级按钮
   - note          可选：卡片底部的一行补充说明

   ========================================================================== */

window.MUGBYA = {
  site: {
    brand: "mugbya",
    name: "mugbya 工具箱",
    eyebrow: "MUGBYA · TOOLBOX",
    titleLead: "做过的软件，",
    titleAccent: "都在这里。",
    intro:
      "从 RTP 抓包分析到桌面小工具，这里集中了我做过的软件。每个项目都可以在官网或 GitHub 直接获取。",
    github: "https://github.com/mugbya",
    repo: "https://github.com/mugbya/mugbya-tool-web",
    since: "2017",
    updated: "2026-12-15"
  },

  categories: [
    { id: "voip", label: "VoIP 通信" },
    { id: "desktop", label: "桌面工具" },
    { id: "infra", label: "基础设施" }
  ],

  tools: [
    {
      id: "rustytube",
      name: "RustyTube",
      subtitle: "并发视频下载器",
      tagline: "想看的视频，稳稳下载到本地。",
      description:
        "粘贴网页链接或 m3u8，自动解析分片、并发下载，再用内置 ffmpeg 合并成一个文件。支持批量选集、代理与 TLS 跳过，全程本地运行。",
      category: "desktop",
      status: "live",
      featured: true,
      icon: "download",
      accent: "#8b5cf6",
      tags: ["Tauri", "视频下载", "m3u8", "ffmpeg"],
      links: [
        { label: "官网", href: "https://rustytube.mugbya.com/", type: "website" },
        { label: "GitHub", href: "https://github.com/mugbya/RustyTube", type: "github" }
      ]
    },
    {
      id: "fsloganalyzer",
      name: "FSLogAnalyzer",
      subtitle: "FreeSWITCH 日志分析",
      tagline: "从日志还原每一通电话的坐席与队列轨迹。",
      description:
        "导入 FreeSWITCH 日志，自动重建通话：区分呼叫中心与点对点、还原振铃/抢接/放弃、解码主叫设备信息。支持筛选、CSV 导出，以及队列成员与坐席状态时间线。",
      category: "voip",
      status: "live",
      featured: true,
      icon: "logs",
      accent: "#22d3ee",
      tags: ["Tauri", "FreeSWITCH", "呼叫中心", "日志分析"],
      links: [
        { label: "官网", href: "https://fsloganalyzer.mugbya.com/", type: "website" },
        { label: "GitHub", href: "https://github.com/mugbya/FSLogAnalyzer", type: "github" }
      ]
    },
    {
      id: "rtp-stream-analyzer",
      name: "RTP Stream Analyzer",
      subtitle: "RTP 音视频流分析 · Web / 桌面",
      tagline: "把抓包变成可听的音频、可看的报告。",
      description:
        "Web 版上传 1~3 份 pcap/pcapng 即可分析；桌面版 RTPShark 不用装 Python，拖入抓包就能用。两端支持通话完整性、延迟、抖动、丢包、单通、转码与音画异常检测，还能重建音频/视频回放。",
      category: "voip",
      status: "live",
      featured: true,
      icon: "wave",
      accent: "#34d399",
      tags: ["Flask", "Tauri", "pcap", "RTP", "音视频"],
      links: [
        { label: "Web 版", href: "https://rtp-analyzer.com/", type: "website" },
        {
          label: "桌面版下载",
          href: "https://github.com/mugbya/rtpshark/releases/latest",
          type: "releases"
        },
        { label: "GitHub", href: "https://github.com/mugbya/rtp-stream-analyzer", type: "github" }
      ]
    },
    {
      id: "license-server",
      name: "License Server",
      subtitle: "通用软件授权管理",
      tagline: "给自研软件一套可复用的授权底座。",
      description:
        "支持年度 / 永久 / 试用 / 自定义授权、机器码绑定、离线授权包、RSA + JWT 防伪、使用统计、多项目隔离与请求日志。可作为自研软件的通用授权底座。",
      category: "infra",
      status: "infra",
      statusLabel: "基础设施",
      featured: true,
      icon: "key",
      accent: "#a78bfa",
      tags: ["Python", "SQLite", "RSA", "JWT", "授权管理"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/mugbya/license-server",
          type: "github"
        }
      ]
    }
  ]
};
