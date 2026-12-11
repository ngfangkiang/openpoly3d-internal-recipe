// Asset: portal_rift_tear | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Sort-Flicker MASK + Volumetric Hybrid
export const meta = {
    id: 'portal_rift_tear',
    name: 'Portal Rift Tear',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'portal', 'rift', 'tear', 'void', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_amethyst', options: ['void_amethyst', 'astral_cyan', 'abyssal_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        riftWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasLightningArcs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Void Amethyst Rift', values: { colorway: 'void_amethyst', accentColor: '', scale: 1.0, riftWidth: 1.0, shardCount: 6, hasLightningArcs: true, nightMode: false } },
        compact_min: { label: 'Compact Astral Tear', values: { colorway: 'astral_cyan', accentColor: '', scale: 0.75, riftWidth: 0.8, shardCount: 4, hasLightningArcs: false, nightMode: false } },
        grand_max: { label: 'Grand Abyssal Breach', values: { colorway: 'abyssal_crimson', accentColor: '', scale: 1.35, riftWidth: 1.3, shardCount: 8, hasLightningArcs: true, nightMode: false } },
        night_or_state: { label: 'Night Rift Surge', values: { colorway: 'void_amethyst', accentColor: '#C44DFF', scale: 1.05, riftWidth: 1.05, shardCount: 6, hasLightningArcs: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Astral Gate', values: { colorway: 'astral_cyan', accentColor: '#00E5FF', scale: 1.15, riftWidth: 1.2, shardCount: 8, hasLightningArcs: false, nightMode: false } }
    },
    relatedAssets: ['arcane_mana_crystal_cluster', 'void_lightning_strike_pillar', 'dimensional_anchor_obelisk', 'runic_teleport_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_amethyst', 'astral_cyan', 'abyssal_crimson'], 'void_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scale = clamp(options.scale, 0.75, 1.35, 1.0);
    const riftWidth = clamp(options.riftWidth, 0.8, 1.3, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasLightningArcs = options.hasLightningArcs !== undefined ? Boolean(options.hasLightningArcs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale, riftWidth, shardCount, hasLightningArcs, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        void_amethyst: {
            ramp: ['#FFFFFF', '#E6B3FF', '#8A2BE2', '#1B0633'],
            glow: '#B84DFF',
            stone: '#302C3D',
            obsidian: '#1F1C2A',
            trim: '#C99E52'
        },
        astral_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#121040'],
            glow: '#00E5FF',
            stone: '#2E3A4A',
            obsidian: '#18212E',
            trim: '#B8C4D0'
        },
        abyssal_crimson: {
            ramp: ['#FFF0E6', '#FF7A59', '#C81D32', '#26060C'],
            glow: '#FF3B6B',
            stone: '#3B282E',
            obsidian: '#241418',
            trim: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_amethyst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: scale,
        riftH: 2.08 * scale,
        riftW: 0.74 * scale * riftWidth,
        riftD: 0.22 * scale,
        coreY: 1.18 * scale,
        rBase: 0.90 * scale,
        rInnerRing: 0.54 * scale * riftWidth,
        rOuterRing: 0.86 * scale,
        rOrbit: 0.78 * scale * riftWidth,
        rCore: 0.24 * scale,
        shardCount,
        hasLightningArcs
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlame = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_rift_backing', 'stone_mineral', {
        color: '#14161F', roughness: 0.90, metalness: 0.05, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_rift_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.08, microTexture: true, microKind: 'stone'
    });
    const matObsidianFrame = makeMat('mat_rift_obsidian', 'metal_hardware', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
    });
    const matBrassTrim = makeMat('mat_rift_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_rift_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_rift_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matVortexMask = makeMat('mat_rift_vortex_mask', 'emissive_core', {
        color: '#FFFFFF', map: texFlame, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_rift_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_rift_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_rift_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPulse = roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.5;
    const fxFps = roleProfile.materialEffects ? roleProfile.materialEffects.flipbookFps : 18;
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: fxPulse, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVortexMask, { scrollUV: [0, -1.35], pulseHz: fxPulse * 1.15, pulseAmpRange: [0.72, 1.35] });
    registerMaterialEffect(matSwirlMask, { flipbookGrid: [4, 4], flipbookFps: fxFps, pulseHz: fxPulse, pulseAmpRange: [0.80, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_amethyst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rift_stone) matByName.mat_rift_stone.color.set(p.stone);
        if (matByName.mat_rift_obsidian) matByName.mat_rift_obsidian.color.set(p.obsidian);
        if (matByName.mat_rift_trim) matByName.mat_rift_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_rift_rune_mask', 0.80, 1.55],
            ['mat_rift_glyph_mask', 0.78, 1.50],
            ['mat_rift_vortex_mask', 0.72, 1.45],
            ['mat_rift_swirl_mask', 0.88, 1.65],
            ['mat_rift_core_solid', 0.98, 1.85],
            ['mat_rift_halo_blend', 0.65, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-readable dark fractured plinth & 4 anchored obsidian claws
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.05, 0],
        [L.rBase * 1.02, 0.024 * L.S],
        [L.rBase * 0.88, 0.032 * L.S],
        [L.rBase * 0.42, 0.020 * L.S],
        [0, 0.016 * L.S]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('rift_daylight_plinth', plinthGeo, matBacking));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const clawPts = [
        [-0.08 * L.S, 0],
        [0.08 * L.S, 0],
        [0.055 * L.S, 0.14 * L.S],
        [0.015 * L.S, 0.28 * L.S],
        [-0.03 * L.S, 0.24 * L.S],
        [-0.06 * L.S, 0.11 * L.S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.075 * L.S, 0.012 * L.S, { axis: 'z', bevelSegments: 2 }));
    const clawCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * L.S, 0)));
    const clawTipAnchors = [];
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rClaw = L.rBase * 0.82;
        const cx = Math.cos(ang) * rClaw;
        const cz = Math.sin(ang) * rClaw;
        const claw = makeMesh(`rift_anchor_claw_${c + 1}`, clawGeo, matObsidianFrame);
        claw.position.set(cx, 0.014 * L.S, cz);
        claw.rotation.set(0, -ang + Math.PI * 0.5, 0.22);
        animGroup.add(claw);

        const cap = makeMesh(`rift_anchor_trim_${c + 1}`, clawCapGeo, matBrassTrim);
        cap.position.set(cx * 0.96, 0.12 * L.S, cz * 0.96);
        cap.rotation.set(0.15, ang, 0.1);
        animGroup.add(cap);
        clawTipAnchors.push([cx * 0.88, 0.26 * L.S, cz * 0.88]);
    }
    clawGeo.dispose();
    clawCapGeo.dispose();

    // 2. Ground rotating rune ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.036 * L.S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rOuterRing * 0.48, L.rOuterRing * 0.96, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('rift_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    // 3. Vertical floating rift tear assembly (prismatic bob + core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.85 }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Jagged almond obsidian bezel frame with central aperture (readable front & back)
    const outerTearPts = [];
    const innerTearHole = [];
    const tearSegs = 16;
    for (let i = 0; i < tearSegs; i++) {
        const a = (i / tearSegs) * Math.PI * 2;
        const jag = 1.0 + (i % 2 === 0 ? 0.09 : -0.05);
        const taper = Math.pow(Math.abs(Math.sin(a)), 0.72);
        const ox = Math.cos(a) * L.riftW * 0.56 * jag * (0.45 + 0.55 * taper);
        const oy = Math.sin(a) * L.riftH * 0.48 * jag;
        outerTearPts.push([ox, oy]);
        const ix = Math.cos(a) * L.riftW * 0.36 * (0.42 + 0.58 * taper);
        const iy = Math.sin(a) * L.riftH * 0.34;
        innerTearHole.push([ix, iy]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerTearPts, 0.075 * L.S, 0.016 * L.S, {
        axis: 'z', bevelSegments: 2, holes: [innerTearHole]
    }));
    const bezelMesh = markNamedPart(makeMesh('rift_obsidian_bezel', bezelGeo, matObsidianFrame));
    bezelMesh.userData.allowFloat = true;
    floatPivot.add(bezelMesh);
    bezelGeo.dispose();

    // Volumetric dual-shell spatial core (only 1 BLEND halo in entire asset -> zero sort pop)
    const rawCoreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    rawCoreGeo.scale(L.riftW / (L.rCore * 2.55), L.riftH / (L.rCore * 2.65), L.riftD / (L.rCore * 2.1));
    const shellPair = makeVolumetricShellPair('rift_spatial_core', rawCoreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    rawCoreGeo.dispose();

    // Front & back MASK flipbook event-horizon swirls (opaque cutout, zero sort pop)
    const swirlGeo = new THREE.CircleGeometry(1.0, 20);
    swirlGeo.scale(L.riftW * 0.44, L.riftH * 0.40, 1);
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const sw = makeMesh(`rift_event_swirl_${tag}`, swirlGeo, matSwirlMask, false);
        sw.position.set(0, 0, zSign * 0.055 * L.S);
        if (zSign < 0) sw.rotation.y = Math.PI;
        sw.userData.allowFloat = true;
        corePivot.add(sw);
    }
    swirlGeo.dispose();

    // Dual outward eroded vortex sleeves along +Z and -Z (MASK cutout)
    const vortexGeo = makeErodedVortexGeo(L.riftW * 0.24, L.riftW * 0.62, 0.42 * L.S, { radialSeg: 18, heightSeg: 6, twistTurns: 1.15 });
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const vMesh = markNamedPart(makeMesh(`rift_vortex_sleeve_${tag}`, vortexGeo, matVortexMask, false));
        vMesh.rotation.x = zSign * Math.PI * 0.5;
        vMesh.position.set(0, 0, zSign * 0.04 * L.S);
        vMesh.userData.allowFloat = true;
        floatPivot.add(vMesh);
    }
    vortexGeo.dispose();

    // 4. Vertical counter-rotating glyph arcs around the rift aperture
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerRing * 0.88, L.rInnerRing * 1.18, 0.10 * L.S, {
            arcDeg: 105, startDeg: a * 120, waveCount: 3
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcM = makeMesh(`rift_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    // 5. Orbiting fractured reality shards & energy motes
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.7 }
    }));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.105 * L.S, 0)));
    shardGeo.scale(0.68, 1.55, 0.62);
    const shardInlayGeo = makeFaceted(new THREE.OctahedronGeometry(0.045 * L.S, 0));
    const shardAnchors = [];
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.25;
        const rOrb = L.rOrbit * (0.90 + (i % 2) * 0.16);
        const sy = ((i % 3) - 1) * 0.34 * L.S;
        const sx = Math.cos(ang) * rOrb;
        const sz = Math.sin(ang) * rOrb;
        const sh = makeMesh(`rift_reality_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(sx, sy, sz);
        sh.rotation.set((rand() - 0.5) * 0.35, ang, (rand() - 0.5) * 0.42);
        sh.userData.allowFloat = true;
        rotorPivot.add(sh);

        const inlay = makeMesh(`rift_shard_inlay_${i + 1}`, shardInlayGeo, matBrassTrim);
        inlay.position.set(sx * 0.94, sy, sz * 0.94);
        inlay.rotation.set(0.2, ang, 0.2);
        inlay.userData.allowFloat = true;
        rotorPivot.add(inlay);
        shardAnchors.push([sx, L.coreY + sy, sz]);
    }
    shardGeo.dispose();
    shardInlayGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.S, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.45;
        const mote = makeMesh(`rift_energy_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.riftW * 0.68, (m % 2 === 0 ? 0.36 : -0.36) * L.S, Math.sin(ma) * 0.28 * L.S);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Optional branched 3D dimensional lightning arcs crackling into the rift bezel
    if (L.hasLightningArcs) {
        const bezelTargets = [
            [L.riftW * 0.42, L.coreY - L.riftH * 0.24, 0.04 * L.S],
            [-L.riftW * 0.42, L.coreY - L.riftH * 0.20, -0.04 * L.S],
            [L.riftW * 0.36, L.coreY + L.riftH * 0.26, -0.04 * L.S],
            [-L.riftW * 0.36, L.coreY + L.riftH * 0.22, 0.04 * L.S]
        ];
        for (let b = 0; b < 4; b++) {
            const pA = b < 2 ? clawTipAnchors[b * 2] : shardAnchors[b % shardAnchors.length];
            const pB = bezelTargets[b];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 7, jaggedness: 0.075 * L.S, radius: 0.015 * L.S, branches: 2, seed: 211 + b * 37
            });
            const boltMesh = makeMesh(`rift_lightning_arc_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            animGroup.add(boltMesh);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(plinthMesh, { name: 'col_rift_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([bezelMesh, shellPair.coreMesh], { name: 'col_rift_portal', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}