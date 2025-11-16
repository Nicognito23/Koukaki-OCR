<?php
// 1) Styles: parent puis child (avec cache-busting)
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style(
        'parent-style',
        get_template_directory_uri() . '/style.css',
        [],
        filemtime( get_template_directory() . '/style.css' )
    );

    wp_enqueue_style(
        'child-style',
        get_stylesheet_uri(),
        ['parent-style'],
        filemtime( get_stylesheet_directory() . '/style.css' )
    );
}, 10);

// 2) Scripts du thème enfant (avec cache-busting, en footer)
add_action('wp_enqueue_scripts', function () {
    // Script principal
    $handle   = 'foce-child-main';
    $src      = get_stylesheet_directory_uri() . '/assets/js/main.js';
    $version  = filemtime( get_stylesheet_directory() . '/assets/js/main.js' );
    wp_enqueue_script($handle, $src, [], $version, true);
    
    // Script parallaxe (NOUVEAU)
    wp_enqueue_script(
        'foce-child-parallaxe', 
        get_stylesheet_directory_uri() . '/assets/js/parallaxe.js',
        [], 
        filemtime( get_stylesheet_directory() . '/assets/js/parallaxe.js' ), 
        true
    );

}, 20);

// 3) (Optionnel) Utiliser les options du Customizer du parent dans le child
if ( get_stylesheet() !== get_template() ) {
    add_filter('pre_update_option_theme_mods_' . get_stylesheet(), function ($value, $old_value) {
        update_option('theme_mods_' . get_template(), $value);
        return $old_value;
    }, 10, 2);

    add_filter('pre_option_theme_mods_' . get_stylesheet(), function ($default) {
        return get_option('theme_mods_' . get_template(), $default );
    });
}

// 4) SwiperJS
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('swiper-css', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', [], '11.0.0');
    wp_enqueue_script('swiper-js', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', [], '11.0.0', true);
    wp_enqueue_script('custom-swiper', get_stylesheet_directory_uri() . '/assets/js/swiper.js', ['swiper-js'], '1.0.0', true);
}, 30);