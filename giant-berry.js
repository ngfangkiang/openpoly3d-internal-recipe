// Asset: giant_berry | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
    id: 'giant_berry',
    name: 'Giant Forest Berry',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['harvestable_flora', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['nature', 'berry', 'giant_flora', 'fruit', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_strawberry', options: ['ruby_strawberry', 'frost_blueberry', 'sun_cloudberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berryWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        calyxLeafCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasMiniBerriesAndTendril: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Ruby Forest Berry', values: { colorway: 'ruby_strawberry', accentColor: '', berryWidth: 1.0, calyxLeafCount: 6, hasMiniBerriesAndTendril: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Frost Berry', values: { colorway: 'frost_blueberry', accentColor: '', berryWidth: 0.8, calyxLeafCount: 4, hasMiniBerriesAndTendril: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Prize Harvest Berry', values: { colorway: 'ruby_strawberry', accentColor: '', berryWidth: 1.25, calyxLeafCount: 8, hasMiniBerriesAndTendril: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Glow Berry', values: { colorway: 'frost_blueberry', accentColor: '#00E5FF', berryWidth: 1.1, calyxLeafCount: 6, hasMiniBerriesAndTendril: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plump Sun Cloudberry', values: { colorway: 'sun_cloudberry', accentColor: '#FF9E2C', berryWidth: 1.25, calyxLeafCount: 4, hasMiniBerriesAndTendril: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['giant_forest_mushroom', 'mossy_harvest_basket', 'glowing_fern_cluster', 'wooden_garden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_strawberry', 'frost_blueberry', 'sun_cloudberry'], 'ruby_strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berryWidth = clamp(options.berryWidth, 0.8, 1.25, 1.0);
    const calyxLeafCount = clampInt(options.calyxLeafCount, 4, 8, 6);
    const hasMiniBerriesAndTendril = options.hasMiniBerriesAndTendril !== undefined ? Boolean(options.hasMiniBerriesAndTendril) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, berryWidth, calyxLeafCount, hasMiniBerriesAndTendril, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ruby_strawberry: { berry: '#D93448', leaf: '#3B8C5A', moss: '#56A846', soil: '#6B523E', stem: '#6E4726', cap: '#E89B4C', glow: '#FFD166' },
        frost_blueberry: { berry: '#3658B8', leaf: '#2E7D6F', moss: '#4C9674', soil: '#5A616E', stem: '#54463B', cap: '#8CD2F4', glow: '#00E5FF' },
        sun_cloudberry: { berry: '#EB8B2D', leaf: '#4E8F3E', moss: '#6AA844', soil: '#785A3F', stem: '#7A512D', cap: '#D94B5A', glow: '#FFE066' }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_strawberry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        berryWidth,
        calyxLeafCount,
        hasMiniBerriesAndTendril,
        rPlinth: 1.06 * S,
        plinthH: 0.24 * S,
        berryH: 1.26 * S,
        rBerryMax: 0.66 * berryWidth * S,
        berryBaseY: 0.17 * S,
        berryTopY: 1.43 * S,
        rStemBase: 0.085 * S,
        rSeed: 0.044 * S,
        rDew: 0.042 * S,
        rMiniBerry: 0.19 * S
    });

    const matSoil = makeMat('mat_berry_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matMoss = makeMat('mat_berry_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.56 });
    const matStone = makeMat('mat_berry_pebble', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
    const matStem = makeMat('mat_berry_stem', 'wood_natural', { color: pal.stem, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_berry_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.54, metalness: 0.04, aoBottom: 0.64 });
    const matBerry = makeMat('mat_berry_skin', 'organic_skin', {
        color: pal.berry, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm', aoBottom: 0.68
    });
    const matAccent = makeMat('mat_berry_accent', 'secondary_trim', { color: pal.cap, roughness: 0.44, metalness: 0.04, aoMode: 'warm' });
    const matCream = makeMat('mat_berry_cream', 'secondary_trim', { color: '#FFF4E0', roughness: 0.72, metalness: 0.02 });
    const matDew = makeMat('mat_berry_dew', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matSeed = makeMat('mat_berry_seed', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_strawberry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_berry_skin) matByName.mat_berry_skin.color.set(p.berry);
        if (matByName.mat_berry_leaf) matByName.mat_berry_leaf.color.set(p.leaf);
        if (matByName.mat_berry_moss) matByName.mat_berry_moss.color.set(p.moss);
        if (matByName.mat_berry_soil) matByName.mat_berry_soil.color.set(p.soil);
        if (matByName.mat_berry_stem) matByName.mat_berry_stem.color.set(p.stem);
        if (matByName.mat_berry_accent) matByName.mat_berry_accent.color.set(p.cap);
        if (matByName.mat_berry_seed) {
            matByName.mat_berry_seed.color.set(g);
            setDayEmissive(matByName.mat_berry_seed, g, 0.16);
            setNightEmissive(matByName.mat_berry_seed, g, 1.38);
        }
    });

    // 1. Stepped Mossy Diorama Plinth (grounded cleanly at y = 0)
    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.04 * S],
        [L.rPlinth * 0.98, L.plinthH * 0.58],
        [L.rPlinth * 0.90, L.plinthH * 0.90],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('berry_plinth_base', makeLatheProfile(plinthPairs, 20), matSoil));
    animGroup.add(plinth);

    const mossTurf = markNamedPart(makeMesh(
        'berry_moss_cushion',
        makeSmoothBlob(L.rPlinth * 0.86, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.4, scaleX: 1.0, scaleY: 0.22, scaleZ: 0.98, seed: 11 }),
        matMoss
    ));
    mossTurf.position.set(0, L.plinthH * 0.88, 0);
    animGroup.add(mossTurf);

    // 2. Hero Giant Berry Body (exact profile evaluator for seeds, dew, and calyx)
    const berryProfile = [
        [0.00, 0.00],
        [0.04, 0.36],
        [0.14, 0.72],
        [0.28, 0.94],
        [0.44, 1.00],
        [0.62, 0.92],
        [0.78, 0.73],
        [0.90, 0.47],
        [0.97, 0.22],
        [1.00, 0.00]
    ];
    const evalBerryRadius = (t) => {
        const tc = Math.max(0, Math.min(1, t));
        for (let i = 0; i < berryProfile.length - 1; i++) {
            const [t0, r0] = berryProfile[i];
            const [t1, r1] = berryProfile[i + 1];
            if (tc <= t1) {
                const f = (tc - t0) / Math.max(1e-5, t1 - t0);
                return (r0 + (r1 - r0) * f) * L.rBerryMax;
            }
        }
        return 0;
    };
    const evalBerrySlope = (t) => {
        const dt = 0.02;
        const rA = evalBerryRadius(Math.max(0, t - dt));
        const rB = evalBerryRadius(Math.min(1, t + dt));
        return Math.atan2(rA - rB, 2 * dt * L.berryH);
    };

    const berryLathePairs = berryProfile.map(([t, rFrac]) => [rFrac * L.rBerryMax, t * L.berryH]);
    const berryBody = markNamedPart(makeMesh('giant_berry_body', makeLatheProfile(berryLathePairs, 24), matBerry));
    berryBody.position.set(0, L.berryBaseY, 0);
    animGroup.add(berryBody);

    // 3. Embedded Golden / Bioluminescent Achenes (Seeds) in 2 Staggered Rings
    const seedGeo = makeSmoothBlob(L.rSeed, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 0.78, scaleY: 1.25, scaleZ: 0.62, seed: 3 });
    const seedRings = [
        { t: 0.34, count: 7, phase: 0.2 },
        { t: 0.60, count: 6, phase: 0.72 }
    ];
    let seedIdx = 0;
    for (const ring of seedRings) {
        const rSurf = evalBerryRadius(ring.t);
        const slopePitch = evalBerrySlope(ring.t);
        const sy = L.berryBaseY + ring.t * L.berryH;
        for (let i = 0; i < ring.count; i++) {
            seedIdx++;
            const ang = ring.phase + (i / ring.count) * Math.PI * 2;
            const rPos = rSurf - L.rSeed * 0.14;
            const sm = makeMesh(`berry_seed_${seedIdx}`, seedGeo, matSeed, false);
            sm.position.set(Math.sin(ang) * rPos, sy, Math.cos(ang) * rPos);
            sm.rotation.set(0, ang, 0);
            sm.rotateX(-slopePitch);
            animGroup.add(sm);
        }
    }
    seedGeo.dispose();

    // 4. Sparkling Glossy Dewdrops Seated on Berry Shoulder
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.76, scaleZ: 1.0, seed: 7 });
    const dewSpots = [
        { t: 0.70, ang: 0.38, sc: 1.05 },
        { t: 0.50, ang: 1.15, sc: 0.85 },
        { t: 0.66, ang: -1.42, sc: 0.92 },
        { t: 0.56, ang: 2.55, sc: 0.88 }
    ];
    for (const [di, dSpot] of dewSpots.entries()) {
        const rSurf = evalBerryRadius(dSpot.t);
        const slopePitch = evalBerrySlope(dSpot.t);
        const sy = L.berryBaseY + dSpot.t * L.berryH;
        const rPos = rSurf + L.rDew * 0.24 * dSpot.sc;
        const dm = makeMesh(`berry_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dm.position.set(Math.sin(dSpot.ang) * rPos, sy, Math.cos(dSpot.ang) * rPos);
        dm.scale.setScalar(dSpot.sc);
        dm.rotation.set(0, dSpot.ang, 0);
        dm.rotateX(-slopePitch + Math.PI * 0.5);
        animGroup.add(dm);
    }
    dewGeo.dispose();

    // 5. Fleshy Calyx Collar & Radiating Crown Leaves Hugging Berry Shoulder
    const calyxPairs = [
        [0, 0],
        [0.18 * S, 0],
        [0.24 * S, 0.03 * S],
        [0.22 * S, 0.09 * S],
        [0.14 * S, 0.13 * S],
        [0, 0.14 * S]
    ];
    const calyxCollar = markNamedPart(makeMesh('berry_calyx_collar', makeLatheProfile(calyxPairs, 16), matLeaf));
    calyxCollar.position.set(0, L.berryTopY - 0.06 * S, 0);
    animGroup.add(calyxCollar);

    const rShoulderMid = evalBerryRadius(0.84);
    const rShoulderLow = evalBerryRadius(0.74);
    const calyxLeafPath = [
        [0, L.berryTopY + 0.01 * S, 0.06 * S],
        [0, L.berryTopY + 0.04 * S, rShoulderMid * 0.58 + 0.04 * S],
        [0, L.berryBaseY + L.berryH * 0.84 + 0.03 * S, rShoulderMid + 0.07 * S],
        [0, L.berryBaseY + L.berryH * 0.73 + 0.01 * S, rShoulderLow + 0.14 * S]
    ];
    const calyxLeafStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.095 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.175 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.030 * S, scaleY: 0.125 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.014 * S, scaleY: 0.022 * S }
    ];
    const calyxLeafGeo = makeLoftSurface(calyxLeafPath, calyxLeafStations, {
        tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    });
    for (let i = 0; i < L.calyxLeafCount; i++) {
        const ang = (i / L.calyxLeafCount) * Math.PI * 2 + 0.25;
        const leaf = makeMesh(`berry_calyx_leaf_${i + 1}`, calyxLeafGeo, matLeaf);
        leaf.rotation.set((rand() - 0.5) * 0.07, ang, (rand() - 0.5) * 0.06);
        animGroup.add(leaf);
    }
    calyxLeafGeo.dispose();

    // 6. Arched Woody Stem Crown
    const stemPts = [
        [0, L.berryTopY - 0.02 * S, 0],
        [-0.02 * S, L.berryTopY + 0.18 * S, 0.01 * S],
        [-0.10 * S, L.berryTopY + 0.34 * S, 0.04 * S],
        [-0.22 * S, L.berryTopY + 0.43 * S, 0.06 * S]
    ];
    const stemRadii = [L.rStemBase * 1.15, L.rStemBase * 0.86, L.rStemBase * 0.72, L.rStemBase * 0.84];
    const mainStem = markNamedPart(makeMesh('berry_main_stem', makeTaperedTube(stemPts, stemRadii, 10, 8), matStem));
    animGroup.add(mainStem);

    // 7. Grounded Basal Leaves Cradling Berry Base (clamped strictly inside plinth)
    const basalLeafCount = Math.max(4, Math.min(6, L.calyxLeafCount));
    const rBasalTip = Math.min(L.rPlinth - 0.08 * S, L.rBerryMax + 0.26 * S);
    const basalPath = [
        [0, L.plinthH + 0.01 * S, L.rBerryMax * 0.42],
        [0, L.plinthH + 0.08 * S, rBasalTip * 0.68],
        [0, L.plinthH + 0.04 * S, rBasalTip]
    ];
    const basalStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.11 * S },
        { t: 0.50, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.20 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.015 * S, scaleY: 0.028 * S }
    ];
    const basalLeafGeo = makeLoftSurface(basalPath, basalStations, {
        tubularSeg: 5, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    });
    for (let i = 0; i < basalLeafCount; i++) {
        const ang = (i / basalLeafCount) * Math.PI * 2 + 0.55;
        const bl = makeMesh(`berry_basal_leaf_${i + 1}`, basalLeafGeo, matLeaf);
        bl.rotation.set(0, ang, (rand() - 0.5) * 0.05);
        animGroup.add(bl);
    }
    basalLeafGeo.dispose();

    // 8. Hero Asymmetry: Curling Vine Tendril, Twin Sprouting Mini-Berries & Forest Accents
    if (L.hasMiniBerriesAndTendril) {
        const tendrilPts = [];
        for (let k = 0; k <= 14; k++) {
            const u = k / 14;
            const theta = u * Math.PI * 3.1;
            const coilR = (0.04 + 0.11 * Math.sin(u * Math.PI * 0.85)) * S;
            const tx = (0.02 + u * 0.34) * S + Math.cos(theta) * coilR * 0.55;
            const ty = L.berryTopY + (0.14 + u * 0.24) * S + Math.sin(theta) * coilR;
            const tz = 0.02 * S + Math.cos(theta) * coilR * 0.72;
            tendrilPts.push([tx, ty, tz]);
        }
        const tendrilRadii = tendrilPts.map((_, idx) => (0.026 - (idx / 14) * 0.014) * S);
        const tendril = markNamedPart(makeMesh('berry_vine_tendril', makeTaperedTube(tendrilPts, tendrilRadii, 18, 6), matLeaf));
        animGroup.add(tendril);

        const miniLathe = berryProfile.map(([t, rFrac]) => [rFrac * L.rMiniBerry, t * L.rMiniBerry * 1.75]);
        const miniGeo = makeLatheProfile(miniLathe, 16);
        const miniCapGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.07 * S, 0.045 * S], [0, 0.05 * S]], 10);

        const miniPlacements = [
            { tag: 'front_r', x: -L.rPlinth * 0.56, z: L.rPlinth * 0.44, sc: 1.0, tiltZ: 0.22 },
            { tag: 'back_l', x: L.rPlinth * 0.52, z: -L.rPlinth * 0.48, sc: 0.86, tiltZ: -0.18 }
        ];
        for (const mp of miniPlacements) {
            const mbY = L.plinthH - 0.01 * S;
            const mb = markNamedPart(makeMesh(`mini_berry_${mp.tag}`, miniGeo, matBerry));
            mb.position.set(mp.x, mbY, mp.z);
            mb.scale.setScalar(mp.sc);
            mb.rotation.z = mp.tiltZ;
            animGroup.add(mb);

            const capTopY = mbY + L.rMiniBerry * 1.62 * mp.sc;
            const mc = makeMesh(`mini_berry_cap_${mp.tag}`, miniCapGeo, matLeaf);
            mc.position.set(mp.x - Math.sin(mp.tiltZ) * L.rMiniBerry * 1.45 * mp.sc, capTopY, mp.z);
            mc.scale.setScalar(mp.sc);
            mc.rotation.z = mp.tiltZ;
            animGroup.add(mc);

            const stemArch = [
                [mp.x * 0.55, L.plinthH + 0.04 * S, mp.z * 0.55],
                [mp.x * 0.85, capTopY + 0.14 * S, mp.z * 0.85],
                [mc.position.x, capTopY + 0.02 * S, mc.position.z]
            ];
            const ms = makeMesh(`mini_berry_stem_${mp.tag}`, makeTaperedTube(stemArch, [0.026 * S, 0.022 * S, 0.020 * S], 8, 6), matStem);
            animGroup.add(ms);
        }
        miniGeo.dispose();
        miniCapGeo.dispose();

        // Twin Forest Mushroom Accent on Front-Left Plinth
        const mushSpecs = [
            { tag: 'tall', x: L.rPlinth * 0.56, z: L.rPlinth * 0.42, h: 0.20 * S, rCap: 0.11 * S, tilt: -0.10 },
            { tag: 'small', x: L.rPlinth * 0.68, z: L.rPlinth * 0.30, h: 0.13 * S, rCap: 0.075 * S, tilt: 0.14 }
        ];
        for (const ms of mushSpecs) {
            const stGeo = makeLatheProfile([[0, 0], [ms.rCap * 0.46, 0], [ms.rCap * 0.34, ms.h * 0.6], [ms.rCap * 0.28, ms.h], [0, ms.h]], 10);
            const st = makeMesh(`forest_mush_stem_${ms.tag}`, stGeo, matCream);
            st.position.set(ms.x, L.plinthH - 0.02 * S, ms.z);
            st.rotation.z = ms.tilt;
            const capGeo = makeLatheProfile([
                [0, 0], [ms.rCap, 0], [ms.rCap * 0.94, ms.rCap * 0.42],
                [ms.rCap * 0.58, ms.rCap * 0.78], [0, ms.rCap * 0.86]
            ], 12);
            const cap = makeMesh(`forest_mush_cap_${ms.tag}`, capGeo, matAccent);
            cap.position.set(ms.x - Math.sin(ms.tilt) * ms.h * 0.85, L.plinthH - 0.02 * S + Math.cos(ms.tilt) * ms.h * 0.88, ms.z);
            cap.rotation.z = ms.tilt;
            animGroup.add(st, cap);
            stGeo.dispose();
            capGeo.dispose();
        }
    }

    // 9. Grounded Mossy Pebbles Around Back/Side Plinth (for back_34 & top_down richness)
    const pebbleSpots = [
        { x: -L.rPlinth * 0.58, z: -L.rPlinth * 0.42, r: 0.13 * S, sy: 0.64 },
        { x: -L.rPlinth * 0.42, z: -L.rPlinth * 0.58, r: 0.095 * S, sy: 0.72 },
        { x: L.rPlinth * 0.16, z: -L.rPlinth * 0.68, r: 0.11 * S, sy: 0.62 }
    ];
    for (const [pi, pb] of pebbleSpots.entries()) {
        const pbGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pb.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: pb.sy, scaleZ: 0.95, seed: 21 + pi })));
        const pm = makeMesh(`berry_plinth_pebble_${pi + 1}`, pbGeo, matStone);
        pm.position.set(pb.x, L.plinthH + pb.r * pb.sy * 0.28, pb.z);
        pm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pm);
        pbGeo.dispose();
    }

    // 10. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.berryTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pickup_center', animGroup, [0, L.berryBaseY + L.berryH * 0.48, 0], [0, 0, 0], { provides: 'pickup', accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_berry_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(berryBody, { name: 'col_berry_body', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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