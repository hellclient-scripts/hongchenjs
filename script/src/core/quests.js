//任务模块
(function (App) {
    let questsModule = App.RequireModule("helllibjs/quests/quests.js")
    let conditionsModule = App.RequireModule("helllibjs/conditions/conditions.js")
    App.Core.Quest = {}
    App.Core.Quest.HeadReadyQueue = []
    App.Core.Quest.TailReadyQueue = []
    App.Core.Quest.FilterQueue = []

    App.Core.Quest.HeadReady = () => {
        for (let i in App.Core.Quest.HeadReadyQueue) {
            let cb = App.Core.Quest.HeadReadyQueue[i]
            let result = cb()
            if (result) {
                return result
            }
        }
        return null
    }
    App.Core.Quest.TailReady = () => {
        for (let i in App.Core.Quest.TailReadyQueue) {
            let cb = App.Core.Quest.TailReadyQueue[i]
            let result = cb()
            if (result) {
                return result
            }
        }
        return null
    }
    App.Core.Quest.Filter = function (quests, quest) {
        for (let i in App.Core.Quest.FilterQueue) {
            let filter = App.Core.Quest.FilterQueue[i]
            if (!filter(quests, quest)) {
                return false
            }
        }
        return true
    }
    App.Core.Quest.StartedAt = 0
    //start别名
    App.Core.Quest.OnAlias = function (n, l, w) {
        let q = w[0].trim()
        if (q) {
            App.Core.Quest.Exec(w[0])
            return
        }
        q = GetVariable("quest").trim()
        if (q) {
            if (q.indexOf("\n") < 0 && q.startsWith("#")) {
                Note(`执行别名 ${q}`)
                world.Execute(q)
                return
            }
            App.Core.Quest.Exec(q)
            return
        }
        PrintSystem("quest变量为空，未指定任务。")
    }
    App.Quest = {}
    //当前任务
    App.Core.Quest.Current = ""
    //解析处理行信息
    App.Core.Quest.Exec = function (line) {
        App.Commands.PushCommands(
            App.Commands.NewFunctionCommand(App.Init),
            App.Commands.NewFunctionCommand(() => {
                App.Core.Quest.Current = line.trim()
                App.Quests.StartLine(line.trim())
            }),
        )
        App.Next()
    }
    //创建实例并初始化
    App.Quests = new questsModule.Quests(App.Positions["Quest"], App.Commands, new conditionsModule.Conditions)
    App.Quests.HeadReady = App.Core.Quest.HeadReady
    App.Quests.TailReady = App.Core.Quest.TailReady
    App.Quests.Filter = App.Core.Quest.Filter
    App.BindEvent("core.stop", function () {
        App.Quests.Stop()
    })
    App.Core.Quest.Initors = []
    App.Core.Quest.AppendInitor = function (cb) {
        App.Core.Quest.Initors.push(cb)
    }
    App.Quests.OnStart = () => {
        App.Core.Timeslice.Reset()
        App.Core.Analytics.Reset()
        App.Core.Quest.StartedAt = (new Date()).getTime()
        App.Core.Quest.Initors.forEach(cb => cb())
        App.RaiseEvent(new App.Event("core.queststart"))
    }
    App.Quests.OnStop = () => {
        App.Core.Quest.Current = ""
        App.Core.Stage.ChangeStance("")
        App.RaiseEvent(new App.Event("core.queststop"))
    }
    App.Quests.ForceStop = function () {
        Note("立刻停止运行")
        App.RaiseEvent(new App.Event("core.stop"))
        App.Quests.Reset()
        App.Quests.Drop()
        App.Next()
    }
    App.Quests.Reset = function () {
        for (var key in App.Positions) {
            App.Positions[key].Discard()
        }
        App.Map.Room.ID = ""
        App.Map.DiscardMove()
        App.Combat.Discard()
        App.Commands.Discard()
    }
    App.Quests.OnNext = (quests) => {
        App.Core.Timeslice.Change("")
    }
    App.Quests.OnExec = (quests, ready) => {
        //检查是否是正常Quest
        if (ready.Quest) {
            let quest = ready.Quest
            let ts = quest.Timeslice ? quest.Timeslice : quest.Name
            App.Core.Timeslice.Change(ts)
        } else {
            App.Core.Timeslice.Change("")
        }
    }
    App.Quests.DelayFunction = function (quests) {
        quests.Commands.PushCommands(
            $.Timeslice("切换任务"),
            quests.Commands.NewWaitCommand(this.Delay),
            $.Timeslice(""),
        )
    }
    App.Quests.ReadyCreator = (r, exec, q) => {
        return new questsModule.Ready(r, () => {
            //检查是否是正常Quest
            if (q != null) {
                App.Core.Stage.ChangeStance(q.Group)
            }
            exec()
        }, q)
    }
    let matcherGiftBouns = /^(?<prompt>.+)，你获得了((?<exp>.+)点经验、)?((?<pot>.+)点潜能、)?((?<tihui>.+)点实战体会、)?((?<zhen>.+)点正神、)?((?<fu>.+)点负神、)?((?<yueli>.+)点江湖阅历、)?((?<weiwang>.+)点江湖威望、)?(你所在同盟的威望提升了.+点、)?能力得到了提升。$/
    App.Engine.SetFilter("core.giftbouns", function (event) {
        let result = matcherGiftBouns.exec(event.Data.Wildcards["0"].replace("\n", ""))
        if (result) {
            result.groups.exp = result.groups.exp || ""
            result.groups.pot = result.groups.pot || ""
            result.groups.tihui = result.groups.tihui || ""
            result.groups.zhen = result.groups.zhen || ""
            result.groups.fu = result.groups.fu || ""
            result.groups.yueli = result.groups.yueli || ""
            result.groups.weiwang = result.groups.weiwang || ""
            result.groups.alliance = result.groups.alliance || ""
            let giftevent = new App.Event("core.giftbouns", result.groups)
            App.RaiseEvent(giftevent)
        }
    })

    //注册maxexp 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("maxexp", function (data, target) {
        return App.Data.Player.HP["经验"] <= (data - 0)
    }))
    //注册yueli 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("yueli", function (data, target) {
        return App.Data.Player.Score["江湖阅历"] >= (data - 0)
    }))
    //注册pot 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("pot", function (data, target) {
        return App.Data.Player.HP["潜能"] >= (data - 0)
    }))
    //注册tihui 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("tihui", function (data, target) {
        return App.Data.Player.HP["体会"] >= (data - 0)
    }))
    //注册shen 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("shen", function (data, target) {
        return App.Data.Player.Score["正气"] >= (data - 0)
    }))
    //注册exp 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("exp", function (data, target) {
        return App.Data.Player.HP["经验"] >= (data - 0)
    }))
    //neilimax
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("neilimax", function (data, target) {
        return App.Data.Player.HPM["内力上限"] >= (data - 0)
    }))
    //hpmax
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("hpmax", function (data, target) {
        return App.Data.Player.HP["气血上限"] * 100 / (App.Data.Player.HP["气血百分比"] - 0) >= (data - 0)
    }))
    //ride
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("ride", function (data, target) {
        return GetVariable("cmd_ride").trim() != ""
    }))
    //hpper
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("hpper", function (data, target) {
        return App.Data.Player.HP["气血百分比"] >= (data - 0)
    }))
    //jingper
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("jingper", function (data, target) {
        return App.Data.Player.HP["精气百分比"] >= (data - 0)
    }))
    //注册quest 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("quest", function (data, target) {
        let rq = App.Quests.Running
        return rq && rq.ID == data
    }))

    //注册full 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("full", function (data, target) {
        if (App.Params.FullTihui > 0 && (App.Data.Player.HP["体会"] >= App.Params.FullTihui || App.Data.Player.HP["体会"] >= App.Data.Player.HPM["体会上限"]) && App.Core.Study.CanJiqu()) {
            return true
        }
        if (App.Params.FullPot > 0 && App.Data.Player.HP["潜能"] >= App.Params.FullPot && App.Core.Study.FilterSkill() != null) {
            return true
        }
        return false
    }))
    //maxpot
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("maxpot", function (data, target) {
        let maxpot = GetVariable("max_pot") - 0
        return !isNaN(maxpot) && maxpot > 0 && App.Data.Player.HP["潜能"] >= maxpot
    }))
    //yunsuck
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("yunsuck", function (data, target) {
        return (App.Data.Player.HPM["内力上限"] > App.Data.Player.HP["内力上限"]) && GetVariable("command").indexOf("yun suck") >= 0
    }))
    //neilimax
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("neilimax", function (data, target) {
        return App.Data.Player.HPM["内力上限"] >= (data - 0)
    }))
    //item
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("item", function (data, target) {
        data = data.trim()
        if (data == "") {
            return false
        }
        return App.Data.Item.List.FindByID(data).First() !== null || App.Data.Item.List.FindByName(data).First() !== null
    }))

    //注册skill 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("skill", function (data, target) {
        let params = SplitN(data.trim(), " ", 2)
        let skill = params[0]
        if (!skill) {
            PrintSystem(`无效的skill条件 ${data}`)
            return false
        }
        let level = params.length > 1 ? params[1] - 0 : 1
        return (App.Core.Player.GetSkillLevelByID(skill) || 0) >= level
    }))
    //注册skillfull 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("skillfull", function (data, target) {
        let skill = data.trim()
        if (!skill) {
            PrintSystem(`无效的skillfull条件 ${data}`)
            return false
        }
        return App.Core.Player.GetSkillLevelByID(skill) >= App.Data.Player.HPM["当前等级"]
    }))
    //xiantian
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("jingper", function (data, target) {
        let params = SplitN(data.trim(), " ", 2)
        if (params.length < 2) {
            return false
        }
        return App.Data.Player.HPG[params[0].trim()] && App.Data.Player.HPG[params[0].trim()]["先天"] >= (params[1] - 0)
    }))
    //houtian
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("houtian", function (data, target) {
        let params = SplitN(data.trim(), " ", 2)
        if (params.length < 2 || params[0].trim() == "") {
            return false
        }
        return App.Data.Player.Score[params[0].trim()] >= (params[1] - 0)
    }))

    //teacher 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("teacher", function (data, target) {
        return App.Data.Player.Score["师父"] == data
    }))
    //family 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("family", function (data, target) {
        return App.Data.Player.Score["门派"] == data
    }))
    //character 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("character", function (data, target) {
        return App.Data.Player.Score["天性"] == data.trim()
    }))
    //注册Cooldown 条件
    App.Quests.Conditions.RegisterMatcher(App.Quests.Conditions.NewMatcher("cooldown", function (data, target) {
        let params = SplitN(data.trim(), " ", 2)
        let quest = params[0]
        if (!quest) {
            PrintSystem(`无效的cooldown条件 ${data}`)
            return false
        }
        let q = App.Quests.GetQuest(quest)
        if (!q) {
            PrintSystem(`无法找到任务 ${quest} 的信息`)
            return false
        }
        let duration = params.length > 1 ? params[1] - 0 : 1
        return $.Now() + duration * 1000 >= q.CooldownTo
    }))

})(App)            
