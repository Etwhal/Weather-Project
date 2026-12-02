// Source - https://stackoverflow.com/a/26298948
// Posted by Paolo Moretti, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-30, License - CC BY-SA 3.0

function readSingleFile(e) {
  var reader = new FileReader();
  reader.onload = function(e) {
    var contents = e.target.result;
    //displayContents(contents);
  };
  reader.readAsText(e.target.result);
  console.log(reader);
}

function displayContents(contents) {
  var element = document.getElementById('test');
  element.textContent = contents;
}

readSingleFile("./config.json");