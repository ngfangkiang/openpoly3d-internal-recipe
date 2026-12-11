// Asset: elemental_lightning_orb | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Volumetric rotary lightning orb with glTF-safe MASK arcs, dual-shell plasma core, and conductor shards.

export const meta = {
    id: 'elemental_lightning_orb',
    name: 'Elemental Lightning Orb',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['volumetric_vfx', 'rotary_orb', 'energy_core', 'night_beacon'],
    sceneTags: ['vfx', 'lightning', 'orb', 'elemental', 'electric', 'arcane', 'storm'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cyan', options: ['storm_cyan', 'plasma_violet', 'solar_bolt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 1.05, step: 0.10 },
        arcCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasContainmentRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Storm Cyan Orb', values: { colorway: 'storm_cyan', accentColor: '', radius: 0.75, arcCount: 6, hasContainmentRings: true, nightMode: false } },
        compact_min: { label: 'Compact Spark Core', values: { colorway: 'storm_cyan', accentColor: '', radius: 0.55, arcCount: 4, hasContainmentRings: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Maelstrom', values: { colorway: 'plasma_violet', accentColor: '', radius: 1.05, arcCount: 8, hasContainmentRings: true, nightMode: false } },
        night_or_state: { label: 'Night Tempest Surge', values: { colorway: 'storm_cyan', accentColor: '#00E5FF', radius: 0.85, arcCount: 6, hasContainmentRings: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Discharge Sphere', values: { colorway: 'solar_bolt', accentColor: '#FF9E2C', radius: 0.95, arcCount: 8, hasContainmentRings: false, nightMode: false } }
    },
    relatedAssets: ['elemental_fire_orb', 'elemental_frost_orb', 'lightning_strike_rune', 'storm_conductor_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeLightningBoltGeo, makeTaperedTube, makeLatheProfile, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cyan', 'plasma_violet', 'solar_bolt'], 'storm_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.55, 1.05, 0.75);
    const arcCount = clampInt(options.arcCount, 4, 8, 6);
    const hasContainmentRings = options.hasContainmentRings !== undefined ? Boolean(options.hasContainmentRings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, arcCount, hasContainmentRings, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_cyan: {
            ramp: ['#FFFFFF', '#B2F7FF', '#00B8FF', '#12225C'],
            glow: '#00E5FF',
            stone: '#2E3645',
            iron: '#222833',
            brass: '#D4A24C'
        },
        plasma_violet: {
            ramp: ['#FFFFFF', '#F3B8FF', '#A83BFF', '#2A0A52'],
            glow: '#C84BFF',
            stone: '#332C42',
            iron: '#241F30',
            brass: '#C9965B'
        },
        solar_bolt: {
            ramp: ['#FFFFFF', '#FFF199', '#FF8C1A', '#5E1A08'],
            glow: '#FF9E2C',
            stone: '#3D3732',
            iron: '#292522',
            brass: '#DFAA48'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rOrb: radius,
        rCore: radius * 0.35,
        rCap: radius * 0.19,
        capH: radius * 0.14,
        rInnerRing: radius * 0.62,
        rOuterRing: radius * 0.92,
        rShardOrbit: radius * 0.84,
        rMoteOrbit: radius * 0.50,
        ringTube: radius * 0.038,
        shardScale: radius * 0.135,
        boltRadius: radius * 0.022
    });

    const texArcFlip = makeVfxFlipbookTexture('electric_arc', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, seed: 41, colorRamp: pal.ramp
    });
    const texBoltBand = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 128, wrap: 'repeat', steps: 4, seed: 19, colorRamp: pal.ramp
    });
    const texShockNoise = makeVfxAlphaGradient('dissolve_noise', {
        size: 128, wrap: 'repeat', steps: 4, seed: 73, colorRamp: pal.ramp
    });

    const matStone = makeMat('mat_storm_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_conductor_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.68, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_coil', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoreSolid = makeMat('mat_orb_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_orb_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matArcFlip = makeMat('mat_arc_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matBoltMask = makeMat('mat_bolt_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBoltBand, alphaTest: 0.35, side: THREE.DoubleSide,
        vfxVertexFade: true, roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texShockNoise, alphaTest: 0.35, side: THREE.DoubleSide,
        vfxVertexFade: true, roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCapDecal = makeCanvasDecal('mat_polar_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#181E29';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.04, cy - h * 0.22);
        ctx.lineTo(cx - w * 0.12, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.01, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.05, cy + h * 0.22);
        ctx.lineTo(cx + w * 0.13, cy - h * 0.03);
        ctx.lineTo(cx - w * 0.01, cy - h * 0.03);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matArcFlip, {
        flipbookGrid: [4, 4],
        flipbookFps: Math.max(16, roleProfile.materialEffects.flipbookFps || 20),
        pulseHz: 2.2,
        pulseAmpRange: [0.80, 1.35]
    });
    registerMaterialEffect(matBoltMask, { scrollUV: [0, -2.4], pulseHz: 2.6, pulseAmpRange: [0.75, 1.40] });
    registerMaterialEffect(matShockMask, { scrollUV: [0.65, -0.45], pulseHz: 1.8, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_storm_stone) matByName.mat_storm_stone.color.set(p.stone);
        if (matByName.mat_conductor_iron) matByName.mat_conductor_iron.color.set(p.iron);
        if (matByName.mat_brass_coil) matByName.mat_brass_coil.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_orb_core_solid', 1.05, 1.85],
            ['mat_orb_halo_blend', 0.65, 1.35],
            ['mat_arc_flipbook', 0.90, 1.70],
            ['mat_bolt_mask', 0.95, 1.75],
            ['mat_shock_mask', 0.78, 1.55],
            ['mat_polar_seal_decal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Central Energy Core Pivot (core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 1.1 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('orb_plasma_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreGeo.dispose();

    // North & South dark-iron polar conductor caps (daylight contrast bezels) + brass coils + decals
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.98, 0],
        [L.rCap * 1.06, L.capH * 0.28],
        [L.rCap * 0.88, L.capH * 0.72],
        [L.rCap * 0.76, L.capH],
        [0, L.capH]
    ], 20);
    const coilGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 1.16, 0],
        [L.rCap * 1.22, L.capH * 0.22],
        [L.rCap * 1.14, L.capH * 0.44],
        [0, L.capH * 0.44]
    ], 20);
    const decalDiam = L.rCap * 1.32;

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'north' : 'south';
        const capY = sgn * (L.rCore * 0.68);
        const capMesh = markNamedPart(makeMesh(`orb_polar_cap_${tag}`, capGeo, matIron));
        capMesh.position.set(0, capY, 0);
        if (sgn < 0) capMesh.rotation.x = Math.PI;
        capMesh.userData.allowFloat = true;
        corePivot.add(capMesh);

        const coilMesh = makeMesh(`orb_polar_coil_${tag}`, coilGeo, matBrass);
        coilMesh.position.set(0, capY + sgn * L.capH * 0.16, 0);
        if (sgn < 0) coilMesh.rotation.x = Math.PI;
        coilMesh.userData.allowFloat = true;
        corePivot.add(coilMesh);

        const capDecal = mountSurfaceDecal(`orb_polar_seal_${tag}`, capMesh, matCapDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: capMesh
        });
        if (capDecal) capDecal.userData.allowFloat = true;
    }
    capGeo.dispose();
    coilGeo.dispose();

    // Orbiting inner plasma motes
    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.058, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`orb_plasma_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * L.rMoteOrbit,
            (m % 2 === 0 ? 0.19 : -0.19) * L.rOrb,
            Math.sin(ma) * L.rMoteOrbit
        );
        mote.rotation.set(0.35 + m * 0.2, ma, 0.25);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 2. Inner Counter-Rotating Pivot (Lightning Bolts + Flipbook Arcs + Optional Inner Gyro Ring)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -32, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.9 }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.36, 0, 0.22] });

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.84, L.rInnerRing * 1.12, L.rOrb * 0.16, {
            arcDeg: 105, startDeg: a * 120, waveCount: 3, waveAmp: L.rOrb * 0.035
        });
        const arcMesh = makeMesh(`orb_electric_arc_band_${a + 1}`, arcGeo, matArcFlip, false);
        arcMesh.userData.allowFloat = true;
        ringInnerOffset.add(arcMesh);
        arcGeo.dispose();
    }

    // Branched 3D lightning bolts discharging from core to outer radius
    for (let b = 0; b < arcCount; b++) {
        const az = (b / arcCount) * Math.PI * 2;
        const el = ((b % 2 === 0 ? 1 : -1) * 0.34) + (rand() - 0.5) * 0.14;
        const pA = [
            Math.cos(az) * Math.cos(el) * L.rCore * 0.72,
            Math.sin(el) * L.rCore * 0.72,
            Math.sin(az) * Math.cos(el) * L.rCore * 0.72
        ];
        const pB = [
            Math.cos(az + 0.18) * Math.cos(el) * L.rShardOrbit * 0.96,
            Math.sin(el) * L.rShardOrbit * 0.96,
            Math.sin(az + 0.18) * Math.cos(el) * L.rShardOrbit * 0.96
        ];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 7, jaggedness: L.rOrb * 0.11, radius: L.boltRadius, branches: 2, seed: 101 + b * 17
        });
        const boltMesh = makeMesh(`orb_lightning_bolt_${b + 1}`, boltGeo, matBoltMask, false);
        boltMesh.userData.allowFloat = true;
        ringInnerOffset.add(boltMesh);
        boltGeo.dispose();
    }

    if (hasContainmentRings) {
        const innerRingPts = [];
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            innerRingPts.push([Math.cos(ang) * L.rInnerRing, 0, Math.sin(ang) * L.rInnerRing]);
        }
        const innerRingGeo = makeTaperedTube(innerRingPts, L.ringTube * 0.85, 28, 8, {
            closed: true, profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0]
        });
        const innerRingMesh = markNamedPart(makeMesh('orb_inner_gyro_ring', innerRingGeo, matIron));
        innerRingMesh.userData.allowFloat = true;
        ringInnerOffset.add(innerRingMesh);
        innerRingGeo.dispose();

        const prongGeo = makeLatheProfile([
            [0, 0],
            [L.ringTube * 1.25, 0],
            [L.ringTube * 0.95, L.rOrb * 0.08],
            [L.ringTube * 0.35, L.rOrb * 0.16],
            [0, L.rOrb * 0.18]
        ], 10);
        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2;
            const prong = makeMesh(`orb_tesla_prong_${p + 1}`, prongGeo, matBrass);
            prong.position.set(Math.cos(pa) * (L.rInnerRing - L.ringTube * 0.4), 0, Math.sin(pa) * (L.rInnerRing - L.ringTube * 0.4));
            prong.rotation.order = 'YXZ';
            prong.rotation.y = -pa + Math.PI * 0.5;
            prong.rotation.z = Math.PI * 0.5;
            prong.userData.allowFloat = true;
            ringInnerOffset.add(prong);
        }
        prongGeo.dispose();
    }

    // 3. Outer Rotary Pivot (Stormstone Conductor Shards + Outer Aura + Optional Containment Ring)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.7 }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [-0.28, 0, -0.34] });

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.shardScale, 0)));
    const collarGeo = makeRoundedBox(L.shardScale * 1.48, L.shardScale * 0.42, L.shardScale * 1.48, L.shardScale * 0.09, 2);
    for (let s = 0; s < arcCount; s++) {
        const sa = (s / arcCount) * Math.PI * 2;
        const yOff = (s % 2 === 0 ? 1 : -1) * L.rOrb * 0.24;
        const rPlanar = Math.sqrt(Math.max(0.05, L.rShardOrbit * L.rShardOrbit - yOff * yOff));
        const sx = Math.cos(sa) * rPlanar;
        const sz = Math.sin(sa) * rPlanar;
        const tiltX = (rand() - 0.5) * 0.24;
        const tiltZ = (rand() - 0.5) * 0.24;

        const shard = makeMesh(`orb_stormstone_shard_${s + 1}`, shardGeo, matStone);
        shard.position.set(sx, yOff, sz);
        shard.scale.set(0.76, 1.45, 0.76);
        shard.rotation.set(tiltX, -sa, tiltZ);
        shard.userData.allowFloat = true;
        ringOuterOffset.add(shard);

        const collar = makeMesh(`orb_shard_collar_${s + 1}`, collarGeo, matBrass);
        collar.position.set(sx, yOff, sz);
        collar.rotation.set(tiltX, -sa, tiltZ);
        collar.userData.allowFloat = true;
        ringOuterOffset.add(collar);
    }
    shardGeo.dispose();
    collarGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const shockGeo = makeShockwaveRingGeo(L.rOuterRing * 0.88, L.rOuterRing * 1.06, L.rOrb * 0.14, {
            arcDeg: 100, startDeg: k * 120 + 25, waveCount: 4, waveAmp: L.rOrb * 0.028
        });
        const shockMesh = makeMesh(`orb_outer_shock_arc_${k + 1}`, shockGeo, matShockMask, false);
        shockMesh.userData.allowFloat = true;
        ringOuterOffset.add(shockMesh);
        shockGeo.dispose();
    }

    if (hasContainmentRings) {
        const outerRingPts = [];
        for (let i = 0; i < 28; i++) {
            const ang = (i / 28) * Math.PI * 2;
            outerRingPts.push([Math.cos(ang) * L.rOuterRing, 0, Math.sin(ang) * L.rOuterRing]);
        }
        const outerRingGeo = makeTaperedTube(outerRingPts, L.ringTube, 32, 8, {
            closed: true, profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0]
        });
        const outerRingMesh = markNamedPart(makeMesh('orb_outer_containment_ring', outerRingGeo, matIron));
        outerRingMesh.userData.allowFloat = true;
        ringOuterOffset.add(outerRingMesh);
        outerRingGeo.dispose();

        const claspGeo = makeRoundedBox(L.ringTube * 3.1, L.ringTube * 2.5, L.ringTube * 3.8, L.ringTube * 0.45, 2);
        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const clasp = makeMesh(`orb_ring_insulator_${c + 1}`, claspGeo, matBrass);
            clasp.position.set(Math.cos(ca) * L.rOuterRing, 0, Math.sin(ca) * L.rOuterRing);
            clasp.rotation.y = -ca;
            clasp.userData.allowFloat = true;
            ringOuterOffset.add(clasp);
        }
        claspGeo.dispose();
    }

    // 4. Standard Sockets & Physics Collider
    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'], provides: 'vfx_status' });
    addSocket('core_mount', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_lightning_orb', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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