<?php
get_header();
?>

<main id="primary" class="site-main"> 
    <section class="banner"> 
        <video id="background-video" class="banner__video"
               autoplay loop muted playsinline preload="metadata"
               poster="<?php echo esc_url( get_template_directory_uri() . '/assets/images/banner.png' ); ?>">
            <source src="<?php echo esc_url( get_stylesheet_directory_uri() . '/assets/video/hero.mp4' ); ?>"
                    type="video/mp4" media="(min-width: 769px)">
        </video>
        <img class="banner__logo" src="<?php echo get_template_directory_uri() . '/assets/images/logo.png'; ?>" alt="logo"> 
    </section>

    <section id="story" class="story">
        <h2>L'histoire</h2>
        <article class="story__article">
            <p><?php echo get_theme_mod('story'); ?></p>
        </article>
        
        <?php 
        // ✅ Un seul appel au carrousel
        get_template_part('template-parts/swiper'); 
        ?>
        
        <article id="place">
            <div>
                <h3>Le Lieu</h3>
                <p><?php echo get_theme_mod('place'); ?></p>
            </div>

            <img class="cloud cloud--big" 
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/img/big_cloud.png" 
                alt="Grand nuage">
    
   
            <img class="cloud cloud--little" 
                src="<?php echo get_stylesheet_directory_uri(); ?>/assets/img/little_cloud.png" 
                alt="Petit nuage">
                
        </article>
    </section>

    <section id="studio">
        <h2>Studio Koukaki</h2>
        <div>
            <p>Acteur majeur de l'animation, Koukaki est un studio intégré fondé en 2012 qui crée, produit et distribue des programmes originaux dans plus de 190 pays pour les enfants et les adultes. Nous avons deux sections en activité : le long métrage et le court métrage. Nous développons des films fantastiques, principalement autour de la culture de notre pays natal, le Japon.</p>
            <p>Avec une créativité et une capacité d'innovation mondialement reconnues, une expertise éditoriale et commerciale à la pointe de son industrie, le Studio Koukaki se positionne comme un acteur incontournable dans un marché en forte croissance. Koukaki construit chaque année de véritables succès et capitalise sur de puissantes marques historiques. Cette année, il vous présente "Fleurs d'oranger et chats errants".</p>
        </div>
    </section>
            
</main>

<?php
get_footer();