// Asset: stone_fish_fountain | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi granite koi courtyard fountain with tiered octagonal basin,
// arching carved stone carp, bronze mouth spout, dynamic water arc, and optional tōrō lantern.

export const meta = {
    id: 'stone_fish_fountain',
    name: 'Stone Fish Fountain',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['courtyard_fountain', 'water_feature', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fountain', 'stone', 'fish', 'koi', 'water', 'garden', 'feudal_japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_granite', options: ['moss_granite', 'jade_temple', 'sandstone_koi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.35, min: 1.1, max: 1.65, step: 0.15 },
        hasLanternAndLilies: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Granite Koi', values: { colorway: 'moss_granite', accentColor: '', basinRadius: 1.35, hasLanternAndLilies: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shrine Basin', values: { colorway: 'moss_granite', accentColor: '', basinRadius: 1.1, hasLanternAndLilies: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Courtyard', values: { colorway: 'jade_temple', accentColor: '', basinRadius: 1.65, hasLanternAndLilies: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Koi Pool', values: { colorway: 'jade_temple', accentColor: '#FF9E2C', basinRadius: 1.5, hasLanternAndLilies: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sandstone Bare Pool', values: { colorway: 'sandstone_koi', accentColor: '#00E5FF', basinRadius: 1.35, hasLanternAndLilies: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stone_garden_lantern', 'wooden_koi_bridge', 'bamboo_water_shishi_odoshi', 'mossy_torii_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_granite', 'jade_temple', 'sandstone_koi'], 'moss_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.1, 1.65, 1.35);
    const hasLanternAndLilies = options.hasLanternAndLilies !== undefined ? Boolean(options.hasLanternAndLilies) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, hasLanternAndLilies, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_granite: {
            stoneBase: '#6E7680', stoneCarved: '#9098A2', stoneDark: '#4D555E',
            moss: '#4F9A48', water: '#2EA8B8', waterJet: '#8EE4F2',
            brass: '#C99642', eyeGem: '#1E6B5C', lotus: '#F27D9A', glow: '#FF9E2C'
        },
        jade_temple: {
            stoneBase: '#5D6E6B', stoneCarved: '#7FA096', stoneDark: '#3F4F4D',
            moss: '#3E8A56', water: '#279DB5', waterJet: '#96ECFA',
            brass: '#D4A84E', eyeGem: '#E69A2E', lotus: '#FFB6C8', glow: '#00E5FF'
        },
        sandstone_koi: {
            stoneBase: '#A69076', stoneCarved: '#C4AE92', stoneDark: '#7A6854',
            moss: '#5D9844', water: '#34A2B2', waterJet: '#9AE6F0',
            brass: '#B87E36', eyeGem: '#264E6B', lotus: '#F26B7A', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const L = strictLayout({
        S,
        rBasin,
        rPlinth: rBasin + 0.24 * S,
        rInner: rBasin - 0.20 * S,
        plinthH: 0.18 * S,
        basinH: 0.56 * S,
        waterY: 0.58 * S,
        rPedestal: 0.44 * S,
        pedestalTopY: 0.96 * S,
        spoutY: 1.64 * S,
        spoutZ: 0.50 * S,
        fishTopY: 1.98 * S,
        fishCrownZ: 0.06 * S,
        splashZ: (rBasin - 0.20 * S) * 0.64,
        rEye: 0.052 * S,
        hasLanternAndLilies
    });

    const matStoneBase = makeMat('mat_fountain_stone_base', 'stone_mineral', {
        color: pal.stoneBase, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneCarved = makeMat('mat_fountain_stone_carved', 'stone_mineral', {
        color: pal.stoneCarved, roughness: 0.84, metalness: 0.03, microKind: 'scales', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_fountain_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.03
    });
    const matMoss = makeMat('mat_fountain_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_fountain_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.08,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.14
    });
    registerMaterialEffect(matWater, { scrollUV: [0.02, 0.03] });

    const matWaterJet = makeMat('mat_fountain_water_jet', 'glass_clear', {
        color: pal.waterJet, roughness: 0.10, metalness: 0.12, clearcoat: 0.9, clearcoatRoughness: 0.06,
        emissive: pal.waterJet, emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: pal.waterJet, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    registerMaterialEffect(matWaterJet, { scrollUV: [0.0, -0.35] });

    const matFoam = makeMat('mat_fountain_foam', 'secondary_trim', {
        color: '#EDF9FC', roughness: 0.22, metalness: 0.04
    });
    const matEyeGem = makeMat('mat_fountain_eye_gem', 'glass_clear', {
        color: pal.eyeGem, roughness: 0.08, metalness: 0.24, clearcoat: 0.95, clearcoatRoughness: 0.05
    });
    const matLotus = makeMat('mat_fountain_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_fountain_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fountain_stone_base) matByName.mat_fountain_stone_base.color.set(p.stoneBase);
        if (matByName.mat_fountain_stone_carved) matByName.mat_fountain_stone_carved.color.set(p.stoneCarved);
        if (matByName.mat_fountain_stone_dark) matByName.mat_fountain_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
        if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
        if (matByName.mat_fountain_eye_gem) matByName.mat_fountain_eye_gem.color.set(p.eyeGem);
        if (matByName.mat_fountain_lotus) matByName.mat_fountain_lotus.color.set(p.lotus);
        if (matByName.mat_fountain_water) {
            matByName.mat_fountain_water.color.set(p.water);
            setDayEmissive(matByName.mat_fountain_water, p.water, 0.04);
            setNightEmissive(matByName.mat_fountain_water, g, 0.14);
        }
        if (matByName.mat_fountain_water_jet) {
            matByName.mat_fountain_water_jet.color.set(p.waterJet);
            setDayEmissive(matByName.mat_fountain_water_jet, p.waterJet, 0.10);
            setNightEmissive(matByName.mat_fountain_water_jet, g, 0.45);
        }
        if (matByName.mat_fountain_lantern_glow) {
            matByName.mat_fountain_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_fountain_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_fountain_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Base Plinth & Sculpted Watertight Fountain Basin
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth - 0.04 * S, L.plinthH],
        [L.rPlinth - 0.16 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('fountain_plinth_base', makeLatheProfile(plinthPts, 16), matStoneDark));
    animGroup.add(plinthMesh);

    const bY0 = L.plinthH - 0.02 * S;
    const bTopY = bY0 + L.basinH;
    const basinPts = [
        [0, bY0],
        [L.rBasin + 0.04 * S, bY0],
        [L.rBasin + 0.04 * S, bY0 + 0.09 * S],
        [L.rBasin - 0.04 * S, bY0 + 0.16 * S],
        [L.rBasin - 0.06 * S, bY0 + 0.36 * S],
        [L.rBasin + 0.06 * S, bTopY - 0.10 * S],
        [L.rBasin + 0.07 * S, bTopY - 0.02 * S],
        [L.rBasin + 0.02 * S, bTopY],
        [L.rInner + 0.02 * S, bTopY],
        [L.rInner, bTopY - 0.04 * S],
        [L.rInner - 0.03 * S, bY0 + 0.14 * S],
        [0, bY0 + 0.14 * S]
    ];
    const basinMesh = markNamedPart(makeMesh('fountain_stone_basin', makeLatheProfile(basinPts, 24), matStoneBase));
    animGroup.add(basinMesh);

    // 8 Carved Basin Corner Pilasters & 4 Cardinal Medallions
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basinH - 0.06 * S, 0.18 * S, 0.03 * S, 2, 2.45, 0.90));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5));
    const wadangMat = makeCanvasDecal('mat_fountain_wadang_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.stoneCarved
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.24, clipCircle: true });

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const rPil = L.rBasin + 0.01 * S;
        const pil = makeMesh(`basin_pilaster_${i}`, pilasterGeo, matStoneCarved);
        pil.position.set(Math.sin(ang) * rPil, bY0 + L.basinH * 0.48, Math.cos(ang) * rPil);
        pil.rotation.y = ang;
        animGroup.add(pil);

        const pCap = makeMesh(`basin_pilaster_cap_${i}`, pilasterCapGeo, matStoneBase);
        pCap.position.set(Math.sin(ang) * (rPil + 0.01 * S), bTopY - 0.02 * S, Math.cos(ang) * (rPil + 0.01 * S));
        pCap.rotation.y = ang;
        animGroup.add(pCap);

        if (i % 2 === 0) {
            mountSurfaceDecal(`basin_medallion_${i}`, pil, wadangMat, [0.16 * S, 0.16 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
            });
        }
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    // 2. Water Pool Surface, Concentric Ripples & Submerged Pebbles
    const waterPts = [
        [0, L.waterY - 0.05 * S],
        [L.rInner + 0.01 * S, L.waterY - 0.05 * S],
        [L.rInner + 0.01 * S, L.waterY],
        [0, L.waterY]
    ];
    const waterMesh = markNamedPart(makeMesh('fountain_water_pool', makeLatheProfile(waterPts, 24), matWater, false));
    animGroup.add(waterMesh);

    const ripple1 = makeMesh('water_ripple_inner', makeTaperedTube(
        Array.from({ length: 16 }, (_, k) => {
            const a = (k / 16) * Math.PI * 2;
            return [Math.cos(a) * 0.17 * S, L.waterY + 0.008 * S, L.splashZ + Math.sin(a) * 0.17 * S];
        }),
        0.014 * S, 20, 6, { closed: true }
    ), matFoam, false);
    const ripple2 = makeMesh('water_ripple_outer', makeTaperedTube(
        Array.from({ length: 16 }, (_, k) => {
            const a = (k / 16) * Math.PI * 2;
            return [Math.cos(a) * 0.29 * S, L.waterY + 0.006 * S, L.splashZ + Math.sin(a) * 0.29 * S];
        }),
        0.009 * S, 20, 6, { closed: true }
    ), matFoam, false);
    animGroup.add(ripple1, ripple2);

    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05 });
    for (let k = 0; k < 5; k++) {
        const a = 0.55 + k * 1.18;
        const rPeb = L.rPedestal + 0.16 * S + (k % 2) * 0.14 * S;
        const peb = makeMesh(`pool_pebble_${k}`, pebbleGeo, k % 2 === 0 ? matStoneDark : matStoneBase);
        peb.position.set(Math.cos(a) * rPeb, L.waterY - 0.04 * S, Math.sin(a) * rPeb);
        peb.rotation.y = a + rand() * 0.8;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 3. Central Tiered Lotus-Rock Pedestal
    const pedPts = [
        [0, bY0 + 0.10 * S],
        [L.rPedestal + 0.08 * S, bY0 + 0.10 * S],
        [L.rPedestal + 0.05 * S, L.waterY + 0.04 * S],
        [L.rPedestal - 0.08 * S, L.waterY + 0.16 * S],
        [L.rPedestal - 0.11 * S, L.pedestalTopY - 0.14 * S],
        [L.rPedestal + 0.02 * S, L.pedestalTopY - 0.05 * S],
        [L.rPedestal - 0.02 * S, L.pedestalTopY],
        [0, L.pedestalTopY]
    ];
    const pedMesh = markNamedPart(makeMesh('central_lotus_pedestal', makeLatheProfile(pedPts, 16), matStoneBase));
    animGroup.add(pedMesh);

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.08 * S, 0.03 * S, 2, 2.5, 0.72));
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const pet = makeMesh(`pedestal_lotus_petal_${i}`, petalGeo, matStoneCarved);
        pet.position.set(Math.sin(a) * (L.rPedestal - 0.04 * S), L.pedestalTopY - 0.11 * S, Math.cos(a) * (L.rPedestal - 0.04 * S));
        pet.rotation.set(-0.34, a, 0);
        animGroup.add(pet);
    }
    petalGeo.dispose();

    // 4. Sculpted Arching Stone Koi / Carp Statue
    const fishSpine = [
        [0, L.pedestalTopY - 0.08 * S, -0.22 * S],
        [0, L.pedestalTopY + 0.16 * S, -0.34 * S],
        [0, L.pedestalTopY + 0.56 * S, -0.18 * S],
        [0, L.pedestalTopY + 0.86 * S, 0.08 * S],
        [0, L.pedestalTopY + 0.82 * S, 0.34 * S],
        [0, L.spoutY, L.spoutZ]
    ];
    const fishStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.09 * S, scaleY: 0.11 * S },
        { t: 0.18, profile: 'circle', scaleX: 0.12 * S, scaleY: 0.16 * S },
        { t: 0.44, profile: 'circle', scaleX: 0.20 * S, scaleY: 0.27 * S },
        { t: 0.68, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.29 * S },
        { t: 0.86, profile: 'circle', scaleX: 0.17 * S, scaleY: 0.21 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.11 * S, scaleY: 0.12 * S }
    ];
    const fishBodyGeo = makeLoftSurface(fishSpine, fishStations, {
        tubularSeg: 24, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fishBody = markNamedPart(makeMesh('stone_fish_body', fishBodyGeo, matStoneCarved));
    animGroup.add(fishBody);

    // Carved Mouth Lip, Recessed Throat & Bronze Spout Nozzle
    const snoutPitch = Math.atan2(0.14, 0.16);
    const mouthLipPts = [
        [0, -0.04 * S], [0.115 * S, -0.04 * S], [0.125 * S, 0.02 * S],
        [0.085 * S, 0.05 * S], [0.062 * S, 0.01 * S], [0, 0.01 * S]
    ];
    const mouthLip = markNamedPart(makeMesh('fish_mouth_lip', makeLatheProfile(mouthLipPts, 16), matStoneCarved));
    mouthLip.position.set(0, L.spoutY, L.spoutZ);
    mouthLip.rotation.x = Math.PI * 0.5 + snoutPitch;
    animGroup.add(mouthLip);

    const spoutPts = [
        [0, -0.06 * S], [0.056 * S, -0.06 * S], [0.056 * S, 0.07 * S],
        [0.070 * S, 0.095 * S], [0.048 * S, 0.115 * S], [0, 0.115 * S]
    ];
    const brassSpout = markNamedPart(makeMesh('fish_brass_spout', makeLatheProfile(spoutPts, 14), matBrass));
    brassSpout.position.set(0, L.spoutY, L.spoutZ);
    brassSpout.rotation.x = Math.PI * 0.5 + snoutPitch;
    animGroup.add(brassSpout);

    // Sculpted Koi Eyes & Orbital Rings + Flowing Barbels
    const orbitGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rEye * 1.48, -0.02 * S], [L.rEye * 1.38, 0.03 * S], [0, 0.03 * S]
    ], 14);
    const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.85, scaleY: 1.0, scaleZ: 1.0 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const orbit = makeMesh(`fish_orbit_${tag}`, orbitGeo, matStoneBase);
        orbit.position.set(sgn * 0.145 * S, L.pedestalTopY + 0.83 * S, 0.34 * S);
        orbit.rotation.set(0, sgn * 0.28, -sgn * Math.PI * 0.5);
        animGroup.add(orbit);

        const eye = makeMesh(`fish_eye_${tag}`, eyeGeo, matEyeGem);
        eye.position.set(sgn * 0.168 * S, L.pedestalTopY + 0.83 * S, 0.35 * S);
        animGroup.add(eye);

        const barbelPts = [
            [sgn * 0.09 * S, L.spoutY - 0.01 * S, L.spoutZ - 0.02 * S],
            [sgn * 0.19 * S, L.spoutY - 0.09 * S, L.spoutZ - 0.08 * S],
            [sgn * 0.24 * S, L.spoutY - 0.19 * S, L.spoutZ - 0.20 * S],
            [sgn * 0.18 * S, L.spoutY - 0.23 * S, L.spoutZ - 0.30 * S]
        ];
        const barbel = makeMesh(`fish_barbel_${tag}`, makeTaperedTube(barbelPts, [0.026 * S, 0.020 * S, 0.013 * S, 0.007 * S], 12, 6), matStoneCarved);
        animGroup.add(barbel);
    }
    orbitGeo.dispose();
    eyeGeo.dispose();

    // Dorsal Crest Fin, Pectoral Side Fins & Twin Flared Caudal Tail Fins
    const dorsalPts = [
        [-0.22 * S, 0.0],
        [-0.14 * S, 0.26 * S],
        [0.02 * S, 0.32 * S],
        [0.16 * S, 0.24 * S],
        [0.24 * S, 0.04 * S],
        [0.12 * S, -0.06 * S],
        [-0.16 * S, -0.06 * S]
    ];
    const dorsalFin = markNamedPart(makeMesh('fish_dorsal_fin', bakeConvexEdgeHighlight(makeBeveledExtrude(dorsalPts, 0.065 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S })), matStoneBase));
    dorsalFin.position.set(0, L.pedestalTopY + 0.82 * S, -0.04 * S);
    dorsalFin.rotation.x = 0.22;
    animGroup.add(dorsalFin);

    const pecPts = [
        [0.0, 0.04 * S],
        [0.24 * S, 0.02 * S],
        [0.34 * S, -0.14 * S],
        [0.18 * S, -0.26 * S],
        [-0.02 * S, -0.12 * S]
    ];
    const pecGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pecPts, 0.055 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.025 * S }));
    for (const sgn of [-1, 1]) {
        const pf = makeMesh(`fish_pec_fin_${sgn > 0 ? 'l' : 'r'}`, pecGeo, matStoneBase);
        pf.position.set(sgn * 0.16 * S, L.pedestalTopY + 0.62 * S, 0.16 * S);
        pf.rotation.set(0.28, sgn > 0 ? -0.58 : Math.PI + 0.58, sgn * 0.22);
        animGroup.add(pf);
    }
    pecGeo.dispose();

    const tailLobePts = [
        [0.02 * S, -0.04 * S],
        [-0.24 * S, -0.12 * S],
        [-0.36 * S, 0.06 * S],
        [-0.26 * S, 0.26 * S],
        [-0.06 * S, 0.18 * S]
    ];
    const tailLobeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailLobePts, 0.055 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const tf = makeMesh(`fish_tail_lobe_${sgn > 0 ? 'l' : 'r'}`, tailLobeGeo, matStoneBase);
        tf.position.set(sgn * 0.05 * S, L.pedestalTopY + 0.16 * S, -0.32 * S);
        tf.rotation.set(0.10, sgn * 0.34, sgn * 0.16);
        animGroup.add(tf);
    }
    tailLobeGeo.dispose();

    // 5. Dynamic Parabolic Water Arc & Splash Foam Plume
    const jetStartY = L.spoutY - 0.03 * S;
    const jetStartZ = L.spoutZ + 0.04 * S;
    const waterArcPts = [];
    const waterArcRadii = [];
    for (let k = 0; k <= 10; k++) {
        const u = k / 10;
        const z = jetStartZ + (L.splashZ - jetStartZ) * u;
        const y = jetStartY + (L.waterY - 0.03 * S - jetStartY) * (u * u) + Math.sin(u * Math.PI) * 0.16 * S;
        waterArcPts.push([0, y, z]);
        waterArcRadii.push((0.036 + u * 0.024) * S);
    }
    const waterArc = markNamedPart(makeMesh('fountain_water_arc', makeTaperedTube(waterArcPts, waterArcRadii, 18, 10), matWaterJet, false));
    animGroup.add(waterArc);

    const splashGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
    const splashCenter = makeMesh('water_splash_center', splashGeo, matFoam, false);
    splashCenter.position.set(0, L.waterY + 0.03 * S, L.splashZ);
    animGroup.add(splashCenter);
    for (let k = 0; k < 4; k++) {
        const a = k * (Math.PI * 0.5) + 0.4;
        const puff = makeMesh(`water_splash_foam_${k}`, splashGeo, matFoam, false);
        puff.scale.setScalar(0.65);
        puff.position.set(Math.cos(a) * 0.095 * S, L.waterY + 0.02 * S, L.splashZ + Math.sin(a) * 0.095 * S);
        animGroup.add(puff);
    }
    splashGeo.dispose();

    // 6. Moss Cushions & Front Stepping Stone
    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.52, scaleZ: 1.1 });
    for (const [mi, mx, my, mz, ms] of [
        [0, -L.rBasin * 0.72, bTopY + 0.02 * S, L.rBasin * 0.68, 0.92],
        [1, L.rBasin * 0.86, L.plinthH + 0.03 * S, L.rBasin * 0.48, 1.05],
        [2, -0.22 * S, L.pedestalTopY - 0.02 * S, 0.24 * S, 0.78]
    ]) {
        const m = makeMesh(`fountain_moss_clump_${mi}`, mossGeo, matMoss);
        m.position.set(mx, my, mz);
        m.scale.setScalar(ms);
        m.rotation.y = mi * 1.4;
        animGroup.add(m);
    }
    mossGeo.dispose();

    const stepStone = markNamedPart(makeMesh('fountain_front_step', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.12 * S, 0.44 * S, 0.035 * S, 2, 2.4)), matStoneDark));
    stepStone.position.set(0, 0.06 * S, L.rPlinth + 0.14 * S);
    animGroup.add(stepStone);

    // 7. Structure Knob: Asymmetric Tōrō Stone Garden Lantern & Floating Lily Pads / Lotus
    if (hasLanternAndLilies) {
        const lanX = -(L.rPlinth + 0.16 * S) * 0.74;
        const lanZ = -(L.rPlinth + 0.16 * S) * 0.74;
        const lanPad = makeMesh('lantern_terrace_pad', makeLatheProfile([
            [0, 0], [0.40 * S, 0], [0.38 * S, L.plinthH], [0, L.plinthH]
        ], 12), matStoneDark);
        lanPad.position.set(lanX, 0, lanZ);
        animGroup.add(lanPad);

        const lanBaseY = L.plinthH - 0.015 * S;
        const lanPost = markNamedPart(makeMesh('toro_lantern_shaft', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.10 * S], [0.10 * S, 0.18 * S],
            [0.095 * S, 0.62 * S], [0.20 * S, 0.72 * S], [0.22 * S, 0.78 * S], [0, 0.78 * S]
        ], 12), matStoneBase));
        lanPost.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPost);

        const fireboxY = lanBaseY + 0.90 * S;
        const fireboxGlow = markNamedPart(makeMesh('toro_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.025 * S, 1, 2.5), matGlow, false));
        fireboxGlow.position.set(lanX, fireboxY, lanZ);
        animGroup.add(fireboxGlow);

        const cornerPostGeo = makeRoundedBox(0.045 * S, 0.28 * S, 0.045 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`toro_frame_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matStoneCarved);
                cp.position.set(lanX + sx * 0.11 * S, fireboxY, lanZ + sz * 0.11 * S);
                animGroup.add(cp);
            }
        }
        cornerPostGeo.dispose();

        const lanRoof = markNamedPart(makeMesh('toro_lantern_roof', makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.30 * S, 0.06 * S], [0.14 * S, 0.18 * S],
            [0.06 * S, 0.24 * S], [0.08 * S, 0.30 * S], [0.02 * S, 0.38 * S], [0, 0.38 * S]
        ], 8), matStoneCarved));
        lanRoof.position.set(lanX, lanBaseY + 1.02 * S, lanZ);
        animGroup.add(lanRoof);

        // Floating Lily Pads & Vinyl Lotus Blossom
        const padPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = 0.26 + (k / 10) * (Math.PI * 2 - 0.52);
            padPts.push([Math.cos(a) * 0.18 * S, Math.sin(a) * 0.18 * S]);
        }
        padPts.push([0, 0]);
        const lilyPadGeo = makeBeveledExtrude(padPts, 0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.015 * S });
        for (const [li, lx, lz, lRot, lScale] of [
            [0, L.rInner * 0.58, L.rInner * 0.22, 0.6, 1.05],
            [1, -L.rInner * 0.56, L.rInner * 0.36, 2.4, 0.92],
            [2, L.rInner * 0.44, -L.rInner * 0.54, 4.1, 0.85]
        ]) {
            const pad = makeMesh(`water_lily_pad_${li}`, lilyPadGeo, matMoss);
            pad.position.set(lx, L.waterY + 0.008 * S, lz);
            pad.rotation.y = lRot;
            pad.scale.setScalar(lScale);
            animGroup.add(pad);
        }
        lilyPadGeo.dispose();

        const lotusX = L.rInner * 0.58;
        const lotusZ = L.rInner * 0.22;
        const lotusPetalGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.55 });
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            const lp = makeMesh(`lotus_petal_${k}`, lotusPetalGeo, matLotus);
            lp.position.set(lotusX + Math.cos(a) * 0.042 * S, L.waterY + 0.055 * S, lotusZ + Math.sin(a) * 0.042 * S);
            lp.rotation.set(0.45, -a + Math.PI * 0.5, 0);
            animGroup.add(lp);
        }
        lotusPetalGeo.dispose();
        const lotusBud = makeMesh('lotus_center_bud', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        lotusBud.position.set(lotusX, L.waterY + 0.068 * S, lotusZ);
        animGroup.add(lotusBud);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.12 * S, L.rPlinth + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.fishTopY, L.fishCrownZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_spout', animGroup, [0, L.spoutY, L.spoutZ + 0.08 * S], [snoutPitch, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact'] });

    addAutoCollider([plinthMesh, basinMesh], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedMesh, fishBody], { name: 'col_fountain_fish_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}