Java.perform(function () {
    console.log("=== Network Sniffer Loaded ===");

    // -------------------------------------
    // OKHTTP3 (Most apps use it)
    // -------------------------------------
    try {
        var BufferClass = Java.use("okio.Buffer");
        var Request = Java.use("okhttp3.Request");
        var OkHttpClient = Java.use("okhttp3.OkHttpClient");
        var Call = Java.use("okhttp3.Call");

        // 拦截 RequestBody.writeTo()
        var RequestBody = Java.use("okhttp3.RequestBody");

        RequestBody.writeTo.implementation = function (buffer) {
            try {
                this.writeTo(buffer);

                var buf = Java.cast(buffer, BufferClass);
                var body = buf.clone().readUtf8();

                console.log("\n===== [OKHTTP REQUEST] =====");
                console.log("URL: " + this.contentType());
                console.log("Body: " + body);
            } catch (e) {
                console.log("ERR writeTo: " + e);
            }
        };

        // 拦截 ResponseBody.string()
        var ResponseBody = Java.use("okhttp3.ResponseBody");

        ResponseBody.string.implementation = function () {
            var result = this.string();
            console.log("\n===== [OKHTTP RESPONSE] =====");
            console.log(result);
            return result;
        };

        console.log("[+] OKHTTP3 hooked");
    } catch (e) {
        console.log("err okh: " + e);
    }


    // -------------------------------------
    // HttpURLConnection
    // -------------------------------------
    try {
        var HUC = Java.use("com.android.okhttp.internal.huc.HttpURLConnectionImpl");

        HUC.getOutputStream.implementation = function () {
            var os = this.getOutputStream();
            console.log("\n===== [HUC REQUEST] =====");
            console.log("URL: " + this.getURL());
            return os;
        };

        HUC.getInputStream.implementation = function () {
            var is = this.getInputStream();
            console.log("\n===== [HUC RESPONSE STREAM] =====");
            console.log("URL: " + this.getURL());
            return is;
        };

        console.log("[+] HttpURLConnection hooked");
    } catch (e) {
        console.log("err huc: " + e);
    }

        try {
        var HUC = Java.use("java.net.HttpURLConnection");

        HUC.getOutputStream.implementation = function () {
            var os = this.getOutputStream();
            console.log("\n==== 📤 HttpURLConnection REQUEST ====");
            console.log("URL:", this.getURL().toString());
            console.log("Method:", this.getRequestMethod());
            return os;
        };

        HUC.getInputStream.implementation = function () {
            var is = this.getInputStream();
            console.log("\n==== 📥 HttpURLConnection RESPONSE ====");
            console.log("URL:", this.getURL().toString());
            return is;
        };

        console.log("[✓] HttpURLConnection Hook done");
    } catch (e) {}


    // -------------------------------------
    // WebView XHR & fetch
    // -------------------------------------
    Java.perform(function () {
        try {
            var WebChromeClient = Java.use("android.webkit.WebChromeClient");

            WebChromeClient.onConsoleMessage.overload(
                "android.webkit.ConsoleMessage"
            ).implementation = function (msg) {

                var text = msg.message();
                if (text.startsWith("__XHR__")) {
                    console.log("\n===== [XHR] =====");
                    console.log(text.replace("__XHR__", ""));
                }
                return this.onConsoleMessage(msg);
            };

            console.log("[+] Web XHR hook installed (need JS injection)");
        } catch (e) {
            console.log("err web: " + e);
        }
    });



    try {
        var JsonReq = Java.use("com.android.volley.toolbox.JsonRequest");

        JsonReq.parseNetworkResponse.implementation = function (response) {
            var data = Java.use("java.lang.String").$new(response.data);
            console.log("\n==== 📥 Volley RESPONSE ====");
            console.log(data);
            console.log("===========================\n");
            return this.parseNetworkResponse(response);
        };

        JsonReq.getBody.implementation = function () {
            var data = this.getBody();
            try {
                console.log("\n==== 📤 Volley REQUEST ====");
                console.log(Java.use("java.lang.String").$new(data));
                console.log("===========================\n");
            } catch (e) {}
            return data;
        };

        console.log("[✓] Volley Hook done");
    } catch (e) {}

    try {
        var WV = Java.use("android.webkit.WebViewClient");

        WV.shouldInterceptRequest.overload(
            'android.webkit.WebView',
            'java.lang.String'
        ).implementation = function (wv, url) {
            console.log("\n==== 🌐 WebView Request ====");
            console.log("URL:", url);
            console.log("================================\n");
            return this.shouldInterceptRequest(wv, url);
        };

        console.log("[✓] WebView Hook done");
    } catch (e) {}

        try {
        var SS = Java.use("java.net.Socket");
        SS.getOutputStream.implementation = function () {
            console.log("\n==== 📤 Socket Send ====");
            console.log("Remote:", this.getInetAddress().toString());
            return this.getOutputStream();
        };

        SS.getInputStream.implementation = function () {
            console.log("\n==== 📥 Socket Recv ====");
            console.log("Remote:", this.getInetAddress().toString());
            return this.getInputStream();
        };

        console.log("[✓] Socket Hook done");
    } catch (e) {}

        try {
        var HUC = Java.use("java.net.HttpURLConnection");

        HUC.getOutputStream.implementation = function () {
            var os = this.getOutputStream();
            console.log("\n==== 📤 HttpURLConnection REQUEST ====");
            console.log("URL:", this.getURL().toString());
            console.log("Method:", this.getRequestMethod());
            return os;
        };

        HUC.getInputStream.implementation = function () {
            var is = this.getInputStream();
            console.log("\n==== 📥 HttpURLConnection RESPONSE ====");
            console.log("URL:", this.getURL().toString());
            return is;
        };

        console.log("[✓] HttpURLConnection Hook done");
    } catch (e) {}

        try {
        var Buffer = Java.use("okio.Buffer");
        var Request = Java.use("okhttp3.Request");
        var Response = Java.use("okhttp3.Response");
        var ResponseBody = Java.use("okhttp3.ResponseBody");

        // --- 请求 ---
        Request.body.implementation = function () {
            var body = this.body();
            try {
                var buf = Buffer.$new();
                body.writeTo(buf);

                console.log("\n==== 📤 OKHTTP REQUEST ====");
                console.log("URL:", this.url().toString());
                console.log("Method:", this.method());
                console.log("Headers:\n", this.headers().toString());
                console.log("Body:\n", buf.readUtf8());
                console.log("==========================\n");
            } catch (e) {}
            return body;
        };

        // --- 响应 ---
        ResponseBody.string.implementation = function () {
            var body = this.string();
            console.log("\n==== 📥 OKHTTP RESPONSE ====");
            console.log("Body:\n" + body);
            console.log("===========================\n");
            return body;
        };

        console.log("[✓] OkHttp Hook done");
    } catch (e) { }
});
