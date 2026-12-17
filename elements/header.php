<?php
// Current page file name, e.g. "about.php"
$currentPage = basename($_SERVER['PHP_SELF']);

// label => file name (edit here when you add pages)
$navItems = [
    'Home'         => 'index.php',
    'About'        => 'about.php',
    'Products'     => 'products.php',
    'Applications' => 'application.php',
    'Contact'      => 'contact.php',
];
?>
<header id="site-header" class="siq-header">
    <nav class="navbar navbar-expand-lg siq-header__nav" aria-label="Main navigation">
        <div class="container">
            
            <a class="navbar-brand siq-header__brand" href="<?php echo $site_url ?>index.php" aria-label="Shield IQ home">
                <img src="<?php echo $site_url ?>assets/images/shield-iq-logo.png" alt="Shield IQ – Engineered Insulation" class="siq-header__logo">
            </a>

            <button class="navbar-toggler siq-header__toggler" type="button"
                    data-bs-toggle="collapse" data-bs-target="#siqMainMenu"
                    aria-controls="siqMainMenu" aria-expanded="false" aria-label="Toggle navigation">
                <span class="siq-header__toggler-bar"></span>
            </button>

            <div class="collapse navbar-collapse justify-content-end" id="siqMainMenu">
                <ul class="navbar-nav align-items-lg-center siq-header__menu">

                    <?php foreach ($navItems as $label => $file): ?>
                        <?php $isActive = ($currentPage === $file); ?>
                        <li class="nav-item">
                            <a class="nav-link siq-header__link<?php echo $isActive ? ' is-active' : '' ?>"
                               href="<?php echo $site_url . $file ?>"
                               <?php echo $isActive ? 'aria-current="page"' : '' ?>><?php echo $label ?></a>
                        </li>
                    <?php endforeach; ?>

                    <li class="nav-item siq-header__cta-item">
                        <a href="<?php echo $site_url ?>contact.php" class="siq-btn siq-btn--primary siq-header__cta">Request a Quote</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</header>