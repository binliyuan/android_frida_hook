Java.perform(function() {
    // // 1. 找到目标类（完整包名+类名）
    // const SigmobLogger = Java.use("com.czhj.sdk.logger.SigmobLogger");
    
    // // 2. 访问并修改 private static boolean c
    // // 注意：Frida 访问静态字段用 .class.getDeclaredField()，需先设置可访问性
    // const field = SigmobLogger.class.getDeclaredField("c");
    // field.setAccessible(true); // 突破 private 访问限制
    // field.set(null, true); // 静态字段无需实例，第一个参数传 null
    
    // // 3. 验证修改结果（可选，用于调试）
    // const newValue = field.get(null);
    // console.log("[Frida] SigmobLogger.c 修改结果：" + newValue); // 预期输出 true



    const AESUtil = Java.use("com.czhj.sdk.common.utils.AESUtil");
    // 辅助类：用于 Base64 编码（二进制返回值转可读字符串）
    const Base64 = Java.use("android.util.Base64");
    const String = Java.use("java.lang.String");

    // -------------------------- 工具函数：格式化日志 --------------------------
    // 格式化入参（处理 byte[] 转 Base64，String 直接显示，null 标注）
    function formatArgs(args) {
        const formatted = [];
        // for (let i = 0; i < args.length; i++) {
        //     const arg = args[i];
        //     if (arg === null) {
        //         formatted.push(`arg${i}: null`);
        //     } else if (arg instanceof Java.array('byte')) {
        //         // byte[] 转 Base64 字符串（避免乱码）
        //         const base64 = Base64.encodeToString(arg, Base64.NO_WRAP);
        //         formatted.push(`arg${i} [byte[]]: ${base64}`);
        //     } else {
        //         formatted.push(`arg${i} [${arg.getClass().getSimpleName()}]: ${arg}`);
        //     }
        // }
        return formatted.join("\n        ");
    }

    // 格式化返回值（byte[] 转 Base64，String 直接显示，null 标注）
    function formatReturnValue(retVal) {
        // if (retVal === null) {
            return retVal;
        // } else if (retVal instanceof Java.array('byte')) {
        //     const base64 = Base64.encodeToString(retVal, Base64.NO_WRAP);
        //     return `[byte[]] Base64: ${base64}`;
        // } else {
        //     return `[${retVal.getClass().getSimpleName()}] ${retVal}`;
        // }
    }

    // -------------------------- Hook 所有公开方法 --------------------------
    // 1. generateNonce() -> byte[]
    // AESUtil.generateNonce.implementation = function() {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：generateNonce()`);
    //     console.log(`[AESUtil] 入参：无`);
        
    //     // 执行原始方法
    //     const result = this.generateNonce();
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 2. Encrypt(byte[], String) -> byte[]
    // AESUtil.Encrypt.overload('[B', 'java.lang.String').implementation = function(var0, var1) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：Encrypt(byte[], String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1])}`);
        
    //     // 执行原始方法
    //     const result = this.Encrypt(var0, var1);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 3. Encrypt(byte[], String, String) -> byte[]
    // AESUtil.Encrypt.overload('[B', 'java.lang.String', 'java.lang.String').implementation = function(var0, var1, var2) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：Encrypt(byte[], String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1, var2])}`);
        
    //     // 执行原始方法
    //     const result = this.Encrypt(var0, var1, var2);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 4. EncryptString(String, String) -> String
    // AESUtil.EncryptString.overload('java.lang.String', 'java.lang.String').implementation = function(var0, var1) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：EncryptString(String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     console.log(`${formatArgs([var0, var1])}`);
        
    //     // 执行原始方法
    //     const result = this.EncryptString(var0, var1);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 5. EncryptString(String, String, String) -> String
    // AESUtil.EncryptString.overload('java.lang.String', 'java.lang.String', 'java.lang.String').implementation = function(var0, var1, var2) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：EncryptString(String, String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1, var2])}`);
        
    //     // 执行原始方法
    //     const result = this.EncryptString(var0, var1, var2);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 6. EncryptStringServer(String, String) -> String
    // AESUtil.EncryptStringServer.implementation = function(var0, var1) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：EncryptStringServer(String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1])}`);
        
    //     // 执行原始方法
    //     const result = this.EncryptStringServer(var0, var1);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 7. DecryptString(String, String) -> String
    // AESUtil.DecryptString.overload('java.lang.String', 'java.lang.String').implementation = function(var0, var1) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：DecryptString(String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1])}`);
        
    //     // 执行原始方法
    //     const result = this.DecryptString(var0, var1);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 8. DecryptString(String, String, String) -> String
    // AESUtil.DecryptString.overload('java.lang.String', 'java.lang.String', 'java.lang.String').implementation = function(var0, var1, var2) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：DecryptString(String, String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1, var2])}`);
        
    //     // 执行原始方法
    //     const result = this.DecryptString(var0, var1, var2);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // // 9. DecryptStringServer(String, String) -> String
    // AESUtil.DecryptStringServer.implementation = function(var0, var1) {
    //     console.log("\n=====================================");
    //     console.log(`[AESUtil] 调用方法：DecryptStringServer(String, String)`);
    //     console.log(`[AESUtil] 入参：`);
    //     // console.log(`        ${formatArgs([var0, var1])}`);
        
    //     // 执行原始方法
    //     const result = this.DecryptStringServer(var0, var1);
        
    //     // 打印返回值
    //     console.log(`[AESUtil] 返回值：${formatReturnValue(result)}`);
    //     console.log("=====================================\n");
    //     return result;
    // };

    // console.log("[Frida] AESUtil 所有方法 hook 已就绪，等待方法调用...");

    const BidResponse = Java.use("com.sigmob.sdk.base.models.rtb.BidResponse");
    // 私有内部类通过 $ 符号访问（Frida 语法：外部类$内部类）
    const ProtoAdapter_BidResponse = Java.use("com.sigmob.sdk.base.models.rtb.BidResponse$ProtoAdapter_BidResponse");

    // -------------------------- Hook decode 方法 --------------------------
    // decode 方法签名：public BidResponse decode(ProtoReader reader) throws IOException
    ProtoAdapter_BidResponse.decode.implementation = function(reader) {
        console.log("\n=====================================");
        console.log(`[BidResponse] 触发 decode 方法解码，准备打印返回结果`);
        
        // 1. 执行原始 decode 方法，获取 return 的 BidResponse 对象
        const bidResponse = this.decode(reader);
        
        // 2. 仅打印 return 的 BidResponse（利用重写的 toString() 输出所有字段）
        console.log("\n【decode 方法 return 的 BidResponse 对象】");
        if (bidResponse) {
            try {
                // 该类重写了 toString()，会输出所有非空字段（request_id、ads、error_code 等）
                const fullInfo = bidResponse.toString();
                console.log(fullInfo);
            } catch (e) {
                console.log(`打印失败：${e.message}`);
            }
        } else {
            console.log("BidResponse = null");
        }
        
        console.log("=====================================\n");
        // 3. 返回原始结果，不干扰解码流程
        return bidResponse;
    };

    console.log("[Frida] 脚本就绪：仅打印 BidResponse.decode() 的 return 参数");
});