// Asset: stoneware_coffee_mug | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype 11: interactive_prop | Style: cozy_artisan_wood / stoneware
// Designed with beautiful clay curves, glossy interior glaze, rustic matte stoneware exterior, and procedural warm coffee steam.

export const meta = {
    id: 'stoneware_coffee_mug',
    name: 'Stoneware Coffee Mug',
    pack: 'interior',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.12, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['mug', 'cup', 'beverage', 'coffee', 'cozy', 'stoneware', 'interior', 'ceramic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_clay', options: ['ochre_clay', 'moss_green', 'cobalt_blue'] },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.0, max: 0.95, step: 0.05 },
        hasSteam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Ochre Mug', values: { colorway: 'ochre_clay', fillRatio: 0.75, hasSteam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dinky Espresso Cup', values: { colorway: 'moss_green', fillRatio: 0.50, hasSteam: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Giant Cobalt Mug', values: { colorway: 'cobalt_blue', fillRatio: 0.90, hasSteam: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Midnight Brew', values: { colorway: 'ochre_clay', fillRatio: 0.80, hasSteam: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Rustic Cup', values: { colorway: 'moss_green', fillRatio: 0.0, hasSteam: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_writing_desk', 'artisan_rocking_chair', 'brass_chamber_lantern', 'cozy_bedroll_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_clay', 'moss_green', 'cobalt_blue'], 'ochre_clay');
    const fillRatio = clamp(options.fillRatio, 0.0, 0.95, 0.75);
    const hasSteam = options.hasSteam !== undefined ? Boolean(options.hasSteam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, fillRatio, hasSteam, nightMode, scale: S });

    const PALETTES = {
        ochre_clay: { primary: '#D4A24C', trim: '#6E4726', glaze: '#FFF6E5' },
        moss_green: { primary: '#3B8C5A', trim: '#2E6F40', glaze: '#EEF5FB' },
        cobalt_blue: { primary: '#2F6FD6', trim: '#1D3B73', glaze: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_clay;

    const L = strictLayout({
        S,
        rBase: 0.08 * S,
        rRim: 0.09 * S,
        mugH: 0.16 * S,
        wallThick: 0.012 * S,
        handleR: 0.035 * S
    });

    // PBR Roughness Ladder: Matte clay vs high-gloss glaze interior and liquid
    const matStoneware = makeMat('mat_mug_stoneware', 'stone_mineral', {
        color: pal.primary,
        roughness: 0.85,
        metalness: 0.0,
        microKind: 'stone'
    });
    const matTrimBase = makeMat('mat_mug_base_trim', 'wood_natural', {
        color: pal.trim,
        roughness: 0.74,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matGlazeInner = makeMat('mat_mug_glaze_inner', 'primary_surface', {
        color: pal.glaze,
        roughness: 0.12,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06
    });
    const matLiquid = makeMat('mat_mug_liquid', 'organic_skin', {
        color: '#4A2E1B', // Dark Coffee
        roughness: 0.15,
        metalness: 0.02,
        clearcoat: 0.9,
        clearcoatRoughness: 0.10
    });
    const matSteam = makeMat('mat_mug_steam', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 1.0,
        metalness: 0.0,
        transparent: true,
        opacity: 0.28,
        blending: THREE.NormalBlending,
        depthWrite: false
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_clay;
        if (matByName.mat_mug_stoneware) matByName.mat_mug_stoneware.color.set(p.primary);
        if (matByName.mat_mug_base_trim) matByName.mat_mug_base_trim.color.set(p.trim);
        if (matByName.mat_mug_glaze_inner) matByName.mat_mug_glaze_inner.color.set(p.glaze);
    });

    // Outer shell of the mug using lathe profile for subtle, chunky pottery bands
    const outerMugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.02 * S], // Base trim lip
        [L.rBase * 1.08, 0.05 * S],
        [L.rRim * 1.04, L.mugH * 0.55],
        [L.rRim, L.mugH - 0.01 * S],
        [L.rRim * 1.04, L.mugH],
        [L.rRim - L.wallThick, L.mugH],
        [L.rRim - L.wallThick, L.mugH - 0.005 * S] // Lip tuck-in
    ], 16));
    animGroup.add(markNamedPart(makeMesh('mug_outer_shell', outerMugGeo, matStoneware)));
    outerMugGeo.dispose();

    // Base coaster trim segment (unexposed raw clay look)
    const baseTrimGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.98, 0],
        [L.rBase * 0.98, 0.014 * S],
        [L.rBase * 0.60, 0.014 * S],
        [0, 0.006 * S]
    ], 14);
    animGroup.add(makeMesh('mug_base_trim', baseTrimGeo, matTrimBase));
    baseTrimGeo.dispose();

    // High-gloss glaze interior cavity (offset inside outer shell)
    const innerGlazeGeo = makeLatheProfile([
        [0, 0.018 * S],
        [L.rBase - L.wallThick, 0.018 * S],
        [(L.rBase - L.wallThick) * 1.06, 0.05 * S],
        [(L.rRim - L.wallThick) * 1.02, L.mugH * 0.55],
        [L.rRim - L.wallThick, L.mugH - 0.006 * S],
        [L.rRim - L.wallThick * 0.6, L.mugH - 0.002 * S]
    ], 16);
    animGroup.add(makeMesh('mug_inner_glaze', innerGlazeGeo, matGlazeInner));
    innerGlazeGeo.dispose();

    // Solid opaque glossy coffee liquid (height calculated dynamically from fillRatio)
    if (fillRatio > 0.01) {
        const liqBottomY = 0.02 * S;
        const liqTopY = liqBottomY + (L.mugH - liqBottomY - 0.012 * S) * fillRatio;
        const rLiqOuter = (L.rBase - L.wallThick) + ((L.rRim - L.wallThick) - (L.rBase - L.wallThick)) * (liqTopY / L.mugH);

        const liquidGeo = makeLatheProfile([
            [0, liqTopY - 0.006 * S], // subtle meniscus center dip
            [rLiqOuter * 0.94, liqTopY],
            [rLiqOuter, liqTopY],
            [rLiqOuter * 0.92, liqBottomY * 1.2],
            [0, liqBottomY]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('mug_beverage_liquid', liquidGeo, matLiquid)));
        liquidGeo.dispose();

        // Little foam bubble details on the surface of the coffee
        const foamGeo = new THREE.SphereGeometry(0.008 * S, 6, 4);
        const foamMat = makeMat('mat_mug_foam', 'primary_surface', { color: '#C8A27C', roughness: 0.42, metalness: 0.0 });
        for (let i = 0; i < 5; i++) {
            const angle = (i * 0.4 + 0.1) * Math.PI;
            const dist = rLiqOuter * 0.78;
            const bubble = makeMesh(`mug_coffee_foam_${i + 1}`, foamGeo, foamMat);
            bubble.position.set(Math.cos(angle) * dist, liqTopY - 0.002 * S, Math.sin(angle) * dist);
            bubble.scale.set(1.4, 0.4, 1.0); // flat bubbles
            animGroup.add(bubble);
        }
        foamGeo.dispose();
    }

    // Chunky ergonomic stoneware handle (C-handle wrapping out from side +Z)
    const handlePts = [];
    const handleSegments = 8;
    const handleStartY = L.mugH * 0.22;
    const handleEndY = L.mugH * 0.78;
    for (let i = 0; i <= handleSegments; i++) {
        const t = i / handleSegments;
        const theta = Math.PI * (1.5 - t); // wrap outward
        const y = handleStartY + (handleEndY - handleStartY) * t;
        const z = L.rRim * 0.90 + Math.sin(theta) * L.handleR;
        handlePts.push([0, y, z]);
    }
    const handleGeo = makeTaperedTube(handlePts, [0.015 * S, 0.018 * S, 0.015 * S], handleSegments, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh('mug_handle', handleGeo, matStoneware));
    handleGeo.dispose();

    // Soft procedural coffee steam (volumetric rising sheets)
    if (hasSteam && fillRatio > 0.15) {
        const steamHeight = 0.22 * S;
        const steamTopY = L.mugH + steamHeight;
        for (let i = 0; i < 3; i++) {
            const startAng = (i * Math.PI * 2) / 3;
            const offsetDist = L.rRim * 0.4;
            const steamPts = [
                [Math.cos(startAng) * offsetDist, L.mugH + 0.005 * S, Math.sin(startAng) * offsetDist],
                [Math.cos(startAng + 0.5) * offsetDist * 1.2, L.mugH + steamHeight * 0.35, Math.sin(startAng + 0.5) * offsetDist * 1.2],
                [Math.cos(startAng - 0.4) * offsetDist * 0.8, L.mugH + steamHeight * 0.70, Math.sin(startAng - 0.4) * offsetDist * 0.8],
                [Math.cos(startAng + 0.2) * offsetDist * 0.4, steamTopY, Math.sin(startAng + 0.2) * offsetDist * 0.4]
            ];
            const steamGeo = makeTaperedTube(steamPts, [0.015 * S, 0.024 * S, 0.018 * S, 0.002 * S], 10, 4, { profile: 'round' });
            const steamMesh = makeMesh(`mug_steam_plume_${i + 1}`, steamGeo, matSteam, false);
            steamMesh.userData.allowFloat = true; // steam floats above cup
            animGroup.add(steamMesh);
            steamGeo.dispose();
        }
    }

    // Add standard socket at the center of the cup's opening
    addSocket('pickup_center', animGroup, [0, L.mugH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    
    // Exact auto-collider generation for proper world collision boundaries
    addAutoCollider(animGroup, { name: 'col_mug_main', type: 'cylinder', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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