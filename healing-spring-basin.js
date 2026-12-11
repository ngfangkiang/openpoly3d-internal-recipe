// Asset: healing_spring_basin | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi elven healing spring diorama with luminous water, springhead stele, lotus pool, and optional runic arch + crystals.
export const meta = {
    id: 'healing_spring_basin',
    name: 'Healing Spring Basin',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['healing_fountain', 'bioluminescent_spring', 'equippable_sockets'],
    sceneTags: ['spring', 'basin', 'healing', 'fountain', 'elven', 'sanctuary', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonwell_jade', options: ['moonwell_jade', 'sunlit_marble', 'twilight_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.25, min: 1.0, max: 1.55, step: 0.05 },
        hasRunicArchAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonwell Sanctuary', values: { colorway: 'moonwell_jade', accentColor: '', basinRadius: 1.25, hasRunicArchAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Woodland Spring', values: { colorway: 'moonwell_jade', accentColor: '', basinRadius: 1.0, hasRunicArchAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunlit Font', values: { colorway: 'sunlit_marble', accentColor: '', basinRadius: 1.55, hasRunicArchAndCrystals: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Twilight Glow Well', values: { colorway: 'twilight_amethyst', accentColor: '#00E5FF', basinRadius: 1.3, hasRunicArchAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Marble Basin', values: { colorway: 'sunlit_marble', accentColor: '#38E8B0', basinRadius: 1.4, hasRunicArchAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_moon_shrine', 'glowing_mana_crystal_cluster', 'ancient_forest_waystone', 'mossy_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonwell_jade', 'sunlit_marble', 'twilight_amethyst'], 'moonwell_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.0, 1.55, 1.25);
    const hasRunicArchAndCrystals = options.hasRunicArchAndCrystals !== undefined ? Boolean(options.hasRunicArchAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, hasRunicArchAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonwell_jade: {
            stone: '#CFD6D2', trim: '#7A8885', rock: '#697472', moss: '#4E9A54',
            brass: '#D4A24C', water: '#22D3C5', glow: '#3CF2E0', crystal: '#5AF5E8', lotus: '#F8A8BC'
        },
        sunlit_marble: {
            stone: '#EFE8DC', trim: '#9C9282', rock: '#857F75', moss: '#5AA84B',
            brass: '#DEB054', water: '#28C9E8', glow: '#5CE6FF', crystal: '#7BE8FF', lotus: '#FFD2A6'
        },
        twilight_amethyst: {
            stone: '#B8B4C6', trim: '#66607A', rock: '#575268', moss: '#3B7A62',
            brass: '#CFA262', water: '#2CC4D8', glow: '#9B6BFF', crystal: '#B68AFF', lotus: '#F29CE0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonwell_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const L = strictLayout({
        S,
        rBasin,
        rPlinth: rBasin + 0.72 * S,
        plinthH: 0.22 * S,
        moundH: 0.14 * S,
        basinH: 0.68 * S,
        rBasinFoot: rBasin * 0.78,
        rBasinInner: rBasin * 0.80,
        waterY: (0.22 + 0.14 + 0.50) * S,
        steleW: 0.76 * S,
        steleH: 1.62 * S,
        steleD: 0.42 * S,
        steleZ: -(rBasin + 0.12 * S),
        archSpanHalfX: rBasin * 0.86,
        archPeakY: (0.22 + 0.14 + 2.38) * S,
        hasRunicArchAndCrystals
    });

    const groundY = L.plinthH + L.moundH - 0.03 * S;
    const basinBaseY = groundY - 0.02 * S;
    const basinRimY = basinBaseY + L.basinH;

    const matStone = makeMat('mat_spring_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_spring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'stone'
    });
    const matRock = makeMat('mat_spring_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02
    });
    const matMoss = makeMat('mat_spring_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matBrass = makeMat('mat_spring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_spring_water', 'emissive_core', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    registerMaterialEffect(matWater, { scrollUV: [0.02, 0.04], pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const matGlowCore = makeMat('mat_spring_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_spring_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const matLotus = makeMat('mat_spring_lotus', 'cloth_accent', {
        color: pal.lotus, roughness: 0.44, metalness: 0.02
    });
    const matFoam = makeMat('mat_spring_foam', 'organic_skin', {
        color: '#E8FCFF', roughness: 0.38, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matFern = makeMat('mat_spring_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('fern_frond', { size: 128, baseColor: '#2E6F40', tipColor: '#6CC462' }),
        alphaTest: 0.35, roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonwell_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spring_stone) matByName.mat_spring_stone.color.set(p.stone);
        if (matByName.mat_spring_trim) matByName.mat_spring_trim.color.set(p.trim);
        if (matByName.mat_spring_rock) matByName.mat_spring_rock.color.set(p.rock);
        if (matByName.mat_spring_moss) matByName.mat_spring_moss.color.set(p.moss);
        if (matByName.mat_spring_brass) matByName.mat_spring_brass.color.set(p.brass);
        if (matByName.mat_spring_lotus) matByName.mat_spring_lotus.color.set(p.lotus);
        if (matByName.mat_spring_water) {
            matByName.mat_spring_water.color.set(p.water);
            setDayEmissive(matByName.mat_spring_water, g, 0.28);
            setNightEmissive(matByName.mat_spring_water, g, 1.15);
        }
        if (matByName.mat_spring_glow_core) {
            matByName.mat_spring_glow_core.color.set(g);
            setDayEmissive(matByName.mat_spring_glow_core, g, 0.35);
            setNightEmissive(matByName.mat_spring_glow_core, g, 1.55);
        }
        if (matByName.mat_spring_crystal) {
            matByName.mat_spring_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_spring_crystal, g, 0.18);
            setNightEmissive(matByName.mat_spring_crystal, g, 1.05);
        }
        if (matByName.mat_spring_foam) {
            setDayEmissive(matByName.mat_spring_foam, g, 0.12);
            setNightEmissive(matByName.mat_spring_foam, g, 0.55);
        }
    });

    const segRadial = lodSeg(20, 12);

    // 1. Stepped miniature diorama plinth & mossy earth mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.05 * S, L.plinthH],
        [0, L.plinthH]
    ], segRadial);
    const plinthMesh = markNamedPart(makeMesh('spring_plinth_base', plinthGeo, matTrim));
    animGroup.add(plinthMesh);

    const rMound = L.rPlinth - 0.09 * S;
    const moundGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [rMound, L.plinthH - 0.02 * S],
        [rMound - 0.04 * S, L.plinthH + L.moundH * 0.65],
        [rMound - 0.16 * S, L.plinthH + L.moundH],
        [0, L.plinthH + L.moundH]
    ], segRadial);
    const moundMesh = markNamedPart(makeMesh('spring_moss_mound', moundGeo, matMoss));
    animGroup.add(moundMesh);

    // Front entry stone steps (clamped inside plinth footprint, stepped to avoid Z-fighting)
    const stepLow = makeMesh('spring_step_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matStone);
    stepLow.position.set(0, L.plinthH + 0.05 * S, L.rBasin + 0.36 * S);
    const stepHigh = makeMesh('spring_step_upper', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.15 * S, 0.30 * S, 0.03 * S, 2, 2.4)), matStone);
    stepHigh.position.set(0, L.plinthH + 0.16 * S, L.rBasin + 0.14 * S);
    animGroup.add(stepLow, stepHigh);

    // 2. Sculpted lotus-flared carved stone healing basin
    const basinGeo = makeLatheProfile([
        [0, basinBaseY],
        [L.rBasinFoot, basinBaseY],
        [L.rBasinFoot + 0.06 * S, basinBaseY + L.basinH * 0.16],
        [L.rBasin * 0.88, basinBaseY + L.basinH * 0.36],
        [L.rBasin * 1.02, basinBaseY + L.basinH * 0.78],
        [L.rBasin * 1.05, basinRimY - 0.05 * S],
        [L.rBasin * 0.99, basinRimY],
        [L.rBasinInner + 0.04 * S, basinRimY],
        [L.rBasinInner, basinRimY - 0.06 * S],
        [L.rBasinInner * 0.90, basinBaseY + L.basinH * 0.28],
        [0, basinBaseY + L.basinH * 0.24]
    ], segRadial);
    const basinMesh = markNamedPart(makeMesh('basin_outer_bowl', basinGeo, matStone));
    animGroup.add(basinMesh);

    const collarY = basinBaseY + L.basinH * 0.44;
    const collarGeo = makeLatheProfile([
        [L.rBasin * 0.89, collarY - 0.045 * S],
        [L.rBasin * 0.955, collarY - 0.03 * S],
        [L.rBasin * 0.965, collarY],
        [L.rBasin * 0.955, collarY + 0.03 * S],
        [L.rBasin * 0.89, collarY + 0.045 * S]
    ], segRadial);
    const collarMesh = markNamedPart(makeMesh('basin_brass_collar', collarGeo, matBrass));
    animGroup.add(collarMesh);

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.16 * S, 0.035 * S, 2, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rBoss = L.rBasin * 0.97;
        const boss = makeMesh(`basin_rim_keystone_${i + 1}`, bossGeo, matTrim);
        boss.position.set(Math.sin(ang) * rBoss, basinRimY - 0.04 * S, Math.cos(ang) * rBoss);
        boss.rotation.y = ang;
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // 3. Luminous healing water surface, ripple ring, waterfall stream & splash foam
    const rWater = L.rBasinInner * 0.98;
    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.04 * S],
        [rWater, L.waterY - 0.04 * S],
        [rWater, L.waterY],
        [rWater * 0.65, L.waterY + 0.014 * S],
        [rWater * 0.30, L.waterY + 0.004 * S],
        [0, L.waterY + 0.012 * S]
    ], segRadial);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    const splashZ = -(L.rBasinInner * 0.42);
    const rippleGeo = makeShockwaveRingGeo(0.14 * S, 0.32 * S, 0.016 * S, { radialSeg: lodSeg(20, 12), ringSeg: 4, waveCount: 6, waveAmp: 0.008 * S });
    const rippleMesh = makeMesh('water_ripple_ring', rippleGeo, matGlowCore, false);
    rippleMesh.position.set(0, L.waterY + 0.018 * S, splashZ);
    animGroup.add(rippleMesh);

    // 4. Springhead stele monolith, brass spout & elven filigree medallions
    const steleBaseY = groundY - 0.04 * S;
    const steleMesh = markNamedPart(makeMesh('springhead_stele', bakeConvexEdgeHighlight(makeRoundedBox(L.steleW, L.steleH, L.steleD, 0.06 * S, 2, 2.4, 0.86)), matStone));
    steleMesh.position.set(0, steleBaseY + L.steleH * 0.5, L.steleZ);
    animGroup.add(steleMesh);

    const steleCap = markNamedPart(makeMesh('springhead_capstone', bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.96, 0.16 * S, L.steleD + 0.10 * S, 0.04 * S, 2, 2.4)), matTrim));
    steleCap.position.set(0, steleBaseY + L.steleH + 0.05 * S, L.steleZ);
    animGroup.add(steleCap);

    const steleFinial = makeMesh('springhead_finial_gem', makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.12 * S], [0.09 * S, 0.24 * S], [0, 0.34 * S]
    ], 6)), matGlowCore);
    steleFinial.position.set(0, steleBaseY + L.steleH + 0.10 * S, L.steleZ);
    animGroup.add(steleFinial);

    const spoutY = basinRimY + 0.34 * S;
    const spoutFrontZ = L.steleZ + L.steleD * 0.5 + 0.24 * S;
    const spoutCollar = makeMesh('springhead_spout_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.14 * S, 0.03 * S, 2, 2.4)), matBrass);
    spoutCollar.position.set(0, spoutY, L.steleZ + L.steleD * 0.45);
    const spoutTrough = markNamedPart(makeMesh('springhead_spout_trough', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.38 * S, 0.03 * S, 2, 2.4)), matBrass));
    spoutTrough.position.set(0, spoutY - 0.02 * S, L.steleZ + L.steleD * 0.5 + 0.12 * S);
    animGroup.add(spoutCollar, spoutTrough);

    const streamPts = [
        [0, spoutY - 0.01 * S, spoutFrontZ - 0.06 * S],
        [0, spoutY - 0.03 * S, spoutFrontZ + 0.10 * S],
        [0, (spoutY + L.waterY) * 0.52, (spoutFrontZ + splashZ) * 0.5 + 0.06 * S],
        [0, L.waterY - 0.03 * S, splashZ]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.055 * S, 0.062 * S, 0.072 * S, 0.095 * S], lodSeg(14, 8), lodSeg(10, 8));
    const streamMesh = markNamedPart(makeMesh('spring_waterfall_arc', streamGeo, matWater, false));
    animGroup.add(streamMesh);

    const foamGeo = makeSmoothBlob(0.08 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.25 });
    for (const [fi, fx, fz, fs] of [
        [1, 0, splashZ, 1.15],
        [2, 0.11 * S, splashZ + 0.06 * S, 0.78],
        [3, -0.10 * S, splashZ + 0.07 * S, 0.72]
    ]) {
        const puff = makeMesh(`water_splash_foam_${fi}`, foamGeo, matFoam, false);
        puff.position.set(fx, L.waterY + 0.015 * S, fz);
        puff.scale.setScalar(fs);
        animGroup.add(puff);
    }
    foamGeo.dispose();

    // 512px Elven Filigree Decals on front and rear of stele (great front_34 & back_34 readability)
    const motifMat = makeCanvasDecal('mat_elven_filigree_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('stele_front_medallion', steleMesh, motifMat, [0.40 * S, 0.40 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.34 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('stele_back_medallion', steleMesh, motifMat, [0.42 * S, 0.42 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.22 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Rear stone buttress for rich back_34 massing
    const rearButtress = makeMesh('stele_back_buttress', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.72 * S, 0.32 * S, 0.05 * S, 2, 2.4, 0.78)), matTrim);
    rearButtress.position.set(0, steleBaseY + 0.36 * S, L.steleZ - L.steleD * 0.5 - 0.08 * S);
    animGroup.add(rearButtress);

    // 5. Hero Asymmetric Accents: Porous Mossy Boulders (left-rear) & Stone Offering Lantern (right-front)
    const boulderGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.22 * S, 0.14 * S, 0.14 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.18 * S, 0.16 * S, -0.10 * S], r: 0.22 * S },
        { op: 'sub', pos: [0.06 * S, 0.38 * S, 0.22 * S], r: 0.14 * S }
    ], { resolution: 18, blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 17 }));
    const boulderLeft = markNamedPart(makeMesh('spring_moss_boulder_l', boulderGeo, matRock));
    boulderLeft.position.set(L.rBasin * 0.94, groundY - 0.04 * S, -L.rBasin * 0.62);
    boulderLeft.rotation.y = 0.45;
    animGroup.add(boulderLeft);

    const boulderRightGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 31 });
    const boulderRight = makeMesh('spring_moss_boulder_r', boulderRightGeo, matRock);
    boulderRight.position.set(-L.rBasin * 0.98, groundY + 0.10 * S, -L.rBasin * 0.56);
    boulderRight.rotation.y = -0.35;
    animGroup.add(boulderRight);

    const mossCapGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15, seed: 43 });
    const mossCap = makeMesh('spring_boulder_moss_cap', mossCapGeo, matMoss);
    mossCap.position.set(L.rBasin * 0.94, groundY + 0.44 * S, -L.rBasin * 0.62);
    animGroup.add(mossCap);

    // Asymmetric right-front stone offering lantern pedestal (strictly clamped inside plinth radius)
    const lanAngle = -Math.PI * 0.28;
    const lanDist = L.rBasin + 0.30 * S;
    const lanX = Math.sin(lanAngle) * lanDist;
    const lanZ = Math.cos(lanAngle) * lanDist;
    const lanPost = markNamedPart(makeMesh('offering_lantern_post', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.74 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.84)), matStone));
    lanPost.position.set(lanX, groundY + 0.35 * S, lanZ);
    const lanCore = makeMesh('offering_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.4), matGlowCore, false);
    lanCore.position.set(lanX, groundY + 0.80 * S, lanZ);
    const lanRoof = makeMesh('offering_lantern_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.11 * S, 0.36 * S, 0.03 * S, 2, 2.4, 0.68)), matTrim);
    lanRoof.position.set(lanX, groundY + 0.94 * S, lanZ);
    const lanFinial = makeMesh('offering_lantern_finial', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35 }), matBrass);
    lanFinial.position.set(lanX, groundY + 1.03 * S, lanZ);
    animGroup.add(lanPost, lanCore, lanRoof, lanFinial);

    // Floating lily pads & sculpted lotus blossoms (top_down focal charm)
    const padGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.17 * S, 0.012 * S], [0.15 * S, 0.022 * S], [0, 0.018 * S]
    ], 12);
    const petalGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 0.52, scaleZ: 1.45 });
    const stamenGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.75 });
    const lotusSpecs = [
        { id: 1, x: L.rBasinInner * 0.42, z: L.rBasinInner * 0.28, padScale: 1.15, hasBloom: true },
        { id: 2, x: -L.rBasinInner * 0.44, z: L.rBasinInner * 0.12, padScale: 0.95, hasBloom: true },
        { id: 3, x: L.rBasinInner * 0.18, z: L.rBasinInner * 0.56, padScale: 0.82, hasBloom: false }
    ];
    for (const ls of lotusSpecs) {
        const pad = makeMesh(`water_lily_pad_${ls.id}`, padGeo, matMoss);
        pad.position.set(ls.x, L.waterY - 0.004 * S, ls.z);
        pad.scale.set(ls.padScale, 1, ls.padScale);
        animGroup.add(pad);
        if (ls.hasBloom) {
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2 + ls.id * 0.5;
                const petal = makeMesh(`lotus_petal_${ls.id}_${p + 1}`, petalGeo, matLotus);
                petal.position.set(ls.x + Math.sin(pa) * 0.048 * S, L.waterY + 0.032 * S, ls.z + Math.cos(pa) * 0.048 * S);
                petal.rotation.set(-0.35, pa, 0);
                animGroup.add(petal);
            }
            const core = makeMesh(`lotus_stamen_${ls.id}`, stamenGeo, matBrass);
            core.position.set(ls.x, L.waterY + 0.038 * S, ls.z);
            animGroup.add(core);
        }
    }
    padGeo.dispose(); petalGeo.dispose(); stamenGeo.dispose();

    // Grounded understory fern clumps around basin perimeter (strictly inside plinth)
    for (const [fi, fang, fdist] of [
        [1, 0.75, L.rBasin + 0.28 * S],
        [2, 2.25, L.rBasin + 0.30 * S],
        [3, -2.35, L.rBasin + 0.32 * S],
        [4, -1.45, L.rBasin + 0.26 * S]
    ]) {
        const fern = makeGroundFoliageClump(`spring_fern_clump_${fi}`, matFern, {
            blades: 6, width: 0.26 * S, height: 0.34 * S, tiltDeg: 32
        });
        fern.position.set(Math.sin(fang) * fdist, groundY - 0.02 * S, Math.cos(fang) * fdist);
        fern.rotation.y = fang + (rand() - 0.5) * 0.4;
        animGroup.add(fern);
    }

    // 6. Optional Structure Knob: Carved Elven Runic Archway, Hanging Lantern & Bioluminescent Crystals
    if (L.hasRunicArchAndCrystals) {
        const archZ = L.steleZ + 0.22 * S;
        const pillarH = 1.68 * S;
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.archSpanHalfX;
            const plinthFoot = makeMesh(`arch_foot_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.42 * S, 0.04 * S, 2, 2.4)), matTrim);
            plinthFoot.position.set(px, groundY + 0.09 * S, archZ);
            const pillar = markNamedPart(makeMesh(`spring_arch_pillar_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, pillarH, 0.30 * S, 0.05 * S, 2, 2.4, 0.86)), matStone));
            pillar.position.set(px, groundY + 0.16 * S + pillarH * 0.5, archZ);
            const capital = makeMesh(`arch_capital_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.035 * S, 2, 2.4)), matBrass);
            capital.position.set(px, groundY + 0.16 * S + pillarH, archZ);
            animGroup.add(plinthFoot, pillar, capital);
        }

        const archBaseY = groundY + 0.16 * S + pillarH;
        const archPts = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const ang = Math.PI * (1 - u);
            archPts.push([
                Math.cos(ang) * L.archSpanHalfX,
                archBaseY + Math.sin(ang) * (L.archPeakY - archBaseY),
                archZ
            ]);
        }
        const archSpanGeo = makeTaperedTube(archPts, 0.14 * S, lodSeg(18, 12), 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1] });
        const archSpan = markNamedPart(makeMesh('spring_arch_span', archSpanGeo, matStone));
        animGroup.add(archSpan);

        const keystone = markNamedPart(makeMesh('spring_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.38 * S, 0.36 * S, 0.045 * S, 2, 2.4, 0.85)), matTrim));
        keystone.position.set(0, L.archPeakY + 0.02 * S, archZ);
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeFaceted(makeLatheProfile([
            [0, 0], [0.13 * S, 0.16 * S], [0, 0.34 * S]
        ], 6)), matGlowCore));
        beaconCore.position.set(0, L.archPeakY + 0.18 * S, archZ);
        animGroup.add(keystone, beaconCore);

        // Hanging elven lantern suspended asymmetrically from the left-inner arch via physical brass chain
        const hangX = L.archSpanHalfX * 0.52;
        const hangTopY = archBaseY + Math.sin(Math.acos(0.52)) * (L.archPeakY - archBaseY) - 0.06 * S;
        const hangBotY = hangTopY - 0.32 * S;
        makeStrutBetween('arch_lantern_chain', [hangX, hangTopY + 0.04 * S, archZ], [hangX, hangBotY, archZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const hangCap = makeMesh('arch_lantern_cap', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.09 * S, 0.09 * S], [0, 0.12 * S]
        ], 8), matBrass);
        hangCap.position.set(hangX, hangBotY - 0.08 * S, archZ);
        const hangGlow = makeMesh('arch_lantern_core', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.35 }), matGlowCore, false);
        hangGlow.position.set(hangX, hangBotY - 0.16 * S, archZ);
        const hangBase = makeMesh('arch_lantern_base', makeLatheProfile([
            [0, 0], [0.06 * S, 0.04 * S], [0.10 * S, 0.08 * S], [0, 0.08 * S]
        ], 8), matBrass);
        hangBase.position.set(hangX, hangBotY - 0.28 * S, archZ);
        animGroup.add(hangCap, hangGlow, hangBase);

        // Bioluminescent healing crystal clusters growing from flanking mossy boulders
        const crystalSpecs = [
            { name: 'crystal_l_main', x: L.rBasin * 0.92, y: groundY + 0.22 * S, z: -L.rBasin * 0.44, r: 0.09 * S, h: 0.54 * S, rx: 0.18, rz: -0.24 },
            { name: 'crystal_l_sub1', x: L.rBasin * 1.06, y: groundY + 0.16 * S, z: -L.rBasin * 0.36, r: 0.065 * S, h: 0.36 * S, rx: 0.26, rz: -0.42 },
            { name: 'crystal_l_sub2', x: L.rBasin * 0.80, y: groundY + 0.18 * S, z: -L.rBasin * 0.78, r: 0.06 * S, h: 0.32 * S, rx: -0.22, rz: -0.16 },
            { name: 'crystal_r_main', x: -L.rBasin * 0.96, y: groundY + 0.14 * S, z: -L.rBasin * 0.42, r: 0.085 * S, h: 0.48 * S, rx: 0.16, rz: 0.28 },
            { name: 'crystal_r_sub1', x: -L.rBasin * 1.08, y: groundY + 0.10 * S, z: -L.rBasin * 0.34, r: 0.058 * S, h: 0.30 * S, rx: 0.24, rz: 0.44 }
        ];
        for (const cs of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cs.r * 0.88, 0],
                [cs.r, cs.h * 0.68],
                [0, cs.h]
            ], 6)));
            const cMesh = makeMesh(cs.name, cGeo, matCrystal);
            cMesh.position.set(cs.x, cs.y, cs.z);
            cMesh.rotation.set(cs.rx, (rand() - 0.5) * 0.6, cs.rz);
            animGroup.add(cMesh);
        }
    }

    // Standard static_diorama & structure sockets (canonical SocketTag enum)
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.14 * S, L.rBasin + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.waterY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.hasRunicArchAndCrystals ? L.archPeakY + 0.52 * S : steleBaseY + L.steleH + 0.44 * S, L.steleZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    // Analytical physics colliders
    addAutoCollider([plinthMesh, moundMesh, basinMesh], { name: 'col_basin_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([steleMesh, steleCap], { name: 'col_springhead_stele', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}