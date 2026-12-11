// Asset: giant_navel_orange | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi giant navel orange with sculpted umbilicus, calyx star, curved citrus leaves,
// 512px orchard grade sticker, morning dewdrops, and optional wooden harvest tray + juicy wedge.

export const meta = {
    id: 'giant_navel_orange',
    name: 'Giant Navel Orange',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'harvest_crop'],
    sceneTags: ['orange', 'navel_orange', 'citrus', 'fruit', 'food', 'giant', 'harvest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'sun_ripe', options: ['sun_ripe', 'blood_citrus', 'golden_yuzu'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        leafCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasSliceAndCrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun-Ripe Harvest Crate',
            values: { ripeness: 'sun_ripe', accentColor: '', plumpness: 1.0, leafCount: 2, hasSliceAndCrate: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Golden Yuzu',
            values: { ripeness: 'golden_yuzu', accentColor: '', plumpness: 0.88, leafCount: 1, hasSliceAndCrate: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Prize Jumbo Navel Orange',
            values: { ripeness: 'sun_ripe', accentColor: '', plumpness: 1.15, leafCount: 3, hasSliceAndCrate: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Citrus',
            values: { ripeness: 'blood_citrus', accentColor: '#FF9E2C', plumpness: 1.05, leafCount: 2, hasSliceAndCrate: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Blood Orange',
            values: { ripeness: 'blood_citrus', accentColor: '#FF4B5C', plumpness: 1.12, leafCount: 0, hasSliceAndCrate: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orchard_peach_basket', 'honeycrisp_giant_apple', 'citrus_juice_pitcher', 'farmers_market_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeTaperedTube, makeCurvedPatch, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['sun_ripe', 'blood_citrus', 'golden_yuzu'], 'sun_ripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
    const leafCount = clampInt(options.leafCount, 0, 3, 2);
    const hasSliceAndCrate = options.hasSliceAndCrate !== undefined ? Boolean(options.hasSliceAndCrate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ ripeness, accentColor, plumpness, leafCount, hasSliceAndCrate, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sun_ripe: {
            peel: '#F57C1F',
            navelDeep: '#C9540E',
            pulp: '#FF9824',
            glow: '#FFB830',
            leaf: '#3B8C4A',
            calyx: '#4F7D34',
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            brass: '#D4A24C'
        },
        blood_citrus: {
            peel: '#E04B28',
            navelDeep: '#9E2218',
            pulp: '#C92A3E',
            glow: '#FF4B5C',
            leaf: '#2E6F40',
            calyx: '#3E6330',
            wood: '#8A5A36',
            woodDark: '#5C381E',
            brass: '#CFA052'
        },
        golden_yuzu: {
            peel: '#F4B829',
            navelDeep: '#C48312',
            pulp: '#FFD449',
            glow: '#FFE066',
            leaf: '#4E9A44',
            calyx: '#5C8736',
            wood: '#A97B4C',
            woodDark: '#75502C',
            brass: '#DFB45E'
        }
    };
    const pal = PALETTES[ripeness] || PALETTES.sun_ripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rEq = 0.175 * S * plumpness;
    const rY = 0.165 * S;
    const rWedge = 0.088 * S;
    const trayWall = 0.022 * S;
    const trayH = 0.038 * S;
    const trayFloorY = 0.016 * S;

    const rawOrangeX = hasSliceAndCrate ? -0.055 * S : 0;
    const rawOrangeZ = hasSliceAndCrate ? -0.022 * S : 0;
    const rawWedgeX = rawOrangeX + rEq + rWedge * 0.68;
    const rawWedgeZ = rawOrangeZ + rEq * 0.52 + 0.018 * S;

    const minX = rawOrangeX - rEq;
    const maxX = hasSliceAndCrate ? rawWedgeX + rWedge : rawOrangeX + rEq;
    const midX = (minX + maxX) * 0.5;
    const minZ = Math.min(rawOrangeZ - rEq, hasSliceAndCrate ? rawWedgeZ - rWedge * 0.65 : rawOrangeZ - rEq);
    const maxZ = Math.max(rawOrangeZ + rEq, hasSliceAndCrate ? rawWedgeZ + rWedge * 0.65 : rawOrangeZ + rEq);
    const midZ = (minZ + maxZ) * 0.5;

    const trayInnerW = (maxX - minX) + 0.044 * S;
    const trayInnerD = (maxZ - minZ) + 0.044 * S;

    const L = strictLayout({
        S,
        rEq,
        rY,
        rWedge,
        trayWall,
        trayH,
        trayFloorY,
        trayW: trayInnerW + trayWall * 2,
        trayD: trayInnerD + trayWall * 2,
        orangeX: hasSliceAndCrate ? rawOrangeX - midX : 0,
        orangeZ: hasSliceAndCrate ? rawOrangeZ - midZ : 0,
        orangeCenterY: hasSliceAndCrate ? trayFloorY + rY * 0.94 : rY,
        wedgeX: rawWedgeX - midX,
        wedgeZ: rawWedgeZ - midZ,
        rStem: 0.013 * S,
        stemH: 0.068 * S,
        rNavel: 0.042 * S,
        leafCount,
        hasSliceAndCrate
    });

    const matPeel = makeMat('mat_orange_peel', 'organic_skin', {
        color: pal.peel,
        roughness: 0.42,
        metalness: 0.02,
        clearcoat: 0.24,
        clearcoatRoughness: 0.34,
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.06,
        microKind: 'cork',
        normalScale: 0.34,
        weathering: roleProfile.weatheringPreset
    });
    const matNavelDeep = makeMat('mat_navel_deep', 'organic_skin', {
        color: pal.navelDeep,
        roughness: 0.54,
        metalness: 0.01,
        aoMode: 'warm',
        microKind: 'cork',
        normalScale: 0.40
    });
    const matPith = makeMat('mat_orange_pith', 'secondary_trim', {
        color: '#FFF4DC',
        roughness: 0.84,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matPulp = makeMat('mat_orange_pulp', 'emissive_core', {
        color: pal.pulp,
        roughness: 0.12,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });
    const matLeaf = makeMat('mat_citrus_leaf', 'cloth_accent', {
        color: pal.leaf,
        roughness: 0.32,
        metalness: 0.02,
        clearcoat: 0.18,
        clearcoatRoughness: 0.38,
        aoMode: 'warm'
    });
    const matCalyx = makeMat('mat_citrus_calyx', 'primary_surface', {
        color: pal.calyx,
        roughness: 0.56,
        metalness: 0.01,
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_citrus_stem', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'bark'
    });
    const matBlossom = makeMat('mat_citrus_blossom', 'secondary_trim', {
        color: '#FFF9EE',
        roughness: 0.46,
        metalness: 0.0
    });
    const matDew = makeMat('mat_morning_dew', 'emissive_core', {
        color: '#E8FAFF',
        roughness: 0.08,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.05,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matWoodTrim = makeMat('mat_tray_trim', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_orchard_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    const matSticker = makeCanvasDecal('mat_orchard_sticker', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1E4A36';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F5C451';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${Math.round(w * 0.17)}px sans-serif`;
        ctx.fillText('NAVEL', cx, cy - h * 0.13, w * 0.72);

        ctx.fillStyle = '#FF9E2C';
        ctx.font = `800 ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillText('GIANT', cx, cy + h * 0.07, w * 0.68);

        ctx.fillStyle = '#E8DFC5';
        ctx.font = `700 ${Math.round(w * 0.095)}px monospace`;
        ctx.fillText('#4012', cx, cy + h * 0.25, w * 0.56);
    }, {
        size: 512,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.35,
        roughness: 0.34,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.sun_ripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orange_peel) matByName.mat_orange_peel.color.set(p.peel);
        if (matByName.mat_navel_deep) matByName.mat_navel_deep.color.set(p.navelDeep);
        if (matByName.mat_citrus_leaf) matByName.mat_citrus_leaf.color.set(p.leaf);
        if (matByName.mat_citrus_calyx) matByName.mat_citrus_calyx.color.set(p.calyx);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.woodDark);
        if (matByName.mat_orchard_brass) matByName.mat_orchard_brass.color.set(p.brass);
        if (matByName.mat_orange_pulp) {
            matByName.mat_orange_pulp.color.set(p.pulp);
            setDayEmissive(matByName.mat_orange_pulp, g, 0.08);
            setNightEmissive(matByName.mat_orange_pulp, g, 0.65);
        }
        if (matByName.mat_morning_dew) {
            setDayEmissive(matByName.mat_morning_dew, '#FFFFFF', 0.05);
            setNightEmissive(matByName.mat_morning_dew, g, 1.15);
        }
    });

    // ---- 1. Giant Navel Orange Hero Pivot & Sculpted Citrus Body ----
    const fruitPivot = mountPivotAtLocal('fruit_pivot', animGroup, [L.orangeX, L.orangeCenterY, L.orangeZ], {
        role: 'hero_prop',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-180, 180], z: [-15, 15] }
    });
    const fruitTiltOffset = makeOffsetGroup(fruitPivot, 'fruit_tilt_offset', { rot: [-0.72, 0.22, -0.08] });

    const bodyPts = [];
    const latSteps = 16;
    for (let i = 0; i <= latSteps; i++) {
        const u = i / latSteps;
        const phi = -Math.PI * 0.5 + u * Math.PI;
        const c = Math.cos(phi);
        const s = Math.sin(phi);
        let r = L.rEq * Math.pow(Math.max(0, c), 0.88);
        let y = L.rY * s;
        // Subtle top stem dimple & bottom navel dimple
        if (u > 0.88) {
            const t = (u - 0.88) / 0.12;
            y -= t * t * 0.016 * S;
        } else if (u < 0.14) {
            const t = (0.14 - u) / 0.14;
            y += t * t * 0.022 * S;
            r *= 1.0 + 0.06 * Math.sin(t * Math.PI);
        }
        bodyPts.push([i === 0 || i === latSteps ? 0 : r, y]);
    }
    const orangeGeo = makeLatheProfile(bodyPts, 24);
    const orangeBody = markNamedPart(makeMesh('orange_body', orangeGeo, matPeel));
    fruitTiltOffset.add(orangeBody);
    orangeGeo.dispose();

    // ---- 2. Iconic Navel (Umbilicus) Rim + Twin-Fruit Nub at Blossom End (-Y) ----
    const navelBaseY = -L.rY + 0.020 * S;
    const navelRimGeo = makeLatheProfile([
        [0, navelBaseY + 0.012 * S],
        [L.rNavel * 0.45, navelBaseY + 0.008 * S],
        [L.rNavel * 0.65, navelBaseY - 0.004 * S],
        [L.rNavel * 1.04, navelBaseY - 0.010 * S],
        [L.rNavel * 1.18, navelBaseY + 0.004 * S],
        [L.rNavel * 0.80, navelBaseY + 0.018 * S],
        [0, navelBaseY + 0.018 * S]
    ], 14);
    const navelRim = markNamedPart(makeMesh('orange_navel_rim', navelRimGeo, matNavelDeep));
    fruitTiltOffset.add(navelRim);
    navelRimGeo.dispose();

    const navelNubGeo = makeLatheProfile([
        [0, navelBaseY + 0.008 * S],
        [L.rNavel * 0.46, navelBaseY + 0.004 * S],
        [L.rNavel * 0.42, navelBaseY - 0.012 * S],
        [L.rNavel * 0.18, navelBaseY - 0.018 * S],
        [0, navelBaseY - 0.015 * S]
    ], 12);
    const navelNub = markNamedPart(makeMesh('orange_navel_nub', navelNubGeo, matPeel));
    fruitTiltOffset.add(navelNub);
    navelNubGeo.dispose();

    const lobeGeo = makeRoundedBox(L.rNavel * 0.48, L.rNavel * 0.34, L.rNavel * 0.42, L.rNavel * 0.14, 2, 2.5);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.35;
        const lobe = makeMesh(`navel_inner_lobe_${i + 1}`, lobeGeo, matPeel);
        lobe.position.set(Math.cos(a) * L.rNavel * 0.34, navelBaseY - 0.006 * S, Math.sin(a) * L.rNavel * 0.34);
        lobe.rotation.set((rand() - 0.5) * 0.16, -a, (rand() - 0.5) * 0.16);
        fruitTiltOffset.add(lobe);
    }
    lobeGeo.dispose();

    // ---- 3. Stem Shoulder Calyx Star, Woody Twig, Citrus Leaves & Blossom Bud (+Y) ----
    const stemBaseY = L.rY - 0.014 * S;
    const calyxHubGeo = makeLatheProfile([
        [0, stemBaseY - 0.008 * S],
        [L.rStem * 2.1, stemBaseY - 0.006 * S],
        [L.rStem * 2.3, stemBaseY + 0.008 * S],
        [L.rStem * 1.4, stemBaseY + 0.016 * S],
        [0, stemBaseY + 0.016 * S]
    ], 12);
    fruitTiltOffset.add(markNamedPart(makeMesh('orange_calyx_hub', calyxHubGeo, matCalyx)));
    calyxHubGeo.dispose();

    const sepalShape = [
        [-0.011 * S, 0],
        [-0.014 * S, 0.018 * S],
        [0, 0.036 * S],
        [0.014 * S, 0.018 * S],
        [0.011 * S, 0]
    ];
    const sepalGeo = makeBeveledExtrude(sepalShape, 0.006 * S, 0.002 * S, { axis: 'y', bevelSegments: 2 });
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.18;
        const sepal = makeMesh(`calyx_sepal_${i + 1}`, sepalGeo, matCalyx);
        sepal.position.set(Math.cos(ang) * L.rStem * 1.35, stemBaseY + 0.004 * S, Math.sin(ang) * L.rStem * 1.35);
        sepal.rotation.set(0.28 + (rand() - 0.5) * 0.08, -ang + Math.PI * 0.5, 0);
        fruitTiltOffset.add(sepal);
    }
    sepalGeo.dispose();

    const stemPts = [
        [0, stemBaseY - 0.008 * S, 0],
        [0.004 * S, stemBaseY + L.stemH * 0.42, 0.008 * S],
        [0.016 * S, stemBaseY + L.stemH * 0.85, 0.018 * S],
        [0.024 * S, stemBaseY + L.stemH, 0.022 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStem * 1.15, L.rStem * 0.86, L.rStem * 0.72, L.rStem * 0.68], 10, 8);
    fruitTiltOffset.add(markNamedPart(makeMesh('orange_stem_twig', stemGeo, matStem)));
    stemGeo.dispose();

    const stemCapGeo = makeLatheProfile([
        [0, 0], [L.rStem * 0.66, 0], [L.rStem * 0.56, 0.005 * S], [0, 0.005 * S]
    ], 8);
    const stemCap = makeMesh('orange_stem_cut_cap', stemCapGeo, matPith);
    stemCap.position.set(0.024 * S, stemBaseY + L.stemH - 0.002 * S, 0.022 * S);
    stemCap.rotation.set(0.22, 0, -0.34);
    fruitTiltOffset.add(stemCap);
    stemCapGeo.dispose();

    // Lush glossy citrus leaves (controlled by structure knob leafCount: 0..3)
    const leafConfigs = [
        { az: 0.45, tiltX: 0.62, rollZ: -0.35, len: 0.145 * S, wid: 0.078 * S, yOff: 0.58 },
        { az: -2.25, tiltX: 0.54, rollZ: 0.28, len: 0.125 * S, wid: 0.068 * S, yOff: 0.72 },
        { az: 2.05, tiltX: 0.48, rollZ: -0.20, len: 0.105 * S, wid: 0.058 * S, yOff: 0.46 }
    ];
    for (let i = 0; i < L.leafCount; i++) {
        const cfg = leafConfigs[i];
        const leafPivotGroup = makeGroup(`citrus_leaf_group_${i + 1}`);
        leafPivotGroup.position.set(0.008 * S, stemBaseY + L.stemH * cfg.yOff, 0.010 * S);
        leafPivotGroup.rotation.set(cfg.tiltX, cfg.az, cfg.rollZ);

        const petioleGeo = makeTaperedTube([[0, 0, 0], [0, 0.004 * S, 0.022 * S]], [0.0048 * S, 0.0038 * S], 4, 6);
        leafPivotGroup.add(makeMesh(`citrus_leaf_petiole_${i + 1}`, petioleGeo, matCalyx));
        petioleGeo.dispose();

        const bladeGeo = makeCurvedPatch(cfg.wid, cfg.len, 0.007 * S, 0.22, 0.28, { segX: 6, segY: 8, oval: 0.92 });
        const blade = markNamedPart(makeMesh(`citrus_leaf_blade_${i + 1}`, bladeGeo, matLeaf));
        blade.rotation.x = Math.PI * 0.5;
        blade.position.set(0, 0.006 * S, 0.018 * S + cfg.len * 0.46);
        leafPivotGroup.add(blade);
        bladeGeo.dispose();

        const ribGeo = makeTaperedTube([
            [0, 0.005 * S, 0.018 * S],
            [0, 0.010 * S, 0.018 * S + cfg.len * 0.45],
            [0, 0.001 * S, 0.018 * S + cfg.len * 0.88]
        ], [0.0038 * S, 0.0028 * S, 0.0012 * S], 6, 5);
        leafPivotGroup.add(makeMesh(`citrus_leaf_midrib_${i + 1}`, ribGeo, matCalyx));
        ribGeo.dispose();

        fruitTiltOffset.add(leafPivotGroup);
    }

    // Small citrus blossom bud tucked near the stem base
    const budGroup = makeGroup('citrus_blossom_bud_group');
    budGroup.position.set(-0.022 * S, stemBaseY + 0.014 * S, 0.018 * S);
    budGroup.rotation.set(0.45, -0.55, 0.30);
    const budCoreGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    budGroup.add(makeMesh('blossom_stamen_core', budCoreGeo, matPulp));
    budCoreGeo.dispose();
    const petalGeo = makeRoundedBox(0.011 * S, 0.018 * S, 0.005 * S, 0.0024 * S, 1, 2.4);
    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2;
        const pet = makeMesh(`blossom_petal_${p + 1}`, petalGeo, matBlossom);
        pet.position.set(Math.cos(pa) * 0.009 * S, 0.006 * S, Math.sin(pa) * 0.009 * S);
        pet.rotation.set(0.38, -pa, 0);
        budGroup.add(pet);
    }
    petalGeo.dispose();
    fruitTiltOffset.add(budGroup);

    // ---- 4. Orchard Grade Sticker Decal & Morning Dewdrops ----
    mountSurfaceDecal('orchard_sticker_decal', orangeBody, matSticker, [0.082 * S, 0.082 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0.042 * S, 0.044 * S],
        parent: fruitTiltOffset
    });

    const dewSpecs = [
        [0.42, 0.58, 0.011 * S],
        [-0.56, 0.44, 0.009 * S],
        [1.15, 0.36, 0.0085 * S],
        [-1.35, 0.52, 0.010 * S]
    ];
    const dewBaseGeo = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < dewSpecs.length; i++) {
        const [az, el, dr] = dewSpecs[i];
        const ce = Math.cos(el);
        const se = Math.sin(el);
        const rx = L.rEq * Math.pow(Math.max(0.05, ce), 0.88) - dr * 0.38;
        const dy = L.rY * se - dr * 0.20;
        const dew = makeMesh(`morning_dewdrop_${i + 1}`, dewBaseGeo, matDew, false);
        dew.position.set(Math.sin(az) * rx, dy, Math.cos(az) * rx);
        dew.scale.set(dr * 1.05, dr * 0.82, dr * 1.05);
        fruitTiltOffset.add(dew);
    }
    dewBaseGeo.dispose();

    // ---- 5. Optional Wooden Orchard Tray + Cut Juicy Navel Orange Wedge ----
    if (L.hasSliceAndCrate) {
        const trayGroup = makeGroup('orchard_tray_group');
        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayH - L.trayFloorY, 0.006 * S, { upAxis: '+y' });
        const trayMesh = markNamedPart(makeMesh('orchard_tray_base', trayGeo, matWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        trayGroup.add(trayMesh);
        trayGeo.dispose();

        // Corner trim cleats & brass rivets (back_34 + top_down craftsmanship)
        const footW = 0.046 * S;
        const footGeo = makeRoundedBox(footW, L.trayH + 0.004 * S, footW, 0.005 * S, 2, 2.4);
        const rivetGeo = new THREE.SphereGeometry(0.006 * S, 6, 5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const corner = makeMesh(`tray_corner_cleat_${tag}`, footGeo, matWoodTrim);
                corner.position.set(sx * (L.trayW * 0.5 - footW * 0.42), L.trayH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - footW * 0.42));
                trayGroup.add(corner);

                const rivet = makeMesh(`tray_corner_rivet_${tag}`, rivetGeo, matBrass);
                rivet.position.set(sx * (L.trayW * 0.5 - footW * 0.42), L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - footW * 0.42));
                trayGroup.add(rivet);
            }
        }
        footGeo.dispose();
        rivetGeo.dispose();

        // Brass orchard plaque on front rim
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.5));
        const plaque = markNamedPart(makeMesh('tray_front_brass_plaque', plaqueGeo, matBrass));
        plaque.position.set(0, L.trayH * 0.52, L.trayD * 0.5 + 0.003 * S);
        trayGroup.add(plaque);
        plaqueGeo.dispose();

        // Side carry handles (visible in front_34 & back_34)
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.11 * S, 0.004 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const handle = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matWoodTrim);
            handle.position.set(sx * (L.trayW * 0.5 + 0.006 * S), L.trayH * 0.62, 0);
            trayGroup.add(handle);
        }
        handleGeo.dispose();

        // Soft orchard cradle ring under the giant orange
        const cradleGeo = makeLatheProfile([
            [L.rEq * 0.44, L.trayFloorY - 0.002 * S],
            [L.rEq * 0.64, L.trayFloorY - 0.002 * S],
            [L.rEq * 0.62, L.trayFloorY + 0.012 * S],
            [L.rEq * 0.46, L.trayFloorY + 0.010 * S]
        ], 16);
        const cradle = makeMesh('orange_cradle_ring', cradleGeo, matWoodTrim);
        cradle.position.set(L.orangeX, 0, L.orangeZ);
        trayGroup.add(cradle);
        cradleGeo.dispose();

        animGroup.add(trayGroup);

        // Cut juicy navel orange wedge resting cleanly on the front-right tray bed
        const wedgeGroup = makeGroup('orange_wedge_group');
        wedgeGroup.position.set(L.wedgeX, L.trayFloorY + 0.032 * S, L.wedgeZ);
        wedgeGroup.rotation.set(0.32, -0.68, -0.24);

        const arcSteps = 10;
        const rindPts = [];
        const pithPts = [];
        const pulpPts = [];
        for (let i = 0; i <= arcSteps; i++) {
            const a = -Math.PI * 0.5 + (i / arcSteps) * Math.PI;
            rindPts.push([Math.sin(a) * L.rWedge, -Math.cos(a) * L.rWedge * 0.72]);
            pithPts.push([Math.sin(a) * L.rWedge * 0.89, -Math.cos(a) * L.rWedge * 0.64]);
            pulpPts.push([Math.sin(a) * L.rWedge * 0.80, -Math.cos(a) * L.rWedge * 0.56]);
        }
        rindPts.push([0, 0.008 * S]);
        pithPts.push([0, 0.005 * S]);
        pulpPts.push([0, 0.002 * S]);

        const wedgeRindGeo = makeBeveledExtrude(rindPts, 0.036 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        wedgeGroup.add(markNamedPart(makeMesh('orange_wedge_rind', wedgeRindGeo, matPeel)));
        wedgeRindGeo.dispose();

        const wedgePithGeo = makeBeveledExtrude(pithPts, 0.040 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
        wedgeGroup.add(makeMesh('orange_wedge_pith', wedgePithGeo, matPith));
        wedgePithGeo.dispose();

        const wedgePulpGeo = makeBeveledExtrude(pulpPts, 0.044 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
        wedgeGroup.add(markNamedPart(makeMesh('orange_wedge_pulp', wedgePulpGeo, matPulp)));
        wedgePulpGeo.dispose();

        // Radial membrane spokes on the cut wedge face
        const spokeGeo = makeRoundedBox(0.004 * S, L.rWedge * 0.56, 0.048 * S, 0.0012 * S, 1, 2.2);
        for (let k = -2; k <= 2; k++) {
            const ang = k * 0.44;
            const spoke = makeMesh(`wedge_membrane_spoke_${k + 3}`, spokeGeo, matPith);
            spoke.position.set(Math.sin(ang) * L.rWedge * 0.34, -Math.cos(ang) * L.rWedge * 0.25, 0);
            spoke.rotation.z = ang;
            wedgeGroup.add(spoke);
        }
        spokeGeo.dispose();

        animGroup.add(wedgeGroup);
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.orangeCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(fruitPivot, { name: 'col_orange_body', type: 'sphere', parentNode: fruitPivot, layer: 'pickup' });
    if (L.hasSliceAndCrate) {
        addAutoCollider(animGroup, { name: 'col_orchard_tray', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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