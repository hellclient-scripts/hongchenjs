$.Module(function (App) {
    //突然只见一条黑影不知从哪里蹿了出来，原来是傲剑山庄右圣傲啸天。
    let matcherAXT = "突然只见一条黑影不知从哪里蹿了出来，原来是傲剑山庄右圣傲啸天。"
    let matcherSword = "剑炉缓缓移了开来，露出一个洞。一把宝剑呈现在你面前。"
    let PlanQuest = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddTrigger(matcherSword, (tri, result) => {
                App.Log("得到绝世好剑")
                AJSZ.Finished = true
                return true
            })
            task.AddTrigger(matcherAXT, (tri, result) => {
                App.Send("kill ao xiaotian")
                if (App.Combat) {
                    App.Combat.Target = "ao xiaotian"
                }
                return true
            })
        })

    let AJSZ = {}
    AJSZ.Finished = false
    AJSZ.Fail = function () {
        Quest.Cooldown(660 * 1000)
        App.Fail()
    }
    AJSZ.Finish = function () {
        Quest.Cooldown(660 * 1000)
        App.Next()

    }
    // AJSZ.CheckIn = function () {
    //     if (App.Map.Room.Exits.indexOf("ajszhuang") > -1) {
    //         AJSZ.Step1()
    //         return
    //     }
    //     AJSZ.Fail()
    // }
    AJSZ.Start = function (data) {
        $.PushCommands(
            $.To("gc"),
            $.Path(["n","n","e","e","goto ajszhuang","w","w"]),
            $.Function(AJSZ.Step1)
        )
        $.Next()
    }
    // AJSZ.Start = function (data) {
    //     let rooms = App.Zone.GetCityRooms(App.Core.Reborn.GetCity(data))
    //     let wanted = App.NewWanted("ajszhuang", data).WithChecker(App.Zone.ExitChecker).WithSingleStep(true)
    //     App.Commands.PushCommands(
    //         App.NewPrepareCommand(""),
    //         $.Function(() => { App.Zone.SearchRooms(rooms, wanted) }),
    //         $.Function(AJSZ.CheckIn),
    //     )
    //     $.Next()
    // }
    AJSZ.Step1 = function () {
        PlanQuest.Execute()
        $.PushCommands(
            // $.Path(["#tryorfail go ajszhuang"]),
            $.Path(["w"]),
            $.Path(["n"]),
            $.Path(["w"]),
            $.Path(["w"]),
            $.Path(["e"]),
            $.Path(["n"]),
            $.Path(["e"]),
            $.Path(["n"]),
            $.Path(["s"]),
            $.Path(["w"]),
            $.Do("open men"),
            $.Wait(1000),
            $.Path(["enter"]),
            $.Path(["n"]),
            $.Function(AJSZ.Step2),
        )
        $.Next()
    }
    AJSZ.Step2 = function () {
        if (App.Map.Room.Name == "走廊") {
            $.Insert(
                $.Path(["n"]),
                $.Wait(100),
                $.Function(AJSZ.Step2),
            )
            $.Next()
            return
        }
        AJSZ.Step3()
    }
    AJSZ.Step3 = function () {
        $.RaiseStage("prepare");
        $.PushCommands(
            $.Do("n"),
            $.Function(AJSZ.Step4),
        )
        $.Next()
    }
    AJSZ.Step4 = function () {
        if (App.Map.Room.Name == "藏剑庐密道") {
            $.Insert(
                $.Do("kill ao cangtian"),
                $.CounterAttack("ao cangtian", App.NewCombat("ajsz")),
                $.Rest(),
                $.Do("n"),
                $.Sync(),
                $.Function(AJSZ.Step4),
            )
            $.Next()
            return;
        }
        $.PushCommands(
            $.Do("get sword;i"),
            $.Path(["s", "s", "s", "out", "e", "e", "e", "goto yangzhou"]),
            $.Function(AJSZ.Finish),
        )
        $.Next()
    }
    let Quest = App.Quests.NewQuest("ajsz")
    Quest.Name = "傲剑山庄"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "ajsz"
    App.Quests.Register(Quest)
    App.Quests.AJSZ = AJSZ
    Quest.Start = function (data) {
        // PlanQuest.Execute()
        AJSZ.Start(data)
    }
    Quest.GetReady = function (q, data) {
        if (AJSZ.Finished) {
            return null
        }
        // let city = data.trim()
        // if (city) {
        //     return () => { Quest.Start(data) }
        // }
        // if (App.Core.Reborn.AJSZ == null) {
        //     return null
        // }
        // if (!App.Core.Reborn.AJSZ.Avaliable()) {
        //     App.Core.Reborn.AJSZ = null;
        //     return null
        // }
        // city = App.Core.Reborn.AJSZ.City
        // App.Core.Reborn.AJSZ = null
        // return () => { Quest.Start(city) }
        return () => { Quest.Start() }
    }
})