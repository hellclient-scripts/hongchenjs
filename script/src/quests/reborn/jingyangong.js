$.Module(function (App) {
    let JingYanGong = {}
    JingYanGong.Entry = 0
    const LongUnknown = 0
    const LongAppear = 1
    const LongDie = 2
    JingYanGong.Finished = false
    JingYanGong.Long = LongUnknown
    let matcherSuccess = "一团火焰猛地升腾，一个声音说道：谢谢你杀死恶龙，你将得到金刚圈作为奖励！！！"
    let PlanQuest = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddTrigger(matcherSuccess, (tri, result) => {
                App.Log("得到金刚圈")
                JingYanGong.Finished = true
                return true
            })
        })

    JingYanGong.Fail = function () {
        Quest.Cooldown(660 * 1000)
        App.Fail()
    }
    JingYanGong.Finish = function () {
        Quest.Cooldown(660 * 1000)
        App.Next()

    }
    JingYanGong.CheckIn = function () {
        if (App.Map.Room.Exits.indexOf("jingyangong") > -1) {
            JingYanGong.Step1()
            return
        }
        JingYanGong.Fail()
    }
    JingYanGong.Start = function (data) {
        JingYanGong.Entry = 0
        JingYanGong.Long = LongUnknown
        let rooms = App.Zone.GetCityRooms(App.Core.Reborn.GetCity(data))
        let wanted = App.NewWanted("jingyangong", data).WithChecker(App.Zone.ExitChecker).WithSingleStep(true).WithOrdered(false)
        App.Commands.PushCommands(
            App.NewPrepareCommand(""),
            $.Function(() => { App.Zone.SearchRooms(rooms, wanted) }),
            $.Function(JingYanGong.CheckIn),
        )
        $.Next()
    }
    JingYanGong.Step1 = function () {
        PlanQuest.Execute()
        $.PushCommands(
            $.Path(["#tryorfail go jingyangong"]),
            $.Path(["n", "e"]),
            $.Function(JingYanGong.Step2),
        )
        $.Next()
    }
    JingYanGong.Step2 = function () {
        $.PushCommands(
            $.Do("an 浮雕;an 浮雕;an 浮雕;an 浮雕;an 浮雕;an 浮雕"),
            $.Do("la 浮雕;zhuan left;zhuan right"),
            $.Wait(1000),
            $.Path(["w", "d"]),
            $.Function(JingYanGong.Step3),

        )
        $.Next()
    }
    JingYanGong.Step3 = function () {
        JingYanGong.Entry++
        if (JingYanGong.Entry > 9) {
            App.Send("go 1")
            App.Fail()
            return
        }
        $.Insert(
            $.Do(`l ${JingYanGong.Entry}`),
            $.Sync(),
            $.Function(() => {
                if (App.Map.Room.Name != "武庙") {
                    $.Insert(
                        $.Path([`go ${JingYanGong.Entry}`]),
                        $.Function(JingYanGong.Step4)
                    )
                } else {
                    $.Insert(
                        $.Function(JingYanGong.Step3)
                    )
                }
                $.Next()
            })
        )
        $.Next()
    }
    JingYanGong.Step4 = function () {
        $.PushCommands(
            $.Sync(),
            $.Wait(1000),
            $.Path(["w", "e", "e", "e", "w", "e", "n", "s", "n", "s", "n", "d"]),
            $.Function(JingYanGong.Step5)
        )
        $.Next()
    }
    JingYanGong.Step5 = function () {
        $.PushCommands(
            $.Sync(),
            $.Wait(1000),
            $.Path(["w", "e", "w", "w", "e", "s", "n", "s", "n", "n", "d"]),
            $.Function(JingYanGong.Step6)
        )
        $.Next()
    }
    JingYanGong.Step6 = function () {
        $.PushCommands(
            $.Sync(),
            $.Wait(1000),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["e"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["e"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.Path(["n"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["s"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["s"]),
            $.Path(["s"]),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["w"]),
            $.Path(["w"]),
            $.CounterAttack("", $.NewCombat("jingyangong").WithTags("blocker")),
            $.Rest(),
            $.Path(["s"]),
            $.Path(["d"]),
            $.Function(JingYanGong.Step7),
        )
        $.Next()
    }
    JingYanGong.Step7 = function () {
        $.PushCommands(
            $.Do("qiao 晶体;get diyin xuemai;i"),
            $.Sync(),
            $.Function(JingYanGong.Step8),
        )
        $.Next()
    }
    JingYanGong.Step8 = function () {
        if (App.Data.Item.List.FindByID("diyin xuemai").First() == null) {
            Note("没拿到地阴血脉")
            Quest.Cooldown(660 * 1000)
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
            return
        }
        $.PushCommands(
            $.Path(["d"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["n"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["s"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["w"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["n"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["n"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["s"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["e"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Do("enter"),
            $.Function(JingYanGong.Step9)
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
                JingYanGong.Long = LongAppear
            })
            task.AddTrigger(matcherHere, (tri, result) => {
                JingYanGong.Long = LongAppear
            })
            task.AddTrigger(matcherDie, (tri, result) => {
                JingYanGong.Long = LongDie
            })
            task.AddTrigger(matcherAgain)
            task.AddTimer(12000)
            App.Send("xun")


        },
        (result) => { JingYanGong.Step9() },
    )
    JingYanGong.Step9 = function () {
        switch (JingYanGong.Long) {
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
                    $.Kill("e long", App.NewCombat("jinyangong").WithTags("boss")),
                    $.Do("i"),
                    $.Function(JingYanGong.Finish)
                )
                $.Next()
                break
            case LongDie:
                App.PushCommands(
                    $.Sync(),
                    $.Path(["rideto gc"]),
                    $.Sync(),
                    $.Rest(),
                    $.Function(JingYanGong.Finish)
                )
                $.Next()
                break
        }
    }
    let Quest = App.Quests.NewQuest("jingyangong")
    Quest.Name = "惊雁宫"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "jingyangong"
    App.Quests.Register(Quest)
    App.Quests.JingYanGong = JingYanGong
    Quest.Start = function (data) {
        // PlanQuest.Execute()
        JingYanGong.Start(data)
    }
    Quest.GetReady = function (q, data) {
        if (JingYanGong.Finished) {
            return null
        }
        let city = data.trim()
        if (city) {
            return () => { Quest.Start(data) }
        }
        if (App.Core.Reborn.JingYanGong == null) {
            return null
        }
        if (!App.Core.Reborn.JingYanGong.Avaliable()) {
            App.Core.Reborn.JingYanGong = null;
            return null
        }
        city = App.Core.Reborn.JingYanGong.City
        App.Core.Reborn.JingYanGong = null
        return () => { Quest.Start(city) }
    }
})