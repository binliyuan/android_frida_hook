// Java.perform(function() {
//         const LogUtil = Java.use("com.octopus.ad.d.b.f");

//     // ========== Hook 方法a(String, String) ==========
//     LogUtil.a.overload('java.lang.String', 'java.lang.String').implementation = function (str1, str2) {
//         printJavaStackTrace();





//         console.log("[f.a(String,String)] str1 = " + str1 + ", str2 = " + str2);
//         // 执行原方法逻辑
//         return this.a(str1, str2);
//     };

//     // ========== Hook 方法b(String, String) ==========
//     LogUtil.b.overload('java.lang.String', 'java.lang.String').implementation = function (str1, str2) {
//         console.log("[f.b(String,String)] str1 = " + str1 + ", str2 = " + str2);
//         return this.b(str1, str2);
//     };

//     // ========== Hook 方法c(String, String) ==========
//     LogUtil.c.overload('java.lang.String', 'java.lang.String').implementation = function (str1, str2) {
//         console.log("[f.c(String,String)] str1 = " + str1 + ", str2 = " + str2);
//         return this.c(str1, str2);
//     };

//     // ========== Hook 重载方法a(String, String, Throwable) ==========
//     LogUtil.a.overload('java.lang.String', 'java.lang.String', 'java.lang.Throwable').implementation = function (str1, str2, th) {
//         console.log("[f.a(String,String,Throwable)] str1 = " + str1 + ", str2 = " + str2);
//         // 异常参数也打印（可选，按需保留）
//         if (th) {
//             console.log("[f.a 异常信息] " + th.getMessage() + "\n" + th.getStackTrace().join("\n"));
//         }
//         return this.a(str1, str2, th);
//     };

//     // ========== Hook 方法d(String, String) ==========
//     LogUtil.d.overload('java.lang.String', 'java.lang.String').implementation = function (str1, str2) {
//         console.log("[f.d(String,String)] str1 = " + str1 + ", str2 = " + str2);
//         return this.d(str1, str2);
//     };

//     console.log("✅ Hook com.octopus.ad.d.b.f 成功，已开启String参数打印");



//     console.log("🔍 开始Hook com.octopus.ad.utils.OctUtil 目标方法...");
//     // 定位目标类
//     const OctUtil = Java.use("com.octopus.ad.utils.OctUtil");

//     const OctUtilC = Java.use("com.octopus.ad.utils.OctUtil$C"); // 目标接口

//     // 2. 手动注册一个实现 OctUtil$C 接口的Java类，重写e(String)方法
//     const MyCustomC = Java.registerClass({
//         // 实现的接口（数组形式，支持多接口）
//         implements: [OctUtilC],
//         // 类名（自定义，无实际影响，仅日志区分）
//         name: "com.my.hook.MyCustomOctUtilC",
//         // 重写接口的e(String str)方法（核心：自定义业务逻辑）
//         methods: {
//             // 方法签名必须和接口完全一致：String e(String str)
//             e: {
//                 returnType: 'java.lang.String',
//                 argumentTypes: ['java.lang.String'],
//                 implementation: function (str) {
//                     console.log("\n📌 【自定义C接口】e(String)方法被调用：");
//                     console.log(`   传入的String参数 = ${str}`);
//                     // 自定义返回值（可根据需求修改，返回任意字符串）
//                     const customResult = "MyCustomC-OK-" + str; 
//                     console.log(`   自定义返回值 = ${customResult}`);
//                     // 返回自定义结果（也可返回原逻辑的内容，比如直接return str）
//                     return customResult;
//                 }
//             }
//         }
//     });

//     function printJavaStackTrace() {
//         try {
//             // 创建空异常，通过异常获取当前调用堆栈
//             const exception = Java.use("java.lang.Exception").$new("OctUtil.a 调用堆栈");
//             const stackTrace = Java.use("android.util.Log").getStackTraceString(exception);
//             console.log("\n📋 [OctUtil.a 调用堆栈]：\n" + stackTrace);
//         } catch (e) {
//             console.log(`⚠️  打印堆栈失败：${e.message}`);
//         }
//     }

//     // Hook 带5个参数的a方法（精准匹配参数类型）
//     OctUtil.a.overload(
//         'android.content.Context',
//         'java.lang.String',
//         'java.lang.String',
//         'boolean',
//         'com.octopus.ad.utils.OctUtil$C' // 内部接口用$分隔，必写完整路径
//     ).implementation = function (context, str1, str2, z, c) {
//         printJavaStackTrace();
//         // 格式化打印所有参数，空值做友好处理
//         console.log("\n✅ [OctUtil.a(Context,String,String,boolean,C)] 方法被调用，所有参数：");
//         console.log(`   1. Context实例 = ${context == null ? "null" : context.getClass().getName() + "@" + context.hashCode()}`);
//         console.log(`   2. str1(String) = ${str1 == null ? "null" : str1}`);
//         console.log(`   3. str2(String) = ${str2 == null ? "null" : str2}`);
//         console.log(`   4. z(boolean) = ${z}`);
//         console.log(`   5. c(C接口) = ${c == null ? "null" : c}`);

//         // // 执行原方法逻辑，保证SDK正常运行
//         // this.a(context, str1, str2, z, c);
//                 const myCustomCInstance = MyCustomC.$new();
//         console.log(`\n🔄 已创建自定义C接口实例，将替换原实例传入原方法`);

//         // 5. 调用原方法：传入自定义的C实例（替换掉原始的originalC）
//         // 若想保留原实例，直接传 originalC 即可，这里是替换逻辑
//         this.a(context, str1, str2, z, null);
//                 console.log(`   6 . str1(String) = ${str1 == null ? "null" : str1}`);

//     };

//     console.log("🎉 Hook成功！等待OctUtil.a方法被调用，将实时打印所有参数...");









//         console.log("🔍 开始全局Hook startActivity，准备打印Intent所有信息...");

//     // ===================== 核心工具函数：格式化打印Intent所有关键信息 =====================
//     function printIntent(intent, callFrom) {
//         if (intent == null) {
//             console.log(`\n❌ [${callFrom}] 调用startActivity，Intent = null`);
//             return;
//         }
//         try {
//             console.log(`\n✅ [${callFrom}] 调用startActivity，Intent完整信息：`);
//             // 1. 基础核心信息
//             console.log(`   📌 Action = ${intent.getAction() || "null"}`);
//             console.log(`   📌 Component = ${intent.getComponent() ? intent.getComponent().flattenToShortString() : "null"}`); // 目标组件(包名.类名)
//             console.log(`   📌 Data = ${intent.getData() ? intent.getData().toString() : "null"}`); // 跳转链接/数据
//             console.log(`   📌 Flag = 0x${intent.getFlags().toString(16)} (十进制：${intent.getFlags()})`); // 跳转标识（十六进制+十进制）
//             console.log(`   📌 Category = ${intent.getCategories() ? Array.from(intent.getCategories()) : "null"}`); // 类别

//             // 2. 打印所有Extra键值对（最常用，页面跳转的传参都在这里）
//             const extras = intent.getExtras();
//             if (extras != null) {
//                 console.log(`   📌 Extra参数【共${extras.size()}个】：`);
//                 const keySet = extras.keySet();
//                 const iterator = keySet.iterator();
//                 while (iterator.hasNext()) {
//                     const key = iterator.next();
//                     const value = extras.get(key);
//                     // 格式化值：区分字符串/数字/布尔/对象，避免打印[Object object]
//                     const showValue = value == null ? "null" : 
//                         (value.getClass ? `${value} (${value.getClass().getName()})` : value);
//                     console.log(`      → ${key} = ${showValue}`);
//                 }
//             } else {
//                 console.log(`   📌 Extra参数 = null`);
//             }

//             // 3. 其他补充信息（可选，按需保留）
//             console.log(`   📌 Type = ${intent.getType() || "null"}`); // 数据类型
//             console.log(`   📌 Package = ${intent.getPackage() || "null"}`); // 目标包名
//         } catch (e) {
//             console.log(`⚠️  打印Intent失败：${e.message}\n${e.stack}`);
//         }
//         console.log("--------------------------------------------------------------------------------");
//     }

//     // ===================== 1. Hook Context的基础方法：startActivity(Intent) =====================
//     const Context = Java.use("android.content.Context");
//     Context.startActivity.overload('android.content.Intent').implementation = function (intent) {
//         printIntent(intent, "Context.startActivity(Intent)");
//         this.startActivity(intent); // 执行原方法
//     };

//     // ===================== 2. Hook Context的重载方法：startActivity(Intent, Bundle) =====================
//     Context.startActivity.overload('android.content.Intent', 'android.os.Bundle').implementation = function (intent, bundle) {
//         printIntent(intent, "Context.startActivity(Intent, Bundle)");
//         this.startActivity(intent, bundle); // 执行原方法
//     };

//     // ===================== 3. Hook Activity的专属重载（避免遗漏，Activity重写了部分startActivity） =====================
//     const Activity = Java.use("android.app.Activity");
//     // Activity.startActivity(Intent)
//     Activity.startActivity.overload('android.content.Intent').implementation = function (intent) {
//         printIntent(intent, "Activity.startActivity(Intent)");
//         this.startActivity(intent);
//     };
//     // Activity.startActivity(Intent, Bundle)
//     Activity.startActivity.overload('android.content.Intent', 'android.os.Bundle').implementation = function (intent, bundle) {
//         printIntent(intent, "Activity.startActivity(Intent, Bundle)");
//         this.startActivity(intent, bundle);
//     };

//     console.log("🎉 全局startActivity Hook成功！APP所有页面跳转都会实时打印Intent信息...");




//         console.log("🔍 开始Hook android.net.Uri.parse(String) 方法...");
//     // 定位系统核心类：android.net.Uri
//     const Uri = Java.use("android.net.Uri");

//     // Hook 静态方法 parse(String)，唯一重载直接匹配
//     Uri.parse.overload('java.lang.String').implementation = function (uriString) {
//         printJavaStackTrace();
//         // 格式化打印传入的原始字符串，处理null空值
//         console.log("\n✅ [Uri.parse(String)] 方法被调用：");
//         console.log(`   传入的原始字符串 = ${uriString == null ? "null" : uriString}`);
        
//         // 执行原静态方法，获取原生返回值（必须返回，否则APP会报错）
//         const originalUri = Uri.parse(uriString);
        
//         // 【可选】打印解析后的Uri对象关键信息（方便对比，不需要可删除）
//         if (originalUri) {
//             console.log(`   解析后Uri完整值 = ${originalUri.toString()}`);
//         }
//         console.log("----------------------------------------");

//         // 返回原方法的解析结果，保证APP逻辑正常
//         return originalUri;
//     };

//     console.log("🎉 Uri.parse(String) Hook成功！所有Uri解析都会打印原始字符串...");




// });


// ===================== Hook JNI RegisterNatives，追踪所有注册的Native方法调用 =====================


// setImmediate(function () {
//   Java.perform(function () {
//     const hookedRegisterNatives = new Set();
//     const hookedNativeFn = new Set();
//     const seenEnter = new Set();

//     function readCString(p) {
//       if (p.isNull()) return null;
//       try {
//         return p.readCString();
//       } catch (_) {
//         return null;
//       }
//     }

//     function tryGetClassName(jclassPtr) {
//       try {
//         const env = Java.vm.getEnv();
//         if (typeof env.getClassName === "function") return env.getClassName(jclassPtr);
//       } catch (_) {}
//       return null;
//     }

//     function ptrStr(p) {
//       try {
//         return p ? p.toString() : "0x0";
//       } catch (_) {
//         return "0x0";
//       }
//     }

//     function logLine(s) {
//       try {
//         console.log(s);
//       } catch (_) {}
//     }

//     function logJson(o) {
//       try {
//         console.log(JSON.stringify(o));
//       } catch (_) {}
//     }

//     function hookRegisterNativesInModule(moduleName) {
//       const exps = Module.enumerateExportsSync(moduleName);
//       const cands = exps.filter(
//         (e) => e.type === "function" && e.name.indexOf("RegisterNatives") !== -1
//       );
//       cands.forEach(function (e) {
//         const key = e.address.toString();
//         if (hookedRegisterNatives.has(key)) return;
//         hookedRegisterNatives.add(key);

//         Interceptor.attach(e.address, {
//           onEnter(args) {
//             const clazz = args[1];
//             const methods = args[2];
//             const nMethods = args[3].toInt32();
//             const className = tryGetClassName(clazz);
//             const header = {
//               event: "RegisterNatives",
//               module: moduleName,
//               symbol: e.name,
//               address: ptrStr(e.address),
//               className,
//               nMethods,
//             };

//             logJson(header);
//             try {
//               send(header);
//             } catch (_) {}

//             const entrySize = Process.pointerSize * 3;
//             for (let i = 0; i < nMethods; i++) {
//               const entry = methods.add(i * entrySize);
//               const namePtr = entry.readPointer();
//               const sigPtr = entry.add(Process.pointerSize).readPointer();
//               const fnPtr = entry.add(Process.pointerSize * 2).readPointer();

//               const name = readCString(namePtr);
//               const sig = readCString(sigPtr);

//               const row = {
//                 event: "NativeMethod",
//                 className,
//                 name,
//                 sig,
//                 fnPtr: ptrStr(fnPtr),
//               };
//               logJson(row);
//               try {
//                 send(row);
//               } catch (_) {}

//               if (fnPtr.isNull()) continue;
//               const fnKey = fnPtr.toString();
//               if (hookedNativeFn.has(fnKey)) continue;
//               hookedNativeFn.add(fnKey);

//               Interceptor.attach(fnPtr, {
//                 onEnter(fnArgs) {
//                   const tid = Process.getCurrentThreadId();
//                   const k = fnKey + ":" + tid.toString();
//                   if (!seenEnter.has(k)) {
//                     seenEnter.add(k);
//                     logLine(
//                       "[EnterNative] tid=" +
//                         tid +
//                         " fn=" +
//                         fnKey +
//                         " " +
//                         (className || "<unknown>") +
//                         "." +
//                         (name || "<noname>") +
//                         (sig || "")
//                     );
//                   }
//                   const evt = {
//                     event: "EnterNative",
//                     className,
//                     name,
//                     sig,
//                     fnPtr: fnKey,
//                     tid,
//                   };
//                   try {
//                     send(evt);
//                   } catch (_) {}
//                 },
//               });
//             }
//           },
//         });
//       });
//     }

//     ["libart.so", "libartd.so", "liboctopus.so"].forEach(function (m) {
//       try {
//         if (Module.findBaseAddress(m)) hookRegisterNativesInModule(m);
//       } catch (_) {}
//     });
//   });
// });

// function readMaps() {
//   var fopen = Module.findExportByName(null, "fopen");
//   var fgets = Module.findExportByName(null, "fgets");
//   var fclose = Module.findExportByName(null, "fclose");

//   var buffer = Memory.alloc(512);
//   var path = Memory.allocUtf8String("/proc/self/maps");

//   var fp = new NativeFunction(fopen, "pointer", ["pointer", "pointer"])(
//     path,
//     Memory.allocUtf8String("r")
//   );

//   console.log("====== /proc/self/maps ======");

//   while (true) {
//     var line = new NativeFunction(
//       fgets,
//       "pointer",
//       ["pointer", "int", "pointer"]
//     )(buffer, 512, fp);

//     if (line.isNull()) break;

//     var str = Memory.readCString(buffer);

//     if (str.indexOf("octopus.so") !== -1) {
//       console.log(str.trim());
//     }
//   }

//   new NativeFunction(fclose, "int", ["pointer"])(fp);
// }

// setTimeout(readMaps, 2000);

const SO_PATH = "/data/app/~~o6PJXJy3JBk7saH6t3X2oQ==/com.octopus.sdk.demo-ANyOoAVRyAEU8QhuHE6-mQ==/lib/arm64/liboctopus.so";
// 存储已拦截的JNI_OnLoad（避免重复拦截）
const hookedJNIOnLoad = new Set();

// 封装成函数，所有return都在函数内
function traceLibOctopus() {
  console.log("===== 开始追踪 liboctopus.so =====");
  
  // 1. 定位SO
  const targetModule = Process.enumerateModules().find(m => m.path === SO_PATH);
  if (!targetModule) {
    console.error("[-] 未找到目标SO，请检查路径");
    return; // 正确：函数内return，终止当前函数
  }
  console.log(`[+] 找到SO：${targetModule.path}`);

  // ========== 新增：专门查找并拦截JNI_OnLoad函数 ==========
  findAndHookJNIOnLoad(targetModule);

  // 2. 枚举函数并拦截
  const exports = targetModule.enumerateExports({ type: "function" });
  console.log(`[+] liboctopus.so 共导出 ${exports.length} 个函数`);
  exports.forEach(exp => {
    // 跳过空名称/系统函数，用continue而非return
    // if (exp.name === "" || exp.name.startsWith("__")) {
    //   continue; // 正确：跳过当前项，继续循环
    // }

    try {
      Interceptor.attach(exp.address, {
        onEnter: function(args) {
          console.log(`[调用] ${exp.name} | 地址: ${exp.address}`);
        }
      });
    } catch (e) {
      console.warn(`[-] 拦截${exp.name}失败：${e.message}`);
    }
  });
}

/**
 * 查找并拦截目标SO的JNI_OnLoad函数
 * @param {Module} module - 目标SO模块对象
 */
function findAndHookJNIOnLoad(module) {
  console.log(`\n===== 查找 ${module.name} 的JNI_OnLoad函数 =====`);
  
  // 方式1：枚举SO的导出函数，查找JNI_OnLoad
  const allExports = module.enumerateExports({ type: "function" });
  const jniOnLoadExp = allExports.find(exp => exp.name === "JNI_OnLoad");

  if (jniOnLoadExp) {
    const jniOnLoadKey = jniOnLoadExp.address.toString();
    if (hookedJNIOnLoad.has(jniOnLoadKey)) return;
    hookedJNIOnLoad.add(jniOnLoadKey);

    // 打印JNI_OnLoad基础信息
    console.log(`[+] 找到JNI_OnLoad：`);
    console.log(`    函数名: ${jniOnLoadExp.name}`);
    console.log(`    地址: ${jniOnLoadExp.address}`);
    console.log(`    模块路径: ${module.path}`);

    // 拦截JNI_OnLoad，打印调用信息
    Interceptor.attach(jniOnLoadExp.address, {
      onEnter: function(args) {
        // JNI_OnLoad参数说明：args[0] = JavaVM*，args[1] = void*
        console.log(`\n[触发] JNI_OnLoad 被调用`);
        console.log(`    JavaVM* 地址: ${ptrStr(args[0])}`);
        console.log(`    保留参数: ${ptrStr(args[1])}`);
        console.log(`    调用线程ID: ${Process.getCurrentThreadId()}`);
      },
      onLeave: function(retval) {
        // JNI_OnLoad返回值是JNI版本号（如0x00010006 = JNI_VERSION_1_6）
        console.log(`[返回] JNI_OnLoad 返回值: ${ptrStr(retval)} (JNI版本号)`);
        console.log("----------------------------------------");
      }
    });
  } else {
    // 方式2：兜底 - 全局查找JNI_OnLoad并匹配所属SO
    console.log(`[-] 未从导出表找到JNI_OnLoad，尝试全局查找...`);
    const globalJNIOnLoad = Module.findExportByName(null, "JNI_OnLoad");
    if (globalJNIOnLoad) {
      const callerModule = Process.findModuleByAddress(globalJNIOnLoad);
      if (callerModule && callerModule.path === module.path) {
        console.log(`[+] 全局找到JNI_OnLoad：${globalJNIOnLoad} (所属SO: ${callerModule.name})`);
        // 同样拦截（逻辑同上，可复用上面的拦截代码）
        Interceptor.attach(globalJNIOnLoad, {
          onEnter: function(args) {
            console.log(`\n[全局触发] JNI_OnLoad 被调用 (${module.name})`);
            console.log(`    JavaVM* 地址: ${ptrStr(args[0])}`);
          },
          onLeave: function(retval) {
            console.log(`[全局返回] JNI_OnLoad 返回值: ${ptrStr(retval)}`);
          }
        });
      } else {
        console.log(`[-] 全局JNI_OnLoad不属于 ${module.name}`);
      }
    } else {
      console.log(`[-] 未找到 ${module.name} 的JNI_OnLoad函数`);
    }
  }
}

// 执行追踪函数
setImmediate(() => { traceLibOctopus(); });


// Stalker.follow(Process.getCurrentThreadId(), {
//     events: { call: true },

//     onReceive(e) {
//         Stalker.parse(e).forEach(i => {

//             if (i[0] === "call") {

//                 var target = i[2];

//                 var m = Process.findModuleByAddress(target);

//                 if (!m) {
//                     console.log("[HIDDEN CALL]", target);
//                 }
//             }
//         });
//     }
// });