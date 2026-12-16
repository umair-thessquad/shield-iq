<?php require_once __DIR__ . '/global/variable.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ShieldIQ Insulation</title>
<!-- <link rel="stylesheet" href="assets/css/style.css"> -->
<!-- Bootstrap 5 CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">

<!-- Bootstrap Icons (used by the footer social icons) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

<!-- Project CSS: Bootstrap must come first so your styles can override it -->
<link rel="stylesheet" href="assets/css/custom.css">
<!-- <link rel="stylesheet" href="assets/css/style.css"> -->

</head>
<body>

<?php require_once 'elements/header.php'; ?>

<?php
/**
 * Shield IQ – Home page
 * Every home section lives in this file. Each section has its own id and a
 * "siq-" prefixed root class so styles never collide with other pages.
 *
 * Image folder : assets/images/home/
 * Repeated blocks (hero slides, process cards, products, why cards, industries)
 * are driven by the arrays below. Edit the arrays, not the markup.
 */

$img = 'assets/images/home/';

/* ---------- Hero ---------- */
$heroSlides = [
    ['image' => 'hero-image.png'],
    ['image' => 'hero-image.png'],
    ['image' => 'hero-image.png'],
    ['image' => 'hero-image.png'],
];

/* ---------- How our insulation works ---------- */
$howItWorks = [
    ['image' => 'how-reflects-heat.png', 'title' => 'Reflects Radiant Heat', 'text' => 'The aluminium foil face bounces radiant heat back before it reaches the foam.'],
    ['image' => 'how-slows-heat.png', 'title' => 'Slows Conducted Heat', 'text' => 'Millions of sealed foam cells trap still air, so heat crawls through instead of flowing.'],
    ['image' => 'how-blocks-moisture.png', 'title' => 'Blocks Moisture', 'text' => 'Closed cells and the foil vapour barrier stop condensation from soaking in on chilled lines and ducts.'],
];

/* ---------- Products ---------- */
$products = [
    [
        'image' => 'product-xlpe-foam.png',
        'strong' => 'Foil-faced XLPE Foam',
        'light' => 'Insulation Sheets',
        'text' => 'Closed-cell, cross-linked polyethylene foam laminated with aluminium foil. For HVAC ducts, chilled-water lines, cold storage and industrial roofs and walls.',
        'link' => 'products.php',
    ],
    [
        'image' => 'product-air-bubble.png',
        'strong' => 'Air Bubble',
        'light' => 'Insulation Sheets',
        'text' => 'Polyethylene air bubble films with aluminium foil on both sides. The foil reflects radiant heat; trapped air slows conducted heat. Made in two builds.',
        'link' => 'products.php',
    ],
];

/* ---------- Why Shield IQ ---------- */
$whyCards = [
    ['image' => 'built-for-application.png', 'title' => 'Built for the<br>application', 'text' => 'We match thickness and finish to where the insulation goes: ducting, chilled-water lines, cold storage or PEB roofing.'],
    ['image' => 'consistency.png', 'title' => 'Consistency<br>you can specify', 'text' => 'Millions of sealed foam cells trap still air, so heat crawls through instead of flowing.'],
    ['image' => 'technical-support.png', 'title' => 'Direct technical<br>support', 'text' => 'Talk to the people who make the product, not a call centre. Contact and response time'],
    ['image' => 'built-to-scale.png', 'title' => 'Built to<br>scale', 'text' => 'Our facility near Ahmedabad is set up for domestic demand now and export orders as the range grows.'],
];

/* ---------- Industries (GIF icons) ---------- */
$industries = [
    ['icon' => 'industry-hvac.gif', 'label' => 'HVAC and<br>Refrigeration'],
    ['icon' => 'industry-warehousing.gif', 'label' => 'Warehousing<br>and Logistics'],
    ['icon' => 'industry-peb.gif', 'label' => 'PEB<br>Buildings'],
    ['icon' => 'industry-manufacturing.gif', 'label' => 'Industrial<br>Manufacturing'],
    ['icon' => 'commercial-construction.gif', 'label' => 'Commercial<br>Construction'],
    ['icon' => 'industry-infrastructure.gif', 'label' => 'Infrastructure'],
    ['icon' => 'industry-cold-chain.gif', 'label' => 'Cold Chain'],
    ['icon' => 'industry-pharma.gif', 'label' => 'Pharmaceutical'],
    ['icon' => 'industry-food.gif', 'label' => 'Food Processing'],
    ['icon' => 'industry-mechanical.gif', 'label' => 'Mechanical and<br>Process Industries'],
];

?>

<main class="siq-home">

    <!-- ===================== 1. HERO ===================== -->
    <section id="home-hero" class="siq-hero" aria-label="Shield IQ introduction">
        <div id="siqHeroCarousel" class="carousel slide carousel-fade siq-hero__carousel" data-bs-ride="carousel" data-bs-interval="5000">

            <div class="carousel-indicators siq-hero__dots">
                <?php foreach ($heroSlides as $i => $slide): ?>
                            <button type="button" data-bs-target="#siqHeroCarousel" data-bs-slide-to="<?= $i ?>"
                                    class="<?= $i === 0 ? 'active' : '' ?>" <?= $i === 0 ? 'aria-current="true"' : '' ?>
                                    aria-label="Slide <?= $i + 1 ?>"></button>
                <?php endforeach; ?>
            </div>

            <div class="carousel-inner">
                <?php foreach ($heroSlides as $i => $slide): ?>
                            <div class="carousel-item siq-hero__slide <?= $i === 0 ? 'active' : '' ?>">
                                <img class="siq-hero__bg" src="<?= $img . $slide['image'] ?>" alt=""
                                     <?= $i === 0 ? 'fetchpriority="high"' : 'loading="lazy"' ?>>
                                <div class="container siq-hero__container">
                                    <div class="siq-hero__content">
                                        <h1 class="siq-hero__title">
                                            <strong>Engineered Thermal Insulation for</strong> India's Industrial and Commercial Infrastructure
                                        </h1>
                                        <p class="siq-hero__text">
                                            Foil-faced XLPE foam insulation for HVAC, cold storage and industrial buildings, made in Ahmedabad for jobs where thermal performance cannot be an afterthought.
                                        </p>
                                        <div class="siq-hero__actions">
                                            <a href="contact.php" class="siq-btn siq-btn--primary">Request a Quote</a>
                                            <a href="products.php" class="siq-btn siq-btn--outline">View Products</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ===================== 2. ABOUT ===================== -->
    <section id="home-about" class="siq-about">
        <div class="container">
            <div class="row align-items-center g-4 g-lg-5">
                <div class="col-lg-6">
                    <div class="siq-about__media">
                        <img src="<?= $img ?>home-about-factory.png" class="siq-about__img" alt="Shield IQ insulation sheets and roll in front of an industrial building" loading="lazy">
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="siq-about__content">
                        <h2 class="siq-about__title">Insulation treated as an<br>engineering problem,<br>not a commodity</h2>
                        <p class="siq-about__text">
                            ShieldIQ Insulation Pvt. Ltd. makes thermal insulation near Ahmedabad, Gujarat. We work with HVAC contractors, EPC firms, PEB manufacturers and industrial developers who need insulation that holds up under real operating conditions, not just on a spec sheet.
                        </p>
                        <a href="about.php" class="siq-btn siq-btn--primary siq-about__btn">Know More</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ===================== 3. HOW IT WORKS ===================== -->
    <section id="home-how-it-works" class="siq-how">
        <div class="container">
            <h2 class="siq-how__heading">How Our Insulation Works</h2>
            <div class="row siq-how__row justify-content-center">
                <?php foreach ($howItWorks as $item): ?>
                            <div class="col-md-6 col-lg-4">
                                <article class="siq-how__card">
                                    <div class="siq-how__media">
                                        <img src="<?= $img . $item['image'] ?>" alt="<?= htmlspecialchars($item['title']) ?>" loading="lazy">
                                    </div>
                                    <h3 class="siq-how__title"><?= $item['title'] ?></h3>
                                    <p class="siq-how__text"><?= $item['text'] ?></p>
                                </article>
                            </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ===================== 4. PRODUCTS ===================== -->
    <section id="home-products" class="siq-products">
        <div class="container">
            <h2 class="siq-products__heading">Our Products</h2>
            <div class="row g-5">
                <?php foreach ($products as $p): ?>
                            <div class="col-md-6">
                                <article class="siq-products__card">
                                    <div class="siq-products__media">
                                        <img src="<?= $img . $p['image'] ?>" alt="<?= htmlspecialchars($p['strong'] . ' ' . $p['light']) ?>" loading="lazy">
                                    </div>
                                    <div class="siq-products__body">
                                        <h3 class="siq-products__title"><strong><?= $p['strong'] ?></strong> <?= $p['light'] ?></h3>
                                        <div class="siq-products__foot">
                                            <p class="siq-products__text"><?= $p['text'] ?></p>
                                            <a href="<?= $p['link'] ?>" class="siq-products__arrow" aria-label="View <?= htmlspecialchars($p['strong']) ?>"></a>
                                        </div>
                                    </div>
                                </article>
                            </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ===================== 5. WHY SHIELD IQ ===================== -->
    <section id="home-why" class="siq-why">
        <div class="container">
            <h2 class="siq-why__heading">Why Shield IQ?</h2>
            <div class="row g-3 g-xl-4">
                <?php foreach ($whyCards as $c): ?>
                            <div class="col-sm-6 col-lg-3">
                                <article class="siq-why__card">
                                    <img class="siq-why__icon" src="<?= $img . $c['image'] ?>" alt="" loading="lazy">
                                    <h3 class="siq-why__title"><?= $c['title'] ?></h3>
                                    <p class="siq-why__text"><?= $c['text'] ?></p>
                                </article>
                            </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- ===================== 6. INDUSTRIES + 7. DATA SHEET CTA ===================== -->
    <div class="siq-band-light">
        <section id="home-industries" class="siq-industries">
            <div class="container">
                <h2 class="siq-industries__heading">Industries We Serve</h2>
                <div class="row row-cols-2 row-cols-md-3 row-cols-xl-5 g-3">
                    <?php foreach ($industries as $ind): ?>
                                <div class="col">
                                    <div class="siq-industries__item">
                                        <span class="siq-industries__icon">
                                            <img src="<?= $img . $ind['icon'] ?>" data-gif="<?= $img . $ind['icon'] ?>" alt="" loading="lazy">
                                        </span>
                                        <span class="siq-industries__label"><?= $ind['label'] ?></span>
                                    </div>
                                </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </section>

        <section id="home-datasheet" class="siq-datasheet">
            <div class="container">
                <div class="siq-datasheet__banner" style="--siq-datasheet-bg: url('<?= $img ?>datasheet-banner.png');">
                    <div class="siq-datasheet__content">
                        <h2 class="siq-datasheet__title">Need the technical data sheet?</h2>
                        <p class="siq-datasheet__text">Data sheets and test reports are published at launch.<br>Until then, request one with your enquiry.</p>
                    </div>
                    <a href="contact.php" class="siq-btn siq-btn--primary siq-datasheet__btn">Request Data Sheet</a>
                </div>
            </div>
        </section>
    </div>
</main>


<!-- footer section -->
<?php require_once 'elements/footer.php'; ?>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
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
