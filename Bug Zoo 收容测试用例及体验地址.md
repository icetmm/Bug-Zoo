
# **体验地址**：https://bug-zoo.pages.dev/
## 速查表

| #   | 图鉴位    | 科   | 错误类型                      | 期望收容标题              |
| --- | ------ | --- | ------------------------- | ------------------- |
| 1   | ENV-01 | 环境科 | ModuleNotFoundError       | 模块找不到：解释器没对齐        |
| 2   | ENV-02 | 环境科 | CommandNotFound           | 命令找不到：PATH 里没有它     |
| 3   | ENV-03 | 环境科 | EADDRINUSE                | 端口已被占用              |
| 4   | ENV-04 | 环境科 | EACCES                    | 权限不足                |
| 5   | ENV-05 | 环境科 | ERR_MODULE_NOT_FOUND      | ESM 找不到模块           |
| 6   | NUL-01 | 空值科 | AttributeError            | None 上取属性           |
| 7   | NUL-02 | 空值科 | TypeError                 | 读取 undefined 的属性    |
| 8   | NUL-03 | 空值科 | TypeError                 | 读取 null 的属性         |
| 9   | NUL-04 | 空值科 | TypeError                 | None 不能下标访问         |
| 10  | NUL-05 | 空值科 | TypeError                 | undefined 上调用方法     |
| 11  | SYN-01 | 语法科 | SyntaxError               | Python 语法错误         |
| 12  | SYN-02 | 语法科 | IndentationError          | 缩进不一致               |
| 13  | SYN-03 | 语法科 | SyntaxError               | JS 意外的 token        |
| 14  | SYN-04 | 语法科 | JSONDecodeError           | JSON 解析失败           |
| 15  | SYN-05 | 语法科 | SyntaxError               | JSON 意外结束           |
| 16  | ASY-01 | 异步科 | UnhandledPromiseRejection | 未处理的 Promise 拒绝     |
| 17  | ASY-02 | 异步科 | SyntaxError               | await 用在了非 async 函数 |
| 18  | ASY-03 | 异步科 | TimeoutError              | 请求或任务超时             |
| 19  | ASY-04 | 异步科 | TypeError                 | 对非 Promise 取 then   |
| 20  | ASY-05 | 异步科 | RuntimeError              | 协程未等待 / 事件循环已关闭     |
| 21  | NET-01 | 网络科 | ECONNREFUSED              | 连接被拒绝               |
| 22  | NET-02 | 网络科 | CORSError                 | 跨域被拦截               |
| 23  | NET-03 | 网络科 | HTTP401                   | 401 未授权             |
| 24  | NET-04 | 网络科 | ENOTFOUND                 | 域名解析失败              |
| 25  | NET-05 | 网络科 | HTTP429                   | 429 请求过多            |
| 26  | MEM-01 | 内存科 | HeapOutOfMemory           | Node 堆内存溢出          |
| 27  | MEM-02 | 内存科 | CUDAOutOfMemory           | 显存不足                |
| 28  | MEM-03 | 内存科 | RangeError                | 调用栈溢出               |
| 29  | MEM-04 | 内存科 | MemoryError               | Python 内存耗尽         |
| 30  | MEM-05 | 内存科 | RangeError                | 数组长度非法              |

---

## 环境科（5 位）

### 1. ENV-01 · ModuleNotFoundError

```text
Traceback (most recent call last):
  File "app/main.py", line 3, in <module>
    import requests
ModuleNotFoundError: No module named 'requests'
```

### 2. ENV-02 · CommandNotFound

```text
> vite
'vite' 不是内部或外部命令，也不是可运行的程序
或批处理文件。
npm run dev
```

### 3. ENV-03 · EADDRINUSE

```text
Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1873:16)
    at listenInCluster (node:net:1922:12)
```

### 4. ENV-04 · EACCES

```text
Error: EACCES: permission denied, open '/var/log/app.log'
    at Object.openSync (node:fs:596:3)
    at Object.writeFileSync (node:fs:2322:20)
```

### 5. ENV-05 · ERR_MODULE_NOT_FOUND

```text
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/src/utils' imported from /app/src/index.js
    at new NodeError (node:internal/errors:405:5)
    at finalizeResolution (node:internal/modules/esm/resolve:326:11)
```

---

## 空值科（5 位）

### 6. NUL-01 · AttributeError（None 上取属性）

```text
Traceback (most recent call last):
  File "app/user.py", line 21, in get_display_name
    return user.name.upper()
AttributeError: 'NoneType' object has no attribute 'upper'
```

### 7. NUL-02 · TypeError（读取 undefined 的属性）

```text
TypeError: Cannot read properties of undefined (reading 'avatar')
    at Profile (components/profile.tsx:24:35)
    at renderWithHooks (react-dom.development.js:16305:18)
```

### 8. NUL-03 · TypeError（读取 null 的属性）

```text
TypeError: Cannot read properties of null (reading 'addEventListener')
    at setup (app/main.js:12:9)
```

### 9. NUL-04 · TypeError（None 不能下标访问）

```text
Traceback (most recent call last):
  File "app/data.py", line 18, in <module>
    rows = payload["items"]
TypeError: 'NoneType' object is not subscriptable
```

### 10. NUL-05 · TypeError（undefined 上调用方法）

```text
TypeError: utils.formatDate is not a function
    at render (app/index.js:31:22)
    at list (app/index.js:44:9)
```

---

## 语法科（5 位）

### 11. SYN-01 · SyntaxError（Python）

```text
  File "app/calc.py", line 7
    if n > 0
            ^
SyntaxError: invalid syntax
```

### 12. SYN-02 · IndentationError

```text
  File "app/loop.py", line 6
    print(i)
    ^
IndentationError: unexpected indent
```

### 13. SYN-03 · SyntaxError（JS 意外的 token）

```text
SyntaxError: Unexpected token '<'
    at parse (app/index.js:5:10)
    at compile (app/bundle.js:210:7)
```

### 14. SYN-04 · JSONDecodeError

```text
Traceback (most recent call last):
  File "app/api.py", line 34, in fetch_profile
    data = json.loads(resp.text)
json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)
```

### 15. SYN-05 · SyntaxError（JSON 意外结束）

```text
SyntaxError: Unexpected end of JSON input
    at JSON.parse (<anonymous>)
    at parseConfig (app/config.js:14:23)
```

---

## 异步科（5 位）

### 16. ASY-01 · UnhandledPromiseRejection

```text
(node:1234) UnhandledPromiseRejectionWarning: Error: socket hang up
    at connResetException (node:internal/errors:717:14)
    at Socket.socketOnEnd (node:_http_client:508:23)
```

### 17. ASY-02 · SyntaxError（await 用在非 async 函数）

```text
app/loader.js:6
      await fetch('/api/list')
            ^^^^^

SyntaxError: await is only valid in async functions and the top level bodies of modules
```

### 18. ASY-03 · TimeoutError

```text
FetchError: request to http://localhost:8080/api/orders timed out
    at ClientRequest.<anonymous> (node_modules/node-fetch/lib/index.js:1497:11)
```

### 19. ASY-04 · TypeError（对非 Promise 取 then）

```text
TypeError: userService.load().then is not a function
    at loadUser (app/user.js:12:24)
```

### 20. ASY-05 · RuntimeError（协程未等待）

```text
RuntimeWarning: coroutine 'main' was never awaited
  main()
RuntimeError: Event loop is closed
```

---

## 网络科（5 位）

### 21. NET-01 · ECONNREFUSED

```text
Error: connect ECONNREFUSED 127.0.0.1:5432
    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1595:16)
    at Pool.connect (node_modules/pg/lib/pool.js:54:21)
```

### 22. NET-02 · CORSError

```text
Access to fetch at 'https://api.example.com/user' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

### 23. NET-03 · HTTP401

```text
GET http://localhost:8080/api/me 401 (Unauthorized)
    at fetchProfile (app/services/user.js:22:11)
```

### 24. NET-04 · ENOTFOUND

```text
Error: getaddrinfo ENOTFOUND api.exmaple.com
    at GetAddrInfoReqWrap.onlookup [as oncomplete] (node:dns:107:26)
```

### 25. NET-05 · HTTP429

```text
GET https://api.example.com/search 429 (Too Many Requests)
Retry-After: 30
    at search (app/services/search.js:18:13)
```

---

## 内存科（5 位）

### 26. MEM-01 · HeapOutOfMemory

```text
<--- Last few GCs --->
[1876:0x5f3a240] 12850 ms: Mark-sweep 2029.9 (2056.3) -> 2029.7 (2056.3) MB
FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory
```

### 27. MEM-02 · CUDAOutOfMemory

```text
torch.cuda.OutOfMemoryError: CUDA out of memory. Tried to allocate 2.00 GiB (GPU 0; 23.65 GiB total capacity; 19.42 GiB already allocated)
```

### 28. MEM-03 · RangeError（调用栈溢出）

```text
RangeError: Maximum call stack size exceeded
    at flatten (utils.js:7:14)
    at flatten (utils.js:7:14)
    at flatten (utils.js:7:14)
```

### 29. MEM-04 · MemoryError

```text
Traceback (most recent call last):
  File "app/prepare.py", line 42, in load_dataset
    matrix = np.zeros((458752, 1), dtype="float64")
MemoryError: Unable to allocate 3.42 GiB for an array with shape (458752, 1) and data type float64
```

### 30. MEM-05 · RangeError（数组长度非法）

```text
RangeError: Invalid array length
    at grow (buffer.js:18:15)
    at collect (app/collector.js:37:9)
```