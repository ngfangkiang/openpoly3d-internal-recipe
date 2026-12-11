// Asset: heavy_stainless_stockpot | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center | Shading: hybrid

export const meta = {
    id: 'heavy_stainless_stockpot',
    name: 'Heavy Stainless Stockpot',
    pack: 'food_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['culinary_food', 'surface_placement'],
    sceneTags: ['stockpot', 'pot', 'kitchen', 'cookware', 'stainless_steel', 'cooking', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'copper_classic', 'cast_iron_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potRadius: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.22, step: 0.02 },
        potHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.0, max: 0.90, step: 0.05 },
        hasSteamVfx: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed Steel Stockpot', values: { colorway: 'brushed_steel', accentColor: '', potRadius: 0.18, potHeight: 0.24, fillRatio: 0.65, hasSteamVfx: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Cooper saucepan', values: { colorway: 'copper_classic', accentColor: '', potRadius: 0.14, potHeight: 0.18, fillRatio: 0.0, hasSteamVfx: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Banquet Stockpot', values: { colorway: 'brushed_steel', accentColor: '', potRadius: 0.22, potHeight: 0.30, fillRatio: 0.85, hasSteamVfx: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bubbling Midnight Stew', values: { colorway: 'cast_iron_dark', accentColor: '#FF9E2C', potRadius: 0.18, potHeight: 0.24, fillRatio: 0.75, hasSteamVfx: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chibi Cooper Pot', values: { colorway: 'copper_classic', accentColor: '#00E5FF', potRadius: 0.16, potHeight: 0.22, fillRatio: 0.50, hasSteamVfx: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'golden_medieval_tavern', 'golden_artisan_desk', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'copper_classic', 'cast_iron_dark'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potRadius = clamp(options.potRadius, 0.14, 0.22, 0.18);
    const potHeight = clamp(options.potHeight, 0.18, 0.30, 0.24);
    const fillRatio = clamp(options.fillRatio, 0.0, 0.90, 0.65);
    const hasSteamVfx = options.hasSteamVfx !== undefined ? Boolean(options.hasSteamVfx) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, potRadius, potHeight, fillRatio, hasSteamVfx, nightMode, scale: S });

    const PALETTES = {
        brushed_steel: { metal: '#C0D0E0', hardware: '#99AAB8', liquid: '#E65100', glow: '#FF9E2C' },
        copper_classic: { metal: '#D66D4B', hardware: '#4E535C', liquid: '#4CAF50', glow: '#64DD17' },
        cast_iron_dark: { metal: '#32363D', hardware: '#A06A42', liquid: '#7A1FA2', glow: '#E040FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const soupHex = resolveHex(accentColor, pal.liquid);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPot: potRadius * S,
        hPot: potHeight * S,
        wallThick: 0.008 * S,
        lipR: 0.012 * S,
        rHandle: 0.012 * S,
        handleOffset: 0.025 * S
    });

    // PBR Roughness & Finish Levels
    const matPot = makeMat('mat_pot_body', 'primary_surface', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.92,
        clearcoat: 0.18,
        clearcoatRoughness: 0.28
    });

    const matHardware = makeMat('mat_pot_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.86
    });

    const matLiquid = makeMat('mat_pot_liquid', 'emissive_core', {
        color: soupHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: soupHex,
        emissiveIntensity: nightMode ? 1.20 : 0.15,
        dayEmissive: soupHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: soupHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matSteam = makeMat('mat_pot_steam', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.90,
        metalness: 0.0,
        transparent: true,
        opacity: nightMode ? 0.35 : 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.00 : 0.05,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.00,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const soup = rHex(applied.accentColor, p.liquid);
        const glow = rHex(applied.accentColor, p.glow);

        if (matByName.mat_pot_body) matByName.mat_pot_body.color.set(p.metal);
        if (matByName.mat_pot_hardware) matByName.mat_pot_hardware.color.set(p.hardware);
        if (matByName.mat_pot_liquid) {
            matByName.mat_pot_liquid.color.set(soup);
            setDayEmissive(matByName.mat_pot_liquid, soup, 0.15);
            setNightEmissive(matByName.mat_pot_liquid, soup, 1.20);
        }
        if (matByName.mat_pot_steam) {
            setDayEmissive(matByName.mat_pot_steam, glow, 0.05);
            setNightEmissive(matByName.mat_pot_steam, glow, 1.00);
        }
    });

    // 1. Sculpt Main Watertight Double-Walled Stockpot Base via Lathe Profile
    const potBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPot * 0.90, 0],
        [L.rPot, 0.016 * S],
        [L.rPot, L.hPot - L.lipR],
        [L.rPot + L.lipR, L.hPot - L.lipR * 0.5],
        [L.rPot + L.lipR * 0.2, L.hPot],
        [L.rPot - L.wallThick, L.hPot],
        [L.rPot - L.wallThick, L.hPot - L.lipR],
        [L.rPot - L.wallThick, 0.018 * S],
        [L.rPot * 0.88 - L.wallThick, 0.012 * S],
        [0, 0.012 * S]
    ], 18));
    const potBaseMesh = markNamedPart(makeMesh('pot_base_body', potBaseGeo, matPot));
    animGroup.add(potBaseMesh);

    // 2. Sculpt Handles (Left & Right chunky loop handles symmetrically placed)
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const startY = L.hPot * 0.75;
        
        // Loop handle geometry built from path of tubes
        const handlePts = [
            [sgn * L.rPot, startY + 0.02 * S, 0],
            [sgn * (L.rPot + L.handleOffset), startY + 0.02 * S, 0],
            [sgn * (L.rPot + L.handleOffset), startY - 0.02 * S, 0],
            [sgn * L.rPot, startY - 0.02 * S, 0]
        ].map(p => new THREE.Vector3().fromArray(p));

        const handleGeo = makeTaperedTube(handlePts, L.rHandle, 12, 8, { profile: 'round', closed: false });
        const handleMesh = makeMesh(`pot_handle_${side}`, handleGeo, matHardware);
        animGroup.add(handleMesh);

        // Mounting Escutcheons / Rivets for loop handle integrity
        const bracketGeo = makeRoundedBox(0.014 * S, 0.06 * S, 0.028 * S, 0.004 * S, 1, 2.5);
        const bracketMesh = makeMesh(`pot_handle_bracket_${side}`, bracketGeo, matHardware);
        bracketMesh.position.set(sgn * (L.rPot - 0.002 * S), startY, 0);
        animGroup.add(bracketMesh);
    }

    // 3. Fluid Layer (Inside pot)
    if (fillRatio > 0.01) {
        const liqLevelY = Math.min(L.hPot - 0.02 * S, Math.max(0.02 * S, L.hPot * fillRatio));
        const liquidGeo = makeLatheProfile([
            [0, 0.013 * S],
            [L.rPot - L.wallThick - 0.001 * S, 0.013 * S],
            [L.rPot - L.wallThick - 0.001 * S, liqLevelY],
            [0, liqLevelY]
        ], 16);
        const liquidMesh = markNamedPart(makeMesh('pot_liquid_fill', liquidGeo, matLiquid, false));
        animGroup.add(liquidMesh);

        // Subtly floating organic bubbles on top of liquid
        const bubbleGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2 + 0.35;
            const dist = L.rPot * (0.35 + (i % 3) * 0.18);
            const bx = Math.cos(angle) * dist;
            const bz = Math.sin(angle) * dist;
            const bub = makeMesh(`pot_soup_bubble_${i + 1}`, bubbleGeo, matLiquid, false);
            bub.position.set(bx, liqLevelY - 0.004 * S, bz);
            bub.scale.set(1.0, 0.3, 1.0); // flattened vinyl bubble caps
            animGroup.add(bub);
        }
    }

    // 4. Steam VFX Signifiers (Luminous swirling billows)
    if (hasSteamVfx) {
        const steamGeo = makeTaperedTube([
            [0, L.hPot, 0],
            [0.012 * S, L.hPot + 0.05 * S, 0.006 * S],
            [-0.018 * S, L.hPot + 0.12 * S, -0.012 * S],
            [0.025 * S, L.hPot + 0.22 * S, 0.018 * S]
        ].map(p => new THREE.Vector3().fromArray(p)), [0.016 * S, 0.028 * S, 0.045 * S, 0.002 * S], 10, 6, { profile: 'round' });
        const steamMesh = makeMesh('pot_steam_cloud', steamGeo, matSteam, false);
        steamMesh.userData.allowFloat = true;
        animGroup.add(steamMesh);
    }

    // Sockets & Physics Envelopes
    addSocket('top_stack', animGroup, [0, L.hPot, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pot_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}