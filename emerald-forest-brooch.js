// Asset: emerald_forest_brooch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted Elven leaf-wreath brooch with faceted emerald core, rear clasp, velvet oak plinth, optional dewdrop pendant & runic halo.
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'emerald_forest_brooch',
    name: 'Emerald Forest Brooch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_relic'],
    sceneTags: ['brooch', 'emerald', 'forest', 'elven', 'jewelry', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_gold', options: ['sylvan_gold', 'moonlit_silver', 'autumn_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasDewdropPendant: { type: 'boolean', group: 'structure', default: true },
        hasRunicHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sylvan Gold Relic',
            values: { colorway: 'sylvan_gold', accentColor: '', leafScale: 1.0, hasDewdropPendant: true, hasRunicHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cloak Pin',
            values: { colorway: 'sylvan_gold', accentColor: '', leafScale: 0.85, hasDewdropPendant: false, hasRunicHalo: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Brooch',
            values: { colorway: 'sylvan_gold', accentColor: '', leafScale: 1.25, hasDewdropPendant: true, hasRunicHalo: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Luminous Relic',
            values: { colorway: 'moonlit_silver', accentColor: '#00E5FF', leafScale: 1.05, hasDewdropPendant: true, hasRunicHalo: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Autumn Bronze Heirloom',
            values: { colorway: 'autumn_bronze', accentColor: '#FF9E2C', leafScale: 1.15, hasDewdropPendant: true, hasRunicHalo: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['elven_leaf_cloak', 'sylvan_mana_vial', 'forest_warden_ring', 'ancient_druid_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_gold', 'moonlit_silver', 'autumn_bronze'], 'sylvan_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafScale = clamp(options.leafScale, 0.85, 1.25, 1.0);
    const hasDewdropPendant = options.hasDewdropPendant !== undefined ? Boolean(options.hasDewdropPendant) : true;
    const hasRunicHalo = options.hasRunicHalo !== undefined ? Boolean(options.hasRunicHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, leafScale, hasDewdropPendant, hasRunicHalo, nightMode, scale: S });

    const PALETTES = {
        sylvan_gold: {
            metal: '#D4A24C',
            enamel: '#2E6F40',
            enamelAlt: '#3B8C5A',
            gem: '#1FD17A',
            wood: '#6E4726',
            velvet: '#1F4D36'
        },
        moonlit_silver: {
            metal: '#B8C4D0',
            enamel: '#265C52',
            enamelAlt: '#347A6C',
            gem: '#26E6B8',
            wood: '#4B4F5A',
            velvet: '#1D334A'
        },
        autumn_bronze: {
            metal: '#B87B44',
            enamel: '#5A7834',
            enamelAlt: '#8C6E2E',
            gem: '#3CE07A',
            wood: '#7A4A28',
            velvet: '#4A2B26'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sylvan_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: 'epic'
    });

    const rBezel = 0.082 * S * (0.9 + 0.1 * leafScale);
    const rOuterLeaf = 0.142 * S * leafScale;
    const rHalo = rOuterLeaf + 0.032 * S;
    const plinthH = 0.044 * S;
    const broochY = plinthH + (hasRunicHalo ? rHalo + 0.024 * S : rOuterLeaf + (hasDewdropPendant ? 0.072 * S : 0.032 * S));

    const L = strictLayout({
        S,
        leafScale,
        plinthH,
        rPlinthW: 0.21 * S,
        rPlinthD: 0.145 * S,
        rBezel,
        rGem: rBezel * 0.64,
        rOuterLeaf,
        rHalo,
        broochY,
        broochZ: 0.012 * S,
        bezelDepth: 0.032 * S
    });

    const matMetal = makeMat('mat_brooch_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matEnamel = makeMat('mat_brooch_enamel', 'primary_surface', {
        color: pal.enamel,
        roughness: 0.38,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matEnamelAlt = makeMat('mat_brooch_enamel_alt', 'secondary_trim', {
        color: pal.enamelAlt,
        roughness: 0.42,
        metalness: 0.06,
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_emerald_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_halo_glow', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.10,
        aoAxis: 'uniform',
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matBackDecal = makeCanvasDecal('mat_backplate_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#243C2E',
            primaryColor: '#D4A24C',
            accentColor: '#3CE07A',
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.34,
        metalness: 0.42,
        clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_brooch_metal) matByName.mat_brooch_metal.color.set(p.metal);
        if (matByName.mat_brooch_enamel) matByName.mat_brooch_enamel.color.set(p.enamel);
        if (matByName.mat_brooch_enamel_alt) matByName.mat_brooch_enamel_alt.color.set(p.enamelAlt);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_emerald_gem) {
            matByName.mat_emerald_gem.color.set(g);
            setDayEmissive(matByName.mat_emerald_gem, g, 0.24);
            setNightEmissive(matByName.mat_emerald_gem, g, 1.35);
        }
        if (matByName.mat_halo_glow) {
            matByName.mat_halo_glow.color.set(g);
            setDayEmissive(matByName.mat_halo_glow, g, 0.30);
            setNightEmissive(matByName.mat_halo_glow, g, 1.45);
        }
    });

    // 1. Carved Oak & Velvet Display Plinth + Rear Brass Easel Cradle
    const plinthGroup = makeGroup('plinth_stand_group');
    animGroup.add(plinthGroup);

    const footH = 0.012 * S;
    const woodBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinthW, L.plinthH - footH, L.rPlinthD, 0.010 * S, 2, 2.4, 0.92));
    const woodBase = markNamedPart(makeMesh('plinth_oak_base', woodBaseGeo, matWood));
    woodBase.position.set(0, footH + (L.plinthH - footH) * 0.5, 0);
    plinthGroup.add(woodBase);
    woodBaseGeo.dispose();

    const rimTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPlinthW * 0.92, 0.008 * S, L.rPlinthD * 0.90, 0.004 * S, 2, 2.3));
    const rimTrim = makeMesh('plinth_brass_trim', rimTrimGeo, matMetal);
    rimTrim.position.set(0, L.plinthH - 0.001 * S, 0);
    plinthGroup.add(rimTrim);
    rimTrimGeo.dispose();

    const velvetGeo = makeRoundedBox(L.rPlinthW * 0.80, 0.012 * S, L.rPlinthD * 0.76, 0.006 * S, 2, 2.5);
    const velvetPad = markNamedPart(makeMesh('plinth_velvet_pad', velvetGeo, matVelvet));
    velvetPad.position.set(0, L.plinthH + 0.004 * S, 0);
    plinthGroup.add(velvetPad);
    velvetGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.018 * S, footH * 0.55], [0.013 * S, footH + 0.006 * S], [0, footH + 0.006 * S]
    ], 10);
    for (const [idx, fx, fz] of [
        [1, -0.078, -0.048], [2, 0.078, -0.048], [3, -0.078, 0.048], [4, 0.078, 0.048]
    ]) {
        const foot = makeMesh(`plinth_brass_foot_${idx}`, footGeo, matMetal);
        foot.position.set(fx * S, 0, fz * S);
        plinthGroup.add(foot);
    }
    footGeo.dispose();

    const easelBasePos = [0, L.plinthH, -0.044 * S];
    const easelTopPos = [0, L.broochY - 0.014 * S, L.broochZ - L.bezelDepth * 0.5 - 0.014 * S];
    const easelMidPos = [0, L.plinthH + (L.broochY - L.plinthH) * 0.45, -0.054 * S];
    const easelStemGeo = makeTaperedTube([easelBasePos, easelMidPos, easelTopPos], [0.012 * S, 0.009 * S, 0.008 * S], 12, 8);
    plinthGroup.add(markNamedPart(makeMesh('easel_brass_stem', easelStemGeo, matMetal)));
    easelStemGeo.dispose();

    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'r' : 'l';
        makeStrutBetween(
            `easel_cradle_arm_${tag}`,
            [0, L.broochY - 0.022 * S, L.broochZ - L.bezelDepth * 0.5 - 0.012 * S],
            [side * L.rBezel * 0.62, L.broochY - L.rBezel * 0.54, L.broochZ - L.bezelDepth * 0.25],
            [0.006 * S, 0.005 * S],
            matMetal,
            { embed: 0.008 * S, radialSeg: 8, parent: plinthGroup }
        );
    }

    // 2. Hero Emerald Forest Brooch Assembly
    const broochGroup = makeGroup('brooch_hero_group');
    broochGroup.position.set(0, L.broochY, L.broochZ);
    animGroup.add(broochGroup);

    // Central Bezel Ring & Recessed Backplate
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBezel * 0.72, -L.bezelDepth * 0.48],
        [L.rBezel * 0.96, -L.bezelDepth * 0.48],
        [L.rBezel * 1.06, -L.bezelDepth * 0.12],
        [L.rBezel * 1.04, L.bezelDepth * 0.36],
        [L.rBezel * 0.86, L.bezelDepth * 0.52],
        [L.rBezel * 0.68, L.bezelDepth * 0.34],
        [L.rBezel * 0.68, -L.bezelDepth * 0.28],
        [L.rBezel * 0.72, -L.bezelDepth * 0.48]
    ], 18));
    const bezelMesh = markNamedPart(makeMesh('brooch_gold_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    broochGroup.add(bezelMesh);
    bezelGeo.dispose();

    const backplateGeo = makeLatheProfile([
        [0, -L.bezelDepth * 0.54],
        [L.rBezel * 0.78, -L.bezelDepth * 0.54],
        [L.rBezel * 0.80, -L.bezelDepth * 0.18],
        [0, -L.bezelDepth * 0.14]
    ], 16);
    const backplateMesh = markNamedPart(makeMesh('brooch_backplate', backplateGeo, matMetal));
    backplateMesh.rotation.x = Math.PI * 0.5;
    broochGroup.add(backplateMesh);
    backplateGeo.dispose();

    const dBackDecal = L.rBezel * 1.32;
    mountSurfaceDecal('brooch_back_filigree_decal', backplateMesh, matBackDecal, [dBackDecal, dBackDecal], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: broochGroup
    });

    // Hero Faceted Emerald Centerpiece under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', broochGroup, [0, 0, L.bezelDepth * 0.24], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const emeraldLathe = makeLatheProfile([
        [0, -0.018 * S],
        [L.rGem * 0.62, -0.010 * S],
        [L.rGem * 1.02, 0.006 * S],
        [L.rGem * 0.88, 0.022 * S],
        [L.rGem * 0.52, 0.032 * S],
        [0, 0.034 * S]
    ], 8);
    const emeraldFacetGeo = bakeConvexEdgeHighlight(makeFaceted(emeraldLathe, true), 0.14, 0.35);
    const heroEmerald = markNamedPart(makeMesh('brooch_hero_emerald', emeraldFacetGeo, matGem, false));
    heroEmerald.rotation.x = Math.PI * 0.5;
    heroEmerald.scale.set(0.92, 1.0, 1.12);
    corePivot.add(heroEmerald);
    emeraldFacetGeo.dispose();

    // 4 Sculpted Gold Leaf-Prong Claws gripping the emerald corners
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const clawPts = [
            [c * L.rBezel * 0.90, s * L.rBezel * 0.94, L.bezelDepth * 0.10],
            [c * L.rGem * 0.96, s * L.rGem * 1.04, L.bezelDepth * 0.58],
            [c * L.rGem * 0.66, s * L.rGem * 0.72, L.bezelDepth * 0.88]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.0085 * S, 0.007 * S, 0.004 * S], 8, 6);
        broochGroup.add(makeMesh(`brooch_gem_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    // Primary Outer Sculpted Elven Leaf-Wreath Wings (L & R)
    const leafWingPts = [
        [0.010 * S, -0.105 * S * leafScale],
        [0.088 * S * leafScale, -0.072 * S * leafScale],
        [0.132 * S * leafScale, -0.005 * S * leafScale],
        [0.128 * S * leafScale, 0.074 * S * leafScale],
        [0.076 * S * leafScale, 0.128 * S * leafScale],
        [0.012 * S * leafScale, 0.148 * S * leafScale],
        [0.056 * S * leafScale, 0.078 * S * leafScale],
        [0.074 * S * leafScale, 0.008 * S * leafScale],
        [0.052 * S * leafScale, -0.064 * S * leafScale]
    ];
    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'r' : 'l';
        const mirroredPts = side > 0 ? leafWingPts : leafWingPts.map(([px, py]) => [-px, py]).reverse();
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mirroredPts, 0.014 * S, 0.005 * S, {
            axis: 'z',
            bevelSegments: 2,
            cornerRadius: 0.008 * S
        }));
        const wingMesh = markNamedPart(makeMesh(`brooch_wreath_wing_${tag}`, wingGeo, matMetal));
        wingMesh.position.set(0, 0, -0.004 * S);
        wingMesh.rotation.y = side * -0.14;
        broochGroup.add(wingMesh);
        wingGeo.dispose();
    }

    // Sculpted Top Crown Finial Crest
    const finialPts = [
        [0, 0.168 * S * leafScale],
        [0.024 * S * leafScale, 0.130 * S * leafScale],
        [0.014 * S * leafScale, 0.094 * S * leafScale],
        [-0.014 * S * leafScale, 0.094 * S * leafScale],
        [-0.024 * S * leafScale, 0.130 * S * leafScale]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.016 * S, 0.005 * S, {
        axis: 'z',
        bevelSegments: 2,
        cornerRadius: 0.005 * S
    }));
    const finialMesh = markNamedPart(makeMesh('brooch_crown_finial', finialGeo, matMetal));
    finialMesh.position.set(0, 0, 0.006 * S);
    broochGroup.add(finialMesh);
    finialGeo.dispose();

    // 3 Asymmetric Forest Enamel Canopy Leaves with Raised Gold Veins
    const enamelLeafPts = [
        [0, 0],
        [0.028 * S * leafScale, 0.026 * S * leafScale],
        [0.024 * S * leafScale, 0.068 * S * leafScale],
        [0, 0.104 * S * leafScale],
        [-0.024 * S * leafScale, 0.068 * S * leafScale],
        [-0.028 * S * leafScale, 0.026 * S * leafScale]
    ];
    const leafConfigs = [
        { name: 'enamel_leaf_upper_l', pos: [0.056, 0.044, 0.010], rotZ: -0.52, rotX: 0.12, sc: 1.05, alt: false },
        { name: 'enamel_leaf_lower_r', pos: [-0.062, -0.032, 0.010], rotZ: 2.38, rotX: -0.10, sc: 0.96, alt: false },
        { name: 'enamel_leaf_side_l', pos: [0.072, -0.026, 0.008], rotZ: -1.72, rotX: 0.08, sc: 0.82, alt: true }
    ];
    for (const cfg of leafConfigs) {
        const lGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(enamelLeafPts, 0.010 * S, 0.004 * S, {
            axis: 'z',
            bevelSegments: 2,
            cornerRadius: 0.006 * S
        }));
        const leafMesh = markNamedPart(makeMesh(cfg.name, lGeo, cfg.alt ? matEnamelAlt : matEnamel));
        const microTilt = (rand() - 0.5) * 0.05;
        leafMesh.position.set(cfg.pos[0] * S * leafScale, cfg.pos[1] * S * leafScale, cfg.pos[2] * S);
        leafMesh.rotation.set(cfg.rotX, 0, cfg.rotZ + microTilt);
        leafMesh.scale.setScalar(cfg.sc);
        broochGroup.add(leafMesh);
        lGeo.dispose();

        const veinGeo = makeTaperedTube(
            [[0, 0.008 * S * leafScale, 0.007 * S], [0, 0.088 * S * leafScale, 0.008 * S]],
            [0.0045 * S, 0.0022 * S],
            6,
            6
        );
        const veinMesh = makeMesh(`${cfg.name}_vein`, veinGeo, matMetal);
        veinMesh.position.copy(leafMesh.position);
        veinMesh.rotation.copy(leafMesh.rotation);
        veinMesh.scale.copy(leafMesh.scale);
        broochGroup.add(veinMesh);
        veinGeo.dispose();
    }

    // Sweeping Curled Forest Vines (L & R) hugging the wreath
    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'r' : 'l';
        const vinePts = [
            [side * 0.026 * S * leafScale, -0.092 * S * leafScale, 0.010 * S],
            [side * 0.098 * S * leafScale, -0.048 * S * leafScale, 0.014 * S],
            [side * 0.118 * S * leafScale, 0.036 * S * leafScale, 0.010 * S],
            [side * 0.072 * S * leafScale, 0.106 * S * leafScale, 0.012 * S],
            [side * 0.022 * S * leafScale, 0.122 * S * leafScale, 0.014 * S]
        ];
        const vineGeo = makeTaperedTube(vinePts, [0.0085 * S, 0.0075 * S, 0.0065 * S, 0.0055 * S, 0.0035 * S], 14, 6);
        broochGroup.add(makeMesh(`brooch_vine_scroll_${tag}`, vineGeo, matMetal));
        vineGeo.dispose();
    }

    // 4 Accent Peridot/Emerald Dew-Gems in Bezel Cups
    const smallGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    const cupGeo = makeLatheProfile([
        [0, -0.006 * S], [0.016 * S, -0.004 * S], [0.017 * S, 0.006 * S], [0.012 * S, 0.006 * S], [0, 0]
    ], 10);
    const dewPositions = [
        [0, 0.116, 0.015],
        [-0.096, 0.036, 0.014],
        [0.096, 0.036, 0.014],
        [0, -0.096, 0.015]
    ];
    for (let i = 0; i < dewPositions.length; i++) {
        const [dx, dy, dz] = dewPositions[i];
        const cup = makeMesh(`brooch_dew_cup_${i + 1}`, cupGeo, matMetal);
        cup.position.set(dx * S * leafScale, dy * S * leafScale, dz * S);
        cup.rotation.x = Math.PI * 0.5;
        broochGroup.add(cup);

        const gem = makeMesh(`brooch_dew_gem_${i + 1}`, smallGemGeo, matGem, false);
        gem.position.set(dx * S * leafScale, dy * S * leafScale, (dz + 0.005) * S);
        broochGroup.add(gem);
    }
    smallGemGeo.dispose();
    cupGeo.dispose();

    // 3. Articulated Rear Brooch Pin & Safety Clasp (back_34 detail)
    const pinY = 0.028 * S;
    const pinZ = -L.bezelDepth * 0.56 - 0.008 * S;
    const hingeBlockGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const hingeBlock = makeMesh('brooch_pin_hinge_base', hingeBlockGeo, matMetal);
    hingeBlock.position.set(-L.rBezel * 0.56, pinY, pinZ + 0.004 * S);
    broochGroup.add(hingeBlock);
    hingeBlockGeo.dispose();

    const pinPivot = markNamedPart(mountPivotAtLocal('pin_clasp_pivot', broochGroup, [-L.rBezel * 0.56, pinY, pinZ], {
        role: 'hinge_clasp',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 35] }
    }));
    const pinOffset = makeOffsetGroup(pinPivot, 'pin_clasp_offset', { rot: [0, 0.08, 0] });
    const pinNeedleGeo = makeTaperedTube([[0, 0, 0], [L.rBezel * 1.18, 0, 0]], [0.0045 * S, 0.0022 * S], 8, 6);
    pinOffset.add(markNamedPart(makeMesh('brooch_pin_needle', pinNeedleGeo, matMetal)));
    pinNeedleGeo.dispose();

    const catchPts = [
        [L.rBezel * 0.54, pinY - 0.008 * S, pinZ + 0.008 * S],
        [L.rBezel * 0.58, pinY - 0.008 * S, pinZ - 0.006 * S],
        [L.rBezel * 0.58, pinY + 0.010 * S, pinZ - 0.006 * S],
        [L.rBezel * 0.54, pinY + 0.010 * S, pinZ + 0.006 * S]
    ];
    const catchGeo = makeTaperedTube(catchPts, 0.004 * S, 10, 6);
    broochGroup.add(markNamedPart(makeMesh('brooch_safety_catch', catchGeo, matMetal)));
    catchGeo.dispose();

    // 4. Optional Structure Knob 1: Articulated Lower Dewdrop Emerald Pendant
    if (hasDewdropPendant) {
        const pendantPivot = markNamedPart(mountPivotAtLocal('pendant_pivot', broochGroup, [0, -0.106 * S * leafScale, 0.008 * S], {
            role: 'pendant_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-15, 25], z: [-20, 20] },
            idleMotion: { swayAmpDeg: 4, swayHz: 0.6 }
        }));

        const bailGeo = makeTaperedTube([
            [0, 0.006 * S, 0],
            [0.008 * S, -0.006 * S, 0],
            [0, -0.018 * S, 0],
            [-0.008 * S, -0.006 * S, 0]
        ], 0.0038 * S, 10, 6, { closed: true });
        pendantPivot.add(makeMesh('pendant_bail_ring', bailGeo, matMetal));
        bailGeo.dispose();

        const calyxGeo = makeLatheProfile([
            [0, -0.014 * S], [0.012 * S, -0.016 * S], [0.018 * S, -0.030 * S], [0.010 * S, -0.034 * S], [0, -0.026 * S]
        ], 8);
        pendantPivot.add(makeMesh('pendant_gold_calyx', calyxGeo, matMetal));
        calyxGeo.dispose();

        const dropLathe = makeLatheProfile([
            [0, -0.024 * S],
            [0.012 * S, -0.030 * S],
            [0.020 * S, -0.048 * S],
            [0.016 * S, -0.062 * S],
            [0, -0.072 * S]
        ], 8);
        const dropGeo = bakeConvexEdgeHighlight(makeFaceted(dropLathe, true), 0.14, 0.35);
        pendantPivot.add(markNamedPart(makeMesh('pendant_dewdrop_emerald', dropGeo, matGem, false)));
        dropGeo.dispose();

        for (const side of [-1, 1]) {
            const tag = side < 0 ? 'r' : 'l';
            const tendrilGeo = makeTaperedTube([
                [side * 0.022 * S, 0.004 * S, -0.002 * S],
                [side * 0.042 * S, -0.016 * S, 0.002 * S],
                [side * 0.032 * S, -0.038 * S, 0.004 * S]
            ], [0.0055 * S, 0.004 * S, 0.0022 * S], 10, 6);
            pendantPivot.add(makeMesh(`pendant_tendril_${tag}`, tendrilGeo, matMetal));
            tendrilGeo.dispose();
        }
    }

    // 5. Optional Structure Knob 2: Orbiting Sylvan Runic Halo
    if (hasRunicHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', broochGroup, [0, 0, 0.006 * S], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const haloPts = [];
        const haloSegs = 28;
        for (let i = 0; i < haloSegs; i++) {
            const a = (i / haloSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0]);
        }
        const haloRingGeo = makeTaperedTube(haloPts, 0.0045 * S, 28, 6, { closed: true });
        const haloRingMesh = markNamedPart(makeMesh('brooch_runic_halo_ring', haloRingGeo, matHalo, false));
        haloRingMesh.userData.allowFloat = true;
        ringPivot.add(haloRingMesh);
        haloRingGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const mote = makeMesh(`brooch_halo_mote_${i + 1}`, moteGeo, matHalo, false);
            mote.position.set(Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0);
            mote.userData.allowFloat = true;
            ringPivot.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.broochY, L.broochZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_brooch_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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