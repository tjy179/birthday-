
import { SiteConfig } from './types';

/**
 * 这里的 INITIAL_CONFIG 是整个网站的“内容大脑”。
 * 你只需要修改引号内的文字或链接即可改变网页内容。
 */
export const INITIAL_CONFIG: SiteConfig = {
  // 1. 朋友的名字
  friendName: "美味韦小姐（嘟嘟）",
  
  // 2. 你的名字
  yourName: "夏（jiayee）",
  
  // 3. 朋友的生日 (格式: 年-月-日)
  birthdayDate: "2001-12-29",
  
  // 4. 你们第一次见面的日期 (用于计算相识天数)
  firstMeetingDate: "2025-09-29",
  
  // 5. 首页的大段告白/寄语
  mainMessage: "生日快乐！！又长大一岁了，你老了，老了，没事不嫌弃你，怕你哭，现在知道你有多重要了吧？哈哈哈，接下来的日子要天天开心噢！✨",
  
  // 6. 回忆列表：你可以按需增加或删除
  memories: [
    {
      id: "1",
      date: "2025-09-29",
      title: "第一次相遇",
      description: "你看，世界那么大，我们还是相遇了。这么巧你也玩燕云，这么巧你也找百业，这么巧的你在世界频道里面找到了同样的百业，我是马来西亚人，按理说是不可能玩燕子的，缘分这东西挡不住的",
      imageUrl: "https://bu.dusays.com/2025/12/28/695135d9176fa.jpg",
      type: 'meeting'
    },
    {
      id: "2",
      date: "2025-10-06",
      title: "第一次加了你的联系方式",
      description: "哈哈哈，当时借着“游戏佬”的名义，其实就是想加你微信。哥厉害不？说话！😏",
      imageUrl: "https://bu.dusays.com/2025/12/28/695139eaba0c1.jpg",
      type: 'moment'
    },
    {
      id: "3",
      date: "2025-10-08",
      title: "拉近关系",
      description: "第一次晚安是你主动说的。我想，我们的关系就是从这个时候开始变近的吧。",
      imageUrl: "https://bu.dusays.com/2025/12/28/69513a1d28d64.jpg",
      type: 'moment'
    },
    {
      id: "4",
      date: "2025-12-29",
      title: "又大一岁咯",
      description: "最后再祝福你一次：生日快乐！不要紧张，不要害怕，你的人生还有无数美好在等着你，我也会一直支持你的。",
      imageUrl: "https://bu.dusays.com/2025/12/28/69513a3792882.jpg",
      type: 'moment'
    }
  ]
};
