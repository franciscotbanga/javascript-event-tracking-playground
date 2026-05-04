// Shared helpers for all scenario pages.
// The pixel stub: lets us demonstrate ttq.track(...) calls without sending
// anything to a real TikTok pixel. Each scenario can swap in the real loader
// just by deleting the stub block.

window.PixelStub = (function () {
  let onCall = null;
  let pixelLoaded = null;

  function makeTtq(label) {
    return {
      _pixelId: null,
      load(pixelId) {
        this._pixelId = pixelId;
        if (onCall) onCall({ kind: 'load', pixelId, source: label });
      },
      page() {
        if (onCall) onCall({ kind: 'page', source: label, pixelId: this._pixelId });
      },
      track(eventName, properties) {
        if (onCall) onCall({
          kind: 'track',
          eventName,
          properties: properties || {},
          source: label,
          pixelId: this._pixelId,
        });
      },
      identify(props) {
        if (onCall) onCall({ kind: 'identify', properties: props || {}, source: label, pixelId: this._pixelId });
      },
    };
  }

  return {
    install(label) {
      pixelLoaded = makeTtq(label);
      window.ttq = pixelLoaded;
      return pixelLoaded;
    },
    onCall(fn) { onCall = fn; },
  };
})();

// Console renderer.
function makeConsole($el) {
  let count = 0;
  $el.classList.add('console');
  $el.innerHTML = '<div class="empty">// pixel events will appear here as you fire them</div>';

  function clear() {
    count = 0;
    $el.innerHTML = '<div class="empty">// console cleared</div>';
  }

  function log(call) {
    if (count === 0) $el.innerHTML = '';
    count++;
    const ts = new Date().toLocaleTimeString();
    const lines = [];
    if (call.kind === 'load') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="ev">PIXEL LOADED</span>  pixelId="${call.pixelId}"  source="${call.source}"`);
    } else if (call.kind === 'page') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="ev">ttq.page()</span>  source="${call.source}"`);
    } else if (call.kind === 'track') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="ev">ttq.track('${call.eventName}', ...)</span>  source="${call.source}"`);
      lines.push(`         properties: ${JSON.stringify(call.properties, null, 2).split('\n').join('\n         ')}`);
    } else if (call.kind === 'identify') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="ev">ttq.identify(...)</span>  source="${call.source}"`);
      lines.push(`         properties: ${JSON.stringify(call.properties, null, 2).split('\n').join('\n         ')}`);
    } else if (call.kind === 'warn') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="warn">WARN  ${call.message}</span>`);
    } else if (call.kind === 'err') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="err">ERR   ${call.message}</span>`);
    } else if (call.kind === 'info') {
      lines.push(`<span class="ts">[${ts}]</span> <span class="ts">INFO  ${call.message}</span>`);
    }
    const div = document.createElement('div');
    div.innerHTML = lines.join('<br>');
    $el.appendChild(div);
    $el.scrollTop = $el.scrollHeight;
  }

  return { log, clear };
}

// SHA-256 helper for the PII hashing scenario (browser SubtleCrypto).
async function sha256Hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}
