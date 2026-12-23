2026/12/23
* 加入不能召唤武器的房间的限制
* 任务条件加入ride,判断cmd_ride是否为空
* 优化血魔流程
* 加入任务参数 xuemonoreconnect，取消血魔的重连
* 学习/练习的 限制 加入 expskip和expnoskip,强制当前技能不受/受经验限制
* 加入系统参数ExpSkipSkill，设置计算经验支撑时忽略的技能，默认有10lv忽略force
* 加入#eat85 别名，吃动吃丹吃满，悟性要大于15才会吃。
* 修正眼力任务
* 失去位置时尝试rideto gc
* 加入唐门后山地图，canwu xing 和canwu yun 的位置为tangmen-shuding
* 任务条件加入 xiantian,houtian
2026/12/07
* 任务条件加入teacher,exp,shen,skillfull,neilimax,hpmax,hpper,jingper,item
* 优化#yanjiu #yanjiulian #lian 发送间隔
* 加入xue,item任务
* 加入#setvar ,#editvar.#reloadvar 别名
2026/12/02
* 加入 qilinku任务，可以混在任务列表中自动拿麒麟臂
* 加入jinyangong任务，可以混在任务列表中自动拿金刚圈
* 加入#ajsz指令，拿绝世好剑
* 加入 #ygbz指令，拿金刚圈
* 加入#tianjing指令，拿天晶
* 加入#qiseyinluo指令，拿七色璎珞
2026/11/26
* 加入血魔副本任务，加入#xuemo别名
* 加入秦陵副本任务，加入#qinling别名
2026/11/23
* 加入越女剑派
* 其他小修复
2026/11/11
* 战斗变量加入#start.do和#before.do功能
* 加入蜀道吸气设置
* 移除lru-cache
* 优化 #yanjiu和#yanjiulian对minpot判断的逻辑，确保正常自动闭关
2026/05/21
* 由于保护会累计无法驱散的异常状态，#tianlao3取消
* 一览界面加入武学修养和转世灵魂显示
* 加入#lianskill 练功
* 加入#eatforce xxx,吃magic water吃到当前特内到指定等级
* 加入#xx cmd,重复发送cmd xx次
* 修正chujian下kill cmd
* 学习的limit加入 force @100的格式，如emei-jiuyang|force @100,180|du|du emei jiuyang 100|4183，方便预设学习技能
* 修正#mysan的bug
* 学习的limit加入more 200的格式，如literate|more 119,200|xue|zhu xi|zhu xi，方便读完书继续学
* jiqu变量加入#limit,限制MC大于等于多少暂不汲取
* 优化shot id的天牢流程
* 加入#noob3,10w前只tianlao和送信
* 天牢任务加入tianlaokillli参数，杀李莲英拿经验
* 修正低激发yun refresh无法正循环的问题
* 加入#sleepneili,寒冰床sleep加内力
2026/05/14
* 战略管理加入使用天神之光功能
* 优化重新连线逻辑
* 加入别名 #fangqiskill 100,使用后会出现所有小于指定等级的技能，能选择后进行批量放弃
* 战略管理加入自动冥思功能
2026/05/08
* 战略管理加入自动闭关，自动breakup,animaout,death
* 修正MQ失败重试没起效的bug
* 加入 #eatwan xxxx ,自动吃人参丸补充精力。如果传入的参数不是有效数字，则补充到hp -m 中的最大精力
* 加入#sanmy weaponid 和#san weaponid模块，#sanmy是武器主人san 武器,#san 是帮助san的id的启动指令
* 引入shared目录的addon.js和mod功能，用户可以进行代码级别的设置和功能扩展
* 修正锄奸放弃的一个bug
* 优化ride 失败处理，离开当前房间继续ride
* 处理西寄园问题
* 解决大沙漠接到线报后的错误信息
* 优化设置向导的初始设置
2026/04/28
* 修正用户房子拆除后的遍历问题
* 加入#repeat xxxx 指令，循环修整并某个指令，可用于简单的读书练功等
* 加入 #qu 指令，从箱子去指定id的东西
* 加入 #zhangjin指令，制作zhang jin 存箱子
* 战略管理加入死亡保护策略
* 加入#tianshu 99 制作天书
* 加入#wuhuaguo 99 合成忘忧无花果
* 加入#fuse 99 合成辉月华石 和 #blesswater 99 合成乾坤圣水
* 升级hmm.js的版本，极大的提升寻路时shortcut的性能
* 引入寻路缓存(node-lru-cache)，优化CPU占用，可以通过系统参数的 cachemax和cachemaxsize进行调整
* 加入等待服务器维护功能，接近服务维护时间所有人物会停止进入聊天室等待。
* shared目录加入quest_params和policy_params的全局配置文件
* 加入战略管理功能，用于全局性跨任务的全局战略配置。第一期加入死亡处理和自动吃露
* 调整drop head逻辑
* 其他优化
2026/04/16
* shared目录中添加house,dummy,params的全局配置文件
* 配合新版本客户端，可以加载game/hongchejs/shared/下的assets.txt和items.txt配置
* 加入参数JiquMaxAhead，控制自动经验时武学最多领先其他武学多少等级，避免初期武学脱节
* 吃喝流程优化
* 整合所有任务的经验，潜能，体会到成长汇报模块
* mq加入防鞭尸
* 锄奸引入chujiannohitfor和chujianmaxcombat参数，遇到无法破防和打不动的敌人时自动放弃
* 优化mq砍头逻辑
2026/04/14
* 引入动态max_exp模式，max_exp为 +2000 的格式时，会按当前最高武学技能的级别+3计算必须经验，再加+号后的数字，作为max_exp的值。
* 加入移动超时日志与重试机制
* 长安任务，Funquest,保护任务也提供线报支援
* item变量的#qu支持从聊天室取道具，逻辑同sell变量的#home
* sell变量的#home指令加入最大持有数量，配合item变量的#qu
* item变量加入#nobox,确保不会从聚宝箱存取东西
* lian变量支持去三味书屋读书
* lian和study变量的等级限制支持 参考技能*比例的格式，方便控制部分高难度系数技能脱节
* 加入钥匙储备，防止鲁班出问题后无法Ask钥匙
* 加入任务参数changanjobnoambush ,没战斗力时不做ambush任务
* 加入任务参数tianlaonosearch，天牢任务放弃遍历房间之间去出口，适合不需要资源保年龄/气血的ID
* 加入任务参数chujiancancelat,锄奸放弃设定，配合保护用
* 加入要生活费和大米自动转账的功能
* 助理根据师傅的技能设置学习列表的功能
* 加入 #noob 指令,制动执行funquest,changanjob,peiyao,并自动学drawing到31
* 加入funquest,changanjob,peiyao,zhonghua等新人任务
* 加入letter 师门送信任务
* 加入#shengchaojing 拿神照经
* 助理加入根据师傅武功初始化学习列表的功能
* 时间切片统计优化
* 灵感塔加入奖励统计
* 加入任务变量mqbeichoucanceltihui，体会超过一定值后会去北丑cancel任务
* 其他修正
2026/03/26
* 加入未设置房间或者没钥匙时，会自动将物品给dummy