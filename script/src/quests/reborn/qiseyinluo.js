$.Module(function (App) {
    let QiSeYinLuo = {}
    let matcherTangFail = /^孟婆说道：这位.+，喝碗汤再走吧。$/
    let PlanQuest = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddTrigger(matcherTangFail, function (trigger, result, event) {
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
            })
        }
    )
    QiSeYinLuo.Finished = false
    QiSeYinLuo.Start = function (data) {
        PlanQuest.Execute()
        QiSeYinLuo.Finished = true
        $.PushCommands(
            $.To("wm"),
            $.Ask("zhyx_boss", "地府一日游"),
            $.Do("ask meng po about tang;drink tang"),
            $.Path(["n"]),
            $.Kill("niu tuo", App.NewCombat("death").WithTags("niutou")),
            $.Path(["n"]),
            $.Do("l shibei;l shibei;l shibei;l shibei"),
            $.Kill("qin guangwang", App.NewCombat("death").WithTags("qinguangwang")),
            $.Do("get qise yinluo from corpse"),
            $.Path(["rideto gc"]),
        )
        $.Next()
    }
    let Quest = App.Quests.NewQuest("qiseyinluo")
    Quest.Name = "七色璎珞"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "qiseyinluo"
    App.Quests.Register(Quest)
    App.Quests.QiSeYinLuo = QiSeYinLuo
    Quest.Start = function (data) {
        // PlanQuest.Execute()
        QiSeYinLuo.Start(data)
    }
    Quest.GetReady = function (q, data) {
        if (QiSeYinLuo.Finished) {
            return null
        }
        return () => { Quest.Start() }
    }
})