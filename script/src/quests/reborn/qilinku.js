$.Module(function (App) {
    let QiLinKu = {}
    QiLinKu.Finished = false
    let matcherSuccess = "你随即将麒麟臂捡了起来。"
    let matcherLater="现在有人正在洞里，你迟点再来吧。"
    let PlanQuest = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddTrigger(matcherLater, (tri, result) => {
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
            task.AddTrigger(matcherSuccess, (tri, result) => {
                App.Log("得到麒麟臂")
                QiLinKu.Finished = true
                return true
            })
        })
    QiLinKu.Fail = () => {
        Quest.Cooldown(660 * 1000)
        App.Fail()
    }
    //现在有人正在洞里，你迟点再来吧。
    //麒麟窟哪里是随便能进的，莫非你活得不耐烦了
    //这个方向没有出路。
    QiLinKu.Finish = () => {
        Quest.Cooldown(660 * 1000)
        App.Next()
    }
    QiLinKu.Start = function (data) {
        $.PushCommands(
            $.Prepare(),
            $.To("reborn-qilinku"),
            $.Nobusy(),
            $.Function(function () {
                PlanQuest.Execute()
                $.Next()
            }),
            $.Path(["#tryorfail go qilinku"]),
            $.Nobusy(),
            $.Do("unride"),
            $.Do("enter hole"),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["s"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["n"]),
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
            $.Path(["e"]),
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
            $.Function(function () {
                $.RaiseStage("prepare")
                $.Next()
            }),
            $.Path(["w"]),
            $.CounterAttack("huo qilin", App.NewCombat("huo qilin")),
            $.Do("i"),
            $.Rest(),
            $.Path(["s"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["w"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["out", "up"]),
            $.Function(QiLinKu.Finish)
        )
        $.Next()
    }
    let Quest = App.Quests.NewQuest("qilinku")
    Quest.Name = "麒麟窟"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "qilinku"
    App.Quests.Register(Quest)
    App.Quests.QiLinKu = QiLinKu
    Quest.Start = function (data) {
        // PlanQuest.Execute()
        QiLinKu.Start(data)
    }
    Quest.GetReady = function (q, data) {
        if (QiLinKu.Finished) {
            return null
        }
        let city = data.trim()
        if (city) {
            return () => { Quest.Start(data) }
        }
        if (App.Core.Reborn.QiLinKu == null) {
            return null
        }
        if (!App.Core.Reborn.QiLinKu.Avaliable()) {
            App.Core.Reborn.QiLinKu = null;
            return null
        }
        city = App.Core.Reborn.QiLinKu.City
        App.Core.Reborn.QiLinKu = null
        return () => { Quest.Start(city) }
    }
})