Java.perform(function () {
    // try {
    //     var StringCls = Java.use('java.lang.String');
    //     globalThis.__STR_LOG_BUSY = false;
    //     StringCls.$init.overloads.forEach(function (ov) {
    //         ov.implementation = function () {
    //             var ret = ov.apply(this, arguments);
    //             try {
    //                 if (!globalThis.__STR_LOG_BUSY) {
    //                     globalThis.__STR_LOG_BUSY = true;
    //                     console.log('STR:', this.toString());
    //                     globalThis.__STR_LOG_BUSY = false;
    //                 }
    //             } catch (_) {
    //                 globalThis.__STR_LOG_BUSY = false;
    //             }
    //             return ret;
    //         };
    //     });
    //     try {
    //         var valueOfObj = StringCls.valueOf.overload('java.lang.Object');
    //         valueOfObj.implementation = function (obj) {
    //             var out = valueOfObj.call(StringCls, obj);
    //             try {
    //                 if (!globalThis.__STR_LOG_BUSY) {
    //                     globalThis.__STR_LOG_BUSY = true;
    //                     console.log('STR:', out);
    //                     globalThis.__STR_LOG_BUSY = false;
    //                 }
    //             } catch (_) {
    //                 globalThis.__STR_LOG_BUSY = false;
    //             }
    //             return out;
    //         };
    //     } catch (_) {}
    //     try {
    //         var valueOfChar = StringCls.valueOf.overload('char');
    //         valueOfChar.implementation = function (c) {
    //             var out = valueOfChar.call(StringCls, c);
    //             try {
    //                 if (!globalThis.__STR_LOG_BUSY) {
    //                     globalThis.__STR_LOG_BUSY = true;
    //                     console.log('STR:', out);
    //                     globalThis.__STR_LOG_BUSY = false;
    //                 }
    //             } catch (_) {
    //                 globalThis.__STR_LOG_BUSY = false;
    //             }
    //             return out;
    //         };
    //     } catch (_) {}
    // } catch (e) {
    //     console.log('ERR String hook:', e);
    // }

    try {
        var JSONObject = Java.use('org.json.JSONObject');
        var toString0 = null;
        var toString1 = null;
        try { toString0 = JSONObject.toString.overload(); } catch (_) {}
        try { toString1 = JSONObject.toString.overload('int'); } catch (_) {}

        if (toString0) {
            JSONObject.toString.overload().implementation = function () {
                var out = toString0.call(this);
                try { console.log('JSONOBJ:', out); } catch (_) {}
                return out;
            };
        }
        if (toString1) {
            JSONObject.toString.overload('int').implementation = function (indent) {
                var out = toString1.call(this, indent);
                try { console.log('JSONOBJ:', out); } catch (_) {}
                return out;
            };
        }

        JSONObject.$init.overloads.forEach(function (ov) {
            ov.implementation = function () {
                var inst = ov.apply(this, arguments);
                try {
                    var s = toString0 ? toString0.call(this) : this.toString();
                    console.log('JSONOBJ:', s);
                } catch (_) {}
                return inst;
            };
        });

        try {
            var putSO = JSONObject.put.overload('java.lang.String', 'java.lang.Object');
            putSO.implementation = function (k, v) {
                var ret = putSO.call(this, k, v);
                try {
                    var s = toString0 ? toString0.call(this) : this.toString();
                    console.log('JSONOBJ:', s);
                } catch (_) {}
                return ret;
            };
        } catch (_) {}
    } catch (e) {
        console.log('ERR JSONObject hook:', e);
    }

    try {
        var RealInterceptorChain = null;
        try { RealInterceptorChain = Java.use('okhttp3.internal.http.RealInterceptorChain'); } catch (_) {}
        var Buffer = null;
        var Charset = null;
        try { Buffer = Java.use('okio.Buffer'); } catch (_) {}
        try { Charset = Java.use('java.nio.charset.Charset'); } catch (_) {}

        if (RealInterceptorChain) {
            RealInterceptorChain.proceed.overload('okhttp3.Request').implementation = function (req) {
                try {
                    var method = req.method();
                    var url = req.url().toString();
                    console.log('HTTP-REQ:', method + ' ' + url);
                    try { console.log('HTTP-REQ-H:', req.headers().toString()); } catch (_) {}
                    var body = null;
                    try { body = req.body(); } catch (_) {}
                    if (body && Buffer) {
                        try {
                            var b = Buffer.$new();
                            body.writeTo(b);
                            var ct = null;
                            try { ct = body.contentType(); } catch (_) {}
                            var cs = null;
                            try { if (ct) cs = ct.charset(); } catch (_) {}
                            var bs = null;
                            try { bs = cs ? b.readString(cs) : b.readUtf8(); } catch (_) {}
                            if (bs) console.log('HTTP-REQ-B:', bs);
                        } catch (_) {}
                    }
                } catch (_) {}
                var resp = RealInterceptorChain.proceed.overload('okhttp3.Request').call(this, req);
                try {
                    try { console.log('HTTP-RESP-C:', '' + resp.code()); } catch (_) {}
                    try { console.log('HTTP-RESP-H:', resp.headers().toString()); } catch (_) {}
                    try {
                        var peek = resp.peekBody(1048576);
                        var rs = peek.string();
                        if (rs) console.log('HTTP-RESP-B:', rs);
                    } catch (_) {}
                } catch (_) {}
                return resp;
            };
        } else {
            try {
                var RealCall = Java.use('okhttp3.RealCall');
                var Buffer2 = Buffer || Java.use('okio.Buffer');
                RealCall.execute.implementation = function () {
                    try {
                        var req = this.request();
                        var method = req.method();
                        var url = req.url().toString();
                        console.log('HTTP-REQ:', method + ' ' + url);
                        try { console.log('HTTP-REQ-H:', req.headers().toString()); } catch (_) {}
                        var body = null;
                        try { body = req.body(); } catch (_) {}
                        if (body && Buffer2) {
                            try {
                                var b = Buffer2.$new();
                                body.writeTo(b);
                                var ct = null;
                                try { ct = body.contentType(); } catch (_) {}
                                var cs = null;
                                try { if (ct) cs = ct.charset(); } catch (_) {}
                                var bs = null;
                                try { bs = cs ? b.readString(cs) : b.readUtf8(); } catch (_) {}
                                if (bs) console.log('HTTP-REQ-B:', bs);
                            } catch (_) {}
                        }
                    } catch (_) {}
                    var resp = RealCall.execute.call(this);
                    try {
                        try { console.log('HTTP-RESP-C:', '' + resp.code()); } catch (_) {}
                        try { console.log('HTTP-RESP-H:', resp.headers().toString()); } catch (_) {}
                        try {
                            var peek = resp.peekBody(1048576);
                            var rs = peek.string();
                            if (rs) console.log('HTTP-RESP-B:', rs);
                        } catch (_) {}
                    } catch (_) {}
                    return resp;
                };
            } catch (_) {}
        }
    } catch (e) {
        console.log('ERR Net hook:', e);
    }

    function replace_str() {
    var pt_strstr = Module.findExportByName("libc.so", 'strstr');
    var pt_strcmp = Module.findExportByName("libc.so", 'strcmp');
 
    Interceptor.attach(pt_strstr, {
        onEnter: function (args) {
            var str1 = args[0].readCString();
            var str2 = args[1].readCString();
            if (
                str2.indexOf("REJECT") !== -1 ||
                str2.indexOf("tmp") !== -1 ||
                str2.indexOf("frida") !== -1 ||
                str2.indexOf("gum-js-loop") !== -1 ||
                str2.indexOf("gmain") !== -1 ||
                str2.indexOf("linjector") !== -1
            ) {
                console.log("strstr-->", str1, str2);
                this.hook = true;
            }
        }, onLeave: function (retval) {
            if (this.hook) {
                retval.replace(0);
            }
        }
    });
 
    Interceptor.attach(pt_strcmp, {
        onEnter: function (args) {
            var str1 = args[0].readCString();
            var str2 = args[1].readCString();
            if (
                str2.indexOf("REJECT") !== -1 ||
                str2.indexOf("tmp") !== -1 ||
                str2.indexOf("frida") !== -1 ||
                str2.indexOf("gum-js-loop") !== -1 ||
                str2.indexOf("gmain") !== -1 ||
                str2.indexOf("linjector") !== -1
            ) {
                //console.log("strcmp-->", str1, str2);
                this.hook = true;
            }
        }, onLeave: function (retval) {
            if (this.hook) {
                retval.replace(0);
            }
        }
    })
 
}
 
replace_str();
});