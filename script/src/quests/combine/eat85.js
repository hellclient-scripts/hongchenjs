$.Module(function (App) {
    let Eat85 = {}
    Eat85.Dan = ""
    let Attributes = ["膂力", "悟性", "根骨", "身法"]
    Eat85.Start = () => {
        $.PushCommands(
            $.Prepare(),
            $.Do("i;hp -g"),
            $.Sync(),
            $.Function(Eat85.Check)
        )
        App.Next()
    }
    Eat85.Check = () => {
        for (let attr of Attributes) {
            let hpg = App.Data.Player.HPG[attr]
            if (hpg && hpg["失败"] > 0) {
                Eat85.Wuhuaguo(attr)
                return
            }
            if (hpg && hpg["成功"] < 10) {
                if (attr != "悟性" || hpg["先天"] > 15) {
                    Eat85.EatDan(attr)
                    return
                }
            }
        }
        Eat85.Finished = true
        Note("吃85丹完毕")
        App.Next()
    }
    Eat85.Wuhuaguo = (attr) => {
        if (App.Data.Item.List.FindByID("wuhua guo").First() == null) {
            Eat85.MakeWuhuaguo()
            return
        }
        App.Send(`wish ${attr == "膂力" ? "臂力" : attr};eat wuhua guo;hp -g;i`)
        App.PushCommands(
            $.Sync()
        )
        App.Next()
    }
    Eat85.MakeWuhuaguo = () => {
        App.Quests.Combine.Object = App.Quests.Combine.Items["wuhuaguo"]
        App.Quests.Combine.Target = 1
        $.PushCommands(
            $.Function(App.Quests.Combine.Next)
        )
        $.Next()
    }
    Eat85.EatDan = (attr) => {
        let dan = ""
        switch (attr) {
            case "悟性":
                dan = "tonghui xiandan"
                break
            case "根骨":
                dan = "xisui xiandan"
                break
            case "身法":
                dan = "wuji xiandan"
                break
            default:
                dan = "zhuyuan xiandan"
                break
        }
        $.PushCommands(
            $.Function(() => {
                App.Core.BoxItem.TryGet(dan)
            }),
            $.Function(() => {
                if (App.Data.Item.List.FindByIDLower(dan).First() != null) {
                    App.Send(`eat ${dan};hp -g;i`)
                    $.Insert($.Nobusy())
                } else {
                    PrintSystem("没dan了")
                }
                $.Next()

            })
        )
        $.Next()
    }
    Eat85.Finished = false
    let Quest = App.Quests.NewQuest("eat85")
    Quest.Name = "吃85丹"
    Quest.Desc = "自动吃85丹"
    Quest.Intro = ""
    Quest.Help = ""

    Quest.Start = function (data) {
        Eat85.Start()
    }
    Quest.GetReady = function (q, data) {
        if (Eat85.Finished) {
            return null
        }
        return () => { Quest.Start(data) }
    }
    App.Quests.Register(Quest)
})
