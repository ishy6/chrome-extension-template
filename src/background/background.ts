chrome.runtime.onInstalled.addListener(() => {
  console.log('Chrome 插件已安装');
  
  chrome.storage.local.set({ count: 0 });
});

chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  console.log('Background 收到消息:', request);
  
  if (request.type === 'GET_DATA') {
    chrome.storage.local.get(['count'], (result) => {
      sendResponse({ count: result.count || 0 });
    });
    return true;
  }
  
  if (request.type === 'LOG') {
    console.log('来自 content script 的日志:', request.message);
  }
});

chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    console.log('页面加载完成:', tab.url);
  }
});
