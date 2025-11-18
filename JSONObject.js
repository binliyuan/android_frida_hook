Java.perform(function () {

    var JSONObject = Java.use('org.json.JSONObject');
    var JSONArray = Java.use('org.json.JSONArray');

    function toPrettyJson(obj) {
        try {
            var cls = obj.getClass().getName();
            if (cls === 'org.json.JSONObject') {
                return Java.cast(obj, JSONObject).toString(2);
            }
            if (cls === 'org.json.JSONArray') {
                return Java.cast(obj, JSONArray).toString(2);
            }
            return String(obj);
        } catch (e) {
            return "<json error: " + e + ">";
        }
    }

    function printJson(title, obj) {
        console.log("\n=========== " + title + " ===========");
        console.log(toPrettyJson(obj));
        console.log("========================================\n");
    }

    // ------------- 关键修复点：安全 Hook $init ----------------
    JSONObject.$init.overloads.forEach(function (ov) {
        try {
            // 过滤掉不可 hook 的 overload
            if (typeof ov.implementation !== "function") return;

            ov.implementation = function () {
                var result = ov.apply(this, arguments);

                var title = "JSONObject 构造完成";
                if (arguments.length === 1) {
                    try {
                        var arg = arguments[0];
                        if (arg !== null) {
                            title += " (参数类型: " + arg.getClass().getName() + ")";
                        }
                    } catch (e) {}
                }

                printJson(title, result);
                return result;
            };

        } catch (e) {
            // 防止单个 overload 崩掉全局 hook
            console.log("⚠️ 跳过不可 hook 的 JSONObject 构造函数:", e);
        }
    });

    // -------- hook put，打印 JSON 修改 --------
    JSONObject.put.overloads.forEach(function (ov) {
        try {
            if (typeof ov.implementation !== "function") return;

            ov.implementation = function (key, value) {
                var result = ov.apply(this, arguments);
                printJson(`JSONObject.put("${key}")`, this);
                return result;
            };

        } catch (e) {
            console.log("⚠️ 跳过不可 hook 的 JSONObject.put:", e);
        }
    });

    console.log("✔ JSONObject 构造/put 实时打印 Hook 成功");
});
