export const EXAMPLES = [
  {
    label: "Python 模块找不到",
    raw: `Traceback (most recent call last):
  File "app/main.py", line 3, in <module>
    import requests
ModuleNotFoundError: No module named 'requests'`,
  },
  {
    label: "JS 读到空对象",
    raw: `TypeError: Cannot read properties of undefined (reading 'name')
    at renderProfile (src/components/Profile.tsx:42:18)
    at processChild (node_modules/react-dom/cjs/react-dom.development.js:100)`,
  },
  {
    label: "Node 端口被占用",
    raw: `Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle (node:net:1908:16)
    at listenInCluster (node:net:1965:12)`,
  },
];
