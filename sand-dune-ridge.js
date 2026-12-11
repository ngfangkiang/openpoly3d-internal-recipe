// Asset: sand_dune_ridge | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Style: vinyl_chibi miniature desert diorama
// Sculpted S-curve barchan dune ridge, wind ripples, sandstone outcrops, caravan waymarker & night lantern

export const meta = {
    id: 'sand_dune_ridge',
    name: 'Sand Dune Ridge',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['desert', 'sand_dune', 'ridge', 'arid', 'terrain', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ridgeHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        ridgeSpread: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasWaymarkerAndOutcrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sahara Gold Ridge',
            values: { colorway: 'sahara_gold', accentColor: '', ridgeHeight: 1.55, ridgeSpread: 4.4, hasWaymarkerAndOutcrops: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Drift Mound',
            values: { colorway: 'sahara_gold', accentColor: '', ridgeHeight: 1.15, ridgeSpread: 3.6, hasWaymarkerAndOutcrops: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Red Mesa Ridge',
            values: { colorway: 'red_mesa', accentColor: '', ridgeHeight: 2.05, ridgeSpread: 5.2, hasWaymarkerAndOutcrops: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Caravan Beacon',
            values: { colorway: 'moonlit_oasis', accentColor: '#FF9E2C', ridgeHeight: 1.65, ridgeSpread: 4.4, hasWaymarkerAndOutcrops: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wind-Swept Crest',
            values: { colorway: 'red_mesa', accentColor: '#00E5FF', ridgeHeight: 1.9, ridgeSpread: 4.8, hasWaymarkerAndOutcrops: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_oasis_palm', 'sandstone_ruin_arch', 'nomad_supply_tent', 'canyon_hoodoo_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeLatheProfile, makeSubdividedSheet,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_oasis'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ridgeHeight = clamp(options.ridgeHeight, 1.15, 2.05, 1.55);
    const ridgeSpread = clamp(options.ridgeSpread, 3.6, 5.2, 4.4);
    const hasWaymarkerAndOutcrops = options.hasWaymarkerAndOutcrops !== undefined ? Boolean(options.hasWaymarkerAndOutcrops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, ridgeHeight, ridgeSpread, hasWaymarkerAndOutcrops, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            sand: '#E2C285', crest: '#F1D9A4', stone: '#B67B4B', plinth: '#8C5B38',
            timber: '#734B2D', cloth: '#C93B4B', glaze: '#C75B39', cactus: '#4B8B52',
            brass: '#D4A24C', glow: '#FF9E2C'
        },
        red_mesa: {
            sand: '#D48A62', crest: '#E6A882', stone: '#9E4D36', plinth: '#6E3526',
            timber: '#5C3924', cloth: '#2F6FD6', glaze: '#E09A3E', cactus: '#5A7D43',
            brass: '#C99546', glow: '#FF9E2C'
        },
        moonlit_oasis: {
            sand: '#C9BEA8', crest: '#E2D9C5', stone: '#76747D', plinth: '#54535E',
            timber: '#5E4636', cloth: '#3B8C5A', glaze: '#3A7D8C', cactus: '#3B7A62',
            brass: '#D4B05A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (ridgeSpread + 0.72) * S,
        plinthH: 0.24 * S,
        plinthD: 3.55 * S,
        sandBedW: (ridgeSpread + 0.52) * S,
        sandBedH: 0.14 * S,
        sandBedD: 3.32 * S,
        ridgeSpan: ridgeSpread * S,
        ridgeH: ridgeHeight * S,
        crestShiftZ: 0.34 * S,
        hasWaymarkerAndOutcrops: hasWaymarkerAndOutcrops ? 1 : 0
    });

    const matSand = makeMat('mat_dune_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCrest = makeMat('mat_dune_crest', 'secondary_trim', {
        color: pal.crest, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_dune_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_dune_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_dune_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_dune_pennant', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlaze = makeMat('mat_dune_terracotta', 'secondary_trim', {
        color: pal.glaze, roughness: 0.28, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matCactus = makeMat('mat_dune_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBrass = makeMat('mat_dune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_dune_lantern_glass', 'glass_clear', {
        color: '#FFE6B8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dune_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matScrub = makeMat('mat_dune_scrub', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: '#7A7B3F', tipColor: '#C9B368' }),
        alphaTest: 0.35, roughness: 0.84, metalness: 0.0, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dune_sand) matByName.mat_dune_sand.color.set(p.sand);
        if (matByName.mat_dune_crest) matByName.mat_dune_crest.color.set(p.crest);
        if (matByName.mat_dune_sandstone) matByName.mat_dune_sandstone.color.set(p.stone);
        if (matByName.mat_dune_plinth) matByName.mat_dune_plinth.color.set(p.plinth);
        if (matByName.mat_dune_timber) matByName.mat_dune_timber.color.set(p.timber);
        if (matByName.mat_dune_pennant) matByName.mat_dune_pennant.color.set(p.cloth);
        if (matByName.mat_dune_terracotta) matByName.mat_dune_terracotta.color.set(p.glaze);
        if (matByName.mat_dune_cactus) matByName.mat_dune_cactus.color.set(p.cactus);
        if (matByName.mat_dune_brass) matByName.mat_dune_brass.color.set(p.brass);
        if (matByName.mat_dune_lantern_glow) {
            matByName.mat_dune_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dune_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_dune_lantern_glow, g, 1.55);
        }
    });

    // Base Diorama Plinth & Stepped Sand Bed
    const plinth = markNamedPart(makeMesh(
        'dune_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45, 0.96),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandBedY = L.plinthH - 0.02 * S;
    const sandBed = markNamedPart(makeMesh(
        'dune_sand_bed',
        makeRoundedBox(L.sandBedW, L.sandBedH, L.sandBedD, 0.07 * S, 2, 2.4),
        matSand
    ));
    sandBed.position.set(0, sandBedY + L.sandBedH * 0.5, 0);
    animGroup.add(sandBed);

    const bedTopY = sandBedY + L.sandBedH;
    const halfSpan = L.ridgeSpan * 0.48;

    // Exact S-curve ridge spine & surface height estimator for grounded placement
    const evalSpineZ = (u) => Math.sin((u - 0.5) * Math.PI * 1.15) * L.crestShiftZ;
    const evalSpineHeight = (u) => {
        const bell = Math.sin(Math.PI * Math.pow(Math.max(0, Math.min(1, u)), 0.88));
        const twinWave = 0.86 + 0.14 * Math.cos((u - 0.38) * Math.PI * 2.2);
        return L.ridgeH * (0.20 + 0.80 * bell * twinWave);
    };
    const evalDuneSurfaceY = (x, z) => {
        const u = Math.max(0, Math.min(1, (x + halfSpan) / (2 * halfSpan)));
        const cz = evalSpineZ(u);
        const hPeak = evalSpineHeight(u);
        const dz = z - cz;
        const halfDepth = dz >= 0 ? 1.12 * S : 0.84 * S;
        const falloff = Math.max(0, 1 - Math.abs(dz) / halfDepth);
        return bedTopY + hPeak * Math.pow(falloff, 1.35) * 0.88;
    };

    // Primary S-Curve Barchan Dune Ridge (Asymmetric windward +Z / slip-face -Z)
    const duneProfile = [
        [0.0, -0.82], [0.0, 0.05], [0.0, 1.06],
        [0.24, 0.90], [0.54, 0.58], [0.84, 0.24],
        [1.0, 0.04], [0.92, -0.14], [0.64, -0.42], [0.32, -0.66]
    ];
    const ridgePath = [];
    const ridgeStations = [];
    const spineSamples = 9;
    for (let i = 0; i <= spineSamples; i++) {
        const u = i / spineSamples;
        const px = -halfSpan + u * (2 * halfSpan);
        const pz = evalSpineZ(u);
        ridgePath.push([px, bedTopY - 0.05 * S, pz]);
        const hScale = evalSpineHeight(u);
        const dScale = (0.58 + 0.50 * Math.sin(Math.PI * u)) * S;
        ridgeStations.push({ t: u, profile: duneProfile, scaleX: hScale, scaleY: dScale });
    }
    const duneMainGeo = makeLoftSurface(ridgePath, ridgeStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const duneMain = markNamedPart(makeMesh('dune_ridge_main', duneMainGeo, matSand));
    animGroup.add(duneMain);

    // Crest Sunlit Sand Cap (soft wind-blown highlight strip along top ridge)
    const crestPts = [];
    const crestRadii = [];
    for (let i = 0; i <= 8; i++) {
        const u = 0.08 + (i / 8) * 0.84;
        const px = -halfSpan + u * (2 * halfSpan);
        const pz = evalSpineZ(u) + 0.05 * S;
        const py = bedTopY + evalSpineHeight(u) - 0.08 * S;
        crestPts.push([px, py, pz]);
        crestRadii.push((0.08 + 0.11 * Math.sin(Math.PI * (i / 8))) * S);
    }
    const duneCrest = markNamedPart(makeMesh(
        'dune_ridge_crest_drift',
        makeTaperedTube(crestPts, crestRadii, lodSeg(14, 8), 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0] }),
        matCrest
    ));
    animGroup.add(duneCrest);

    // Secondary Flanking Drifts (front-left, rear-right, back-left for 360-degree massing)
    const flankSpecs = [
        { name: 'dune_flank_front_l', x: -halfSpan * 0.44, z: 0.72 * S, r: 0.78 * S, sx: 1.48, sy: 0.58, sz: 0.92, ry: 0.24, mat: matCrest },
        { name: 'dune_flank_rear_r', x: halfSpan * 0.42, z: -0.70 * S, r: 0.76 * S, sx: 1.42, sy: 0.62, sz: 0.95, ry: -0.28, mat: matSand },
        { name: 'dune_drift_back_l', x: -halfSpan * 0.36, z: -0.78 * S, r: 0.64 * S, sx: 1.32, sy: 0.52, sz: 0.86, ry: 0.18, mat: matSand }
    ];
    for (const fl of flankSpecs) {
        const g = makeSmoothBlob(fl.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.08, scaleX: fl.sx, scaleY: fl.sy, scaleZ: fl.sz, seed: Math.floor(rand() * 900) });
        const m = markNamedPart(makeMesh(fl.name, g, fl.mat));
        m.position.set(fl.x, bedTopY + fl.r * fl.sy * 0.28, fl.z);
        m.rotation.y = fl.ry;
        animGroup.add(m);
    }

    // Wind-Sculpted Sand Ripple Ribs (front windward & rear shoulder readability)
    const rippleSpecs = [
        { u0: 0.18, u1: 0.58, zOff: 0.52 * S, r: 0.055 * S },
        { u0: 0.34, u1: 0.78, zOff: 0.78 * S, r: 0.050 * S },
        { u0: 0.12, u1: 0.46, zOff: 0.96 * S, r: 0.044 * S },
        { u0: 0.46, u1: 0.86, zOff: -0.48 * S, r: 0.048 * S },
        { u0: 0.22, u1: 0.62, zOff: -0.68 * S, r: 0.044 * S }
    ];
    rippleSpecs.forEach((rp, idx) => {
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 5; k++) {
            const f = k / 5;
            const u = rp.u0 + f * (rp.u1 - rp.u0);
            const px = -halfSpan + u * (2 * halfSpan);
            const pz = Math.max(-L.sandBedD * 0.42, Math.min(L.sandBedD * 0.42, evalSpineZ(u) + rp.zOff + Math.sin(f * Math.PI) * 0.08 * S));
            const py = evalDuneSurfaceY(px, pz) - 0.015 * S;
            pts.push([px, py, pz]);
            rads.push(rp.r * (0.35 + 0.65 * Math.sin(Math.PI * f)));
        }
        const rib = makeMesh(
            `sand_ripple_${idx + 1}`,
            makeTaperedTube(pts, rads, lodSeg(10, 6), 6, { profile: 'd_trim', aspect: 0.48, normalHint: [0, 1, 0] }),
            idx % 2 === 0 ? matCrest : matSand
        );
        animGroup.add(rib);
    });

    // Wind-Carved Sandstone Strata Slabs (always present for rock/sand material contrast)
    const slabLeftGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.36 * S, 0.12 * S, 0], b: [0.36 * S, 0.22 * S, 0.08 * S], r: 0.24 * S },
        { op: 'add', a: [-0.14 * S, 0.26 * S, -0.06 * S], b: [0.22 * S, 0.34 * S, 0.04 * S], r: 0.18 * S },
        { op: 'sub', pos: [0.06 * S, 0.18 * S, 0.26 * S], r: 0.14 * S }
    ], { resolution: 16, blend: 0.12, noiseAmp: 0.025, seed: 31 })));
    const slabLeft = markNamedPart(makeMesh('sandstone_slab_l', slabLeftGeo, matStone));
    const slabLX = -halfSpan * 0.68, slabLZ = 0.62 * S;
    slabLeft.position.set(slabLX, evalDuneSurfaceY(slabLX, slabLZ) - 0.10 * S, slabLZ);
    slabLeft.rotation.set(0.06, 0.42, -0.08);
    animGroup.add(slabLeft);

    const slabRightGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.28 * S, 0.10 * S, -0.04 * S], b: [0.32 * S, 0.18 * S, 0.06 * S], r: 0.22 * S },
        { op: 'add', a: [0.04 * S, 0.24 * S, 0], b: [0.24 * S, 0.28 * S, -0.04 * S], r: 0.15 * S }
    ], { resolution: 16, blend: 0.12, noiseAmp: 0.025, seed: 47 })));
    const slabRight = markNamedPart(makeMesh('sandstone_slab_r', slabRightGeo, matStone));
    const slabRX = halfSpan * 0.66, slabRZ = -0.34 * S;
    slabRight.position.set(slabRX, evalDuneSurfaceY(slabRX, slabRZ) - 0.09 * S, slabRZ);
    slabRight.rotation.set(-0.05, -0.55, 0.07);
    animGroup.add(slabRight);

    // Desert Pebbles (tertiary grounding scatter)
    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.1 });
    for (const [pi, px, pz, sc] of [
        [1, -halfSpan * 0.42, 1.06 * S, 1.15],
        [2, halfSpan * 0.28, 1.02 * S, 0.92],
        [3, halfSpan * 0.50, -0.96 * S, 1.08]
    ]) {
        const peb = makeMesh(`desert_pebble_${pi}`, pebbleGeo, matStone);
        peb.position.set(px, evalDuneSurfaceY(px, pz) - 0.02 * S, pz);
        peb.scale.setScalar(sc);
        peb.rotation.set(0.08 * pi, pi * 1.1, -0.05 * pi);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Half-Buried Glazed Terracotta Amphora (glossy focal contrast in sheltered +Z pocket)
    const jarX = halfSpan * 0.46, jarZ = 0.84 * S;
    const jarY = evalDuneSurfaceY(jarX, jarZ) - 0.04 * S;
    const jarGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.22 * S, 0.16 * S], [0.20 * S, 0.32 * S],
        [0.10 * S, 0.42 * S], [0.13 * S, 0.48 * S], [0.09 * S, 0.49 * S], [0, 0.45 * S]
    ], lodSeg(14, 10));
    const jarMesh = markNamedPart(makeMesh('desert_terracotta_jar', jarGeo, matGlaze));
    jarMesh.position.set(jarX, jarY, jarZ);
    jarMesh.rotation.set(0.46, -0.35, -0.52);
    animGroup.add(jarMesh);

    const jarBandGeo = makeLatheProfile([
        [0.215 * S, 0.18 * S], [0.228 * S, 0.21 * S], [0.222 * S, 0.25 * S], [0.208 * S, 0.26 * S]
    ], lodSeg(14, 10));
    const jarBand = makeMesh('desert_terracotta_band', jarBandGeo, matBrass);
    jarBand.position.copy(jarMesh.position);
    jarBand.rotation.copy(jarMesh.rotation);
    animGroup.add(jarBand);

    // Embedded Sandstone Sunburst Relic Tablet (always visible on back-3/4 slope)
    const steleX = -halfSpan * 0.18, steleZ = -0.78 * S;
    const steleY = evalDuneSurfaceY(steleX, steleZ) + 0.16 * S;
    const steleMesh = markNamedPart(makeMesh(
        'desert_relic_stele',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.16 * S, 0.03 * S, 2, 2.45, 0.88)),
        matStone
    ));
    steleMesh.position.set(steleX, steleY, steleZ);
    steleMesh.rotation.set(-0.18, Math.PI + 0.22, 0.06);
    animGroup.add(steleMesh);

    const glyphDecalMat = makeCanvasDecal('mat_dune_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stone, primaryColor: '#E6B84C', accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14 });
    mountSurfaceDecal('relic_stele_glyph', steleMesh, glyphDecalMat, [0.38 * S, 0.48 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    if (hasWaymarkerAndOutcrops) {
        // Hero Porous Sandstone Outcrop Hoodoo (left-rear asymmetric massing)
        const outcropGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', a: [0, 0.10 * S, 0], b: [0.08 * S, 0.72 * S, -0.06 * S], r: [0.38 * S, 0.28 * S] },
            { op: 'add', a: [-0.24 * S, 0.54 * S, 0.04 * S], b: [0.34 * S, 0.66 * S, -0.08 * S], r: 0.24 * S },
            { op: 'add', a: [-0.14 * S, 0.86 * S, -0.04 * S], b: [0.20 * S, 0.92 * S, 0.02 * S], r: 0.20 * S },
            { op: 'sub', pos: [0.02 * S, 0.36 * S, 0.28 * S], r: 0.18 * S },
            { op: 'sub', pos: [-0.18 * S, 0.42 * S, -0.26 * S], r: 0.15 * S }
        ], { resolution: 18, blend: 0.14, noiseAmp: 0.03, seed: 83 })));
        const outcropHero = markNamedPart(makeMesh('sandstone_outcrop_hero', outcropGeo, matStone));
        const outX = -halfSpan * 0.56, outZ = -0.36 * S;
        outcropHero.position.set(outX, evalDuneSurfaceY(outX, outZ) - 0.14 * S, outZ);
        outcropHero.rotation.set(0.04, 0.35, -0.05);
        animGroup.add(outcropHero);

        // Caravan Waymarker Cairn & Brass Lantern Post (hero focal accent on right-of-center crest)
        const wmX = halfSpan * 0.28, wmZ = evalSpineZ(0.64) + 0.16 * S;
        const wmBaseY = evalDuneSurfaceY(wmX, wmZ) - 0.04 * S;

        for (const [ci, cr, cy, sy] of [[1, 0.22 * S, 0.08 * S, 0.52], [2, 0.16 * S, 0.22 * S, 0.56], [3, 0.11 * S, 0.34 * S, 0.62]]) {
            const cairn = makeMesh(
                `waymarker_cairn_${ci}`,
                makeSmoothBlob(cr, { wSeg: 9, hSeg: 7, amp: 0.10, scaleX: 1.2, scaleY: sy, scaleZ: 1.15, seed: 10 + ci }),
                matStone
            );
            cairn.position.set(wmX + (ci - 2) * 0.02 * S, wmBaseY + cy, wmZ);
            animGroup.add(cairn);
        }

        const postTopY = wmBaseY + 1.48 * S;
        const postMesh = markNamedPart(makeMesh(
            'waymarker_post',
            makeTaperedTube([[wmX, wmBaseY + 0.06 * S, wmZ], [wmX + 0.04 * S, wmBaseY + 0.82 * S, wmZ - 0.02 * S], [wmX + 0.08 * S, postTopY, wmZ - 0.03 * S]], [0.068 * S, 0.058 * S, 0.048 * S], 8, 8),
            matTimber
        ));
        animGroup.add(postMesh);

        const postCollar = makeMesh('waymarker_post_collar', makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5), matBrass);
        postCollar.position.set(wmX + 0.07 * S, postTopY - 0.14 * S, wmZ - 0.03 * S);
        animGroup.add(postCollar);

        const armEnd = [wmX + 0.56 * S, postTopY - 0.12 * S, wmZ + 0.12 * S];
        makeStrutBetween('waymarker_cross_arm', [wmX + 0.06 * S, postTopY - 0.14 * S, wmZ - 0.03 * S], armEnd, 0.034 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('waymarker_brace', [wmX + 0.06 * S, postTopY - 0.44 * S, wmZ - 0.02 * S], [wmX + 0.34 * S, postTopY - 0.13 * S, wmZ + 0.05 * S], 0.024 * S, matTimber, { parent: animGroup, embed: 0.025 * S });

        // Hanging Caravan Sunburst Signboard
        const signBoard = markNamedPart(makeMesh(
            'waymarker_signboard',
            makeRoundedBox(0.54 * S, 0.24 * S, 0.07 * S, 0.02 * S, 2, 2.45),
            matTimber
        ));
        signBoard.position.set(wmX - 0.12 * S, wmBaseY + 1.02 * S, wmZ + 0.05 * S);
        signBoard.rotation.set(0, 0.18, 0.05);
        animGroup.add(signBoard);

        const sunDecalMat = makeCanvasDecal('mat_dune_sunburst', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.timber, primaryColor: '#F2C14E', accentColor: pal.cloth
            });
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('waymarker_sign_sunburst', signBoard, sunDecalMat, [0.42 * S, 0.17 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Suspended Brass & Amber-Glass Desert Lantern (localized night beacon)
        const lantX = armEnd[0] - 0.06 * S, lantZ = armEnd[2] - 0.02 * S;
        const lantTopY = armEnd[1] - 0.16 * S;
        makeStrutBetween('lantern_hang_chain', [lantX, armEnd[1], lantZ], [lantX, lantTopY + 0.03 * S, lantZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lantCapGeo = makeLatheProfile([
            [0, 0.08 * S], [0.06 * S, 0.05 * S], [0.13 * S, 0], [0, 0]
        ], 10);
        const lantCap = markNamedPart(makeMesh('waymarker_lantern_cap', lantCapGeo, matBrass));
        lantCap.position.set(lantX, lantTopY - 0.02 * S, lantZ);
        animGroup.add(lantCap);

        const lantBaseGeo = makeLatheProfile([
            [0, -0.05 * S], [0.09 * S, -0.03 * S], [0.12 * S, 0], [0, 0]
        ], 10);
        const lantBase = makeMesh('waymarker_lantern_base', lantBaseGeo, matBrass);
        lantBase.position.set(lantX, lantTopY - 0.24 * S, lantZ);
        animGroup.add(lantBase);

        const lantGlassGeo = makeLatheProfile([
            [0.085 * S, 0], [0.10 * S, 0.11 * S], [0.092 * S, 0.22 * S]
        ], 10);
        const lantGlass = makeMesh('waymarker_lantern_glass', lantGlassGeo, matGlass, false);
        lantGlass.position.set(lantX, lantTopY - 0.24 * S, lantZ);
        animGroup.add(lantGlass);

        const lantCore = markNamedPart(makeMesh(
            'waymarker_lantern_core',
            makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.45 }),
            matGlow,
            false
        ));
        lantCore.position.set(lantX, lantTopY - 0.13 * S, lantZ);
        animGroup.add(lantCore);

        // Wind-Swept Caravan Pennant Flag
        const pennantGeo = makeSubdividedSheet(0.56 * S, 0.26 * S, 0.014 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.42, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const pennant = markNamedPart(makeMesh('waymarker_pennant', pennantGeo, matCloth));
        pennant.position.set(wmX + 0.08 * S, postTopY - 0.02 * S, wmZ - 0.03 * S);
        pennant.rotation.set(0, -0.32, -Math.PI * 0.46);
        animGroup.add(pennant);

        // Chunky Vinyl Barrel Cacti Cluster & Desert Scrub Tufts
        const cactusBodyGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.04 * S], [0.19 * S, 0.18 * S], [0.17 * S, 0.34 * S], [0.10 * S, 0.42 * S], [0, 0.44 * S]
        ], 10);
        const blossomGeo = makeSmoothBlob(0.055 * S, { wSeg: 7, hSeg: 6, amp: 0.08, scaleY: 0.72 });
        const cactusSpots = [
            { x: -halfSpan * 0.26, z: 0.62 * S, sc: 1.08, ry: 0.4 },
            { x: -halfSpan * 0.14, z: 0.76 * S, sc: 0.74, ry: 1.8 }
        ];
        cactusSpots.forEach((cs, idx) => {
            const cy = evalDuneSurfaceY(cs.x, cs.z) - 0.04 * S;
            const cMesh = markNamedPart(makeMesh(`desert_barrel_cactus_${idx + 1}`, cactusBodyGeo, matCactus));
            cMesh.position.set(cs.x, cy, cs.z);
            cMesh.scale.setScalar(cs.sc);
            cMesh.rotation.y = cs.ry;
            animGroup.add(cMesh);

            const bloom = makeMesh(`cactus_blossom_${idx + 1}`, blossomGeo, matCloth);
            bloom.position.set(cs.x, cy + 0.43 * S * cs.sc, cs.z);
            bloom.scale.setScalar(cs.sc);
            animGroup.add(bloom);
        });
        cactusBodyGeo.dispose();
        blossomGeo.dispose();

        for (const [si, sx, sz] of [
            [1, -halfSpan * 0.48, 0.34 * S],
            [2, halfSpan * 0.56, 0.42 * S],
            [3, halfSpan * 0.14, -0.82 * S]
        ]) {
            const tuft = makeGroundFoliageClump(`desert_scrub_tuft_${si}`, matScrub, {
                blades: 7, width: 0.34 * S, height: 0.28 * S, tiltDeg: 32
            });
            tuft.position.set(sx, evalDuneSurfaceY(sx, sz) - 0.03 * S, sz);
            tuft.rotation.y = si * 1.3;
            animGroup.add(tuft);
        }

        addAutoCollider(outcropHero, { name: 'col_dune_outcrop', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

    // Standard Sockets & Analytical Colliders
    const crestCenterY = evalDuneSurfaceY(0, evalSpineZ(0.5));
    addSocket('front_entry', animGroup, [0, bedTopY, L.sandBedD * 0.42], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, crestCenterY, evalSpineZ(0.5)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_dune_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(duneMain, { name: 'col_dune_ridge', type: 'box', parentNode: animGroup, layer: 'terrain' });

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