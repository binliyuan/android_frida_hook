Java.perform(function () {
  var Buffer = Java.use('okio.Buffer');
  var OkHttpClient = Java.use('okhttp3.OkHttpClient');
  var OkHttpClientBuilder = Java.use('okhttp3.OkHttpClient$Builder');
  var Interceptor = Java.use('okhttp3.Interceptor');
  var Request = Java.use('okhttp3.Request');
  var Thread = Java.use('java.lang.Thread');
  var StringCls = Java.use('java.lang.String');

  function tid() { try { return String(Thread.currentThread().getId()); } catch (_) { return 'unknown'; } }
  function bytesToString(b, off, len) { try { return StringCls.$new(b, off || 0, len == null ? b.length : len); } catch (_) { return '<bin>'; } }

  var NetDumpInterceptor = Java.registerClass({
    name: 'com.frida.NetDumpInterceptor',
    implements: [Interceptor],
    methods: {
      intercept: [{
        returnType: 'okhttp3.Response',
        argumentTypes: ['okhttp3.Interceptor$Chain'],
        implementation: function (chain) {
          var req = chain.request();
          var url = null, method = null, headers = null, bodyStr = null;
          try { url = req.url().toString(); } catch (_) {}
          try { method = req.method(); } catch (_) {}
          try {
            var h = req.headers(); var size = h.size(); var arr = [];
            for (var i = 0; i < size; i++) { arr.push(h.name(i) + ': ' + h.value(i)); }
            headers = arr.join('\n');
          } catch (_) {}
          try {
            var body = req.body();
            if (body) { var buf = Buffer.$new(); body.writeTo(buf); bodyStr = buf.readUtf8(); }
          } catch (_) {}
          console.log('REQ\nURL: ' + (url || '') + '\nMETHOD: ' + (method || '') + '\nHEADERS:\n' + (headers || '') + '\nBODY:\n' + (bodyStr || ''));
          var resp = chain.proceed(req);
          var code = null, rheaders = null, rbodyStr = null;
          try { code = resp.code(); } catch (_) {}
          try {
            var rh = resp.headers(); var rsize = rh.size(); var rarr = [];
            for (var j = 0; j < rsize; j++) { rarr.push(rh.name(j) + ': ' + rh.value(j)); }
            rheaders = rarr.join('\n');
          } catch (_) {}
          try { var peek = resp.peekBody(1048576); rbodyStr = peek.string(); } catch (_) {}
          console.log('RESP\nCODE: ' + (code == null ? '' : code) + '\nHEADERS:\n' + (rheaders || '') + '\nBODY:\n' + (rbodyStr || ''));
          return resp;
        }
      }]
    }
  });

  var origBuild = OkHttpClientBuilder.build.overload();
  OkHttpClientBuilder.build.overload().implementation = function () {
    try { this.addInterceptor(NetDumpInterceptor.$new()); } catch (_) {}
    return origBuild.call(this);
  };

  OkHttpClient.newCall.overload('okhttp3.Request').implementation = function (rq) {
    var url = null, method = null, headers = null, bodyStr = null;
    try { url = rq.url().toString(); } catch (_) {}
    try { method = rq.method(); } catch (_) {}
    try {
      var h = rq.headers(); var size = h.size(); var arr = [];
      for (var i = 0; i < size; i++) { arr.push(h.name(i) + ': ' + h.value(i)); }
      headers = arr.join('\n');
    } catch (_) {}
    try {
      var body = rq.body();
      if (body) { var buf = Buffer.$new(); body.writeTo(buf); bodyStr = buf.readUtf8(); }
    } catch (_) {}
    console.log('REQ\nURL: ' + (url || '') + '\nMETHOD: ' + (method || '') + '\nHEADERS:\n' + (headers || '') + '\nBODY:\n' + (bodyStr || ''));
    return this.newCall(rq);
  };

  try {
    var DownConn = Java.use('com.sigmob.sdk.downloader.core.connection.b');
    var aexec = DownConn.a.overload();
    aexec.implementation = function () {
      var url = null; try { url = this.d.build().url().toString(); } catch (_) {}
      console.log('DOWNLOADER URL: ' + (url || ''));
      var ret = aexec.call(this);
      try { var code = this.c ? this.c.code() : null; console.log('DOWNLOADER CODE: ' + code); } catch (_) {}
      return ret;
    };
  } catch (_) {}

  var hucClasses = [
    'com.android.okhttp.internal.huc.HttpURLConnectionImpl',
    'com.android.okhttp.internal.huc.HttpsURLConnectionImpl',
    'libcore.net.http.HttpURLConnectionImpl',
    'libcore.net.url.HttpURLConnectionImpl',
    'libcore.net.url.HttpsURLConnectionImpl',
    'com.squareup.okhttp.HttpURLConnectionImpl',
    'java.net.HttpURLConnection'
  ];

  var reqCtx = {};
  var MAX = 1048576;

  function installHucHooks(name) {
    try {
      var HUC = Java.use(name);

      if (HUC.setRequestMethod) {
        var srm = HUC.setRequestMethod.overload('java.lang.String');
        srm.implementation = function (m) {
          try { var u = this.getURL ? this.getURL().toString() : null; console.log('HUC METHOD ' + (u || '') + ' -> ' + m); } catch (_) {}
          return srm.call(this, m);
        };
      }

      if (HUC.setRequestProperty) {
        var srp = HUC.setRequestProperty.overload('java.lang.String', 'java.lang.String');
        srp.implementation = function (k, v) {
          try { var u = this.getURL ? this.getURL().toString() : null; console.log('HUC HEADER ' + (u || '') + ' ' + k + ': ' + v); } catch (_) {}
          return srp.call(this, k, v);
        };
      }

      if (HUC.addRequestProperty) {
        var arp = HUC.addRequestProperty.overload('java.lang.String', 'java.lang.String');
        arp.implementation = function (k, v) {
          try { var u = this.getURL ? this.getURL().toString() : null; console.log('HUC HEADER+ ' + (u || '') + ' ' + k + ': ' + v); } catch (_) {}
          return arp.call(this, k, v);
        };
      }

      if (HUC.getOutputStream) {
        var gos = HUC.getOutputStream.overload();
        gos.implementation = function () {
          var os = gos.call(this);
          try {
            var u = this.getURL ? this.getURL().toString() : null;
            console.log('HUC getOutputStream: ' + (u || ''));
            reqCtx[tid()] = reqCtx[tid()] || { req: [], resp: [], url: u };
          } catch (_) {}
          return os;
        };
      }

      if (HUC.getInputStream) {
        var gis = HUC.getInputStream.overload();
        gis.implementation = function () {
          var is = gis.call(this);
          try {
            var u = this.getURL ? this.getURL().toString() : null;
            console.log('HUC getInputStream: ' + (u || ''));
            reqCtx[tid()] = reqCtx[tid()] || { req: [], resp: [], url: u };
          } catch (_) {}
          return is;
        };
      }

      if (HUC.connect) {
        var conn = HUC.connect.overload();
        conn.implementation = function () {
          try {
            var u = this.getURL ? this.getURL().toString() : null;
            var m = this.getRequestMethod ? this.getRequestMethod() : null;
            console.log('HUC CONNECT URL: ' + (u || '') + ' METHOD: ' + (m || ''));
          } catch (_) {}
          return conn.call(this);
        };
      }

      if (HUC.getResponseCode) {
        var grc = HUC.getResponseCode.overload();
        grc.implementation = function () {
          var code = grc.call(this);
          try {
            var u = this.getURL ? this.getURL().toString() : null;
            console.log('HUC RESP CODE ' + (u || '') + ' -> ' + code);
            var hf = this.getHeaderFields ? this.getHeaderFields() : null;
            if (hf) {
              var it = hf.entrySet().iterator();
              var lines = [];
              while (it.hasNext()) {
                var e = it.next();
                lines.push(String(e.getKey()) + ': ' + String(e.getValue()));
              }
              console.log('HUC RESP HEADERS\n' + lines.join('\n'));
            }
          } catch (_) {}
          return code;
        };
      }

      console.log('hook ' + name + ' ok');
    } catch (e) {
      console.log('hook ' + name + ' error: ' + e);
    }
  }

  for (var i = 0; i < hucClasses.length; i++) { installHucHooks(hucClasses[i]); }

  try {
    var OutputStream = Java.use('java.io.OutputStream');
    var os_w_b = OutputStream.write.overload('[B');
    var os_w_i = OutputStream.write.overload('int');
    var os_w_bii = OutputStream.write.overload('[B', 'int', 'int');

    os_w_b.implementation = function (b) {
      var r = os_w_b.call(this, b);
      try {
        var t = tid();
        if (reqCtx[t]) {
          var buf = bytesToString(b);
          var cur = reqCtx[t].req;
          if (cur.length < MAX) { cur.push(buf); }
        }
      } catch (_) {}
      return r;
    };
    os_w_i.implementation = function (i) {
      var r = os_w_i.call(this, i);
      try {
        var t = tid();
        if (reqCtx[t]) {
          var single = String.fromCharCode(i & 0xff);
          var cur = reqCtx[t].req;
          if (cur.length < MAX) { cur.push(single); }
        }
      } catch (_) {}
      return r;
    };
    os_w_bii.implementation = function (b, off, len) {
      var r = os_w_bii.call(this, b, off, len);
      try {
        var t = tid();
        if (reqCtx[t]) {
          var s = bytesToString(b, off, len);
          var cur = reqCtx[t].req;
          if (cur.length < MAX) { cur.push(s); }
        }
      } catch (_) {}
      return r;
    };
    console.log('hook OutputStream.write ok');
  } catch (e) {
    console.log('hook OutputStream.write error: ' + e);
  }

  try {
    var InputStream = Java.use('java.io.InputStream');
    var is_r = InputStream.read.overload();
    var is_r_b = InputStream.read.overload('[B');
    var is_r_bii = InputStream.read.overload('[B', 'int', 'int');

    is_r.implementation = function () {
      var n = is_r.call(this);
      try {
        var t = tid();
        if (reqCtx[t] && n >= 0) { reqCtx[t].resp.push(String.fromCharCode(n & 0xff)); }
      } catch (_) {}
      return n;
    };
    is_r_b.implementation = function (b) {
      var n = is_r_b.call(this, b);
      try {
        var t = tid();
        if (reqCtx[t] && n > 0) {
          var s = bytesToString(b, 0, n);
          reqCtx[t].resp.push(s);
        }
      } catch (_) {}
      return n;
    };
    is_r_bii.implementation = function (b, off, len) {
      var n = is_r_bii.call(this, b, off, len);
      try {
        var t = tid();
        if (reqCtx[t] && n > 0) {
          var s = bytesToString(b, off, n);
          reqCtx[t].resp.push(s);
        }
      } catch (_) {}
      return n;
    };
    console.log('hook InputStream.read ok');
  } catch (e) {
    console.log('hook InputStream.read error: ' + e);
  }

  try {
    var URL = Java.use('java.net.URL');
    var oc = URL.openConnection.overload();
    oc.implementation = function () {
      var u = null; try { u = this.toString(); } catch (_) {}
      var c = oc.call(this);
      try { console.log('URL.openConnection: ' + (u || '') + ' -> ' + String(c.getClass().getName())); } catch (_) {}
      return c;
    };
    console.log('hook URL.openConnection ok');
  } catch (e) {
    console.log('hook URL.openConnection error: ' + e);
  }
});