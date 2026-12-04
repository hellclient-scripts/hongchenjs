//道具模块
$.Module(function (App) {
    let Item = {}
    Item.Buy = function (item) {
        App.Commands.PushCommands(
            App.Goods.NewBuyCommand(item.Key),
            App.NewNobusyCommand(),
        )

    }
    let Quest = App.Quests.NewQuest("item")
    Quest.Name = "道具"
    Quest.Desc = "补充道具"
    Quest.Intro = ""
    Quest.Help = ""
    Quest.GetReady = function (q, data) {
        if (!data) {
            return null
        }
        let item = App.Goods.GetGood(data)
        if (item) {
            if (item) {
                if (App.Data.Item.List.FindByID(App.Goods.GetGood(item.Key).ID).Sum() == 0) {
                    return Item.Buy(item)
                }
            }
            return null
        }
        let items = App.Goods.GetGoodsByName(data)
        if (items.length == 0) {
            return null
        }
        item = items[0]
        if (item) {
            if (App.Data.Item.List.FindByName(item.Name).Sum()==0) {
                return Item.Buy(item)
            }
        }
        return null
    }
    App.Quests.Register(Quest)
})