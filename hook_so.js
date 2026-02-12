function readStdString(str_addr) {
    let is_short = str_addr.readU8() & 1 === 0
    if (is_short) {
        return str_addr.add(1).readUtf8String()
    } else {
        return str_addr.add(Process.pointerSize * 2).readPointer().readUtf8String()
    }
}

function PrettyMethod(m_obj_addr, with_signature) {
    let result = Memory.alloc(3 * Process.pointerSize)
    Java.api['art::ArtMethod::PrettyMethod'](result, m_obj_addr, with_signature)
    let method_string = readStdString(result)
    return method_string.split(' ')
}

function printLong(str){
    var size = 200;
    for(let i=0;i<str.length;i+=size){
        console.log(str.substr(i,size));
    }
}

function hook_art_method_register_native() {
    let lib_art_module = Process.findModuleByName('libart.so')
    let symbols = lib_art_module.enumerateSymbols()
    let art_method_register_native_addr;
    for (let symbol of symbols) {
        let symbol_name = symbol.name
        if (symbol_name.includes('RegisterNative') && symbol_name.includes('ArtMethod') && !symbol_name.includes('RuntimeCallback')) {
            art_method_register_native_addr = symbol.address
        }
    }
    if (art_method_register_native_addr) {
        Interceptor.attach(art_method_register_native_addr, {
            onEnter: function (args) {
                let module_map = new ModuleMap();
                module_map.update()
                let now_method_addr = args[1]
                let m_obj_addr = args[0]
                let from_where_so = module_map.find(now_method_addr)
                let from_where_so_name, offset;
                if (from_where_so) {
                    from_where_so_name = `<${from_where_so.name}>`
                    offset = now_method_addr.sub(from_where_so.base)
                } else {
                    from_where_so_name = `<匿名函数>`
                    offset = now_method_addr
                }
                let method_detail = PrettyMethod(m_obj_addr, 1)
                console.log('\r\n==========================\r\n')
                console.log(`来自：${from_where_so_name}`)
                console.log(`函数返回值类型：${method_detail[0]}`)
                printLong(`函数全名：${method_detail[1]}`)
                console.log(`函数路径及签名：${method_detail[1]}`)
                console.log(`当前函数绝对地址：${now_method_addr}`)
                console.log(`偏移地址：${offset}`)
                console.log('\r\n==========================\r\n')

                // hookNative(now_method_addr, method_detail[1])

            },
            onLeave: function (retVal) {

            }


        })
    } else {
        console.log('没有找到ArtMethod::RegisterNative')
        return false
    }

}

function main() {
    // hook_register_natives()
    hook_art_method_register_native()
}
var MAX = Process.pointerSize === 8 ? 8 : 4;

function hookNative(addr, name) {

    Interceptor.attach(addr, {
        onEnter: function (args) {
            console.log("\n====",name,"====");

            var env = Java.vm.tryGetEnv();
            this.env = env;

            // 基本参数
            console.log("[JNIEnv ]", args[0]);
            console.log("[thiz   ]", args[1]);

            // Object
            // var obj = toJava(args[2]);
            // if(obj) console.log("[Obj]", obj.toString());

        },
        onLeave: function (retval) {

            console.log("return:", retval);

            console.log("================================");
        }
    });
}

function toJava(ptr){

    if(ptr.isNull()) return null;

    try{
        return Java.cast(ptr, Java.use("java.lang.Object"));
    }catch(e){
        return null;
    }
}

function readJString(env,ptr){

    try{
        return env.getStringUtfChars(ptr,null)
                  .readCString();
    }catch(e){
        return null;
    }
}

function dumpMethod(obj){

    try{
        var Method = Java.use("java.lang.reflect.Method");

        var m = Java.cast(obj, Method);

        console.log("[Class ]", m.getDeclaringClass().getName());
        console.log("[Method]", m.getName());
        console.log("[Sig   ]", m.toString());
    }catch(e){}
}

function dumpArray(arr){

    try{
        var ObjectArr = Java.use("[Ljava.lang.Object;");
        var a = Java.cast(arr,ObjectArr);

        var len = a.length.value;

        console.log("[ArgsLen]",len);

        for(let i=0;i<len;i++){
            console.log("  ->", i, a[i]);
        }
    }catch(e){}
}





setImmediate(main)
