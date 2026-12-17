/* Applications explorer: 3D markers <-> list <-> detail panel + camera focus (append to custom.js) */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    var root = document.getElementById('app-explorer');
    if (!root) { return; }

    var viewer  = root.querySelector('model-viewer');
    var markers = root.querySelectorAll('.app-marker');
    var items   = root.querySelectorAll('.app-panel__item');
    var title   = document.getElementById('appPanelTitle');
    var product = document.getElementById('appPanelProduct');
    var text    = document.getElementById('appPanelText');
    var cta     = document.getElementById('appPanelCta');
    var baseHref = cta ? cta.getAttribute('href').split('?')[0] : '';

    var CENTER = [0, 0.7, 0];       // middle of the model (metres)

    function focusCamera(item) {
        if (!viewer || !item.dataset.pos || !item.dataset.orbit) { return; }
        var p = item.dataset.pos.split(' ').map(parseFloat);
        // aim between the marker and the model centre so the whole model stays in frame
        var t = p.map(function (v, i) { return (0.55 * v + 0.45 * CENTER[i]).toFixed(3) + 'm'; });
        var o = item.dataset.orbit.split(' ');
        viewer.cameraTarget = t.join(' ');
        viewer.cameraOrbit  = o[0] + 'deg ' + o[1] + 'deg 3.6m';
    }

    function activate(index, moveCamera) {
        var item = items[index];
        if (!item) { return; }

        title.textContent   = item.dataset.title;
        product.textContent = item.dataset.product;
        text.textContent    = item.dataset.text;
        if (cta) { cta.href = baseHref + '?topic=' + encodeURIComponent(item.dataset.title); }

        markers.forEach(function (m, i) { m.classList.toggle('is-active', i === index); });
        items.forEach(function (b, i) {
            b.classList.toggle('is-active', i === index);
            b.setAttribute('aria-pressed', i === index ? 'true' : 'false');
        });

        if (moveCamera) { focusCamera(item); }
    }

    markers.forEach(function (m) {
        m.addEventListener('click', function () { activate(parseInt(m.dataset.index, 10), true); });
    });
    items.forEach(function (b) {
        b.addEventListener('click', function () { activate(parseInt(b.dataset.index, 10), true); });
    });
});