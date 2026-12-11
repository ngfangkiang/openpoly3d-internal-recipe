// Asset: potted_echeveria_succulent | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Diorama Echeveria Succulent in Glazed Terracotta Planter
// Static Diorama | Layered Lofted Rosette + Asymmetric Pup + Optional Arching Bloom Stalk

export const meta = {
    id: 'potted_echeveria_succulent',
    name: 'Potted Echeveria Succulent',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['diorama_flora', 'night_glow_blooms', 'tabletop_prop'],
    sceneTags: ['succulent', 'echeveria', 'plant', 'potted_plant', 'nature', 'flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_terracotta', options: ['jade_terracotta', 'blush_ceramic', 'obsidian_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        rosetteTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBloomStalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Terracotta', values: { colorway: 'jade_terracotta', accentColor: '', potWidth: 0.34, rosetteTiers: 3, hasBloomStalk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Desk Sprout', values: { colorway: 'jade_terracotta', accentColor: '', potWidth: 0.26, rosetteTiers: 2, hasBloomStalk: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Blush Bloom', values: { colorway: 'blush_ceramic', accentColor: '', potWidth: 0.42, rosetteTiers: 4, hasBloomStalk: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Glow Flora', values: { colorway: 'obsidian_moon', accentColor: '#00E5FF', potWidth: 0.34, rosetteTiers: 3, hasBloomStalk: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Crown Rosette', values: { colorway: 'blush_ceramic', accentColor: '#FF9E2C', potWidth: 0.38, rosetteTiers: 4, hasBloomStalk: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['desert_barrel_cactus', 'terracotta_herb_planter', 'bonsai_pine_diorama', 'mossy_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_terracotta', 'blush_ceramic', 'obsidian_moon'], 'jade_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potWidth = clamp(options.potWidth, 0.26, 0.42, 0.34);
    const rosetteTiers = clampInt(options.rosetteTiers, 2, 4, 3);
    const hasBloomStalk = options.hasBloomStalk !== undefined ? Boolean(options.hasBloomStalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, potWidth, rosetteTiers, hasBloomStalk, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jade_terracotta: {
            pot: '#C66B47', glaze: '#FFF4E2', soil: '#4E3A2C',
            leafOuter: '#4D9468', leafMid: '#68B37D', leafInner: '#8ED195',
            bloom: '#FF7E67', pebble: '#A79E92', brass: '#D4A24C', glow: '#FFBE42'
        },
        blush_ceramic: {
            pot: '#EFE5DA', glaze: '#E5989B', soil: '#524034',
            leafOuter: '#5E9B84', leafMid: '#86B89E', leafInner: '#D68FA0',
            bloom: '#FF9E80', pebble: '#C9BEB2', brass: '#D9AE62', glow: '#FF9E2C'
        },
        obsidian_moon: {
            pot: '#343A45', glaze: '#5D6B7E', soil: '#2F2C33',
            leafOuter: '#356D78', leafMid: '#4C929C', leafInner: '#7BC4C4',
            bloom: '#B388FF', pebble: '#6B7482', brass: '#C4CCD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPotRimVal = potWidth * 0.5 * S;
    const potHVal = potWidth * 0.68 * S;
    const saucerHVal = 0.036 * S;
    const potBaseYVal = saucerHVal * 0.42 - 0.006 * S;

    const L = strictLayout({
        S,
        potWidth: potWidth * S,
        rosetteTiers,
        hasBloomStalk,
        rSaucer: rPotRimVal * 0.94,
        saucerH: saucerHVal,
        potBaseY: potBaseYVal,
        potH: potHVal,
        rPotBase: rPotRimVal * 0.64,
        rPotBelly: rPotRimVal * 0.96,
        rPotNeck: rPotRimVal * 0.88,
        rPotRim: rPotRimVal,
        rPotInner: rPotRimVal * 0.82,
        soilBaseY: potBaseYVal + potHVal * 0.68,
        soilTopY: potBaseYVal + potHVal * 0.93,
        rosetteH: potWidth * 0.44 * S
    });

    const matPot = makeMat('mat_succulent_pot', 'stone_mineral', { color: pal.pot, roughness: 0.84, metalness: 0.02 });
    const matGlaze = makeMat('mat_succulent_glaze', 'secondary_trim', { color: pal.glaze, roughness: 0.22, metalness: 0.06 });
    const matSoil = makeMat('mat_succulent_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.0 });
    const matLeafOuter = makeMat('mat_leaf_outer', 'organic_skin', { color: pal.leafOuter, roughness: 0.46, metalness: 0.02, aoMode: 'warm' });
    const matLeafMid = makeMat('mat_leaf_mid', 'organic_skin', { color: pal.leafMid, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matLeafInner = makeMat('mat_leaf_inner', 'organic_skin', { color: pal.leafInner, roughness: 0.40, metalness: 0.03, aoMode: 'warm' });
    const matPebble = makeMat('mat_river_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.58, metalness: 0.04 });
    const matBrass = makeMat('mat_brass_stake', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86 });
    const matBloom = makeMat('mat_bloom_petal', 'cloth_accent', { color: pal.bloom, roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_bloom_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_succulent_pot) matByName.mat_succulent_pot.color.set(p.pot);
        if (matByName.mat_succulent_glaze) matByName.mat_succulent_glaze.color.set(p.glaze);
        if (matByName.mat_succulent_soil) matByName.mat_succulent_soil.color.set(p.soil);
        if (matByName.mat_leaf_outer) matByName.mat_leaf_outer.color.set(p.leafOuter);
        if (matByName.mat_leaf_mid) matByName.mat_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_leaf_inner) matByName.mat_leaf_inner.color.set(p.leafInner);
        if (matByName.mat_river_pebble) matByName.mat_river_pebble.color.set(p.pebble);
        if (matByName.mat_brass_stake) matByName.mat_brass_stake.color.set(p.brass);
        if (matByName.mat_bloom_petal) matByName.mat_bloom_petal.color.set(p.bloom);
        if (matByName.mat_bloom_core_glow) {
            matByName.mat_bloom_core_glow.color.set(g);
            setDayEmissive(matByName.mat_bloom_core_glow, g, 0.18);
            setNightEmissive(matByName.mat_bloom_core_glow, g, 1.45);
        }
    });

    // 1. Ceramic Saucer & Flared Terracotta Planter
    const saucerGeo = makeLatheProfile([
        [0, 0],
        [L.rSaucer * 0.84, 0],
        [L.rSaucer, L.saucerH * 0.68],
        [L.rSaucer * 0.98, L.saucerH],
        [L.rSaucer * 0.88, L.saucerH],
        [L.rSaucer * 0.80, L.saucerH * 0.42],
        [0, L.saucerH * 0.42]
    ], 24);
    const saucerMesh = markNamedPart(makeMesh('planter_saucer', saucerGeo, matGlaze));
    animGroup.add(saucerMesh);

    const potGeo = makeLatheProfile([
        [0, 0],
        [L.rPotBase, 0],
        [L.rPotBase * 1.04, L.potH * 0.14],
        [L.rPotBelly, L.potH * 0.54],
        [L.rPotNeck, L.potH * 0.80],
        [L.rPotRim, L.potH * 0.84],
        [L.rPotRim, L.potH * 0.97],
        [L.rPotRim * 0.95, L.potH],
        [L.rPotInner, L.potH],
        [L.rPotInner * 0.94, L.potH * 0.70],
        [0, L.potH * 0.70]
    ], 28);
    const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
    potMesh.position.y = L.potBaseY;
    animGroup.add(potMesh);

    const glazeBandGeo = makeLatheProfile([
        [0, 0],
        [L.rPotNeck + 0.008 * S, 0],
        [L.rPotRim + 0.009 * S, L.potH * 0.045],
        [L.rPotRim + 0.009 * S, L.potH * 0.135],
        [L.rPotRim + 0.002 * S, L.potH * 0.165],
        [0, L.potH * 0.165]
    ], 28);
    const glazeBand = markNamedPart(makeMesh('planter_glaze_collar', glazeBandGeo, matGlaze));
    glazeBand.position.y = L.potBaseY + L.potH * 0.82;
    animGroup.add(glazeBand);

    const emblemMat = makeCanvasDecal('mat_pot_botanical_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = pal.glaze;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.leafOuter;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(a);
            ctx2d.beginPath();
            ctx2d.ellipse(0, -rad * 0.38, rad * 0.14, rad * 0.30, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.14 });
    const emblemSize = L.potH * 0.34;
    mountSurfaceDecal('planter_front_emblem', potMesh, emblemMat, [emblemSize, emblemSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
        offsetUV: [0, -L.potH * 0.04], parent: animGroup
    });

    // 2. Potting Soil Mound & River Pebbles
    const soilMoundH = L.soilTopY - L.soilBaseY;
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPotInner + 0.006 * S, 0],
        [L.rPotInner + 0.004 * S, soilMoundH * 0.52],
        [L.rPotInner * 0.72, soilMoundH * 0.88],
        [L.rPotInner * 0.32, soilMoundH * 0.98],
        [0, soilMoundH]
    ], 22);
    const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
    soilMesh.position.y = L.soilBaseY;
    animGroup.add(soilMesh);

    const pebbleConfigs = [
        { ang: 0.45, dist: 0.74, r: 0.022 * S, sx: 1.25, sy: 0.62, sz: 0.95 },
        { ang: 2.15, dist: 0.76, r: 0.020 * S, sx: 1.10, sy: 0.58, sz: 1.22 },
        { ang: 3.85, dist: 0.72, r: 0.024 * S, sx: 1.30, sy: 0.66, sz: 0.92 },
        { ang: 5.30, dist: 0.75, r: 0.018 * S, sx: 1.18, sy: 0.60, sz: 1.05 }
    ];
    for (let i = 0; i < pebbleConfigs.length; i++) {
        const pc = pebbleConfigs[i];
        const pGeo = makeSmoothBlob(pc.r, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: pc.sx, scaleY: pc.sy, scaleZ: pc.sz, seed: 31 + i * 17 });
        const pMesh = makeMesh(`soil_pebble_${i + 1}`, pGeo, matPebble);
        const px = Math.cos(pc.ang) * L.rPotInner * pc.dist;
        const pz = Math.sin(pc.ang) * L.rPotInner * pc.dist;
        pMesh.position.set(px, L.soilTopY - soilMoundH * 0.16, pz);
        pMesh.rotation.y = pc.ang + 0.4;
        animGroup.add(pMesh);
    }

    // 3. Layered Sculpted Echeveria Rosette
    const rosetteGroup = makeGroup('succulent_rosette_group');
    rosetteGroup.position.set(0, L.soilTopY - 0.012 * S, 0);
    animGroup.add(rosetteGroup);

    const tierConfigsAll = [
        { count: 9, len: L.rPotRim * 0.92, width: L.rPotRim * 0.34, thick: 0.020 * S, elevDeg: 14, yOff: 0.002 * S, rRing: 0.014 * S, mat: matLeafOuter },
        { count: 7, len: L.rPotRim * 0.76, width: L.rPotRim * 0.30, thick: 0.019 * S, elevDeg: 32, yOff: 0.014 * S, rRing: 0.011 * S, mat: matLeafMid },
        { count: 6, len: L.rPotRim * 0.58, width: L.rPotRim * 0.25, thick: 0.017 * S, elevDeg: 52, yOff: 0.024 * S, rRing: 0.008 * S, mat: matLeafMid },
        { count: 5, len: L.rPotRim * 0.40, width: L.rPotRim * 0.20, thick: 0.014 * S, elevDeg: 70, yOff: 0.032 * S, rRing: 0.005 * S, mat: matLeafInner }
    ];
    const activeTiers = rosetteTiers === 2
        ? [tierConfigsAll[0], tierConfigsAll[2]]
        : rosetteTiers === 3
            ? [tierConfigsAll[0], tierConfigsAll[1], tierConfigsAll[3]]
            : tierConfigsAll;

    for (let t = 0; t < activeTiers.length; t++) {
        const tc = activeTiers[t];
        const leafPath = [
            [0, 0, -0.012 * S],
            [0, tc.len * 0.05, tc.len * 0.34],
            [0, tc.len * 0.17, tc.len * 0.70],
            [0, tc.len * 0.30, tc.len]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeLoftSurface(leafPath, [
            { t: 0.0, profile: 'circle', scaleX: tc.thick * 0.72, scaleY: tc.width * 0.50 },
            { t: 0.34, profile: 'circle', scaleX: tc.thick * 1.0, scaleY: tc.width * 0.90 },
            { t: 0.68, profile: 'circle', scaleX: tc.thick * 0.86, scaleY: tc.width * 1.0 },
            { t: 0.90, profile: 'circle', scaleX: tc.thick * 0.38, scaleY: tc.width * 0.44 },
            { t: 1.0, profile: 'circle', scaleX: 0.003 * S, scaleY: 0.003 * S }
        ], { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }), 0.10, 0.35);

        const phase = t * 0.56 + 0.18;
        for (let i = 0; i < tc.count; i++) {
            const ang = phase + (i / tc.count) * Math.PI * 2;
            const leaf = makeMesh(`rosette_t${t + 1}_leaf_${i + 1}`, leafGeo, tc.mat);
            leaf.position.set(Math.sin(ang) * tc.rRing, tc.yOff, Math.cos(ang) * tc.rRing);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.y = ang;
            leaf.rotation.x = -(tc.elevDeg * Math.PI) / 180 + (rand() - 0.5) * 0.06;
            leaf.rotation.z = (rand() - 0.5) * 0.05;
            rosetteGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    const coreBudGeo = makeSmoothBlob(L.rPotRim * 0.14, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.95, seed: 7 });
    const coreBud = markNamedPart(makeMesh('rosette_heart_bud', coreBudGeo, matLeafInner));
    coreBud.position.set(0, 0.036 * S, 0);
    rosetteGroup.add(coreBud);

    // 4. Asymmetric Baby Succulent Pup (Front-Right Soil Pocket)
    const pupGroup = makeGroup('succulent_baby_pup');
    pupGroup.position.set(L.rPotInner * 0.56, L.soilTopY - 0.016 * S, L.rPotInner * 0.44);
    pupGroup.rotation.set(0.22, 0.45, -0.24);
    animGroup.add(pupGroup);

    const pupLen = L.rPotRim * 0.36;
    const pupW = L.rPotRim * 0.16;
    const pupThick = 0.011 * S;
    const pupLeafGeo = makeLoftSurface([
        [0, 0, -0.008 * S],
        [0, pupLen * 0.06, pupLen * 0.36],
        [0, pupLen * 0.22, pupLen * 0.74],
        [0, pupLen * 0.34, pupLen]
    ], [
        { t: 0.0, profile: 'circle', scaleX: pupThick * 0.70, scaleY: pupW * 0.52 },
        { t: 0.42, profile: 'circle', scaleX: pupThick, scaleY: pupW },
        { t: 0.85, profile: 'circle', scaleX: pupThick * 0.45, scaleY: pupW * 0.48 },
        { t: 1.0, profile: 'circle', scaleX: 0.0025 * S, scaleY: 0.0025 * S }
    ], { tubularSeg: 8, radialSeg: 7, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });

    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.2;
        const pLeaf = makeMesh(`pup_leaf_${i + 1}`, pupLeafGeo, matLeafInner);
        pLeaf.rotation.order = 'YXZ';
        pLeaf.rotation.y = a;
        pLeaf.rotation.x = -0.52;
        pupGroup.add(pLeaf);
    }
    pupLeafGeo.dispose();

    const pupCore = makeMesh('pup_center_bud', makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.25, seed: 19 }), matLeafMid);
    pupCore.position.y = 0.012 * S;
    pupGroup.add(pupCore);

    // 5. Optional Arching Bloom Stalk, Glowing Blossoms & Brass Botanical Stake
    if (hasBloomStalk) {
        const stalkPts = [
            [-L.rPotInner * 0.34, L.soilTopY - 0.020 * S, -L.rPotInner * 0.26],
            [-L.rPotInner * 0.52, L.soilTopY + 0.11 * S, -L.rPotInner * 0.32],
            [-L.rPotInner * 0.78, L.soilTopY + 0.21 * S, -L.rPotInner * 0.16],
            [-L.rPotInner * 1.06, L.soilTopY + 0.23 * S, 0.04 * S],
            [-L.rPotInner * 1.24, L.soilTopY + 0.18 * S, 0.15 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [0.010 * S, 0.0085 * S, 0.007 * S, 0.0055 * S, 0.004 * S], 18, 8);
        const stalkMesh = markNamedPart(makeMesh('succulent_bloom_stalk', stalkGeo, matLeafOuter));
        animGroup.add(stalkMesh);

        const rBell = 0.024 * S;
        const bellH = 0.040 * S;
        const bellGeo = makeLatheProfile([
            [0, bellH],
            [rBell * 0.42, bellH * 0.88],
            [rBell * 0.82, bellH * 0.46],
            [rBell, bellH * 0.06],
            [rBell * 0.82, 0],
            [rBell * 0.55, bellH * 0.26],
            [0, bellH * 0.34]
        ], 12);
        const stamenGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.15, seed: 53 });

        const bloomSpots = [
            { pos: [-L.rPotInner * 0.86, L.soilTopY + 0.205 * S, -L.rPotInner * 0.10], rx: 0.35, rz: 0.42 },
            { pos: [-L.rPotInner * 1.08, L.soilTopY + 0.222 * S, 0.045 * S], rx: 0.45, rz: 0.55 },
            { pos: [-L.rPotInner * 1.24, L.soilTopY + 0.178 * S, 0.15 * S], rx: 0.55, rz: 0.65 }
        ];
        for (let b = 0; b < bloomSpots.length; b++) {
            const bs = bloomSpots[b];
            const bGrp = makeGroup(`bloom_bell_${b + 1}`);
            bGrp.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
            bGrp.rotation.set(bs.rx, b * 0.5, bs.rz);
            const bell = makeMesh(`bloom_corolla_${b + 1}`, bellGeo, matBloom);
            bell.position.y = -bellH * 0.88;
            const stamen = makeMesh(`bloom_stamen_${b + 1}`, stamenGeo, matGlow, false);
            stamen.position.y = -bellH * 0.72;
            bGrp.add(bell, stamen);
            animGroup.add(bGrp);
        }
        bellGeo.dispose();
        stamenGeo.dispose();

        const stakeBase = [L.rPotInner * 0.54, L.soilTopY - 0.022 * S, -L.rPotInner * 0.34];
        const stakeTop = [L.rPotInner * 0.62, L.soilTopY + 0.115 * S, -L.rPotInner * 0.38];
        makeStrutBetween('botanical_stake_pin', stakeBase, stakeTop, 0.0055 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

        const plaqueMesh = markNamedPart(makeMesh('botanical_label_plaque', makeRoundedBox(0.088 * S, 0.044 * S, 0.010 * S, 0.004 * S, 2, 2.4), matBrass));
        plaqueMesh.position.set(stakeTop[0], stakeTop[1] + 0.016 * S, stakeTop[2]);
        plaqueMesh.rotation.set(-0.22, -0.45, 0);
        animGroup.add(plaqueMesh);

        const labelMat = makeCanvasDecal('mat_botanical_label', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF7EA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.pot;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#3B3028';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ECHEVERIA', w * 0.5, h * 0.52, w * 0.82);
        }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.04 });
        mountSurfaceDecal('botanical_label_text', plaqueMesh, labelMat, [0.076 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.003 * S, parent: plaqueMesh
        });
    }

    // 6. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rSaucer + 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.soilTopY + L.rosetteH * 0.72, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider([saucerMesh, potMesh], { name: 'col_succulent_pot', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rosetteGroup, { name: 'col_succulent_rosette', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}