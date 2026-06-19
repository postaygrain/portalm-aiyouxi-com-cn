// assets/content-map.js
// Site content sections, tags, and search filtering

const contentMap = {
  site: {
    name: "爱游戏",
    url: "https://portalm-aiyouxi.com.cn",
    description: "游戏资讯与资源平台"
  },
  sections: [
    {
      id: "news",
      title: "游戏新闻",
      tags: ["爱游戏", "新游发布", "行业动态"],
      articles: [
        { title: "夏季游戏节预告汇总", date: "2025-03-15" },
        { title: "独立游戏开发大赛报名开启", date: "2025-03-10" }
      ]
    },
    {
      id: "reviews",
      title: "游戏评测",
      tags: ["爱游戏", "深度评测", "玩家推荐"],
      articles: [
        { title: "《星之回响》评测：叙事与玩法的平衡", date: "2025-03-12" },
        { title: "复古像素风新作《迷宫旅人》体验", date: "2025-03-08" }
      ]
    },
    {
      id: "guides",
      title: "攻略指南",
      tags: ["爱游戏", "新手攻略", "进阶技巧"],
      articles: [
        { title: "《幻境传说》全BOSS打法详解", date: "2025-03-14" },
        { title: "资源管理心得：如何高效升级装备", date: "2025-03-11" }
      ]
    },
    {
      id: "events",
      title: "活动赛事",
      tags: ["爱游戏", "线上活动", "电竞赛事"],
      articles: [
        { title: "春季邀请赛报名通道开放", date: "2025-03-13" },
        { title: "周末福利：签到领限定皮肤", date: "2025-03-09" }
      ]
    }
  ],
  globalTags: ["爱游戏", "热门", "推荐", "最新"]
};

function filterContent(sections, query) {
  if (!query || query.trim() === "") {
    return sections;
  }
  const lowerQuery = query.toLowerCase().trim();
  return sections.map(section => {
    const matchedArticles = section.articles.filter(article => {
      return (
        article.title.toLowerCase().includes(lowerQuery) ||
        section.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
        section.title.toLowerCase().includes(lowerQuery)
      );
    });
    if (matchedArticles.length > 0) {
      return { ...section, articles: matchedArticles };
    }
    return null;
  }).filter(section => section !== null);
}

function searchByTag(sections, tag) {
  if (!tag || tag.trim() === "") {
    return sections;
  }
  const lowerTag = tag.toLowerCase().trim();
  return sections.filter(section =>
    section.tags.some(t => t.toLowerCase().includes(lowerTag))
  ).map(section => {
    return { ...section, articles: section.articles };
  });
}

function getSectionById(sections, id) {
  return sections.find(section => section.id === id) || null;
}

function getAllArticles(sections) {
  const all = [];
  sections.forEach(section => {
    section.articles.forEach(article => {
      all.push({
        ...article,
        sectionId: section.id,
        sectionTitle: section.title,
        tags: section.tags
      });
    });
  });
  return all;
}

function getTagsForSection(sections, sectionId) {
  const section = getSectionById(sections, sectionId);
  return section ? section.tags : [];
}

function formatDateString(dateStr) {
  const parts = dateStr.split("-");
  return `${parts[0]}年${parseInt(parts[1], 10)}月${parseInt(parts[2], 10)}日`;
}

// Example usage (uncomment to test):
// console.log(filterContent(contentMap.sections, "评测"));
// console.log(searchByTag(contentMap.sections, "爱游戏"));
// console.log(getAllArticles(contentMap.sections));
// console.log(getSectionById(contentMap.sections, "guides"));
// console.log(formatDateString("2025-03-15"));