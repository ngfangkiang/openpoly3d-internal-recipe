// Asset: smooth_shore_stone | Pack: nature | OpenPoly3D V1.0 Recipe
// Water-worn coastal shore stone cluster with mineral veins, driftwood, optional tidepool flora & stacked cairn.
export const meta = {
    id: 'smooth_shore_stone',
    name: 'Smooth Shore Stone',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'coastal_diorama', 'night_bioluminescence'],
    sceneTags: ['stone', 'shore', 'coastal', 'pebble', 'rock', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_tide', options: ['granite_tide', 'basalt_wet', 'sandstone_cove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stoneWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasTidepoolAndFlora: { type: 'boolean', group: 'structure', default: true },
        hasStackedCairn: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Tidepool Stone', values: { colorway: 'granite_tide', accentColor: '', stoneWidth: 1.0, hasTidepoolAndFlora: true, hasStackedCairn: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Cove Pebble', values: { colorway: 'sandstone_cove', accentColor: '', stoneWidth: 0.80, hasTidepoolAndFlora: false, hasStackedCairn: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Cairn Boulder', values: { colorway: 'granite_tide', accentColor: '', stoneWidth: 1.25, hasTidepoolAndFlora: true, hasStackedCairn: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Basalt', values: { colorway: 'basalt_wet', accentColor: '#00E5FF', stoneWidth: 1.05, hasTidepoolAndFlora: true, hasStackedCairn: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Balanced Basalt Cairn', values: { colorway: 'basalt_wet', accentColor: '#FF9E2C', stoneWidth: 0.90, hasTidepoolAndFlora: false, hasStackedCairn: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coastal_driftwood_log', 'tidal_barnacle_boulder', 'shore_sea_grass_clump', 'weathered_wooden_pier_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_tide', 'basalt_wet', 'sandstone_cove'], 'granite_tide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stoneWidth = clamp(options.stoneWidth, 0.80, 1.25, 1.0);
    const hasTidepoolAndFlora = options.hasTidepoolAndFlora !== undefined ? Boolean(options.hasTidepoolAndFlora) : true;
    const hasStackedCairn = options.hasStackedCairn !== undefined ? Boolean(options.hasStackedCairn) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stoneWidth, hasTidepoolAndFlora, hasStackedCairn, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_tide: {
            hero: '#838C96', wet: '#58626E', sand: '#DEC492', wetSand: '#B59B6D',
            vein: '#D8DDE2', water: '#46B8C8', wood: '#9E856A', star: '#E86E52', glow: '#00E5FF'
        },
        basalt_wet: {
            hero: '#4E5661', wet: '#363D46', sand: '#C8B89A', wetSand: '#96876E',
            vein: '#8E99A6', water: '#2FA6BD', wood: '#7D6A56', star: '#F07A54', glow: '#00E5FF'
        },
        sandstone_cove: {
            hero: '#B89B78', wet: '#8B7154', sand: '#E6CFA0', wetSand: '#C2A87A',
            vein: '#E8DEC8', water: '#58C4C2', wood: '#A38360', star: '#DF644C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_tide;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rSandX: 0.72 * stoneWidth * S,
        rSandZ: 0.62 * stoneWidth * S,
        sandH: 0.085 * S,
        rHeroX: 0.44 * stoneWidth * S,
        rHeroY: 0.28 * S,
        rHeroZ: 0.36 * stoneWidth * S,
        heroCenterY: 0.25 * S,
        rPool: 0.16 * stoneWidth * S,
        poolY: 0.465 * S,
        rCairnMid: 0.145 * stoneWidth * S,
        rCairnTop: 0.092 * stoneWidth * S
    });

    const matHero = makeMat('mat_shore_stone_hero', 'stone_mineral', {
        color: pal.hero, roughness: 0.58, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm', aoBottom: 0.66
    });
    const matWet = makeMat('mat_shore_stone_wet', 'stone_mineral', {
        color: pal.wet, roughness: 0.38, metalness: 0.06,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.60
    });
    const matSand = makeMat('mat_shore_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.72
    });
    const matWetSand = makeMat('mat_shore_wet_sand', 'stone_mineral', {
        color: pal.wetSand, roughness: 0.68, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.68
    });
    const matVein = makeMat('mat_shore_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.34, metalness: 0.08
    });
    const matWood = makeMat('mat_shore_driftwood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matShell = makeMat('mat_shore_shell', 'stone_mineral', {
        color: '#EAE3D5', roughness: 0.82, metalness: 0.02
    });
    const matStar = makeMat('mat_shore_starfish', 'organic_skin', {
        color: pal.star, roughness: 0.44, metalness: 0.04
    });
    const matWater = makeMat('mat_shore_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false
    });
    const matGlow = makeMat('mat_shore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: '#2D6B4A', tipColor: '#66B56A'
    });
    const matGrass = makeMat('mat_shore_seagrass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        roughness: 0.74, metalness: 0.02, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_tide;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shore_stone_hero) matByName.mat_shore_stone_hero.color.set(p.hero);
        if (matByName.mat_shore_stone_wet) matByName.mat_shore_stone_wet.color.set(p.wet);
        if (matByName.mat_shore_sand) matByName.mat_shore_sand.color.set(p.sand);
        if (matByName.mat_shore_wet_sand) matByName.mat_shore_wet_sand.color.set(p.wetSand);
        if (matByName.mat_shore_vein) matByName.mat_shore_vein.color.set(p.vein);
        if (matByName.mat_shore_water) matByName.mat_shore_water.color.set(p.water);
        if (matByName.mat_shore_driftwood) matByName.mat_shore_driftwood.color.set(p.wood);
        if (matByName.mat_shore_starfish) matByName.mat_shore_starfish.color.set(p.star);
        if (matByName.mat_shore_glow) {
            matByName.mat_shore_glow.color.set(g);
            setDayEmissive(matByName.mat_shore_glow, g, 0.18);
            setNightEmissive(matByName.mat_shore_glow, g, 1.55);
        }
    });

    // 1. Stepped wet-sand plinth & dry-sand cushion (strictly non-coplanar, bottom >= 0)
    const wetRimGeo = makeLatheProfile([
        [0, 0],
        [L.rSandX * 0.96, 0],
        [L.rSandX * 1.02, L.sandH * 0.28],
        [L.rSandX * 0.94, L.sandH * 0.56],
        [0, L.sandH * 0.62]
    ], 22, [1.0, 1.0, L.rSandZ / L.rSandX]);
    const wetRim = markNamedPart(makeMesh('shore_wet_tide_rim', wetRimGeo, matWetSand));
    wetRim.position.set(0, 0, 0);
    animGroup.add(wetRim);

    const sandBedGeo = makeLatheProfile([
        [0, L.sandH * 0.18],
        [L.rSandX * 0.88, L.sandH * 0.18],
        [L.rSandX * 0.92, L.sandH * 0.58],
        [L.rSandX * 0.72, L.sandH * 0.98],
        [0, L.sandH * 1.12]
    ], 22, [1.0, 1.0, (L.rSandZ * 0.92) / L.rSandX]);
    const sandBed = markNamedPart(makeMesh('shore_sand_bed', sandBedGeo, matSand));
    sandBed.position.set(0.015 * S, 0, -0.01 * S);
    animGroup.add(sandBed);

    // 2. Hero tide-smoothed shore stone via makeImplicitBlob (organic pillowy boulder + optional shallow tidepool basin)
    const heroPrims = [
        { op: 'add', pos: [0, 0, 0], r: [L.rHeroX, L.rHeroY, L.rHeroZ] },
        { op: 'add', pos: [-L.rHeroX * 0.34, -L.rHeroY * 0.18, L.rHeroZ * 0.22], r: [L.rHeroX * 0.56, L.rHeroY * 0.72, L.rHeroZ * 0.62] },
        { op: 'add', pos: [L.rHeroX * 0.36, -L.rHeroY * 0.14, -L.rHeroZ * 0.18], r: [L.rHeroX * 0.58, L.rHeroY * 0.76, L.rHeroZ * 0.64] },
        { op: 'add', pos: [L.rHeroX * 0.08, L.rHeroY * 0.22, -L.rHeroZ * 0.16], r: [L.rHeroX * 0.62, L.rHeroY * 0.62, L.rHeroZ * 0.56] }
    ];
    if (hasTidepoolAndFlora && !hasStackedCairn) {
        heroPrims.push({
            op: 'sub',
            pos: [-L.rHeroX * 0.08, L.rHeroY * 0.92, L.rHeroZ * 0.08],
            r: [L.rPool * 1.15, L.rHeroY * 0.42, L.rPool * 0.98],
            k: 0.04 * S
        });
    }
    const heroGeo = makeImplicitBlob(heroPrims, {
        resolution: 22, blend: 0.14 * S, noiseAmp: 0.016 * S, noiseFreq: 3.4, creaseAO: 0.26, seed: 17
    });
    const heroStone = markNamedPart(makeMesh('hero_shore_stone', heroGeo, matHero));
    heroStone.position.set(0, L.heroCenterY, 0);
    animGroup.add(heroStone);

    // 3. Natural quartz mineral veins wrapping front & back-3/4 flanks
    const veinFrontPts = [
        [-L.rHeroX * 0.76, L.heroCenterY - 0.05 * S, L.rHeroZ * 0.42],
        [-L.rHeroX * 0.28, L.heroCenterY + 0.06 * S, L.rHeroZ * 0.86],
        [L.rHeroX * 0.26, L.heroCenterY + 0.01 * S, L.rHeroZ * 0.78],
        [L.rHeroX * 0.68, L.heroCenterY - 0.09 * S, L.rHeroZ * 0.34]
    ];
    const veinFront = makeMesh('hero_mineral_vein_front', makeTaperedTube(veinFrontPts, [0.012 * S, 0.022 * S, 0.018 * S, 0.010 * S], 14, 7, { profile: 'd_trim', aspect: 0.65 }), matVein);
    animGroup.add(veinFront);

    const veinBackPts = [
        [L.rHeroX * 0.64, L.heroCenterY - 0.04 * S, -L.rHeroZ * 0.44],
        [L.rHeroX * 0.14, L.heroCenterY + 0.09 * S, -L.rHeroZ * 0.82],
        [-L.rHeroX * 0.42, L.heroCenterY + 0.02 * S, -L.rHeroZ * 0.66]
    ];
    const veinBack = makeMesh('hero_mineral_vein_back', makeTaperedTube(veinBackPts, [0.011 * S, 0.020 * S, 0.010 * S], 12, 7, { profile: 'd_trim', aspect: 0.65 }), matVein);
    animGroup.add(veinBack);

    // 4. Subtle tide-mineral concentric decal on upper stone shoulder
    const tideDecalMat = makeCanvasDecal('mat_shore_tide_ring', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = 'rgba(235, 240, 242, 0.42)';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = 'rgba(215, 224, 230, 0.28)';
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.24, 0.4, Math.PI * 1.85);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('stone_tide_decal', heroStone, tideDecalMat, [0.24 * S, 0.24 * S], {
        face: '+y', shape: 'circle', offsetUV: [0.12 * S, -0.06 * S],
        surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Companion smooth cobbles (asymmetric 360-degree cluster, embedded into sand bed)
    const companionSpecs = [
        { name: 'companion_stone_front_l', pos: [-L.rHeroX * 0.84, 0.135 * S, L.rHeroZ * 0.68], r: 0.175 * S, sc: [1.28, 0.68, 1.05], rot: [0.05, 0.42, -0.06], mat: matWet, seed: 21 },
        { name: 'companion_stone_back_r', pos: [L.rHeroX * 0.82, 0.165 * S, -L.rHeroZ * 0.56], r: 0.205 * S, sc: [1.18, 0.78, 1.12], rot: [-0.04, -0.55, 0.05], mat: matHero, seed: 22 },
        { name: 'companion_stone_side_l', pos: [-L.rHeroX * 1.02, 0.105 * S, -L.rHeroZ * 0.14], r: 0.145 * S, sc: [1.32, 0.52, 0.96], rot: [0.03, 0.24, 0.04], mat: matVein, seed: 23 },
        { name: 'companion_stone_back_l', pos: [-L.rHeroX * 0.54, 0.140 * S, -L.rHeroZ * 0.88], r: 0.165 * S, sc: [1.15, 0.72, 1.02], rot: [-0.05, 0.78, -0.03], mat: matWet, seed: 24 }
    ];
    let frontLeftCobble = null;
    for (const cs of companionSpecs) {
        const cGeo = makeSmoothBlob(cs.r, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: cs.sc[0], scaleY: cs.sc[1], scaleZ: cs.sc[2], seed: cs.seed });
        const cMesh = markNamedPart(makeMesh(cs.name, cGeo, cs.mat));
        cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        cMesh.rotation.set(cs.rot[0] + (rand() - 0.5) * 0.04, cs.rot[1], cs.rot[2] + (rand() - 0.5) * 0.04);
        animGroup.add(cMesh);
        if (cs.name === 'companion_stone_front_l') frontLeftCobble = cMesh;
    }

    // 6. Tertiary smooth shore pebbles scattered around sand bed perimeter
    const pebbleSpecs = [
        [0.44 * stoneWidth * S, 0.072 * S, 0.44 * stoneWidth * S, 0.074 * S, 1.32, 0.56, 1.02, matWet, 31],
        [0.58 * stoneWidth * S, 0.068 * S, 0.14 * stoneWidth * S, 0.062 * S, 1.18, 0.52, 0.94, matVein, 32],
        [-0.12 * stoneWidth * S, 0.074 * S, 0.50 * stoneWidth * S, 0.068 * S, 1.25, 0.50, 0.92, matHero, 33],
        [-0.56 * stoneWidth * S, 0.066 * S, 0.16 * stoneWidth * S, 0.056 * S, 1.22, 0.54, 1.05, matVein, 34],
        [0.16 * stoneWidth * S, 0.072 * S, -0.49 * stoneWidth * S, 0.066 * S, 1.28, 0.58, 0.98, matWet, 35],
        [-0.44 * stoneWidth * S, 0.068 * S, -0.42 * stoneWidth * S, 0.058 * S, 1.16, 0.55, 0.92, matHero, 36]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, py, pz, pr, sx, sy, sz, pMat, pSeed] = pebbleSpecs[i];
        const pGeo = makeSmoothBlob(pr, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed });
        const pMesh = makeMesh(`shore_pebble_${i + 1}`, pGeo, pMat);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(pMesh);
    }

    // 7. Always-on asymmetric focal accent: smooth water-worn driftwood branch nestled at front-right
    const driftPts = [
        [L.rHeroX * 0.42, 0.085 * S, L.rHeroZ * 0.72],
        [L.rHeroX * 0.68, 0.115 * S, L.rHeroZ * 0.54],
        [L.rHeroX * 0.92, 0.095 * S, L.rHeroZ * 0.22],
        [L.rHeroX * 1.06, 0.072 * S, -L.rHeroZ * 0.06]
    ];
    const driftwood = markNamedPart(makeMesh('shore_driftwood_branch', makeTaperedTube(driftPts, [0.036 * S, 0.044 * S, 0.034 * S, 0.022 * S], 14, 8), matWood));
    animGroup.add(driftwood);

    const twigPts = [
        [L.rHeroX * 0.68, 0.115 * S, L.rHeroZ * 0.52],
        [L.rHeroX * 0.80, 0.165 * S, L.rHeroZ * 0.64],
        [L.rHeroX * 0.88, 0.190 * S, L.rHeroZ * 0.72]
    ];
    const driftTwig = makeMesh('shore_driftwood_twig', makeTaperedTube(twigPts, [0.022 * S, 0.016 * S, 0.010 * S], 8, 7), matWood);
    animGroup.add(driftTwig);

    // 8. Structure Toggle A: Tidepool water lens, barnacles, vinyl starfish, shells, seagrass & bioluminescent sea glass
    if (hasTidepoolAndFlora) {
        if (!hasStackedCairn) {
            const waterGeo = makeLatheProfile([
                [0, -0.012 * S],
                [L.rPool * 0.96, -0.008 * S],
                [L.rPool * 1.02, 0.0],
                [L.rPool * 0.88, 0.008 * S],
                [0, 0.010 * S]
            ], 20, [1.0, 1.0, 0.86]);
            const tideWater = markNamedPart(makeMesh('tidepool_water_surface', waterGeo, matWater, false));
            tideWater.position.set(-L.rHeroX * 0.08, L.poolY, L.rHeroZ * 0.08);
            animGroup.add(tideWater);
        }

        const glowPebbleGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.05, seed: 51 });
        const glow1 = markNamedPart(makeMesh('tidepool_glow_pebble_1', glowPebbleGeo, matGlow, false));
        glow1.position.set(-L.rHeroX * 0.14, hasStackedCairn ? 0.105 * S : L.poolY - 0.014 * S, hasStackedCairn ? L.rHeroZ * 0.92 : L.rHeroZ * 0.12);
        const glow2 = makeMesh('tidepool_glow_pebble_2', glowPebbleGeo, matGlow, false);
        glow2.position.set(L.rHeroX * 0.04, hasStackedCairn ? 0.095 * S : L.poolY - 0.016 * S, hasStackedCairn ? L.rHeroZ * 1.04 : L.rHeroZ * 0.02);
        glow2.scale.setScalar(0.76);
        animGroup.add(glow1, glow2);
        glowPebbleGeo.dispose();

        // Chunky vinyl barnacle cluster embedded into wet flanks
        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.032 * S, 0.018 * S],
            [0.022 * S, 0.036 * S],
            [0.014 * S, 0.038 * S],
            [0.010 * S, 0.024 * S],
            [0, 0.022 * S]
        ], 9);
        const barnacleSpots = [
            [L.rHeroX * 0.86, 0.18 * S, L.rHeroZ * 0.28, [0.22, 0, -1.15], 1.05],
            [L.rHeroX * 0.82, 0.23 * S, L.rHeroZ * 0.14, [0.12, 0, -1.05], 0.82],
            [L.rHeroX * 0.78, 0.15 * S, L.rHeroZ * 0.36, [0.35, 0, -1.20], 0.72],
            [-L.rHeroX * 0.74, 0.20 * S, -L.rHeroZ * 0.42, [-0.28, 0, 1.12], 0.92]
        ];
        for (let b = 0; b < barnacleSpots.length; b++) {
            const [bx, by, bz, brot, bsc] = barnacleSpots[b];
            const bm = makeMesh(`shore_barnacle_${b + 1}`, barnacleGeo, matShell);
            bm.position.set(bx, by, bz);
            bm.rotation.set(brot[0], brot[1], brot[2]);
            bm.scale.setScalar(bsc);
            animGroup.add(bm);
        }
        barnacleGeo.dispose();

        // Charming 5-arm vinyl starfish resting on front-left companion stone
        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rad = k % 2 === 0 ? 0.088 * S : 0.038 * S;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.022 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });
        const starfish = markNamedPart(makeMesh('shore_starfish', starGeo, matStar));
        const starX = frontLeftCobble ? frontLeftCobble.position.x + 0.02 * S : -L.rHeroX * 0.80;
        const starZ = frontLeftCobble ? frontLeftCobble.position.z + 0.02 * S : L.rHeroZ * 0.70;
        starfish.position.set(starX, 0.238 * S, starZ);
        starfish.rotation.set(0.18, 0.45, -0.14);
        animGroup.add(starfish);

        // Two smooth coastal shells embedded in front sand
        const shellGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 5.0, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.05, seed: 61 });
        const shell1 = makeMesh('shore_shell_1', shellGeo, matShell);
        shell1.position.set(0.18 * stoneWidth * S, 0.080 * S, 0.46 * stoneWidth * S);
        shell1.rotation.set(0.12, 0.65, -0.08);
        const shell2 = makeMesh('shore_shell_2', shellGeo, matShell);
        shell2.position.set(-0.34 * stoneWidth * S, 0.078 * S, 0.48 * stoneWidth * S);
        shell2.rotation.set(-0.08, -1.10, 0.14);
        shell2.scale.setScalar(0.78);
        animGroup.add(shell1, shell2);
        shellGeo.dispose();

        // Grounded seagrass tufts nestled in stone crevices
        const kelp1 = markNamedPart(makeGroundFoliageClump('shore_seagrass_tuft_1', matGrass, { blades: 6, width: 0.18 * S, height: 0.22 * S, tiltDeg: 20, shadow: true }));
        kelp1.position.set(L.rHeroX * 0.56, 0.068 * S, -L.rHeroZ * 0.68);
        const kelp2 = makeGroundFoliageClump('shore_seagrass_tuft_2', matGrass, { blades: 5, width: 0.15 * S, height: 0.17 * S, tiltDeg: 24, shadow: true });
        kelp2.position.set(-L.rHeroX * 0.72, 0.068 * S, -L.rHeroZ * 0.52);
        kelp2.rotation.y = 1.25;
        animGroup.add(kelp1, kelp2);
    }

    // 9. Structure Toggle B: Balanced smooth shore-stone cairn perched atop hero boulder
    const cairnNodes = [];
    let topStackY = L.heroCenterY + L.rHeroY + 0.01 * S;
    if (hasStackedCairn) {
        const midGeo = makeSmoothBlob(L.rCairnMid, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.26, scaleY: 0.48, scaleZ: 1.08, seed: 71 });
        const cairnMid = markNamedPart(makeMesh('cairn_stone_mid', midGeo, matWet));
        const midY = L.heroCenterY + L.rHeroY + L.rCairnMid * 0.34;
        cairnMid.position.set(0.02 * S, midY, -0.02 * S);
        cairnMid.rotation.set(0.03, 0.38, -0.04);
        animGroup.add(cairnMid);
        cairnNodes.push(cairnMid);

        const topGeo = makeSmoothBlob(L.rCairnTop, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.18, scaleY: 0.54, scaleZ: 1.02, seed: 72 });
        const cairnTop = markNamedPart(makeMesh('cairn_stone_top', topGeo, matVein));
        const topY = midY + L.rCairnMid * 0.42 + L.rCairnTop * 0.36;
        cairnTop.position.set(0.01 * S, topY, -0.015 * S);
        cairnTop.rotation.set(-0.04, -0.52, 0.05);
        animGroup.add(cairnTop);
        cairnNodes.push(cairnTop);

        const markerGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.0, seed: 73 });
        const cairnGlow = makeMesh('cairn_glow_pebble', markerGeo, matGlow, false);
        cairnGlow.position.set(0.02 * S + L.rCairnMid * 0.72, midY + L.rCairnMid * 0.16, 0.02 * S);
        animGroup.add(cairnGlow);
        cairnNodes.push(cairnGlow);

        topStackY = topY + L.rCairnTop * 0.54;
    }

    // 10. Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.sandH, L.rSandZ * 0.85], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([wetRim, sandBed, heroStone], { name: 'col_shore_stone_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (cairnNodes.length > 0) {
        addAutoCollider(cairnNodes, { name: 'col_shore_cairn', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}