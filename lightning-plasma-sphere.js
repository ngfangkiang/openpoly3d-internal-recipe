// Asset: lightning_plasma_sphere | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (ring_outer_pivot, float_pivot -> core_pivot + ring_inner_pivot)
// Architecture: glTF-2.0 zero-flicker MASK cutout + single BLEND volumetric plasma shell + 3D branched lightning

export const meta = {
    id: 'lightning_plasma_sphere',
    name: 'Lightning Plasma Sphere',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'electric_hazard'],
    sceneTags: ['vfx', 'lightning', 'plasma', 'sphere', 'electric', 'scifi', 'magic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_cyan', options: ['tesla_cyan', 'violet_plasma', 'solar_arc'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        arcCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasContainmentRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tesla Plasma Hero',
            values: { colorway: 'tesla_cyan', accentColor: '', radius: 1.0, arcCount: 6, hasContainmentRings: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Arc Core',
            values: { colorway: 'violet_plasma', accentColor: '', radius: 0.75, arcCount: 4, hasContainmentRings: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Storm Reactor',
            values: { colorway: 'solar_arc', accentColor: '', radius: 1.35, arcCount: 8, hasContainmentRings: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night High-Voltage Surge',
            values: { colorway: 'tesla_cyan', accentColor: '#00E5FF', radius: 1.05, arcCount: 6, hasContainmentRings: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unbound Violet Singularity',
            values: { colorway: 'violet_plasma', accentColor: '#C84BFF', radius: 1.20, arcCount: 8, hasContainmentRings: false, nightMode: false }
        }
    },
    relatedAssets: ['tesla_arc_pylon', 'plasma_shockwave_ring', 'arcane_lightning_bolt', 'storm_cloud_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeLightningBoltGeo, makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        inferPropVfxRoleProfile, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_cyan', 'violet_plasma', 'solar_arc'], 'tesla_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const arcCount = clampInt(options.arcCount, 4, 8, 6);
    const hasContainmentRings = options.hasContainmentRings !== undefined ? Boolean(options.hasContainmentRings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, arcCount, hasContainmentRings, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tesla_cyan: {
            ramp: ['#FFFFFF', '#A6F7FF', '#0095FF', '#12184F'],
            glow: '#00E5FF',
            housing: '#343D4B',
            hardware: '#B8C4D0',
            shard: '#252E3C'
        },
        violet_plasma: {
            ramp: ['#FFFFFF', '#F2B8FF', '#9B30FF', '#220940'],
            glow: '#C84BFF',
            housing: '#3B3348',
            hardware: '#D4A24C',
            shard: '#2C2338'
        },
        solar_arc: {
            ramp: ['#FFFFFF', '#FFF199', '#FF8C1A', '#5C1808'],
            glow: '#FF9E2C',
            housing: '#443C34',
            hardware: '#D4A24C',
            shard: '#362D27'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rBase: radius * 0.68,
        rCollar: radius * 0.44,
        baseH: radius * 0.14,
        collarH: radius * 0.08,
        rRuneInner: radius * 0.62,
        rRuneOuter: radius * 1.04,
        coreY: radius * 0.96,
        rSphere: radius * 0.46,
        rNucleus: radius * 0.17,
        rOrbit: radius * 0.66,
        rNode: radius * 0.082,
        rGyroA: radius * 0.72,
        rGyroB: radius * 0.80,
        gyroTube: radius * 0.026
    });

    const texArcFlip = makeVfxFlipbookTexture('electric_arc', {
        cols: 4, rows: 4, cellSize: 64, steps: 4, seed: 42, colorRamp: pal.ramp
    });
    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBolt = makeVfxAlphaGradient('vertical_fade', { size: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_plasma_backing', 'stone_mineral', {
        color: '#171C25', roughness: 0.88, metalness: 0.06, aoMode: 'cool'
    });
    const matHousing = makeMat('mat_plasma_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.32,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matHardware = makeMat('mat_plasma_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matShard = makeMat('mat_plasma_shard', 'stone_mineral', {
        color: pal.shard, roughness: 0.38, metalness: 0.24
    });

    const matArcFlip = makeMat('mat_plasma_arc_flip', 'emissive_core', {
        color: '#FFFFFF', map: texArcFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_plasma_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_plasma_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matBoltMask = makeMat('mat_plasma_bolt_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBolt, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.12, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_plasma_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.90 : 1.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.90, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_plasma_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalSeal = makeCanvasDecal('mat_plasma_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#151A24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = Math.max(2, w * 0.016);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.60, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cx + r * 0.06, cy - r * 0.34);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.04);
        ctx.lineTo(cx - r * 0.02, cy + r * 0.04);
        ctx.lineTo(cx - r * 0.08, cy + r * 0.34);
        ctx.lineTo(cx + r * 0.20, cy - r * 0.04);
        ctx.lineTo(cx + r * 0.02, cy - r * 0.04);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.32, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const eff = roleProfile.materialEffects || {};
    registerMaterialEffect(matArcFlip, {
        flipbookGrid: [4, 4],
        flipbookFps: eff.flipbookFps || 18,
        pulseHz: eff.pulseHz || 2.2,
        pulseAmpRange: eff.pulseAmpRange || [0.78, 1.35]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: eff.scrollUV || [0.45, 0],
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matRuneMask, {
        scrollUV: [0, 0],
        pulseHz: 1.2,
        pulseAmpRange: [0.80, 1.25]
    });
    registerMaterialEffect(matBoltMask, {
        scrollUV: [0, -2.2],
        pulseHz: 3.0,
        pulseAmpRange: [0.85, 1.40]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plasma_housing) matByName.mat_plasma_housing.color.set(p.housing);
        if (matByName.mat_plasma_hardware) matByName.mat_plasma_hardware.color.set(p.hardware);
        if (matByName.mat_plasma_shard) matByName.mat_plasma_shard.color.set(p.shard);
        for (const [mName, dInt, nInt] of [
            ['mat_plasma_arc_flip', 0.90, 1.75],
            ['mat_plasma_rune_mask', 0.80, 1.55],
            ['mat_plasma_glyph_mask', 0.82, 1.60],
            ['mat_plasma_bolt_mask', 1.05, 1.85],
            ['mat_plasma_core_solid', 1.05, 1.90],
            ['mat_plasma_halo_blend', 0.65, 1.35],
            ['mat_plasma_seal_decal', 0.55, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-Contrast Obsidian Containment Base
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.12, 0],
        [L.rBase * 1.08, L.baseH * 0.35],
        [L.rBase * 0.92, L.baseH * 0.65],
        [L.rBase * 0.78, L.baseH],
        [0, L.baseH]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.baseH - 0.012 * L.S],
        [L.rCollar * 1.18, L.baseH - 0.012 * L.S],
        [L.rCollar * 1.14, L.baseH + L.collarH * 0.55],
        [L.rCollar * 0.96, L.baseH + L.collarH],
        [0, L.baseH + L.collarH]
    ], 24);
    const baseCollar = markNamedPart(makeMesh('vfx_emitter_collar', collarGeo, matHousing));
    animGroup.add(baseCollar);
    collarGeo.dispose();

    mountSurfaceDecal('vfx_emitter_seal', baseCollar, matDecalSeal, [L.rCollar * 1.56, L.rCollar * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const finGeo = makeRoundedBox(0.11 * L.S, 0.16 * L.S, 0.24 * L.S, 0.022 * L.S, { segments: 2, smoothness: 2.35, taper: 0.78 });
    const finCapGeo = makeLatheProfile([
        [0, 0], [0.044 * L.S, 0], [0.048 * L.S, 0.032 * L.S], [0.026 * L.S, 0.056 * L.S], [0, 0.060 * L.S]
    ], 12);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const rFinPos = L.rBase * 0.80;
        const fin = makeMesh(`vfx_insulator_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(Math.sin(ang) * rFinPos, L.baseH * 0.62, Math.cos(ang) * rFinPos);
        fin.rotation.y = ang;
        animGroup.add(fin);

        const cap = makeMesh(`vfx_insulator_cap_${i + 1}`, finCapGeo, matHardware);
        cap.position.set(Math.sin(ang) * (rFinPos + 0.03 * L.S), L.baseH * 1.04, Math.cos(ang) * (rFinPos + 0.03 * L.S));
        animGroup.add(cap);
    }
    finGeo.dispose();
    finCapGeo.dispose();

    // Asymmetric emitter telemetry mast on rear-right plinth perimeter
    const mastAng = -Math.PI * 0.72;
    const mastX = Math.sin(mastAng) * L.rBase * 0.86;
    const mastZ = Math.cos(mastAng) * L.rBase * 0.86;
    makeStrutBetween('vfx_asym_coil_mast', [mastX, L.baseH * 0.55, mastZ], [mastX * 1.10, L.baseH + 0.26 * L.S, mastZ * 1.10], [0.034 * L.S, 0.022 * L.S], matHardware, { embed: 0.02 * L.S, parent: animGroup });
    const mastHeadGeo = makeLatheProfile([
        [0, 0], [0.052 * L.S, 0.01 * L.S], [0.060 * L.S, 0.042 * L.S], [0.036 * L.S, 0.072 * L.S], [0, 0.078 * L.S]
    ], 14);
    const mastHead = markNamedPart(makeMesh('vfx_asym_coil_head', mastHeadGeo, matHardware));
    mastHead.position.set(mastX * 1.10, L.baseH + 0.24 * L.S, mastZ * 1.10);
    animGroup.add(mastHead);
    mastHeadGeo.dispose();

    // 2. Ground Counter-Rotating Rune & Shockwave Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRuneInner, L.rRuneOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const shockGeo = makeShockwaveRingGeo(L.rRuneInner * 1.04, L.rRuneOuter * 1.06, 0.13 * L.S, {
            arcDeg: 95, startDeg: a * 120, waveCount: 4
        });
        const shockM = makeMesh(`vfx_ground_shock_${a + 1}`, shockGeo, matArcFlip, false);
        shockM.userData.allowFloat = true;
        ringOuterPivot.add(shockM);
        shockGeo.dispose();
    }

    // 3. Levitating Plasma Sphere & Branched Lightning Core
    const bobMot = roleProfile.idleMotion || {};
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: bobMot.bobAmpMeters || 0.055, bobHz: bobMot.bobHz || 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbGeo = new THREE.IcosahedronGeometry(L.rSphere, 2);
    const shellPair = makeVolumetricShellPair('vfx_plasma_sphere', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.56 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    orbGeo.dispose();

    const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNucleus, 0)));
    const nucleus = markNamedPart(makeMesh('vfx_plasma_nucleus', nucleusGeo, matShard));
    nucleus.userData.allowFloat = true;
    corePivot.add(nucleus);
    nucleusGeo.dispose();

    // Ground-to-sphere grounding discharge arcs
    for (let g = 0; g < 2; g++) {
        const gSign = g === 0 ? 1 : -1;
        const pTop = [gSign * 0.09 * L.S, -L.rSphere * 0.45, gSign * 0.05 * L.S];
        const pBot = [gSign * L.rCollar * 0.65, -(L.coreY - L.baseH - L.collarH), -gSign * L.rCollar * 0.35];
        const gBoltGeo = makeLightningBoltGeo(pTop, pBot, {
            segments: 8, jaggedness: 0.10 * L.S, radius: 0.017 * L.S, branches: 1, seed: 301 + g * 53
        });
        const gBolt = makeMesh(`vfx_ground_arc_${g + 1}`, gBoltGeo, matBoltMask, false);
        gBolt.userData.allowFloat = true;
        floatPivot.add(gBolt);
        gBoltGeo.dispose();
    }

    // 4. Inner Counter-Rotating Orbiting Conductor Shards, Radial Lightning & Gyro Containment
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNode, 0)));
    const shardCapGeo = makeLatheProfile([
        [0, 0], [L.rNode * 0.72, 0.008 * L.S], [L.rNode * 0.54, 0.036 * L.S], [0, 0.044 * L.S]
    ], 10);

    for (let i = 0; i < arcCount; i++) {
        const ang = (i / arcCount) * Math.PI * 2;
        const elev = (i % 2 === 0 ? 0.16 : -0.14) * L.S;
        const nx = Math.cos(ang) * L.rOrbit;
        const nz = Math.sin(ang) * L.rOrbit;

        const shard = makeMesh(`vfx_conductor_shard_${i + 1}`, shardGeo, matShard);
        shard.position.set(nx, elev, nz);
        shard.rotation.set(0.32, ang, 0.24);
        shard.userData.allowFloat = true;
        ringInnerPivot.add(shard);

        const sCap = makeMesh(`vfx_conductor_cap_${i + 1}`, shardCapGeo, matHardware);
        sCap.position.set(nx, elev + L.rNode * 0.75, nz);
        sCap.userData.allowFloat = true;
        ringInnerPivot.add(sCap);

        const pStart = [Math.cos(ang) * L.rSphere * 0.42, elev * 0.25, Math.sin(ang) * L.rSphere * 0.42];
        const pEnd = [nx * 0.92, elev, nz * 0.92];
        const boltGeo = makeLightningBoltGeo(pStart, pEnd, {
            segments: 9, jaggedness: 0.11 * L.S, radius: 0.016 * L.S, branches: 2, seed: 101 + i * 37
        });
        const bolt = makeMesh(`vfx_lightning_bolt_${i + 1}`, boltGeo, matBoltMask, false);
        bolt.userData.allowFloat = true;
        ringInnerPivot.add(bolt);
        boltGeo.dispose();
    }
    shardGeo.dispose();
    shardCapGeo.dispose();

    if (hasContainmentRings) {
        const ringPtsA = [];
        const ringPtsB = [];
        const rSegs = 24;
        for (let k = 0; k < rSegs; k++) {
            const a = (k / rSegs) * Math.PI * 2;
            ringPtsA.push([Math.cos(a) * L.rGyroA, 0, Math.sin(a) * L.rGyroA]);
            ringPtsB.push([Math.cos(a) * L.rGyroB, 0, Math.sin(a) * L.rGyroB]);
        }

        const gyroOffsetA = makeOffsetGroup(ringInnerPivot, 'gyro_ring_a_offset', { rot: [0.46, 0, 0.28] });
        const gyroGeoA = makeTaperedTube(ringPtsA, L.gyroTube, 32, 8, { closed: true, profile: 'rect', aspect: 1.35 });
        const gyroMeshA = markNamedPart(makeMesh('vfx_gyro_ring_a', gyroGeoA, matHardware));
        gyroMeshA.userData.allowFloat = true;
        gyroOffsetA.add(gyroMeshA);
        gyroGeoA.dispose();

        const gyroOffsetB = makeOffsetGroup(ringInnerPivot, 'gyro_ring_b_offset', { rot: [-0.42, 0.55, -0.34] });
        const gyroGeoB = makeTaperedTube(ringPtsB, L.gyroTube * 0.88, 32, 8, { closed: true, profile: 'rect', aspect: 1.35 });
        const gyroMeshB = markNamedPart(makeMesh('vfx_gyro_ring_b', gyroGeoB, matHousing));
        gyroMeshB.userData.allowFloat = true;
        gyroOffsetB.add(gyroMeshB);
        gyroGeoB.dispose();

        const clampGeo = makeRoundedBox(0.068 * L.S, 0.056 * L.S, 0.078 * L.S, 0.012 * L.S, { segments: 2, smoothness: 2.3 });
        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2;
            const clA = makeMesh(`vfx_gyro_clamp_a_${c + 1}`, clampGeo, matHousing);
            clA.position.set(Math.cos(ca) * L.rGyroA, 0, Math.sin(ca) * L.rGyroA);
            clA.rotation.y = -ca;
            clA.userData.allowFloat = true;
            gyroOffsetA.add(clA);
        }
        clampGeo.dispose();

        for (let a = 0; a < 3; a++) {
            const auraGeo = makeShockwaveRingGeo(L.rSphere * 1.14, L.rSphere * 1.38, 0.14 * L.S, {
                arcDeg: 100, startDeg: a * 120 + 20, waveCount: 3
            });
            const auraM = makeMesh(`vfx_equatorial_aura_${a + 1}`, auraGeo, matGlyphMask, false);
            auraM.userData.allowFloat = true;
            ringInnerPivot.add(auraM);
            auraGeo.dispose();
        }

        const crownGeo = makeErodedVortexGeo(L.rSphere * 0.36, L.rSphere * 0.70, L.rSphere * 0.52, {
            radialSeg: 18, heightSeg: 6, twistTurns: 0.90
        });
        const crownMesh = markNamedPart(makeMesh('vfx_plasma_crown', crownGeo, matArcFlip, false));
        crownMesh.position.set(0, L.rSphere * 0.72, 0);
        crownMesh.userData.allowFloat = true;
        ringInnerPivot.add(crownMesh);
        crownGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('core_anchor', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'vfx_status', accepts: ['vfx_trail'] });
    addAutoCollider(backing, { name: 'col_base_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(floatPivot, { name: 'col_plasma_sphere', type: 'sphere', parentNode: floatPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}