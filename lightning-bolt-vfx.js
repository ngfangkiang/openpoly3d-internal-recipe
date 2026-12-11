// Asset: lightning_bolt_vfx | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | glTF-Zero-Flicker MASK + Volumetric Hybrid

export const meta = {
    id: 'lightning_bolt_vfx',
    name: 'Lightning Bolt Strike VFX',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'lightning', 'bolt', 'strike', 'electric', 'storm', 'combat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cyan', options: ['storm_cyan', 'solar_amber', 'plasma_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boltHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.7, step: 0.3 },
        radius: { type: 'number', group: 'proportion', default: 0.9, min: 0.65, max: 1.25, step: 0.15 },
        branchCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasShockwaveCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Storm Bolt Strike',
            values: { colorway: 'storm_cyan', accentColor: '', boltHeight: 2.1, radius: 0.9, branchCount: 4, hasShockwaveCrown: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Spark Surge',
            values: { colorway: 'solar_amber', accentColor: '', boltHeight: 1.5, radius: 0.65, branchCount: 2, hasShockwaveCrown: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Plasma Tempest',
            values: { colorway: 'plasma_violet', accentColor: '', boltHeight: 2.7, radius: 1.25, branchCount: 6, hasShockwaveCrown: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night High-Voltage Arc',
            values: { colorway: 'storm_cyan', accentColor: '#00E5FF', boltHeight: 2.4, radius: 1.05, branchCount: 5, hasShockwaveCrown: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Solar Chain Fork',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', boltHeight: 1.8, radius: 1.1, branchCount: 6, hasShockwaveCrown: false, nightMode: false }
        }
    },
    relatedAssets: ['storm_cloud_vfx', 'arcane_shockwave_ring', 'tesla_coil_turret', 'thunder_staff_weapon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeLightningBoltGeo, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cyan', 'solar_amber', 'plasma_violet'], 'storm_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boltHeight = clamp(options.boltHeight, 1.5, 2.7, 2.1);
    const radius = clamp(options.radius, 0.65, 1.25, 0.9);
    const branchCount = clampInt(options.branchCount, 2, 6, 4);
    const hasShockwaveCrown = options.hasShockwaveCrown !== undefined ? Boolean(options.hasShockwaveCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, boltHeight, radius, branchCount, hasShockwaveCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#141B4D'],
            glow: '#00E5FF',
            branchTint: '#B8F7FF',
            rock: '#353D4B',
            scorch: '#181D26',
            slag: '#3A414A'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF2A6', '#FF8800', '#591808'],
            glow: '#FF9E2C',
            branchTint: '#FFE599',
            rock: '#4A4035',
            scorch: '#1E1A16',
            slag: '#4E463C'
        },
        plasma_violet: {
            ramp: ['#FFFFFF', '#F2A6FF', '#9933FF', '#220842'],
            glow: '#D54BFF',
            branchTint: '#F4C2FF',
            rock: '#3B324A',
            scorch: '#1B1624',
            slag: '#443B52'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        H: boltHeight,
        R: radius,
        rInner: radius * 0.46,
        rOuter: radius * 0.94,
        coreY: radius * 0.36,
        crownY: boltHeight * 0.90,
        shardCount: branchCount + 2,
        branchCount,
        hasShockwaveCrown: hasShockwaveCrown ? 1 : 0
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texArcFlip = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matScorch = makeMat('mat_vfx_scorch', 'stone_mineral', {
        color: pal.scorch, roughness: 0.92, metalness: 0.04
    });
    const matRock = makeMat('mat_vfx_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.06
    });
    const matSlag = makeMat('mat_vfx_fulgurite', 'metal_hardware', {
        color: pal.slag, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.82
    });
    const matRingMask = makeMat('mat_vfx_ring_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_vfx_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matArcFlipMask = makeMat('mat_vfx_arc_flip', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBoltCore = makeMat('mat_vfx_bolt_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matBoltBranch = makeMat('mat_vfx_bolt_branch', 'emissive_core', {
        color: pal.branchTint, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matRingMask, { pulseHz: 1.8, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matShockMask, { scrollUV: [0.45, -1.6], pulseHz: 2.0, pulseAmpRange: [0.75, 1.35] });
    registerMaterialEffect(matArcFlipMask, {
        flipbookGrid: [4, 4],
        flipbookFps: (roleProfile.materialEffects && roleProfile.materialEffects.flipbookFps) || 18,
        pulseHz: 2.4,
        pulseAmpRange: [0.80, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_scorch) matByName.mat_vfx_scorch.color.set(p.scorch);
        if (matByName.mat_vfx_rock) matByName.mat_vfx_rock.color.set(p.rock);
        if (matByName.mat_vfx_fulgurite) matByName.mat_vfx_fulgurite.color.set(p.slag);
        if (matByName.mat_vfx_bolt_branch) matByName.mat_vfx_bolt_branch.color.set(p.branchTint);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_ring_mask', 0.80, 1.60],
            ['mat_vfx_shock_mask', 0.75, 1.55],
            ['mat_vfx_arc_flip', 0.82, 1.65],
            ['mat_vfx_bolt_core', 0.95, 1.85],
            ['mat_vfx_bolt_branch', 0.78, 1.55],
            ['mat_vfx_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const craterGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.06, 0],
        [L.rOuter * 1.02, 0.018],
        [L.rOuter * 0.82, 0.032],
        [L.rInner * 0.74, 0.016],
        [0, 0.012]
    ], 24);
    const craterMesh = markNamedPart(makeMesh('vfx_scorch_crater', craterGeo, matScorch));
    animGroup.add(craterMesh);
    craterGeo.dispose();

    const slagGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * L.R, 0)));
    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + 0.42;
        const slag = makeMesh(`vfx_fulgurite_chunk_${s + 1}`, slagGeo, matSlag);
        slag.position.set(Math.cos(ang) * L.rOuter * 0.86, 0.038, Math.sin(ang) * L.rOuter * 0.86);
        slag.scale.set(1.35, 0.62, 0.95);
        slag.rotation.set(0.15, ang + 0.3, -0.18);
        animGroup.add(slag);
    }
    slagGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.038, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const groundDiscGeo = new THREE.RingGeometry(L.rInner * 0.56, L.rOuter * 0.96, 28);
    groundDiscGeo.rotateX(-Math.PI * 0.5);
    const groundDisc = makeMesh('vfx_ground_charge_disc', groundDiscGeo, matRingMask, false);
    groundDisc.userData.allowFloat = true;
    ringOuterPivot.add(groundDisc);
    groundDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * L.R, 0)));
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.18;
        const sh = makeMesh(`vfx_debris_shard_${i + 1}`, shardGeo, matRock);
        const rOrbit = L.rOuter * (0.76 + (i % 2) * 0.14);
        sh.position.set(Math.cos(ang) * rOrbit, 0.16 + (i % 3) * 0.14, Math.sin(ang) * rOrbit);
        sh.rotation.set(0.28 + (rand() - 0.5) * 0.12, ang, -0.22 + (rand() - 0.5) * 0.12);
        sh.scale.set(0.85, 1.35, 0.78);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 1.2 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.78, L.rInner * 1.18, 0.14 * L.R, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3, waveAmp: 0.045 * L.R
        });
        const arcM = makeMesh(`vfx_shock_arc_${a + 1}`, arcGeo, matShockMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    if (hasShockwaveCrown) {
        const surgeGeo = makeErodedVortexGeo(L.rInner * 0.42, L.rOuter * 0.74, L.H * 0.46, {
            radialSeg: 18, heightSeg: 6, twistTurns: 1.15, waistPinch: 0.22
        });
        const surgeMesh = markNamedPart(makeMesh('vfx_electric_surge_funnel', surgeGeo, matArcFlipMask, false));
        surgeMesh.position.set(0, 0.02, 0);
        surgeMesh.userData.allowFloat = true;
        ringInnerPivot.add(surgeMesh);
        surgeGeo.dispose();

        for (let c = 0; c < 3; c++) {
            const crownArcGeo = makeShockwaveRingGeo(L.rInner * 0.46, L.rInner * 0.92, 0.12 * L.R, {
                arcDeg: 96, startDeg: c * 120 + 35, waveCount: 4, waveAmp: 0.04 * L.R
            });
            const crownArc = makeMesh(`vfx_crown_arc_${c + 1}`, crownArcGeo, matArcFlipMask, false);
            crownArc.position.set(0, L.crownY - 0.18, 0);
            crownArc.userData.allowFloat = true;
            ringInnerPivot.add(crownArc);
            crownArcGeo.dispose();
        }
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.4 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(0.20 * L.R, 1));
    const shellPair = makeVolumetricShellPair('vfx_impact_core', orbGeo, matBoltCore, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    orbGeo.dispose();

    const boltTopY = L.H - L.coreY;
    const boltBotY = -L.coreY + 0.03;

    const mainBolt1Geo = makeLightningBoltGeo(
        [0.04 * L.R, boltTopY, -0.03 * L.R],
        [0, boltBotY, 0],
        { segments: 14, jaggedness: 0.18 * L.R, radius: 0.068 * L.R, branches: 3, seed: 101 }
    );
    const mainBolt1 = markNamedPart(makeMesh('vfx_main_bolt_primary', mainBolt1Geo, matBoltCore, false));
    mainBolt1.userData.allowFloat = true;
    floatPivot.add(mainBolt1);
    mainBolt1Geo.dispose();

    const mainBolt2Geo = makeLightningBoltGeo(
        [-0.08 * L.R, boltTopY * 0.96, 0.06 * L.R],
        [0.05 * L.R, boltBotY + 0.04, -0.04 * L.R],
        { segments: 12, jaggedness: 0.22 * L.R, radius: 0.042 * L.R, branches: 2, seed: 207 }
    );
    const mainBolt2 = markNamedPart(makeMesh('vfx_main_bolt_secondary', mainBolt2Geo, matBoltBranch, false));
    mainBolt2.userData.allowFloat = true;
    floatPivot.add(mainBolt2);
    mainBolt2Geo.dispose();

    for (let b = 0; b < L.branchCount; b++) {
        const ang = (b / L.branchCount) * Math.PI * 2 + 0.28;
        const startY = boltTopY * (0.28 + (b % 3) * 0.22);
        const endR = L.rOuter * (0.68 + (b % 2) * 0.16);
        const endY = boltBotY + (b % 2 === 0 ? 0.08 : 0.34);
        const branchGeo = makeLightningBoltGeo(
            [Math.cos(ang) * 0.07 * L.R, startY, Math.sin(ang) * 0.07 * L.R],
            [Math.cos(ang) * endR, endY, Math.sin(ang) * endR],
            { segments: 8, jaggedness: 0.15 * L.R, radius: 0.028 * L.R, branches: 1, seed: 311 + b * 37 }
        );
        const branchM = makeMesh(`vfx_branch_arc_${b + 1}`, branchGeo, matBoltBranch, false);
        branchM.userData.allowFloat = true;
        floatPivot.add(branchM);
        branchGeo.dispose();
    }

    const skyNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.13 * L.R, 0));
    const skyNode = markNamedPart(makeMesh('vfx_sky_discharge_node', skyNodeGeo, matBoltCore, false));
    skyNode.position.set(0.02 * L.R, boltTopY, -0.01 * L.R);
    skyNode.scale.set(1.15, 0.72, 1.15);
    skyNode.userData.allowFloat = true;
    floatPivot.add(skyNode);
    skyNodeGeo.dispose();

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.R, 0));
    for (let m = 0; m < 3; m++) {
        const ma = (m / 3) * Math.PI * 2 + 0.55;
        const spark = makeMesh(`vfx_spark_mote_${m + 1}`, sparkGeo, matBoltCore, false);
        spark.position.set(
            Math.cos(ma) * 0.34 * L.R,
            boltTopY * (0.32 + m * 0.24),
            Math.sin(ma) * 0.34 * L.R
        );
        spark.rotation.set(0.4, ma, 0.3);
        spark.userData.allowFloat = true;
        floatPivot.add(spark);
    }
    sparkGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_lightning_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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