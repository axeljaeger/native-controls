// #region store
// A tiny key-value store. localStorage only takes strings, IndexedDB also file handles.
function openStore() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('files-guide', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('lists')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function useStore(mode, action) {
  const database = await openStore()
  try {
    return await new Promise((resolve, reject) => {
      const request = action(database.transaction('lists', mode).objectStore('lists'))
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } finally {
    database.close()
  }
}

const load = () => useStore('readonly', (store) => store.get('recent'))
const store = (handles) => useStore('readwrite', (store) => store.put(handles, 'recent'))
// #endregion store

// #region recent-files
export function recentFiles(list, clearButton, openFile) {
  // One change after the other, so that none gets lost
  let queue = load().then((handles) => render(handles ?? [])).catch(console.warn)
  const enqueue = (change) => { queue = queue.then(change).catch(console.warn) }

  async function add(handle) {
    const handles = await load() ?? []
    // Two handles can point to the same file, === does not notice that
    const same = await Promise.all(handles.map((other) => other.isSameEntry(handle)))
    await update([handle, ...handles.filter((_, index) => !same[index])].slice(0, 5))
  }

  async function update(handles) {
    await store(handles)
    render(handles)
  }

  function render(handles) {
    list.replaceChildren(...handles.map((handle) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = handle.name
      button.onclick = () => reopen(handle)
      const item = document.createElement('li')
      item.append(button)
      return item
    }))
    clearButton.hidden = !handles.length
  }

  async function reopen(handle) {
    // After a restart, the browser may ask again. This needs a click.
    const permission = await handle.requestPermission({ mode: 'readwrite' })
    if (permission === 'granted') await openFile(handle)
  }

  clearButton.onclick = () => enqueue(() => update([]))

  return { add: (handle) => enqueue(() => add(handle)) }
}
// #endregion recent-files
