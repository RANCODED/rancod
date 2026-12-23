(function () {
  function getLocalUrl(event) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return null;
    }

    var target = event.target;
    if (!(target instanceof Element)) return null;

    var link = target.closest("a[href]");
    if (!link) return null;

    var href = link.getAttribute("href");
    if (!href || href.charAt(0) === "#") return null;
    if (/^(?:mailto:|tel:|javascript:|data:|blob:)/i.test(href)) return null;
    if (link.hasAttribute("download")) return null;
    if (link.target && link.target !== "_self") return null;

    var url;
    try {
      url = new URL(href, document.baseURI);
    } catch (error) {
      return null;
    }
    if (
      url.protocol !== "http:" &&
      url.protocol !== "https:" &&
      url.protocol !== "file:"
    ) {
      return null;
    }
    if (url.origin !== window.location.origin) return null;

    var path = url.pathname;
    if (path.charAt(path.length - 1) === "/") {
      url.pathname = path + "index.html";
    } else {
      var lastSegment = path.slice(path.lastIndexOf("/") + 1);
      if (!/\.html$/i.test(lastSegment)) {
        if (lastSegment.indexOf(".") !== -1) return null;
        url.pathname = path + ".html";
      }
    }

    return url;
  }

  window.addEventListener(
    "click",
    function (event) {
      var url = getLocalUrl(event);
      if (!url) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      window.location.assign(url.href);
    },
    true
  );
})();
