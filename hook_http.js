Java.perform(function () {
    // 已知的 HttpURLConnection 实现类
    var REAL_IMPLS = [
        "com.android.okhttp.internal.huc.HttpURLConnectionImpl",
        "com.android.okhttp.internal.huc.HttpsURLConnectionImpl",
        "com.android.okhttp.internal.huc.DelegatingHttpsURLConnection"
    ];

    // 引入需要的 Java 类
    var ByteArrayOutputStream = Java.use("java.io.ByteArrayOutputStream");
    var ByteArrayInputStream = Java.use("java.io.ByteArrayInputStream");
    var GZIPInputStream = Java.use("java.util.zip.GZIPInputStream");
    var StringCls = Java.use("java.lang.String");
    var InputStream = Java.use("java.io.InputStream");
    // 遍历并 hook 所有实现类
    REAL_IMPLS.forEach(function (clsName) {
        try {
            var HUC = Java.use(clsName);
            console.log("✔ 成功 hook 类:", clsName);
var original_getOutputStream = HUC.getOutputStream;
var original_getInputStream = HUC.getInputStream;
            // ====== 捕获请求体（Request Body）======
            HUC.getOutputStream.implementation = function () {
                // 获取当前请求的 URL 和方法
                var url = this.getURL().toString();
                // console.log("Request url:", url);
                // 获取原始输出流
                var os = original_getOutputStream.call(this);
                hookOsInstance(os);
                // 🔥 获取类名
                // console.log("OutputStream 类名:", os.$className);

                return os;
            };

            // ====== 捕获响应体（Response Body）======
            HUC.getInputStream.implementation = function () {
                // 获取响应的 URL、状态码
                var url = this.getURL().toString();
                                // console.log("Response url:", url);
                var is = original_getInputStream.call(this);

                // 🔥 获取类名
                // console.log("InputStream 类名:", is.$className);

                return is;
            };

        } catch (e) {
            console.log("✘ 无法 hook 类", clsName, "原因:", e.message);
        }
    });

        try {
        var Sink = Java.use("com.android.okhttp.okio.RealBufferedSink");

        Sink.write.overload('[B', 'int', 'int').implementation = function (data, offset, byteCount) {
            var bytes = data.slice(offset, offset + byteCount);

            console.log("\n===== 📤 Okio Request Body =====");
            console.log("RealBufferedSink Length:", byteCount);
            try {
                console.log("Text:", Java.use("java.lang.String").$new(bytes));
            } catch (e) {
                console.log("Binary Data");
            }

            return this.write(data, offset, byteCount);
        };

        console.log("✔ Hooked RealBufferedSink.write()");
    } catch (e) {
        console.log("Sink hook failed:", e);
    }


    // === 捕获 Okio Source（Response Body 读取）===
    try {
        var Source = Java.use("com.android.okhttp.okio.RealBufferedSource");

        Source.read.overload('[B', 'int', 'int').implementation = function (buffer, offset, len) {
            var count = this.read(buffer, offset, len);
                    console.log("RealBufferedSource count", count);
            if (count > 0) {
                var bytes = buffer.slice(offset, offset + count);

                console.log("\n===== 📥 Okio Response Body =====");
                console.log("Length:", count);
                try {
                    console.log("Text:", Java.use("java.lang.String").$new(bytes));
                } catch (e) {
                    console.log("Binary Data");
                }
            }
            return count;
        };

        console.log("✔ Hooked RealBufferedSource.read()");
    } catch (e) {
        console.log("Source hook failed:", e);
    }

        function hookAllWriteMethods(obj) {
        try {
            var cls = obj.getClass();
            var methods = cls.getDeclaredMethods();

            console.log("\n🔍 OutputStream Class:", cls.getName());
            console.log("🔍 Found Methods:", methods.length);

            methods.forEach(function (m) {
                var name = m.getName();
                
                // 只 Hook 写操作
                if (name === "write") {
                    try {
                        var method = obj[name];

                        // 获取所有 overloads
                        method.overloads.forEach(function (overload) {
                            var sig = overload.returnType.className + " " + name + "(" +
                                overload.argumentTypes.map(t => t.className).join(", ") + ")";

                            console.log("✔ Hook write method:", sig);

                            overload.implementation = function () {
                                try {
                                    console.log("\n===== 📤 OutputStream.write() Hook =====");
                                    
                                    for (var i = 0; i < arguments.length; i++) {
                                        var arg = arguments[i];

                                        if (arg) {
                                            // byte[]
                                            console.log("→ byte[] length:", arg.length);

                                            try {
                                                var text = Java.use("java.lang.String").$new(arg);
                                                console.log("→ Text:\n", text);
                                            } catch (e) {
                                                console.log("→ Binary data");
                                            }
                                        } else {
                                            console.log("→ arg[" + i + "] =", arg);
                                        }
                                    }
                                } catch (e) {
                                    console.log("write hook error:", e);
                                }

                                return overload.apply(this, arguments);
                            };
                        });

                    } catch (e) {
                        console.log("Failed to hook write of", name, e);
                    }
                }
            });

        } catch (e) {
            console.log("Reflection hook failed:", e);
        }
    }


function hookOsInstance(os) {
    Java.perform(function () {
        var byteArrayClass = Java.use("[B");

        // 保存原始 write 方法
        var originalWrite = os.write.overload('[B', 'int', 'int');

        // 重新实现 write 方法
        originalWrite.implementation = function (data, offset, count) {
            var bytes = Java.array('byte', data).slice(offset, offset + count);
            var text = "";
            try {
                text = Java.use("java.lang.String").$new(bytes, "UTF-8");
            } catch (e) {}

            console.log("\n📤 [OkHttp REQUEST BODY]");
            console.log("Length:", count, "bytes");
            console.log("Body:", text);

            // 调用原始 write 方法
            return originalWrite.call(this, data, offset, count);
        };


            var write1 = os.write.overload('[B');
            write1.implementation = function (data) {
    var text = "";
    try { 
        var len = Math.min(data.length, 1024); // 只打印前 1KB
        text = Java.use("java.lang.String").$new(data, 0, len, "UTF-8");
        if (data.length > 1024) text += "...（省略后续）";
    } catch(e){}

    console.log("\n📤 [OkHttp REQUEST BODY]");
    console.log("Length:", data.length, "bytes");
    console.log("Body snippet:", text);

    return write1.call(this, data);
            };
        console.log("✓ Hooked this OutputStream instance write()");
    });
}
});