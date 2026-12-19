// SPDX-License-Identifier: AGPL-3.0-or-later

import {Config} from '@app/api/Config';

// Veiled: the fork's default name is Veiled; "Fluxer" stays the unbranded upstream name,
// so a stock-style self-hosted instance that sets no name shows its hostname as before.
const UPSTREAM_PRODUCT_NAME = 'Fluxer';
const VEILED_PRODUCT_NAME = 'Veiled';

let cachedProductName: string | null = null;

export function getDefaultProductName(): string {
	return Config.instance.branding.productName || VEILED_PRODUCT_NAME;
}

export function getInstanceProductName(): string {
	const productName = cachedProductName ?? getDefaultProductName();
	if (Config.instance.selfHosted && isUnbrandedProductName(productName)) {
		return new URL(Config.endpoints.webApp).hostname;
	}
	return productName;
}

export function setCachedProductName(productName: string | null): void {
	cachedProductName = productName;
}

function isUnbrandedProductName(productName: string): boolean {
	const normalized = productName.trim().toLowerCase();
	return normalized === '' || normalized === UPSTREAM_PRODUCT_NAME.toLowerCase();
}
