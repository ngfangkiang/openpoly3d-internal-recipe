// Asset: time_dilation_bubble | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Chrono-arcane time dilation field with single-shell glTF-safe volumetric bubble, MASK astrolabe rings & flipbook pulses.

export const meta = {
    id: 'time_dilation_bubble',
    name: 'Time Dilation Bubble',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'night_beacon', 'temporal_field'],
    sceneTags: ['vfx', 'time', 'chrono', 'bubble', 'shield', 'magic', 'scifi', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chrono_cyan', options: ['chrono_cyan', 'aether_gold', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasFluxVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Chrono Cyan Field',
            values: { colorway: 'chrono_cyan', accentColor: '', radius: 1.05, ringTiers: 3, shardCount: 6, hasFluxVortex: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Pocket Stasis',
            values: { colorway: 'aether_gold', accentColor: '', radius: 0.80, ringTiers: 1, shardCount: 4, hasFluxVortex: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Void Singularity',
            values: { colorway: 'void_violet', accentColor: '', radius: 1.35, ringTiers: 3, shardCount: 8, hasFluxVortex: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Chrono Surge',
            values: { colorway: 'chrono_cyan', accentColor: '#00E5FF', radius: 1.10, ringTiers: 2, shardCount: 6, hasFluxVortex: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Aether Astrolabe Dome',
            values: { colorway: 'aether_gold', accentColor: '#FFB347', radius: 1.20, ringTiers: 2, shardCount: 8, hasFluxVortex: false, nightMode: false }
        }
    },
    relatedAssets: ['chrono_hourglass_staff', 'temporal_rift_portal', 'stasis_anchor_pylon', 'arcane_spell_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrono_cyan', 'aether_gold', 'void_violet'], 'chrono_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.35, 1.05);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 3);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasFluxVortex = options.hasFluxVortex !== undefined ? Boolean(options.hasFluxVortex) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasFluxVortex, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        chrono_cyan: {
            ramp: ['#FFFFFF', '#A8F9FF', '#0095FF', '#121A4A'],
            glow: '#00E5FF',
            stone: '#333C4D',
            metal: '#445063',
            brass: '#D4A24C'
        },
        aether_gold: {
            ramp: ['#FFFFFF', '#FFF1A8', '#F2A93B', '#5A3408'],
            glow: '#FFB347',
            stone: '#474036',
            metal: '#53493E',
            brass: '#E0B25A'
        },
        void_violet: {
            ramp: ['#FFF2FF', '#E09EFF', '#8A3FFC', '#220940'],
            glow: '#C77DFF',
            stone: '#352B44',
            metal: '#433856',
            brass: '#C99B63'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chrono_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBubble: radius * 0.92,
        rBaseOuter: radius * 1.04,
        rBaseInner: radius * 0.76,
        rInnerRing: radius * 0.62,
        rMidRing: radius * 0.79,
        rOuterRing: radius * 0.98,
        rPylon: radius * 0.98,
        baseH: 0.042,
        bubbleCenterY: radius * 0.96,
        vortexH: radius * 1.56,
        ringTiers,
        shardCount,
        hasFluxVortex
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 256, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVortex = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlipbook = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_chrono_backing', 'stone_mineral', { color: '#151A24', roughness: 0.90, metalness: 0.04 });
    const matStone = makeMat('mat_chrono_stone', 'stone_mineral', { color: pal.stone, roughness: 0.82, metalness: 0.08 });
    const matMetal = makeMat('mat_chrono_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_chrono_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRuneMask = makeMat('mat_chrono_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_chrono_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_chrono_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVortex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlipbookMask = makeMat('mat_chrono_flipbook_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlipbook, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_chrono_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matBubbleHalo = makeMat('mat_chrono_bubble_halo', 'glass_clear', {
        color: glowHex, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_chrono_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(18, 24, 36, 0.88)';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const isMajor = i % 2 === 0;
            const r0 = r * (isMajor ? 0.74 : 0.82);
            const r1 = r * 0.91;
            ctx.strokeStyle = isMajor ? glowHex : pal.brass;
            ctx.lineWidth = isMajor ? 5 : 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        const numerals = ['XII', 'III', 'VI', 'IX'];
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let k = 0; k < 4; k++) {
            const a = -Math.PI * 0.5 + k * Math.PI * 0.5;
            ctx.fillText(numerals[k], cx + Math.cos(a) * r * 0.54, cy + Math.sin(a) * r * 0.54, 72);
        }
    }, {
        size: 512, clipCircle: true, transparent: true, alphaTest: 0.35, roughness: 0.42, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.28, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matVortexMask, {
        scrollUV: [0, -0.85],
        pulseHz: 1.5,
        pulseAmpRange: [0.72, 1.32]
    });
    registerMaterialEffect(matFlipbookMask, {
        flipbookGrid: [4, 4],
        flipbookFps: 14,
        pulseHz: 1.1,
        pulseAmpRange: [0.80, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrono_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chrono_stone) matByName.mat_chrono_stone.color.set(p.stone);
        if (matByName.mat_chrono_metal) matByName.mat_chrono_metal.color.set(p.metal);
        if (matByName.mat_chrono_brass) matByName.mat_chrono_brass.color.set(p.brass);
        if (matByName.mat_chrono_bubble_halo) matByName.mat_chrono_bubble_halo.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_chrono_rune_mask', 0.80, 1.55],
            ['mat_chrono_glyph_mask', 0.75, 1.50],
            ['mat_chrono_vortex_mask', 0.70, 1.45],
            ['mat_chrono_flipbook_mask', 0.85, 1.65],
            ['mat_chrono_core_solid', 0.95, 1.80],
            ['mat_chrono_bubble_halo', 0.45, 0.95],
            ['mat_chrono_dial_decal', 0.32, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Plinth, Emitter Bezel, 4 Containment Pylons & Asymmetric Calibrator
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rBaseOuter, 0], [L.rBaseOuter, L.baseH * 0.62],
        [L.rBaseOuter * 0.95, L.baseH], [0, L.baseH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    mountSurfaceDecal('chrono_clock_dial_decal', backing, matDialDecal, [L.rBaseInner * 1.72, L.rBaseInner * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(L.rBaseOuter * 0.94, 0.036 * radius, 10, 36);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezel = markNamedPart(makeMesh('chrono_emitter_bezel', bezelGeo, matMetal));
    bezel.position.set(0, L.baseH * 0.88, 0);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const pylonGeo = makeRoundedBox(0.14 * radius, 0.16 * radius, 0.20 * radius, 0.028 * radius, { segments: 2, taper: 0.82 });
    const pylonCapGeo = makeRoundedBox(0.11 * radius, 0.045 * radius, 0.15 * radius, 0.014 * radius, { segments: 2 });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * radius, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const px = Math.cos(ang) * L.rPylon;
        const pz = Math.sin(ang) * L.rPylon;
        const pylon = makeMesh(`chrono_pylon_${i + 1}`, pylonGeo, matMetal);
        pylon.position.set(px, L.baseH + 0.065 * radius, pz);
        pylon.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pylon);

        const cap = makeMesh(`chrono_pylon_cap_${i + 1}`, pylonCapGeo, matBrass);
        cap.position.set(px, L.baseH + 0.148 * radius, pz);
        cap.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cap);

        const gem = makeMesh(`chrono_pylon_gem_${i + 1}`, gemGeo, matCoreSolid, false);
        gem.position.set(Math.cos(ang) * (L.rPylon - 0.07 * radius), L.baseH + 0.12 * radius, Math.sin(ang) * (L.rPylon - 0.07 * radius));
        animGroup.add(gem);
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();
    gemGeo.dispose();

    // Hero Asymmetric Chronometer Calibrator Console (front-right perimeter)
    const calAng = Math.PI * 0.16;
    const calX = Math.cos(calAng) * (L.rBaseOuter * 0.99);
    const calZ = Math.sin(calAng) * (L.rBaseOuter * 0.99);
    const calGeo = makeRoundedBox(0.22 * radius, 0.24 * radius, 0.18 * radius, 0.03 * radius, { segments: 2, taper: 0.88 });
    const calibrator = markNamedPart(makeMesh('chrono_calibrator_console', calGeo, matMetal));
    calibrator.position.set(calX, L.baseH + 0.105 * radius, calZ);
    calibrator.rotation.y = -calAng + Math.PI * 0.5;
    animGroup.add(calibrator);
    calGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0], [0.036 * radius, 0], [0.022 * radius, 0.12 * radius], [0.008 * radius, 0.24 * radius], [0, 0.26 * radius]
    ], 12);
    const calSpire = makeMesh('chrono_calibrator_spire', spireGeo, matBrass);
    calSpire.position.set(calX, L.baseH + 0.21 * radius, calZ);
    animGroup.add(calSpire);
    spireGeo.dispose();

    // 2. Outer Counter-Rotating Ground Rune, Sector Ripple Arcs & Suspended Time Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.018, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rBaseInner * 0.82, L.rBaseOuter * 1.02, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_chrono_ground_rune', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const rippleGeo = makeShockwaveRingGeo(L.rBaseInner * 0.92, L.rBaseOuter * 1.05, 0.14 * radius, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3, waveAmp: 0.035
        });
        const ripple = makeMesh(`vfx_time_ripple_arc_${a + 1}`, rippleGeo, matGlyphMask, false);
        ripple.position.y = 0.04 * radius;
        ripple.userData.allowFloat = true;
        ringOuterPivot.add(ripple);
        rippleGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * radius, 0)));
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.22;
        const orbitR = L.rBubble * (i % 2 === 0 ? 1.08 : 0.96);
        const yOff = L.bubbleCenterY * (0.48 + (i % 3) * 0.24);
        const shardMat = i % 3 === 0 ? matBrass : matStone;
        const sh = makeMesh(`chrono_suspended_shard_${i + 1}`, shardGeo, shardMat);
        sh.position.set(Math.cos(ang) * orbitR, yOff, Math.sin(ang) * orbitR);
        sh.rotation.set(0.32 + (i % 3) * 0.22, ang, 0.18 * (i % 2 === 0 ? 1 : -1));
        sh.scale.set(0.85, 1.45, 0.72);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // 3. Inner Counter-Rotating Gyroscopic Astrolabe Rings, Flux Vortex & Flipbook Pulses
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.bubbleCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.65 }
    }));

    const tierSpecs = [
        { r: L.rInnerRing, tube: 0.024 * radius, rot: [0.24, 0, 0.16], mat: matBrass, studs: 4 },
        { r: L.rMidRing, tube: 0.020 * radius, rot: [-0.52, 0.42, 0.34], mat: matMetal, studs: 4 },
        { r: L.rOuterRing, tube: 0.018 * radius, rot: [1.14, -0.35, 0.22], mat: matBrass, studs: 6 }
    ];
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * radius, 0)));
    for (let t = 0; t < L.ringTiers; t++) {
        const spec = tierSpecs[t];
        const tierOffset = makeOffsetGroup(ringInnerPivot, `chrono_ring_tier_${t + 1}_offset`, { rot: spec.rot });
        const ringGeo = new THREE.TorusGeometry(spec.r, spec.tube, 10, 36);
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = markNamedPart(makeMesh(`chrono_astrolabe_ring_${t + 1}`, ringGeo, spec.mat));
        ringMesh.userData.allowFloat = true;
        tierOffset.add(ringMesh);
        ringGeo.dispose();

        for (let s = 0; s < spec.studs; s++) {
            const sa = (s / spec.studs) * Math.PI * 2;
            const stud = makeMesh(`chrono_ring_${t + 1}_stud_${s + 1}`, studGeo, s % 2 === 0 ? matCoreSolid : matBrass, false);
            stud.position.set(Math.cos(sa) * spec.r, 0, Math.sin(sa) * spec.r);
            stud.userData.allowFloat = true;
            tierOffset.add(stud);
        }
    }
    studGeo.dispose();

    if (L.ringTiers >= 2) {
        const glyphBandOffset = makeOffsetGroup(ringInnerPivot, 'chrono_glyph_band_offset', { rot: [-0.22, 0, 0.18] });
        for (let b = 0; b < 2; b++) {
            const gArcGeo = makeShockwaveRingGeo(L.rMidRing * 0.88, L.rMidRing * 1.06, 0.11 * radius, {
                arcDeg: 122, startDeg: b * 180 + 20, waveCount: 2, waveAmp: 0.02
            });
            const gArc = makeMesh(`vfx_chrono_glyph_arc_${b + 1}`, gArcGeo, matGlyphMask, false);
            gArc.userData.allowFloat = true;
            glyphBandOffset.add(gArc);
            gArcGeo.dispose();
        }
    }

    if (L.ringTiers >= 3) {
        const boltPairs = [
            [[L.rOuterRing * 0.85, 0.25 * radius, 0], [0.22 * radius, 0.55 * radius, 0.18 * radius]],
            [[-L.rOuterRing * 0.85, -0.22 * radius, 0], [-0.24 * radius, -0.48 * radius, -0.16 * radius]]
        ];
        for (let k = 0; k < boltPairs.length; k++) {
            const boltGeo = makeLightningBoltGeo(boltPairs[k][0], boltPairs[k][1], {
                segments: 7, jaggedness: 0.12 * radius, radius: 0.015 * radius, branches: 1, seed: 41 + k * 17
            });
            const bolt = makeMesh(`vfx_temporal_arc_${k + 1}`, boltGeo, matCoreSolid, false);
            bolt.userData.allowFloat = true;
            ringInnerPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    if (L.hasFluxVortex) {
        const vortexGeo = makeErodedVortexGeo(0.24 * radius, 0.62 * radius, L.vortexH, {
            radialSeg: 20, heightSeg: 10, twistTurns: 1.35, waistPinch: 0.48
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_temporal_flux_vortex', vortexGeo, matVortexMask, false));
        vortexMesh.position.set(0, -L.vortexH * 0.5, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let p = 0; p < 2; p++) {
            const pulseGeo = makeShockwaveRingGeo(L.rInnerRing * 0.72, L.rInnerRing * 1.12, 0.10 * radius, {
                arcDeg: 132, startDeg: p * 180, waveCount: 2, waveAmp: 0.025
            });
            const pulseMesh = makeMesh(`vfx_flipbook_pulse_${p + 1}`, pulseGeo, matFlipbookMask, false);
            pulseMesh.position.y = (p === 0 ? 0.28 : -0.28) * radius;
            pulseMesh.userData.allowFloat = true;
            ringInnerPivot.add(pulseMesh);
            pulseGeo.dispose();
        }
    }

    // 4. Floating Central Singularity, Hourglass Clock Frame & Single-Shell Volumetric Bubble
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.bubbleCenterY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.07, 0.07] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.6 }
    }));

    const bubbleGeo = new THREE.IcosahedronGeometry(L.rBubble, 3);
    const bubblePair = makeVolumetricShellPair('vfx_dilation_bubble', bubbleGeo, matCoreSolid, matBubbleHalo, { coreScale: 0.22 });
    bubblePair.coreMesh.userData.allowFloat = true;
    bubblePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(bubblePair.group);
    bubbleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const capProfile = [
        [0, 0], [0.06 * radius, 0.02 * radius], [0.16 * radius, 0.12 * radius],
        [0.19 * radius, 0.16 * radius], [0.14 * radius, 0.19 * radius], [0, 0.20 * radius]
    ];
    const hourCapGeo = makeLatheProfile(capProfile, 16);
    const capTop = markNamedPart(makeMesh('chrono_hourglass_cap_top', hourCapGeo, matBrass));
    capTop.position.set(0, 0.18 * radius, 0);
    capTop.userData.allowFloat = true;
    corePivot.add(capTop);

    const capBot = markNamedPart(makeMesh('chrono_hourglass_cap_bot', hourCapGeo, matBrass));
    capBot.position.set(0, -0.18 * radius, 0);
    capBot.rotation.x = Math.PI;
    capBot.userData.allowFloat = true;
    corePivot.add(capBot);
    hourCapGeo.dispose();

    const handHourGeo = makeBeveledExtrude([
        [-0.018 * radius, -0.02 * radius], [0.018 * radius, -0.02 * radius],
        [0.011 * radius, 0.24 * radius], [0, 0.30 * radius], [-0.011 * radius, 0.24 * radius]
    ], 0.016 * radius, 0.004 * radius);
    const handHour = makeMesh('chrono_hand_hour', handHourGeo, matBrass);
    handHour.position.set(0, 0, 0.22 * radius);
    handHour.rotation.z = 0.85;
    handHour.userData.allowFloat = true;
    corePivot.add(handHour);
    handHourGeo.dispose();

    const handMinGeo = makeBeveledExtrude([
        [-0.014 * radius, -0.02 * radius], [0.014 * radius, -0.02 * radius],
        [0.008 * radius, 0.36 * radius], [0, 0.43 * radius], [-0.008 * radius, 0.36 * radius]
    ], 0.014 * radius, 0.004 * radius);
    const handMin = makeMesh('chrono_hand_minute', handMinGeo, matCoreSolid, false);
    handMin.position.set(0, 0, 0.24 * radius);
    handMin.rotation.z = -0.62;
    handMin.userData.allowFloat = true;
    corePivot.add(handMin);
    handMinGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * radius, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`chrono_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.38 * radius, (m % 2 === 0 ? 0.14 : -0.14) * radius, Math.sin(ma) * 0.38 * radius);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.bubbleCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backing, { name: 'col_chrono_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bubblePair.haloMesh, { name: 'col_dilation_sphere', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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