// Benign proof-of-concept: shows that this script executed, and in which origin.
// It does not read, send, or store any data.
(function () {
  console.log("PoC: script executing in origin:", location.origin);
  try {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<div style="position:fixed;top:0;left:0;right:0;z-index:999999;' +
        'background:#b00020;color:#fff;padding:10px 14px;' +
        'font:14px/1.4 monospace;text-align:center">' +
        "PoC — script executing in " + location.origin +
        "</div>"
    );
  } catch (e) {}
  alert("PoC: script executing in " + location.origin);
})();
