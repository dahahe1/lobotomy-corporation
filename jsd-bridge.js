/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"6e23aef0a78f007401cb823520c8602749dd314b","4cfae8a3a5ce52dd0869a245ecef96b621ad45a5","3573de81fb8a17845bf61ddddbed464e8dea2ff2","0916af1615e81d2a2f8b82f5d2582e195086efa2","a62f0dfa74a5b778d84f9e71255913e49f59583f","8b5a58cabfcf8f307f4713204bdfb56dca537976","31d84589c248f6406c8db2c64a0a8af646f7d16a","ab66d7682f46270ff568c19bc7b1a1e680f83914","e38a3838c3fb78d8ea20dabbf17a4683191a6961","7e76270f39a2ae7934156326feca3f06416ed2c7","77859b0e99ecb82e23c2155a6323da7142687d1b","bfce1570a6e2afd32eafcf57832205cdea2a4031","de46993bc8f3f99899697b2bdf73b832989346ec","7a443255907fdaef6d24c85755f39303b8c534fe","6f53f8c369e977a7cc028607bbfbf88f99c56be9","552422674a9c05b4510bbb5c5cdc916b714e0637","4942f53f52dfa23f1f8b81ba1f8ce931792984bc","050276b021108da1fd4dc09f8f4afc0c568829c7","71d14ca8e44758a4912dae99fa7c2a8b00598a5b","5ecf759ea8003a23ce4b917bbb4f793667e87439","5187d2d3340fe0129acba37ff9f4c48c8b7a5319","cc66f9377924bd6617b3f1a29d31967facb6fb85","16abdedf558f0ec346e388fde9e6959a6813cdfb","cc797d60c25020256364b7ee81ff6e0d6c4a3a32","2aa012fead92a368311ea8b9a852357405351d37","1313eeb47471d1909edf38f83026682f13f3a99a","55c768d283f6d25d20a64670a641d8c65ea5fe5b","d58d67c22c9bfa14fe7647f2d04edea793bc2e90","392ea6f767c6e42af97aa4814042c6d63cdbf9da"],"files":{"Build/UnityLoader.js":0,"Build/web.data.unityweb00":[[1,"Build/web.data.unityweb00~00",10485760],[1,"Build/web.data.unityweb00~01",10485760]],"Build/web.data.unityweb01":[[1,"Build/web.data.unityweb01~00",10485760],[1,"Build/web.data.unityweb01~01",10485760]],"Build/web.data.unityweb02":[[2,"Build/web.data.unityweb02~00",10485760],[2,"Build/web.data.unityweb02~01",10485760]],"Build/web.data.unityweb03":[[2,"Build/web.data.unityweb03~00",10485760],[2,"Build/web.data.unityweb03~01",10485760]],"Build/web.data.unityweb04":[[3,"Build/web.data.unityweb04~00",10485760],[3,"Build/web.data.unityweb04~01",10485760]],"Build/web.data.unityweb05":[[3,"Build/web.data.unityweb05~00",10485760],[3,"Build/web.data.unityweb05~01",10485760]],"Build/web.data.unityweb06":[[4,"Build/web.data.unityweb06~00",10485760],[4,"Build/web.data.unityweb06~01",10485760]],"Build/web.data.unityweb07":[[4,"Build/web.data.unityweb07~00",10485760],[4,"Build/web.data.unityweb07~01",10485760]],"Build/web.data.unityweb08":[[5,"Build/web.data.unityweb08~00",10485760],[5,"Build/web.data.unityweb08~01",10485760]],"Build/web.data.unityweb09":[[5,"Build/web.data.unityweb09~00",10485760],[5,"Build/web.data.unityweb09~01",10485760]],"Build/web.data.unityweb10":[[6,"Build/web.data.unityweb10~00",10485760],[6,"Build/web.data.unityweb10~01",10485760]],"Build/web.data.unityweb11":[[6,"Build/web.data.unityweb11~00",10485760],[6,"Build/web.data.unityweb11~01",10485760]],"Build/web.data.unityweb12":[[7,"Build/web.data.unityweb12~00",10485760],[7,"Build/web.data.unityweb12~01",10485760]],"Build/web.data.unityweb13":[[7,"Build/web.data.unityweb13~00",10485760],[7,"Build/web.data.unityweb13~01",10485760]],"Build/web.data.unityweb14":[[8,"Build/web.data.unityweb14~00",10485760],[8,"Build/web.data.unityweb14~01",10485760]],"Build/web.data.unityweb15":[[8,"Build/web.data.unityweb15~00",10485760],[8,"Build/web.data.unityweb15~01",10485760]],"Build/web.data.unityweb16":[[9,"Build/web.data.unityweb16~00",10485760],[9,"Build/web.data.unityweb16~01",10485760]],"Build/web.data.unityweb17":[[9,"Build/web.data.unityweb17~00",10485760],[9,"Build/web.data.unityweb17~01",10485760]],"Build/web.data.unityweb18":[[10,"Build/web.data.unityweb18~00",10485760],[10,"Build/web.data.unityweb18~01",10485760]],"Build/web.data.unityweb19":[[10,"Build/web.data.unityweb19~00",10485760],[10,"Build/web.data.unityweb19~01",10485760]],"Build/web.data.unityweb20":[[11,"Build/web.data.unityweb20~00",10485760],[11,"Build/web.data.unityweb20~01",10485760]],"Build/web.data.unityweb21":[[11,"Build/web.data.unityweb21~00",10485760],[11,"Build/web.data.unityweb21~01",10485760]],"Build/web.data.unityweb22":[[12,"Build/web.data.unityweb22~00",10485760],[12,"Build/web.data.unityweb22~01",10485760]],"Build/web.data.unityweb23":[[12,"Build/web.data.unityweb23~00",10485760],[12,"Build/web.data.unityweb23~01",10485760]],"Build/web.data.unityweb24":[[13,"Build/web.data.unityweb24~00",10485760],[13,"Build/web.data.unityweb24~01",10485760]],"Build/web.data.unityweb25":[[13,"Build/web.data.unityweb25~00",10485760],[13,"Build/web.data.unityweb25~01",10485760]],"Build/web.data.unityweb26":[[14,"Build/web.data.unityweb26~00",10485760],[14,"Build/web.data.unityweb26~01",10485760]],"Build/web.data.unityweb27":[[14,"Build/web.data.unityweb27~00",10485760],[14,"Build/web.data.unityweb27~01",10485760]],"Build/web.data.unityweb28":[[15,"Build/web.data.unityweb28~00",10485760],[15,"Build/web.data.unityweb28~01",10485760]],"Build/web.data.unityweb29":[[15,"Build/web.data.unityweb29~00",10485760],[15,"Build/web.data.unityweb29~01",10485760]],"Build/web.data.unityweb30":[[16,"Build/web.data.unityweb30~00",10485760],[16,"Build/web.data.unityweb30~01",10485760]],"Build/web.data.unityweb31":[[16,"Build/web.data.unityweb31~00",10485760],[16,"Build/web.data.unityweb31~01",10485760]],"Build/web.data.unityweb32":[[17,"Build/web.data.unityweb32~00",10485760],[17,"Build/web.data.unityweb32~01",10485760]],"Build/web.data.unityweb33":[[17,"Build/web.data.unityweb33~00",10485760],[17,"Build/web.data.unityweb33~01",10485760]],"Build/web.data.unityweb34":[[18,"Build/web.data.unityweb34~00",10485760],[18,"Build/web.data.unityweb34~01",10485760]],"Build/web.data.unityweb35":[[18,"Build/web.data.unityweb35~00",10485760],[18,"Build/web.data.unityweb35~01",10485760]],"Build/web.data.unityweb36":[[19,"Build/web.data.unityweb36~00",10485760],[19,"Build/web.data.unityweb36~01",10485760]],"Build/web.data.unityweb37":[[19,"Build/web.data.unityweb37~00",10485760],[19,"Build/web.data.unityweb37~01",10485760]],"Build/web.data.unityweb38":[[20,"Build/web.data.unityweb38~00",10485760],[20,"Build/web.data.unityweb38~01",10485760]],"Build/web.data.unityweb39":[[20,"Build/web.data.unityweb39~00",10485760],[20,"Build/web.data.unityweb39~01",10485760]],"Build/web.data.unityweb40":[[21,"Build/web.data.unityweb40~00",10485760],[21,"Build/web.data.unityweb40~01",10485760]],"Build/web.data.unityweb41":[[21,"Build/web.data.unityweb41~00",10485760],[21,"Build/web.data.unityweb41~01",10485760]],"Build/web.data.unityweb42":[[22,"Build/web.data.unityweb42~00",10485760],[22,"Build/web.data.unityweb42~01",10485760]],"Build/web.data.unityweb43":[[22,"Build/web.data.unityweb43~00",10485760],[22,"Build/web.data.unityweb43~01",10485760]],"Build/web.data.unityweb44":[[23,"Build/web.data.unityweb44~00",10485760],[23,"Build/web.data.unityweb44~01",10485760]],"Build/web.data.unityweb45":[[23,"Build/web.data.unityweb45~00",10485760],[23,"Build/web.data.unityweb45~01",10485760]],"Build/web.data.unityweb46":[[24,"Build/web.data.unityweb46~00",10485760],[24,"Build/web.data.unityweb46~01",10485760]],"Build/web.data.unityweb47":[[24,"Build/web.data.unityweb47~00",10485760],[24,"Build/web.data.unityweb47~01",10485760]],"Build/web.data.unityweb48":[[25,"Build/web.data.unityweb48~00",10485760],[25,"Build/web.data.unityweb48~01",10485760]],"Build/web.data.unityweb49":[[25,"Build/web.data.unityweb49~00",10485760],[25,"Build/web.data.unityweb49~01",10485760]],"Build/web.data.unityweb50":[[26,"Build/web.data.unityweb50~00",10485760],[26,"Build/web.data.unityweb50~01",10485760]],"Build/web.data.unityweb51":[[26,"Build/web.data.unityweb51~00",10485760],[26,"Build/web.data.unityweb51~01",10485760]],"Build/web.data.unityweb52":[[27,"Build/web.data.unityweb52~00",10485760],[27,"Build/web.data.unityweb52~01",10485760]],"Build/web.data.unityweb53":[[27,"Build/web.data.unityweb53~00",10485760],[27,"Build/web.data.unityweb53~01",10485760]],"Build/web.data.unityweb54":[[28,"Build/web.data.unityweb54~00",10485760],[28,"Build/web.data.unityweb54~01",10485760]],"Build/web.data.unityweb55":[[28,"Build/web.data.unityweb55~00",10485760],[28,"Build/web.data.unityweb55~01",10485760]],"Build/web.data.unityweb56":[[29,"Build/web.data.unityweb56~00",10485760],[29,"Build/web.data.unityweb56~01",10485760]],"Build/web.data.unityweb57":29,"Build/web.json":0,"Build/web.wasm.code.unityweb":29,"Build/web.wasm.framework.unityweb":1,"StreamingAssets/DontTouchMeGameShutdown.ogv":1,"index.html":0},"gunzip":[]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
