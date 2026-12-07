$.Module(function (App) {
    const LongUnknown = 0
    const LongAppear = 1
    const LongDie = 2

    let Tianjing = {}
    Tianjing.Long = LongUnknown
    Tianjing.Fail = function () {
        App.Quests.Reset()
        $.Insert(
            $.Sync(),
            $.Path(["rideto gc"]),
            $.Sync(),
            $.Function(() => {
                App.Quests.Restart()
            })
        )
        $.Next()
    }
    let matcherTangFail = /^孟婆说道：这位.+，喝碗汤再走吧。$/
    let matcherYanluoFial = "十殿阎罗看了你一眼，喝道：你还不滚回去还阳，来这里凑什么热闹！"
    let matcherSuccess = "你获得了一块寰宇天晶。"
    let PlanQuest = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddTrigger(matcherTangFail, function (trigger, result, event) {
                Tianjing.Fail()
            })
            task.AddTrigger(matcherYanluoFial, function (trigger, result, event) {
                Tianjing.Fail()
            })
            task.AddTrigger(matcherSuccess, function (trigger, result, event) {
                App.Log("你获得了一块寰宇天晶。")
            })
        }
    )

    Tianjing.Finished = false
    Tianjing.Finish = function () {
        Tianjing.Finished = true
    }
    Tianjing.ReEnter = function () {
        $.PushCommands(
            $.Path(["rideto gc", "n", "n", "w"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Ask("zhyx_boss", "地府一日游"),
            $.Path(["n"]),
            $.Kill("niu tou", App.NewCombat("death").WithTags("niutou")),
            $.Path(["n", "n"]),
        )
        $.Next()
    }
    Tianjing.Start = function (data) {
        PlanQuest.Execute()
        Tianjing.Long = LongUnknown
        $.RaiseStage("prepare")
        $.PushCommands(
            $.To("wm"),
            $.Ask("zhyx_boss", "地府一日游"),
            $.Do("ask meng po about tang;drink tang"),
            $.Path(["n"]),
            $.Kill("niu tou", App.NewCombat("death").WithTags("niutou")),
            $.Path(["n"]),
            $.Do("l shibei;l shibei;l shibei;l shibei"),
            $.Kill("qin guangwang", App.NewCombat("death").WithTags("qinguangwang")),
            $.Do("get qise yinluo from corpse"),
            $.Path(["n"]),
            $.Function(Tianjing.Step1),
        )
        $.Next()
    }
    Tianjing.Step1 = function () {
        $.PushCommands(
            $.Do("ask shidian yanluo about 任务;accept"),
            $.Sync(),
            $.Path(["n"]),
            $.Do("ask dizang about 麒麟靴;i"),
            $.Sync(),
            $.Function(() => {
                if (App.Data.Item.List.FindByID("qilin xue").First() == null) {
                    Tianjing.Fail()
                    return
                }
                App.Send("remove all;wear qilin xue;wear all")
                $.RaiseStage("prepare")
                $.Next()
            }),
            $.Path(["n", "d"]),
            $.CounterAttack("xuan wu", App.NewCombat("death").WithTags("xuan wu")),
            $.Rest(),
            $.Path(["u", "s", "s"]),
            $.Function(Tianjing.Step2)
        )
        $.Next()
    }
    Tianjing.Step2 = function () {
        $.PushCommands(
            $.Path(["n", "w",]),
            $.Path(["u", "u", "u", "u", "u", "u", "u", "u", "u", "u", "u", "u", "u", "u", "u", "u"]),
            $.Function(() => {
                $.RaiseStage("prepare")
                $.Next()
            }),
            $.Kill("ma mian", App.NewCombat("death").WithTags("mamian")),
            $.Path(["u"]),
            $.Do("put qise yinluo"),
            $.CounterAttack("zhu que", App.NewCombat("death").WithTags("zhu que")),
            $.Rest(),
            $.Path(["d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "d", "e", "s"]),
            $.Function(Tianjing.Step3)
        )
        $.Next()
    }
    Tianjing.Step3 = function () {
        $.PushCommands(
            $.Path(["n", "e", "n", "n"]),
            $.Function(Tianjing.Step4)
        )
        $.Next()


    }
    Tianjing.Step4 = function () {
        $.PushCommands(
            $.Function(App.Core.Fuben.LoadMazeMap),
            $.Function(() => {
                App.Map.Room.ID = App.Core.Fuben.Current.Landmark["current"] || App.Core.Fuben.Current.Landmark["entry"]
                $.Insert($.To(App.Core.Fuben.Current.Landmark["exit"], App.Map.SingleStep(), App.Core.Fuben.InFuben))
                $.RaiseStage("prepare")
                $.Next()
            }),
            $.Path(["n", "n"]),
            $.CounterAttack("bai hu", App.NewCombat("death").WithTags("bai hu")),
            $.Rest(),
            $.Function(Tianjing.ReEnter),
            $.Function(Tianjing.Step5)
        )
        $.Next()
    }
    Tianjing.Step5 = function () {
        if (App.Data.Item.List.FindByID("diyin xuemai").First() == null) {
            $.PushCommands(
                $.Path(["n", "e", "e", "open door、enter"]),
                $.Do("say 天地崩裂时;turn lunpan left;turn lunpan left;turn lunpan left;turn lunpan right;turn lunpan right;turn lunpan right"),
                $.Path(["d", "d", "d"]),
                $.Do("qiao jingti;get diyin xuemai;i"),
                $.Function(Tianjing.ReEnter),
                $.Function(Tianjing.Step6)
            )
            $.Next()
        } else {
            Tianjing.Step6()
        }
    }
    Tianjing.Step6 = function () {
        if (App.Data.Item.List.FindByID("diyin xuemai").First() == null) {
            Tianjing.Fail()
            return
        }
        $.RaiseStage("prepare")
        $.PushCommands(
            $.Path(["s", "s", "s"]),
            $.Do("jump qiao"),
            $.Path(["n", "s", "w", "n", "w", "s", "e", "enter"]),
            $.Rest(),
            $.Function(Tianjing.Step7)
        )
        $.Next()
    }
    let matcherAppear = "只听洞穴深处传来震天动地的一声怒嚎，叫声震得你两耳轰鸣，鼓膜隐隐作"
    let matcherHere = "青龙已经现身了，还寻什么呀，赶快战斗吧！"
    let matcherDie = "青龙已经被宰了，你再怎么寻也是寻不到的！"
    let matcherAgain = /^([^。！：.『』【】…“”？?>.]{1,5}寻觅了半天，还是没发现青龙出没的迹象|结果[^。！：.『』【】…“”？?>.]{1,5}一转身，双脚不小心被|结果[^。！：.『』【】…“”？?>.]{1,5}翻转身体时，“砰”的一声)/
    let PlanQinglong = new App.Plan(
        App.Positions["Response"],
        (task) => {
            task.AddTrigger(matcherAppear, (tri, result) => {
                Tianjing.Long = LongAppear
            })
            task.AddTrigger(matcherHere, (tri, result) => {
                Tianjing.Long = LongAppear
            })
            task.AddTrigger(matcherDie, (tri, result) => {
                Tianjing.Long = LongDie
            })
            task.AddTrigger(matcherAgain)
            task.AddTimer(12000)
            App.Send("xun")


        },
        (result) => { Tianjing.Step7() },
    )
    Tianjing.Step7 = function () {
        switch (Tianjing.Long) {
            case LongUnknown:
                $.Insert(
                    $.Do("hp"),
                    $.Nobusy(),
                    $.Rest(),
                    $.Plan(PlanQinglong),
                )
                $.Next()
                return
            case LongAppear:
                App.PushCommands(
                    $.Kill("qing long", App.NewCombat("jinyangong").WithTags("boss")),
                    $.Do("i"),
                    $.Function(Tianjing.ReEnter),
                    $.Function(Tianjing.Step8)
                )
                $.Next()
                break
            case LongDie:
                App.PushCommands(
                    $.Function(Tianjing.ReEnter),
                    $.Function(Tianjing.Step8)
                )
                $.Next()
                break
        }
    }

    Tianjing.Step8 = function () {
        $.PushCommands(
            $.Do("give long dan to shidian yanluo;give hu gu to shidian yanluo;give zhu yu to shidian yanluo;give xuanwu jiake to shidian yanluo"),
            $.Do("i"),
            $.Sync(),
            $.Path(["rideto gc"]),
            $.Function(Tianjing.Finish)
        )
        $.Next()
    }
    let Quest = App.Quests.NewQuest("tianjing")
    Quest.Name = "寰宇天晶"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "tianjing"
    App.Quests.Register(Quest)
    App.Quests.Tianjing = Tianjing
    Quest.Start = function (data) {
        // PlanQuest.Execute()
        Tianjing.Finished = true
        Tianjing.Start(data)
    }
    Quest.GetReady = function (q, data) {
        if (Tianjing.Finished) {
            return null
        }
        return () => { Quest.Start() }
    }
})