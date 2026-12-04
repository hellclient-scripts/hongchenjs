//学习模块
$.Module(function (App) {
    let Xue = {}
    Xue.Start = (data) => {
        let study = App.Core.Study.NewLearn(data)
        $.PushCommands(
            $.Prepare("common", { NeiliMin: 15 }),
            $.Function(() => study.Execute())
        )
        App.Next()
    }
    let Quest = App.Quests.NewQuest("xue")
    Quest.Name = "学习"
    Quest.Desc = "执行标准学习指令 #start xue literate||200||xue||zhu xi||zhu xi"
    Quest.Intro = ""
    Quest.Help = ""
    Quest.GetReady = function (q, data) {
        let study = App.Core.Study.NewLearn(data)
        if (study.Check()) {
            return () => { Quest.Start(data) }
        }
        return null
    }
    Quest.Start = function (data) {
        Xue.Start(data)
    }
    App.Quests.Register(Quest)
})