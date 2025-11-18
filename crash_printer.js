Java.perform(function () {
//   var CrashHandler = Java.use('com.czhj.sdk.common.exceptions.CrashHandler');
//   var ListenerIntf = Java.use('com.czhj.sdk.common.exceptions.CrashHandler$CrashHandlerListener');
//   var Log = Java.use('android.util.Log');

//   var added = false;
//   var CrashPrinter = Java.registerClass({
//     name: 'com.czhj.sdk.common.exceptions.CrashPrinter',
//     implements: [ListenerIntf],
//     methods: {
//       reportCrash: [{
//         returnType: 'void',
//         argumentTypes: ['java.lang.String'],
//         implementation: function (str) {
//           try { console.log('🔥 Crash log:\n' + str); } catch (e) {}
//         }
//       }]
//     }
//   });

//   function addPrinter(inst) {
//     try {
//       if (!added && inst) {
//         inst.add(CrashPrinter.$new());
//         added = true;
//         console.log('📌 CrashPrinter listener added');
//       }
//     } catch (e) {
//       console.log('❌ addPrinter failed:', e);
//     }
//   }

//   try {
//     CrashHandler.getInstance.overload().implementation = function () {
//       var inst = CrashHandler.getInstance.overload().call(CrashHandler);
//       console.log('📌 CrashHandler.getInstance ->', inst);
//       addPrinter(inst);
//       return inst;
//     };
//     console.log('✅ Hook getInstance');
//   } catch (e) {
//     console.log('❌ Hook getInstance failed:', e);
//   }

//   try {
//     CrashHandler.uncaughtException
//       .overload('java.lang.Thread', 'java.lang.Throwable')
//       .implementation = function (thread, th) {
//         var name = null, stackStr = null;
//         try { name = thread.getName(); } catch (_) {}
//         try { stackStr = Log.getStackTraceString(th); } catch (_) {}
//         console.log('📌 CrashHandler.uncaughtException thread=', name);
//         if (stackStr) console.log(stackStr);
//         return CrashHandler.uncaughtException
//           .overload('java.lang.Thread', 'java.lang.Throwable')
//           .call(this, thread, th);
//       };
//     console.log('✅ Hook uncaughtException');
//   } catch (e) {
//     console.log('❌ Hook uncaughtException failed:', e);
//   }

//   try {
//     CrashHandler.handleException.overload('java.lang.Throwable').implementation = function (th) {
//       var stackStr = null;
//       try { stackStr = Log.getStackTraceString(th); } catch (_) {}
//       console.log('📌 CrashHandler.handleException');
//       if (stackStr) console.log(stackStr);
//       return CrashHandler.handleException.overload('java.lang.Throwable').call(this, th);
//     };
//     console.log('✅ Hook handleException');
//   } catch (e) {
//     console.log('❌ Hook handleException failed:', e);
//   }

//   try {
//     CrashHandler.writeCrash.overload('java.lang.Throwable').implementation = function (th) {
//       var stackStr = null;
//       try { stackStr = Log.getStackTraceString(th); } catch (_) {}
//       console.log('📌 CrashHandler.writeCrash');
//       if (stackStr) console.log(stackStr);
//       addPrinter(this); // 确保监听器已添加
//       return CrashHandler.writeCrash.overload('java.lang.Throwable').call(this, th);
//     };
//     console.log('✅ Hook writeCrash');
//   } catch (e) {
//     console.log('❌ Hook writeCrash failed:', e);
//   }

//   // 可选：调试阶段屏蔽进程被杀，便于保住现场
//   // 注意：这可能影响应用退出行为，完成定位后请注释掉
//   var BLOCK_KILL = false;
//   if (BLOCK_KILL) {
//     try {
//       var Process = Java.use('android.os.Process');
//       Process.killProcess.implementation = function (pid) {
//         console.log('🛡️ block killProcess pid=', pid);
//         // 不调用原始方法，保留现场
//       };
//       console.log('✅ Block killProcess');
//     } catch (e) {
//       console.log('❌ Block killProcess failed:', e);
//     }
//   }
});