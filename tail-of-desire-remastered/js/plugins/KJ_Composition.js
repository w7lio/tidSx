     /*:
 * @plugindesc 九宫合成插件 v2.3（修改版）
 * @author Kong Jing(修改：鹏程万里、飞天大胖喵)
 *
 * @param Recipes
 * @text 配方
 * @desc 合成判定条件，仅判断位置关系与九宫格一致，类比MC。
 * 举例，仅材料1和2，那么只需要1在2左一个格子，即可。
 * @type struct<recipe>[]
 * @default
 *
 * @param 炼丹等级指定变量
 * @parent 
 * @desc 设置炼丹等级变量
 * @default 146
 *
 * @param 炼丹熟练度指定变量
 * @parent 
 * @desc 设置炼丹熟练度变量
 * @default 147
 *
 * @param 炼丹失败产物
 * @parent 
 * @desc 设置炼丹失败产物的ID
 * @default 1
 *
 * @param 炼丹失败产出概率
 * @parent 
 * @desc 设置炼丹失败产物品的概率
 * @default 100
 *
 * @param 炼丹一级熟练度
 * @parent 
 * @desc 设置一级炼丹师所需的熟练度
 * @default 100
 *
 * @param 炼丹二级熟练度
 * @parent 
 * @desc 设置二级炼丹师所需的熟练度
 * @default 200
 *
 * @param 炼丹三级熟练度
 * @parent 
 * @desc 设置三级炼丹师所需的熟练度
 * @default 300
 *
 * @param 炼丹四级熟练度
 * @parent 
 * @desc 设置四级炼丹师所需的熟练度
 * @default 400
 *
 * @param 炼丹五级熟练度
 * @parent 
 * @desc 设置五级炼丹师所需的熟练度
 * @default 500
 *
 * @param 成功概率
 * @desc 默认合成概率
 * @default 100
 * @type number
 *
 * @param --物品组 1至20--
 * @default 
 *
 * @param 物品ID-1
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-1
 * @parent 物品ID-1
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-1
 * @parent 物品ID-1
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-1
 * @parent 物品ID-1
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-1
 * @parent 物品ID-1
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-2
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-2
 * @parent 物品ID-2
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-2
 * @parent 物品ID-2
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-2
 * @parent 物品ID-2
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-2
 * @parent 物品ID-2
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-3
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-3
 * @parent 物品ID-3
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-3
 * @parent 物品ID-3
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-3
 * @parent 物品ID-3
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-3
 * @parent 物品ID-3
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
  * @param 物品ID-4
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-4
 * @parent 物品ID-4
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-4
 * @parent 物品ID-4
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-4
 * @parent 物品ID-4
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-4
 * @parent 物品ID-4
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-5
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-5
 * @parent 物品ID-5
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-5
 * @parent 物品ID-5
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-5
 * @parent 物品ID-5
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-5
 * @parent 物品ID-5
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-6
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-6
 * @parent 物品ID-6
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-6
 * @parent 物品ID-6
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-6
 * @parent 物品ID-6
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-6
 * @parent 物品ID-6
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-7
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-7
 * @parent 物品ID-7
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-7
 * @parent 物品ID-7
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-7
 * @parent 物品ID-7
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-7
 * @parent 物品ID-7
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-8
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-8
 * @parent 物品ID-8
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-8
 * @parent 物品ID-8
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-8
 * @parent 物品ID-8
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-8
 * @parent 物品ID-8
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-9
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-9
 * @parent 物品ID-9
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-9
 * @parent 物品ID-9
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-9
 * @parent 物品ID-9
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-9
 * @parent 物品ID-9
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-10
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-10
 * @parent 物品ID-10
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-10
 * @parent 物品ID-10
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-10
 * @parent 物品ID-10
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-10
 * @parent 物品ID-10
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
  *
 * @param 物品ID-11
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-11
 * @parent 物品ID-11
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-11
 * @parent 物品ID-11
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-11
 * @parent 物品ID-11
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-11
 * @parent 物品ID-11
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
  *
 * @param 物品ID-12
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-12
 * @parent 物品ID-12
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-12
 * @parent 物品ID-12
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-12
 * @parent 物品ID-12
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-12
 * @parent 物品ID-12
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
  *
 * @param 物品ID-13
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-13
 * @parent 物品ID-13
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-13
 * @parent 物品ID-13
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-13
 * @parent 物品ID-13
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-13
 * @parent 物品ID-13
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-14
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-14
 * @parent 物品ID-14
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-14
 * @parent 物品ID-14
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-14
 * @parent 物品ID-14
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-14
 * @parent 物品ID-14
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-15
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-15
 * @parent 物品ID-15
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-15
 * @parent 物品ID-15
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-15
 * @parent 物品ID-15
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-15
 * @parent 物品ID-15
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-16
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-16
 * @parent 物品ID-16
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-16
 * @parent 物品ID-16
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-16
 * @parent 物品ID-16
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-16
 * @parent 物品ID-16
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-17
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-17
 * @parent 物品ID-17
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-17
 * @parent 物品ID-17
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-17
 * @parent 物品ID-17
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-17
 * @parent 物品ID-17
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-18
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-18
 * @parent 物品ID-18
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-18
 * @parent 物品ID-18
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-18
 * @parent 物品ID-18
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-18
 * @parent 物品ID-18
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-19
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-19
 * @parent 物品ID-19
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-19
 * @parent 物品ID-19
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-19
 * @parent 物品ID-19
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-19
 * @parent 物品ID-19
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-20
 * @parent --物品组 1至20--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-20
 * @parent 物品ID-20
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-20
 * @parent 物品ID-20
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-20
 * @parent 物品ID-20
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-20
 * @parent 物品ID-20
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param --物品组 21至40--
 * @default 
 *
 * @param 物品ID-21
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-21
 * @parent 物品ID-21
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-21
 * @parent 物品ID-21
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-21
 * @parent 物品ID-21
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-21
 * @parent 物品ID-21
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-22
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-22
 * @parent 物品ID-22
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-22
 * @parent 物品ID-22
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-22
 * @parent 物品ID-22
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-22
 * @parent 物品ID-22
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-23
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-23
 * @parent 物品ID-23
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-23
 * @parent 物品ID-23
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-3
 * @parent 物品ID-3
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-23
 * @parent 物品ID-23
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
  * @param 物品ID-24
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-24
 * @parent 物品ID-24
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-24
 * @parent 物品ID-24
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-24
 * @parent 物品ID-24
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-24
 * @parent 物品ID-24
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-25
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-25
 * @parent 物品ID-25
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-25
 * @parent 物品ID-25
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-25
 * @parent 物品ID-25
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-25
 * @parent 物品ID-25
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-26
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-26
 * @parent 物品ID-26
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-26
 * @parent 物品ID-26
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-26
 * @parent 物品ID-26
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-26
 * @parent 物品ID-26
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-27
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-27
 * @parent 物品ID-27
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-27
 * @parent 物品ID-27
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-27
 * @parent 物品ID-27
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-27
 * @parent 物品ID-27
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-28
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-28
 * @parent 物品ID-28
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-28
 * @parent 物品ID-28
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-28
 * @parent 物品ID-28
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-28
 * @parent 物品ID-28
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-29
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-29
 * @parent 物品ID-29
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-29
 * @parent 物品ID-29
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-29
 * @parent 物品ID-29
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-29
 * @parent 物品ID-29
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-30
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-30
 * @parent 物品ID-30
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-30
 * @parent 物品ID-30
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-0
 * @parent 物品ID-30
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-30
 * @parent 物品ID-30
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
  *
 * @param 物品ID-31
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-31
 * @parent 物品ID-31
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-31
 * @parent 物品ID-31
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-31
 * @parent 物品ID-31
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-31
 * @parent 物品ID-31
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
  *
 * @param 物品ID-32
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-32
 * @parent 物品ID-32
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-32
 * @parent 物品ID-32
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-32
 * @parent 物品ID-32
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-32
 * @parent 物品ID-32
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
  *
 * @param 物品ID-33
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-33
 * @parent 物品ID-33
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-33
 * @parent 物品ID-33
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-33
 * @parent 物品ID-33
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-33
 * @parent 物品ID-33
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-34
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-34
 * @parent 物品ID-34
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-34
 * @parent 物品ID-34
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-34
 * @parent 物品ID-34
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-34
 * @parent 物品ID-34
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-35
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-35
 * @parent 物品ID-35
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-35
 * @parent 物品ID-35
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-35
 * @parent 物品ID-35
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-35
 * @parent 物品ID-35
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-36
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-36
 * @parent 物品ID-36
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-36
 * @parent 物品ID-36
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-36
 * @parent 物品ID-36
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-36
 * @parent 物品ID-36
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-37
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-37
 * @parent 物品ID-37
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-37
 * @parent 物品ID-37
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-37
 * @parent 物品ID-37
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-37
 * @parent 物品ID-37
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-38
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-38
 * @parent 物品ID-38
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-38
 * @parent 物品ID-38
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-38
 * @parent 物品ID-38
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-38
 * @parent 物品ID-38
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-39
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-39
 * @parent 物品ID-39
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-39
 * @parent 物品ID-39
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-39
 * @parent 物品ID-39
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-39
 * @parent 物品ID-39
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param 物品ID-40
 * @parent --物品组 21至40--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-40
 * @parent 物品ID-40
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-40
 * @parent 物品ID-40
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-40
 * @parent 物品ID-40
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-40
 * @parent 物品ID-40
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
 * @param --物品组 41至60--
 * @default 
 *
 * @param 物品ID-41
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-41
 * @parent 物品ID-41
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-41
 * @parent 物品ID-41
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-41
 * @parent 物品ID-41
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-41
 * @parent 物品ID-41
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
  * @param 物品ID-42
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-42
 * @parent 物品ID-42
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-42
 * @parent 物品ID-42
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-42
 * @parent 物品ID-42
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-42
 * @parent 物品ID-42
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
  * @param 物品ID-43
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-43
 * @parent 物品ID-43
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-43
 * @parent 物品ID-43
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-43
 * @parent 物品ID-43
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-43
 * @parent 物品ID-43
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
  * @param 物品ID-44
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
  * @param 物品合成概率-44
 * @parent 物品ID-44
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-44
 * @parent 物品ID-44
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-44
 * @parent 物品ID-44
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-44
 * @parent 物品ID-44
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
  * @param 物品ID-45
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
  * @param 物品合成概率-45
 * @parent 物品ID-45
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-45
 * @parent 物品ID-45
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-45
 * @parent 物品ID-45
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-45
 * @parent 物品ID-45
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-46
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
  * @param 物品合成概率-46
 * @parent 物品ID-46
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-46
 * @parent 物品ID-46
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-46
 * @parent 物品ID-46
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-46
 * @parent 物品ID-46
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-47
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
  * @param 物品合成概率-47
 * @parent 物品ID-47
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-47
 * @parent 物品ID-47
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-47
 * @parent 物品ID-47
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-47
 * @parent 物品ID-47
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-48
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
  * @param 物品合成概率-48
 * @parent 物品ID-48
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-48
 * @parent 物品ID-48
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-48
 * @parent 物品ID-48
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-48
 * @parent 物品ID-48
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-49
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
  * @param 物品合成概率-49
 * @parent 物品ID-49
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-49
 * @parent 物品ID-49
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-49
 * @parent 物品ID-49
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-49
 * @parent 物品ID-49
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-50
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-50
 * @parent 物品ID-50
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-50
 * @parent 物品ID-50
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-50
 * @parent 物品ID-50
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-50
 * @parent 物品ID-50
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-51
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-51
 * @parent 物品ID-51
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-51
 * @parent 物品ID-51
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-51
 * @parent 物品ID-51
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-51
 * @parent 物品ID-51
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-52
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-52
 * @parent 物品ID-52
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-52
 * @parent 物品ID-52
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-52
 * @parent 物品ID-52
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-52
 * @parent 物品ID-52
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-53
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-53
 * @parent 物品ID-53
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-53
 * @parent 物品ID-53
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-53
 * @parent 物品ID-53
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-53
 * @parent 物品ID-53
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-54
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-54
 * @parent 物品ID-54
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-54
 * @parent 物品ID-54
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-54
 * @parent 物品ID-54
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-54
 * @parent 物品ID-54
 * @desc 设置物品熟练度增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-55
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-55
 * @parent 物品ID-55
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-55
 * @parent 物品ID-55
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-55
 * @parent 物品ID-55
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-55
 * @parent 物品ID-55
 * @desc 设置物品熟练增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-56
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-56
 * @parent 物品ID-56
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-56
 * @parent 物品ID-56
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-56
 * @parent 物品ID-56
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-56
 * @parent 物品ID-56
 * @desc 设置物品熟练增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-57
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-57
 * @parent 物品ID-57
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-57
 * @parent 物品ID-57
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-57
 * @parent 物品ID-57
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-57
 * @parent 物品ID-57
 * @desc 设置物品熟练增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-58
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-58
 * @parent 物品ID-58
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-58
 * @parent 物品ID-58
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-58
 * @parent 物品ID-58
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-58
 * @parent 物品ID-58
 * @desc 设置物品熟练增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-59
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-59
 * @parent 物品ID-59
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-59
 * @parent 物品ID-59
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-59
 * @parent 物品ID-59
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-59
 * @parent 物品ID-59
 * @desc 设置物品熟练增加量
 * @type number
 * @default 0  
 *
   * @param 物品ID-60
 * @parent --物品组 41至60--
 * @desc 设置指定的物品ID
 * @type number
 * @default 0  
 *
 * @param 物品合成概率-60
 * @parent 物品ID-60
 * @desc 设置指定的物品合成概率
 * @type number
 * @default 0  
 *
 * @param 升级物品ID-60
 * @parent 物品ID-60
 * @desc 设置升级后物品ID
 * @type number
 * @default 0  
 *
 * @param 升级物品概率-60
 * @parent 物品ID-60
 * @desc 设置升级后物品出现的概率
 * @type number
 * @default 0  
 *
 * @param 物品增加熟练度-60
 * @parent 物品ID-60
 * @desc 设置物品熟练增加量
 * @type number
 * @default 0  
 *
 * @param Introdction
 * @text 介绍
 * @desc 初始介绍（若不填，则没有信息跳出）
 * @default \C[1]这是一个合成系统
 *
 * @param JoinText
 * @text 合成选项
 * @desc 合成显示的文字
 * @default 确认合成
 *
 * @param SelectText
 * @text 选择选项
 * @desc 选择显示的文字
 * @default 选择材料
 *
 * @param ProduceText
 * @text 合成产物
 * @desc 合成显示的文字
 * @default 合成产物：
 *
 * @param ProduceNumber
 * @text 合成产物拥有数
 * @desc 合成显示的文字
 * @default 拥有数：
 *
 * @param SuccessText
 * @text 成功合成
 * @desc 成功显示的文字
 * @default 祝贺，您成功合成了\C[1]
 *
 * @param FailText
 * @text 失败合成
 * @desc 失败显示的文字
 * @default 遗憾，合成失败。
 *
 * @param MaxText
 * @text 物品上限
 * @desc 已经最大数量显示的文字
 * @default 抱歉，您已经拥有了太多\C[1]
 *
 * @param 指定提示语显示开关
 * @parent 
 * @desc  选择系统开关ID (默认140)
 * @default 140
 *
 * @param 升级物品提示语
 * @text 升级物品提示语
 * @desc 升级物品提示语
 * @default 你无意间烹饪出\C[1]
 *
 * @param 合成失败获得物品提示语
 * @text 合成失败获得物品提示语
 * @desc 合成失败获得物品提示语
 * @default \n焦糊的味道飘来，你无意中烹饪出了\C[1]
 *
 * @param 烹饪熟练度
 * @text 烹饪熟练度
 * @desc 烹饪熟练度
 * @default 烹饪熟练度：
 *
  * @param 烹饪等级
 * @text 烹饪等级
 * @desc 烹饪等级
 * @default 烹饪等级：
 *
  * @param 追加成功率
 * @text 烹饪追加成功率
 * @desc 烹饪追加成功率
 * @default 追加成功率：
 *
 * @param 追加产出
 * @text 烹饪追加产数量
 * @desc 烹饪追加产数量
 * @default 追加产出数量：
 *
 * @param LevelNotEnough
 * @text 工作台限制
 * @desc 材料正确切充足，但Level不够（若不填，则没有信息跳出）
 * @default 抱歉，您目前的水准还无法造出\C[1]
 *
 * @param WindowSkin
 * @text 窗口皮肤
 * @desc 0是窗口，1是暗淡，2是透明（该窗口指所有窗口）
 * @default 0
 *
 * @param WindowPosition
 * @text 窗口位置
 * @desc 0是顶部，1是中间，2是底部（该窗口单指介绍、成功、失败的文字显示）
 * @default 1
 *
 * @param SuccessSound
 * @text 成功音效
 * @desc 成功合成音效
 * @default
 * @require 1
 * @dir audio/se/
 * @type file
 *
 * @param FailSound
 * @text 失败音效
 * @desc 失败合成音效
 * @default
 * @require 1
 * @dir audio/se/
 * @type file
 * 
 * @param SuccessAni
 * @text 成功时播放动画
 * @desc 填写你想播放的数据库中的动画编号，0为不播放
 * @type number
 * @default 0
 * 
 * @param FailAni
 * @text 失败时播放动画
 * @desc 填写你想播放的数据库中的动画编号，0为不播放
 * @type number
 * @default 0
 *
 * @param Ani_x
 * @text 动画中心点位置 x
 * @desc 对于非全屏动画，指定动画播放的中心点位置x, 0 为自动屏幕中心
 * @default 0
 *
 * @param Ani_y
 * @text 动画中心点位置 y
 * @desc 对于非全屏动画，指定动画播放的中心点位置y，0 为自动屏幕中心
 * @default 0
 *
 * @param playProgressBar
 * @text 是否显示进度条
 * @desc 开始合成的时候是否显示一个进度条，1=显示；0=不显示
 * @type number
 * @default 0
 *
 * @param pbarfile1
 * @text 进度条图片文件
 * @desc 滚动显示的进度条图片（动画方式连续滚动，所以图像的最左边和最右边要能接上）
 * @default
 * @require 1
 * @dir img/pictures
 * @type file
 *
 * @param pbarspeed
 * @text 进度条前进速度
 * @desc 进度条前进的速度，数字越大速度越快
 * @type number
 * @default 5
 *
 * @param pbarscrollspeed
 * @text 进度条滚动速度
 * @desc 进度条动画滚动的速度，数字越大速度越快，填上负数可以反方向滚动
 * @type number
 * @default 10
 * 
 * @param pbarmaxwidth
 * @text 进度条最大宽度
 * @desc 进度条走到这个宽度算走完
 * @type number
 * @default 500
 *
 * @param pbarheight
 * @text 进度条高度
 * @desc 进度条图片的高度
 * @type number
 * @default 80
 *
 * @param pbarx
 * @text 进度条位置 x
 * @desc 进度条左上角位置 x 
 * @type number
 * @default 600
 *
 * @param pbary
 * @text 进度条位置 y
 * @desc 进度条左上角位置 y
 * @type number
 * @default 490
 * 
 * @param pbarfile2
 * @text 进度条边框图片
 * @desc 滚动显示的进度条的边框图（动画方式为竖向排列每帧）
 * @default
 * @require 1
 * @dir img/pictures
 * @type file
 *
 * @param pbarboxwidth
 * @text 进度条边框宽度
 * @desc 进度条边框宽度
 * @type number
 * @default 500
 *
 * @param pbarboxheight
 * @text 进度条边框高度
 * @desc 进度条边框高度
 * @type number
 * @default 80
 * 
 * @param pbarboxx
 * @text 进度条边框位置 x
 * @desc 进度条左上角位置 x 
 * @type number
 * @default 550
 *
 * @param pbarboxy
 * @text 进度条边框位置 y
 * @desc 进度条左上角位置 y
 * @type number
 * @default 490
 * 
 * @param pbarfile3
 * @text 进度条上方的动画
 * @desc 显示在进度条上方的一个动画图（动画方式为竖向排列每帧）
 * @default
 * @require 1
 * @dir img/pictures
 * @type file
 *
 * @param pbartopx
 * @text 进度条上方的动画位置 x
 * @desc 进度条上方的动画图左上角位置 x 
 * @type number
 * @default 710
 *
 * @param pbartopy
 * @text 进度条上方的动画位置 y
 * @desc 进度条上方的动画图左上角位置 y
 * @type number
 * @default 200
 *
 * @param pbartopheight
 * @text 进度条上方的动画帧高度
 * @desc 进度条上方的动画图图片每帧的高度
 * @type number
 * @default 270
 *
 * @param pbartopwidth
 * @text 进度条上方的动画图片宽度
 * @desc 进度条上方的动画图片宽度
 * @type number
 * @default 270
 * 
 * @requiredAssets data/Composition.json
 *
 * @help
 *修改内容：（鹏程万里、飞天大胖喵）
 *v2.0(2020.03.19)
 *1. 增加合成几率
 *2. 炼制物品时有几率出现更高级产品
 *3. 产出物品随机数量
 *4. 根据熟练度提升，炼制等级增加
 *5. 炼制等级会影响产出物品数量和成功率
 *6. 修改原插件窗口判断逻辑，使用起来更加方便
 *7. 没有增加配置接口，请自行在JS中修改
 *v2.1(2020.03.20)
 *1. 增加合成进度条动画
 *2. 增加进度条外框动画
 *3. 增加合成失败扣除所有材料
 *4. 增加合成失败有几率给特殊物品
 *v2.2(2020.03.21)
 *1. 所有窗口统一层级，可以直接选择材料放入格子，也可选择格子在放入材料
 *2. 增加鼠标右键消除格子内物品功能（键盘操作不变，还需要选择材料框最底层空白来取消格子物品）
 *3. 额外增加合成动画显示
 *4. 加宽九宫格格子宽度
 *5. 炼丹成功和失败后播放指定动画
 *v2.3(2020.05.12)
 *1. 配置更多可单独炼制物品数量
 *2. 修复炼丹等级显示错误BUG
 *3. 修复熟练度增加错误BUG
 *4. 修复炼丹成功失败物品列表刷新错误BUG
 *5. 增加熟练度等级、炼制失败概率、炼制失败物品等配置接口
 * ！注意，以防合成配方参数设置丢失
 * （建议备份js/plugins.js文件，该文件保存的均为各种参数设置。）
 *
 * 进入合成界面的插件命令是Composition Level
 * 比如Composition 1
 * 则表示以当前Level为1进入
 *
 * 参数部分应该没啥问题吧。
 * 其中介绍、成功失败的文字和游戏内物品描述显示一样
 * 可以用\C等调整字颜色大小。
 *
 * maxNumber是该物品最大数量，不填默认是系统的物品数量最大
 *
 * level项，如果非0，则必须得在限制条件下才能合成。
 * 形象化理解，level0，手工制作。level1，工作台制作。level2，熔炉制作。
 * 手工制作，随时可以，工作台产物在非工作台情况下无法达成。
 *
 * 产物以及9个材料可以选物品、武器、装备，但仅能选一项，多选则按顺序选取第一项。
 * 9个材料依次对应第一行1,2,3,第二行4,5,6,第三行7,8,9
 *
 * 对配方的判断参照MC,即满足位置关系:
 * 比如例子中配方前两个即九宫格第一行前两格有物品
 * 那么只需要3号物品在1号物品右边一格,就能满足配方要求,成功合成。
 * 
 */
/*~struct~Recipe:
 * @param name
 * @text 配方名字
 * @desc 可不写，仅提供自己设置参数时阅览
 * @default 
 *
 * @param level
 * @text 制作要求
 * @desc 默认为0，可以在任何情况下合成，其余数字均只能再该数字生效时，有权生成该物品。
 * @type Numbers
 * @default 0
 *
 * @param maxNumber
 * @text 上限数量
 * @desc 仅为合成时候生效的限制数量。0表示不限制(则按系统默认最大数量判断)
 * @type Numbers
 * @default 0
 *
 * @param item0
 * @text 产物
 * @desc 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default
 *
 * @param item1
 * @text 材料1
 * @desc 九宫格第一排第一列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default
 * 
 * @param item2
 * @text 材料2
 * @desc 九宫格第一排第二列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 * 
 * @param item3
 * @text 材料3
 * @desc 九宫格第一排第三列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 * 
 * @param item4
 * @text 材料4
 * @desc 九宫格第二排第一列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 * 
 * @param item5
 * @text 材料5
 * @desc 九宫格第二排第二列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 *
 * @param item6
 * @text 材料6
 * @desc 九宫格第二排第三列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 * 
 * @param item7
 * @text 材料7
 * @desc 九宫格第三排第一列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 * 
 * @param item8
 * @text 材料8
 * @desc 九宫格第三排第二列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 * 
 * @param item9
 * @text 材料9
 * @desc 九宫格第三排第三列
 * 物品、武器、装备，三种里仅能选择一项，按顺序生效
 * @type struct<Item>
 * @default 
 */
/*~struct~Item:
 * @param item
 * @text 物品
 * @type item
 * @parent Object Selectors
 *
 * @param weapon
 * @text 武器
 * @type weapon
 * @parent Object Selectors
 *
 * @param armor
 * @text 装备
 * @type armor
 * @parent Object Selectors
 */
var Imported = Imported || {};
Imported.KJ_Composition = true;
// Parameter Variables
var KJ = KJ || {};
KJ.Composition = KJ.Composition || {};
KJ.Composition.Parameters = PluginManager.parameters('KJ_Composition');
KJ.Composition.Param = KJ.Composition.Param || {};
KJ.Composition.Param.Introdction = String(KJ.Composition.Parameters['Introdction']);
KJ.Composition.Param.JoinText = String(KJ.Composition.Parameters['JoinText']);
KJ.Composition.Param.SelectText = String(KJ.Composition.Parameters['SelectText']);
KJ.Composition.Param.ProduceText = String(KJ.Composition.Parameters['ProduceText']);
KJ.Composition.Param.ProduceNumber = String(KJ.Composition.Parameters['ProduceNumber']);
KJ.Composition.Param.SuccessText = String(KJ.Composition.Parameters['SuccessText']);
KJ.Composition.Param.FailText = String(KJ.Composition.Parameters['FailText']);
KJ.Composition.Param.MaxText = String(KJ.Composition.Parameters['MaxText']);
KJ.Composition.Param.LevelNotEnough = String(KJ.Composition.Parameters['LevelNotEnough']);
KJ.Composition.Param.SuccessSound = String(KJ.Composition.Parameters['SuccessSound']);
KJ.Composition.Param.FailSound = String(KJ.Composition.Parameters['FailSound']);
KJ.Composition.Param.WindowSkin = parseInt(KJ.Composition.Parameters['WindowSkin']) || 0;
KJ.Composition.Param.WindowPosition = parseInt(KJ.Composition.Parameters['WindowPosition']) || 1;
KJ.Composition.Param.SuccessAni = String(KJ.Composition.Parameters['SuccessAni']);
KJ.Composition.Param.FailAni = String(KJ.Composition.Parameters['FailAni']);
KJ.Composition.Param.Ani_x = Number(KJ.Composition.Parameters['Ani_x']) || 0;
KJ.Composition.Param.Ani_y = Number(KJ.Composition.Parameters['Ani_y']) || 0;
KJ.Composition.Param.playProgressBar = parseInt(KJ.Composition.Parameters['playProgressBar']) || 0;
KJ.Composition.Param.pBarFile1 = String(KJ.Composition.Parameters['pbarfile1']);
KJ.Composition.Param.pBarFile2 = String(KJ.Composition.Parameters['pbarfile2']);
KJ.Composition.Param.pBarFile3 = String(KJ.Composition.Parameters['pbarfile3']);
KJ.Composition.Param.pBarHeight = parseInt(KJ.Composition.Parameters['pbarheight']) || 80;
KJ.Composition.Param.pBarMaxWidth = parseInt(KJ.Composition.Parameters['pbarmaxwidth']) || 80;
KJ.Composition.Param.pBarSpeed = parseInt(KJ.Composition.Parameters['pbarspeed']) || 0;
KJ.Composition.Param.pBarX = parseInt(KJ.Composition.Parameters['pbarx']) || 0;
KJ.Composition.Param.pBarY = parseInt(KJ.Composition.Parameters['pbary']) || 0;
KJ.Composition.Param.pBarTopX = parseInt(KJ.Composition.Parameters['pbartopx']) || 0;
KJ.Composition.Param.pBarTopY = parseInt(KJ.Composition.Parameters['pbartopy']) || 0;
KJ.Composition.Param.pBarTopHeight = parseInt(KJ.Composition.Parameters['pbartopheight']) || 0;
KJ.Composition.Param.pBarTopWidth = parseInt(KJ.Composition.Parameters['pbartopwidth']) || 0;
KJ.Composition.Param.pBarScrollSpeed = parseInt(KJ.Composition.Parameters['pbarscrollspeed']) || 10;
KJ.Composition.Param.pBarBoxX = parseInt(KJ.Composition.Parameters['pbarboxx']) || 0;
KJ.Composition.Param.pBarBoxY = parseInt(KJ.Composition.Parameters['pbarboxy']) || 0;
KJ.Composition.Param.pBarBoxHeight = parseInt(KJ.Composition.Parameters['pbarboxheight']) || 0;
KJ.Composition.Param.pBarBoxWidth = parseInt(KJ.Composition.Parameters['pbarboxwidth']) || 0;
KJ.Composition.Param.pBarScrollSpeed = parseInt(KJ.Composition.Parameters['pbarscrollspeed']) || 10;
KJ.Composition.Param.Success_rate = Number(KJ.Composition.Parameters['成功概率']) || 100;
KJ.Composition.Param.liandan = Number(KJ.Composition.Parameters['炼丹等级指定变量']) || 146;
KJ.Composition.Param.liandan_1 = Number(KJ.Composition.Parameters['炼丹熟练度指定变量']) || 147;
KJ.Composition.Param.fail_item = Number(KJ.Composition.Parameters['炼丹失败产物']) || 1;
KJ.Composition.Param.fail_item_1 = Number(KJ.Composition.Parameters['炼丹失败产出概率']) || 100;
KJ.Composition.Param.level_1 = Number(KJ.Composition.Parameters['炼丹一级熟练度']) || 100;
KJ.Composition.Param.level_2 = Number(KJ.Composition.Parameters['炼丹二级熟练度']) || 200;
KJ.Composition.Param.level_3 = Number(KJ.Composition.Parameters['炼丹三级熟练度']) || 300;
KJ.Composition.Param.level_4 = Number(KJ.Composition.Parameters['炼丹四级熟练度']) || 400;
KJ.Composition.Param.level_5 = Number(KJ.Composition.Parameters['炼丹五级熟练度']) || 500;
KJ.Composition.Param.Text1 = String(KJ.Composition.Parameters['升级物品提示语']);
KJ.Composition.Param.Text2 = String(KJ.Composition.Parameters['合成失败获得物品提示语']);
KJ.Composition.Param.Text3 = String(KJ.Composition.Parameters['烹饪熟练度']);
KJ.Composition.Param.Text4 = String(KJ.Composition.Parameters['烹饪等级']);
KJ.Composition.Param.Text5 = String(KJ.Composition.Parameters['追加成功率']);
KJ.Composition.Param.Text6 = String(KJ.Composition.Parameters['追加产出']);
KJ.Composition.Param.Lshow = Number(KJ.Composition.Parameters['指定提示语显示开关']) || 140;

KJ.Composition.Param.Recipes = eval(KJ.Composition.Parameters['Recipes']) || [];
KJ.Composition.liandan_zongshu = 40;//指定物品总数
KJ.Composition.liandan_ID = {};//指定物品ID
KJ.Composition.liandan_gailv = {};//指定物品合成概率
KJ.Composition.liandan_shengji = {};//指定升级物品ID
KJ.Composition.liandan_shengji_gailv = {};//指定升级物品合成概率
KJ.Composition.liandan_wupin_shuliandu = {};//指定物品增加熟练度
for (KJ.Composition.i = 1; KJ.Composition.i <= KJ.Composition.liandan_zongshu ; ++KJ.Composition.i) {
    KJ.Composition.line = "Number(KJ.Composition.Parameters['物品ID-" + KJ.Composition.i + "'] || 0)";
    KJ.Composition.liandan_ID[KJ.Composition.i] = eval(KJ.Composition.line);
    KJ.Composition.line = "Number(KJ.Composition.Parameters['物品合成概率-" + KJ.Composition.i + "'] || 0)";
    KJ.Composition.liandan_gailv[KJ.Composition.i] = eval(KJ.Composition.line);
    KJ.Composition.line = "Number(KJ.Composition.Parameters['升级物品ID-" + KJ.Composition.i + "'] || 0)";
    KJ.Composition.liandan_shengji[KJ.Composition.i] = eval(KJ.Composition.line);
    KJ.Composition.line = "Number(KJ.Composition.Parameters['升级物品概率-" + KJ.Composition.i + "'] || 0)";
    KJ.Composition.liandan_shengji_gailv[KJ.Composition.i] = eval(KJ.Composition.line);
    KJ.Composition.line = "Number(KJ.Composition.Parameters['物品增加熟练度-" + KJ.Composition.i + "'] || 0)";
    KJ.Composition.liandan_wupin_shuliandu[KJ.Composition.i] = eval(KJ.Composition.line);
};
KJ.Composition.Recipes = [];
KJ.Composition.Level = 0;




DataManager.loadKJ_CompositionData = function () {
	for(var i = 0; i < KJ.Composition.Param.Recipes.length; i++){
		var recipe = JSON.parse(KJ.Composition.Param.Recipes[i]);
		var items = ["item", "weapon", "armor"];
		var method = {};
		var flag = true;
		var sum = -1;
		method.maxNumber = parseInt(recipe.maxNumber) || 0;
		method.level = parseInt(recipe.level) || 0;
		method.recipe = [];
		var item, type, index;
		for(var j = 0; j < 10; j++){
			item = recipe["item" + j];
			if(item){
				item = JSON.parse(item);
				for(var k = 0; k < 3; k++){
					type = items[k];
					if(item[type]){
						index = parseInt(item[type]);
						if(j){
							method.recipe.push([index, type]);
						}
						else{
							method.produce = [index, type];
						}
						sum++;
						break;
					}
					else if(k == 2){
						if(j){
							method.recipe.push([0, null]);
						}
						else{
							flag = false;
						}
					}
				}	
			}
			else{
				if(j){
					method.recipe.push([0, null]);
				}
				else{
					flag = false;
				}
			}
		}
		if(flag && sum){
			method.count = sum;
			KJ.Composition.Recipes.push(method);
		}
	}
};
KJ.Composition.DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;
DataManager.isDatabaseLoaded = function() {
	if (!KJ.Composition.DataManager_isDatabaseLoaded.call(this)) return false;
	this.loadKJ_CompositionData();
	return true;
};
KJ.Composition.Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args){
	KJ.Composition.Game_Interpreter_pluginCommand.call(this, command, args);
	if (command === 'Composition') {
	    KJ.Composition.Level = parseInt(args[0]) || 0;
	   
		SceneManager.push(Scene_Composition);
	}
};

//Scene
var _Scene_Composition = null;

function Scene_Composition() {
    this.initialize.apply(this, arguments);
}
Scene_Composition.prototype = Object.create(Scene_MenuBase.prototype);
Scene_Composition.prototype.constructor = Scene_Composition;
Scene_Composition.prototype.initialize = function() {
    Scene_MenuBase.prototype.initialize.call(this);
	this._data = Array(9);
	this._success = {"name":KJ.Composition.Param.SuccessSound,"pan":0,"pitch":100,"volume":90};
	this._fail = {"name":KJ.Composition.Param.FailSound,"pan":0,"pitch":100,"volume":90};
	this._index = 0;
	this._playPBar = KJ.Composition.Param.playProgressBar ;//是否要显示进度条
	this._showprogressbar = 0;  //判断是正在显示进度条的开关(不要改)
	this._progressbar_maxwidth = KJ.Composition.Param.pBarMaxWidth;  //进度条最大宽度
	this._progressbarspeed = KJ.Composition.Param.pBarSpeed;  //进度条每次增加的宽度，也就是速度
	this._currentpw = 0;
	this._playAnimationId = KJ.Composition.Param.SuccessAni;  //当成功时要播放的动画ID（数据库中动画的ID）为0不播放
	this._playFailAnimationId = KJ.Composition.Param.FailAni; //当失败时要播放的动画ID（数据库中动画的ID）为0不播放
	this._waitPlayAni = 0;
	_Scene_Composition = this
};

Scene_Composition.prototype.create = function() {
    Scene_MenuBase.prototype.create.call(this);
	this.createHelpWindow();
	this.createBoxWindow();
	this.createItemWindow();
	this.createOptionWindow();
	this.createMiniWindow();
	this.createprogressbar();   //*加载进度条
	this.createMyani(); //加载动画图层
	if (KJ.Composition.Param.Ani_x){
		this._myAnimation.x =  KJ.Composition.Param.Ani_x;  //针对非全屏动画的中心点位置x
	}
	if (KJ.Composition.Param.Ani_y){
		this._myAnimation.y = KJ.Composition.Param.Ani_y; //针对非全屏动画的中心点位置y
	}
	this._optionWindow.setBackgroundType(KJ.Composition.Param.WindowSkin);
	this._boxWindow.setBackgroundType(KJ.Composition.Param.WindowSkin);
	this._helpWindow.setBackgroundType(KJ.Composition.Param.WindowSkin);
	this._itemWindow.setBackgroundType(KJ.Composition.Param.WindowSkin);
};
Scene_Composition.prototype.start = function() {
    Scene_MenuBase.prototype.start.call(this);
};

/*进度条*/
Scene_Composition.prototype.createprogressbar = function() {
	this.progressbar = new TilingSprite();
	this.progressbarbox = new TilingSprite();
	this.progressbartop = new TilingSprite();
	this.progressbarbox2 = new TilingSprite();
	this.progressbar.bitmap =ImageManager.loadPicture(KJ.Composition.Param.pBarFile1);
	this.progressbarbox.bitmap = ImageManager.loadPicture(KJ.Composition.Param.pBarFile2);
	this.progressbartop.bitmap = ImageManager.loadPicture(KJ.Composition.Param.pBarFile3);
	// this.progressbarbox2.bitmap = ImageManager.loadPicture('progressbarbox');
	var pw = 0;  //进度条初始宽度 （写死不要改）
	var ph = KJ.Composition.Param.pBarHeight; //你的进度条图片的高度
	var x = KJ.Composition.Param.pBarX;  //进度条显示的位置x
	var y = KJ.Composition.Param.pBarY;   //进度条显示的位置y
	//this.progressbar.opacity = 100;   //进度条透明度
	this.addChild(this.progressbar);
	this.addChild(this.progressbarbox);
	this.addChild(this.progressbartop);
	this.addChild(this.progressbarbox2);
	this.progressbar.move(x,y,pw,ph);

	this.progressbarbox.move(KJ.Composition.Param.pBarBoxX,
				KJ.Composition.Param.pBarBoxY,pw,KJ.Composition.Param.pBarBoxHeight );
	this.progressbarbox.origin.y = 0;

	this.progressbartop.move(KJ.Composition.Param.pBarTopX, 
			KJ.Composition.Param.pBarTopY, pw , KJ.Composition.Param.pBarTopHeight);
	this.progressbartop.origin.y = 0;

}

Scene_Composition.prototype.update = function() {
	Scene_MenuBase.prototype.update.call(this);
	if (this._showprogressbar > 0){
	    this.progressbarbox.origin.y += KJ.Composition.Param.pBarHeight; //边框动画，边框图片的高度。
	    this.progressbartop.origin.y += KJ.Composition.Param.pBarTopWidth; //炼丹炉动画，炼丹炉图片的高度。
	    this.progressbarbox2.origin.y += KJ.Composition.Param.pBarHeight;//边框动画，边框图片的高度。
		this.progressbar.origin.x += KJ.Composition.Param.pBarScrollSpeed;//进度条滚动速度
		this._currentpw += this._progressbarspeed;
		if ( this._currentpw > this._progressbar_maxwidth) {
			this.progressbar.width = this._progressbar_maxwidth;
		}else{
			this.progressbar.width = this._currentpw;	
		}
		if (this._currentpw >= this._progressbar_maxwidth +200 ){  //判断进度条是否走完了，走完就触发合成事件
			this.progressbar.width = 0;
			this.progressbarbox.width = 0;
			this.progressbartop.width = 0;
			this.progressbarbox2.width = 0;
			this._currentpw = 0;
			this._showprogressbar = 0;
			this.onJoinOk();  //if (this._myAnimation.isAnimationPlaying()){return;}  //如果有动画正在播放
		}
	}
	if (this._waitPlayAni >0 ){
		if (!this._myAnimation.isAnimationPlaying()){
			this._waitPlayAni = 0
			this._boxWindow.activate();
		}
	}
}

Scene_Composition.prototype.createHelpWindow = function() {
    this._helpWindow = new Window_Help(2);
    this.addWindow(this._helpWindow);
};

Scene_Composition.prototype.createBoxWindow = function() {
	var x = Graphics.boxWidth * 0.3;
	var y = this._helpWindow.y + this._helpWindow.height;
	var width = Graphics.boxWidth * 0.7;
	var height = Graphics.boxHeight * 0.8 - y;
    this._boxWindow = new Window_JoinBox(x, y, width, height);
    this._boxWindow.setHandler('ok',     this.onBoxOk.bind(this));
    this._boxWindow.setHandler('cancel', this.onBoxCancel.bind(this));
    this.addWindow(this._boxWindow);
	// this._boxWindow.setHelpWindow(this._helpWindow);
	this._boxWindow.setData(this._data);
};
Scene_Composition.prototype.onBoxOk = function() {
	if ( this._itemWindow._lastIndex <0){this._itemWindow._lastIndex = 0};
	if (this._index !== 9 ){
		this._boxWindow.deactivate();
		this._itemWindow.activate();
		this._itemWindow.selectLast();
	}else{
		var data = [];
		var sum = 0;
		for(var i = 0; i < 9; i++){
			var item = this._data[i];
			var id = item ? item.id || 0 : 0;
			var type = this.judgeType(item);
			data.push([id, type]);
			if(type){sum++;}
		}
		if(sum){
			this._boxWindow.deactivate();
			if (this._playPBar == 1){
				this.progressbar.width = 0;
				this.progressbarbox.width = KJ.Composition.Param.pBarBoxWidth;
				this.progressbartop.width = KJ.Composition.Param.pBarTopWidth;
				this._currentpw = 0;
				this._showprogressbar = 1;	 //点击了“合成”按钮，开始显示进度条
			}else{
				this.onJoinOk();
			}
		}else{
			this._helpWindow.setText("没有放入任何材料！");
			this._boxWindow.activate();
		}
	}
};

Scene_Composition.prototype.onBoxCancel = function() {
	for(var i = 0; i < 9; i++){
		var item = this._data[i];
		$gameParty.gainItem(item, 1);
	}
	this.popScene();
};
Scene_Composition.prototype.createItemWindow = function() {
	var x = 0;
    var y = this._helpWindow.y + this._helpWindow.height;
	var width = this._boxWindow.x;
	var height = Graphics.boxHeight - y;
    this._itemWindow = new Window_CompositionItem(x, y, width, height);
    this._itemWindow.setHelpWindow(this._helpWindow);
    this._itemWindow.setHandler('ok',     this.onItemOk.bind(this));
    this._itemWindow.setHandler('cancel', this.onItemCancel.bind(this));
    this.addWindow(this._itemWindow);
};
Scene_Composition.prototype.onItemOk = function(){
	if (this._index >=9 ){
		this._itemWindow.activate();
		return;
	};
	var item = this._itemWindow.item();
	if(item){
		$gameParty.loseItem(item, 1);
	}
	var lastItem = this._data[this._index];
	if(lastItem){
		$gameParty.gainItem(lastItem, 1);
	}
	this._data[this._index] = item;

	this._itemWindow._lastIndex = this._itemWindow._index;
	this._itemWindow.refresh();
	this._itemWindow.deactivate();
	this._itemWindow.deselect();
	this._boxWindow.activate();
	this._boxWindow.refresh();
};
Scene_Composition.prototype.onItemCancel = function() {
	this._itemWindow.deactivate();
	this._itemWindow.deselect();
    this._boxWindow.activate();
};
Scene_Composition.prototype.createOptionWindow = function () {

	var x = this._boxWindow.x;
	var width = this._boxWindow.width;
	var height = Graphics.boxHeight - this._boxWindow.height - this._boxWindow.y;
	var y = Graphics.boxHeight - height;
    this._optionWindow = new Window_Composition(x, y, width, height);
    this.addWindow(this._optionWindow);
};
Scene_Composition.prototype.onSelect = function() {
	this._itemWindow.activate();
	this._itemWindow.select(0);
	this._optionWindow.deactivate();
	this._optionWindow.deselect();
};

Scene_Composition.prototype.onJoinOk = function() {
	var data = [];
	var sum = 0;
	for(var i = 0; i < 9; i++){
		var item = this._data[i];
		var id = item ? item.id || 0 : 0;
		var type = this.judgeType(item);
		data.push([id, type]);
		if(type){
			sum++;
		}
	}
	if(sum){
		var moveX = this.getMoveX(data);
		var moveY = this.getMoveY(data);
		for(var i = 0; i < KJ.Composition.Recipes.length; i++){
			var method = KJ.Composition.Recipes[i];
			if(method.count != sum)
				continue;
			var recipe = method.recipe;
			if(this.judgeCorrect(data, recipe, moveX, moveY)){
			    this.successJoin(method.produce, method.maxNumber, method.level);
			    
				return;
			}
		}
	}else{

	}

	this.failJoin();
};
Scene_Composition.prototype.successJoin = function(result, maxNumber, level){
	var item;
	switch(result[1]){
	    case "item": item = $dataItems[result[0]];break;
		case "weapon": item = $dataWeapons[result[0]];break;
		case "armor": item = $dataArmors[result[0]];break;
		default:break;
	}
	if(level){
	    if (level != KJ.Composition.Level) {

			if(KJ.Composition.Param.LevelNotEnough){
				this._helpWindow.setText(KJ.Composition.Param.LevelNotEnough + item.name);
				this._boxWindow.activate();
				return;
			}
		}
	}	
	if(!maxNumber){
		maxNumber = $gameParty.maxItems(item);
	}
	var numbers = $gameParty.numItems(item);
	if(numbers >= maxNumber){
		AudioManager.playSe(this._fail);
		this._helpWindow.setText(KJ.Composition.Param.MaxText + item.name);
		this._boxWindow.activate();
		return;
	}
	var gl = Math.floor(Math.random() * (100 - 1) + 1);
	var ldzj = Number($gameVariables.value(KJ.Composition.Param.liandan));
	var ld1 = KJ.Composition.Param.Success_rate + ldzj * 10;
	var jl = 0;
	var teshu = '';
	var gl3 = 0;
	var gl2 = Math.floor(Math.random() * (100 - 1) + 1);
    ////一
	for (var i = 1; i <= KJ.Composition.liandan_zongshu; i++) {
	    if (item.id == KJ.Composition.liandan_ID[i]) {
	        ld1 = KJ.Composition.liandan_gailv[i] + ldzj * 10
	        gl3 = KJ.Composition.liandan_wupin_shuliandu[i];
	        if (gl2 <= KJ.Composition.liandan_shengji_gailv[i]) {
	            var jl = KJ.Composition.liandan_shengji[i];
	            teshu = KJ.Composition.Param.Text1 + $dataItems[jl].name;
	            
	        }
	        else { teshu = ''; }
	        break;
	    }
	}
	
	if (gl >= ld1) {
	    AudioManager.playSe(this._fail);
	    
	    if (gl2 <= KJ.Composition.Param.fail_item_1) {
	       var jl = KJ.Composition.Param.fail_item;
	       teshu = KJ.Composition.Param.Text2 + $dataItems[jl].name;
	       $gameParty.gainItem($dataItems[jl], 1);
	      
	   } else { teshu = ''; }

	    this._helpWindow.setText("\\C[10]" + "烹饪" + "\\C[14]"+ item.name + "\\C[10]" + "失败,你的材料全部损毁了." + "\\C[10]"+ teshu );
	    this._optionWindow.drawProduce(item, numbers);
	    this.afterSucess();
	    this._itemWindow.refresh();
	   
	    if (this._playAnimationId > 0){
	        this.playMyani(this._playFailAnimationId);
	   	}else{
	   		this._boxWindow.activate();
	   	}
	}else {
	    var gl1;
	    gl1 = 1 + $gameVariables.value(KJ.Composition.Param.liandan);
	    var ldsld = Number($gameVariables.value(KJ.Composition.Param.liandan_1)) + gl1 + gl3;
	    if (ldsld <= KJ.Composition.Param.level_1) { $gameVariables.setValue(KJ.Composition.Param.liandan, 0); }
	    else
	    {
	        if (ldsld <= KJ.Composition.Param.level_2)
	        { $gameVariables.setValue(KJ.Composition.Param.liandan, 1); }
	        else {
	            if (ldsld <= KJ.Composition.Param.level_3)
	            { $gameVariables.setValue(KJ.Composition.Param.liandan, 2); }
	            else
	            {
	                if (ldsld <= KJ.Composition.Param.level_4)
	                { $gameVariables.setValue(KJ.Composition.Param.liandan, 3); }
	                else
	                {
	                    if (ldsld <= KJ.Composition.Param.level_5)
	                    { $gameVariables.setValue(KJ.Composition.Param.liandan, 4); }
	                    else
	                    { $gameVariables.setValue(KJ.Composition.Param.liandan, 5); }
	                }
	            }
	        }
	    }
	    $gameVariables.setValue(KJ.Composition.Param.liandan_1, ldsld);
	    if (jl > 0) { $gameParty.gainItem($dataItems[jl], 1); };
	    $gameParty.gainItem(item, gl1);
	    numbers += gl1;
	   
	    this.afterSucess();
	    this._itemWindow.refresh();
	    AudioManager.playSe(this._success);
	    if ($gameSwitches.value(KJ.Composition.Param.Lshow)) { this._helpWindow.setText(KJ.Composition.Param.SuccessText + item.name + ' X ' + gl1 + '  ' + "\\C[2]" + teshu + "\\C[0]" + '\n' + KJ.Composition.Param.Text3 + "\\C[14]" + ldsld + "\\C[0]" + KJ.Composition.Param.Text4 + "\\C[14]" + $gameVariables.value(KJ.Composition.Param.liandan) + "\\C[0]" + KJ.Composition.Param.Text5 + "\\C[14]" + $gameVariables.value(KJ.Composition.Param.liandan) + "0%" + "\\C[0]" + KJ.Composition.Param.Text6 + "\\C[14]" + $gameVariables.value(KJ.Composition.Param.liandan)); }
	    else
	    { this._helpWindow.setText(KJ.Composition.Param.SuccessText + item.name + ' X ' + gl1 + '  ' + "\\C[2]" + teshu) };
	   
	    this._optionWindow.drawProduce(item, numbers);
	    if (this._playAnimationId > 0){
	    	this.playMyani();
	   	}else{
	   		this._boxWindow.activate();
	   	}
	}
};
Scene_Composition.prototype.afterSucess = function(){
	var i;
	for(i = 0; i < 9; i++){
		var item = this._data[i];
		if(item){
			if($gameParty.hasItem(item)){
				$gameParty.loseItem(item, 1);
			}
			else{
				break;
			}	
		}
	}
	if(i != 9){
		i--;
		for(; i >= 0; i--){
			var item = this._data[i];
			if(item){
				$gameParty.gainItem(item, 1);
			}
		}
	 	this._data = Array(9);
		this._boxWindow.setData(this._data);
	}
};

Scene_Composition.prototype.failJoin = function(){
	AudioManager.playSe(this._fail);
	this._optionWindow.drawProduce();
	this._helpWindow.setText(KJ.Composition.Param.FailText);
    if (this._playFailAnimationId > 0){
    	this.playMyani(this._playFailAnimationId);
   	}else{
   		this._boxWindow.activate();
   	}
};

Scene_Composition.prototype.getMoveX = function(data){
	var moveX = [0];
	if(!data[0][0] && !data[3][0] && !data[6][0]){
		moveX.push(-1);
		if(!data[1][0] && !data[4][0] && !data[7][0]){
			moveX.push(-2);
		}
	}
	if(!data[2][0] && !data[5][0] && !data[8][0]){
		moveX.push(1);
		if(!data[1][0] && !data[4][0] && !data[7][0]){
			moveX.push(2);
		}
	}
	return moveX;
};
Scene_Composition.prototype.getMoveY = function(data){
	var moveY = [0];
	if(!data[0][0] && !data[1][0] && !data[2][0]){
		moveY.push(-1);
		if(!data[3][0] && !data[4][0] && !data[5][0]){
			moveY.push(-2);
		}
	}
	if(!data[6][0] && !data[7][0] && !data[8][0]){
		moveY.push(1);
		if(!data[3][0] && !data[4][0] && !data[5][0]){
			moveY.push(2);
		}
	}
	return moveY;
};

Scene_Composition.prototype.judgeCorrect = function(data, recipe, moveX, moveY) {
	for(var x = 0; x < moveX.length; x++){
		for(var y = 0; y < moveY.length; y++){
			var change = moveX[x] + 3 * moveY[y];
			var start = Math.max(0, - change);
			var end = Math.min(9, 9 - change);
			var i;
			for(i = start; i < end; i++){
				if(data[i][0] || recipe[i + change][0]){
					if(data[i][0] != recipe[i + change][0])
						break;
					if(data[i][1] != recipe[i + change][1])
						break;
				}
			}
			if(i == end){
				return true;
			}
		}
	}
	return false
};
Scene_Composition.prototype.judgeType = function(item) {
    if (!item) {
        return null;
    } else if (DataManager.isItem(item)) {
        return "item";
    } else if (DataManager.isWeapon(item)) {
        return "weapon";
    } else if (DataManager.isArmor(item)) {
        return "armor";
    } else {
        return null;
    }
};
Scene_Composition.prototype.onCancel = function() {
	this._optionWindow.deactivate();
	this._optionWindow.deselect();
	this._boxWindow.select(this._index);
	this._boxWindow.activate();
};
/* 显示动画 */
// Show Animation
Scene_Composition.prototype.show_Ani = function(aniId,iswait){
	Game_CharacterBase.prototype.requestAnimation(aniId);

};



//Window
function Window_Composition() {
    this.initialize.apply(this, arguments);
}
Window_Composition.prototype = Object.create(Window_Help.prototype);
Window_Composition.prototype.constructor = Window_Composition;
Window_Composition.prototype.initialize = function(x, y, width, height) {
	Window_Base.prototype.initialize.call(this, x, y, width, height);
	this.drawText(KJ.Composition.Param.ProduceText, 0, 0,200); //, this.itemWidth() / 2);
	this.drawText(KJ.Composition.Param.ProduceNumber, 0, this.itemHeight(), 200);
};

Window_Composition.prototype.itemHeight = function() {
    return Math.floor((this.height - this.padding * 2 +
                       this.spacing()) / 2 - this.spacing());
};
Window_Composition.prototype.spacing = function() {
    return 8;
};

Window_Composition.prototype.itemWidth = function() {
    return 300;
};

Window_Composition.prototype.drawProduce = function(item, numbers){
	var iconBoxWidth = Window_Base._iconWidth + 4;
    var width = this.itemWidth() / 2;
    var height = this.itemHeight();
	var x = width;
    var y = 0;
	this.contents.clearRect(x, y, width*2, height);
	this.contents.clearRect(x, y+height, width, height);
	if(item){
		this.drawIcon(item.iconIndex, x, y);
		this.drawText(item.name, x + iconBoxWidth, y, width);
		this.drawText(numbers, x+5, y + height, width);
	}
};

Window_Composition.prototype.refreshprogressbar = function() {

};
/*--------------------------------------------------------------------------*/
/* 9宫格选择窗口 */
/*--------------------------------------------------------------------------*/
function Window_JoinBox() {
    this.initialize.apply(this, arguments);
}
Window_JoinBox.prototype = Object.create(Window_Selectable.prototype);
Window_JoinBox.prototype.constructor = Window_Selectable;
Window_JoinBox.prototype.initialize = function(x, y, width, height) {
    Window_Selectable.prototype.initialize.call(this, x, y, width, height);
    
    this.select(0);
    this.activate();
};
Window_JoinBox.prototype.maxCols = function() {
    return 3;
};
Window_JoinBox.prototype.maxItems = function() {
    return 10;
};
Window_JoinBox.prototype.itemHeight = function() {
    return Math.floor((this.height - this.padding * 2 +
                       this.spacing()) / (this.maxRows()-1) - this.spacing());
};

Window_JoinBox.prototype.itemRect = function(index) {
    var rect = new Rectangle();
    var maxCols = this.maxCols();
    rect.width = this.itemWidth() * 0.7;
    if (index <9){
	    rect.height = this.itemHeight() * 0.7;
	    rect.x = index % maxCols * (rect.width + this.spacing()) - this._scrollX;
	    rect.y = Math.floor(index / maxCols) * (rect.height + this.spacing()) - this._scrollY;
		rect.x += (this.itemWidth() * 0.25);
		rect.y += (this.itemHeight() * 0.45);
	}else{
		rect.height =  40;
		rect.width = 140;
	    rect.x = ( this._width - rect.width ) / 2 - this._padding;
	    rect.y = this._height - rect.height * 2;
    }
    return rect;
};
Window_JoinBox.prototype.itemWidth = function () {
    return Math.floor(this.width / this.maxCols() + this.spacing() * 2);
};
Window_JoinBox.prototype.maxPageRows = function() {
    return 4;
};

Window_JoinBox.prototype.setData = function(data) {
    this._data = data;
	this.refresh();
};
Window_JoinBox.prototype.updateHelp = function() {
	if(this._data){
		this.setHelpWindowItem(this._data[this._index]);
	}
};

Window_JoinBox.prototype.drawItem = function(index) {
	var item = this._data[index];
	var rect = this.itemRect(index);
	if (index<9){
		this.contents.paintOpacity = 150;
		this.contents.gradientFillRect(rect.x, rect.y, rect.width, rect.height, '#444444', '#666666');
		this.contents.paintOpacity = 255;
		if(item){
			var iconBoxWidth = Window_Base._iconWidth + 4;
			var ystart = (rect.height - Window_Base._iconHeight - this.lineHeight()) / 2;
			var y1 = rect.y + ystart;
			var y2 = y1 + Window_Base._iconHeight;
			var x1 = rect.x + (rect.width - iconBoxWidth) / 2
	        this.resetTextColor();
	        this.drawIcon(item.iconIndex, rect.x + (rect.width - iconBoxWidth) / 2, y1);
	        this.drawText(item.name, rect.x, y2, rect.width, 'center');
		 }
	}else{
		this.drawText(KJ.Composition.Param.JoinText, rect.x, rect.y, rect.width, 'center');
	}

};

Window_JoinBox.prototype.drawAllItems = function() {
    var topIndex = this.topIndex();
    for (var i = 0; i < this.maxPageItems()-1; i++) {
        var index = topIndex + i;
        if (index < this.maxItems()) {
            this.drawItem(index);
        }
    }
};

Window_JoinBox.prototype.maxPageItems = function() {
    return this.maxPageRows() * this.maxCols() +1;
};

Window_JoinBox.prototype.cursorDown = function(wrap) {
    var index = this.index();
    var maxItems = this.maxItems();
    var maxCols = this.maxCols();
    if (index >=6 ){
		this.select(9);
    }else{
	    if (index < maxItems - maxCols || (wrap && maxCols === 1)) {
	        this.select((index + maxCols) % maxItems);
	    }
	}
};

Window_JoinBox.prototype.cursorUp = function(wrap) {
    var index = this.index();
    var maxItems = this.maxItems();
    var maxCols = this.maxCols();
    if (index == 9){
		this.select(7);
    }else{
	    if (index >= maxCols || (wrap && maxCols === 1)) {
	        this.select((index - maxCols + maxItems) % maxItems);
	    }
	}
};

Window_JoinBox.prototype.processTouch = function() {
	if (_Scene_Composition._myAnimation.isAnimationPlaying()){return;}  //如果有动画正在播放
    if (this.isOpenAndActive()) {
         if (TouchInput.isTriggered() && this.isTouchedInsideFrame()) {
            this._touching = true;
            this.onTouch(true);
        } else if (TouchInput.isCancelled()) {  //按下鼠标右键（取消）时
	   	        this._touching = true;
	   	        this.onRightTouch(true);
        }
        if (this._touching) {
            if (TouchInput.isPressed()) {
                this.onTouch(false);
            } else {
                this._touching = false;
            }
        }
    } else {
    	if (_Scene_Composition._showprogressbar > 0){return;}
    	if (TouchInput.isTriggered() && this.isTouchedInsideFrame()) {
	    	_Scene_Composition._itemWindow.deactivate();
	    	_Scene_Composition._itemWindow.deselect();
	    	_Scene_Composition._boxWindow.activate();
   	        this._touching = true;
   	        this.onTouch(true);
            if (this._touching) {
	            if (TouchInput.isPressed()) {
	                this.onTouch(false);
	            } else {
	                this._touching = false;
	            }
	        }
	    }
	    this._touching = false;
    }
};

/* 鼠标右键点击处理过程 */
Window_JoinBox.prototype.onRightTouch = function(triggered) {	 
    var lastIndex = this.index();
    var x = this.canvasToLocalX(TouchInput.x);
    var y = this.canvasToLocalY(TouchInput.y);
    var hitIndex = this.hitTest(x, y);
    if (hitIndex >= 0) {
	    if (hitIndex !== this.index()) {
	       this.select(hitIndex);
	    }
        if (triggered && this.isTouchOkEnabled()) {
        	var item = null;
        	var lastItem = _Scene_Composition._data[_Scene_Composition._index];
			if(lastItem){
				$gameParty.gainItem(lastItem, 1);
			}
			_Scene_Composition._data[_Scene_Composition._index] = item;
			_Scene_Composition._itemWindow.refresh();
			_Scene_Composition._boxWindow.refresh();
			SoundManager.playCancel();
        }

    } else  if (this.isCancelEnabled()) {
            this.processCancel();
    }

    if (this.index() !== lastIndex) {
        SoundManager.playCursor();
    }
};

Window_JoinBox.prototype.select = function(index) {
	_Scene_Composition._index = index;
	this._index = index;
    this._stayCount = 0;
    this.ensureCursorVisible();
    this.updateCursor();
    this.callUpdateHelp();
};


/*--------------------------------------------------------------------------*/
/* */
/*--------------------------------------------------------------------------*/

function Window_CompositionItem() {
    this.initialize.apply(this, arguments);
}
Window_CompositionItem.prototype = Object.create(Window_Selectable.prototype);
Window_CompositionItem.prototype.constructor = Window_CompositionItem;
Window_CompositionItem.prototype.initialize = function(x, y, width, height) {
    Window_Selectable.prototype.initialize.call(this, x, y, width, height);
	this._data = [];
	this._lastIndex = -1;
	this.refresh();
};

Window_CompositionItem.prototype.selectLast = function() {
    if ( this._lastIndex <= this._data.length){
    	this.select(this._lastIndex)
    }else{
    	this.select(this._data.length )
    }
};

Window_CompositionItem.prototype.maxCols = function() {
    return 1;
};
Window_CompositionItem.prototype.spacing = function() {
    return 48;
};
Window_CompositionItem.prototype.maxItems = function() {
    return this._data ? this._data.length : 1;
};
Window_CompositionItem.prototype.item = function() {
    var index = this.index();
    return this._data && index >= 0 ? this._data[index] : null;
};
Window_CompositionItem.prototype.isCurrentItemEnabled = function() {
    return this.isEnabled(this.item());
};
Window_CompositionItem.prototype.includes = function(item) {
	if(DataManager.isItem(item) && item.itypeId < 3){
		return true;
	}
	else if(DataManager.isWeapon(item)){
		return true;
	}
	else if(DataManager.isArmor(item)){
		return true;
	}
	return false;
};
Window_CompositionItem.prototype.needsNumber = function() {
    return true;
};
Window_CompositionItem.prototype.isEnabled = function(item) {
	return true;
};
Window_CompositionItem.prototype.makeItemList = function() {
    this._data = $gameParty.allItems().filter(function(item) {
        return this.includes(item);
    }, this);
	if(this._data){
		this._data.push(null);
	}
    if (this.includes(null)) {
        this._data.push(null);
    }
};

Window_CompositionItem.prototype.drawItem = function(index) {
    var item = this._data[index];
    if (item) {
        var numberWidth = this.numberWidth();
        var rect = this.itemRect(index);
        rect.width -= this.textPadding();
        this.changePaintOpacity(this.isEnabled(item));
        this.drawItemName(item, rect.x, rect.y, rect.width - numberWidth);
        this.drawItemNumber(item, rect.x, rect.y, rect.width);
        this.changePaintOpacity(1);
    }
};
Window_CompositionItem.prototype.numberWidth = function() {
    return this.textWidth('000');
};
Window_CompositionItem.prototype.drawItemNumber = function(item, x, y, width) {
    if (this.needsNumber()) {
        this.drawText(':', x - 30, y, width - this.textWidth('00'), 'right');
        this.drawText($gameParty.numItems(item), x, y, width, 'right');
    }
};
Window_CompositionItem.prototype.updateHelp = function() {
    this.setHelpWindowItem(this.item());
};
Window_CompositionItem.prototype.refresh = function() {
    this.makeItemList();
    this.createContents();
    this.drawAllItems();
};
Window_CompositionItem.prototype.processTouch = function() {
 	if (_Scene_Composition._myAnimation.isAnimationPlaying()){return;} 
    if (this.isOpenAndActive()) {
         if (TouchInput.isTriggered() && this.isTouchedInsideFrame()) {
            this._touching = true;
            this.onTouch(true);
        } else if (TouchInput.isCancelled()) {
            if (this.isCancelEnabled()) {
                this.processCancel();
            }
        }
        if (this._touching) {
            if (TouchInput.isPressed()) {
                this.onTouch(false);
            } else {
                this._touching = false;
            }
        }
    } else {
    	if (_Scene_Composition._showprogressbar > 0){return;}
    	if (TouchInput.isTriggered() && this.isTouchedInsideFrame()) {
	    	_Scene_Composition._itemWindow.activate();
	    	_Scene_Composition._itemWindow.selectLast();
	    	_Scene_Composition._boxWindow.deactivate();
   	        this._touching = true;
   	        this.onTouch(false);
	    }
	    this._touching = false;
    }
};


Scene_Composition.prototype.createMyani = function() {
	this._myAnimation = new Sprite_Base();
	this._myAnimation.x = Graphics.boxWidth / 2;
	this._myAnimation.y = Graphics.boxHeight / 2;
    this.addChild(this._myAnimation);
}

Scene_Composition.prototype.playMyani = function(aniId) {
	if (!aniId){
		var aniId = this._playAnimationId
	}
	this._waitPlayAni = 1;
	this._myAnimation.startAnimation($dataAnimations[aniId],0,0);
}

