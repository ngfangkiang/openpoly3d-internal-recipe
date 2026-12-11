// Asset: alien_floating_boulder | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Grounded exoplanet crater emitter plinth + levitating porous basalt monolith + spinning core & orbital rock shards.

export const meta = {
    id: 'alien_floating_boulder',
    name: 'Alien Floating Boulder',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['levitating_monolith', 'rotary_orbit_shards', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'boulder', 'floating', 'crystal', 'monolith', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_violet', options: ['xenon_violet', 'emerald_xeno', 'amber_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoverHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.45, max: 1.15, step: 0.1 },
        orbitShardCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 1 },
        hasCrystalSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Levitation', values: { colorway: 'xenon_violet', accentColor: '', hoverHeight: 0.75, orbitShardCount: 4, hasCrystalSpire: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Basalt Core', values: { colorway: 'amber_basalt', accentColor: '', hoverHeight: 0.45, orbitShardCount: 0, hasCrystalSpire: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Xeno Spire', values: { colorway: 'emerald_xeno', accentColor: '', hoverHeight: 1.15, orbitShardCount: 6, hasCrystalSpire: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'xenon_violet', accentColor: '#00E5FF', hoverHeight: 0.85, orbitShardCount: 5, hasCrystalSpire: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Orbital Monolith', values: { colorway: 'amber_basalt', accentColor: '#FF9E2C', hoverHeight: 0.95, orbitShardCount: 3, hasCrystalSpire: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_tree', 'alien_monolith_obelisk', 'bioluminescent_crater_pond'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_violet', 'emerald_xeno', 'amber_basalt'], 'xenon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoverHeight = clamp(options.hoverHeight, 0.45, 1.15, 0.75);
    const orbitShardCount = clampInt(options.orbitShardCount, 0, 6, 4);
    const hasCrystalSpire = options.hasCrystalSpire !== undefined ? Boolean(options.hasCrystalSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hoverHeight, orbitShardCount, hasCrystalSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        xenon_violet: { basalt: '#4E4B63', soil: '#3A374C', flora: '#3CC6A8', alloy: '#6E7A8E', crystal: '#8B5CF6', glow: '#00E5FF' },
        emerald_xeno: { basalt: '#3F5254', soil: '#2F3E40', flora: '#62D46E', alloy: '#63767D', crystal: '#18D6A5', glow: '#5CFFB0' },
        amber_basalt: { basalt: '#544743', soil: '#3D3431', flora: '#D68A4A', alloy: '#7A6E67', crystal: '#F06A3E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.28 * S,
        plinthH: 0.24 * S,
        rWell: 0.56 * S,
        rBoulder: 0.92 * S,
        boulderH: 1.48 * S,
        hoverGap: hoverHeight * S,
        floatCenterY: (0.24 + hoverHeight + 0.74) * S,
        rOrbitOuter: 1.42 * S,
        rOrbitInner: 1.06 * S,
        boulderTopY: 0.76 * S,
        boulderBotY: -0.78 * S,
        orbitShardCount,
        hasCrystalSpire
    });

    const matBasalt = makeMat('mat_alien_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoMode: 'cool'
    });
    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.52, aoMode: 'cool'
    });
    const matFlora = makeMat('mat_alien_flora', 'primary_surface', {
        color: pal.flora, roughness: 0.56, metalness: 0.04, aoMode: 'warm'
    });
    const matAlloy = makeMat('mat_alien_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22,
        clearcoat: 0.7, clearcoatRoughness: 0.12,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 1.15
    });
    const matCoreGlow = makeMat('mat_alien_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matGlyphDecal = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1E2433', primaryColor: pal.alloy, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(4, w * 0.018);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.basalt);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_flora) matByName.mat_alien_flora.color.set(p.flora);
        if (matByName.mat_alien_alloy) matByName.mat_alien_alloy.color.set(p.alloy);
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_alien_crystal, p.crystal, 0.18);
            setNightEmissive(matByName.mat_alien_crystal, p.crystal, 1.15);
        }
        if (matByName.mat_alien_core_glow) {
            matByName.mat_alien_core_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_alien_core_glow, g, 1.55);
        }
        if (matByName.mat_alien_glyph_decal) {
            setDayEmissive(matByName.mat_alien_glyph_decal, g, 0.16);
            setNightEmissive(matByName.mat_alien_glyph_decal, g, 1.25);
        }
    });

    // ---- 1. Grounded Exoplanet Crater Plinth (y = 0) ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.55],
        [L.rPlinth * 0.84, L.plinthH],
        [L.rWell * 1.12, L.plinthH * 0.92],
        [L.rWell * 0.96, L.plinthH * 0.42],
        [0, L.plinthH * 0.42]
    ], lodSeg(20, 12));
    const craterPlinth = markNamedPart(makeMesh('crater_plinth_mound', plinthGeo, matSoil));
    craterPlinth.position.set(0, 0, 0);
    animGroup.add(craterPlinth);

    const rimGeo = makeLatheProfile([
        [L.rWell * 1.02, L.plinthH * 0.48],
        [L.rPlinth * 0.90, L.plinthH * 0.48],
        [L.rPlinth * 0.86, L.plinthH * 1.12],
        [L.rWell * 1.14, L.plinthH * 1.06],
        [L.rWell * 1.02, L.plinthH * 0.48]
    ], lodSeg(14, 10));
    const craterRim = makeMesh('crater_outer_rim', bakeConvexEdgeHighlight(makeFaceted(rimGeo)), matBasalt);
    animGroup.add(craterRim);

    const wellPadGeo = makeLatheProfile([
        [0, L.plinthH * 0.36],
        [L.rWell * 0.98, L.plinthH * 0.36],
        [L.rWell * 0.92, L.plinthH * 0.68],
        [L.rWell * 0.68, L.plinthH * 0.72],
        [0, L.plinthH * 0.68]
    ], lodSeg(16, 10));
    const wellPad = markNamedPart(makeMesh('gravity_well_pad', bakeConvexEdgeHighlight(wellPadGeo), matAlloy));
    animGroup.add(wellPad);

    const wellRingGeo = new THREE.TorusGeometry(L.rWell * 0.72, 0.042 * S, 8, lodSeg(24, 14));
    wellRingGeo.rotateX(Math.PI * 0.5);
    const wellRing = makeMesh('gravity_well_ring', wellRingGeo, matCoreGlow, false);
    wellRing.position.set(0, L.plinthH * 0.72, 0);
    animGroup.add(wellRing);

    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.30 * S, 0.28 * S, 0.03 * S, 2, 2.5, 0.82));
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + 0.35;
        const rPlace = L.rPlinth * 0.74;
        const pylon = makeMesh(`crater_anchor_pylon_${i + 1}`, pylonGeo, matAlloy);
        pylon.position.set(Math.sin(ang) * rPlace, L.plinthH * 0.88, Math.cos(ang) * rPlace);
        pylon.rotation.set(0.18, ang, 0);
        animGroup.add(pylon);
    }
    pylonGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.20, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 11 })));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 2) / 4 + 0.82;
        const rPlace = L.rPlinth * 0.76;
        const peb = makeMesh(`crater_pebble_${i + 1}`, pebbleGeo, matBasalt);
        peb.position.set(Math.sin(ang) * rPlace, L.plinthH * 0.82, Math.cos(ang) * rPlace);
        peb.rotation.set((rand() - 0.5) * 0.25, ang + 0.4, (rand() - 0.5) * 0.25);
        peb.scale.setScalar(0.85 + (i % 3) * 0.16);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const groundMossGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15, seed: 23 });
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + 1.38;
        const rPlace = L.rPlinth * 0.72;
        const tuft = makeMesh(`crater_moss_tuft_${i + 1}`, groundMossGeo, matFlora);
        tuft.position.set(Math.sin(ang) * rPlace, L.plinthH * 0.94, Math.cos(ang) * rPlace);
        tuft.rotation.y = ang;
        animGroup.add(tuft);
    }
    groundMossGeo.dispose();

    // ---- 2. Levitating Rig Hierarchy (Zeroed Pivots) ----
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, L.floatCenterY, 0], {
        role: 'levitation_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.65 }
    });

    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, -0.06 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, -0.26 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y' }
    });

    const boulderOffset = makeOffsetGroup(floatPivot, 'boulder_tilt_offset', { rot: [0.04, 0, -0.05] });

    // ---- 3. Primary Porous Alien Floating Boulder ----
    const boulderImplicit = makeImplicitBlob([
        { op: 'add', pos: [0, 0.06 * S, 0], rx: 0.88 * S, ry: 0.72 * S, rz: 0.84 * S },
        { op: 'add', pos: [0.36 * S, 0.24 * S, -0.14 * S], rx: 0.54 * S, ry: 0.48 * S, rz: 0.50 * S },
        { op: 'add', pos: [-0.38 * S, 0.14 * S, 0.18 * S], rx: 0.52 * S, ry: 0.44 * S, rz: 0.48 * S },
        { op: 'add', pos: [0.08 * S, -0.42 * S, 0.04 * S], rx: 0.52 * S, ry: 0.46 * S, rz: 0.48 * S },
        { op: 'sub', pos: [0.44 * S, -0.18 * S, 0.52 * S], r: 0.26 * S },
        { op: 'sub', pos: [-0.52 * S, -0.14 * S, -0.44 * S], r: 0.28 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.18 * S, noiseAmp: 0.045 * S, noiseFreq: 2.3, creaseAO: 0.32, seed: 42 });
    const boulderMesh = markNamedPart(makeMesh('alien_boulder_monolith', bakeConvexEdgeHighlight(makeFaceted(boulderImplicit)), matBasalt));
    boulderMesh.userData.allowFloat = true;
    boulderOffset.add(boulderMesh);

    const stalactiteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.62 * S],
        [0.14 * S, -0.46 * S],
        [0.24 * S, -0.24 * S],
        [0.42 * S, 0.0],
        [0, 0.0]
    ], lodSeg(9, 7))));
    const stalactite = markNamedPart(makeMesh('boulder_stalactite_tail', stalactiteGeo, matBasalt));
    stalactite.position.set(0.04 * S, -0.42 * S, 0.02 * S);
    stalactite.userData.allowFloat = true;
    boulderOffset.add(stalactite);

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.10 * S],
        [0.28 * S, -0.10 * S],
        [0.34 * S, 0.0],
        [0.24 * S, 0.06 * S],
        [0, 0.06 * S]
    ], lodSeg(14, 10)));
    const emitterNozzle = makeMesh('boulder_emitter_nozzle', nozzleGeo, matAlloy);
    emitterNozzle.position.set(0.04 * S, -0.68 * S, 0.02 * S);
    emitterNozzle.userData.allowFloat = true;
    boulderOffset.add(emitterNozzle);

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.48 * S],
        [0.22 * S, -0.12 * S],
        [0.26 * S, 0.14 * S],
        [0, 0.52 * S]
    ], 6)));
    const energyCore = markNamedPart(makeMesh('boulder_energy_core', coreCrystalGeo, matCoreGlow, false));
    energyCore.position.set(0, -0.22 * S, 0);
    energyCore.userData.allowFloat = true;
    corePivot.add(energyCore);

    // ---- 4. Secondary Metallic Collar Bands, Front Glyph Plaque & Back Vents ----
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.66 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    for (const [bi, by, brz] of [[1, 0.18 * S, 0.12], [2, -0.16 * S, -0.14]]) {
        const band = makeMesh(`boulder_alloy_band_${bi}`, bandGeo, matAlloy);
        band.position.set(0, by, 0);
        band.rotation.set(0.08 * bi, 0.35 * bi, brz);
        band.userData.allowFloat = true;
        boulderOffset.add(band);
    }
    bandGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'boulder_glyph_tablet',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.56 * S, 0.18 * S, 0.07 * S, 0.08 * S, 0.02 * S)),
        matAlloy
    ));
    plaqueBezel.position.set(-0.04 * S, 0.08 * S, L.rBoulder * 0.84);
    plaqueBezel.rotation.set(-0.08, -0.06, 0.04);
    plaqueBezel.userData.allowFloat = true;
    boulderOffset.add(plaqueBezel);

    const glyphDecal = mountSurfaceDecal('boulder_glyph_decal', plaqueBezel, matGlyphDecal, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.005 * S, parent: boulderOffset
    });
    if (glyphDecal) glyphDecal.userData.allowFloat = true;

    const backVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.28 * S, 0.16 * S, 0.05 * S, 0.06 * S, 0.015 * S, { upAxis: '-z' }));
    for (const [vi, vx, vy] of [[1, 0.26 * S, 0.16 * S], [2, -0.24 * S, -0.08 * S]]) {
        const vent = makeMesh(`boulder_back_vent_${vi}`, backVentGeo, matAlloy);
        vent.position.set(vx, vy, -L.rBoulder * 0.78);
        vent.rotation.set(0.10, vx > 0 ? -0.24 : 0.24, 0);
        vent.userData.allowFloat = true;
        boulderOffset.add(vent);
    }
    backVentGeo.dispose();

    // ---- 5. Top Vinyl Alien Moss Caps (Top-Down Polish) ----
    const capSpecs = [
        [1, -0.26 * S, 0.62 * S, 0.12 * S, 0.30 * S],
        [2, 0.22 * S, 0.66 * S, -0.18 * S, 0.26 * S],
        [3, -0.02 * S, 0.58 * S, -0.36 * S, 0.22 * S]
    ];
    for (const [ci, cx, cy, cz, rCap] of capSpecs) {
        const capGeo = makeSmoothBlob(rCap, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.32, scaleY: 0.62, scaleZ: 1.14, seed: 30 + ci });
        const cap = makeMesh(`boulder_moss_cap_${ci}`, capGeo, matFlora);
        cap.position.set(cx, cy, cz);
        cap.rotation.set((rand() - 0.5) * 0.18, ci * 1.1, (rand() - 0.5) * 0.18);
        cap.userData.allowFloat = true;
        boulderOffset.add(cap);
    }

    // ---- 6. Structure Knob A: Asymmetric Hero Crystal Spire Cluster ----
    if (L.hasCrystalSpire) {
        const spireSpecs = [
            [1, 0.42 * S, 0.54 * S, 0.08 * S, 0.16 * S, 0.88 * S, 0.14, -0.34],
            [2, 0.56 * S, 0.42 * S, -0.12 * S, 0.12 * S, 0.62 * S, -0.16, -0.52],
            [3, 0.28 * S, 0.62 * S, -0.18 * S, 0.11 * S, 0.54 * S, -0.24, -0.18],
            [4, -0.48 * S, 0.34 * S, -0.22 * S, 0.10 * S, 0.46 * S, -0.22, 0.48],
            [5, 0.48 * S, 0.26 * S, 0.26 * S, 0.09 * S, 0.42 * S, 0.36, -0.42]
        ];
        for (const [si, sx, sy, sz, rSpire, hSpire, rx, rz] of spireSpecs) {
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.12 * S],
                [rSpire, 0],
                [rSpire * 0.82, hSpire * 0.72],
                [0, hSpire]
            ], 6)));
            const spire = makeMesh(`hero_crystal_spire_${si}`, spGeo, matCrystal);
            spire.position.set(sx, sy, sz);
            spire.rotation.set(rx, si * 0.7, rz);
            spire.userData.allowFloat = true;
            if (si === 1) markNamedPart(spire);
            boulderOffset.add(spire);
        }

        const crownArcGeo = new THREE.TorusGeometry(0.46 * S, 0.028 * S, 8, lodSeg(20, 12), Math.PI * 1.25);
        const crownArc = makeMesh('crystal_crown_arc', crownArcGeo, matCoreGlow, false);
        crownArc.position.set(0.38 * S, 0.84 * S, 0.04 * S);
        crownArc.rotation.set(Math.PI * 0.38, -0.3, -0.34);
        crownArc.userData.allowFloat = true;
        boulderOffset.add(crownArc);
    }

    // ---- 7. Structure Knob B: Orbiting Rock Shards & Counter-Rotating Containment Ring ----
    if (L.orbitShardCount > 0) {
        const innerRingGeo = new THREE.TorusGeometry(L.rOrbitInner, 0.032 * S, 8, lodSeg(28, 16));
        innerRingGeo.rotateX(Math.PI * 0.5);
        const innerRing = markNamedPart(makeMesh('inner_grav_ring', innerRingGeo, matCoreGlow, false));
        innerRing.userData.allowFloat = true;
        ringInnerPivot.add(innerRing);

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5));
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3;
            const node = makeMesh(`inner_ring_node_${k + 1}`, nodeGeo, matAlloy);
            node.position.set(Math.sin(ang) * L.rOrbitInner, 0, Math.cos(ang) * L.rOrbitInner);
            node.rotation.y = ang;
            node.userData.allowFloat = true;
            ringInnerPivot.add(node);
        }
        nodeGeo.dispose();

        for (let i = 0; i < L.orbitShardCount; i++) {
            const ang = (i * Math.PI * 2) / L.orbitShardCount + 0.42;
            const rOrb = L.rOrbitOuter * (0.94 + (i % 2) * 0.12);
            const yOff = ((i % 3) - 1) * 0.22 * S;
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, {
                wSeg: 8, hSeg: 6, amp: 0.24, scaleX: 1.15, scaleY: 1.38, scaleZ: 0.88, seed: 60 + i
            })));
            const shard = makeMesh(`orbit_shard_${i + 1}`, shardGeo, i % 3 === 0 ? matCrystal : matBasalt);
            shard.position.set(Math.sin(ang) * rOrb, yOff, Math.cos(ang) * rOrb);
            shard.rotation.set(0.28 * (i % 2 ? 1 : -1), ang, 0.22 * (i % 3 - 1));
            shard.userData.allowFloat = true;
            if (i === 0) markNamedPart(shard);
            ringOuterPivot.add(shard);
        }
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('top_stack', floatPivot, [0, L.boulderTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('vfx_origin', animGroup, [0, L.plinthH + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([craterPlinth, craterRim, wellPad], { name: 'col_crater_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([boulderMesh, stalactite], { name: 'col_floating_boulder', type: 'sphere', parentNode: floatPivot, layer: 'terrain' });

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