# Campus Founder 校园地图与授权

本项目用于非商业课堂展示。校内售卖、菜品、店铺、客流、位置推荐、经营成本和收益均为模拟。实际地点与场景进行了艺术化处理，不用于导航，亦无学校或场地运营方背书。

## 地图

地图数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。项目沿用 [SUSTech 3D Sandbox](https://github.com/Bruce666-ppp/SUSTech-3D-Sandbox) 的校园矢量摘录。由此派生的底图与道路数据库按 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。

可直接读取随小程序源码附带的数据。

- **miniprogram/lib/footprints.js** 存储校园边界、建筑、水体、区域、道路和渲染遮罩。主要轮廓的坐标为二维数组或交替列出的横纵坐标，单位为分米。底图以校园局部坐标系为基础，平面旋转 22 度，使用正交斜视投影。树木、架空结构、立面、屋顶、道路宽度及设施均有艺术化简化。
- **miniprogram/lib/nav.js** 保留可步行路网、节点与地点关联。**miniprogram/lib/coords.js** 在路网与场景之间转换坐标。

## 地标造型参考

[SUSTech Campus Walk · 南科大校园漫游](https://github.com/sustech-campus/sustech-campus-walk) © 2026 SUSTech Campus Walk contributors · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)

本版对照该项目校园模型的预览网格和街区渲染图，简化并重绘了一丹图书馆旁的水景与步行广场、湖畔宿舍的砖墙与红色连廊、松禾体育场的跑道及分段看台。有关地标美术改编仅供非商业使用。Canvas 2D 在缩放后按当前像素比例重绘几何，树冠由程序绘制并在设备上缓存。


## 十一处勘景图片

miniprogram/art/views/ 中的 11 张 JPEG 由 SUSTech Campus Walk 校园模型渲染，调整了视角、光照、取景和尺寸，供使用者在选址时查看建筑周边。图像按上列 CC BY-NC 4.0 许可用于非商业教学。场景为模型示意。小程序未打包完整的三维校园网格。

## 街区和摊位

连续场景参考 SUSTech Campus Walk 的建筑几何，调整了一丹图书馆与中心餐厅周边的屋顶、立面、步道及遮挡。校内行人和路线均为模拟。摊位及翻牌按本项目的三维设计渲染。英文标牌使用 Fredoka 字形，许可见 licenses/fredoka-LICENSE.txt。中文标牌使用 Noto Sans SC 字形，未分发字体程序。
