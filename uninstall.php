<?php
/**
 * Uninstall handler for AwoSocial.
 */
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'awosocial_workspace_v1' );
delete_option( 'awosocial_workspace_backup_v1' );
delete_option( 'awosocial_active_banner_v1' );
delete_option( 'awosocial_calendar_cache_v1' );
delete_option( 'awosocial_brand_bridge_v1' );
delete_option( 'awosocial_crm_bridge_v1' );
