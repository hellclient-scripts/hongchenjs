(function (App) {
    let StoryDuration = 10 * 60 * 1000
    class RebornStory {
        constructor(city, time) {
            this.City = city || ""
            this.Time = $.Now()
        }
        Avaliable() {
            return $.Now() - this.Time < StoryDuration
        }
        City = ""
        Time = 0
    }

    App.Core.Reborn = {}
    App.Core.Reborn.QiLinKu = null
    App.Core.Reborn.JingYanGong = null
    App.Core.Reborn.AJSZ = null
    App.Core.Reborn.Citys = {}
    App.LoadLines("data/reborncitys.txt", "|").forEach(e => {
        App.Core.Reborn.Citys[e[0]] = e[1]
    });
    App.Core.Reborn.GetCity = function (name) {
        return App.Core.Reborn.Citys[name] || name
    }
    // 【江湖传言】：神秘的惊雁宫又消失了。
    // 【江湖传言】：神秘的惊雁宫重现江湖了，似乎在福州方向。
    // 【江湖传言】：成都城外洪水退去，麒麟窟再次消失。
    // 【江湖传言】：成都城外洪水泛滥，麒麟窟重现世间。
    // 【江湖传言】：神秘的傲剑山庄消失了。
    // 【江湖传言】：神秘的傲剑山庄重现江湖了，似乎在荆州方向。
    let matcherJingYanGong = /^【江湖传言】：神秘的惊雁宫重现江湖了，似乎在(.*)方向。$/
    let matcherAJSZ = /^【江湖传言】：神秘的傲剑山庄重现江湖了，似乎在(.*)方向。$/
    App.Core.Reborn.OnLine = function (event) {
        let output = event.Data.Output
        if (output.startsWith("【江湖传言】")) {
            switch (output) {
                case "【江湖传言】：神秘的惊雁宫又消失了。":
                    App.Core.Reborn.JingYanGong = null
                    return true
                case "【江湖传言】：成都城外洪水退去，麒麟窟再次消失。":
                    App.Core.Reborn.QiLinKu = null
                    return true
                case "【江湖传言】：成都城外洪水泛滥，麒麟窟重现世间。":
                    App.Core.Reborn.QiLinKu = new RebornStory("成都")
                    return true
                case "【江湖传言】：神秘的傲剑山庄消失了。":
                    App.Core.Reborn.AJSZ = null
                    return true
            }
            if (output.match(matcherJingYanGong)) {
                let city = output.match(matcherJingYanGong)[1]
                App.Core.Reborn.JingYanGong = new RebornStory(city)
                return true
            }
            if (output.match(matcherAJSZ)) {
                let city = output.match(matcherAJSZ)[1]
                App.Core.Reborn.AJSZ = new RebornStory(city)
                return true
            }
        }
        return true
    }
    App.BindEvent("line", App.Core.Reborn.OnLine)
    App.BindEvent("core.reborn.code", function (event) {
        let output = `${GetVariable("id")} 转世密码 ${event.Data.Wildcards[0]}`
        world.writelog(output)
    })
})(App)