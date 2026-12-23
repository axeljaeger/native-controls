// #region launch
// Called when the user opens a file with the installed app
export function openLaunchedFile(openFile) {
  window.launchQueue?.setConsumer(({ files }) => {
    if (files?.length) openFile(files[0]) // A file handle, like from the file dialog
  })
}
// #endregion launch
