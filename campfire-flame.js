// Asset: campfire_flame | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Architecture: glTF-Zero-Flicker MASK flame tongues + 4x4 flipbook ribbons + single-shell volumetric core + charred hearth base

export const meta = {
    id: 'campfire_flame',
    name: 'Campfire Flame',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'fire', 'flame', 'campfire', 'embers', 'camping', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_amber', options: ['hearth_amber', 'arcane_blue', 'fel_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        flameHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.55, step: 0.15 },
        emberCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSmokeWisp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Hearth Flame', values: { colorway: 'hearth_amber', accentColor: '', radius: 1.0, flameHeight: 1.15, emberCount: 6, hasSmokeWisp: true, nightMode: false } },
        compact_min: { label: 'Low Camp Embers', values: { colorway: 'hearth_amber', accentColor: '', radius: 0.75, flameHeight: 0.85, emberCount: 4, hasSmokeWisp: false, nightMode: false } },
        grand_max: { label: 'Roaring Bonfire', values: { colorway: 'hearth_amber', accentColor: '#FF6B00', radius: 1.35, flameHeight: 1.55, emberCount: 8, hasSmokeWisp: true, nightMode: false } },
        night_or_state: { label: 'Night Campfire Glow', values: { colorway: 'hearth_amber', accentColor: '#FF9E2C', radius: 1.05, flameHeight: 1.25, emberCount: 6, hasSmokeWisp: true, nightMode: true } },
        alt_silhouette: { label: 'Arcane Spirit Fire', values: { colorway: 'arcane_blue', accentColor: '#00E5FF', radius: 1.15, flameHeight: 1.40, emberCount: 8, hasSmokeWisp: false, nightMode: false } }
    },
    relatedAssets: ['campfire_stone_ring', 'torch_wall_flame', 'smoke_plume_wisp', 'ember_spark_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_amber', 'arcane_blue', 'fel_emerald'], 'hearth_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const flameHeight = clamp(options.flameHeight, 0.85, 1.55, 1.15);
    const emberCount = clampInt(options.emberCount, 4, 8, 6);
    const hasSmokeWisp = options.hasSmokeWisp !== undefined ? Boolean(options.hasSmokeWisp) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, flameHeight, emberCount, hasSmokeWisp, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        hearth_amber: {
            ramp: ['#FFFFFF', '#FFE066', '#FF6B00', '#7A0019'],
            smokeRamp: ['#4B3D38', '#332A28', '#221C1B', '#141111'],
            glow: '#FF9E2C',
            hotCore: '#FFF3B0',
            wood: '#4A3123',
            coal: '#252021'
        },
        arcane_blue: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            smokeRamp: ['#3D4B66', '#263047', '#181E2E', '#0F131F'],
            glow: '#00E5FF',
            hotCore: '#E6FCFF',
            wood: '#353242',
            coal: '#1E1D2B'
        },
        fel_emerald: {
            ramp: ['#FFFFFF', '#C8FF66', '#1BB848', '#093B1A'],
            smokeRamp: ['#34473A', '#223026', '#162119', '#0D140F'],
            glow: '#3BFF6B',
            hotCore: '#ECFFD1',
            wood: '#333B2E',
            coal: '#1C241E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hearth_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rAsh: radius * 0.68,
        ashH: 0.032 * radius,
        rCrownIn: radius * 0.28,
        rCrownOut: radius * 0.56,
        flameH: flameHeight * radius,
        rVortexBot: radius * 0.34,
        rVortexTop: radius * 0.09,
        coreY: 0.34 * flameHeight * radius,
        rCore: 0.21 * radius,
        rLog: 0.068 * radius,
        logLen: 0.56 * radius,
        smokeBaseY: flameHeight * radius * 0.72,
        smokeH: flameHeight * radius * 0.62
    });

    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });
    const texSmoke = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.smokeRamp });

    const matAshBed = makeMat('mat_vfx_ash_bed', 'stone_mineral', {
        color: '#191718', roughness: 0.92, metalness: 0.02, aoMode: 'warm'
    });
    const matCharredWood = makeMat('mat_vfx_charred_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.80, metalness: 0.03, microTexture: true, microKind: 'bark'
    });
    const matCoal = makeMat('mat_vfx_coal', 'stone_mineral', {
        color: pal.coal, roughness: 0.88, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_vfx_flame_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlameFlipbook = makeMat('mat_vfx_flame_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: pal.hotCore, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.00,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.00,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matEmberSolid = makeMat('mat_vfx_ember_solid', 'emissive_core', {
        color: pal.hotCore, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matSmokeMask = makeMat('mat_vfx_smoke_mask', 'secondary_trim', {
        color: '#FFFFFF', map: texSmoke, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.88, metalness: 0.0
    });

    registerMaterialEffect(matFlameMask, {
        scrollUV: [0, -1.6],
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 2.0,
        pulseAmpRange: [0.78, 1.32]
    });
    registerMaterialEffect(matFlameFlipbook, {
        flipbookGrid: [4, 4],
        flipbookFps: 16,
        pulseHz: 2.2,
        pulseAmpRange: [0.80, 1.25]
    });
    registerMaterialEffect(matSmokeMask, {
        scrollUV: [0, -0.75],
        pulseHz: 0.8,
        pulseAmpRange: [0.90, 1.05]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_charred_wood) matByName.mat_vfx_charred_wood.color.set(p.wood);
        if (matByName.mat_vfx_coal) matByName.mat_vfx_coal.color.set(p.coal);
        if (matByName.mat_vfx_core_solid) matByName.mat_vfx_core_solid.color.set(p.hotCore);
        if (matByName.mat_vfx_ember_solid) matByName.mat_vfx_ember_solid.color.set(p.hotCore);
        if (matByName.mat_vfx_halo_blend) matByName.mat_vfx_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_coal', 0.22, 0.55],
            ['mat_vfx_flame_mask', 0.85, 1.65],
            ['mat_vfx_flame_flipbook', 0.90, 1.70],
            ['mat_vfx_core_solid', 1.00, 1.85],
            ['mat_vfx_halo_blend', 0.65, 1.35],
            ['mat_vfx_ember_solid', 0.95, 1.75]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Charred Ash Bed
    const ashGeo = makeLatheProfile([
        [0, 0],
        [L.rAsh, 0],
        [L.rAsh * 0.96, L.ashH * 0.55],
        [L.rAsh * 0.58, L.ashH],
        [0, L.ashH * 1.15]
    ], 20);
    const ashBed = markNamedPart(makeMesh('vfx_charred_ash_bed', ashGeo, matAshBed));
    animGroup.add(ashBed);
    ashGeo.dispose();

    // 2. Crossed Charred Firewood Logs (grounded into ash bed)
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.18;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rStart = L.rAsh * 0.82;
        const rEnd = L.rAsh * 0.14;
        const logPts = [
            [cosA * rStart, L.rLog * 0.65, sinA * rStart],
            [cosA * (rStart * 0.45), L.rLog * 1.35 + (i % 2) * 0.025 * L.R, sinA * (rStart * 0.45)],
            [-cosA * rEnd, L.rLog * 2.15 + (i % 2) * 0.03 * L.R, -sinA * rEnd]
        ];
        const logGeo = makeTaperedTube(logPts, [L.rLog, L.rLog * 0.88, L.rLog * 0.62], 10, 7, { capEnds: true });
        const logMesh = makeMesh(`vfx_hearth_log_${i + 1}`, logGeo, matCharredWood);
        animGroup.add(logMesh);
        logGeo.dispose();
    }

    // 3. Chunky Faceted Glowing Charcoal Bed
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.095 * L.R, 0)));
    for (let c = 0; c < 5; c++) {
        const ca = (c / 5) * Math.PI * 2 + 0.15;
        const cr = (0.16 + (c % 2) * 0.14) * L.R;
        const coal = makeMesh(`vfx_hearth_coal_${c + 1}`, coalGeo, matCoal);
        coal.position.set(Math.cos(ca) * cr, L.ashH + 0.035 * L.R, Math.sin(ca) * cr);
        coal.rotation.set(rand() * 1.4, ca, rand() * 1.2);
        coal.scale.set(1.15, 0.72, 0.95);
        animGroup.add(coal);
    }
    coalGeo.dispose();

    // 4. Outer Rotary Flame Crown (3 sector-split MASK flame arcs + 3 sculpted flipbook flame tongues)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.06 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const crownGeo = makeShockwaveRingGeo(L.rCrownIn, L.rCrownOut, L.flameH * 0.46, {
            arcDeg: 108, startDeg: a * 120, waveCount: 3, waveAmp: 0.24
        });
        const crownMesh = makeMesh(`vfx_flame_crown_${a + 1}`, crownGeo, matFlameMask, false);
        crownMesh.userData.allowFloat = true;
        ringOuterPivot.add(crownMesh);
        crownGeo.dispose();
    }

    for (let t = 0; t < 3; t++) {
        const ta = (t / 3) * Math.PI * 2 + 0.48;
        const cT = Math.cos(ta);
        const sT = Math.sin(ta);
        const pT = -sT;
        const qT = cT;
        const hMul = t === 0 ? 1.04 : (t === 1 ? 0.90 : 0.82);
        const tonguePts = [
            [cT * L.rCrownIn * 0.85, 0.02 * L.R, sT * L.rCrownIn * 0.85],
            [cT * L.rCrownOut * 0.78 + pT * 0.06 * L.R, L.flameH * 0.36 * hMul, sT * L.rCrownOut * 0.78 + qT * 0.06 * L.R],
            [cT * L.rCrownIn * 0.65 - pT * 0.05 * L.R, L.flameH * 0.72 * hMul, sT * L.rCrownIn * 0.65 - qT * 0.05 * L.R],
            [cT * 0.06 * L.R + pT * 0.04 * L.R, L.flameH * 0.98 * hMul, sT * 0.06 * L.R + qT * 0.04 * L.R]
        ];
        const tongueGeo = makeTaperedTube(tonguePts, [0.11 * L.R, 0.14 * L.R, 0.08 * L.R, 0.015 * L.R], 12, 6, {
            profile: 'ribbon', aspect: 0.38, vfxFadeEnds: true
        });
        const tongueMesh = makeMesh(`vfx_flame_tongue_${t + 1}`, tongueGeo, matFlameFlipbook, false);
        tongueMesh.userData.allowFloat = true;
        ringOuterPivot.add(tongueMesh);
        tongueGeo.dispose();
    }

    // 5. Inner Counter-Rotating Twisted Flame Vortex (MASK cutout)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.08 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 1.05 }
    }));

    const vortexGeo = makeErodedVortexGeo(L.rVortexBot, L.rVortexTop, L.flameH * 0.88, {
        radialSeg: 18, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.16
    });
    const vortexMesh = markNamedPart(makeMesh('vfx_flame_vortex', vortexGeo, matFlameMask, false));
    vortexMesh.userData.allowFloat = true;
    ringInnerPivot.add(vortexMesh);
    vortexGeo.dispose();

    // 6. Central Teardrop Volumetric Flame Core (Single BLEND Halo Cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 1.15 }
    }));

    const coreTeardropGeo = makeLatheProfile([
        [0, -L.rCore * 0.85],
        [L.rCore * 0.82, -L.rCore * 0.55],
        [L.rCore * 1.0, -L.rCore * 0.05],
        [L.rCore * 0.72, L.rCore * 0.65],
        [L.rCore * 0.28, L.rCore * 1.25],
        [0, L.rCore * 1.65]
    ], 14);
    const shellPair = makeVolumetricShellPair('vfx_flame_core', coreTeardropGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    floatPivot.add(shellPair.group);
    coreTeardropGeo.dispose();

    // 7. Rising Sculpted Ember Sparks (emberCount = 4, 6, or 8)
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * L.R, 0)));
    for (let e = 0; e < emberCount; e++) {
        const ea = (e / emberCount) * Math.PI * 2 + 0.25;
        const frac = (e + 0.5) / emberCount;
        const er = (0.20 + (e % 3) * 0.11) * L.R;
        const ey = (0.35 + frac * 0.78) * L.flameH;
        const ember = makeMesh(`vfx_rising_ember_${e + 1}`, emberGeo, matEmberSolid, false);
        ember.position.set(Math.cos(ea) * er, ey, Math.sin(ea) * er);
        ember.rotation.set(0.45, ea, 0.35);
        ember.scale.set(0.85, 1.35, 0.85);
        ember.userData.allowFloat = true;
        ringOuterPivot.add(ember);
    }
    emberGeo.dispose();

    // 8. Optional Rising Smoke/Heat Plume Wisp (hasSmokeWisp toggle)
    if (hasSmokeWisp) {
        const smokeGeo = makeErodedVortexGeo(0.14 * L.R, 0.34 * L.R, L.smokeH, {
            radialSeg: 14, heightSeg: 6, twistTurns: 0.85, waistPinch: 0.10
        });
        const smokeMesh = markNamedPart(makeMesh('vfx_smoke_plume', smokeGeo, matSmokeMask, false));
        smokeMesh.position.set(0.03 * L.R, L.smokeBaseY, -0.02 * L.R);
        smokeMesh.userData.allowFloat = true;
        ringInnerPivot.add(smokeMesh);
        smokeGeo.dispose();

        const ashMoteGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * L.R, 0));
        for (let m = 0; m < 2; m++) {
            const ma = m * Math.PI + 0.85;
            const mote = makeMesh(`vfx_smoke_ash_${m + 1}`, ashMoteGeo, matCoal, false);
            mote.position.set(Math.cos(ma) * 0.22 * L.R, L.smokeBaseY + (0.38 + m * 0.32) * L.smokeH, Math.sin(ma) * 0.22 * L.R);
            mote.rotation.set(0.3, ma, 0.5);
            mote.userData.allowFloat = true;
            ringInnerPivot.add(mote);
        }
        ashMoteGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_campfire_flame', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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