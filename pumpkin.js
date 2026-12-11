// Asset: pumpkin | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi harvest pumpkin with sculpted ribbed lobes, gnarled vine, leaves, mini-gourd & cozy night lantern.

export const meta = {
    id: 'pumpkin',
    name: 'Harvest Pumpkin',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'harvest_crop', 'night_glow'],
    sceneTags: ['pumpkin', 'gourd', 'harvest', 'autumn', 'nature', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_orange', options: ['autumn_orange', 'heirloom_sage', 'frost_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribCount: { type: 'number', group: 'proportion', default: 10, min: 8, max: 12, step: 2 },
        squatRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        hasVineAndMiniGourd: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Harvest', values: { colorway: 'autumn_orange', accentColor: '', ribCount: 10, squatRatio: 0.78, hasVineAndMiniGourd: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sage Heirloom', values: { colorway: 'heirloom_sage', accentColor: '', ribCount: 8, squatRatio: 0.68, hasVineAndMiniGourd: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Prize Giant', values: { colorway: 'autumn_orange', accentColor: '', ribCount: 12, squatRatio: 0.90, hasVineAndMiniGourd: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Firefly Lantern', values: { colorway: 'autumn_orange', accentColor: '#FF9E2C', ribCount: 10, squatRatio: 0.84, hasVineAndMiniGourd: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Frost Flat Gourd', values: { colorway: 'frost_white', accentColor: '#FFB74D', ribCount: 12, squatRatio: 0.62, hasVineAndMiniGourd: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['autumn_scarecrow', 'wooden_harvest_crate', 'hay_bale_stack', 'farm_wheelbarrow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeRoundedBox, makeSmoothBlob, makeStrutBetween, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_orange', 'heirloom_sage', 'frost_white'], 'autumn_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawRibs = clampInt(options.ribCount, 8, 12, 10);
    const ribCount = rawRibs % 2 === 0 ? rawRibs : rawRibs + 1;
    const squatRatio = clamp(options.squatRatio, 0.62, 0.96, 0.78);
    const hasVineAndMiniGourd = options.hasVineAndMiniGourd !== undefined ? Boolean(options.hasVineAndMiniGourd) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, ribCount, squatRatio, hasVineAndMiniGourd, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_orange: { rind: '#E66C24', rindWarm: '#D4571A', mini: '#F2C96B', leaf: '#4D8E3E', stem: '#5C462A', glow: '#FF9E2C' },
        heirloom_sage: { rind: '#6E9A7A', rindWarm: '#5B8466', mini: '#E69A42', leaf: '#3F7D45', stem: '#5A4832', glow: '#FFBE42' },
        frost_white: { rind: '#F0ECE1', rindWarm: '#DED6C6', mini: '#D97B38', leaf: '#538956', stem: '#66543E', glow: '#FFB74D' }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBody = 0.34 * S;
    const bodyH = 2.0 * rBody * squatRatio;
    const hSoil = 0.055 * S;
    const rSoil = (hasVineAndMiniGourd ? 0.56 : 0.46) * S;
    const bodyBaseY = hSoil - 0.018 * S;
    const bodyTopY = bodyBaseY + bodyH;

    const L = strictLayout({
        S, ribCount, squatRatio, hasVineAndMiniGourd,
        rBody, bodyH, hSoil, rSoil, bodyBaseY, bodyTopY,
        rCore: rBody * 0.82,
        lobeOrbit: rBody * 0.44,
        rLobeRad: rBody * 0.57,
        rStemBase: 0.062 * S,
        rStemTip: 0.026 * S,
        rMini: 0.112 * S,
        miniH: 0.155 * S,
        rLantern: 0.068 * S,
        lanternH: 0.175 * S
    });

    const matRind = makeMat('mat_pumpkin_rind', 'primary_surface', {
        color: pal.rind, roughness: 0.42, metalness: 0.04,
        clearcoat: 0.18, clearcoatRoughness: 0.44,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matRindShade = makeMat('mat_pumpkin_rind_shade', 'secondary_trim', {
        color: pal.rindWarm, roughness: 0.46, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.02
    });
    const matMini = makeMat('mat_mini_gourd', 'primary_surface', {
        color: pal.mini, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.04
    });
    const matStem = makeMat('mat_pumpkin_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.84, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matPith = makeMat('mat_stem_pith', 'wood_natural', {
        color: '#DFC89B', roughness: 0.86, metalness: 0.02
    });
    const matLeaf = makeMat('mat_pumpkin_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.58, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
    });
    const matSoil = makeMat('mat_soil_mound', 'stone_mineral', {
        color: '#6B4E37', roughness: 0.91, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0
    });
    const matPebble = makeMat('mat_field_pebble', 'stone_mineral', {
        color: '#888E96', roughness: 0.86, metalness: 0.02
    });
    const matWood = makeMat('mat_harvest_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F4FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matDew = makeMat('mat_morning_dew', 'glass_clear', {
        color: '#DFF6FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_harvest_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 128, baseColor: '#3E7A34', tipColor: '#78BA4E' });
    const matGrassCard = makeMat('mat_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.84, metalness: 0.01, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pumpkin_rind) matByName.mat_pumpkin_rind.color.set(p.rind);
        if (matByName.mat_pumpkin_rind_shade) matByName.mat_pumpkin_rind_shade.color.set(p.rindWarm);
        if (matByName.mat_mini_gourd) matByName.mat_mini_gourd.color.set(p.mini);
        if (matByName.mat_pumpkin_leaf) matByName.mat_pumpkin_leaf.color.set(p.leaf);
        if (matByName.mat_pumpkin_stem) matByName.mat_pumpkin_stem.color.set(p.stem);
        if (matByName.mat_harvest_glow) {
            matByName.mat_harvest_glow.color.set(g);
            setDayEmissive(matByName.mat_harvest_glow, g, 0.18);
            setNightEmissive(matByName.mat_harvest_glow, g, 1.65);
        }
    });

    // 1. Grounded miniature soil mound plinth & scatter
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rSoil * 0.95, 0],
        [L.rSoil, L.hSoil * 0.44],
        [L.rSoil * 0.88, L.hSoil * 0.94],
        [L.rSoil * 0.45, L.hSoil * 1.05],
        [0, L.hSoil * 1.06]
    ], 24);
    const soilMound = markNamedPart(makeMesh('soil_mound', soilGeo, matSoil));
    animGroup.add(soilMound);

    const pebbleCoords = [
        [0.36 * S, -0.18 * S, 0.036 * S, 0.4],
        [-0.34 * S, -0.22 * S, 0.042 * S, 1.2],
        [-0.08 * S, -0.37 * S, 0.034 * S, 2.3],
        [0.24 * S, 0.34 * S, 0.030 * S, 0.9]
    ];
    for (const [idx, [px, pz, rPeb, ry]] of pebbleCoords.entries()) {
        const clampedDist = Math.hypot(px, pz);
        const maxDist = L.rSoil * 0.80;
        const k = clampedDist > maxDist ? maxDist / clampedDist : 1;
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.28, scaleY: 0.68, scaleZ: 1.05, seed: 11 + idx * 7 });
        const peb = makeMesh(`field_pebble_${idx + 1}`, pebGeo, matPebble);
        peb.position.set(px * k, L.hSoil * 0.82, pz * k);
        peb.rotation.y = ry;
        animGroup.add(peb);
    }

    for (const [gi, gx, gz, gyRot] of [
        [1, -L.rSoil * 0.62, -L.rSoil * 0.42, 0.5],
        [2, L.rSoil * 0.60, -L.rSoil * 0.46, 2.1]
    ]) {
        const clump = makeGroundFoliageClump(`grass_clump_${gi}`, matGrassCard, {
            blades: 5, width: 0.14 * S, height: 0.12 * S, tiltDeg: 24, shadow: false
        });
        clump.position.set(gx, L.hSoil * 0.72, gz);
        clump.rotation.y = gyRot;
        animGroup.add(clump);
    }

    // 2. Hero sculpted ribbed pumpkin body (watertight core + overlapping radial lobes)
    const coreGeo = makeLatheProfile([
        [0, 0.02 * L.bodyH],
        [L.rCore * 0.56, 0.01 * L.bodyH],
        [L.rCore * 0.96, 0.24 * L.bodyH],
        [L.rCore, 0.50 * L.bodyH],
        [L.rCore * 0.90, 0.78 * L.bodyH],
        [L.rCore * 0.52, 0.96 * L.bodyH],
        [0, 0.91 * L.bodyH]
    ], 18);
    const coreMesh = markNamedPart(makeMesh('pumpkin_core', coreGeo, matRindShade));
    coreMesh.position.set(0, L.bodyBaseY, 0);
    animGroup.add(coreMesh);

    const arcHalfW = ((Math.PI * L.rBody) / L.ribCount) * 1.24;
    const lobeScaleX = arcHalfW / L.rLobeRad;
    const lobeProfile = [
        [0, 0.03 * L.bodyH],
        [L.rLobeRad * 0.46, 0.0],
        [L.rLobeRad * 0.84, 0.12 * L.bodyH],
        [L.rLobeRad * 1.00, 0.34 * L.bodyH],
        [L.rLobeRad * 1.02, 0.54 * L.bodyH],
        [L.rLobeRad * 0.92, 0.76 * L.bodyH],
        [L.rLobeRad * 0.68, 0.93 * L.bodyH],
        [L.rLobeRad * 0.34, 1.00 * L.bodyH],
        [0, 0.92 * L.bodyH]
    ];
    const sharedLobeGeo = makeLatheProfile(lobeProfile, 14, [lobeScaleX, 1.0, 1.0]);
    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2;
        const jScale = 0.97 + rand() * 0.06;
        const hScale = 0.98 + rand() * 0.04;
        const matUse = i % 2 === 0 ? matRind : matRindShade;
        const lobe = makeMesh(`pumpkin_lobe_${i + 1}`, sharedLobeGeo, matUse);
        lobe.position.set(Math.sin(ang) * L.lobeOrbit, L.bodyBaseY, Math.cos(ang) * L.lobeOrbit);
        lobe.rotation.set((rand() - 0.5) * 0.035, ang, (rand() - 0.5) * 0.035);
        lobe.scale.set(jScale, hScale, jScale);
        if (i === 0) markNamedPart(lobe);
        animGroup.add(lobe);
    }
    sharedLobeGeo.dispose();

    // 3. Top calyx star collar, gnarled woody stem & pith cut cap
    const calyxPts = [];
    const calyxSpokes = 5;
    for (let k = 0; k < calyxSpokes * 2; k++) {
        const a = (k / (calyxSpokes * 2)) * Math.PI * 2;
        const r = k % 2 === 0 ? 0.105 * S : 0.056 * S;
        calyxPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const calyxGeo = makeBeveledExtrude(calyxPts, 0.028 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const calyxCollar = markNamedPart(makeMesh('pumpkin_calyx_collar', calyxGeo, matStem));
    calyxCollar.position.set(0, L.bodyTopY - 0.032 * S, 0);
    animGroup.add(calyxCollar);

    const stemPts = [
        [0, L.bodyTopY - 0.048 * S, 0],
        [0.008 * S, L.bodyTopY + 0.015 * S, -0.006 * S],
        [0.026 * S, L.bodyTopY + 0.072 * S, -0.020 * S],
        [0.052 * S, L.bodyTopY + 0.118 * S, -0.036 * S],
        [0.078 * S, L.bodyTopY + 0.146 * S, -0.052 * S]
    ];
    const stemGeo = makeTaperedTube(
        stemPts,
        [L.rStemBase, L.rStemBase * 0.72, L.rStemBase * 0.56, L.rStemTip * 1.15, L.rStemTip],
        14, 7, { capEnds: true }
    );
    const stemMesh = markNamedPart(makeMesh('pumpkin_stem', stemGeo, matStem));
    animGroup.add(stemMesh);

    const pithGeo = makeLatheProfile([
        [0, 0],
        [L.rStemTip * 0.86, 0],
        [L.rStemTip * 0.80, 0.008 * S],
        [0, 0.010 * S]
    ], 10);
    const pithCap = makeMesh('pumpkin_stem_cut', pithGeo, matPith);
    pithCap.position.set(0.078 * S, L.bodyTopY + 0.146 * S, -0.052 * S);
    pithCap.rotation.set(-0.46, 0.25, -0.62);
    animGroup.add(pithCap);

    for (let f = 0; f < 3; f++) {
        const fa = (f / 3) * Math.PI * 2 + 0.35;
        const fluteGeo = makeTaperedTube([
            [Math.cos(fa) * 0.036 * S, L.bodyTopY + 0.028 * S, Math.sin(fa) * 0.036 * S],
            [Math.cos(fa) * 0.068 * S, L.bodyTopY - 0.006 * S, Math.sin(fa) * 0.068 * S],
            [Math.cos(fa) * 0.098 * S, L.bodyTopY - 0.026 * S, Math.sin(fa) * 0.098 * S]
        ], [0.016 * S, 0.014 * S, 0.007 * S], 6, 6, { capEnds: true });
        animGroup.add(makeMesh(`stem_flute_${f + 1}`, fluteGeo, matStem));
    }

    // Glossy morning dewdrop accents on upper pumpkin lobes (ensures strong PBR roughness spread in all presets)
    const dewGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    for (const [di, dx, dy, dz] of [
        [1, 0.15 * S, L.bodyBaseY + L.bodyH * 0.86, 0.21 * S],
        [2, -0.19 * S, L.bodyBaseY + L.bodyH * 0.80, 0.17 * S]
    ]) {
        const dew = makeMesh(`morning_dew_${di}`, dewGeo, matDew, false);
        dew.position.set(dx, dy, dz);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    // 4. Wooden farm harvest tag stake + 256px circular emblem decal (always active)
    const tagX = hasVineAndMiniGourd ? 0.10 * S : -0.14 * S;
    const tagZ = hasVineAndMiniGourd ? 0.38 * S : 0.33 * S;
    const tagStake = markNamedPart(makeMesh('harvest_tag_stake', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.18 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matWood));
    tagStake.position.set(tagX, L.hSoil + 0.072 * S, tagZ);
    tagStake.rotation.set(-0.14, hasVineAndMiniGourd ? 0.22 : -0.26, 0);
    animGroup.add(tagStake);

    const tagPlate = markNamedPart(makeMesh('harvest_tag_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.022 * S, 0.014 * S, 2, 2.4)), matWood));
    tagPlate.position.set(tagX, L.hSoil + 0.155 * S, tagZ - 0.008 * S);
    tagPlate.rotation.set(-0.14, hasVineAndMiniGourd ? 0.22 : -0.26, 0);
    animGroup.add(tagPlate);

    const tagRivet = makeMesh('harvest_tag_rivet', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.010 * S], [0, 0.012 * S]], 8), matBrass);
    tagRivet.position.set(tagX, L.hSoil + 0.198 * S, tagZ + 0.006 * S);
    tagRivet.rotation.x = Math.PI * 0.5 - 0.14;
    animGroup.add(tagRivet);

    const harvestStampMat = makeCanvasDecal('mat_harvest_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF3DC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#C95A1E';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#4D8E3E';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.36, w * 0.14, h * 0.10, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#6E4726';
        ctx2d.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARVEST', w * 0.5, h * 0.64, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.04 });
    mountSurfaceDecal('harvest_tag_emblem', tagPlate, harvestStampMat, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Hero asymmetric vine, coiled tendrils, sculpted leaves, companion mini-gourd & brass firefly lantern
    if (hasVineAndMiniGourd) {
        const vinePts = [
            [-0.02 * S, L.bodyTopY - 0.015 * S, -0.02 * S],
            [-0.14 * S, L.bodyTopY + 0.015 * S, -0.14 * S],
            [-0.28 * S, L.bodyBaseY + L.bodyH * 0.72, -0.24 * S],
            [-0.36 * S, L.bodyBaseY + L.bodyH * 0.34, -0.16 * S],
            [-0.34 * S, L.hSoil + 0.022 * S, 0.04 * S],
            [-0.24 * S, L.hSoil + 0.018 * S, 0.18 * S]
        ];
        const mainVine = markNamedPart(makeMesh('pumpkin_vine_main', makeTaperedTube(
            vinePts, [0.020 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.010 * S], 18, 7, { capEnds: true }
        ), matLeaf));
        animGroup.add(mainVine);

        // Twin corkscrew tendrils
        for (const [ti, ox, oy, oz, dirX, dirZ] of [
            [1, 0.04 * S, L.bodyTopY + 0.04 * S, 0.02 * S, 1.0, 0.55],
            [2, -0.24 * S, L.bodyBaseY + L.bodyH * 0.76, -0.22 * S, -0.85, -0.65]
        ]) {
            const tPts = [];
            for (let k = 0; k <= 14; k++) {
                const u = k / 14;
                const theta = u * Math.PI * 4.2;
                const rSpiral = (0.018 + 0.010 * Math.sin(u * Math.PI)) * S;
                tPts.push([
                    ox + dirX * u * 0.11 * S + Math.cos(theta) * rSpiral,
                    oy + u * 0.05 * S + Math.sin(theta) * rSpiral * 0.7,
                    oz + dirZ * u * 0.11 * S + Math.sin(theta) * rSpiral
                ]);
            }
            animGroup.add(makeMesh(`vine_tendril_${ti}`, makeTaperedTube(tPts, [0.008 * S, 0.006 * S, 0.004 * S], 20, 5, { capEnds: true }), matLeaf));
        }

        // Broad sculpted 5-lobe pumpkin leaves
        const leafPts = [
            [0, -0.075 * S],
            [0.058 * S, -0.055 * S],
            [0.092 * S, -0.005 * S],
            [0.068 * S, 0.052 * S],
            [0.026 * S, 0.064 * S],
            [0, 0.105 * S],
            [-0.026 * S, 0.064 * S],
            [-0.068 * S, 0.052 * S],
            [-0.092 * S, -0.005 * S],
            [-0.058 * S, -0.055 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.016 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
        const leafConfigs = [
            { name: 'pumpkin_leaf_top', pos: [-0.15 * S, L.bodyTopY + 0.008 * S, -0.12 * S], rot: [0.32, 0.75, 0.28], sc: 1.05, stalkA: [-0.04 * S, L.bodyTopY - 0.012 * S, -0.04 * S] },
            { name: 'pumpkin_leaf_side', pos: [-0.34 * S, L.hSoil + 0.048 * S, -0.06 * S], rot: [0.22, -1.25, -0.18], sc: 0.92, stalkA: [-0.34 * S, L.hSoil + 0.022 * S, 0.02 * S] },
            { name: 'pumpkin_leaf_back', pos: [0.16 * S, L.bodyTopY - 0.010 * S, -0.16 * S], rot: [-0.36, -0.65, -0.24], sc: 0.85, stalkA: [0.04 * S, L.bodyTopY - 0.020 * S, -0.05 * S] }
        ];
        for (const [li, lc] of leafConfigs.entries()) {
            const lf = makeMesh(lc.name, leafGeo, matLeaf);
            lf.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
            lf.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
            lf.scale.setScalar(lc.sc);
            if (li === 0) markNamedPart(lf);
            animGroup.add(lf);
            makeStrutBetween(`leaf_petiole_${li + 1}`, lc.stalkA, lc.pos, [0.010 * S, 0.008 * S], matLeaf, { parent: animGroup, embed: 0.014 * S });
        }
        leafGeo.dispose();

        // Companion baby mini-gourd (front-right asymmetric focal accent, clamped inside rSoil)
        const mx = -0.30 * S;
        const mz = 0.23 * S;
        const mBaseY = L.hSoil - 0.012 * S;
        const miniCoreGeo = makeLatheProfile([
            [0, 0.01 * L.miniH],
            [L.rMini * 0.62, 0],
            [L.rMini * 0.96, 0.38 * L.miniH],
            [L.rMini * 0.90, 0.72 * L.miniH],
            [L.rMini * 0.44, 0.98 * L.miniH],
            [0, 0.92 * L.miniH]
        ], 14);
        const miniCore = markNamedPart(makeMesh('mini_gourd_body', miniCoreGeo, matMini));
        miniCore.position.set(mx, mBaseY, mz);
        animGroup.add(miniCore);

        const miniLobeGeo = makeLatheProfile([
            [0, 0.01 * L.miniH],
            [L.rMini * 0.56, 0],
            [L.rMini * 0.68, 0.48 * L.miniH],
            [L.rMini * 0.46, 0.95 * L.miniH],
            [0, 0.90 * L.miniH]
        ], 10, [0.88, 1.0, 1.0]);
        for (let ml = 0; ml < 6; ml++) {
            const ma = (ml / 6) * Math.PI * 2;
            const lobeM = makeMesh(`mini_gourd_lobe_${ml + 1}`, miniLobeGeo, matMini);
            lobeM.position.set(mx + Math.sin(ma) * L.rMini * 0.40, mBaseY, mz + Math.cos(ma) * L.rMini * 0.40);
            lobeM.rotation.y = ma;
            animGroup.add(lobeM);
        }
        miniLobeGeo.dispose();

        const miniStemGeo = makeTaperedTube([
            [mx, mBaseY + L.miniH * 0.88, mz],
            [mx - 0.010 * S, mBaseY + L.miniH + 0.028 * S, mz + 0.008 * S],
            [mx - 0.024 * S, mBaseY + L.miniH + 0.048 * S, mz + 0.016 * S]
        ], [0.020 * S, 0.014 * S, 0.009 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh('mini_gourd_stem', miniStemGeo, matStem));

        // Miniature brass harvest lantern (front-left, localized <= 10% warm night glow)
        const lx = 0.33 * S;
        const lz = 0.24 * S;
        const lBaseY = L.hSoil - 0.010 * S;
        const lanternBase = markNamedPart(makeMesh('harvest_lantern_base', makeLatheProfile([
            [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.95, 0.024 * S], [L.rLantern * 0.78, 0.032 * S], [0, 0.032 * S]
        ], 12), matBrass));
        lanternBase.position.set(lx, lBaseY, lz);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh('harvest_lantern_glass', makeLatheProfile([
            [0, 0.026 * S], [L.rLantern * 0.72, 0.026 * S], [L.rLantern * 0.82, L.lanternH * 0.54],
            [L.rLantern * 0.68, L.lanternH * 0.82], [0, L.lanternH * 0.82]
        ], 12), matGlass, false);
        lanternGlass.position.set(lx, lBaseY, lz);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('harvest_lantern_core', makeSmoothBlob(L.rLantern * 0.36, {
            wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9
        }), matGlow, false));
        lanternCore.position.set(lx, lBaseY + L.lanternH * 0.44, lz);
        animGroup.add(lanternCore);

        const lanternCap = makeMesh('harvest_lantern_cap', makeLatheProfile([
            [0, L.lanternH * 0.78], [L.rLantern * 1.04, L.lanternH * 0.78],
            [L.rLantern * 0.86, L.lanternH * 0.92], [L.rLantern * 0.34, L.lanternH * 1.06], [0, L.lanternH * 1.08]
        ], 12), matBrass);
        lanternCap.position.set(lx, lBaseY, lz);
        animGroup.add(lanternCap);

        for (let st = 0; st < 3; st++) {
            const sa = (st / 3) * Math.PI * 2 + 0.4;
            const sx = lx + Math.cos(sa) * L.rLantern * 0.82;
            const sz = lz + Math.sin(sa) * L.rLantern * 0.82;
            makeStrutBetween(`lantern_cage_bar_${st + 1}`, [sx, lBaseY + 0.024 * S, sz], [sx, lBaseY + L.lanternH * 0.82, sz], 0.005 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        }

        const handlePts = [
            [lx - L.rLantern * 0.42, lBaseY + L.lanternH * 0.96, lz],
            [lx - L.rLantern * 0.28, lBaseY + L.lanternH * 1.24, lz],
            [lx, lBaseY + L.lanternH * 1.30, lz],
            [lx + L.rLantern * 0.28, lBaseY + L.lanternH * 1.24, lz],
            [lx + L.rLantern * 0.42, lBaseY + L.lanternH * 0.96, lz]
        ];
        animGroup.add(makeMesh('lantern_handle_bail', makeTaperedTube(handlePts, 0.0055 * S, 10, 6, { capEnds: true }), matBrass));
    }

    // 6. Standard sockets & analytical collider
    addSocket('tile_center', animGroup, [0, L.bodyTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.hSoil, L.rSoil + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_pumpkin_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}