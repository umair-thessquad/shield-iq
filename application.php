<?php require_once __DIR__ . '/global/variable.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>ShieldIQ Insulation- Application and Industries
    </title>
    <!-- <link rel="stylesheet" href="assets/css/style.css"> -->
    <!-- Bootstrap 5 CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">

    <!-- Bootstrap Icons (used by the footer social icons) -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- Project CSS: Bootstrap must come first so your styles can override it -->
    <link rel="stylesheet" href="assets/css/custom.css">
    <!-- <link rel="stylesheet" href="assets/css/style.css"> -->

     <style>
       
        @media (max-width: 767.98px) {
            .app-explorer .container {
                --bs-gutter-x: 30px;
            }
        }
     </style>
</head>
<body>

    <?php require_once 'elements/header.php'; ?>

    <?php
        /* Put at the top of applications.php, after your require_once variable.php */
        $aimg  = 'assets/images/applications/';   // page images
        $himg  = 'assets/images/home/';           // reuse the home industry icons (GIFs)

        /* 3D model + explorer hotspots
        pos    = marker position on the model (metres, model coordinates)
        normal = direction the marker surface faces (used to dim it when hidden)
        orbit  = camera angle used when this item is selected: "theta phi" in degrees */
        $modelFile = 'assets/models/Application-Structure_File.glb';

        $hotspots = [
            ['title' => 'Roof Insulation',  'product' => 'Air Bubble 7-Layer or 9-Layer', 'pos' => '0.45 1.245 -0.35', 'normal' => '0 1 0',  'orbit' => '140 55',
            'text' => 'Laid under metal roof sheets on PEBs and warehouses. The foil faces reflect the sun’s radiant heat before it reaches the space below.'],
            ['title' => 'HVAC Ducting',          'product' => 'Foil-faced XLPE Foam',          'pos' => '-0.1 0.86 0.315', 'normal' => '0 0 -1', 'orbit' => '172 90',
            'text' => 'Wrapped around supply and return ducts to cut heat gain and stop condensation on the duct surface.'],
            ['title' => 'Chilled-Water Pipeline','product' => 'Foil-faced XLPE Foam',          'pos' => '-0.5 0.65 0.436',  'normal' => '0 0 -1', 'orbit' => '165 78',
            'text' => 'Closed-cell foam with a foil vapour barrier keeps chilled lines cold and dry along their full length.'],
            ['title' => 'Cold Room',             'product' => 'Foil-faced XLPE Foam',          'pos' => '-1.1 0.78 -0.1',  'normal' => '0 1 0',  'orbit' => '170 66',
            'text' => 'Lines walls and ceilings to hold stable temperatures and reduce the load on refrigeration.'],
            ['title' => 'Walls & Cladding',      'product' => 'Air Bubble or XLPE',            'pos' => '1.5 0.65 0',      'normal' => '1 0 0',  'orbit' => '120 62',
            'text' => 'Fitted behind metal wall cladding to reflect radiant heat and slow conducted heat into the building.'],
        ];

        /* Industries (icons reuse the home GIFs) */
        $industries = [
            ['icon' => 'industry-hvac.gif',          'title' => 'HVAC &amp;<br>Refrigeration',      'text' => 'Ducts, Air-conditioning Systems, Chilled-water Pipelines',        'product' => 'Foil-faced XLPE'],
            ['icon' => 'industry-warehousing.gif',   'title' => 'Warehousing<br>&amp; Logistics',    'text' => 'Roof and Wall Insulation, Stable Indoor Temperatures',            'product' => 'Air bubble 7 / 9-layer'],
            ['icon' => 'industry-peb.gif',           'title' => 'PEB<br>Buildings',                  'text' => 'Metal Roofing and Wall Cladding Systems',                         'product' => 'Air bubble or XLPE'],
            ['icon' => 'industry-manufacturing.gif', 'title' => 'Industrial<br>Manufacturing',       'text' => 'Plant Roofs, Walls, Equipment and Mechanical Insulation',         'product' => 'Foil-faced XLPE'],
            ['icon' => 'commercial-construction.gif',    'title' => 'Commercial<br>Construction',        'text' => 'Malls, Offices, Hotels, Institutional Buildings',                 'product' => 'Foil-faced XLPE'],
            ['icon' => 'industry-infrastructure.gif','title' => 'Infrastructure',                    'text' => 'Large Public and Industrial Projects',                            'product' => 'By specification'],
            ['icon' => 'industry-cold-chain.gif',    'title' => 'Cold Chain',                        'text' => 'Cold Rooms, Cold Storage, Transport Containers',                  'product' => 'Foil-faced XLPE'],
            ['icon' => 'industry-pharma.gif',        'title' => 'Pharmaceutical',                    'text' => 'Clean Rooms and Controlled Environments',                         'product' => 'Foil-faced XLPE'],
            ['icon' => 'industry-food.gif',          'title' => 'Food<br>Processing',                'text' => 'Plants and Temperature-controlled Areas',                         'product' => 'Foil-faced XLPE'],
            ['icon' => 'industry-mechanical.gif',    'title' => 'Mechanical &amp;<br>Process Industries', 'text' => 'Pipework, Equipment and Process Lines',                    'product' => 'Foil-faced XLPE'],
        ];

        /* Who we work with */
        $audiences = [
            ['who' => 'HVAC and Mechanical Contractors, EPC Firms',        'matters' => 'Price, Availability, Easy Installation, No Callbacks For Condensation', 'cta' => 'Request A Quote',       'link' => 'contact.php'],
            ['who' => 'PEB Manufacturers, Warehouse Developers, Builders', 'matters' => 'Roof and Wall Performance, Bulk Supply, Lead Time',                      'cta' => 'Quote With Quantity',   'link' => 'contact.php'],
            ['who' => 'Architects, Consultants, Project Companies',        'matters' => 'Test Data, Standards Compliance, Reference Projects',                   'cta' => 'Request Data Sheet',    'link' => 'contact.php'],
            ['who' => 'OEMs',                                              'matters' => 'Custom Sizes, Repeatable Quality, Supply Continuity',                   'cta' => 'Discuss A Custom Need', 'link' => 'contact.php'],
            ['who' => 'Distributors and Importers',                        'matters' => 'Margin, Support, Regional Coverage',                                    'cta' => 'Become A Partner',      'link' => 'contact.php'],
        ];
        ?>

    <main class="siq-home app-page">

        <!-- ===================== 1. APPLICATIONS EXPLORER ===================== -->
        <section id="app-explorer" class="app-explorer">
            <div class="container">
                <h1 class="app-explorer__title">Applications <span>&amp;</span> Industries</h1>
                <p class="app-explorer__sub">Explore a warehouse cut-away to see where each product goes, then find your sector below.</p>

                <div class="row g-4 align-items-stretch">

                    <!-- 3D viewer with markers -->
                    <div class="col-xl-7">
                        <div class="app-viewer">
                            <model-viewer
                                class="app-viewer__model"
                                src="<?= $site_url . $modelFile ?>"
                                alt="3D warehouse cut-away showing where each insulation product is used"
                                camera-controls
                                disable-zoom
                                touch-action="pan-y"
                                camera-orbit="150deg 64deg 5.8m"
                                min-camera-orbit="auto 25deg 2.5m"
                                max-camera-orbit="auto 88deg 9m"
                                field-of-view="30deg"
                                interpolation-decay="90"
                                shadow-intensity="1"
                                shadow-softness="1"
                                exposure="1.1"
                                tone-mapping="neutral"
                                environment-image="neutral"
                                reveal="auto">

                                <div class="app-viewer__loading" slot="poster">Loading 3D model…</div>

                                <?php foreach ($hotspots as $i => $h): ?>
                                    <button type="button"
                                            class="app-marker<?= $i === 0 ? ' is-active' : '' ?>"
                                            slot="hotspot-<?= $i + 1 ?>"
                                            data-position="<?= implode('m ', explode(' ', $h['pos'])) ?>m"
                                            data-normal="<?= implode('m ', explode(' ', $h['normal'])) ?>m"
                                            data-visibility-attribute="data-visible"
                                            data-index="<?= $i ?>"
                                            aria-label="<?= htmlspecialchars($h['title']) ?>"><?= $i + 1 ?></button>
                                <?php endforeach; ?>
                            </model-viewer>
                            <p class="app-viewer__hint">Drag to Rotate &bull; Tap a Marker</p>
                        </div>
                    </div>

                    <!-- Detail panel -->
                    <div class="col-lg-5">
                        <aside class="app-panel" aria-live="polite">
                            <h2 class="app-panel__title" id="appPanelTitle"><?= $hotspots[0]['title'] ?></h2>
                            <p class="app-panel__product" id="appPanelProduct"><?= $hotspots[0]['product'] ?></p>
                            <p class="app-panel__text" id="appPanelText"><?= $hotspots[0]['text'] ?></p>

                            <ul class="app-panel__list">
                                <?php foreach ($hotspots as $i => $h): ?>
                                    <li>
                                        <button type="button"
                                                class="app-panel__item<?= $i === 0 ? ' is-active' : '' ?>"
                                                data-index="<?= $i ?>"
                                                data-title="<?= htmlspecialchars($h['title']) ?>"
                                                data-product="<?= htmlspecialchars($h['product']) ?>"
                                                data-text="<?= htmlspecialchars($h['text']) ?>"
                                                data-pos="<?= $h['pos'] ?>"
                                                data-orbit="<?= $h['orbit'] ?>">
                                            <span class="app-panel__num"><?= $i + 1 ?></span>
                                            <?= htmlspecialchars($h['title']) ?>
                                        </button>
                                    </li>
                                <?php endforeach; ?>
                            </ul>

                            <a href="<?php echo $site_url ?>contact.php" class="siq-btn siq-btn--primary app-panel__cta" id="appPanelCta">Get A Quote for This</a>
                        </aside>
                    </div>
                </div>
            </div>
        </section>

        <!-- ===================== 2. INDUSTRIES WE SERVE ===================== -->
        <section id="app-industries" class="app-industries">
            <div class="container">
                <div class="app-head">
                    <h2 class="app-head__title">Industries We Serve</h2>
                    <p class="app-head__note">Recommended thickness and finish for each sector will come from our technical team.</p>
                </div>

                <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
                    <?php foreach ($industries as $ind): ?>
                        <div class="col">
                            <article class="app-ind">
                                <header class="app-ind__head">
                                    <h3 class="app-ind__title"><?= $ind['title'] ?></h3>
                                    <img class="app-ind__icon" src="<?= $himg . $ind['icon'] ?>" data-gif="<?= $himg . $ind['icon'] ?>" alt="" loading="lazy">
                                </header>
                                <p class="app-ind__text"><?= $ind['text'] ?></p>
                                <p class="app-ind__meta">
                                    Typical product: <?= $ind['product'] ?><br>
                                    Recommended thickness and finish: from our technical team
                                </p>
                                <a href="<?php echo $site_url ?>contact.php" class="siq-btn siq-btn--primary app-ind__btn">Get a Quote</a>
                            </article>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>

        <!-- ===================== 3. WHO WE WORK WITH ===================== -->
        <section id="app-who" class="app-who">
            <div class="container">
                <div class="app-head">
                    <h2 class="app-head__title">Who we work with</h2>
                    <p class="app-head__note">Pick the route that fits how you buy.</p>
                </div>

                <div class="app-who__wrap table-responsive">
                    <table class="app-who__table">
                        <thead>
                            <tr>
                                <th scope="col">You are</th>
                                <th scope="col">What matters to you</th>
                                <th scope="col">Next step</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($audiences as $a): ?>
                                <tr>
                                    <th scope="row"><?= $a['who'] ?></th>
                                    <td><?= $a['matters'] ?></td>
                                    <td><a href="<?php echo $site_url . $a['link'] ?>"><?= $a['cta'] ?></a></td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

    </main>

    <!-- 3D viewer library (Google model-viewer, pinned version) -->
    <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"></script>

    <!-- footer section -->
    <?php require_once 'elements/footer.php'; ?>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"> </script>
    <script src="assets/js/script.js"></script>
    <script src="assets/js/custom.js"></script>

    <script>
        /* Industries: still frame by default, GIF plays on hover (mouse devices only) */
        document.addEventListener('DOMContentLoaded', function () {
        'use strict';

        // Touch devices have no hover, so leave the GIFs playing
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) { return; }

        document.querySelectorAll('#home-industries .siq-industries__item').forEach(function (item) {
            var img = item.querySelector('img[data-gif]');
            if (!img) { return; }

            var gifSrc = img.getAttribute('data-gif');

            function bind(stillSrc) {
                img.src = stillSrc;
                item.addEventListener('mouseenter', function () { img.src = gifSrc; });   // restarts the GIF
                item.addEventListener('mouseleave', function () { img.src = stillSrc; });
            }

            // Optional: use your own still image if you add data-static="...png" on the <img>
            var staticSrc = img.getAttribute('data-static');
            if (staticSrc) { bind(staticSrc); return; }

            // Otherwise, capture the first frame of the GIF
            var loader = new Image();
            loader.onload = function () {
                try {
                    var canvas = document.createElement('canvas');
                    canvas.width = loader.naturalWidth;
                    canvas.height = loader.naturalHeight;
                    canvas.getContext('2d').drawImage(loader, 0, 0);
                    bind(canvas.toDataURL('image/png'));
                } catch (e) { /* if capture fails, the GIF just keeps playing */ }
            };
            loader.src = gifSrc;
        });
    });
    </script>

</body>
</html>
