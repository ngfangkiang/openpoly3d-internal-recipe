// Asset: red_bullet_trail | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (combat_burst_vortex) | Rig: rotary_mechanism | Pivot: center
// Supersonic crimson tracer slug with glTF-safe MASK plasma wake, Mach shock rings & spiral ribbons.

export const meta = {
    id: 'red_bullet_trail',
    name: 'Red Bullet Trail',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'projectile_trail', 'tracer_streak', 'night_beacon'],
    sceneTags: ['vfx', 'bullet', 'trail', 'tracer', 'red', 'crimson', 'combat', 'streak', 'ballistic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_tracer', options: ['crimson_tracer', 'inferno_amber', 'plasma_ruby'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailLength: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.5, step: 0.1 },
        shockRingCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasSpiralRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Tracer Streak', values: { colorway: 'crimson_tracer', accentColor: '', trailLength: 1.8, shockRingCount: 3, hasSpiralRibbon: true, nightMode: false } },
        compact_min: { label: 'Compact Pistol Tracer', values: { colorway: 'crimson_tracer', accentColor: '', trailLength: 1.2, shockRingCount: 1, hasSpiralRibbon: false, nightMode: false } },
        grand_max: { label: 'Heavy Railgun Barrage', values: { colorway: 'plasma_ruby', accentColor: '', trailLength: 2.5, shockRingCount: 4, hasSpiralRibbon: true, nightMode: false } },
        night_or_state: { label: 'Night Overdrive Tracer', values: { colorway: 'crimson_tracer', accentColor: '#FF2A3C', trailLength: 2.0, shockRingCount: 3, hasSpiralRibbon: true, nightMode: true } },
        alt_silhouette: { label: 'Incendiary Shock Wake', values: { colorway: 'inferno_amber', accentColor: '#FF6B1A', trailLength: 2.2, shockRingCount: 4, hasSpiralRibbon: false, nightMode: false } }
    },
    relatedAssets: ['muzzle_flash_burst', 'bullet_impact_spark', 'brass_shell_casing', 'crimson_laser_beam'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_tracer', 'inferno_amber', 'plasma_ruby'], 'crimson_tracer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailLength = clamp(options.trailLength, 1.2, 2.5, 1.8);
    const shockRingCount = clampInt(options.shockRingCount, 1, 4, 3);
    const hasSpiralRibbon = options.hasSpiralRibbon !== undefined ? Boolean(options.hasSpiralRibbon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trailLength, shockRingCount, hasSpiralRibbon, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_tracer: {
            ramp: ['#FFFFFF', '#FFD199', '#FF2638', '#52000E'],
            glow: '#FF2638',
            core: '#FFF3D6',
            slug: '#2A2228',
            brass: '#D4A24C',
            slag: '#231A1E'
        },
        inferno_amber: {
            ramp: ['#FFFFFF', '#FFF08A', '#FF5500', '#590800'],
            glow: '#FF5E14',
            core: '#FFF6CC',
            slug: '#332620',
            brass: '#E0AC48',
            slag: '#281D18'
        },
        plasma_ruby: {
            ramp: ['#FFFFFF', '#FFB3E6', '#E6005C', '#3B0029'],
            glow: '#FF1E6E',
            core: '#FFE6F5',
            slug: '#261E2D',
            brass: '#C9965B',
            slag: '#1E1724'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_tracer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = trailLength / 1.8;
    const L = strictLayout({
        S,
        trailLen: trailLength,
        halfLen: trailLength * 0.5,
        headZ: trailLength * 0.42,
        tailZ: -trailLength * 0.50,
        slugLen: 0.24 * S,
        rSlug: 0.048 * S,
        rBeamFront: 0.036 * S,
        rBeamRear: 0.008 * S,
        rWakeFront: 0.068 * S,
        rWakeRear: 0.22 * S,
        rShockBase: 0.125 * S,
        rSpiral: 0.145 * S,
        rEmber: 0.026 * S
    });

    const texStreak = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texShock = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texRibbon = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matSlugMetal = makeMat('mat_vfx_slug_metal', 'metal_hardware', {
        color: pal.slug, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matBrassBand = makeMat('mat_vfx_brass_band', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCharredSlag = makeMat('mat_vfx_charred_slag', 'stone_mineral', {
        color: pal.slag, roughness: 0.88, metalness: 0.04, aoAxis: 'uniform'
    });
    const matStreakMask = makeMat('mat_vfx_streak_mask', 'emissive_core', {
        color: '#FFFFFF', map: texStreak, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_vfx_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texShock, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRibbonMask = makeMat('mat_vfx_ribbon_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRibbon, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matFlipMask = makeMat('mat_vfx_flip_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.84,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.84, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.0, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const fxPulseHz = roleProfile?.materialEffects?.pulseHz || 2.2;
    const fxFps = roleProfile?.materialEffects?.flipbookFps || 18;
    registerMaterialEffect(matStreakMask, { scrollUV: [0, -2.6], pulseHz: fxPulseHz, pulseAmpRange: [0.78, 1.32] });
    registerMaterialEffect(matRibbonMask, { scrollUV: [0.45, -2.2], pulseHz: fxPulseHz * 0.9, pulseAmpRange: [0.72, 1.28] });
    registerMaterialEffect(matFlipMask, { flipbookGrid: [4, 4], flipbookFps: fxFps, pulseHz: fxPulseHz, pulseAmpRange: [0.80, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_tracer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_slug_metal) matByName.mat_vfx_slug_metal.color.set(p.slug);
        if (matByName.mat_vfx_brass_band) matByName.mat_vfx_brass_band.color.set(p.brass);
        if (matByName.mat_vfx_charred_slag) matByName.mat_vfx_charred_slag.color.set(p.slag);
        if (matByName.mat_vfx_core_solid) matByName.mat_vfx_core_solid.color.set(p.core);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_streak_mask', 0.88, 1.65],
            ['mat_vfx_shock_mask', 0.82, 1.55],
            ['mat_vfx_ribbon_mask', 0.78, 1.50],
            ['mat_vfx_flip_mask', 0.84, 1.60],
            ['mat_vfx_core_solid', 1.00, 1.85],
            ['mat_vfx_halo_blend', 0.68, 1.40]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, L.headZ], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.06, 0.06] },
        idleMotion: { spinRpm: 60, spinAxis: 'z', bobAmpMeters: 0.02, bobHz: 2.2 }
    }));

    const slugGeo = makeLatheProfile([
        [0, -L.slugLen * 0.45],
        [L.rSlug * 0.76, -L.slugLen * 0.45],
        [L.rSlug * 0.96, -L.slugLen * 0.16],
        [L.rSlug, L.slugLen * 0.08],
        [L.rSlug * 0.74, L.slugLen * 0.34],
        [L.rSlug * 0.28, L.slugLen * 0.50],
        [0, L.slugLen * 0.56]
    ], 18);
    const slugMesh = markNamedPart(makeMesh('vfx_tracer_slug', slugGeo, matSlugMetal));
    slugMesh.rotation.x = Math.PI * 0.5;
    slugMesh.userData.allowFloat = true;
    floatPivot.add(slugMesh);
    slugGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rSlug * 0.88, -L.slugLen * 0.22],
        [L.rSlug * 1.12, -L.slugLen * 0.22],
        [L.rSlug * 1.12, -L.slugLen * 0.06],
        [L.rSlug * 0.88, -L.slugLen * 0.06],
        [L.rSlug * 0.88, -L.slugLen * 0.22]
    ], 18);
    const bandMesh = makeMesh('vfx_tracer_brass_band', bandGeo, matBrassBand);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.userData.allowFloat = true;
    floatPivot.add(bandMesh);
    bandGeo.dispose();

    const headGlowGeo = makeLatheProfile([
        [0, -L.slugLen * 0.78],
        [L.rSlug * 1.25, -L.slugLen * 0.52],
        [L.rSlug * 1.65, -L.slugLen * 0.05],
        [L.rSlug * 1.32, L.slugLen * 0.36],
        [L.rSlug * 0.55, L.slugLen * 0.64],
        [0, L.slugLen * 0.74]
    ], 16);
    const headShell = makeVolumetricShellPair('vfx_tracer_head', headGlowGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    headShell.group.rotation.x = Math.PI * 0.5;
    headShell.coreMesh.userData.allowFloat = true;
    headShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(headShell.group);
    headGlowGeo.dispose();

    const bowConeGeo = makeErodedVortexGeo(L.rSlug * 0.95, L.rShockBase * 1.25, L.slugLen * 1.45, {
        radialSeg: 18, heightSeg: 5, twistTurns: 0.35, waistPinch: 0.08
    });
    const bowCone = makeMesh('vfx_bow_shock_cone', bowConeGeo, matStreakMask, false);
    bowCone.rotation.x = -Math.PI * 0.5;
    bowCone.position.set(0, 0, L.slugLen * 0.36);
    bowCone.userData.allowFloat = true;
    floatPivot.add(bowCone);
    bowConeGeo.dispose();

    const corePts = [
        [0, 0, L.headZ - L.slugLen * 0.35],
        [0, 0, L.headZ * 0.35],
        [0, 0, -L.halfLen * 0.25],
        [0, 0, -L.halfLen * 0.72],
        [0, 0, L.tailZ]
    ];
    const coreRadii = [L.rBeamFront, L.rBeamFront * 0.84, L.rBeamFront * 0.58, L.rBeamFront * 0.32, L.rBeamRear];
    const coreBeamGeo = makeTaperedTube(corePts, coreRadii, 20, 10, { profile: 'round', vfxFadeEnds: true });
    const coreBeam = markNamedPart(makeMesh('vfx_core_beam_shaft', coreBeamGeo, matCoreSolid, false));
    coreBeam.userData.allowFloat = true;
    ringInnerPivot.add(coreBeam);
    coreBeamGeo.dispose();

    const sleeveLen = L.trailLen * 0.76;
    const sleeveGeo = makeErodedVortexGeo(L.rWakeFront, L.rWakeRear * 0.78, sleeveLen, {
        radialSeg: 18, heightSeg: 8, twistTurns: 0.85, waistPinch: 0.16
    });
    const sleeveMesh = markNamedPart(makeMesh('vfx_streak_sleeve', sleeveGeo, matFlipMask, false));
    sleeveMesh.rotation.x = -Math.PI * 0.5;
    sleeveMesh.position.set(0, 0, L.headZ - L.slugLen * 0.32);
    sleeveMesh.userData.allowFloat = true;
    ringInnerPivot.add(sleeveMesh);
    sleeveGeo.dispose();

    for (let f = 0; f < 3; f++) {
        const ang = (f / 3) * Math.PI * 2;
        const finPts = [];
        const finRadii = [];
        for (let s = 0; s <= 6; s++) {
            const u = s / 6;
            const z = L.headZ - L.slugLen * 0.30 - u * L.trailLen * 0.82;
            const radial = (L.rSlug * 1.15 + Math.sin(u * Math.PI) * L.rWakeRear * 0.42) * (1 - u * 0.25);
            const twist = ang + u * 0.85;
            finPts.push([Math.cos(twist) * radial, Math.sin(twist) * radial, z]);
            finRadii.push((0.028 * L.S) * (1 - u * 0.72));
        }
        const finGeo = makeTaperedTube(finPts, finRadii, 16, 6, { profile: 'ribbon', aspect: 2.1, vfxFadeEnds: true });
        const finMesh = makeMesh(`vfx_fin_streak_${f + 1}`, finGeo, matStreakMask, false);
        finMesh.userData.allowFloat = true;
        ringInnerPivot.add(finMesh);
        finGeo.dispose();
    }

    for (let b = 0; b < 2; b++) {
        const sign = b === 0 ? 1 : -1;
        const pA = [sign * L.rSlug * 0.9, 0.015 * L.S * sign, L.headZ - L.slugLen * 0.42];
        const pB = [-sign * L.rWakeRear * 0.48, -0.025 * L.S * sign, L.tailZ + L.trailLen * 0.16];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 10, jaggedness: 0.055 * L.S, radius: 0.012 * L.S, branches: 1, seed: 17 + b * 31
        });
        const boltMesh = makeMesh(`vfx_plasma_arc_${b + 1}`, boltGeo, matCoreSolid, false);
        boltMesh.userData.allowFloat = true;
        ringInnerPivot.add(boltMesh);
        boltGeo.dispose();
    }

    for (let r = 0; r < shockRingCount; r++) {
        const frac = (r + 0.55) / (shockRingCount + 0.35);
        const zPos = L.headZ - L.slugLen * 0.55 - frac * L.trailLen * 0.68;
        const rIn = L.rShockBase * (0.78 + frac * 0.48);
        const rOut = rIn * 1.48;
        const ringH = 0.09 * L.S * (1.0 - frac * 0.25);

        const shockGeo = makeShockwaveRingGeo(rIn, rOut, ringH, {
            radialSeg: 22, ringSeg: 3, waveCount: 5, waveAmp: 0.014 * L.S, arcDeg: 360
        });
        const shockMesh = markNamedPart(makeMesh(`vfx_mach_shock_${r + 1}`, shockGeo, matShockMask, false));
        shockMesh.rotation.x = -Math.PI * 0.5;
        shockMesh.position.set(0, 0, zPos);
        shockMesh.userData.allowFloat = true;
        ringOuterPivot.add(shockMesh);
        shockGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [rIn * 0.94, 0],
            [rIn * 1.06, 0],
            [rIn * 1.06, 0.016 * L.S],
            [rIn * 0.94, 0.016 * L.S],
            [rIn * 0.94, 0]
        ], 20);
        const bezelMesh = makeMesh(`vfx_mach_bezel_${r + 1}`, bezelGeo, matCharredSlag, false);
        bezelMesh.rotation.x = -Math.PI * 0.5;
        bezelMesh.position.set(0, 0, zPos + 0.008 * L.S);
        bezelMesh.userData.allowFloat = true;
        ringOuterPivot.add(bezelMesh);
        bezelGeo.dispose();
    }

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0)));
    for (let e = 0; e < 6; e++) {
        const u = (e + 0.4) / 6;
        const ang = e * 1.25 + 0.4;
        const radial = L.rShockBase * (0.65 + u * 0.72);
        const zPos = L.headZ - L.slugLen * 0.65 - u * L.trailLen * 0.78;
        const matEmber = e % 2 === 0 ? matCharredSlag : matCoreSolid;
        const ember = makeMesh(`vfx_ember_shard_${e + 1}`, emberGeo, matEmber, false);
        ember.position.set(Math.cos(ang) * radial, Math.sin(ang) * radial, zPos);
        ember.rotation.set(0.45 * e, ang, 0.3 * e);
        ember.scale.set(0.85, 0.85, 1.65);
        ember.userData.allowFloat = true;
        ringOuterPivot.add(ember);
    }
    emberGeo.dispose();

    if (hasSpiralRibbon) {
        for (let k = 0; k < 2; k++) {
            const phase = k * Math.PI;
            const ribPts = [];
            const ribRadii = [];
            for (let s = 0; s <= 12; s++) {
                const u = s / 12;
                const z = L.headZ - L.slugLen * 0.25 - u * L.trailLen * 0.86;
                const theta = phase + u * Math.PI * 3.2;
                const rad = L.rSpiral * (0.42 + u * 0.92);
                ribPts.push([Math.cos(theta) * rad, Math.sin(theta) * rad, z]);
                ribRadii.push((0.022 * L.S) * (1 - u * 0.65));
            }
            const ribGeo = makeTaperedTube(ribPts, ribRadii, 24, 6, { profile: 'ribbon', aspect: 2.4, vfxFadeEnds: true });
            const ribMesh = markNamedPart(makeMesh(`vfx_spiral_ribbon_${k + 1}`, ribGeo, matRibbonMask, false));
            ribMesh.userData.allowFloat = true;
            ringInnerPivot.add(ribMesh);
            ribGeo.dispose();
        }

        const wakeLen = L.trailLen * 0.66;
        const wakeGeo = makeErodedVortexGeo(L.rWakeFront * 1.45, L.rWakeRear * 1.22, wakeLen, {
            radialSeg: 20, heightSeg: 7, twistTurns: 1.35, waistPinch: 0.12
        });
        const wakeMesh = markNamedPart(makeMesh('vfx_outer_vortex_wake', wakeGeo, matRibbonMask, false));
        wakeMesh.rotation.x = -Math.PI * 0.5;
        wakeMesh.position.set(0, 0, L.headZ - L.slugLen * 0.68);
        wakeMesh.userData.allowFloat = true;
        ringOuterPivot.add(wakeMesh);
        wakeGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addSocket('nose_hit', floatPivot, [0, 0, L.slugLen * 0.56], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}