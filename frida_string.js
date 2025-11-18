Java.perform(function () {
    var StringClass = Java.use("java.lang.String");

    var printing = false;

    function safePrint(tag, msg) {
        if (printing) return;
        printing = true;
        try { console.log("[" + tag + "] " + msg); } catch (e) {}
        printing = false;
    }

    // 仅 Hook "安全构造函数"
    var safeSigs = [
        "(Ljava/lang/String;)V",
        "(Ljava/lang/StringBuilder;)V",
        "(Ljava/lang/StringBuffer;)V"
    ];

    StringClass.$init.overloads.forEach(function (ov) {
        try {
            var sig = ov.toString();

            // 跳过危险构造
            var skip = true;
            safeSigs.forEach(function (s) {
                if (sig.indexOf(s) >= 0) skip = false;
            });
            if (skip) return;

            ov.implementation = function () {
                var obj = ov.apply(this, arguments);

                try {
                    safePrint("String.<init>", this.toString());
                } catch (e) {}

                return obj;
            };

        } catch (e) {}
    });

    console.log("🔥 安全 Hook 完成：只 Hook 可 Hook 的 String 构造，不会崩、不 abort");
});
