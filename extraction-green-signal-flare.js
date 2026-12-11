// Asset: extraction_green_signal_flare | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Extraction LZ green signal flare with grounded canister, rising MASK smoke vortex & floating chevron beacon.

export const meta = {
    id: 'extraction_green_signal_flare',
    name: 'Extraction Green Signal Flare',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'extraction_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'flare', 'extraction', 'signal', 'smoke', 'tactical', 'military', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'extraction_green', options: ['extraction_green', 'hazard_amber', 'signal_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        plumeTiers: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasLzBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Green LZ Signal Flare', values: { colorway: 'extraction_green', accentColor: '', radius: 1.0, plumeTiers: 5, hasLzBeacon: true, nightMode: false } },
        compact_min: { label: 'Compact Field Flare', values: { colorway: 'extraction_green', accentColor: '', radius: 0.75, plumeTiers: 3, hasLzBeacon: false, nightMode: false } },
        grand_max: { label: 'Grand Extraction Plume', values: { colorway: 'extraction_green', accentColor: '', radius: 1.35, plumeTiers: 7, hasLzBeacon: true, nightMode: false } },
        night_or_state: { label: 'Night Ops LZ Beacon', values: { colorway: 'extraction_green', accentColor: '#2BFF7A', radius: 1.05, plumeTiers: 6, hasLzBeacon: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Hazard Smoke', values: { colorway: 'hazard_amber', accentColor: '#FFB020', radius: 1.15, plumeTiers: 4, hasLzBeacon: false, nightMode: false } }
    },
    relatedAssets: ['tactical_supply_drop_crate', 'lz_helipad_beacon_ring', 'military_smoke_grenade', 'extraction_drone_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['extraction_green', 'hazard_amber', 'signal_crimson'], 'extraction_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const plumeTiers = clampInt(options.plumeTiers, 3, 7, 5);
    const hasLzBeacon = options.hasLzBeacon !== undefined ? Boolean(options.hasLzBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, plumeTiers, hasLzBeacon, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        extraction_green: {
            ramp: ['#F2FFF6', '#6BFF9E', '#18B857', '#083B1E'],
            glow: '#2BFF7A',
            smokeBase: '#45C975',
            smokeTip: '#9DF5BC',
            canister: '#465445',
            band: '#28A856',
            labelText: 'GREEN'
        },
        hazard_amber: {
            ramp: ['#FFFDF0', '#FFE066', '#F28C18', '#4F2104'],
            glow: '#FFB020',
            smokeBase: '#E59A38',
            smokeTip: '#FFE09E',
            canister: '#4C4A42',
            band: '#E6921E',
            labelText: 'AMBER'
        },
        signal_crimson: {
            ramp: ['#FFF2F0', '#FF786B', '#D42238', '#450712'],
            glow: '#FF3B5C',
            smokeBase: '#D94C5E',
            smokeTip: '#FFA6B2',
            canister: '#4A4144',
            band: '#CC2B3E',
            labelText: 'RED'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.extraction_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rBacking: radius * 0.94,
        backingH: 0.016,
        rRingInner: radius * 0.44,
        rRingOuter: radius * 0.88,
        rCanister: radius * 0.115,
        canisterH: radius * 0.36,
        nozzleY: 0.014 + radius * 0.38,
        vortexH: radius * 1.48,
        plumeTopY: 0.014 + radius * (0.42 + plumeTiers * 0.24),
        beaconY: 0.014 + radius * (0.56 + plumeTiers * 0.24),
        rNozzle: radius * 0.072,
        rStake: radius * 0.036,
        stakeH: radius * 0.19,
        plumeTiers,
        hasLzBeacon
    });

    const texLzRing = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texArcBand = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_lz_backing', 'stone_mineral', {
        color: '#1A2026', roughness: 0.90, metalness: 0.04, aoBottom: 0.72, aoTop: 1.0
    });
    const matHardware = makeMat('mat_flare_hardware', 'metal_hardware', {
        color: '#2F3740', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88
    });
    const matCanister = makeMat('mat_flare_canister', 'primary_surface', {
        color: pal.canister, roughness: 0.48, metalness: 0.16,
        microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
    });
    const matBand = makeMat('mat_flare_band', 'secondary_trim', {
        color: pal.band, roughness: 0.42, metalness: 0.08
    });
    const matSmokeLow = makeMat('mat_smoke_low', 'cloth_accent', {
        color: pal.smokeBase, roughness: 0.76, metalness: 0.0,
        aoBottom: 0.62, aoTop: 1.04
    });
    const matSmokeHigh = makeMat('mat_smoke_high', 'cloth_accent', {
        color: pal.smokeTip, roughness: 0.82, metalness: 0.0,
        aoBottom: 0.70, aoTop: 1.06
    });
    const matLzMask = makeMat('mat_lz_ring_mask', 'emissive_core', {
        color: '#FFFFFF', map: texLzRing, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcMask = makeMat('mat_lz_arc_mask', 'emissive_core', {
        color: '#FFFFFF', map: texArcBand, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_smoke_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.28, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFlareJet = makeMat('mat_flare_jet_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_flare_core_solid', 'emissive_core', {
        color: '#F4FFF7', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.90 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00, nightEmissive: glowHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_flare_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matLabelDecal = makeCanvasDecal('mat_flare_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.band;
        ctx.fillRect(0, 0, w, Math.round(h * 0.22));
        ctx.fillRect(0, Math.round(h * 0.80), w, Math.round(h * 0.20));
        ctx.fillStyle = '#F2F6F4';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LZ-04', w * 0.5, h * 0.44, w * 0.88);
        ctx.fillStyle = pal.smokeTip;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(`${pal.labelText} SMOKE`, w * 0.5, h * 0.68, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

    registerMaterialEffect(matArcMask, { scrollUV: [0.38, 0], pulseHz: 1.3, pulseAmpRange: [0.78, 1.26] });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0.14, -1.35],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.6,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange || [0.74, 1.30]
    });
    registerMaterialEffect(matFlareJet, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        pulseHz: 2.2,
        pulseAmpRange: [0.80, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.extraction_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flare_canister) matByName.mat_flare_canister.color.set(p.canister);
        if (matByName.mat_flare_band) matByName.mat_flare_band.color.set(p.band);
        if (matByName.mat_smoke_low) matByName.mat_smoke_low.color.set(p.smokeBase);
        if (matByName.mat_smoke_high) matByName.mat_smoke_high.color.set(p.smokeTip);
        for (const [mName, dInt, nInt] of [
            ['mat_lz_ring_mask', 0.78, 1.55],
            ['mat_lz_arc_mask', 0.70, 1.45],
            ['mat_smoke_vortex_mask', 0.62, 1.35],
            ['mat_flare_jet_flipbook', 1.05, 1.85],
            ['mat_flare_core_solid', 1.00, 1.90],
            ['mat_flare_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight/Snow Dark-Backing Scorch Disc & Tactical Rim
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.68],
        [L.rBacking * 0.96, L.backingH],
        [L.rBacking * 0.35, L.backingH],
        [0, L.backingH * 0.85]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelRingGeo = makeLatheProfile([
        [L.rBacking * 0.91, L.backingH * 0.55],
        [L.rBacking * 1.02, L.backingH * 0.55],
        [L.rBacking * 1.03, L.backingH * 1.15],
        [L.rBacking * 0.99, L.backingH * 1.45],
        [L.rBacking * 0.92, L.backingH * 1.45],
        [L.rBacking * 0.91, L.backingH * 0.55]
    ], 28);
    const bezelRing = markNamedPart(makeMesh('lz_outer_bezel_rim', bezelRingGeo, matHardware));
    animGroup.add(bezelRing);
    bezelRingGeo.dispose();

    // 2. Grounded Tactical Signal Flare Canister Assembly
    const canisterGroup = makeGroup('flare_canister_assembly');
    canisterGroup.position.set(0, L.backingH * 0.65, 0);
    animGroup.add(canisterGroup);

    const baseCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCanister * 1.14, 0],
        [L.rCanister * 1.18, L.canisterH * 0.09],
        [L.rCanister * 1.08, L.canisterH * 0.16],
        [0, L.canisterH * 0.16]
    ], 20);
    const baseCap = markNamedPart(makeMesh('flare_base_cap', baseCapGeo, matHardware));
    canisterGroup.add(baseCap);
    baseCapGeo.dispose();

    const bodyGeo = makeLatheProfile([
        [0, L.canisterH * 0.12],
        [L.rCanister, L.canisterH * 0.12],
        [L.rCanister * 1.02, L.canisterH * 0.22],
        [L.rCanister * 1.02, L.canisterH * 0.78],
        [L.rCanister * 0.94, L.canisterH * 0.86],
        [0, L.canisterH * 0.86]
    ], 22);
    const canisterBody = markNamedPart(makeMesh('flare_canister_body', bodyGeo, matCanister));
    canisterGroup.add(canisterBody);
    bodyGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, L.canisterH * 0.24],
        [L.rCanister * 1.06, L.canisterH * 0.24],
        [L.rCanister * 1.07, L.canisterH * 0.36],
        [L.rCanister * 1.06, L.canisterH * 0.38],
        [0, L.canisterH * 0.38]
    ], 22);
    const hazardBand = makeMesh('flare_hazard_band', bandGeo, matBand);
    canisterGroup.add(hazardBand);
    bandGeo.dispose();

    mountSurfaceDecal('flare_label_decal', canisterBody, matLabelDecal, [L.rCanister * 1.32, L.canisterH * 0.34], {
        face: '+z', surfaceOffset: 0.0048, conformToSurface: 'auto', offsetUV: [0, L.canisterH * 0.06], parent: canisterGroup
    });

    const strikerGeo = makeLatheProfile([
        [0, L.canisterH * 0.82],
        [L.rCanister * 1.10, L.canisterH * 0.82],
        [L.rCanister * 1.12, L.canisterH * 0.94],
        [L.rCanister * 0.92, L.canisterH * 1.02],
        [L.rCanister * 0.58, L.canisterH * 1.04],
        [0, L.canisterH * 0.96]
    ], 20);
    const strikerHead = markNamedPart(makeMesh('flare_striker_head', strikerGeo, matHardware));
    canisterGroup.add(strikerHead);
    strikerGeo.dispose();

    const ribGeo = makeRoundedBox(L.rCanister * 0.24, L.canisterH * 0.18, L.rCanister * 0.26, 0.006 * L.S, { segments: 2, smoothness: 2.3 });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`flare_collar_rib_${i + 1}`, ribGeo, matBrass);
        rib.position.set(Math.cos(ang) * L.rCanister * 0.96, L.canisterH * 0.88, Math.sin(ang) * L.rCanister * 0.96);
        rib.rotation.y = -ang;
        canisterGroup.add(rib);
    }
    ribGeo.dispose();

    // Popped Safety Spoon & Pull-Ring Pin (Back-3/4 & Top-Down Storytelling)
    const spoonGeo = makeTaperedTube([
        [L.rCanister * 1.45, 0.012, L.rCanister * 0.72],
        [L.rCanister * 1.95, 0.026, L.rCanister * 0.45],
        [L.rCanister * 2.55, 0.014, L.rCanister * -0.18],
        [L.rCanister * 2.85, 0.006, L.rCanister * -0.68]
    ], [0.014 * L.S, 0.018 * L.S, 0.016 * L.S, 0.012 * L.S], 12, 8, {
        profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0]
    });
    const spoonMesh = markNamedPart(makeMesh('flare_safety_spoon', spoonGeo, matHardware));
    canisterGroup.add(spoonMesh);
    spoonGeo.dispose();

    const pinRingGeo = new THREE.TorusGeometry(0.036 * L.S, 0.008 * L.S, 8, 16);
    pinRingGeo.rotateX(Math.PI * 0.5);
    const pinRing = makeMesh('flare_pull_ring', pinRingGeo, matBrass);
    pinRing.position.set(-L.rCanister * 1.85, 0.008 * L.S, -L.rCanister * 1.15);
    pinRing.rotation.y = 0.42;
    canisterGroup.add(pinRing);
    pinRingGeo.dispose();

    const pinShaftGeo = makeRoundedBox(0.065 * L.S, 0.012 * L.S, 0.012 * L.S, 0.003 * L.S, { segments: 2 });
    const pinShaft = makeMesh('flare_pull_pin', pinShaftGeo, matBrass);
    pinShaft.position.set(-L.rCanister * 1.52, 0.007 * L.S, -L.rCanister * 1.02);
    pinShaft.rotation.y = -0.35;
    canisterGroup.add(pinShaft);
    pinShaftGeo.dispose();

    // 3. Flare Nozzle Volumetric Core (Single BLEND Halo Cap) + Flipbook Flame Jet
    const nozzleGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rNozzle, 1));
    const nozzlePair = makeVolumetricShellPair('flare_nozzle_core', nozzleGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    nozzlePair.group.position.set(0, L.nozzleY, 0);
    nozzlePair.coreMesh.userData.allowFloat = true;
    nozzlePair.haloMesh.userData.allowFloat = true;
    animGroup.add(nozzlePair.group);
    nozzleGeo.dispose();

    const jetGeo = makeErodedVortexGeo(L.rNozzle * 0.65, L.rNozzle * 1.55, L.S * 0.34, { radialSeg: 14, heightSeg: 6, twistTurns: 0.65 });
    const jetMesh = markNamedPart(makeMesh('flare_flame_jet', jetGeo, matFlareJet, false));
    jetMesh.position.set(0, L.nozzleY - 0.01, 0);
    jetMesh.userData.allowFloat = true;
    animGroup.add(jetMesh);
    jetGeo.dispose();

    // 4. Outer Ground LZ Signifier Ring & Optional Tactical Perimeter Stakes
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.006, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lzDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.78, L.rRingOuter, 28);
    lzDiscGeo.rotateX(-Math.PI * 0.5);
    const lzDisc = makeMesh('vfx_ground_lz_disc', lzDiscGeo, matLzMask, false);
    lzDisc.userData.allowFloat = true;
    ringOuterPivot.add(lzDisc);
    lzDiscGeo.dispose();

    if (hasLzBeacon) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingOuter * 0.88, L.rRingOuter * 1.04, 0.095 * L.S, {
                arcDeg: 92, startDeg: a * 120, waveCount: 2
            });
            const arcM = makeMesh(`lz_perimeter_arc_${a + 1}`, arcGeo, matArcMask, false);
            arcM.position.y = 0.012;
            arcM.userData.allowFloat = true;
            ringOuterPivot.add(arcM);
            arcGeo.dispose();
        }

        const stakeBodyGeo = makeRoundedBox(L.rStake * 1.7, L.stakeH, L.rStake * 1.7, 0.008 * L.S, { segments: 2, smoothness: 2.3, taper: 0.78 });
        const stakeCapGeo = makeRoundedBox(L.rStake * 1.15, L.stakeH * 0.24, L.rStake * 1.15, 0.005 * L.S, { segments: 2, smoothness: 2.2 });
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rPos = L.rBacking * 0.94;
            const sx = Math.cos(ang) * rPos;
            const sz = Math.sin(ang) * rPos;
            const stake = makeMesh(`lz_corner_stake_${i + 1}`, stakeBodyGeo, matHardware);
            stake.position.set(sx, L.stakeH * 0.44, sz);
            stake.rotation.set(Math.sin(ang) * 0.12, -ang, -Math.cos(ang) * 0.12);
            animGroup.add(stake);

            const cap = makeMesh(`lz_stake_emitter_${i + 1}`, stakeCapGeo, matCoreSolid, false);
            cap.position.set(sx * 0.985, L.stakeH * 0.88, sz * 0.985);
            cap.rotation.y = -ang;
            animGroup.add(cap);
        }
        stakeBodyGeo.dispose();
        stakeCapGeo.dispose();
    }

    // 5. Rising Spiraling Smoke Vortex, Sculpted Billows & Ember Sparks
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.nozzleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    const vortexGeo = makeErodedVortexGeo(L.rNozzle * 0.95, L.S * 0.46, L.vortexH * (0.72 + plumeTiers * 0.05), {
        radialSeg: 18, heightSeg: 8, twistTurns: 1.35, waistPinch: 0.82
    });
    const vortexMesh = markNamedPart(makeMesh('vfx_smoke_vortex', vortexGeo, matVortexMask, false));
    vortexMesh.position.set(0, 0.02, 0);
    vortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(vortexMesh);
    vortexGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * L.S, 0)));
    for (let i = 0; i < plumeTiers; i++) {
        const u = i / Math.max(1, plumeTiers - 1);
        const puffY = L.S * (0.12 + i * 0.22);
        const driftX = Math.sin(u * Math.PI * 1.4) * 0.12 * L.S;
        const driftZ = -u * 0.14 * L.S + Math.cos(u * Math.PI * 1.2) * 0.06 * L.S;
        const puffR = L.S * (0.115 + u * 0.135);

        const puffGeo = makeSmoothBlob(puffR, {
            wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.4,
            scaleX: 1.12, scaleY: 0.88 + u * 0.16, scaleZ: 1.06,
            seed: 401 + i * 37
        });
        const puffMat = u < 0.45 ? matSmokeLow : matSmokeHigh;
        const puffMesh = markNamedPart(makeMesh(`vfx_smoke_billow_${i + 1}`, puffGeo, puffMat));
        puffMesh.position.set(driftX, puffY, driftZ);
        puffMesh.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        puffMesh.userData.allowFloat = true;
        ringInnerPivot.add(puffMesh);
        puffGeo.dispose();

        const eAng = (i / plumeTiers) * Math.PI * 2 + 0.5;
        const eRad = L.S * (0.20 + u * 0.24);
        const ember = makeMesh(`vfx_flare_ember_${i + 1}`, emberGeo, matCoreSolid, false);
        ember.position.set(Math.cos(eAng) * eRad, puffY + 0.04 * L.S, Math.sin(eAng) * eRad);
        ember.rotation.set(0.35, eAng, 0.22);
        ember.userData.allowFloat = true;
        ringInnerPivot.add(ember);
    }
    emberGeo.dispose();

    // 6. Floating Tactical Extraction Chevron Beacon (Dark-Bezel Daylight Contrast)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.beaconY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    if (hasLzBeacon) {
        const chevW = 0.24 * L.S;
        const chevH = 0.19 * L.S;
        const bezelPts = [
            [0, -chevH * 0.65],
            [chevW, chevH * 0.35],
            [chevW * 0.66, chevH * 0.68],
            [0, 0.01 * L.S],
            [-chevW * 0.66, chevH * 0.68],
            [-chevW, chevH * 0.35]
        ];
        const bezelGeo = makeBeveledExtrude(bezelPts, 0.046 * L.S, 0.008 * L.S, { axis: 'z', bevelSegments: 2 });
        const chevBezel = markNamedPart(makeMesh('lz_chevron_bezel', bezelGeo, matHardware));
        chevBezel.userData.allowFloat = true;
        floatPivot.add(chevBezel);
        bezelGeo.dispose();

        const corePts = [
            [0, -chevH * 0.44],
            [chevW * 0.72, chevH * 0.30],
            [chevW * 0.50, chevH * 0.50],
            [0, 0.03 * L.S],
            [-chevW * 0.50, chevH * 0.50],
            [-chevW * 0.72, chevH * 0.30]
        ];
        const coreGeo = makeBeveledExtrude(corePts, 0.056 * L.S, 0.005 * L.S, { axis: 'z', bevelSegments: 2 });
        const chevCore = markNamedPart(makeMesh('lz_chevron_core', coreGeo, matCoreSolid, false));
        chevCore.userData.allowFloat = true;
        floatPivot.add(chevCore);
        coreGeo.dispose();
    } else {
        const diamondGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.S, 0)));
        const diamondMesh = markNamedPart(makeMesh('lz_compact_marker', diamondGeo, matCoreSolid, false));
        diamondMesh.userData.allowFloat = true;
        floatPivot.add(diamondMesh);
        diamondGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('vfx_origin', animGroup, [0, L.nozzleY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addCollider({
        name: 'col_flare_canister',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.backingH + L.canisterH * 0.5, 0],
        radius: L.rCanister * 1.25,
        height: L.canisterH,
        axis: 'y',
        layer: 'prop'
    });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}