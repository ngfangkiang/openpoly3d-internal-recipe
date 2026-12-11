// Asset: metal_fuel_jerrycan | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'metal_fuel_jerrycan',
    name: 'Metal Fuel Jerrycan',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'resource_canister', 'fuel_container'],
    sceneTags: ['fuel', 'jerrycan', 'canister', 'loot', 'pickup', 'military', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'rare', 'epic'] },
        paintColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.0, max: 1.0, step: 0.1 },
        hasBreatherPipe: { type: 'boolean', group: 'structure', default: true },
        hasSideDecal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Jerrycan', values: { rarity: 'common', paintColor: '', fillRatio: 1.0, hasBreatherPipe: true, hasSideDecal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fuel Can', values: { rarity: 'common', paintColor: '#C93B4B', fillRatio: 0.4, hasBreatherPipe: false, hasSideDecal: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Bio-Fuel Cell', values: { rarity: 'epic', paintColor: '#3B8C5A', fillRatio: 1.0, hasBreatherPipe: true, hasSideDecal: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow Bio-Hazard Cell', values: { rarity: 'epic', paintColor: '#3A414A', fillRatio: 0.85, hasBreatherPipe: true, hasSideDecal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scavenged Rust Tank', values: { rarity: 'rare', paintColor: '#9C6B3F', fillRatio: 0.6, hasBreatherPipe: true, hasSideDecal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['military_supply_crate', 'scifi_trooper_character', 'heavy_cargo_truck', 'modular_refinery_pipe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile, makeRecessedPanel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options & defaults
    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare', 'epic'], 'common');
    const paintColor = typeof options.paintColor === 'string' ? options.paintColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.0, 1.0, 1.0);
    const hasBreatherPipe = options.hasBreatherPipe !== undefined ? Boolean(options.hasBreatherPipe) : true;
    const hasSideDecal = options.hasSideDecal !== undefined ? Boolean(options.hasSideDecal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, paintColor, fillRatio, hasBreatherPipe, hasSideDecal, nightMode, scale: S });

    // Archetype palettes matching rarity
    const PALETTES = {
        common: { body: '#5A6250', hardware: '#3A414A', glow: '#000000', glowIntensity: 0.0 }, // Olive Drab
        uncommon: { body: '#2E6F40', hardware: '#2E333B', glow: '#00E5FF', glowIntensity: 0.4 }, // Forest Green / Cyan
        rare: { body: '#C93B4B', hardware: '#3A414A', glow: '#FF9E2C', glowIntensity: 0.6 }, // Hazard Red / Amber
        epic: { body: '#3A414A', hardware: '#1E2228', glow: '#FF3B6B', glowIntensity: 1.5 } // Stealth Charcoal / Magenta
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const bodyHex = resolveHex(paintColor, pal.body);
    const glowHex = pal.glow;

    const L = strictLayout({
        S,
        canW: 0.17 * S,
        canH: 0.38 * S,
        canD: 0.28 * S,
        rimT: 0.012 * S,
        capR: 0.024 * S,
        handH: 0.05 * S
    });

    // PBR Materials Setup
    const matBody = makeMat('mat_canister_body', 'primary_surface', {
        color: bodyHex,
        roughness: 0.54,
        metalness: 0.22,
        microKind: 'panel_lines'
    });
    
    const matHardware = makeMat('mat_canister_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.35,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    const matGlow = makeMat('mat_canister_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? pal.glowIntensity * 1.6 : pal.glowIntensity * 0.3,
        dayEmissive: glowHex,
        dayEmissiveIntensity: pal.glowIntensity * 0.3,
        nightEmissive: glowHex,
        nightEmissiveIntensity: pal.glowIntensity * 1.6,
        nightUseAccent: true
    });

    // Handle real-time customization & rarity swapping
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const bCol = rHex(applied.paintColor, p.body);
        if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(bCol);
        if (matByName.mat_canister_hardware) matByName.mat_canister_hardware.color.set(p.hardware);
        if (matByName.mat_canister_glow) {
            matByName.mat_canister_glow.color.set(p.glow);
            const intensity = applied.nightMode ? p.glowIntensity * 1.6 : p.glowIntensity * 0.3;
            setDayEmissive(matByName.mat_canister_glow, p.glow, p.glowIntensity * 0.3);
            setNightEmissive(matByName.mat_canister_glow, p.glow, p.glowIntensity * 1.6);
        }
    });

    // 1. Primary Canister Body Box with G2 superelliptical bevels
    const bodyGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.canW, L.canH - L.rimT * 2, L.canD, 0.022 * S, 4, { smoothness: 2.3 })
    );
    // Align base to Y = 0 (offset halfHeight + bottom weld rim height)
    const bodyCenterY = (L.canH - L.rimT * 2) * 0.5 + L.rimT;
    const bodyMesh = makeMesh('canister_body_main', bodyGeo, matBody);
    bodyMesh.position.set(0, bodyCenterY, 0);
    animGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    // 2. Base Protective Metal Rim / Bottom Seam Weld
    const baseRimGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.canW + 0.008 * S, L.rimT * 2.5, L.canD + 0.008 * S, 0.018 * S, 3, { smoothness: 2.1 })
    );
    const baseRim = makeMesh('canister_base_welded_rim', baseRimGeo, matHardware);
    baseRim.position.set(0, L.rimT * 1.25, 0);
    animGroup.add(baseRim);
    baseRimGeo.dispose();

    // 3. Top Welded Perimeter Band/Seam
    const topRimGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.canW + 0.004 * S, L.rimT * 1.8, L.canD + 0.004 * S, 0.016 * S, 3, { smoothness: 2.1 })
    );
    const topRim = makeMesh('canister_top_welded_rim', topRimGeo, matHardware);
    topRim.position.set(0, L.canH - L.rimT * 0.9, 0);
    animGroup.add(topRim);
    topRimGeo.dispose();

    // 4. Canonical "X" Reinforcement Stamps on flat side flanks
    // Placing stamped depressions symmetrically on the Left (+X) and Right (-X) panels
    const stampThick = 0.004 * S;
    const stampWidth = 0.014 * S;
    const stampHalfH = L.canH * 0.24;
    const stampHalfD = L.canD * 0.22;

    for (const sideSgn of [1, -1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';
        const groupSide = K.makeGroup(`canister_side_stamps_${sideTag}`);
        groupSide.position.set(sideSgn * (L.canW * 0.5 + 0.001 * S), bodyCenterY, 0);
        groupSide.rotation.y = sideSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;

        // Draw diagonal cross ribs to reinforce the flat sheet metal
        const p1 = [stampHalfD, stampHalfH, 0];
        const p2 = [-stampHalfD, -stampHalfH, 0];
        const p3 = [-stampHalfD, stampHalfH, 0];
        const p4 = [stampHalfD, -stampHalfH, 0];

        const diag1Geo = makeTaperedTube([p1, p2], stampWidth, 8, 4, { profile: 'strap' });
        const diag2Geo = makeTaperedTube([p3, p4], stampWidth, 8, 4, { profile: 'strap' });

        const m1 = makeMesh(`canister_stamp_${sideTag}_diag_1`, diag1Geo, matBody);
        const m2 = makeMesh(`canister_stamp_${sideTag}_diag_2`, diag2Geo, matBody);
        groupSide.add(m1);
        groupSide.add(m2);
        
        diag1Geo.dispose();
        diag2Geo.dispose();

        // Central diamond junction plate
        const centerHubGeo = makeRoundedBox(0.04 * S, 0.04 * S, stampThick * 2, 0.008 * S, 2, { smoothness: 2.0 });
        const mCenter = makeMesh(`canister_stamp_${sideTag}_center_hub`, centerHubGeo, matBody);
        mCenter.rotation.z = Math.PI * 0.25; // Rotated to look diamond-like
        groupSide.add(mCenter);
        centerHubGeo.dispose();

        animGroup.add(groupSide);
    }

    // 5. Triple Carrying Handle Bar (Historical WWII design allowing 1-man or 2-man grab)
    // Left/Right Outer Bars + Center Bar spanning Z from back-to-front along the top deck
    const handleS = 0.011 * S;
    const handleZStart = -L.canD * 0.36;
    const handleZEnd = L.canD * 0.30;
    const handleYBase = L.canH - L.rimT * 0.5;
    const handleYTop = handleYBase + L.handH;

    for (const [hi, xOffset] of [[1, -0.04 * S], [2, 0.0], [3, 0.04 * S]]) {
        const handlePts = [
            [xOffset, handleYBase, handleZStart],
            [xOffset, handleYTop * 0.94, handleZStart * 0.90],
            [xOffset, handleYTop, handleZStart * 0.40],
            [xOffset, handleYTop, handleZEnd * 0.40],
            [xOffset, handleYTop * 0.94, handleZEnd * 0.90],
            [xOffset, handleYBase, handleZEnd]
        ];
        const barGeo = makeTaperedTube(handlePts, handleS, 14, 6, { profile: 'round' });
        const barMesh = makeMesh(`canister_handle_bar_${hi}`, barGeo, matBody);
        animGroup.add(barMesh);
        barGeo.dispose();
    }

    // 6. Main Screw Spout & Safety Locking Cap (Offset forward on top deck)
    const spoutY = L.canH - L.rimT * 0.4;
    const spoutZ = L.canD * 0.22;
    const spoutX = -L.canW * 0.16;

    // Spout base neck
    const neckBaseGeo = bakeConvexEdgeHighlight(
        makeLatheProfile([
            [0, spoutY], [L.capR * 0.92, spoutY], [L.capR * 0.92, spoutY + 0.016 * S],
            [L.capR * 0.82, spoutY + 0.022 * S], [0, spoutY + 0.022 * S]
        ], 14)
    );
    const neckMesh = makeMesh('spout_collar_neck', neckBaseGeo, matHardware);
    neckMesh.position.set(spoutX, 0, spoutZ);
    animGroup.add(neckMesh);
    neckBaseGeo.dispose();

    // Heavy knurled bayonet / threaded cap
    const capGeo = bakeConvexEdgeHighlight(
        makeLatheProfile([
            [0, spoutY + 0.02 * S], [L.capR * 1.05, spoutY + 0.02 * S],
            [L.capR * 1.05, spoutY + 0.038 * S], [L.capR * 0.85, spoutY + 0.044 * S],
            [0, spoutY + 0.044 * S]
        ], 16)
    );
    const capMesh = makeMesh('spout_locking_cap', capGeo, matHardware);
    capMesh.position.set(spoutX, 0, spoutZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Secondary Fuel Breather / venting screw cap (Small cap offset opposite to spout)
    if (hasBreatherPipe) {
        const bX = L.canW * 0.22;
        const bZ = -L.canD * 0.22;
        const bY = L.canH - L.rimT * 0.4;
        const bR = L.capR * 0.54;

        const breatherGeo = bakeConvexEdgeHighlight(
            makeLatheProfile([
                [0, bY], [bR, bY], [bR, bY + 0.014 * S], [bR * 0.80, bY + 0.018 * S],
                [0, bY + 0.018 * S]
            ], 10)
        );
        const breatherMesh = makeMesh('spout_breather_valve', breatherGeo, matHardware);
        breatherMesh.position.set(bX, 0, bZ);
        animGroup.add(breatherMesh);
        breatherGeo.dispose();
    }

    // 7. Fuel Level Indicator Gauge (Translucent tube panel on front flank)
    // Common tier uses plain metal panel; Uncommon/Rare/Epic utilize custom emissive energy core
    const levelIndW = 0.016 * S;
    const levelIndH = L.canH * 0.46;
    const levelIndD = 0.008 * S;

    const indPanelGeo = K.makeRoundedBox(levelIndW * 2.2, levelIndH + 0.02 * S, levelIndD, 0.005 * S, 2, { smoothness: 2.0 });
    const indPanel = makeMesh('fuel_level_bezel', indPanelGeo, matHardware);
    indPanel.position.set(0, bodyCenterY, L.canD * 0.5 - levelIndD * 0.2);
    animGroup.add(indPanel);
    indPanelGeo.dispose();

    const indGlassGeo = K.makeRoundedBox(levelIndW, levelIndH, levelIndD * 1.5, 0.003 * S, 2, { smoothness: 2.0 });
    const indGlass = makeMesh('fuel_level_fluid_tube', indGlassGeo, matGlow);
    indGlass.position.set(0, bodyCenterY - (1.0 - fillRatio) * levelIndH * 0.4, L.canD * 0.5 + levelIndD * 0.3);
    indGlass.scale.set(1.0, fillRatio, 1.0);
    animGroup.add(indGlass);
    indGlassGeo.dispose();

    // 8. Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jerrycan_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}