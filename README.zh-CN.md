# NodeOrbit

> 把任意关系数据变成可交互的 3D 星云。无需后端、无需配置，打开即用、探索即得。

<p align="center">
  <a href="README.md"><strong>🇺🇸 English</strong></a>
</p>

<p align="center">
  <img src="assets/Headpic.png" width="860" alt="NodeOrbit" />
</p>

<p align="center">
  <img src="assets/demo.gif" width="860" alt="NodeOrbit 演示" />
</p>

<p align="center">
  <a href="https://do-ooo.github.io/NodeOrbit/"><img src="https://img.shields.io/badge/🌐%20在线%20Demo-立即%20打开-blue?style=for-the-badge" alt="在线 Demo"></a>
  <a href="https://github.com/Do-ooo/NodeOrbit/stargazers"><img src="https://img.shields.io/github/stars/Do-ooo/NodeOrbit?style=for-the-badge" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="License: MIT"></a>
  <a href="https://github.com/Do-ooo/NodeOrbit/releases"><img src="https://img.shields.io/badge/version-v1.0.0-blue?style=for-the-badge" alt="Version"></a>
</p>

---

## ✨ 你可以用它做什么

- **同人 / 粉丝知识图** —— 三体宇宙、漫威、权游
- **行业图谱** —— AI 生态、创业股权、技术栈
- **个人知识库** —— 书籍、论文、概念、笔记
- **系统架构** —— 服务、依赖、数据流
- **社交 / 协作图** —— 团队、技能、项目

只要有 **节点** 和 **关系**，就能在 3D 里发光。

## 🎯 为什么做它

现有的图谱工具要么 **太开发者向**（只能写 JSON、D3 / G6），要么 **太静态**（导出图片、无法探索）。NodeOrbit 取中间路线：

- **默认好看** —— 粒子发光、星云聚类、平滑相机预设
- **可探索** —— 点击节点聚焦一阶关系，拖拽旋转、缩放，分享当前视角
- **可分享** —— 数据集、筛选、相机角度都编码在 URL hash 里
- **可嵌入** —— 纯前端，随处可部署

## 🚀 核心功能

- **3D 粒子图谱** —— 基于 Three.js 的发光粒子节点与星云聚类布局
- **多种布局** —— Hub 布局、聚类（Clustered）布局，一键切换
- **结构分簇** —— 基于 Louvain 算法的自动社区检测
- **丰富交互** —— 节点聚焦、邻居高亮、关系 / 分类筛选、视角分享
- **录制与截图** —— 把动画录制成 MP4 / WebM，或保存当前视角为高清 PNG
- **中英文界面** —— 左侧菜单内一键切换语言
- **可收起侧栏** —— Canvas 全屏探索，自适应窗口缩放
- **URL 分享** —— 当前数据集 + 筛选 + 视角全部编码进链接，打开即还原

## 🏁 快速开始

### 在线体验

[**🌐 打开在线 Demo**](https://do-ooo.github.io/NodeOrbit/)

无需安装、无需账号，选一个数据集即可开始探索。

### 本地运行

```bash
npm install
npm run dev      # http://localhost:3000
```

构建生产版本：

```bash
npm run build
npm run preview
```

## 📦 内置数据集

| 数据集 | 节点数 | 说明 |
|---------|--------|------|
| **AI 大模型生态** | ~90 | 公司、模型、开源框架、基础设施与关键概念 |
| **三体宇宙关系图谱** | ~80 | 人物、组织、文明与关键科幻概念 |
| **Demo 示例** | 11 | 最小示例：团队、技能与关系 |

想添加自己的数据？见下方 [数据格式](#-数据格式)。

## 🎮 交互说明

| 操作 | 效果 |
|------|------|
| 左键拖拽 | 旋转视角 |
| 滚轮 | 缩放 |
| 右键拖拽 | 平移 |
| 点击节点 | 聚焦其一阶关系网络（高亮邻居，淡化其他） |
| 点击空白 / 再点一次 | 退出聚焦模式 |
| 拖动滑块 | 调整粒子大小、标签大小、权重阈值 |
| 分享按钮 | 复制一个 URL，可还原当前视角 |
| 录制按钮 | 把动画录制成 MP4 / WebM |
| 截图 | 保存当前视角为 PNG |

## 📥 数据格式

NodeOrbit 接受简单的 **JSON** 数据：

```json
{
  "meta": {
    "title": "我的图谱",
    "description": "简短描述"
  },
  "nodes": [
    { "id": "n1", "name": "节点A", "category": "分类A", "weight": 90 },
    { "id": "n2", "name": "节点B", "category": "分类B", "weight": 70 }
  ],
  "edges": [
    { "source": "n1", "target": "n2", "relation": "关联", "weight": 85 }
  ]
}
```

- `weight`：0–100，映射节点亮度与大小
- `category`：决定节点颜色与所属星云聚类
- 导入时会校验 id 唯一性、weight 范围、edge 悬空引用

> 也支持通过界面导入 CSV / Excel / JSON 文件，自动识别表头。

## 🛠 技术栈

| 层 | 技术 | 用途 |
|----|------|------|
| 框架 | React 19 + Vite 6 | UI 与构建 |
| 渲染 | Three.js 0.184 | WebGL 3D 引擎 |
| 样式 | Tailwind CSS v4 | 原子化样式 |
| 类型 | TypeScript 5.8 | 类型安全 |
| 布局 | 自实现 3D 力导向 | Coulomb + Spring + Center pull |
| 渲染优化 | InstancedMesh、LOD、视锥剔除 | 大规模图流畅渲染 |
| 分簇 | Louvain（jlouvain） | 自动社区检测 |

## 📄 协议

[MIT](LICENSE) © 2026 Do-ooo

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Do-ooo/NodeOrbit&type=Date)](https://star-history.com/#Do-ooo/NodeOrbit&Date)
