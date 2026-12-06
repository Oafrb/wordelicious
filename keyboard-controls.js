(function () {
  "use strict";

  var arrowKeys = {
    Enter: { key: "ArrowRight", code: "ArrowRight", keyCode: 39 },
    Backspace: { key: "ArrowLeft", code: "ArrowLeft", keyCode: 37 }
  };

  function isTextEntry(target) {
    return target instanceof Element && target.closest(
      'input, textarea, select, [contenteditable="true"], [role="textbox"]'
    );
  }

  function remapArrowKey(event) {
    var mapping = arrowKeys[event.key] ||
      (event.keyCode === 13 ? arrowKeys.Enter :
       event.keyCode === 8 ? arrowKeys.Backspace : null);

    if (!mapping || isTextEntry(event.target)) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    document.dispatchEvent(new KeyboardEvent(event.type, {
      key: mapping.key,
      code: mapping.code,
      keyCode: mapping.keyCode,
      which: mapping.keyCode,
      bubbles: true,
      cancelable: true,
      repeat: event.repeat
    }));
  }

  document.addEventListener("keydown", remapArrowKey, true);
  document.addEventListener("keyup", remapArrowKey, true);
})();
