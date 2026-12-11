// Asset: clover_ground_patch | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'clover_ground_patch',
    name: 'Clover Ground Patch',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'biome_foliage', 'seasonal_palette'],
    sceneTags: ['clover', 'ground_patch', 'foliage', 'meadow', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'summer_emerald', 'autumn_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        patchRadius: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.62, step: 0.07 },
        cloverClusters: { type: 'number', group: 'structure', default: 7, min: 4, max: 10, step: 1 },
        hasBlossomsAndPebbles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Patch', values: { season: 'spring_meadow', accentColor: '', patchRadius: 0.48, cloverClusters: 7, hasBlossomsAndPebbles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Sprout Tuft', values: { season: 'spring_meadow', accentColor: '', patchRadius: 0.34, cloverClusters: 4, hasBlossomsAndPebbles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lush Lucky Bed', values: { season: 'summer_emerald', accentColor: '', patchRadius: 0.62, cloverClusters: 10, hasBlossomsAndPebbles: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Dewdrop Firefly Patch', values: { season: 'summer_emerald', accentColor: '#7DFF9E', patchRadius: 0.48, cloverClusters: 8, hasBlossomsAndPebbles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Clover Carpet', values: { season: 'autumn_gold', accentColor: '#FF9E2C', patchRadius: 0.55, cloverClusters: 6, hasBlossomsAndPebbles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_meadow_boulder', 'wildflower_tuft_cluster', 'forest_fern_patch', 'stepping_stone_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeSmoothBlob, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'summer_emerald', 'autumn_gold'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const patchRadius = clamp(options.patchRadius, 0.34, 0.62, 0.48);
    const cloverClusters = clampInt(options.cloverClusters, 4, 10, 7);
    const hasBlossomsAndPebbles = options.hasBlossomsAndPebbles !== undefined ? Boolean(options.hasBlossomsAndPebbles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, patchRadius, cloverClusters, hasBlossomsAndPebbles, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_meadow: { soil: '#6D4C36', moss: '#4C9A3F', leafMain: '#56A846', leafBright: '#78C850', stem: '#3D7D34', blossom: '#FFF4E6', blossomTip: '#F6B8C6', pebble: '#848C96', dew: '#9CF4FF' },
        summer_emerald: { soil: '#5E422E', moss: '#367E38', leafMain: '#3E9142', leafBright: '#64BC54', stem: '#2C6A32', blossom: '#FFF9EE', blossomTip: '#F29BB4', pebble: '#76808A', dew: '#7DFF9E' },
        autumn_gold: { soil: '#69462E', moss: '#7D8B3A', leafMain: '#8FA338', leafBright: '#C7B042', stem: '#5D692C', blossom: '#FFF2DC', blossomTip: '#E69B56', pebble: '#8A837A', dew: '#FFD27A' }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const dewHex = resolveHex(accentColor, pal.dew);

    const L = strictLayout({
        S,
        rBase: patchRadius * S,
        soilH: 0.088 * S,
        soilCenterY: 0.044 * S,
        mossCenterY: 0.072 * S,
        mossCrownY: 0.118 * S,
        leafLen: 0.095 * S,
        leafW: 0.088 * S,
        leafThick: 0.011 * S,
        rStem: 0.0085 * S,
        cloverClusters,
        hasBlossomsAndPebbles
    });

    const matSoil = makeMat('mat_clover_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_clover_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth', aoBottom: 0.56
    });
    const matLeafMain = makeMat('mat_clover_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.46, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.64
    });
    const matLeafBright = makeMat('mat_clover_leaf_bright', 'secondary_trim', {
        color: pal.leafBright, roughness: 0.42, metalness: 0.05,
        aoMode: 'warm', aoBottom: 0.68
    });
    const matStem = makeMat('mat_clover_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.68, metalness: 0.02,
        microKind: 'bark', aoBottom: 0.52
    });
    const matBlossom = makeMat('mat_clover_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.54, metalness: 0.02
    });
    const matBlossomTip = makeMat('mat_clover_blossom_tip', 'cloth_accent', {
        color: pal.blossomTip, roughness: 0.50, metalness: 0.03
    });
    const matPebble = makeMat('mat_clover_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.78, metalness: 0.03,
        microKind: 'stone'
    });
    const matLadybug = makeMat('mat_clover_ladybug', 'secondary_trim', {
        color: '#D63838', roughness: 0.16, metalness: 0.10
    });
    const matBugDark = makeMat('mat_clover_bug_dark', 'metal_hardware', {
        color: '#2A2D34', roughness: 0.28, metalness: 0.22
    });
    const matDew = makeMat('mat_clover_dew', 'emissive_core', {
        color: dewHex, roughness: 0.10, metalness: 0.12,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.16,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_clover_soil) matByName.mat_clover_soil.color.set(p.soil);
        if (matByName.mat_clover_moss) matByName.mat_clover_moss.color.set(p.moss);
        if (matByName.mat_clover_leaf_main) matByName.mat_clover_leaf_main.color.set(p.leafMain);
        if (matByName.mat_clover_leaf_bright) matByName.mat_clover_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_clover_stem) matByName.mat_clover_stem.color.set(p.stem);
        if (matByName.mat_clover_blossom) matByName.mat_clover_blossom.color.set(p.blossom);
        if (matByName.mat_clover_blossom_tip) matByName.mat_clover_blossom_tip.color.set(p.blossomTip);
        if (matByName.mat_clover_pebble) matByName.mat_clover_pebble.color.set(p.pebble);
        if (matByName.mat_clover_dew) {
            matByName.mat_clover_dew.color.set(dHex);
            setDayEmissive(matByName.mat_clover_dew, dHex, 0.16);
            setNightEmissive(matByName.mat_clover_dew, dHex, 1.55);
        }
    });

    const evalMoundTopY = (x, z) => {
        const nr = Math.min(1, Math.hypot(x / (L.rBase * 1.04), z / (L.rBase * 0.94)));
        return L.soilCenterY + (1 - nr * nr * 0.72) * 0.068 * S;
    };

    const soilGeo = makeSmoothBlob(L.rBase, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.3,
        scaleX: 1.06, scaleY: 0.18, scaleZ: 0.96, seed: 11
    });
    const soilMesh = markNamedPart(makeMesh('clover_soil_base', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilCenterY, 0);
    animGroup.add(soilMesh);

    const mossGeo = makeSmoothBlob(L.rBase * 0.88, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8,
        scaleX: 1.02, scaleY: 0.19, scaleZ: 0.94, seed: 23
    });
    const mossMesh = markNamedPart(makeMesh('clover_moss_cushion', mossGeo, matMoss));
    mossMesh.position.set(0.012 * S, L.mossCenterY, -0.008 * S);
    animGroup.add(mossMesh);

    const tuftGeo = makeSmoothBlob(L.rBase * 0.24, {
        wSeg: 10, hSeg: 8, amp: 0.11, freq: 3.1,
        scaleX: 1.18, scaleY: 0.46, scaleZ: 1.08, seed: 37
    });
    for (const [ti, ang, distFrac, sc] of [
        [1, 0.45, 0.64, 1.05],
        [2, 2.55, 0.68, 0.92],
        [3, 4.45, 0.62, 1.0]
    ]) {
        const tx = Math.cos(ang) * L.rBase * distFrac;
        const tz = Math.sin(ang) * L.rBase * distFrac * 0.92;
        const tuft = makeMesh(`clover_moss_tuft_${ti}`, tuftGeo, matMoss);
        tuft.position.set(tx, evalMoundTopY(tx, tz) - 0.016 * S, tz);
        tuft.scale.setScalar(sc);
        tuft.rotation.y = ang + 0.5;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    const lw = L.leafW, ll = L.leafLen;
    const heartPts = [
        [0, 0],
        [lw * 0.28, ll * 0.22],
        [lw * 0.52, ll * 0.56],
        [lw * 0.44, ll * 0.88],
        [lw * 0.22, ll * 1.0],
        [0, ll * 0.80],
        [-lw * 0.22, ll * 1.0],
        [-lw * 0.44, ll * 0.88],
        [-lw * 0.52, ll * 0.56],
        [-lw * 0.28, ll * 0.22]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heartPts, L.leafThick, 0.0038 * S, {
        axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2,
        bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
    }));
    const hubGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 41 });

    const goldenAngle = 2.3999632;
    let heroApex = [0.06 * S, L.mossCrownY + 0.20 * S, 0.04 * S];
    let heroLeafAz = 0.35;
    let heroLeafScale = 1.18;
    const dewAnchors = [];

    for (let i = 0; i < L.cloverClusters; i++) {
        const isLuckyHero = i === 0;
        const frac = L.cloverClusters > 1 ? i / (L.cloverClusters - 1) : 0;
        const rDist = isLuckyHero ? L.rBase * 0.16 : L.rBase * (0.26 + 0.46 * Math.sqrt(frac));
        const theta = isLuckyHero ? 0.52 : i * goldenAngle + 0.4;
        const bx = Math.cos(theta) * rDist;
        const bz = Math.sin(theta) * rDist * 0.92;
        const groundY = evalMoundTopY(bx, bz);

        const stemH = isLuckyHero
            ? 0.22 * S
            : (0.115 + (1 - frac) * 0.075 + (rand() - 0.5) * 0.028) * S;
        const leanX = Math.cos(theta) * (isLuckyHero ? 0.022 : 0.036) * S;
        const leanZ = Math.sin(theta) * (isLuckyHero ? 0.022 : 0.036) * S;
        const apexX = bx + leanX;
        const apexY = groundY + stemH;
        const apexZ = bz + leanZ;

        const stemGeo = makeTaperedTube([
            [bx, groundY - 0.032 * S, bz],
            [bx + leanX * 0.35, groundY + stemH * 0.52, bz + leanZ * 0.35],
            [apexX, apexY + 0.004 * S, apexZ]
        ], [L.rStem * 1.15, L.rStem * 0.95, L.rStem * 0.82], 8, 6);
        const stemMesh = makeMesh(`clover_stem_${i + 1}`, stemGeo, matStem);
        animGroup.add(stemMesh);

        const leafCount = isLuckyHero ? 4 : 3;
        const leafScale = isLuckyHero ? 1.18 : (0.82 + (1 - frac) * 0.22 + (rand() - 0.5) * 0.08);
        const baseAz = isLuckyHero ? 0.35 : (theta + rand() * 1.4);
        const useBright = isLuckyHero || i % 3 === 1;
        const leafMat = useBright ? matLeafBright : matLeafMain;

        const hub = makeMesh(`clover_hub_${i + 1}`, hubGeo, matStem);
        hub.position.set(apexX, apexY, apexZ);
        animGroup.add(hub);

        if (isLuckyHero) {
            heroApex = [apexX, apexY, apexZ];
            heroLeafAz = baseAz;
            heroLeafScale = leafScale;
        }

        for (let k = 0; k < leafCount; k++) {
            const az = baseAz + (k / leafCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
            const liftRad = (isLuckyHero ? 0.16 : 0.12 + rand() * 0.12);
            const leaf = makeMesh(`clover_leaf_${i + 1}_${k + 1}`, leafGeo, leafMat);
            if (isLuckyHero && k === 0) markNamedPart(leaf);
            leaf.position.set(apexX, apexY + 0.002 * S, apexZ);
            leaf.rotation.order = 'YXZ';
            leaf.rotation.set(Math.PI * 0.5 - liftRad, az, (rand() - 0.5) * 0.08);
            leaf.scale.setScalar(leafScale);
            animGroup.add(leaf);

            if ((i === 1 && k === 0) || (i === 2 && k === 1) || (i === 3 && k === 2)) {
                const reach = L.leafLen * leafScale * 0.56;
                dewAnchors.push([
                    apexX + Math.sin(az) * reach * Math.cos(liftRad),
                    apexY + reach * Math.sin(liftRad) + L.leafThick * leafScale * 0.58,
                    apexZ + Math.cos(az) * reach * Math.cos(liftRad)
                ]);
            }
        }
    }
    leafGeo.dispose();
    hubGeo.dispose();

    for (let g = 0; g < 5; g++) {
        const ga = (g / 5) * Math.PI * 2 + 0.28;
        const gr = L.rBase * (0.62 + (g % 2) * 0.12);
        const gx = Math.cos(ga) * gr;
        const gz = Math.sin(ga) * gr * 0.92;
        const gy = evalMoundTopY(gx, gz);
        const gh = (0.12 + (g % 3) * 0.035) * S;
        const outX = Math.cos(ga) * 0.055 * S;
        const outZ = Math.sin(ga) * 0.055 * S;
        const bladeGeo = makeTaperedTube([
            [gx, gy - 0.028 * S, gz],
            [gx + outX * 0.45, gy + gh * 0.62, gz + outZ * 0.45],
            [gx + outX, gy + gh, gz + outZ]
        ], [0.015 * S, 0.011 * S, 0.003 * S], 7, 5, { profile: 'ribbon', aspect: 0.34, normalHint: [Math.cos(ga), 0.3, Math.sin(ga)] });
        const blade = makeMesh(`meadow_grass_blade_${g + 1}`, bladeGeo, g % 2 === 0 ? matLeafMain : matMoss);
        animGroup.add(blade);
    }

    const rDew = 0.013 * S;
    const dewGeo = makeSmoothBlob(rDew, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: 53 });
    for (let di = 0; di < dewAnchors.length; di++) {
        const [dx, dy, dz] = dewAnchors[di];
        const dew = makeMesh(`clover_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(dx, dy + rDew * 0.36, dz);
        animGroup.add(dew);
    }
    dewGeo.dispose();

    if (L.hasBlossomsAndPebbles) {
        const calyxGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0.002 * S], [0.022 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.024 * S]
        ], 10);
        const petalGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 67 });

        for (const [bi, ang, distFrac, bh] of [
            [1, 1.18, 0.52, 0.21 * S],
            [2, 3.68, 0.48, 0.18 * S],
            [3, 5.42, 0.56, 0.16 * S]
        ]) {
            const fx = Math.cos(ang) * L.rBase * distFrac;
            const fz = Math.sin(ang) * L.rBase * distFrac * 0.92;
            const fy = evalMoundTopY(fx, fz);
            const tipX = fx + Math.cos(ang) * 0.032 * S;
            const tipY = fy + bh;
            const tipZ = fz + Math.sin(ang) * 0.032 * S;

            const fStemGeo = makeTaperedTube([
                [fx, fy - 0.03 * S, fz],
                [fx + Math.cos(ang) * 0.014 * S, fy + bh * 0.55, fz + Math.sin(ang) * 0.014 * S],
                [tipX, tipY, tipZ]
            ], [0.008 * S, 0.007 * S, 0.006 * S], 7, 6);
            animGroup.add(makeMesh(`clover_blossom_stem_${bi}`, fStemGeo, matStem));

            const calyx = makeMesh(`clover_blossom_calyx_${bi}`, calyxGeo, matStem);
            calyx.position.set(tipX, tipY - 0.004 * S, tipZ);
            animGroup.add(calyx);

            const crown = markNamedPart(makeMesh(`clover_blossom_head_${bi}`, petalGeo, matBlossom));
            crown.position.set(tipX, tipY + 0.026 * S, tipZ);
            crown.scale.set(1.15, 1.05, 1.15);
            animGroup.add(crown);

            for (let pi = 0; pi < 4; pi++) {
                const pa = (pi / 4) * Math.PI * 2 + bi * 0.6;
                const puff = makeMesh(`clover_blossom_puff_${bi}_${pi + 1}`, petalGeo, pi % 2 === 0 ? matBlossomTip : matBlossom);
                puff.position.set(
                    tipX + Math.cos(pa) * 0.018 * S,
                    tipY + 0.019 * S,
                    tipZ + Math.sin(pa) * 0.018 * S
                );
                puff.scale.setScalar(0.72);
                animGroup.add(puff);
            }
        }
        calyxGeo.dispose();
        petalGeo.dispose();

        for (const [pi, ang, distFrac, rPebble, scX, scY, scZ] of [
            [1, 0.88, 0.72, 0.062 * S, 1.25, 0.62, 0.96],
            [2, 2.95, 0.76, 0.048 * S, 1.12, 0.68, 1.08],
            [3, 5.15, 0.74, 0.042 * S, 1.30, 0.58, 0.88]
        ]) {
            const px = Math.cos(ang) * L.rBase * distFrac;
            const pz = Math.sin(ang) * L.rBase * distFrac * 0.92;
            const py = evalMoundTopY(px, pz);
            const pebGeo = makeSmoothBlob(rPebble, {
                wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0,
                scaleX: scX, scaleY: scY, scaleZ: scZ, seed: 80 + pi
            });
            const pebble = makeMesh(`meadow_pebble_${pi}`, pebGeo, matPebble);
            if (pi === 1) markNamedPart(pebble);
            pebble.position.set(px, py - rPebble * scY * 0.22, pz);
            pebble.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
            animGroup.add(pebble);
        }

        const heroLift = 0.16;
        const bugReach = L.leafLen * heroLeafScale * 0.58;
        const bugX = heroApex[0] + Math.sin(heroLeafAz) * bugReach * Math.cos(heroLift);
        const bugY = heroApex[1] + bugReach * Math.sin(heroLift) + L.leafThick * heroLeafScale * 0.56;
        const bugZ = heroApex[2] + Math.cos(heroLeafAz) * bugReach * Math.cos(heroLift);

        const bugShell = markNamedPart(makeMesh('lucky_ladybug_shell', makeSmoothBlob(0.022 * S, {
            wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 0.68, scaleZ: 1.15, seed: 91
        }), matLadybug));
        bugShell.position.set(bugX, bugY + 0.008 * S, bugZ);
        bugShell.rotation.set(-heroLift * 0.6, heroLeafAz + 0.35, 0);
        animGroup.add(bugShell);

        const bugFwdX = Math.sin(heroLeafAz + 0.35);
        const bugFwdZ = Math.cos(heroLeafAz + 0.35);
        const bugHead = makeMesh('lucky_ladybug_head', makeSmoothBlob(0.011 * S, {
            wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.92, seed: 93
        }), matBugDark);
        bugHead.position.set(bugX + bugFwdX * 0.021 * S, bugY + 0.007 * S, bugZ + bugFwdZ * 0.021 * S);
        animGroup.add(bugHead);
    }

    addSocket('tile_center', animGroup, [0, L.mossCrownY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.soilCenterY, L.rBase * 0.92], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_clover_patch', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}