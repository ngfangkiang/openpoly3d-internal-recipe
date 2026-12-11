// Asset: elven_moonwell_shrine | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi elven moonwell sanctuary with stepped stone plinth, glowing lotus pool,
// four fluted arcade pillars, crossed elven moon arch, and asymmetric sacred silver-bark sapling.

export const meta = {
    id: 'elven_moonwell_shrine',
    name: 'Elven Moonwell Shrine',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['shrine_fountain', 'night_glow', 'equippable_sockets'],
    sceneTags: ['shrine', 'moonwell', 'elven', 'fantasy', 'fountain', 'sanctuary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_silver', options: ['moonstone_silver', 'autumn_gilded', 'twilight_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.20, step: 0.15 },
        hasMoonArchAndTree: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonstone Sanctuary', values: { colorway: 'moonstone_silver', accentColor: '', basinRadius: 1.85, hasMoonArchAndTree: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Glade Basin', values: { colorway: 'moonstone_silver', accentColor: '', basinRadius: 1.55, hasMoonArchAndTree: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Well', values: { colorway: 'autumn_gilded', accentColor: '', basinRadius: 2.20, hasMoonArchAndTree: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlit Twilight Well', values: { colorway: 'twilight_amethyst', accentColor: '#00E5FF', basinRadius: 1.70, hasMoonArchAndTree: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Courtyard Pool', values: { colorway: 'autumn_gilded', accentColor: '#FFBE42', basinRadius: 2.00, hasMoonArchAndTree: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_waystone_arch', 'elven_silver_lantern', 'elven_starlight_pavilion', 'elven_forest_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween, makeBranchingTree,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, seed, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_silver', 'autumn_gilded', 'twilight_amethyst'], 'moonstone_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.55, 2.20, 1.85);
    const hasMoonArchAndTree = options.hasMoonArchAndTree !== undefined ? Boolean(options.hasMoonArchAndTree) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, hasMoonArchAndTree, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_silver: { stone: '#E6ECEF', trim: '#C6D2DC', metal: '#D4A24C', bark: '#8F7C6F', foliage: '#3B8C6E', water: '#1DA8C4', glow: '#00E5FF', cloth: '#3569A8' },
        autumn_gilded: { stone: '#EFE6D6', trim: '#D6C3A8', metal: '#E0AC48', bark: '#7D5B42', foliage: '#D97B38', water: '#26B5A8', glow: '#FFBE42', cloth: '#943B4C' },
        twilight_amethyst: { stone: '#DADCE8', trim: '#B3B8CE', metal: '#CBB580', bark: '#655A72', foliage: '#4E5D96', water: '#5876F0', glow: '#B197FC', cloth: '#6441C8' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasinOuter = basinRadius * S;
    const plinthH = 0.26 * S;
    const terraceH = 0.16 * S;
    const terraceTopY = plinthH + terraceH;
    const basinH = 0.72 * S;
    const pillarH = 2.65 * S;

    const L = strictLayout({
        S,
        plinthH,
        terraceH,
        terraceTopY,
        rBasinOuter,
        rBasinInner: rBasinOuter - 0.22 * S,
        rWater: rBasinOuter - 0.20 * S,
        rPillarRing: rBasinOuter + 0.36 * S,
        rTerrace: rBasinOuter + 0.88 * S,
        rPlinth: rBasinOuter + 1.12 * S,
        basinH,
        basinTopY: terraceTopY + basinH,
        waterY: terraceTopY + 0.56 * S,
        pillarH,
        pillarTopY: terraceTopY + pillarH,
        archApexY: terraceTopY + pillarH + 1.52 * S,
        beaconY: terraceTopY + 1.62 * S,
        rColBase: 0.21 * S,
        rColTop: 0.14 * S
    });

    const matMarble = makeMat('mat_shrine_marble', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shrine_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'stone'
    });
    const matGold = makeMat('mat_shrine_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBark = makeMat('mat_shrine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_shrine_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWater = makeMat('mat_shrine_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.42 : 0.14,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matGlow = makeMat('mat_shrine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.6, pulseAmpRange: [0.85, 1.22] });

    const filigreeDecalMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_marble) matByName.mat_shrine_marble.color.set(p.stone);
        if (matByName.mat_shrine_trim) matByName.mat_shrine_trim.color.set(p.trim);
        if (matByName.mat_shrine_gold) matByName.mat_shrine_gold.color.set(p.metal);
        if (matByName.mat_shrine_bark) matByName.mat_shrine_bark.color.set(p.bark);
        if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_water) {
            matByName.mat_shrine_water.color.set(p.water);
            setDayEmissive(matByName.mat_shrine_water, p.water, 0.14);
            setNightEmissive(matByName.mat_shrine_water, g, 0.42);
        }
        if (matByName.mat_shrine_glow) {
            matByName.mat_shrine_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_glow, g, 0.35);
            setNightEmissive(matByName.mat_shrine_glow, g, 1.55);
        }
    });

    const latheSeg = lodSeg(24, 16);

    // 1. Stepped Miniature Plinth & Upper Terrace
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.06 * S, L.plinthH], [0, L.plinthH]
    ], latheSeg);
    const plinthMesh = markNamedPart(makeMesh('moonwell_plinth_base', plinthGeo, matTrim));
    animGroup.add(plinthMesh);

    const terraceGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rTerrace + 0.04 * S, L.plinthH - 0.02 * S],
        [L.rTerrace, L.terraceTopY * 0.96], [L.rTerrace - 0.05 * S, L.terraceTopY],
        [0, L.terraceTopY]
    ], latheSeg);
    const terraceMesh = markNamedPart(makeMesh('moonwell_terrace_ring', terraceGeo, matMarble));
    animGroup.add(terraceMesh);

    // Front Entry Steps (+Z, grounded at y = 0, stepped cleanly in width and Z)
    const stepSpecs = [
        { name: 'shrine_step_1', w: 1.46 * S, h: 0.14 * S, d: 0.42 * S, y: 0.07 * S, z: L.rPlinth - 0.02 * S },
        { name: 'shrine_step_2', w: 1.30 * S, h: 0.16 * S, d: 0.38 * S, y: 0.21 * S, z: L.rPlinth - 0.18 * S },
        { name: 'shrine_step_3', w: 1.14 * S, h: 0.16 * S, d: 0.34 * S, y: L.terraceTopY - 0.07 * S, z: L.rTerrace - 0.04 * S }
    ];
    for (const st of stepSpecs) {
        const sMesh = makeMesh(st.name, bakeConvexEdgeHighlight(makeRoundedBox(st.w, st.h, st.d, 0.03 * S, 2, 2.5)), matMarble);
        sMesh.position.set(0, st.y, st.z);
        animGroup.add(sMesh);
    }

    // Flanking Entry Runestone Bollards (clamped strictly inside rPlinth)
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.68 * S, 0.28 * S, 0.04 * S, 2, 2.5, 0.84));
    const bollardCapGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.09 * S, 0.15 * S], [0, 0.18 * S]
    ], 12);
    const bollardGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.065 * S, 0.08 * S], [0, 0.18 * S]
    ], 8)));
    for (const sgn of [-1, 1]) {
        const bAng = sgn * 0.34;
        const rBollard = L.rPlinth - 0.30 * S;
        const bx = Math.sin(bAng) * rBollard;
        const bz = Math.cos(bAng) * rBollard;
        const bPost = makeMesh(`entry_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matMarble);
        bPost.position.set(bx, L.plinthH + 0.32 * S, bz);
        bPost.rotation.y = bAng;
        const bCap = makeMesh(`entry_bollard_cap_${sgn > 0 ? 'l' : 'r'}`, bollardCapGeo, matGold);
        bCap.position.set(bx, L.plinthH + 0.64 * S, bz);
        const bGem = makeMesh(`entry_bollard_gem_${sgn > 0 ? 'l' : 'r'}`, bollardGemGeo, matGlow, false);
        bGem.position.set(bx, L.plinthH + 0.78 * S, bz);
        animGroup.add(bPost, bCap, bGem);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();
    bollardGemGeo.dispose();

    // 2. Sculpted Moonwell Basin & Enchanted Water Pool
    const yBasin0 = L.terraceTopY - 0.02 * S;
    const basinGeo = makeLatheProfile([
        [0, yBasin0],
        [L.rBasinOuter * 0.86, yBasin0],
        [L.rBasinOuter * 0.94, yBasin0 + 0.16 * S],
        [L.rBasinOuter * 0.90, yBasin0 + 0.38 * S],
        [L.rBasinOuter * 1.03, yBasin0 + 0.60 * S],
        [L.rBasinOuter * 1.05, L.basinTopY - 0.04 * S],
        [L.rBasinOuter * 0.98, L.basinTopY],
        [L.rBasinInner + 0.02 * S, L.basinTopY],
        [L.rBasinInner, L.basinTopY - 0.06 * S],
        [L.rBasinInner, L.terraceTopY + 0.24 * S],
        [0, L.terraceTopY + 0.24 * S]
    ], latheSeg);
    const basinMesh = markNamedPart(makeMesh('moonwell_basin_wall', basinGeo, matMarble));
    animGroup.add(basinMesh);

    const goldRimGeo = makeLatheProfile([
        [L.rBasinOuter * 0.89, yBasin0 + 0.44 * S],
        [L.rBasinOuter * 1.04, yBasin0 + 0.48 * S],
        [L.rBasinOuter * 1.07, yBasin0 + 0.56 * S],
        [L.rBasinOuter * 0.98, yBasin0 + 0.62 * S],
        [L.rBasinOuter * 0.89, yBasin0 + 0.56 * S],
        [L.rBasinOuter * 0.89, yBasin0 + 0.44 * S]
    ], latheSeg);
    const goldRimMesh = markNamedPart(makeMesh('moonwell_gold_collar', goldRimGeo, matGold));
    animGroup.add(goldRimMesh);

    const waterGeo = makeLatheProfile([
        [0, L.terraceTopY + 0.30 * S],
        [L.rWater, L.terraceTopY + 0.30 * S],
        [L.rWater, L.waterY],
        [L.rWater * 0.66, L.waterY + 0.014 * S],
        [L.rWater * 0.34, L.waterY + 0.008 * S],
        [0, L.waterY + 0.022 * S]
    ], latheSeg);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    // Front Basin Filigree Plaque (+Z)
    const frontPlaque = makeMesh('basin_front_plaque', makeRecessedPanel(0.62 * S, 0.44 * S, 0.14 * S, 0.05 * S, 0.05 * S, 0.015 * S), matTrim);
    frontPlaque.position.set(0, yBasin0 + 0.34 * S, L.rBasinOuter * 0.96);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('basin_front_crest', frontPlaque, filigreeDecalMat, [0.46 * S, 0.32 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 3. Central Lotus Pedestal, Water Spouts & Levitating Moon Crystal
    const yPed0 = L.terraceTopY + 0.22 * S;
    const yPedTop = L.waterY + 0.52 * S;
    const pedGeo = makeLatheProfile([
        [0, yPed0], [0.44 * S, yPed0], [0.38 * S, L.waterY + 0.08 * S],
        [0.24 * S, L.waterY + 0.28 * S], [0.34 * S, yPedTop - 0.06 * S],
        [0.28 * S, yPedTop], [0, yPedTop]
    ], 16);
    const pedMesh = markNamedPart(makeMesh('moonwell_lotus_pedestal', pedGeo, matMarble));
    animGroup.add(pedMesh);

    const petalPts = [[0, 0], [0.12 * S, 0.08 * S], [0.15 * S, 0.24 * S], [0.07 * S, 0.40 * S], [0, 0.46 * S], [-0.07 * S, 0.40 * S], [-0.15 * S, 0.24 * S], [-0.12 * S, 0.08 * S]];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.05 * S, 0.014 * S, { cornerRadius: 0.02 * S }));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const pMesh = makeMesh(`lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matGold : matMarble);
        pMesh.position.set(Math.sin(ang) * 0.26 * S, L.waterY + 0.14 * S, Math.cos(ang) * 0.26 * S);
        pMesh.rotation.set(0, ang, 0);
        pMesh.rotateX(0.54);
        animGroup.add(pMesh);
    }
    petalGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const sx = Math.sin(ang), sz = Math.cos(ang);
        const spoutPts = [
            [sx * 0.20 * S, yPedTop - 0.08 * S, sz * 0.20 * S],
            [sx * 0.48 * S, yPedTop + 0.02 * S, sz * 0.48 * S],
            [sx * 0.72 * S, L.waterY + 0.18 * S, sz * 0.72 * S],
            [sx * 0.84 * S, L.waterY - 0.02 * S, sz * 0.84 * S]
        ];
        const spoutMesh = makeMesh(`water_arc_spout_${i + 1}`, makeTaperedTube(spoutPts, [0.036 * S, 0.030 * S, 0.026 * S, 0.038 * S], 12, 8), matWater, false);
        animGroup.add(spoutMesh);
    }

    // Levitating Moon Crystal (beacon_core) & Gilded Crescent Cradle
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.34 * S], [0.19 * S, -0.04 * S], [0.16 * S, 0.12 * S], [0, 0.40 * S]
    ], 8)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', crystalGeo, matGlow, false));
    beaconCore.position.set(0, L.beaconY, 0);
    beaconCore.userData.allowFloat = true;
    animGroup.add(beaconCore);

    const crescentPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = -Math.PI * 0.78 + (i / 12) * Math.PI * 1.56;
        crescentPts.push([Math.sin(t) * 0.34 * S, -Math.cos(t) * 0.34 * S]);
    }
    for (let i = 12; i >= 0; i--) {
        const t = -Math.PI * 0.78 + (i / 12) * Math.PI * 1.56;
        crescentPts.push([Math.sin(t) * 0.25 * S, -Math.cos(t) * 0.24 * S + 0.07 * S]);
    }
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.06 * S, 0.014 * S, { cornerRadius: 0.012 * S }));
    const cradleMesh = markNamedPart(makeMesh('moon_crescent_cradle', cradleGeo, matGold));
    cradleMesh.position.set(0, L.beaconY - 0.04 * S, 0);
    cradleMesh.userData.allowFloat = true;
    animGroup.add(cradleMesh);

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 5, amp: 0.08, seed: seed + 11 })));
    for (const [mi, mx, my, mz] of [[1, 0.42 * S, L.beaconY + 0.16 * S, 0.12 * S], [2, -0.38 * S, L.beaconY - 0.12 * S, -0.18 * S]]) {
        const mote = makeMesh(`moon_orbit_mote_${mi}`, moteGeo, matGlow, false);
        mote.position.set(mx, my, mz);
        mote.userData.allowFloat = true;
        animGroup.add(mote);
    }
    moteGeo.dispose();

    // 4. Four Fluted Elven Arcade Pillars & Rear Sanctuary Screen Wall
    const pillarAnglesDeg = [52, -52, 132, -132];
    const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.28 * S, 0.52 * S, 0.04 * S, 2, 2.5, 0.90));
    const colShaftGeo = makeLatheProfile([
        [0, 0], [L.rColBase, 0], [L.rColBase * 0.92, 0.22 * S],
        [L.rColBase * 0.84, L.pillarH * 0.50], [L.rColTop, L.pillarH - 0.34 * S],
        [L.rColTop * 1.15, L.pillarH - 0.22 * S], [0, L.pillarH - 0.22 * S]
    ], 14);
    const colCollarGeo = makeLatheProfile([
        [0, 0], [L.rColTop * 1.38, 0], [L.rColTop * 1.44, 0.06 * S], [L.rColTop * 1.28, 0.12 * S], [0, 0.12 * S]
    ], 14);
    const colCapGeo = makeLatheProfile([
        [0, 0], [L.rColTop * 1.15, 0], [L.rColBase * 1.28, 0.20 * S],
        [L.rColBase * 1.38, 0.28 * S], [0, 0.28 * S]
    ], 14);

    const pillarTopPositions = [];
    for (let i = 0; i < pillarAnglesDeg.length; i++) {
        const rad = (pillarAnglesDeg[i] * Math.PI) / 180;
        const px = Math.sin(rad) * L.rPillarRing;
        const pz = Math.cos(rad) * L.rPillarRing;
        const pBase = makeMesh(`elven_pillar_base_${i + 1}`, colBaseGeo, matTrim);
        pBase.position.set(px, L.terraceTopY + 0.12 * S, pz);
        pBase.rotation.y = rad;
        const pShaft = markNamedPart(makeMesh(`elven_pillar_shaft_${i + 1}`, colShaftGeo, matMarble));
        pShaft.position.set(px, L.terraceTopY + 0.22 * S, pz);
        const pCollar = makeMesh(`elven_pillar_collar_${i + 1}`, colCollarGeo, matGold);
        pCollar.position.set(px, L.terraceTopY + L.pillarH - 0.28 * S, pz);
        const pCap = makeMesh(`elven_pillar_cap_${i + 1}`, colCapGeo, matMarble);
        pCap.position.set(px, L.terraceTopY + L.pillarH - 0.16 * S, pz);
        animGroup.add(pBase, pShaft, pCollar, pCap);
        pillarTopPositions.push([px, L.pillarTopY + 0.08 * S, pz]);
    }
    colBaseGeo.dispose();
    colShaftGeo.dispose();
    colCollarGeo.dispose();
    colCapGeo.dispose();

    // Rear Curved Sanctuary Screen Wall (-Z back-3/4 visual anchor between pillars 3 & 4)
    const screenPts = [];
    for (let k = 0; k <= 8; k++) {
        const aDeg = 132 + (k / 8) * 96;
        const aRad = (aDeg * Math.PI) / 180;
        screenPts.push([Math.sin(aRad) * L.rPillarRing, L.terraceTopY + 0.56 * S, Math.cos(aRad) * L.rPillarRing]);
    }
    const screenWall = markNamedPart(makeMesh('rear_sanctuary_screen', makeTaperedTube(screenPts, 0.24 * S, 16, 8, { profile: 'rect', aspect: 2.35, normalHint: [0, 1, 0] }), matMarble));
    animGroup.add(screenWall);

    const railPts = screenPts.map(([x, y, z]) => [x, y + 0.54 * S, z]);
    const screenRail = makeMesh('rear_screen_coping', makeTaperedTube(railPts, 0.12 * S, 16, 8, { profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0] }), matGold);
    animGroup.add(screenRail);

    const rearTablet = makeMesh('rear_sanctuary_tablet', makeRecessedPanel(0.84 * S, 0.68 * S, 0.22 * S, 0.07 * S, 0.06 * S, 0.018 * S), matTrim);
    rearTablet.position.set(0, L.terraceTopY + 0.66 * S, -L.rPillarRing - 0.12 * S);
    rearTablet.rotation.y = Math.PI;
    animGroup.add(rearTablet);
    mountSurfaceDecal('rear_tablet_motif', rearTablet, filigreeDecalMat, [0.64 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Conditional Hero Structure: Crossed Elven Moon Arch, Hanging Lantern, Sacred Tree & Banner
    if (hasMoonArchAndTree) {
        const apexPt = [0, L.archApexY, 0];
        const ribPairs = [[0, 3], [1, 2]];
        for (let r = 0; r < ribPairs.length; r++) {
            const pA = pillarTopPositions[ribPairs[r][0]];
            const pB = pillarTopPositions[ribPairs[r][1]];
            const midA = [pA[0] * 0.58, L.pillarTopY + 1.08 * S, pA[2] * 0.58];
            const midB = [pB[0] * 0.58, L.pillarTopY + 1.08 * S, pB[2] * 0.58];
            const ribGeo = makeTaperedTube([pA, midA, apexPt, midB, pB], [0.16 * S, 0.13 * S, 0.12 * S, 0.13 * S, 0.16 * S], 22, 10, {
                profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0]
            });
            const ribMesh = markNamedPart(makeMesh(`moon_arch_rib_${r + 1}`, ribGeo, matMarble));
            animGroup.add(ribMesh);
        }

        const keystoneGeo = makeLatheProfile([
            [0, L.archApexY - 0.24 * S], [0.22 * S, L.archApexY - 0.12 * S],
            [0.26 * S, L.archApexY + 0.04 * S], [0.16 * S, L.archApexY + 0.22 * S],
            [0, L.archApexY + 0.28 * S]
        ], 14);
        const keystone = markNamedPart(makeMesh('moon_arch_keystone', keystoneGeo, matGold));
        animGroup.add(keystone);

        // Crown Crescent Moon Finial
        const finialPts = [];
        for (let i = 0; i <= 12; i++) {
            const t = -Math.PI * 0.80 + (i / 12) * Math.PI * 1.60;
            finialPts.push([Math.sin(t) * 0.44 * S, -Math.cos(t) * 0.44 * S]);
        }
        for (let i = 12; i >= 0; i--) {
            const t = -Math.PI * 0.80 + (i / 12) * Math.PI * 1.60;
            finialPts.push([Math.sin(t) * 0.31 * S, -Math.cos(t) * 0.31 * S + 0.10 * S]);
        }
        const finialMesh = markNamedPart(makeMesh('moon_crown_finial', bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.09 * S, 0.018 * S, { cornerRadius: 0.014 * S })), matGold));
        finialMesh.position.set(0, L.archApexY + 0.56 * S, 0);
        animGroup.add(finialMesh);

        // Hanging Starlight Lantern suspended from apex clear of floating beaconCore
        const lanternTopY = L.archApexY - 0.68 * S;
        makeStrutBetween('arch_lantern_chain', [0, L.archApexY - 0.16 * S, 0], [0, lanternTopY + 0.08 * S, 0], 0.018 * S, matGold, { parent: animGroup, embed: 0.02 * S });
        const lanternCap = makeMesh('arch_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.08 * S, 0.12 * S], [0, 0.16 * S]], 10), matGold);
        lanternCap.position.set(0, lanternTopY, 0);
        const lanternCore = makeMesh('arch_lantern_core', makeLatheProfile([[0, 0], [0.10 * S, 0.04 * S], [0.11 * S, 0.16 * S], [0, 0.22 * S]], 10), matGlow, false);
        lanternCore.position.set(0, lanternTopY - 0.20 * S, 0);
        const lanternBase = makeMesh('arch_lantern_base', makeLatheProfile([[0, 0], [0.06 * S, 0.05 * S], [0.14 * S, 0.08 * S], [0, 0.08 * S]], 10), matGold);
        lanternBase.position.set(0, lanternTopY - 0.24 * S, 0);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        // Hero Asymmetry 1: Sacred Silver-Bark Elven Sapling on Left-Rear Terrace (+X, -Z)
        const treeAng = (100 * Math.PI) / 180;
        const rTree = L.rTerrace - 0.34 * S;
        const tx = Math.sin(treeAng) * rTree;
        const tz = Math.cos(treeAng) * rTree;
        const rootCurb = makeMesh('sacred_tree_planter', makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.42 * S, 0.16 * S], [0.34 * S, 0.18 * S], [0, 0.14 * S]
        ], 14), matTrim);
        rootCurb.position.set(tx, L.terraceTopY - 0.02 * S, tz);
        animGroup.add(rootCurb);

        const treeRes = makeBranchingTree('elven_sacred_tree', matBark, {
            trunkHeight: 2.30 * S, baseRadius: 0.21 * S, rootFlare: 1.65,
            branchCount: 5, subBranches: 2, lean: 0.14, seed: seed + 7
        });
        treeRes.group.position.set(tx, L.terraceTopY + 0.08 * S, tz);
        markNamedPart(treeRes.trunkMesh);
        animGroup.add(treeRes.group);

        const canopyOffsets = [
            [0, 2.38 * S, 0, 0.72 * S, 1.28, 0.78, 1.18],
            [0.44 * S, 2.06 * S, 0.26 * S, 0.56 * S, 1.22, 0.76, 1.15],
            [-0.42 * S, 2.12 * S, -0.22 * S, 0.54 * S, 1.18, 0.80, 1.12],
            [0.14 * S, 2.74 * S, -0.10 * S, 0.48 * S, 1.20, 0.74, 1.15]
        ];
        for (let ci = 0; ci < canopyOffsets.length; ci++) {
            const [ox, oy, oz, cr, sx, sy, sz] = canopyOffsets[ci];
            const puff = makeMesh(`sacred_canopy_puff_${ci + 1}`, makeSmoothBlob(cr, { wSeg: 12, hSeg: 10, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + 20 + ci }), matFoliage);
            puff.position.set(tx + ox, L.terraceTopY + oy, tz + oz);
            animGroup.add(puff);
        }

        // Hero Asymmetry 2: Hanging Elven Prayer Pennant on Right Front Pillar (-X, +Z)
        const pRight = pillarTopPositions[1];
        const bStart = [pRight[0], L.terraceTopY + 2.12 * S, pRight[2]];
        const bEnd = [pRight[0] - 0.56 * S, L.terraceTopY + 2.12 * S, pRight[2] + 0.12 * S];
        makeStrutBetween('banner_bracket_arm', bStart, bEnd, 0.028 * S, matGold, { parent: animGroup, embed: 0.04 * S });
        const bannerMidX = (bStart[0] + bEnd[0]) * 0.5 - 0.08 * S;
        const bannerMidZ = (bStart[2] + bEnd[2]) * 0.5 + 0.02 * S;
        const bannerMesh = markNamedPart(makeMesh('elven_prayer_banner', makeSubdividedSheet(0.38 * S, 0.94 * S, 0.028 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
        }), matCloth));
        bannerMesh.position.set(bannerMidX, L.terraceTopY + 2.02 * S, bannerMidZ);
        bannerMesh.rotation.y = -0.22;
        animGroup.add(bannerMesh);
        for (const dx of [-0.12 * S, 0.12 * S]) {
            makeStrutBetween(`banner_ring_${dx > 0 ? 'l' : 'r'}`, [bannerMidX + dx, L.terraceTopY + 2.12 * S, bannerMidZ], [bannerMidX + dx, L.terraceTopY + 2.00 * S, bannerMidZ], 0.012 * S, matGold, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // 6. Tertiary Grounded Moss Tufts & Chiseled Moon-Rocks (y >= 0, clamped inside plinth)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.1, seed: seed + 31 })));
    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.2, seed: seed + 41 });
    const scatterDegs = [28, -32, 82, -88, 158, -162];
    for (let si = 0; si < scatterDegs.length; si++) {
        const sRad = (scatterDegs[si] * Math.PI) / 180;
        const rScatter = L.rPlinth - 0.18 * S;
        const sx = Math.sin(sRad) * rScatter;
        const sz = Math.cos(sRad) * rScatter;
        const isRock = si % 2 === 0;
        const acc = makeMesh(`shrine_${isRock ? 'moonrock' : 'moss'}_${si + 1}`, isRock ? rockGeo : mossGeo, isRock ? matTrim : matFoliage);
        acc.position.set(sx, L.plinthH + (isRock ? 0.12 * S : 0.08 * S), sz);
        acc.rotation.set((rand() - 0.5) * 0.08, sRad + rand() * 0.6, (rand() - 0.5) * 0.08);
        animGroup.add(acc);
    }
    rockGeo.dispose();
    mossGeo.dispose();

    // Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, hasMoonArchAndTree ? L.archApexY + 1.02 * S : L.pillarTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('well_center', animGroup, [0, L.beaconY, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    // Analytical Physics Colliders (1-6 envelopes)
    addAutoCollider(plinthMesh, { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_shrine_basin', type: 'capsule', parentNode: animGroup,
        center: [0, L.terraceTopY + L.basinH * 0.5, 0], radius: L.rBasinOuter, height: L.basinH, axis: 'y', layer: 'architecture'
    });
    if (hasMoonArchAndTree) {
        addCollider({
            name: 'col_shrine_arch_canopy', type: 'box', parentNode: animGroup,
            center: [0, L.terraceTopY + (L.archApexY - L.terraceTopY) * 0.55, 0],
            halfExtents: [L.rPillarRing + 0.25 * S, (L.archApexY - L.terraceTopY) * 0.45, L.rPillarRing + 0.25 * S],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}