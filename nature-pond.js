// Asset: nature_pond | Pack: nature | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'nature_pond',
    name: 'Stylized Nature Pond',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_feature', 'nature_diorama', 'night_glow', 'equippable_sockets'],
    sceneTags: ['pond', 'water', 'nature', 'lilypad', 'koi', 'garden', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_jade', options: ['spring_jade', 'autumn_amber', 'lotus_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pondRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.4, max: 2.3, step: 0.15 },
        hasFootbridgeAndLantern: { type: 'boolean', group: 'structure', default: true },
        lilyDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Spring Jade Pond', values: { season: 'spring_jade', accentColor: '', pondRadius: 1.85, hasFootbridgeAndLantern: true, lilyDensity: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quiet Moss Pool', values: { season: 'spring_jade', accentColor: '', pondRadius: 1.4, hasFootbridgeAndLantern: false, lilyDensity: 1, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Autumn Pond', values: { season: 'autumn_amber', accentColor: '', pondRadius: 2.3, hasFootbridgeAndLantern: true, lilyDensity: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Twilight', values: { season: 'lotus_twilight', accentColor: '#FF9E2C', pondRadius: 1.85, hasFootbridgeAndLantern: true, lilyDensity: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Lotus Basin', values: { season: 'autumn_amber', accentColor: '#FF6B9D', pondRadius: 2.0, hasFootbridgeAndLantern: false, lilyDensity: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_footbridge', 'stone_garden_lantern', 'weeping_willow_tree', 'stepping_stone_path'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFlaredRoof, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_jade', 'autumn_amber', 'lotus_twilight'], 'spring_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pondRadius = clamp(options.pondRadius, 1.4, 2.3, 1.85);
    const hasFootbridgeAndLantern = options.hasFootbridgeAndLantern !== undefined ? Boolean(options.hasFootbridgeAndLantern) : true;
    const lilyDensity = clampInt(options.lilyDensity, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ season, accentColor, pondRadius, hasFootbridgeAndLantern, lilyDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        colorway: season, season
    });

    const PALETTES = {
        spring_jade: {
            grass: '#56A846', foliage: '#3B8C5A', lotus: '#FF7BA9', water: '#4EC4D6',
            earth: '#6E4B32', stone: '#7A828E', wood: '#9C6B3F', koi: '#F26430', glow: '#FF9E2C'
        },
        autumn_amber: {
            grass: '#9E8C3B', foliage: '#6D7F38', lotus: '#F2A359', water: '#469EB0',
            earth: '#62422B', stone: '#7E7A74', wood: '#80522D', koi: '#E84A27', glow: '#FFAE38'
        },
        lotus_twilight: {
            grass: '#3E7A56', foliage: '#2E6A5E', lotus: '#E882C4', water: '#3489A8',
            earth: '#523C34', stone: '#687382', wood: '#754F32', koi: '#F58536', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rEarth: pondRadius * S,
        rBasin: pondRadius * 0.68 * S,
        ovalX: 1.08,
        ovalZ: 0.94,
        earthH: 0.26 * S,
        bedY: 0.22 * S,
        waterY: 0.35 * S,
        rimTopY: 0.44 * S,
        hasFootbridgeAndLantern,
        lilyDensity
    });

    const matEarth = makeMat('mat_pond_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matBed = makeMat('mat_pond_bed', 'stone_mineral', { color: '#C6AE87', roughness: 0.88, metalness: 0.02 });
    const matGrass = makeMat('mat_pond_grass', 'primary_surface', { color: pal.grass, roughness: 0.82, metalness: 0.02, aoMode: 'warm' });
    const matWood = makeMat('mat_pond_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matFoliage = makeMat('mat_pond_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.56, metalness: 0.04 });
    const matReedHead = makeMat('mat_pond_reed_head', 'secondary_trim', { color: '#5A3820', roughness: 0.84, metalness: 0.02 });
    const matLotus = makeMat('mat_pond_lotus', 'cloth_accent', { color: pal.lotus, roughness: 0.44, metalness: 0.04 });
    const matKoi = makeMat('mat_pond_koi', 'organic_skin', { color: pal.koi, roughness: 0.36, metalness: 0.06 });
    const matKoiCream = makeMat('mat_pond_koi_cream', 'organic_skin', { color: '#FFF6E5', roughness: 0.38, metalness: 0.05 });
    const matFoam = makeMat('mat_pond_foam', 'secondary_trim', { color: '#EEF8FC', roughness: 0.32, metalness: 0.04 });
    const matIron = makeMat('mat_pond_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.76, depthWrite: false, renderOrder: 4
    });
    registerMaterialEffect(matWater, { scrollUV: [0.025, 0.018] });

    const matGlow = makeMat('mat_pond_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pond_grass) matByName.mat_pond_grass.color.set(p.grass);
        if (matByName.mat_pond_foliage) matByName.mat_pond_foliage.color.set(p.foliage);
        if (matByName.mat_pond_lotus) matByName.mat_pond_lotus.color.set(p.lotus);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pond_earth) matByName.mat_pond_earth.color.set(p.earth);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_pond_wood) matByName.mat_pond_wood.color.set(p.wood);
        if (matByName.mat_pond_koi) matByName.mat_pond_koi.color.set(p.koi);
        if (matByName.mat_pond_glow) {
            matByName.mat_pond_glow.color.set(g);
            setDayEmissive(matByName.mat_pond_glow, g, 0.20);
            setNightEmissive(matByName.mat_pond_glow, g, 1.55);
        }
    });

    const shoreXZ = (ang, rMeters) => [Math.cos(ang) * rMeters * L.ovalX, Math.sin(ang) * rMeters * L.ovalZ];
    const rimSeg = lodSeg(30, 18);

    const earthProfile = [
        [0, 0],
        [L.rEarth * 0.90, 0],
        [L.rEarth * 0.98, L.earthH * 0.35],
        [L.rEarth * 1.00, L.earthH * 0.78],
        [L.rEarth * 0.96, L.earthH],
        [0, L.earthH]
    ];
    const earthBase = markNamedPart(makeMesh(
        'pond_earth_base',
        makeLatheProfile(earthProfile, rimSeg, [L.ovalX, 1.0, L.ovalZ], 35),
        matEarth
    ));
    animGroup.add(earthBase);

    const grassProfile = [
        [0, L.bedY - 0.04 * S],
        [L.rBasin * 0.84, L.bedY - 0.02 * S],
        [L.rBasin * 0.96, L.waterY - 0.01 * S],
        [L.rBasin * 1.04, L.rimTopY - 0.01 * S],
        [L.rBasin + (L.rEarth - L.rBasin) * 0.45, L.rimTopY],
        [L.rEarth * 0.98, L.rimTopY - 0.04 * S],
        [L.rEarth * 1.02, L.earthH - 0.01 * S],
        [L.rEarth * 0.94, L.earthH - 0.05 * S],
        [0, L.earthH - 0.05 * S]
    ];
    const grassRim = markNamedPart(makeMesh(
        'pond_grass_rim',
        makeLatheProfile(grassProfile, rimSeg, [L.ovalX, 1.0, L.ovalZ], 32),
        matGrass
    ));
    animGroup.add(grassRim);

    const bedProfile = [
        [0, L.bedY - 0.03 * S],
        [L.rBasin * 0.90, L.bedY - 0.02 * S],
        [L.rBasin * 0.92, L.bedY + 0.015 * S],
        [L.rBasin * 0.72, L.bedY + 0.022 * S],
        [0, L.bedY + 0.018 * S]
    ];
    const bedFloor = markNamedPart(makeMesh(
        'pond_bed_floor',
        makeLatheProfile(bedProfile, lodSeg(24, 14), [L.ovalX, 1.0, L.ovalZ], 35),
        matBed
    ));
    animGroup.add(bedFloor);

    const waterProfile = [
        [0, L.waterY - 0.018 * S],
        [L.rBasin * 0.99, L.waterY - 0.018 * S],
        [L.rBasin * 1.00, L.waterY],
        [L.rBasin * 0.94, L.waterY + 0.005 * S],
        [0, L.waterY + 0.004 * S]
    ];
    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        makeLatheProfile(waterProfile, rimSeg, [L.ovalX, 1.0, L.ovalZ], 35),
        matWater,
        false
    ));
    animGroup.add(waterSurface);

    const rippleDecalMat = makeCanvasDecal('mat_pond_caustics', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        for (let k = 0; k < 5; k++) {
            const rad = w * (0.14 + k * 0.075);
            ctx2d.strokeStyle = k % 2 === 0 ? 'rgba(235, 252, 255, 0.34)' : 'rgba(180, 238, 248, 0.22)';
            ctx2d.lineWidth = Math.max(3, w * 0.012);
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(154, 128, 92, 0.28)';
        for (let p = 0; p < 18; p++) {
            const a = (p / 18) * Math.PI * 2 + 0.3;
            const d = w * (0.12 + ((p * 37) % 100) / 320);
            ctx2d.beginPath();
            ctx2d.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, w * 0.022, w * 0.015, a, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.45, metalness: 0.02 });
    mountSurfaceDecal('pond_caustics_decal', bedFloor, rippleDecalMat, [L.rBasin * 1.62, L.rBasin * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const wfAng = -Math.PI * 0.28;
    const [wfX, wfZ] = shoreXZ(wfAng, L.rBasin + (L.rEarth - L.rBasin) * 0.46);
    const wfRockGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.18 * S, 0.36 * S, -0.10 * S], r: 0.28 * S },
        { op: 'add', pos: [-0.22 * S, 0.16 * S, 0.06 * S], r: 0.24 * S },
        { op: 'add', pos: [0.06 * S, 0.56 * S, -0.14 * S], r: 0.22 * S },
        { op: 'sub', pos: [-0.08 * S, 0.44 * S, 0.16 * S], r: 0.16 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 17 }));
    const wfRock = markNamedPart(makeMesh('pond_waterfall_rockery', wfRockGeo, matStone));
    wfRock.position.set(wfX, L.rimTopY - 0.08 * S, wfZ);
    wfRock.rotation.y = -wfAng - Math.PI * 0.5;
    animGroup.add(wfRock);

    const [spoutX, spoutZ] = shoreXZ(wfAng, L.rBasin + (L.rEarth - L.rBasin) * 0.28);
    const [splashX, splashZ] = shoreXZ(wfAng, L.rBasin * 0.84);
    const wfStreamGeo = makeTaperedTube([
        [spoutX, L.rimTopY + 0.34 * S, spoutZ],
        [(spoutX + splashX) * 0.52, L.rimTopY + 0.24 * S, (spoutZ + splashZ) * 0.52],
        [splashX * 0.96 + spoutX * 0.04, L.waterY + 0.10 * S, splashZ * 0.96 + spoutZ * 0.04],
        [splashX, L.waterY - 0.04 * S, splashZ]
    ], [0.09 * S, 0.11 * S, 0.13 * S, 0.15 * S], lodSeg(12, 8), lodSeg(10, 6), {
        profile: 'ribbon', aspect: 0.34, normalHint: [0, 1, 0]
    });
    const wfStream = markNamedPart(makeMesh('pond_waterfall_stream', wfStreamGeo, matWater, false));
    animGroup.add(wfStream);

    const foamGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.2 });
    for (let fi = 0; fi < 3; fi++) {
        const fAng = wfAng + (fi - 1) * 0.18;
        const [fx, fz] = shoreXZ(fAng, L.rBasin * (0.80 + (fi === 1 ? -0.05 : 0.03)));
        const foam = makeMesh(`pond_waterfall_foam_${fi + 1}`, foamGeo, matFoam, false);
        foam.position.set(fx, L.waterY + 0.008 * S, fz);
        foam.scale.setScalar(fi === 1 ? 1.15 : 0.82);
        animGroup.add(foam);
    }
    foamGeo.dispose();

    const boulderConfigs = [
        [0.02 * Math.PI, 1.04, 0.22, 1.25, 0.72, 1.05],
        [0.14 * Math.PI, 1.08, 0.16, 1.15, 0.65, 0.95],
        [-0.08 * Math.PI, 1.06, 0.25, 1.30, 0.78, 1.10],
        [-0.48 * Math.PI, 1.05, 0.24, 1.35, 0.74, 1.00],
        [-0.60 * Math.PI, 1.10, 0.17, 1.10, 0.68, 1.05],
        [-0.88 * Math.PI, 1.04, 0.23, 1.28, 0.76, 1.05],
        [0.94 * Math.PI, 1.08, 0.18, 1.18, 0.66, 0.98],
        [0.34 * Math.PI, 1.06, 0.15, 1.20, 0.62, 1.02]
    ];
    for (const [bi, cfg] of boulderConfigs.entries()) {
        const [bAng, rMul, rad, sx, sy, sz] = cfg;
        const [bx, bz] = shoreXZ(bAng, Math.min(L.rBasin * rMul, L.rEarth * 0.84));
        const bGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rad * S, {
            wSeg: 10, hSeg: 8, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + bi * 7
        }));
        const rock = makeMesh(`pond_boulder_${bi + 1}`, bGeo, matStone);
        rock.position.set(bx, L.rimTopY + rad * sy * 0.34 * S, bz);
        rock.rotation.set((rand() - 0.5) * 0.10, bAng + (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.10);
        animGroup.add(rock);
    }

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.15 });
    for (const [mi, mAng] of [0.18 * Math.PI, -0.54 * Math.PI, -0.92 * Math.PI].entries()) {
        const [mx, mz] = shoreXZ(mAng, L.rBasin + (L.rEarth - L.rBasin) * 0.56);
        const moss = makeMesh(`pond_moss_mound_${mi + 1}`, mossGeo, matFoliage);
        moss.position.set(mx, L.rimTopY + 0.03 * S, mz);
        moss.rotation.y = mAng;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const stepStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.09 * S, 0.28 * S, 0.038 * S, 2, 2.4));
    for (const [si, sAng, rStep] of [
        [1, 0.46 * Math.PI, L.rBasin + (L.rEarth - L.rBasin) * 0.42],
        [2, 0.54 * Math.PI, L.rBasin + (L.rEarth - L.rBasin) * 0.56],
        [3, 0.61 * Math.PI, L.rBasin + (L.rEarth - L.rBasin) * 0.44]
    ]) {
        const [sx, sz] = shoreXZ(sAng, rStep);
        const step = makeMesh(`pond_stepping_stone_${si}`, stepStoneGeo, matStone);
        step.position.set(sx, L.rimTopY + 0.015 * S, sz);
        step.rotation.y = -sAng + Math.PI * 0.5 + (rand() - 0.5) * 0.18;
        animGroup.add(step);
    }
    stepStoneGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1 });
    for (let pi = 0; pi < 6; pi++) {
        const pAng = (pi / 6) * Math.PI * 2 + 0.42;
        const [px, pz] = shoreXZ(pAng, L.rBasin * (0.28 + (pi % 3) * 0.16));
        const peb = makeMesh(`pond_bed_pebble_${pi + 1}`, pebbleGeo, matStone);
        peb.position.set(px, L.bedY + 0.018 * S, pz);
        peb.rotation.y = pAng;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const lilyPts = [];
    const lilySeg = 14;
    for (let k = 0; k <= lilySeg; k++) {
        const a = 0.24 + (k / lilySeg) * (Math.PI * 2 - 0.48);
        lilyPts.push([Math.cos(a) * 0.18 * S, Math.sin(a) * 0.18 * S]);
    }
    lilyPts.push([0, 0]);
    const lilyGeo = makeBeveledExtrude(lilyPts, 0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S });
    const petalGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.55, scaleY: 1.25, scaleZ: 0.38 });
    const stamenGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

    const allLilySlots = [
        [0.18 * Math.PI, 0.46, 1.05, true],
        [-0.78 * Math.PI, 0.42, 0.92, false],
        [0.44 * Math.PI, 0.52, 0.86, false],
        [-0.58 * Math.PI, 0.54, 1.08, true],
        [0.06 * Math.PI, 0.58, 0.82, false],
        [0.88 * Math.PI, 0.48, 0.95, false],
        [-0.08 * Math.PI, 0.36, 0.96, true],
        [0.32 * Math.PI, 0.34, 0.80, false],
        [-0.96 * Math.PI, 0.56, 0.88, false]
    ];
    const activeLilies = allLilySlots.slice(0, lilyDensity * 3);
    for (const [li, slot] of activeLilies.entries()) {
        const [lAng, rFrac, lScale, hasLotus] = slot;
        const [lx, lz] = shoreXZ(lAng, L.rBasin * rFrac);
        const pad = makeMesh(`pond_lilypad_${li + 1}`, lilyGeo, matFoliage);
        pad.position.set(lx, L.waterY + 0.004 * S, lz);
        pad.scale.set(lScale, 1.0, lScale);
        pad.rotation.y = lAng * 1.7 + li * 0.9;
        animGroup.add(pad);

        if (hasLotus) {
            const lotusGrp = makeGroup(`pond_lotus_${li + 1}`);
            lotusGrp.position.set(lx, L.waterY + 0.016 * S, lz);
            for (let p = 0; p < 6; p++) {
                const pa = (p / 6) * Math.PI * 2;
                const petal = makeMesh(`pond_lotus_${li + 1}_petal_${p + 1}`, petalGeo, matLotus);
                petal.position.set(Math.cos(pa) * 0.042 * S, 0.028 * S, Math.sin(pa) * 0.042 * S);
                petal.rotation.set(0, -pa + Math.PI * 0.5, 0);
                petal.rotateX(0.46);
                lotusGrp.add(petal);
            }
            const core = makeMesh(`pond_lotus_${li + 1}_stamen`, stamenGeo, matGlow, false);
            core.position.set(0, 0.032 * S, 0);
            lotusGrp.add(core);
            animGroup.add(lotusGrp);
        }
    }
    lilyGeo.dispose(); petalGeo.dispose(); stamenGeo.dispose();

    const koiSlots = [
        [0.62 * Math.PI, 0.24, 0.25, true],
        [-0.38 * Math.PI, 0.22, -2.1, false],
        [0.10 * Math.PI, 0.20, 1.85, true]
    ].slice(0, lilyDensity >= 3 ? 3 : 2);
    const koiTailGeo = makeBeveledExtrude([[0, 0], [-0.08 * S, 0.05 * S], [-0.07 * S, -0.05 * S]], 0.014 * S, 0.003 * S, { axis: 'y' });
    for (const [ki, kSlot] of koiSlots.entries()) {
        const [kAng, kFrac, kYaw, isOrange] = kSlot;
        const [kx, kz] = shoreXZ(kAng, L.rBasin * kFrac);
        const koiGrp = makeGroup(`pond_koi_${ki + 1}`);
        koiGrp.position.set(kx, L.waterY - 0.016 * S, kz);
        koiGrp.rotation.y = kYaw;
        const bodyGeo = makeTaperedTube([
            [0.13 * S, 0, 0],
            [0.04 * S, 0.005 * S, 0.015 * S],
            [-0.06 * S, 0.002 * S, -0.012 * S],
            [-0.14 * S, 0, 0.006 * S]
        ], [0.026 * S, 0.044 * S, 0.030 * S, 0.012 * S], 10, 8, { profile: 'round', aspect: 0.78 });
        const body = makeMesh(`pond_koi_body_${ki + 1}`, bodyGeo, isOrange ? matKoi : matKoiCream);
        const tail = makeMesh(`pond_koi_tail_${ki + 1}`, koiTailGeo, isOrange ? matKoiCream : matKoi);
        tail.position.set(-0.13 * S, 0, 0.006 * S);
        koiGrp.add(body, tail);
        animGroup.add(koiGrp);
    }
    koiTailGeo.dispose();

    const cattailHeadGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.015 * S], [0.024 * S, 0.095 * S], [0.016 * S, 0.12 * S], [0, 0.13 * S]
    ], 8);
    const reedClusters = [
        [0.06 * Math.PI, 4],
        [-0.56 * Math.PI, 3]
    ];
    for (const [ci, cl] of reedClusters.entries()) {
        const [cAng, count] = cl;
        for (let ri = 0; ri < count; ri++) {
            const rAng = cAng + (ri - (count - 1) * 0.5) * 0.07;
            const [rx, rz] = shoreXZ(rAng, L.rBasin + (L.rEarth - L.rBasin) * (0.34 + (ri % 2) * 0.16));
            const hReed = (0.48 + (ri % 3) * 0.12) * S;
            const leanX = Math.cos(rAng) * 0.08 * S;
            const leanZ = Math.sin(rAng) * 0.08 * S;
            const stalkGeo = makeTaperedTube([
                [0, -0.05 * S, 0],
                [leanX * 0.4, hReed * 0.55, leanZ * 0.4],
                [leanX, hReed, leanZ]
            ], [0.014 * S, 0.011 * S, 0.007 * S], 6, 6);
            const stalk = makeMesh(`pond_reed_${ci + 1}_${ri + 1}`, stalkGeo, matFoliage);
            stalk.position.set(rx, L.rimTopY, rz);
            animGroup.add(stalk);
            if (ri % 2 === 0) {
                const head = makeMesh(`pond_cattail_${ci + 1}_${ri + 1}`, cattailHeadGeo, matReedHead);
                head.position.set(rx + leanX * 0.86, L.rimTopY + hReed * 0.74, rz + leanZ * 0.86);
                animGroup.add(head);
            }
        }
    }
    cattailHeadGeo.dispose();

    const bushGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.86, scaleZ: 1.15 });
    for (const [bi, bAng] of [-0.14 * Math.PI, -0.40 * Math.PI, 0.24 * Math.PI].entries()) {
        const [bx, bz] = shoreXZ(bAng, L.rBasin + (L.rEarth - L.rBasin) * 0.58);
        const bush = makeMesh(`pond_bank_shrub_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, L.rimTopY + 0.10 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const propColliders = [wfRock];

    if (hasFootbridgeAndLantern) {
        const pierAng = 0.76 * Math.PI;
        const [pierAnchorX, pierAnchorZ] = shoreXZ(pierAng, L.rBasin + (L.rEarth - L.rBasin) * 0.22);
        const pierGrp = markNamedPart(makeGroup('pond_wood_pier'));
        pierGrp.position.set(pierAnchorX, 0, pierAnchorZ);
        pierGrp.rotation.y = Math.atan2(-pierAnchorX, -pierAnchorZ);

        const pierW = 0.68 * S, pierLen = 0.78 * S, deckY = L.rimTopY + 0.06 * S;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, deckY - L.bedY + 0.12 * S, 0.085 * S, 0.018 * S, 1, 2.5));
        for (const px of [-pierW * 0.42, pierW * 0.42]) {
            for (const pz of [-0.12 * S, pierLen * 0.62]) {
                const post = makeMesh(`pier_piling_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, postGeo, matWood);
                post.position.set(px, (deckY + L.bedY) * 0.5 - 0.02 * S, pz);
                pierGrp.add(post);
            }
        }
        postGeo.dispose();

        for (const sx of [-pierW * 0.36, pierW * 0.36]) {
            const beam = makeMesh(`pier_stringer_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.07 * S, 0.075 * S, pierLen, 0.015 * S, 1, 2.5), matWood);
            beam.position.set(sx, deckY - 0.045 * S, pierLen * 0.24);
            pierGrp.add(beam);
        }

        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW + 0.06 * S, 0.048 * S, 0.135 * S, 0.012 * S, 1, 2.5));
        for (let pk = 0; pk < 5; pk++) {
            const plank = makeMesh(`pier_plank_${pk + 1}`, plankGeo, matWood);
            plank.position.set(0, deckY + 0.014 * S, -0.14 * S + pk * 0.155 * S);
            plank.rotation.z = (rand() - 0.5) * 0.03;
            pierGrp.add(plank);
        }
        plankGeo.dispose();

        const bollardGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.046 * S, 0.14 * S], [0.058 * S, 0.16 * S], [0.042 * S, 0.19 * S], [0, 0.19 * S]
        ], 10);
        const bollard = makeMesh('pier_bollard', bollardGeo, matWood);
        bollard.position.set(pierW * 0.38, deckY + 0.02 * S, pierLen * 0.60);
        const clampBar = makeMesh('pier_iron_strap', makeRoundedBox(pierW + 0.09 * S, 0.024 * S, 0.04 * S, 0.006 * S, 1, 2.5), matIron);
        clampBar.position.set(0, deckY - 0.045 * S, pierLen * 0.62);
        pierGrp.add(bollard, clampBar);
        bollardGeo.dispose();
        animGroup.add(pierGrp);
        propColliders.push(pierGrp);

        const lanAng = -0.74 * Math.PI;
        const [lanX, lanZ] = shoreXZ(lanAng, L.rBasin + (L.rEarth - L.rBasin) * 0.44);
        const lanGrp = markNamedPart(makeGroup('pond_stone_lantern'));
        lanGrp.position.set(lanX, L.rimTopY - 0.03 * S, lanZ);
        lanGrp.rotation.y = Math.atan2(-lanX, -lanZ);

        const lanBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.4)), matStone);
        lanBase.position.set(0, 0.06 * S, 0);
        const lanShaft = makeMesh('lantern_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.36 * S, 0.22 * S, 0.026 * S, 2, 2.4, 0.88)), matStone);
        lanShaft.position.set(0, 0.28 * S, 0);
        const lanPlinth = makeMesh('lantern_firebox_floor', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.08 * S, 0.34 * S, 0.024 * S, 2, 2.4)), matStone);
        lanPlinth.position.set(0, 0.48 * S, 0);
        lanGrp.add(lanBase, lanShaft, lanPlinth);

        const pillarGeo = makeRoundedBox(0.048 * S, 0.24 * S, 0.048 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-0.115 * S, 0.115 * S]) {
            for (const sz of [-0.115 * S, 0.115 * S]) {
                const pil = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStone);
                pil.position.set(sx, 0.62 * S, sz);
                lanGrp.add(pil);
            }
        }
        pillarGeo.dispose();

        const lanCore = markNamedPart(makeMesh('lantern_glow_core', makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matGlow, false));
        lanCore.position.set(0, 0.62 * S, 0);
        const lanRoof = makeMesh('lantern_flared_cap', makeFlaredRoof(0.52 * S, 0.22 * S, 0.52 * S, 0.055 * S, 0.03 * S, { ridgeAxis: 'x' }), matStone);
        lanRoof.position.set(0, 0.72 * S, 0);
        const finialGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0.01 * S], [0.045 * S, 0.06 * S], [0.022 * S, 0.11 * S], [0, 0.14 * S]
        ], 10);
        const lanFinial = makeMesh('lantern_finial', finialGeo, matStone);
        lanFinial.position.set(0, 0.92 * S, 0);
        lanGrp.add(lanCore, lanRoof, lanFinial);
        finialGeo.dispose();

        const crestMat = makeCanvasDecal('mat_lantern_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.stone, primaryColor: '#E5C67E', accentColor: pal.foliage });
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.08 });
        mountSurfaceDecal('lantern_pedestal_crest', lanShaft, crestMat, [0.14 * S, 0.14 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: lanGrp
        });

        animGroup.add(lanGrp);
        propColliders.push(lanGrp);

        makeStrutBetween('pier_shore_brace', [pierAnchorX, L.rimTopY - 0.02 * S, pierAnchorZ], [pierAnchorX * 0.92, L.rimTopY + 0.04 * S, pierAnchorZ * 0.92], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        addSocket('top_stack', pierGrp, [0, deckY + 0.038 * S, pierLen * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('front_entry', animGroup, [0, L.rimTopY + 0.02 * S, L.rEarth * L.ovalZ * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.waterY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([earthBase, grassRim], { name: 'col_pond_basin', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(propColliders, { name: 'col_pond_features', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}