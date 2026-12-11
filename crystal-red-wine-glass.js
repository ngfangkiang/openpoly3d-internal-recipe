// Asset: crystal_red_wine_glass | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A luxury stylized crystal red wine glass with interactive liquid leveling and decorative base.

export const meta = {
    id: 'crystal_red_wine_glass',
    name: 'Crystal Red Wine Glass',
    pack: 'food_pack',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'usable_consumable'],
    sceneTags: ['food', 'glass', 'beverage', 'luxury', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        liquidLevel: { type: 'number', group: 'structure', default: 0.55, min: 0.0, max: 0.9, step: 0.05 },
        liquidColorway: { type: 'select', group: 'style', default: 'red_wine', options: ['red_wine', 'rose_blush', 'golden_champagne', 'glowing_mana'] },
        hasPlinth: { type: 'boolean', group: 'structure', default: false },
        isCracked: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cabernet Red Wine', values: { liquidLevel: 0.55, liquidColorway: 'red_wine', hasPlinth: false, isCracked: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Empty Flute', values: { liquidLevel: 0.0, liquidColorway: 'red_wine', hasPlinth: false, isCracked: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Goblet', values: { liquidLevel: 0.85, liquidColorway: 'golden_champagne', hasPlinth: true, isCracked: false, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Mana Infused Night Glass', values: { liquidLevel: 0.65, liquidColorway: 'glowing_mana', hasPlinth: false, isCracked: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cracked Antique Goblet', values: { liquidLevel: 0.35, liquidColorway: 'rose_blush', hasPlinth: true, isCracked: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_ui_trophy', 'golden_elixir_flask', 'wooden_dining_table'],
    trademarkNotice: 'Rakyat Digital Platform © 2026'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const liquidLevel = clamp(options.liquidLevel, 0.0, 0.9, 0.55);
    const liquidColorway = pick(options.liquidColorway, ['red_wine', 'rose_blush', 'golden_champagne', 'glowing_mana'], 'red_wine');
    const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : false;
    const isCracked = options.isCracked !== undefined ? Boolean(options.isCracked) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ liquidLevel, liquidColorway, hasPlinth, isCracked, nightMode, scale: S });

    // Core Role Profile
    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway: liquidColorway
    });

    // Layout configuration
    const L = strictLayout({
        S,
        glassH: 0.52 * S,
        baseR: 0.14 * S,
        stemR: 0.02 * S,
        stemH: 0.22 * S,
        bowlR: 0.15 * S,
        bowlH: 0.24 * S,
        plinthW: 0.45 * S,
        plinthH: 0.06 * S,
        plinthD: 0.45 * S
    });

    // Color definitions
    const COLOR_PALETTES = {
        red_wine: { liquid: '#721C24', glow: '#FF3B6B', glass: '#EEF5FB' },
        rose_blush: { liquid: '#C93B4B', glow: '#FF8A80', glass: '#FFF6E5' },
        golden_champagne: { liquid: '#D4A24C', glow: '#FF9E2C', glass: '#EEF5FB' },
        glowing_mana: { liquid: '#00E5FF', glow: '#00E5FF', glass: '#E8F6F2' }
    };
    const activePal = COLOR_PALETTES[liquidColorway] || COLOR_PALETTES.red_wine;

    // Materials
    const matGlass = makeMat('mat_glass_rim', 'glass_clear', {
        color: activePal.glass,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.45,
        hdrClearcoat: 0.90,
        hdrClearcoatRoughness: 0.10,
        roughnessMap: isCracked ? undefined : null // can update dynamically
    });

    const matBrass = makeMat('mat_decorative_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    const matLiquid = makeMat('mat_wine_liquid', 'primary_surface', {
        color: activePal.liquid,
        roughness: 0.08,
        metalness: 0.15,
        emissive: activePal.glow,
        emissiveIntensity: nightMode ? 1.2 : 0.15,
        dayEmissive: activePal.glow,
        dayEmissiveIntensity: 0.15,
        nightEmissive: activePal.glow,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matPlinth = makeMat('mat_glass_plinth', 'secondary_trim', {
        color: '#2B2420', // Luxury dark walnut
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'wood'
    });

    const matManaGlow = makeMat('mat_mana_indicator', 'emissive_core', {
        color: activePal.glow,
        emissive: activePal.glow,
        emissiveIntensity: nightMode ? 1.8 : 0.25,
        dayEmissive: activePal.glow,
        dayEmissiveIntensity: 0.25,
        nightEmissive: activePal.glow,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });

    // Dynamic style updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = COLOR_PALETTES[applied.liquidColorway] || COLOR_PALETTES.red_wine;
        const g = p.glow;

        if (matByName.mat_glass_rim) matByName.mat_glass_rim.color.set(p.glass);
        if (matByName.mat_wine_liquid) {
            matByName.mat_wine_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_wine_liquid, g, 0.15);
            setNightEmissive(matByName.mat_wine_liquid, g, 1.20);
        }
        if (matByName.mat_mana_indicator) {
            setDayEmissive(matByName.mat_mana_indicator, g, 0.25);
            setNightEmissive(matByName.mat_mana_indicator, g, 1.80);
        }
    });

    // 1. Plinth (Optional)
    let yOffset = 0;
    if (hasPlinth) {
        const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.015 * S, 3, 2.5);
        const plinthMesh = markNamedPart(makeMesh('glass_plinth', plinthGeo, matPlinth));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        yOffset += L.plinthH;
        plinthGeo.dispose();
    }

    // 2. Lathe-Profile Wine Glass Geometry (Stem, Base & Outer Bowl)
    // We construct a precise profile with a flat base, thin elegant stem, and thick stylized bowl.
    const glassProfile = [
        [0, 0],                            // Center bottom of the base
        [L.baseR, 0],                       // Base edge outer
        [L.baseR, 0.02 * S],                // Base thickness
        [L.stemR * 1.5, 0.03 * S],          // Curve into stem bottom collar
        [L.stemR, 0.05 * S],                // Start of thin stem
        [L.stemR, L.stemH * 0.95 + 0.05 * S], // Top of stem
        [L.stemR * 1.8, L.stemH + 0.05 * S], // Curve into bowl base collar
        [L.bowlR * 0.4, L.stemH + 0.08 * S], // Flare to outer bowl bottom
        [L.bowlR, L.stemH + 0.16 * S],      // Wide belly of the wine bowl
        [L.bowlR * 0.82, L.glassH - 0.01 * S], // Curve back up towards the rim
        [L.bowlR * 0.80, L.glassH],          // Absolute lip / rim
        [L.bowlR * 0.77, L.glassH],          // Inside rim thickness (hollow interior)
        [L.bowlR * 0.79, L.glassH - 0.012 * S], // Inner curve down
        [L.bowlR * 0.95, L.stemH + 0.165 * S],  // Inner bowl wide belly
        [L.bowlR * 0.35, L.stemH + 0.09 * S],  // Inner bowl bottom
        [0, L.stemH + 0.09 * S]             // Center inside bottom seal (watertight)
    ].map(pt => ({ x: pt[0], y: pt[1] }));

    const glassGeo = makeLatheProfile(glassProfile, 32, null, 15);
    const glassMesh = markNamedPart(makeMesh('crystal_glass_body', glassGeo, matGlass));
    glassMesh.position.set(0, yOffset, 0);
    animGroup.add(glassMesh);

    // 3. Decorative Metal Filigree Collar
    const metalCollarProfile = [
        [L.stemR, 0],
        [L.stemR * 1.8, 0.012 * S],
        [L.stemR * 1.6, 0.025 * S],
        [L.stemR, 0.035 * S],
        [0, 0.035 * S]
    ].map(pt => ({ x: pt[0], y: pt[1] }));
    const collarGeo = makeLatheProfile(metalCollarProfile, 16, null, 10);
    const collarMesh = makeMesh('brass_stem_collar', collarGeo, matBrass);
    collarMesh.position.set(0, yOffset + 0.04 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 4. Embedded Decorative Crystal Gem on Stem Collar
    const gemPivot = markNamedPart(mountPivotAtLocal('stem_gem_pivot', animGroup, [0, yOffset + 0.052 * S, L.stemR * 1.5], {
        role: 'accent_indicator', order: 'XYZ', axes: ['y'], idleMotion: { swayAmpDeg: 8, swayHz: 0.5 }
    }));
    const gemGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
    const gemMesh = makeMesh('decorative_stem_gem', bakeConvexEdgeHighlight(gemGeo), matManaGlow);
    gemPivot.add(gemMesh);
    gemGeo.dispose();

    // 5. Liquid Volume Representation (Interactive fill level)
    if (liquidLevel > 0.01) {
        // Calculate the height range of the bowl interior for liquid level placement
        const bowlBottomY = L.stemH + 0.09 * S;
        const bowlTopY = L.glassH - 0.02 * S;
        const liquidMaxH = bowlTopY - bowlBottomY;
        const targetLiquidTopY = bowlBottomY + (liquidMaxH * liquidLevel);

        // Interpolate the radius of the liquid top surface using the glass interior profile curve
        const t = liquidLevel;
        // Approximation of bowl interior radius based on height fractions
        let liquidR = L.bowlR * 0.92;
        if (t < 0.3) {
            liquidR = THREE.MathUtils.lerp(L.bowlR * 0.35, L.bowlR * 0.90, t / 0.3);
        } else if (t > 0.7) {
            liquidR = THREE.MathUtils.lerp(L.bowlR * 0.95, L.bowlR * 0.78, (t - 0.7) / 0.3);
        }

        const liquidProfile = [
            [0, bowlBottomY],               // Center bottom
            [L.bowlR * 0.34, bowlBottomY + 0.005 * S],
            [liquidR * 0.95, targetLiquidTopY - 0.012 * S], // Curve edge
            [liquidR, targetLiquidTopY],     // Rim contact edge
            [0, targetLiquidTopY]           // Center top surface flat cap
        ].map(pt => ({ x: pt[0], y: pt[1] }));

        const liquidGeo = makeLatheProfile(liquidProfile, 24, null, 10);
        const liquidMesh = markNamedPart(makeMesh('red_wine_liquid_mesh', liquidGeo, matLiquid));
        liquidMesh.position.set(0, yOffset, 0);
        animGroup.add(liquidMesh);
    }

    // Interactive VFX Sockets for bubbling/overflow indicators
    addSocket('rim_vfx_anchor', animGroup, [0, yOffset + L.glassH + 0.01 * S, 0], [0, 0, 0], { accepts: ['vfx_glimmer', 'vfx_drip'] });

    // Rig physical bounding box collider for selection and safety
    addAutoCollider(animGroup, { name: 'col_wine_glass_main', type: 'capsule', parentNode: animGroup, layer: 'pickup' });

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