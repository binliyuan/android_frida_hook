// -------- 通用 Hook 构造函数方法 --------
function hookConstructor(targetClass) {
    Java.perform(function () {
        try {
            var Cls = Java.use(targetClass);

            Cls.$init.overloads.forEach(function (overload) {

                overload.implementation = function () {
                    console.log("📌 new " + targetClass + "()");

                    // 打印构造函数参数
                    for (var i = 0; i < arguments.length; i++) {
                        try {
                            console.log("  arg[" + i + "] =", arguments[i]);
                        } catch (e) {
                            console.log("  arg[" + i + "] = <unable to print>");
                        }
                    }

                    // 调用原始构造函数
                    var instance = overload.apply(this, arguments);

                    console.log("  👉 instance =", this);
                    console.log("------------------------------------");

                    return instance;
                };
            });

            console.log("🔥 Hook constructor OK:", targetClass);
        } catch (e) {
            console.log("❌ Hook constructor error:", targetClass, e);
        }
    });
}

function hookCrashHandler() {
    Java.perform(function () {
        try {
            var CrashHandler = Java.use("com.czhj.sdk.common.exceptions.CrashHandler");
            var Log = Java.use('android.util.Log');

            try {
                CrashHandler.getInstance.overload().implementation = function () {
                    var inst = CrashHandler.getInstance.overload().call(CrashHandler);
                    console.log("📌 CrashHandler.getInstance ->", inst);
                    return inst;
                };
            } catch (e) {
                console.log("❌ Hook getInstance failed:", e);
            }

            try {
                CrashHandler.add.overload('com.czhj.sdk.common.exceptions.CrashHandler$CrashHandlerListener').implementation = function (listener) {
                    console.log("📌 CrashHandler.add listener =", listener);
                    return CrashHandler.add.overload('com.czhj.sdk.common.exceptions.CrashHandler$CrashHandlerListener').call(this, listener);
                };
            } catch (e) {
                console.log("❌ Hook add failed:", e);
            }

            try {
                CrashHandler.uncaughtException.overload('java.lang.Thread', 'java.lang.Throwable').implementation = function (thread, th) {
                    var name = null;
                    try { name = thread.getName(); } catch (_) {}
                    var stackStr = null;
                    try { stackStr = Log.getStackTraceString(th); } catch (_) {}
                    console.log("📌 CrashHandler.uncaughtException thread=", name);
                    if (stackStr) console.log(stackStr);
                    return CrashHandler.uncaughtException.overload('java.lang.Thread', 'java.lang.Throwable').call(this, thread, th);
                };
            } catch (e) {
                console.log("❌ Hook uncaughtException failed:", e);
            }

            try {
                CrashHandler.writeCrash.overload('java.lang.Throwable').implementation = function (th) {
                    var stackStr = null;
                    try { stackStr = Log.getStackTraceString(th); } catch (_) {}
                    console.log("📌 CrashHandler.writeCrash");
                    if (stackStr) console.log(stackStr);
                    return CrashHandler.writeCrash.overload('java.lang.Throwable').call(this, th);
                };
            } catch (e) {
                console.log("❌ Hook writeCrash failed:", e);
            }

            try {
                CrashHandler.handleException.overload('java.lang.Throwable').implementation = function (th) {
                    var stackStr = null;
                    try { stackStr = Log.getStackTraceString(th); } catch (_) {}
                    console.log("📌 CrashHandler.handleException");
                    if (stackStr) console.log(stackStr);
                    return CrashHandler.handleException.overload('java.lang.Throwable').call(this, th);
                };
            } catch (e) {
                console.log("❌ Hook handleException failed:", e);
            }

            try {
                if (typeof globalThis.__CrashPrinterAdded === 'undefined' || !globalThis.__CrashPrinterAdded) {
                    var ListenerIntf = Java.use('com.czhj.sdk.common.exceptions.CrashHandler$CrashHandlerListener');
                    var CrashPrinter = Java.registerClass({
                        name: 'com.czhj.sdk.common.exceptions.CrashPrinter',
                        implements: [ListenerIntf],
                        methods: {
                            reportCrash: [{
                                returnType: 'void',
                                argumentTypes: ['java.lang.String'],
                                implementation: function (str) {
                                    try {
                                        console.log('🔥 Crash log:\n' + str);
                                    } catch (_) {}
                                }
                            }]
                        }
                    });
                    var inst = CrashHandler.getInstance.overload().call(CrashHandler);
                    inst.add(CrashPrinter.$new());
                    globalThis.__CrashPrinterAdded = true;
                    console.log('📌 CrashPrinter listener added');
                }
            } catch (e) {
                console.log('❌ Add CrashPrinter listener failed:', e);
            }

            console.log("🔥 Hook CrashHandler methods OK");
        } catch (e) {
            console.log("❌ Hook CrashHandler error:", e);
        }
    });
}

function hookKillProcess() {
    Java.perform(function () {
        try {
            var Process = Java.use('android.os.Process');
            Process.killProcess.overload('int').implementation = function (pid) {
                var myPid = 0;
                try { myPid = Process.myPid(); } catch (_) {}
                console.log('📌 Process.killProcess pid=', pid, ' myPid=', myPid);
                if (pid === myPid) {
                    console.log('🚫 Block self killProcess');
                    return;
                }
                return Process.killProcess.overload('int').call(Process, pid);
            };
            console.log('🔥 Hook killProcess OK');
        } catch (e) {
            console.log('❌ Hook killProcess error:', e);
        }
    });
}

// -------- 入口：APP 启动后执行 --------
Java.perform(function () {

    // 在这里写你想 Hook 的类名
    hookConstructor("android.app.Activity");
    hookConstructor("com.xxx.xxx.YourClass");
    hookConstructor("okhttp3.Request");
    hookConstructor("com.czhj.sdk.common.exceptions.CrashHandler");
    hookCrashHandler();
    hookKillProcess();

});
