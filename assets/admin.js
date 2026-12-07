/* Exero Cache Pro: bulk image optimization, one image per request. */
( function () {
	'use strict';

	var cfg = window.ExeroCache;
	var btn = document.getElementById( 'exero-bulk-start' );
	if ( ! cfg || ! btn ) {
		return;
	}
	var bar = document.getElementById( 'exero-bulk-bar' );
	var text = document.getElementById( 'exero-bulk-text' );
	var running = false;
	var saved = 0;
	var failures = 0;

	function formatBytes( bytes ) {
		if ( bytes < 1024 ) {
			return bytes + ' B';
		}
		if ( bytes < 1048576 ) {
			return ( bytes / 1024 ).toFixed( 1 ) + ' KB';
		}
		return ( bytes / 1048576 ).toFixed( 1 ) + ' MB';
	}

	function render( remaining ) {
		var done = cfg.total - remaining;
		var pct = cfg.total ? Math.round( ( done / cfg.total ) * 100 ) : 100;
		bar.style.width = pct + '%';
		text.textContent = cfg.i18n.progress
			.replace( '%1$s', done )
			.replace( '%2$s', cfg.total )
			.replace( '%3$s', formatBytes( saved ) );
	}

	function stop( message ) {
		running = false;
		btn.textContent = cfg.i18n.start;
		if ( message ) {
			text.textContent = message;
		}
	}

	function step() {
		if ( ! running ) {
			return;
		}
		var body = new FormData();
		body.append( 'action', 'exero_cache_bulk_images' );
		body.append( 'nonce', cfg.nonce );

		fetch( cfg.ajax, { method: 'POST', body: body, credentials: 'same-origin' } )
			.then( function ( response ) {
				return response.json();
			} )
			.then( function ( json ) {
				if ( ! json || ! json.success ) {
					throw new Error( json && json.data && json.data.message ? json.data.message : 'Error' );
				}
				failures = 0;
				saved += json.data.saved;
				render( json.data.remaining );
				if ( json.data.remaining > 0 && json.data.done > 0 ) {
					setTimeout( step, 400 );
				} else {
					bar.style.width = '100%';
					stop( cfg.i18n.finished );
					btn.disabled = true;
				}
			} )
			.catch( function ( error ) {
				// The image that failed is already flagged: move on to the next one.
				failures++;
				if ( running && failures < 3 ) {
					setTimeout( step, 1500 );
					return;
				}
				stop( cfg.i18n.error + ' ' + error.message );
			} );
	}

	btn.addEventListener( 'click', function () {
		if ( running ) {
			stop();
			return;
		}
		running = true;
		btn.textContent = cfg.i18n.pause;
		step();
	} );
}() );
