<div class="file-viewer">
  <label>
    Text file
    <input type="file" accept=".txt,.md,.csv,.json,text/plain"
           onchange="this.files[0]?.text().then((text) => document.getElementById('viewer-text').value = text)">
  </label>
  <textarea id="viewer-text" rows="5" readonly aria-label="Content of the file"
            placeholder="The content appears here"></textarea>
</div>
