$.Module(function (App) {
    let matcherSuccess = "你在小空间里拿出了一个小铜盒!"
    let PlanQuest = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddTrigger(matcherSuccess, (tri, result) => {
                App.Log("得到小铜盒")
                YGBZ.Finished = true
                return true
            })
        })
    let YGBZ = {}
    YGBZ.Finished = false
    YGBZ.Fail = function () {
        Quest.Cooldown(1800 * 1000)
        App.Fail()
    }
    YGBZ.Finish = function () {
        Quest.Cooldown(1800 * 1000)
        App.Next()
    }
    YGBZ.Start = function (data) {
        $.PushCommands(
            $.Prepare(),
            $.To("reborn-ygbz"),
            $.Nobusy(),
            $.Do("ding 圈痕;ding 圈痕;ding 圈痕;ding 圈痕;ding 圈痕;ding 圈痕;ba 龙头"),
            $.Nobusy(),
            $.Do("zhuan left;zhuan right"),
            $.Path(["d"]),
            $.Nobusy(),
            $.Do("ti wall;an wall"),
            $.Nobusy(),
            $.Function(YGBZ.Step1)
        )
        $.Next()
    }
    YGBZ.Step1 = function () {
        $.PushCommands(
            $.Path(["s", "n", "e", "w"]),
            $.Nobusy(),
            $.Do("an left wall"),
            $.Plan(PlanWang)
        )
        $.Next()
    }
    let PlanWang = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            task.AddCatcher("core.faint", (catcher, event) => {
                Note("晕了晕了")
                event.Context.Set("callback", YGBZ.Step2)
                return true;
            })
            task.AddTimer(10000).WithName("timeout")
        },
        (result) => {
            if (result.name == "timeout") {
                YGBZ.Fail()
            }
        }
    )
    YGBZ.Step2 = function () {
        $.PushCommands(
            $.Rest(),
            $.Do("huang wang;zheng wang"),
            $.Nobusy(),
            $.Do("jump up"),
            $.Nobusy(),
            $.Do("an right wall"),
            $.Path(["enter"]),
            $.Path(["n"]),
            $.Nobusy(),
            $.Do("la 钢环;zhuan left;zhuan left;zhuan left"),
            $.Path(["enter"]),
            $.Function(YGBZ.Step3),
        )
        $.Next()
    }
    YGBZ.Step3 = function () {
        $.PushCommands(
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
            $.Path(["w"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["e"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Nobusy(),
            $.Do("push wall"),
            $.Path(["out"]),
            $.Do("push wall left;push wall right"),
            $.Nobusy(),
            $.Path(["w"]),
            $.Function(YGBZ.Step4),
        )
        $.Next()
    }
    YGBZ.Step4 = function () {
        $.PushCommands(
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
            $.Path(["e"]),
            $.Do("hp"),
            $.Sync(),
            $.Rest(),
            $.Path(["w"]),
            $.Function(YGBZ.Step5),
        )
        $.Next()
    }

    YGBZ.Step5 = function () {
        $.PushCommands(
            $.Do("dun"),
            $.Do("xuan left;xuan left;xuan left;xuan left;xuan left;xuan left;xuan left"),
            $.Wait(1000),
            $.Do("xuan left;xuan left;xuan left;xuan left;xuan left;xuan left;xuan left"),
            $.Wait(1000),
            $.Do("xuan left;xuan left;xuan left;xuan left;xuan left;xuan left;xuan left"),
            $.Wait(1000),
            $.Do("an 掣钮"),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("an 掣钮"),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("xuan right;xuan right;xuan right;xuan right;xuan right"),
            $.Wait(1000),
            $.Do("an 掣钮"),
            $.Wait(2000),
            $.Path(["enter"]),
            $.Function(YGBZ.Step6),
        )
        $.Next()
    }
    YGBZ.Step6 = function () {
        $.PushCommands(
            $.Do("zhuan 绞盘;jiao 链子;suo 链子"),
            $.Wait(4500),
            $.Path(["e"]),
            $.Function(YGBZ.Step7),
        )
        $.Next()
    }
    YGBZ.Step7 = function () {
        PlanQuest.Execute()
        $.PushCommands(
            $.Do("pai 石桌;ba 桌沿;zhuan left"),
            $.Wait(2000),
            $.Do("pick 小铜盒;get all from tong he;i"),
            $.Path(["e"]),
            $.Do("push door"),
            $.Path(["e"]),
            $.Function(YGBZ.Finish),
        )
        $.Next()
    }
    let Quest = App.Quests.NewQuest("ygbz")
    Quest.Name = "杨公宝库"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "ygbz"
    App.Quests.Register(Quest)
    App.Quests.YGBZ = YGBZ
    Quest.Start = function (data) {
        // PlanQuest.Execute()
        YGBZ.Start(data)
    }
    Quest.GetReady = function (q, data) {
        if (YGBZ.Finished) {
            return null
        }
        return () => { Quest.Start(data) }
    }
})