$.Module(function (App) {
    let ChujianCancel = {}
    let matcherTarget = /^吕文焕对你说道：近有(.*)在(.*)一带活动，武林败类欺我大宋无人，请这位大侠为武林除害！$/
    let matcherLater = /^吕文焕对手中名册一看，说：这位.+,任务皆已发放完毕,不妨先去歇息，汪剑通那里也许需要你。$/
    let matcherFail = "吕文焕哼了一声。"
    let matcherMe = "你向吕文焕打听有关『kill』的消息。"
    ChujianCancel.Name = ""
    let PlanAsk = new App.Plan(
        App.Positions["Quest"],
        (task) => {
            ChujianCancel.Name = ""
            task.AddTrigger(matcherTarget, (tri, result) => {
                ChujianCancel.Name = result[1]
            }).WithName("target")
            task.AddTrigger(matcherLater, (tri, result) => {
                if (App.History.GetLast(2)[0].Line == matcherMe) {
                    Note("保护重置")
                    App.Quests.GetQuest("baohu").Cooldown(-1)
                    return false
                }
                return true
            }).WithName("later")
            task.AddTrigger(matcherFail, (tri, result) => {
                if (App.History.GetLast(2)[0].Line == matcherMe) {
                    return false
                }
                return true
            }).WithName("fangqi")
            task.AddTimer(5000).WithName("timeout")
            App.Send("ask lv wenhuan about kill")
            $.RaiseStage("wait")
        },
        (result) => {
            App.Send("halt")
            if (ChujianCancel.Name) {
                App.Send("ask lv wenhuan about fangqi")
                App.Insert(
                    $.Sync(),
                )
                $.Next()
                return
            }
            if (result.Name == "fangqi") {
                App.Send("ask lv wenhuan about fangqi")
                Quest.Cooldown(-1)
                App.Insert(
                    $.Sync(),
                    // $.Timeslice("")
                )
            }
            App.Next()
        }
    )

    ChujianCancel.Go = function () {
        App.PushCommands(
            $.Prepare("common"),
            $.To("lv wenhuan"),
            $.Plan(PlanAsk),
        )
        App.Next()
    }
    let Quest = App.Quests.NewQuest("chujiancancel")
    Quest.Name = "重置保护"
    Quest.Timeslice = "重置保护"
    Quest.Desc = ""
    Quest.Intro = ""
    Quest.Help = ""
    Quest.Group = "chujian"
    Quest.Start = function (data) {
        ChujianCancel.Go()
    }
    Quest.GetReady = function (q, data) {
        return () => { Quest.Start(data) }
    }
    App.Quests.Register(Quest)
    Quest.TimeCost = 30
    App.Core.Analytics.RegisterTask(Quest.ID, Quest.Name, Quest.Timeslice ? Quest.Timeslice : Quest.Name)
})