//初始化
(function (app) {
    let objectModule = App.RequireModule("helllibjs/object/object.js")
    let cnumberModule = App.RequireModule("helllibjs/cnumber/cnumber.js")
    //数字解析
    objectModule.CNumber.ReUnit = /本|幅|壶|支|顶|块|朵|面|匹|位|支|颗|个|把|只|粒|张|枚|件|柄|根|块|文|两|碗|滴|位|枚|包|片|盒|棵|袋|副|锭|封|瓶|隻/
    objectModule.CNumber.FixedNames = ["一千两银票"]
    App.CNumber = new cnumberModule.CNumber()
    App.CNumber.ReUnit = /本|幅|壶|支|顶|块|朵|面|匹|位|支|颗|个|把|只|粒|张|枚|件|柄|根|块|文|两|碗|滴|位|枚|包|片|盒|棵|袋|副|锭|封|瓶|隻/
    //初始化指令
    App.InitCommad = "score;time;hp;hp -m;hp -g;cha;i;set no_more;jifa;set wimpy 0;bug;set auto_get;set auto_drinkout;set no_more;set auto_regenerate;unset auto_say;auto_drinkout;#jifa;#unwield;bei;remove cutton padded;doubletime"
    App.Init = function () {
        if (App.InitCommad) {
            App.Send(App.InitCommad)
            App.InitCommad = ""
        }
        App.Commands.PushCommands(
            App.NewSyncCommand(),
            App.Commands.NewFunctionCommand(() => { App.ReloadVariable(true); App.Next() })
        )
        App.Next()
    }
})(App)