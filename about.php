<?php require_once __DIR__ . '/global/variable.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>ShieldIQ Insulation- about </title>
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
        /* Put this block at the top of about.php (above <!DOCTYPE html>, after your require_once variable.php) */
        $aimg = 'assets/images/about/';

        $facilityRows = [
            ['Particulars', 'Dummy Content'],
            ['Location',    'Bhayla Village, near Bavla, Ahmedabad, Gujarat'],
            ['Plant area',  '50,000 sq. ft.'],
            ['Line',        'Advanced XLPE foam &amp; air bubble production lines'],
            ['Capacity',    '1,200 metric tonnes per annum'],
            ['Production',  'January 2027'],
        ];
        $missionPoints = [
            'Manufacture insulation that measurably improves energy efficiency, not insulation that merely meets the minimum specification.',
            'Test our products to recognised international standards and publish the results.',
            'Earn contractor, consultant and distributor relationships through reliability and responsiveness, not only price.',
            'Build insulation that supports energy-efficient infrastructure for the long term.',
        ];
        $values = [
            ['icon' => 'value-quality.gif',        'title' => 'Quality',             'text' => 'Same density, thickness and performance in every batch.'],
            ['icon' => 'value-integrity.gif',      'title' => 'Integrity',           'text' => 'We state only what we have tested. “Will” means planned; “is” means done.'],
            ['icon' => 'value-commitment.gif',     'title' => 'Customer Commitment', 'text' => 'A named technical contact and a stated response time.'],
            ['icon' => 'value-sustainability.gif', 'title' => 'Sustainability',      'text' => 'Long service life, so less replacement and lower energy use over the building’s life.'],
        ];
        $leaders = [
            ['image' => 'leader-dharam.png', 'name' => 'Dharam Aggarwal', 'role' => 'Director', 'link' => '#'],
            ['image' => 'leader-dharam.png', 'name' => 'Ricken Shah',     'role' => 'Director', 'link' => '#'],
        ];
   
    ?>
        
        <main class="siq-home abt-page">

            <!-- ============= 1. ABOUT HERO ===================== -->
            <section id="about-hero" class="abt-hero" style="background-image: url('<?= $aimg ?>about_banner.jpg');">
                <div class="container">
                    <div class="abt-hero__content">
                        <h1 class="abt-hero__title">About <strong>ShieldIQ</strong></h1>
                        <p class="abt-hero__text">
                            ShieldIQ stands for intelligent protection against heat.<br>
                            <strong>“Shield”</strong> is the protection. <strong>“IQ”</strong> is the engineering behind it.
                        </p>
                        <p class="abt-hero__text">
                            ShieldIQ was built on a simple observation: Indian industry needs a thermal insulation manufacturer that treats insulation as an engineering problem, not a commodity trade.
                        </p>
                    </div>
                </div>
            </section>

            <!-- =========== 2. OUR STORY ===================== -->
            <section id="about-story" class="abt-story">
                <div class="container">
                    <div class="row align-items-center g-4 g-lg-5">
                        <div class="col-lg-6">
                            <img src="<?= $aimg ?>story-building.png" class="abt-story__img" alt="ShieldIQ manufacturing facility building" loading="lazy">
                        </div>
                        <div class="col-lg-6">
                            <h2 class="abt-heading">Our Story</h2>
                            <p class="abt-story__text">
                                Our manufacturing facility at Bhayla, near Bavla, Ahmedabad, is being set up to serve domestic customers first and export markets as we grow. We make insulation to improve energy efficiency, reduce operating costs and keep buildings and equipment performing for the long term.
                            </p>
                            <p class="abt-story__text">
                                Our team brings together experience in manufacturing, finance, consulting and warehousing. We are starting with foil-faced XLPE foam insulation sheets and air bubble insulation, and plan to add more thermal insulation products over time.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- ========== 3. FACILITY / VISION / MISSION ===================== -->
            <section id="about-facility" class="abt-facility">
                <div class="container">
                    <div class="row g-4 g-lg-5">

                        <div class="col-lg-6">
                            <article class="abt-card abt-facility__card">
                                <header class="abt-card__head">
                                    <h2 class="abt-heading abt-heading--card">Our Facility</h2>
                                    <img class="abt-card__icon" src="<?= $aimg ?>icon-facility.png" alt="" loading="lazy">
                                </header>
                                <p class="abt-facility__text">
                                    Our manufacturing facility is designed to support precision manufacturing, consistent product quality and scalable production. With advanced machinery and a focus on process efficiency, ShieldIQ aims to deliver reliable thermal insulation solutions for industrial and commercial infrastructure.
                                </p>
                                <table class="abt-facility__table">
                                    <tbody>
                                        <?php foreach ($facilityRows as $row): ?>
                                            <tr>
                                                <th scope="row"><?= $row[0] ?></th>
                                                <td><?= $row[1] ?></td>
                                            </tr>
                                        <?php endforeach; ?>
                                    </tbody>
                                </table>
                                <p class="abt-facility__note">
                                    Note: Plant area, production capacity, machinery details and commencement date are illustrative dummy values and must be confirmed by the client before publishing.
                                </p>
                            </article>
                        </div>

                        <div class="col-lg-6 d-flex flex-column gap-4 gap-lg-5">
                            <article class="abt-card abt-vision">
                                <header class="abt-card__head">
                                    <h2 class="abt-heading abt-heading--card">Vision</h2>
                                    <img class="abt-card__icon" src="<?= $aimg ?>icon-vision.png" alt="" loading="lazy">
                                </header>
                                <p class="abt-card__text">
                                    To be the thermal insulation manufacturer Indian industry specifies with confidence, known for consistent quality and performance that is proven by test data, not just claimed.
                                </p>
                            </article>

                            <article class="abt-card abt-mission">
                                <header class="abt-card__head">
                                    <h2 class="abt-heading abt-heading--card">Mission</h2>
                                    <img class="abt-card__icon" src="<?= $aimg ?>icon-mission.png" alt="" loading="lazy">
                                </header>
                                <ul class="abt-mission__list">
                                    <?php foreach ($missionPoints as $point): ?>
                                        <li><?= $point ?></li>
                                    <?php endforeach; ?>
                                </ul>
                            </article>
                        </div>

                    </div>
                </div>
            </section>

            <!-- ========== 4. WHAT WE HOLD OURSELVES TO ===================== -->
            <section id="about-values" class="abt-values">
                <div class="container">
                    <h2 class="abt-values__heading">What we hold ourselves to</h2>
                    <div class="row g-3 g-xl-4">
                        <?php foreach ($values as $v): ?>
                            <div class="col-sm-6 col-lg-3">
                                <article class="abt-values__card">
                                    <img class="abt-values__icon" src="<?= $aimg . $v['icon'] ?>" data-gif="<?= $aimg . $v['icon'] ?>" alt="" loading="lazy">
                                    <h3 class="abt-values__title"><?= $v['title'] ?></h3>
                                    <p class="abt-values__text"><?= $v['text'] ?></p>
                                </article>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </section>

            <!-- =========== 5. LEADERSHIP + GLOBAL FOCUS ===================== -->
            <section id="about-leadership" class="abt-leadership">
                <div class="container">
                    <div class="row g-5">
                        <div class="col-lg-6" id="about-leaders">
                            <h2 class="abt-heading">Leadership</h2>
                            <div class="row g-3 abt-leadership__row">
                                <?php foreach ($leaders as $l): ?>
                                    <div class="col-6">
                                        <article class="abt-leader">
                                            <img class="abt-leader__bg" src="<?= $aimg . $l['image'] ?>" alt="<?= htmlspecialchars($l['name']) ?>" loading="lazy">
                                            <div class="abt-leader__info">
                                                <h3 class="abt-leader__name"><?= $l['name'] ?></h3>
                                                <p class="abt-leader__role"><?= $l['role'] ?></p>
                                            </div>
                                            <a href="<?= $l['link'] ?>" class="abt-leader__arrow" aria-label="View <?= htmlspecialchars($l['name']) ?>"></a>
                                        </article>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>

                        <div class="col-lg-6" id="about-global">
                            <h2 class="abt-heading">Global Focus</h2>
                            <div class="row align-items-center g-4">
                                <div class="col-md-7">
                                    <p class="abt-global__text">
                                        ShieldIQ is being built to serve international as well as domestic markets. As production scales, we will pursue the testing and certifications that export buyers and consultants expect, and work with distributors in our target regions.
                                    </p>
                                    <p class="abt-global__text">
                                        If you are an importer or distributor, we would like to hear from you.
                                    </p>
                                    <a href="contact.php" class="siq-btn siq-btn--primary abt-global__btn">Become a Partner</a>
                                </div>
                                <div class="col-md-5 text-center">
                                    <img class="abt-global__img" src="<?= $aimg ?>global-focus.png" alt="Globe with a red orbit ring" loading="lazy">
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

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
