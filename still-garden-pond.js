// Asset: still_garden_pond | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'still_garden_pond',
    name: 'Still Garden Pond',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['static_diorama', 'night_lantern', 'water_feature', 'equippable_sockets'],
    sceneTags: ['pond', 'garden', 'water', 'nature', 'koi', 'lilypad', 'lantern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_jade', options: ['spring_jade', 'autumn_maple', 'moonlit_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pondWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        hasStoneLantern: { type: 'boolean', group: 'structure', default: true },
        hasBridgeAndReeds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Jade Pond', values: { season: 'spring_jade', accentColor: '', pondWidth: 3.4, hasStoneLantern: true, hasBridgeAndReeds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Zen Basin', values: { season: 'spring_jade', accentColor: '', pondWidth: 2.8, hasStoneLantern: false, hasBridgeAndReeds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Pond', values: { season: 'autumn_maple', accentColor: '', pondWidth: 4.0, hasStoneLantern: true, hasBridgeAndReeds: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Pond', values: { season: 'moonlit_lotus', accentColor: '#FF9E2C', pondWidth: 3.4, hasStoneLantern: true, hasBridgeAndReeds: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Reed Deck Sanctuary', values: { season: 'autumn_maple', accentColor: '#FF8A80', pondWidth: 3.7, hasStoneLantern: false, hasBridgeAndReeds: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_garden_lantern', 'arched_timber_footbridge', 'weeping_willow_tree', 'zen_bamboo_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeImplicitBlob, makeGroundFoliageClump, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_jade', 'autumn_maple', 'moonlit_lotus'], 'spring_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pondWidth = clamp(options.pondWidth, 2.8, 4.0, 3.4);
    const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
    const hasBridgeAndReeds = options.hasBridgeAndReeds !== undefined ? Boolean(options.hasBridgeAndReeds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, pondWidth, hasStoneLantern, hasBridgeAndReeds, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        spring_jade: { earth: '#6D4E37', turf: '#56A846', moss: '#4A824E', stone: '#7C8591', water: '#46B3AD', lily: '#3B8C5A', lotus: '#FF8A80', glow: '#FF9E2C' },
        autumn_maple: { earth: '#644631', turf: '#7E943F', moss: '#65753C', stone: '#787E86', water: '#4D9CA3', lily: '#558547', lotus: '#F2A359', glow: '#FF8C2E' },
        moonlit_lotus: { earth: '#4E3F3B', turf: '#3D7554', moss: '#35614C', stone: '#687382', water: '#2F7D96', lily: '#2D6B52', lotus: '#F7C9DA', glow: '#FF9E2C' }
    };
    const pal = PALETTES[season] || PALETTES.spring_jade;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lotusHex = resolveHex(accentColor, pal.lotus);

    const plinthW = (pondWidth + 0.44) * S;
    const plinthD = (pondWidth * 0.82 + 0.44) * S;
    const plinthH = 0.22 * S;
    const basinW = pondWidth * S;
    const basinD = pondWidth * 0.82 * S;
    const basinH = 0.28 * S;
    const rimBorder = 0.44 * S;
    const basinDepth = 0.20 * S;
    const basinBotY = plinthH - 0.02 * S;
    const basinTopY = basinBotY + basinH;
    const waterW = basinW - rimBorder * 2 + 0.04 * S;
    const waterD = basinD - rimBorder * 2 + 0.04 * S;
    const waterY = basinTopY - 0.065 * S;
    const bedY = basinTopY - basinDepth + 0.014 * S;

    const L = strictLayout({
        S, plinthW, plinthD, plinthH,
        basinW, basinD, basinH, rimBorder, basinDepth,
        basinBotY, basinTopY, waterW, waterD, waterY, bedY,
        waterHalfW: waterW * 0.5, waterHalfD: waterD * 0.5,
        rimMidX: basinW * 0.5 - rimBorder * 0.52,
        rimMidZ: basinD * 0.5 - rimBorder * 0.52,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matEarth = makeMat('mat_pond_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02 });
    const matTurf = makeMat('mat_pond_turf', 'primary_surface', { color: pal.turf, roughness: 0.84, metalness: 0.02 });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matMossStone = makeMat('mat_pond_moss_stone', 'secondary_trim', { color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'stone' });
    const matPebbleBed = makeMat('mat_pond_pebble_bed', 'stone_mineral', { color: '#5D666E', roughness: 0.80, metalness: 0.02 });
    const matWood = makeMat('mat_pond_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.03 });
    const matDarkWood = makeMat('mat_pond_dark_wood', 'wood_natural', { color: '#6E4726', roughness: 0.76, metalness: 0.02 });
    const matBamboo = makeMat('mat_pond_bamboo', 'wood_natural', { color: '#79A64B', roughness: 0.48, metalness: 0.04 });
    const matLily = makeMat('mat_pond_lily', 'primary_surface', { color: pal.lily, roughness: 0.42, metalness: 0.04 });
    const matLotus = makeMat('mat_pond_lotus', 'cloth_accent', { color: lotusHex, roughness: 0.36, metalness: 0.05 });
    const matStamen = makeMat('mat_pond_stamen', 'secondary_trim', { color: '#F5C94C', roughness: 0.44, metalness: 0.06 });
    const matKoiOrange = makeMat('mat_pond_koi_orange', 'organic_skin', { color: '#F06A2B', roughness: 0.24, metalness: 0.08 });
    const matKoiCream = makeMat('mat_pond_koi_cream', 'organic_skin', { color: '#FFF6E5', roughness: 0.24, metalness: 0.06 });
    const matBrass = makeMat('mat_pond_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.72, depthWrite: false, renderOrder: 4
    });
    const matLanternGlow = makeMat('mat_pond_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: '#2E6F40', tipColor: pal.turf });
    const matGrassTuft = makeMat('mat_pond_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    const rippleDecalMat = makeCanvasDecal('mat_pond_ripple_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        for (const [rad, alpha, lw] of [[w * 0.16, 0.52, 5], [w * 0.28, 0.34, 4], [w * 0.41, 0.20, 3]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.strokeStyle = `rgba(235, 252, 255, ${alpha})`;
            ctx2d.lineWidth = lw;
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.12, metalness: 0.12, renderOrder: 5 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_jade;
        const g = rHex(applied.accentColor, p.glow);
        const lt = rHex(applied.accentColor, p.lotus);
        if (matByName.mat_pond_earth) matByName.mat_pond_earth.color.set(p.earth);
        if (matByName.mat_pond_turf) matByName.mat_pond_turf.color.set(p.turf);
        if (matByName.mat_pond_moss_stone) matByName.mat_pond_moss_stone.color.set(p.moss);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pond_lily) matByName.mat_pond_lily.color.set(p.lily);
        if (matByName.mat_pond_lotus) matByName.mat_pond_lotus.color.set(lt);
        if (matByName.mat_pond_lantern_glow) {
            matByName.mat_pond_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pond_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_pond_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Base: Earth Plinth + Recessed Turf Basin + Pebble Bed + Still Water
    const earthPlinth = markNamedPart(makeMesh('pond_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, L.smoothness), matEarth));
    earthPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(earthPlinth);

    const turfBasin = markNamedPart(makeMesh('pond_turf_basin', makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.rimBorder, L.basinDepth, 0.045 * S, { upAxis: '+y' }), matTurf));
    turfBasin.position.set(0, L.basinBotY + L.basinH * 0.5, 0);
    animGroup.add(turfBasin);

    const bedSlab = makeMesh('pond_pebble_bed', makeRoundedBox(L.waterW - 0.06 * S, 0.028 * S, L.waterD - 0.06 * S, 0.01 * S, 1, 2.5), matPebbleBed);
    bedSlab.position.set(0, L.bedY, 0);
    animGroup.add(bedSlab);

    const waterSurface = markNamedPart(makeMesh('water_surface', makeRoundedBox(L.waterW, 0.022 * S, L.waterD, 0.008 * S, 2, 2.5), matWater, false));
    waterSurface.position.set(0, L.waterY, 0);
    animGroup.add(waterSurface);

    mountSurfaceDecal('pond_water_ripples', waterSurface, rippleDecalMat, [0.76 * S, 0.76 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [-0.24 * S, 0.14 * S], parent: animGroup
    });

    // 2. Submerged River Pebbles & Two Stylized Koi Fish
    const subPebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.05 });
    const subPebbleSpecs = [
        [-0.42, -0.22, 0.85, 0.3], [0.35, 0.28, 1.05, 1.1], [-0.12, 0.36, 0.75, 2.0],
        [0.48, -0.28, 0.92, -0.6], [0.04, -0.34, 0.80, 0.9]
    ];
    for (let i = 0; i < subPebbleSpecs.length; i++) {
        const [fx, fz, sc, ry] = subPebbleSpecs[i];
        const peb = makeMesh(`pond_sub_pebble_${i + 1}`, subPebbleGeo, i % 2 === 0 ? matStone : matPebbleBed);
        peb.position.set(fx * L.waterHalfW, L.bedY + 0.026 * S, fz * L.waterHalfD);
        peb.scale.setScalar(sc);
        peb.rotation.y = ry;
        animGroup.add(peb);
    }
    subPebbleGeo.dispose();

    const koiBodyGeo = makeLatheProfile([
        [0, -0.17 * S], [0.022 * S, -0.14 * S], [0.056 * S, -0.04 * S],
        [0.064 * S, 0.05 * S], [0.048 * S, 0.12 * S], [0.018 * S, 0.155 * S], [0, 0.165 * S]
    ], 10, [0.78, 1.0, 0.62]);
    const koiTailGeo = makeBeveledExtrude([[0, 0], [-0.075 * S, 0.048 * S], [-0.055 * S, 0], [-0.075 * S, -0.048 * S]], 0.012 * S, 0.003 * S, { axis: 'y' });
    const koiConfigs = [
        { name: 'pond_koi_1', x: -0.22 * L.waterHalfW, z: 0.16 * L.waterHalfD, ry: 0.62, mat: matKoiOrange, tailMat: matKoiCream },
        { name: 'pond_koi_2', x: 0.28 * L.waterHalfW, z: -0.10 * L.waterHalfD, ry: -2.15, mat: matKoiCream, tailMat: matKoiOrange }
    ];
    for (const kc of koiConfigs) {
        const koiGrp = makeGroup(kc.name);
        koiGrp.position.set(kc.x, L.waterY - 0.055 * S, kc.z);
        koiGrp.rotation.y = kc.ry;
        const body = makeMesh(`${kc.name}_body`, koiBodyGeo, kc.mat);
        body.rotation.x = Math.PI * 0.5;
        const tail = makeMesh(`${kc.name}_tail`, koiTailGeo, kc.tailMat);
        tail.position.set(0, 0, -0.15 * S);
        tail.rotation.y = Math.PI * 0.5;
        koiGrp.add(body, tail);
        animGroup.add(koiGrp);
    }
    koiBodyGeo.dispose();
    koiTailGeo.dispose();

    // 3. Floating Lily Pads & Sculpted Lotus Blossoms
    const lilyPts = [];
    const rPad = 0.22 * S;
    for (let k = 0; k <= 14; k++) {
        const a = 0.28 + (k / 14) * (Math.PI * 2 - 0.56);
        lilyPts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
    }
    lilyPts.push([0, 0]);
    const lilyGeo = makeBeveledExtrude(lilyPts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.012 * S });

    const petalGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.62, scaleY: 0.42, scaleZ: 1.35 });
    const stamenGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

    const lilyPlacements = [
        { x: 0.42 * L.waterHalfW, z: 0.34 * L.waterHalfD, sc: 1.05, ry: 0.4, hasLotus: true },
        { x: -0.46 * L.waterHalfW, z: -0.28 * L.waterHalfD, sc: 0.96, ry: 2.3, hasLotus: true },
        { x: 0.14 * L.waterHalfW, z: 0.48 * L.waterHalfD, sc: 0.80, ry: -1.1, hasLotus: false },
        { x: -0.18 * L.waterHalfW, z: -0.44 * L.waterHalfD, sc: 0.84, ry: 1.5, hasLotus: false },
        { x: 0.52 * L.waterHalfW, z: -0.18 * L.waterHalfD, sc: 0.74, ry: -0.5, hasLotus: false }
    ];
    for (let i = 0; i < lilyPlacements.length; i++) {
        const lp = lilyPlacements[i];
        const pad = markNamedPart(makeMesh(`pond_lilypad_${i + 1}`, lilyGeo, matLily));
        pad.position.set(lp.x, L.waterY + 0.014 * S, lp.z);
        pad.scale.set(lp.sc, 1, lp.sc);
        pad.rotation.y = lp.ry;
        animGroup.add(pad);

        if (lp.hasLotus) {
            const lotusGrp = makeGroup(`pond_lotus_${i + 1}`);
            lotusGrp.position.set(lp.x, L.waterY + 0.032 * S, lp.z);
            const stamen = makeMesh(`pond_lotus_core_${i + 1}`, stamenGeo, matStamen);
            stamen.position.set(0, 0.022 * S, 0);
            lotusGrp.add(stamen);
            for (let p = 0; p < 6; p++) {
                const ang = (p / 6) * Math.PI * 2 + i * 0.4;
                const petal = makeMesh(`pond_lotus_petal_${i + 1}_${p + 1}`, petalGeo, matLotus);
                petal.position.set(Math.sin(ang) * 0.056 * S, 0.020 * S, Math.cos(ang) * 0.056 * S);
                petal.rotation.set(-0.34, ang, 0);
                lotusGrp.add(petal);
            }
            animGroup.add(lotusGrp);
        }
    }
    lilyGeo.dispose();
    petalGeo.dispose();
    stamenGeo.dispose();

    // 4. Sculpted Shoreline Boulders (Chiseled Hero Rock + Smooth River Boulders)
    const heroRockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], r: 0.28 * S },
        { op: 'add', pos: [0.22 * S, 0.10 * S, 0.08 * S], r: 0.19 * S },
        { op: 'add', pos: [-0.20 * S, 0.12 * S, -0.06 * S], r: 0.21 * S },
        { op: 'add', pos: [0.04 * S, 0.34 * S, -0.04 * S], r: 0.17 * S },
        { op: 'sub', pos: [0.06 * S, 0.20 * S, 0.24 * S], r: 0.11 * S }
    ], { resolution: 18, blend: 0.12 * S, noiseAmp: 0.022, noiseFreq: 3.4, seed: 17 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroRockRaw), 0.09);
    const heroRock = markNamedPart(makeMesh('pond_hero_rock_cluster', heroRockGeo, matMossStone));
    heroRock.position.set(-L.rimMidX * 0.42, L.basinTopY - 0.05 * S, -L.rimMidZ * 0.96);
    heroRock.rotation.y = 0.28;
    animGroup.add(heroRock);

    const boulderGeoA = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.32, scaleY: 0.72, scaleZ: 1.08 });
    const boulderGeoB = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.25 });
    const rimBoulders = [
        [L.rimMidX * 0.94, L.rimMidZ * 0.46, 1.05, 0.4, true],
        [L.rimMidX * 0.88, -L.rimMidZ * 0.08, 0.82, 1.3, false],
        [-L.rimMidX * 0.94, -L.rimMidZ * 0.42, 1.12, -0.7, true],
        [-L.rimMidX * 0.92, L.rimMidZ * 0.22, 0.88, 2.1, false],
        [L.rimMidX * 0.28, -L.rimMidZ * 0.96, 0.94, 0.8, false],
        [-L.rimMidX * 0.56, L.rimMidZ * 0.94, 0.78, -1.4, true],
        [L.rimMidX * 0.64, L.rimMidZ * 0.88, 0.86, 0.2, false]
    ];
    for (let i = 0; i < rimBoulders.length; i++) {
        const [bx, bz, sc, ry, useA] = rimBoulders[i];
        const rock = makeMesh(`pond_shore_boulder_${i + 1}`, useA ? boulderGeoA : boulderGeoB, i % 3 === 0 ? matMossStone : matStone);
        rock.position.set(bx, L.basinTopY + 0.03 * S, bz);
        rock.scale.setScalar(sc);
        rock.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }
    boulderGeoA.dispose();
    boulderGeoB.dispose();

    // 5. Front Stepping Stones & Grounded Grass Tufts
    const stepGeo = makeRoundedBox(0.38 * S, 0.075 * S, 0.28 * S, 0.032 * S, 2, 2.2);
    const stepCoords = [
        [-0.22 * S, L.rimMidZ * 0.96, 0.08],
        [0.24 * S, L.rimMidZ * 0.92, -0.12]
    ];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz, ry] = stepCoords[i];
        const st = markNamedPart(makeMesh(`pond_step_stone_${i + 1}`, stepGeo, matStone));
        st.position.set(sx, L.basinTopY + 0.012 * S, sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const tuftPositions = [
        [L.rimMidX * 0.96, L.rimMidZ * 0.78],
        [-L.rimMidX * 0.84, L.rimMidZ * 0.86],
        [L.rimMidX * 0.08, -L.rimMidZ * 0.95],
        [-L.rimMidX * 0.95, -L.rimMidZ * 0.06]
    ];
    for (let i = 0; i < tuftPositions.length; i++) {
        const [tx, tz] = tuftPositions[i];
        const tuft = makeGroundFoliageClump(`pond_grass_tuft_${i + 1}`, matGrassTuft, { blades: 6, width: 0.26 * S, height: 0.22 * S, tiltDeg: 18 });
        tuft.position.set(tx, L.basinTopY - 0.018 * S, tz);
        tuft.rotation.y = i * 1.1;
        animGroup.add(tuft);
    }

    // 6. Hero Asymmetric Accent #1: Stone Garden Lantern (Toro) on Back-Left Bank
    let lanternGroup = null;
    if (hasStoneLantern) {
        lanternGroup = markNamedPart(makeGroup('pond_stone_lantern'));
        const lanX = L.rimMidX * 0.84;
        const lanZ = -L.rimMidZ * 0.82;
        lanternGroup.position.set(lanX, L.basinTopY - 0.025 * S, lanZ);
        lanternGroup.rotation.y = -0.45;
        animGroup.add(lanternGroup);

        const lanBase = makeMesh('lantern_pedestal_base', makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.4), matStone);
        lanBase.position.set(0, 0.07 * S, 0);
        lanternGroup.add(lanBase);

        const motifMat = makeCanvasDecal('mat_lantern_wadang', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#5D6570', primaryColor: '#E8D8B5', accentColor: pal.moss });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.08 });
        mountSurfaceDecal('lantern_base_medallion', lanBase, motifMat, [0.11 * S, 0.11 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: lanternGroup
        });

        const postGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0.082 * S, 0.18 * S],
            [0.095 * S, 0.34 * S], [0.125 * S, 0.40 * S], [0, 0.40 * S]
        ], 12);
        const lanPost = makeMesh('lantern_pillar', postGeo, matStone);
        lanPost.position.set(0, 0.12 * S, 0);
        lanternGroup.add(lanPost);

        const fireboxFloor = makeMesh('lantern_firebox_plate', makeRoundedBox(0.36 * S, 0.075 * S, 0.36 * S, 0.024 * S, 2, 2.4), matMossStone);
        fireboxFloor.position.set(0, 0.54 * S, 0);
        lanternGroup.add(fireboxFloor);

        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeRoundedBox(0.18 * S, 0.21 * S, 0.18 * S, 0.03 * S, 2, 2.3), matLanternGlow, false));
        lanternCore.position.set(0, 0.68 * S, 0);
        lanternGroup.add(lanternCore);

        const fbBotY = 0.56 * S;
        const fbTopY = 0.80 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * 0.135 * S, fbBotY, sz * 0.135 * S],
                    [sx * 0.135 * S, fbTopY, sz * 0.135 * S],
                    0.022 * S, matStone, { parent: lanternGroup, embed: 0.018 * S }
                );
            }
        }

        const capGeo = makeLatheProfile([
            [0, 0], [0.30 * S, 0], [0.33 * S, 0.035 * S], [0.22 * S, 0.13 * S],
            [0.10 * S, 0.21 * S], [0.065 * S, 0.25 * S], [0.09 * S, 0.29 * S],
            [0.045 * S, 0.34 * S], [0, 0.37 * S]
        ], 8);
        const lanCap = makeMesh('lantern_pagoda_cap', bakeConvexEdgeHighlight(capGeo, 0.08), matMossStone);
        lanCap.position.set(0, 0.78 * S, 0);
        lanCap.rotation.y = Math.PI * 0.125;
        lanternGroup.add(lanCap);

        const finialRing = makeMesh('lantern_brass_ring', makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S], [0.050 * S, 0.034 * S], [0, 0.034 * S]
        ], 10), matBrass);
        finialRing.position.set(0, 1.02 * S, 0);
        lanternGroup.add(finialRing);
    }

    // 7. Hero Asymmetric Accent #2: Mini Timber Viewing Deck + Bamboo Spout + Cattail Reeds
    if (hasBridgeAndReeds) {
        const deckGroup = markNamedPart(makeGroup('pond_timber_deck'));
        const deckX = -L.rimMidX * 0.72;
        const deckZ = L.rimMidZ * 0.56;
        const deckTopY = L.basinTopY + 0.065 * S;
        const deckW = 0.78 * S;
        const deckD = 0.62 * S;
        deckGroup.position.set(deckX, 0, deckZ);
        deckGroup.rotation.y = 0.42;
        animGroup.add(deckGroup);

        for (const sx of [-0.30 * S, 0.30 * S]) {
            for (const sz of [-0.22 * S, 0.22 * S]) {
                makeStrutBetween(
                    `deck_piling_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx, L.bedY - 0.01 * S, sz],
                    [sx, deckTopY - 0.02 * S, sz],
                    0.038 * S, matDarkWood, { parent: deckGroup, embed: 0.015 * S }
                );
            }
        }
        const beamGeo = makeRoundedBox(deckW - 0.06 * S, 0.05 * S, 0.065 * S, 0.012 * S, 1, 2.5);
        for (const sz of [-0.22 * S, 0.22 * S]) {
            const bm = makeMesh(`deck_beam_${sz > 0 ? 'f' : 'b'}`, beamGeo, matDarkWood);
            bm.position.set(0, deckTopY - 0.042 * S, sz);
            deckGroup.add(bm);
        }
        beamGeo.dispose();

        const plankGeo = makeRoundedBox(0.145 * S, 0.036 * S, deckD, 0.009 * S, 1, 2.4);
        for (let p = 0; p < 5; p++) {
            const px = (-2 + p) * 0.16 * S;
            const plank = makeMesh(`deck_plank_${p + 1}`, plankGeo, matWood);
            plank.position.set(px, deckTopY, 0);
            plank.rotation.z = (rand() - 0.5) * 0.02;
            deckGroup.add(plank);
        }
        plankGeo.dispose();

        // Low side handrail on the outer (-X) edge of the viewing deck
        const railX = -0.34 * S;
        const railTopY = deckTopY + 0.34 * S;
        for (const sz of [-0.24 * S, 0.24 * S]) {
            makeStrutBetween(`deck_post_${sz > 0 ? 'f' : 'b'}`, [railX, deckTopY - 0.01 * S, sz], [railX, railTopY, sz], 0.026 * S, matDarkWood, { parent: deckGroup, embed: 0.015 * S });
        }
        makeStrutBetween('deck_handrail_top', [railX, railTopY - 0.015 * S, -0.26 * S], [railX, railTopY - 0.015 * S, 0.26 * S], 0.024 * S, matWood, { parent: deckGroup, embed: 0.01 * S });
        makeStrutBetween('deck_handrail_mid', [railX, deckTopY + 0.17 * S, -0.24 * S], [railX, deckTopY + 0.17 * S, 0.24 * S], 0.016 * S, matWood, { parent: deckGroup, embed: 0.01 * S });

        // Bamboo Shishi-odoshi water spout on back-right bank
        const spoutGrp = markNamedPart(makeGroup('pond_bamboo_spout'));
        spoutGrp.position.set(-L.rimMidX * 0.86, L.basinTopY - 0.02 * S, -L.rimMidZ * 0.72);
        spoutGrp.rotation.y = 0.68;
        animGroup.add(spoutGrp);

        for (const sx of [-0.075 * S, 0.075 * S]) {
            makeStrutBetween(`spout_post_${sx > 0 ? 'l' : 'r'}`, [sx, 0, 0], [sx, 0.36 * S, 0], 0.026 * S, matBamboo, { parent: spoutGrp, embed: 0.02 * S });
        }
        const spoutTubeGeo = makeTaperedTube([[0, 0.32 * S, -0.14 * S], [0, 0.29 * S, 0.04 * S], [0, 0.23 * S, 0.24 * S]], [0.036 * S, 0.034 * S, 0.030 * S], 8, 8);
        const spoutTube = makeMesh('spout_bamboo_arm', spoutTubeGeo, matBamboo);
        spoutGrp.add(spoutTube);
        const collarMesh = makeMesh('spout_brass_collar', makeRoundedBox(0.19 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.4), matBrass);
        collarMesh.position.set(0, 0.30 * S, 0);
        spoutGrp.add(collarMesh);

        // Cattail Reed Clusters along back & right banks
        const cattailHeadGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 2.6, scaleZ: 0.72 });
        const reedSpots = [
            [-L.rimMidX * 0.92, -L.rimMidZ * 0.16, 0.62 * S, 0.06],
            [-L.rimMidX * 0.86, -L.rimMidZ * 0.24, 0.50 * S, -0.08],
            [L.rimMidX * 0.90, L.rimMidZ * 0.12, 0.58 * S, -0.05],
            [L.rimMidX * 0.84, L.rimMidZ * 0.20, 0.46 * S, 0.07]
        ];
        for (let i = 0; i < reedSpots.length; i++) {
            const [rx, rz, rh, lean] = reedSpots[i];
            const stemPts = [
                [rx, L.basinTopY - 0.03 * S, rz],
                [rx + lean * 0.4 * S, L.basinTopY + rh * 0.52, rz + lean * 0.25 * S],
                [rx + lean * S, L.basinTopY + rh, rz + lean * 0.5 * S]
            ];
            const stem = makeMesh(`pond_reed_stem_${i + 1}`, makeTaperedTube(stemPts, [0.016 * S, 0.012 * S, 0.008 * S], 6, 6), matBamboo);
            const head = makeMesh(`pond_cattail_head_${i + 1}`, cattailHeadGeo, matDarkWood);
            head.position.set(rx + lean * 0.86 * S, L.basinTopY + rh * 0.84, rz + lean * 0.42 * S);
            head.rotation.z = -lean * 0.6;
            animGroup.add(stem, head);
        }
        cattailHeadGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.basinTopY + 0.02 * S, L.plinthD * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.waterY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_pond_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_pond_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}