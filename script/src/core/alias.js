//别名响应模块
(function (App) {
    App.Alias = {}
    App.Alias.Stop = function (n, l, w) {
        App.Stop()
    }
    App.Alias.ForceStop = function (n, l, w) {
        App.Stop()
        App.Quests.ForceStop()
    }
    App.Alias.SetVariable = function (n, l, w) {
        let data = SplitN(w[0].trim(), " ", 2)
        if (data[0].trim() == "") {
            PrintSystem("变量不可为空")
            return
        }
        App.Core.Params.SetVariable(data[0].trim(), (data[1] || "").trim())
    }
    App.Alias.ReplaceVariable = function (n, l, w) {
        let data = SplitN(w[0].trim(), " ", 2)
        if (data[0].trim() == "" || data.length < 2 || data[1].trim() == "") {
            PrintSystem("变量不可为空")
            return
        }
        let params = SplitN(data[1].trim(), "=", 2)
        if (params[0].trim() == "") {
            PrintSystem("参数不可为空")
            return
        }
        App.Core.Params.ReplaceVariable(data[0].trim(), params[0].trim(), (params[1] || "").trim())
    }
    App.Alias.ReloadVariable = function (n, l, w) {
        App.ReloadVariable()
    }
})(App)