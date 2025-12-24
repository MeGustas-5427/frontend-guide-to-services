import { User, Utensils, Heart, Info, Printer, MapPin, Clock, Square } from 'lucide-react';

const App = () => {
  // 原始数据与本次预订信息
  const memberInfo = {
    phone: "18639709996",
    // 本次预订
    currentBooking: "玉兰阁",
    currentTime: "2025/12/26 18:00",
    // 历史参考
    lastVisit: "2025/10/6",
    lastTable: "瑞兰阁",
  };

  const consumptionData = [
    {
      name: "五谷杂粮汁",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "免糖",
      category: "茶叶&其他"
    },
    {
      name: "大红袍",
      spec: "--",
      qty: 1,
      unit: "壶",
      remark: "--",
      category: "茶叶&其他"
    },
    {
      name: "南湾大鱼头",
      spec: "半只",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "十大招牌菜"
    },
    {
      name: "石锅香芋",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "十大招牌菜"
    },
    {
      name: "海皇干捞粉丝",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "十大招牌菜"
    },
    {
      name: "板栗焖走地鸡",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "已下架",
      category: "十大招牌菜"
    },
    {
      name: "海胆石锅豆腐",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "十大招牌菜"
    },
    {
      name: "小炒黄牛肉",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "和筵小炒"
    },
    {
      name: "荠菜百叶卷",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "和筵小炒"
    },
    {
      name: "石锅金汤配炒米",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "已下架",
      category: "融合小炒"
    },
    {
      name: "青介沙律大虾球",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "已下架",
      category: "融合小炒"
    },
    {
      name: "特色酱鸭",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "开胃冷菜"
    },
    {
      name: "酱椒皮蛋",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "开胃冷菜"
    },
    {
      name: "糊涂面",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "主食&点心"
    },
    {
      name: "养生菌汤",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "--",
      category: "滋补炖菜"
    },
    {
      name: "鲮鱼油麦菜",
      spec: "--",
      qty: 1,
      unit: "份",
      remark: "已下架",
      category: "田园时蔬"
    },
  ];

  // 提取偏好逻辑
  const preferences = [
    { label: "饮食忌口", value: "五谷杂粮汁要求【免糖】，需注意低糖饮食习惯。", icon: <Info className="w-4 h-4 text-red-500" /> },
    { label: "茶饮偏好", value: "爱喝大红袍，喜好口感醇厚的岩茶。", icon: <Utensils className="w-4 h-4 text-amber-600" /> },
    { label: "菜系偏好", value: "偏爱石锅系列（豆腐、芋头、金汤）及鲜香类菜品（大鱼头、虾球）。", icon: <Heart className="w-4 h-4 text-rose-500" /> },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      {/* 操作区 (打印时隐藏) */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <h1 className="text-xl font-bold text-gray-800">会员服务导览预览</h1>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors shadow-sm"
        >
          <Printer size={18} /> 打印本表
        </button>
      </div>

      {/* A4 容器 */}
      <div className="max-w-[210mm] mx-auto bg-white shadow-2xl p-10 print:shadow-none print:p-0 min-h-[297mm]">

        {/* 页眉 - 强化本次预订信息 */}
        <div className="border-b-4 border-slate-800 pb-6 mb-8 flex justify-between items-start">
          <div className="space-y-3">
            <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight flex items-center gap-3">
              VIP 会员到店服务指引
              <span className="text-xs font-sans font-normal bg-rose-600 text-white px-2 py-1 rounded uppercase tracking-tighter">优先</span>
            </h2>

            {/* 核心预订块 */}
            <div className="flex flex-wrap gap-y-2 gap-x-6 text-slate-700">
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full font-bold">
                <MapPin size={16} className="text-slate-900" />
                <span>本次房间：{memberInfo.currentBooking}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full">
                <Clock size={16} className="text-slate-900" />
                <span>预订时间：{memberInfo.currentTime}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 border border-slate-200 rounded-full text-slate-500 text-sm">
                <User size={14} />
                <span>会员：{memberInfo.phone}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Internal Use Only</div>
            <div className="text-xs text-slate-400 mt-1 italic">上次到店：{memberInfo.lastVisit}</div>
          </div>
        </div>

        {/* 关键信息卡片 (服务核心) - 调整为 grid-cols-2 以平衡空间 */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-50 border-l-4 border-slate-800 p-6 rounded-r-xl">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Heart size={16} className="text-rose-500" /> 核心服务偏好 (历史存量)
            </h3>
            <div className="space-y-5">
              {preferences.map((pref, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="mt-1">{pref.icon}</div>
                  <div>
                    <span className="font-bold text-gray-800 block text-sm">{pref.label}</span>
                    <p className="text-gray-600 text-sm leading-relaxed">{pref.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧：调整宽度并更新内容 */}
          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-xl">
            <h3 className="text-sm font-bold text-amber-900 mb-4 flex items-center gap-2">
              <Info size={16} /> 本次到店记录
            </h3>
            <div className="space-y-5">
              {/* 口味偏好 */}
              <div>
                <p className="text-[11px] font-bold text-amber-700 mb-2 border-b border-amber-200 pb-1 uppercase tracking-wider">口味偏好</p>
                <div className="grid grid-cols-3 gap-y-2">
                  {["清淡", "重口", "微辣", "特辣", "免辣", "少油"].map(item => (
                    <div key={item} className="flex items-center gap-1.5 text-xs text-amber-800">
                      <Square size={13} className="text-amber-400" /> {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* 特殊忌口 */}
              <div>
                <p className="text-[11px] font-bold text-amber-700 mb-2 border-b border-amber-200 pb-1 uppercase tracking-wider">特殊忌口</p>
                <div className="grid grid-cols-2 gap-y-2">
                  {["葱", "姜", "蒜", "香菜", "海鲜"].map(item => (
                    <div key={item} className="flex items-center gap-1.5 text-xs text-amber-800">
                      <Square size={13} className="text-amber-400" /> {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* 补充备注 */}
              <div className="pt-1">
                <p className="text-[11px] font-bold text-amber-700 mb-1">用餐备注:</p>
                <div className="border-b border-amber-300 border-dashed h-6"></div>
              </div>
            </div>
          </div>
        </div>

        {/* 历史明细表 */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Utensils size={16} /> 历史消费明细
          </h3>
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">分类</th>
              <th className="px-4 py-3 text-left font-semibold">菜品/项目名称</th>
              <th className="px-4 py-3 text-center font-semibold">规格</th>
              <th className="px-4 py-3 text-center font-semibold">数量</th>
              <th className="px-4 py-3 text-left font-semibold">备注说明</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
            {consumptionData.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-slate-500 text-xs">{item.category}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{item.name}</td>
                <td className="px-4 py-3 text-center text-slate-500">{item.spec}</td>
                <td className="px-4 py-3 text-center text-slate-600">{item.qty}{item.unit}</td>
                <td className={`px-4 py-3 font-bold ${item.remark !== '--' ? 'text-rose-600' : 'text-slate-300 italic'}`}>
                  {item.remark}
                </td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>

        {/* 页脚提示 */}
        <div className="mt-12 pt-8 border-t border-dashed border-slate-200 text-center">
          <p className="text-slate-400 text-xs flex justify-center items-center gap-4">
            <span>上次用餐位置：{memberInfo.lastTable}</span>
            <span>|</span>
            <span>本次服务区域：{memberInfo.currentBooking} 专属服务团队</span>
          </p>
        </div>

      </div>

      <style>{`
        @media print {
          body { background: white; margin: 0; padding: 0; }
          .min-h-screen { background: white; padding: 0 !important; }
          .max-w-[210mm] { shadow: none; margin: 0; padding: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default App;