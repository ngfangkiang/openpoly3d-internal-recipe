// Asset: spring_healing_fountain | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Tiered elven healing spring fountain with glowing crystal core, water arcs, mossy stones, and optional sanctuary arch.

export const meta = {
    id: 'spring_healing_fountain',
    name: 'Spring Healing Fountain',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['healing_sanctuary', 'water_fountain', 'night_glow', 'equippable_sockets'],
    sceneTags: ['fountain', 'healing', 'spring', 'elven', 'fantasy', 'sanctuary', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'elven_jade', options: ['elven_jade', 'moonlit_marble', 'sunlit_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSanctuaryArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Elven Jade Spring',
            values: { colorway: 'elven_jade', accentColor: '', basinRadius: 1.65, tierCount: 2, hasSanctuaryArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Woodland Basin',
            values: { colorway: 'elven_jade', accentColor: '', basinRadius: 1.35, tierCount: 1, hasSanctuaryArch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sanctuary Spire',
            values: { colorway: 'moonlit_marble', accentColor: '', basinRadius: 1.95, tierCount: 3, hasSanctuaryArch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Healing Glow',
            values: { colorway: 'moonlit_marble', accentColor: '#00E5FF', basinRadius: 1.80, tierCount: 2, hasSanctuaryArch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Open Tiered Spring',
            values: { colorway: 'sunlit_amber', accentColor: '#FF9E2C', basinRadius: 1.50, tierCount: 3, hasSanctuaryArch: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_sanctuary_gazebo', 'healing_potion_vial', 'mossy_waypoint_shrine', 'glowing_fairy_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['elven_jade', 'moonlit_marble', 'sunlit_amber'], 'elven_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.35, 1.95, 1.65);
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasSanctuaryArch = options.hasSanctuaryArch !== undefined ? Boolean(options.hasSanctuaryArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasSanctuaryArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        elven_jade: {
            stone: '#C6CFC8',
            trim: '#EAE4D3',
            brass: '#D4A24C',
            moss: '#4F9E5A',
            blossom: '#F59BB0',
            water: '#2FD8C8',
            glow: '#3DF5D4'
        },
        moonlit_marble: {
            stone: '#CDD6E4',
            trim: '#F0F4FA',
            brass: '#C9B27C',
            moss: '#3D8A72',
            blossom: '#B8A4F8',
            water: '#3CC6F4',
            glow: '#00E5FF'
        },
        sunlit_amber: {
            stone: '#D6C4A8',
            trim: '#F4EAD6',
            brass: '#D89E3C',
            moss: '#63A348',
            blossom: '#FFB36B',
            water: '#38C8B8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.elven_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const plinthH = 0.22 * S;
    const collarH = 0.12 * S;
    const lowerBasinBaseY = plinthH + collarH - 0.03 * S;
    const lowerBasinH = 0.62 * S;
    const tierStepH = 0.64 * S;
    const pillarTopY = lowerBasinBaseY + lowerBasinH + (tierCount - 1) * tierStepH + 0.36 * S;
    const crownY = pillarTopY + 0.42 * S;

    const L = strictLayout({
        S,
        rBasin,
        rPlinth: rBasin + 0.56 * S,
        rCollar: rBasin + 0.14 * S,
        plinthH,
        collarH,
        lowerBasinBaseY,
        lowerBasinH,
        waterLowerY: lowerBasinBaseY + 0.50 * S,
        tierStepH,
        pillarTopY,
        crownY,
        archSpanHalfX: rBasin * 0.66,
        archZ: -(rBasin + 0.14 * S),
        archApexY: crownY + 0.88 * S,
        tierCount,
        hasSanctuaryArch
    });

    const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_fountain_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_fountain_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        aoBottom: 0.52
    });
    const matBlossom = makeMat('mat_fountain_blossom', 'cloth_accent', {
        color: pal.blossom,
        roughness: 0.54,
        metalness: 0.02
    });
    const matWater = makeMat('mat_fountain_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.10,
        metalness: 0.16,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: pal.water,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.42,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_fountain_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.20,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matFern = makeMat('mat_fountain_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('fern_frond', { baseColor: '#2E6F40', tipColor: pal.moss }),
        alphaTest: 0.35,
        roughness: 0.78,
        metalness: 0.02,
        side: THREE.DoubleSide,
        aoBottom: 0.48
    });

    registerMaterialEffect(matWater, { scrollUV: [0.03, 0.04], pulseHz: 0.55, pulseAmpRange: [0.8, 1.15] });
    registerMaterialEffect(matCrystal, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.elven_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
        if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
        if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
        if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
        if (matByName.mat_fountain_blossom) matByName.mat_fountain_blossom.color.set(p.blossom);
        if (matByName.mat_fountain_water) {
            matByName.mat_fountain_water.color.set(p.water);
            setDayEmissive(matByName.mat_fountain_water, p.water, 0.12);
            setNightEmissive(matByName.mat_fountain_water, g, 0.42);
        }
        if (matByName.mat_fountain_crystal) {
            matByName.mat_fountain_crystal.color.set(g);
            setDayEmissive(matByName.mat_fountain_crystal, g, 0.36);
            setNightEmissive(matByName.mat_fountain_crystal, g, 1.55);
        }
    });

    const basinColliderNodes = [];
    const archColliderNodes = [];
    const radSeg = lodSeg(20, 12);

    // 1. Stepped Plinth Terrace & Collar
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.06 * S, L.plinthH],
        [0, L.plinthH]
    ], radSeg, null, 28);
    const plinthMesh = markNamedPart(makeMesh('fountain_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    basinColliderNodes.push(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar - 0.03 * S, L.collarH * 0.78],
        [L.rCollar - 0.07 * S, L.collarH],
        [0, L.collarH]
    ], radSeg, null, 28);
    const collarMesh = markNamedPart(makeMesh('fountain_plinth_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(collarMesh);

    // Front stepping stones clamped inside plinth radius
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.08 * S, 0.30 * S, 0.025 * S, 2, 2.4));
    for (const [si, sx, sz] of [
        [1, -0.22 * S, L.rCollar + 0.16 * S],
        [2, 0.26 * S, L.rCollar + 0.22 * S]
    ]) {
        const clampedZ = Math.min(sz, L.rPlinth - 0.22 * S);
        const step = makeMesh(`stepping_stone_${si}`, stepGeo, matTrim);
        step.position.set(sx, L.plinthH + 0.02 * S, clampedZ);
        step.rotation.y = (rand() - 0.5) * 0.10;
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 2. Main Lower Healing Basin & Water Surface
    const lowerBasinGeo = makeLatheProfile([
        [0, 0],
        [L.rBasin * 0.76, 0],
        [L.rBasin * 0.72, 0.14 * S],
        [L.rBasin * 0.94, 0.38 * S],
        [L.rBasin + 0.07 * S, 0.54 * S],
        [L.rBasin + 0.02 * S, L.lowerBasinH],
        [L.rBasin - 0.13 * S, L.lowerBasinH - 0.02 * S],
        [L.rBasin - 0.17 * S, 0.28 * S],
        [0, 0.26 * S]
    ], radSeg, null, 26);
    const lowerBasin = markNamedPart(makeMesh('fountain_lower_basin', lowerBasinGeo, matStone));
    lowerBasin.position.set(0, L.lowerBasinBaseY, 0);
    animGroup.add(lowerBasin);
    basinColliderNodes.push(lowerBasin);

    // Brass rim accent ring & 8 carved rim bolsters
    const rimRingPts = [];
    const ringCount = 24;
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        rimRingPts.push([Math.cos(a) * (L.rBasin + 0.045 * S), 0, Math.sin(a) * (L.rBasin + 0.045 * S)]);
    }
    const rimRing = makeMesh('basin_brass_rim_band', makeTaperedTube(rimRingPts, 0.024 * S, 24, 8, { closed: true, profile: 'd_trim' }), matBrass);
    rimRing.position.set(0, L.lowerBasinBaseY + 0.54 * S, 0);
    animGroup.add(rimRing);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.20 * S, 0.03 * S, 2, 2.4, 0.88));
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0.02 * S],
        [0.068 * S, 0.08 * S],
        [0.03 * S, 0.15 * S],
        [0, 0.18 * S]
    ], 10);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bx = Math.cos(a) * (L.rBasin - 0.01 * S);
        const bz = Math.sin(a) * (L.rBasin - 0.01 * S);
        const bol = makeMesh(`basin_bolster_${i}`, bolsterGeo, matTrim);
        bol.position.set(bx, L.lowerBasinBaseY + 0.48 * S, bz);
        bol.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(bol);

        if (i % 2 === 0) {
            const fin = makeMesh(`basin_brass_finial_${i}`, finialGeo, matBrass);
            fin.position.set(bx, L.lowerBasinBaseY + 0.60 * S, bz);
            animGroup.add(fin);
        }
    }
    bolsterGeo.dispose();
    finialGeo.dispose();

    const waterLowerGeo = makeLatheProfile([
        [0, 0],
        [L.rBasin - 0.14 * S, 0],
        [L.rBasin - 0.15 * S, 0.05 * S],
        [0, 0.06 * S]
    ], radSeg);
    const waterLower = markNamedPart(makeMesh('water_surface', waterLowerGeo, matWater, false));
    waterLower.position.set(0, L.waterLowerY - 0.05 * S, 0);
    animGroup.add(waterLower);

    // Floating lotus pads & blooms on lower pool
    const padGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.18, scaleZ: 1.05, seed: 11 });
    const bloomGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1, seed: 23 });
    for (const [li, ang, dist, hasBloom] of [
        [1, 0.55, L.rBasin * 0.58, true],
        [2, 2.25, L.rBasin * 0.54, true],
        [3, -1.15, L.rBasin * 0.62, false]
    ]) {
        const lx = Math.cos(ang) * dist;
        const lz = Math.sin(ang) * dist;
        const pad = makeMesh(`lotus_pad_${li}`, padGeo, matMoss);
        pad.position.set(lx, L.waterLowerY + 0.006 * S, lz);
        pad.rotation.y = ang;
        animGroup.add(pad);
        if (hasBloom) {
            const bloom = makeMesh(`lotus_bloom_${li}`, bloomGeo, matBlossom);
            bloom.position.set(lx, L.waterLowerY + 0.048 * S, lz);
            animGroup.add(bloom);
        }
    }
    padGeo.dispose();
    bloomGeo.dispose();

    // 3. Central Fluted Pillar, Spiral Filigree & Upper Tiers
    const pillarBaseY = L.lowerBasinBaseY + 0.22 * S;
    const pillarH = L.pillarTopY - pillarBaseY;
    const rPillarBase = 0.34 * S;
    const rPillarTop = 0.18 * S;
    const pillarGeo = makeLatheProfile([
        [0, 0],
        [rPillarBase + 0.08 * S, 0],
        [rPillarBase + 0.04 * S, 0.16 * S],
        [rPillarBase * 0.84, 0.32 * S],
        [rPillarTop + 0.06 * S, pillarH * 0.58],
        [rPillarTop, pillarH * 0.86],
        [rPillarTop + 0.09 * S, pillarH * 0.94],
        [rPillarTop + 0.04 * S, pillarH],
        [0, pillarH]
    ], lodSeg(16, 10), null, 28);
    const pillarMesh = markNamedPart(makeMesh('fountain_central_pillar', pillarGeo, matTrim));
    pillarMesh.position.set(0, pillarBaseY, 0);
    animGroup.add(pillarMesh);
    basinColliderNodes.push(pillarMesh);

    const evalPillarR = (yVal) => {
        const t = Math.max(0, Math.min(1, (yVal - pillarBaseY) / Math.max(0.01, pillarH)));
        return rPillarBase * 0.86 * (1 - t) + (rPillarTop + 0.02 * S) * t;
    };
    const spiralRibbonGeo = wrapRibbonOnSurface(evalPillarR, pillarBaseY + 0.32 * S, L.pillarTopY - 0.14 * S, {
        turns: 1.65,
        samples: 36,
        thickness: 0.022 * S,
        width: 0.055 * S,
        embed: 0.008 * S,
        profile: 'strap'
    });
    const spiralRibbon = makeMesh('pillar_filigree_ribbon', spiralRibbonGeo, matBrass);
    animGroup.add(spiralRibbon);

    // Upper bowls & arched healing water streams
    let prevPoolY = L.waterLowerY;
    let prevPoolR = L.rBasin * 0.54;
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.028 * S, 0.09 * S],
        [0.018 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 8);

    for (let t = 1; t < L.tierCount; t++) {
        const rTier = L.rBasin * (0.56 - (t - 1) * 0.16);
        const tierBaseY = L.lowerBasinBaseY + L.lowerBasinH + (t - 1) * L.tierStepH + 0.08 * S;
        const tierH = 0.34 * S;
        const tierWaterY = tierBaseY + 0.25 * S;

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [rTier * 0.42, 0],
            [rTier * 0.88, 0.16 * S],
            [rTier + 0.05 * S, 0.28 * S],
            [rTier, tierH],
            [rTier - 0.09 * S, tierH - 0.02 * S],
            [rTier - 0.12 * S, 0.16 * S],
            [0, 0.14 * S]
        ], radSeg, null, 26);
        const bowl = markNamedPart(makeMesh(`fountain_upper_basin_${t}`, bowlGeo, matStone));
        bowl.position.set(0, tierBaseY, 0);
        animGroup.add(bowl);

        const tierWaterGeo = makeLatheProfile([
            [0, 0],
            [rTier - 0.10 * S, 0],
            [rTier - 0.11 * S, 0.04 * S],
            [0, 0.045 * S]
        ], radSeg);
        const tierWater = makeMesh(`water_tier_${t}`, tierWaterGeo, matWater, false);
        tierWater.position.set(0, tierWaterY - 0.04 * S, 0);
        animGroup.add(tierWater);

        const spoutCount = 4;
        for (let s = 0; s < spoutCount; s++) {
            const ang = (s / spoutCount) * Math.PI * 2 + (t % 2) * (Math.PI / 4);
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const rStart = rTier - 0.02 * S;
            const rMid = (rStart + prevPoolR) * 0.52;
            const rLand = Math.min(prevPoolR, rStart + 0.26 * S);

            const nozzle = makeMesh(`spout_nozzle_${t}_${s}`, nozzleGeo, matBrass);
            nozzle.position.set(ca * (rStart - 0.03 * S), tierWaterY - 0.01 * S, sa * (rStart - 0.03 * S));
            nozzle.rotation.set(0, -ang + Math.PI * 0.5, 0);
            nozzle.rotateX(Math.PI * 0.5);
            animGroup.add(nozzle);

            const streamPts = [
                [ca * rStart, tierWaterY - 0.01 * S, sa * rStart],
                [ca * (rStart + 0.08 * S), tierWaterY + 0.03 * S, sa * (rStart + 0.08 * S)],
                [ca * rMid, (tierWaterY + prevPoolY) * 0.54, sa * rMid],
                [ca * rLand, prevPoolY - 0.03 * S, sa * rLand]
            ];
            const streamMesh = makeMesh(`water_stream_${t}_${s}`, makeTaperedTube(streamPts, [0.024 * S, 0.028 * S, 0.022 * S, 0.032 * S], 10, 6), matWater, false);
            animGroup.add(streamMesh);
        }

        prevPoolY = tierWaterY;
        prevPoolR = rTier * 0.58;
    }
    nozzleGeo.dispose();

    // 4. Apex Brass Lotus Cradle & Floating Healing Crystal Core (core_pivot)
    const cradleGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.24 * S, 0.10 * S],
        [0.28 * S, 0.18 * S],
        [0.21 * S, 0.19 * S],
        [0.12 * S, 0.09 * S],
        [0, 0.08 * S]
    ], 12);
    const apexCradle = markNamedPart(makeMesh('fountain_apex_cradle', cradleGeo, matBrass));
    apexCradle.position.set(0, L.pillarTopY - 0.02 * S, 0);
    animGroup.add(apexCradle);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.72 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.28 * S],
        [0.13 * S, -0.04 * S],
        [0.15 * S, 0.05 * S],
        [0, 0.34 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('healing_crystal_core', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    const ringOffset = makeOffsetGroup(corePivot, 'crystal_ring_offset', { rot: [0.38, 0, 0.24] });
    const orbPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        orbPts.push([Math.cos(a) * 0.26 * S, 0, Math.sin(a) * 0.26 * S]);
    }
    const orbitRing = makeMesh('crystal_orbit_ring', makeTaperedTube(orbPts, 0.018 * S, 20, 6, { closed: true, profile: 'd_trim' }), matBrass);
    orbitRing.userData.allowFloat = true;
    ringOffset.add(orbitRing);

    // 5. Front Carved Plaque + 512px Elven Filigree Decal
    const frontPlaque = markNamedPart(makeMesh('fountain_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.14 * S, 0.025 * S, 2, 2.4)), matTrim));
    frontPlaque.position.set(0, L.lowerBasinBaseY + 0.30 * S, L.rBasin - 0.04 * S);
    animGroup.add(frontPlaque);

    const emblemMat = makeCanvasDecal('mat_fountain_elven_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });
    mountSurfaceDecal('fountain_elven_emblem', frontPlaque, emblemMat, [0.42 * S, 0.26 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 6. Asymmetric Mossy Boulders, Vinyl Shrubs, Blossoms & Ground Ferns (Clamped Inside Plinth)
    const rockClusterA = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: 0.24 * S },
        { op: 'add', pos: [0.18 * S, 0.09 * S, 0.08 * S], r: 0.17 * S },
        { op: 'add', pos: [-0.14 * S, 0.10 * S, -0.09 * S], r: 0.15 * S }
    ], { resolution: 14, noiseAmp: 0.028 * S, seed: 31 }));
    const rockA = markNamedPart(makeMesh('spring_moss_boulder_l', rockClusterA, matStone));
    const rockDistA = L.rPlinth - 0.34 * S;
    rockA.position.set(Math.cos(2.45) * rockDistA, L.plinthH - 0.04 * S, Math.sin(2.45) * rockDistA);
    rockA.rotation.y = 0.4;
    animGroup.add(rockA);

    const rockClusterB = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], r: 0.20 * S },
        { op: 'add', pos: [-0.15 * S, 0.08 * S, 0.06 * S], r: 0.14 * S }
    ], { resolution: 12, noiseAmp: 0.024 * S, seed: 47 }));
    const rockB = makeMesh('spring_moss_boulder_r', rockClusterB, matStone);
    const rockDistB = L.rPlinth - 0.30 * S;
    rockB.position.set(Math.cos(-0.65) * rockDistB, L.plinthH - 0.04 * S, Math.sin(-0.65) * rockDistB);
    rockB.rotation.y = -0.7;
    animGroup.add(rockB);

    const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 53 });
    const petalPuffGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.15, seed: 67 });
    for (const [si, ang, rOff, hasPetal] of [
        [1, 2.20, L.rPlinth - 0.30 * S, true],
        [2, -0.92, L.rPlinth - 0.28 * S, true],
        [3, 0.92, L.rPlinth - 0.29 * S, false]
    ]) {
        const sx = Math.cos(ang) * rOff;
        const sz = Math.sin(ang) * rOff;
        const shrub = makeMesh(`spring_shrub_${si}`, shrubGeo, matMoss);
        shrub.position.set(sx, L.plinthH + 0.12 * S, sz);
        shrub.rotation.y = ang;
        animGroup.add(shrub);
        if (hasPetal) {
            const puff = makeMesh(`spring_blossom_${si}`, petalPuffGeo, matBlossom);
            puff.position.set(sx + 0.06 * S, L.plinthH + 0.24 * S, sz + 0.04 * S);
            animGroup.add(puff);
        }
    }
    shrubGeo.dispose();
    petalPuffGeo.dispose();

    for (const [fi, ang] of [[1, 2.75], [2, -0.38]]) {
        const fern = makeGroundFoliageClump(`spring_fern_${fi}`, matFern, { blades: 6, width: 0.16 * S, height: 0.28 * S, tiltDeg: 32 });
        const fd = L.rPlinth - 0.26 * S;
        fern.position.set(Math.cos(ang) * fd, L.plinthH - 0.01 * S, Math.sin(ang) * fd);
        fern.rotation.y = ang;
        animGroup.add(fern);
    }

    // 7. Optional Elven Sanctuary Arch, Hanging Lantern & Vine Garland
    let apexSocketY = L.crownY + 0.44 * S;
    if (L.hasSanctuaryArch) {
        const archBaseY = L.plinthH - 0.02 * S;
        const halfX = L.archSpanHalfX;
        const az = Math.max(L.archZ, -(L.rPlinth - 0.26 * S));
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.18 * S, 0.42 * S, 0.03 * S, 2, 2.4));

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const px = sgn * halfX;
            const pad = makeMesh(`sanctuary_pillar_pad_${sideTag}`, padGeo, matTrim);
            pad.position.set(px, archBaseY + 0.09 * S, az);
            animGroup.add(pad);
            archColliderNodes.push(pad);

            const archPts = [
                [px, archBaseY + 0.12 * S, az],
                [px * 1.04, archBaseY + (L.archApexY - archBaseY) * 0.42, az],
                [px * 0.80, archBaseY + (L.archApexY - archBaseY) * 0.78, az],
                [sgn * 0.06 * S, L.archApexY, az]
            ];
            const pillarArc = markNamedPart(makeMesh(
                `sanctuary_arch_pillar_${sideTag}`,
                makeTaperedTube(archPts, [0.16 * S, 0.14 * S, 0.12 * S, 0.10 * S], 18, 10, { profile: 'rect', squareness: 0.65 }),
                matStone
            ));
            animGroup.add(pillarArc);
            archColliderNodes.push(pillarArc);
        }
        padGeo.dispose();

        const keystone = markNamedPart(makeMesh('sanctuary_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.36 * S, 0.30 * S, 0.04 * S, 2, 2.4, 0.85)), matTrim));
        keystone.position.set(0, L.archApexY + 0.02 * S, az);
        animGroup.add(keystone);
        archColliderNodes.push(keystone);

        // Rear motif medallion on back of keystone for back_34 richness
        mountSurfaceDecal('sanctuary_keystone_back_emblem', keystone, emblemMat, [0.24 * S, 0.24 * S], {
            face: '-z',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });

        const crestGeo = makeLatheProfile([
            [0, 0],
            [0.09 * S, 0.04 * S],
            [0.11 * S, 0.14 * S],
            [0.04 * S, 0.28 * S],
            [0, 0.34 * S]
        ], 10);
        const archCrest = makeMesh('sanctuary_arch_crest', crestGeo, matBrass);
        archCrest.position.set(0, L.archApexY + 0.18 * S, az);
        animGroup.add(archCrest);
        apexSocketY = L.archApexY + 0.54 * S;

        // Asymmetric Hanging Healing Lantern on Left Arch Shoulder (+X)
        const lantAnchorX = halfX * 0.88;
        const lantAnchorY = archBaseY + (L.archApexY - archBaseY) * 0.68;
        const lantHangX = halfX * 0.88 + 0.34 * S;
        makeStrutBetween('lantern_bracket_arm', [lantAnchorX - 0.04 * S, lantAnchorY, az], [lantHangX + 0.04 * S, lantAnchorY + 0.04 * S, az], 0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lantHangX, lantAnchorY + 0.04 * S, az], [lantHangX, lantAnchorY - 0.20 * S, az], 0.012 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lantCap = makeMesh('sanctuary_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.09 * S, 0.08 * S], [0, 0.12 * S]], 8), matBrass);
        lantCap.position.set(lantHangX, lantAnchorY - 0.28 * S, az);
        const lantCore = markNamedPart(makeMesh('sanctuary_lantern_glow', makeLatheProfile([[0, 0], [0.075 * S, 0.02 * S], [0.085 * S, 0.11 * S], [0.07 * S, 0.20 * S], [0, 0.21 * S]], 8), matCrystal, false));
        lantCore.position.set(lantHangX, lantAnchorY - 0.48 * S, az);
        const lantBase = makeMesh('sanctuary_lantern_base', makeLatheProfile([[0, 0], [0.05 * S, 0.02 * S], [0.11 * S, 0.07 * S], [0, 0.08 * S]], 8), matBrass);
        lantBase.position.set(lantHangX, lantAnchorY - 0.55 * S, az);
        animGroup.add(lantCap, lantCore, lantBase);

        // Asymmetric Draping Vine & Blossom Garland on Right Arch Shoulder (-X)
        const vinePts = [
            [-halfX * 0.96, archBaseY + (L.archApexY - archBaseY) * 0.45, az + 0.10 * S],
            [-halfX * 0.82, archBaseY + (L.archApexY - archBaseY) * 0.72, az + 0.11 * S],
            [-halfX * 0.42, archBaseY + (L.archApexY - archBaseY) * 0.92, az + 0.10 * S],
            [-0.12 * S, L.archApexY - 0.04 * S, az + 0.12 * S]
        ];
        const vineMesh = makeMesh('sanctuary_arch_vine', makeTaperedTube(vinePts, [0.032 * S, 0.028 * S, 0.024 * S, 0.018 * S], 14, 6), matMoss);
        animGroup.add(vineMesh);

        const garlandLeafGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 79 });
        const garlandBloomGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 83 });
        for (const [gi, gx, gy] of [
            [1, -halfX * 0.84, archBaseY + (L.archApexY - archBaseY) * 0.68],
            [2, -halfX * 0.50, archBaseY + (L.archApexY - archBaseY) * 0.89],
            [3, -0.20 * S, L.archApexY - 0.02 * S]
        ]) {
            const gl = makeMesh(`arch_vine_leaf_${gi}`, garlandLeafGeo, matMoss);
            gl.position.set(gx, gy, az + 0.10 * S);
            const gb = makeMesh(`arch_vine_blossom_${gi}`, garlandBloomGeo, matBlossom);
            gb.position.set(gx + 0.04 * S, gy + 0.05 * S, az + 0.16 * S);
            animGroup.add(gl, gb);
        }
        garlandLeafGeo.dispose();
        garlandBloomGeo.dispose();
    }

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rBasin + 0.34 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexSocketY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0, L.crownY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(basinColliderNodes, { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (archColliderNodes.length > 0) {
        addAutoCollider(archColliderNodes, { name: 'col_sanctuary_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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