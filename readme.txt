=== Exero Cache Pro – IMG, CSS & JS ===
Contributors: exeroarg
Tags: cache, minify, image optimization, webp, performance
Requires at least: 6.9
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Page cache, safe CSS, JS and HTML minification, and image optimization. Simple, professional and 100% free, with no ads.

== Description ==

Exero Cache Pro does the basic, essential things that make a site load fast, without complications and without breaking your theme.

* **Page cache**: stores every page already built, so the server does not have to generate it again on each visit. The cache is cleared automatically when you edit content, menus, widgets or stock. It is never used for logged-in users, or for the WooCommerce cart, checkout and "My account" pages.
* **CSS, JS and HTML minification**: each file is reduced on its own. Files are never combined and their loading order never changes, which is what usually breaks themes. A **test mode** lets you see the result as an administrator before turning it on for every visitor. Files that would not benefit, or that depend on their own location, are left untouched.
* **Images**: compression on upload, maximum width, automatic rotation of phone photos, WebP generation for new uploads, and one-click optimization of the images you already have. Everything runs on your own server: no external services, no quotas.
* **Browser**: browser caching and GZIP compression rules for Apache and LiteSpeed servers. The rules are tested when they are written and removed automatically if the server rejects them.

It is called "Pro" because of what it does, not because of what it costs: every feature is free, forever. There is no paid version, no upsell, no dashboard notices and no ads.

= Good to know =

* Ready to be translated: translations are managed through translate.wordpress.org.
* When the plugin is deactivated it removes everything it added: the `advanced-cache.php` file, the `WP_CACHE` line in `wp-config.php`, its rules in `.htaccess` and its cache folder.
* The page cache is not available on multisite networks yet. Minification and image optimization work normally there.

= Privacy =

This plugin does not connect to any external service and does not collect any data. The only request it makes is to your own site's home page, right after writing its `.htaccess` rules, to confirm that the site still responds.

Made by [Exero Estudios](https://exero.ar).

== Installation ==

1. Install the plugin from Plugins → Add New, or upload the ZIP file from Plugins → Add New → Upload Plugin.
2. Activate it.
3. Open "Exero Cache Pro" in the left-hand menu. The page cache is already working.
4. To minify, choose "Test mode", browse your site, and if everything looks right switch to "On for everyone".

== Frequently Asked Questions ==

= Something looks wrong after turning minification on =

Switch back to test mode or turn minification off. If you can tell which file causes the problem, add part of its name to the "Do not minify these files" box.

= Does it work with WooCommerce? =

Yes. The cart, checkout and "My account" pages are never cached, and neither are the pages of a visitor who has products in the cart.

= How do I know if a page is being served from the cache? =

Open the page in a private window and view its source code: a comment that starts with "Exero Cache Pro" appears at the very end. The response also carries the `X-Exero-Cache: HIT` header.

= What happens if I deactivate it? =

It removes everything it added (`advanced-cache.php`, the `WP_CACHE` line in `wp-config.php` and its rules in `.htaccess`) and deletes the cache.

= Can I use it together with another cache plugin? =

It is better to keep only one. If another cache or optimization plugin is active, the settings screen tells you so.

= Does it work on Nginx? =

Yes. Page cache, minification and image optimization work on any server. Only the browser caching rules need Apache or LiteSpeed, because they are written to `.htaccess`.

== Changelog ==

= 1.2.0 =
* The page cache and HTML minification now use the template enhancement output buffer provided by WordPress. WordPress 6.9 or later is required.
* Minification also finds files when the plugins, themes or uploads directories are in a custom location.
* Translations are now managed through translate.wordpress.org instead of being bundled with the plugin.

= 1.1.0 =
* The settings screen is now in English, with Spanish translations included (es_AR and es_ES).
* The plugin folder and text domain are now `exero-cache-pro`.

= 1.0.2 =
* Minification now leaves alone the files that would not get noticeably smaller and the scripts that depend on their own location.
* License comments are kept in minified CSS and JS.
* Pages that another plugin marks as private are no longer stored.
* The `.htaccess` rules are tested after being written and rolled back automatically if the server rejects them.
* Bulk image optimization skips an image that cannot be processed instead of stopping.
* Recommended cache lifetime is now 10 hours.
* The plugin rewrites its files and clears the cache by itself after an update.
* The page cache is turned off on multisite networks until it is fully supported.

= 1.0.1 =
* New name: Exero Cache Pro, with the official Exero icon.
* The settings screen now has its own entry in the left-hand menu.

= 1.0.0 =
* First version.
