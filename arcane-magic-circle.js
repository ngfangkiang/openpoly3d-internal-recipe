// Asset: arcane_magic_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground-anchored counter-rotating arcane summoning circle with daylight dark-backing plinth,
// 512px procedural rune seal decal, MASK glyph tiers, floating carved obelisks, and volumetric crystal core.

export const meta = {
    id: 'arcane_magic_circle',
    name: 'Arcane Magic Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'summoning_seal', 'night_beacon'],
    sceneTags: ['vfx', 'magic', 'circle', 'rune', 'arcane', 'summoning', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'solar_gold', 'violet_astral', 'crimson_ritual'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.1, min: 0.8, max: 1.4, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasSummonCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Summoning Circle', values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.1, ringTiers: 3, shardCount: 6, hasSummonCore: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Seal', values: { colorway: 'solar_gold', accentColor: '', radius: 0.8, ringTiers: 2, shardCount: 4, hasSummonCore: false, nightMode: false } },
        grand_max: { label: 'Grand Crimson Ritual', values: { colorway: 'crimson_ritual', accentColor: '', radius: 1.4, ringTiers: 4, shardCount: 8, hasSummonCore: true, nightMode: false } },
        night_or_state: { label: 'Astral Night Surge', values: { colorway: 'violet_astral', accentColor: '#C46BFF', radius: 1.15, ringTiers: 3, shardCount: 6, hasSummonCore: true, nightMode: true } },
        alt_silhouette: { label: 'Gilded Halo Ring', values: { colorway: 'solar_gold', accentColor: '#FF9E2C', radius: 1.25, ringTiers: 4, shardCount: 8, hasSummonCore: false, nightMode: false } }
    },
    relatedAssets: ['arcane_mana_crystal', 'wizard_spellbook_pedestal', 'floating_rune_lantern', 'ethereal_portal_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_gold', 'violet_astral', 'crimson_ritual'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.4, 1.1);
    const ringTiers = clampInt(options.ringTiers, 2, 4, 3);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasSummonCore = options.hasSummonCore !== undefined ? Boolean(options.hasSummonCore) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, ringTiers, shardCount, hasSummonCore, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: { ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'], glow: '#00E5FF', seal: '#5CEEFF', stone: '#363E4D', metal: '#C89B4B' },
        solar_gold: { ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'], glow: '#FF9E2C', seal: '#FFD56B', stone: '#4A4338', metal: '#D4A24C' },
        violet_astral: { ramp: ['#FFFFFF', '#E5B8FF', '#8A2BE2', '#1F0A3D'], glow: '#C46BFF', seal: '#DDA6FF', stone: '#383247', metal: '#B8C4D0' },
        crimson_ritual: { ramp: ['#FFF0E6', '#FF6B4A', '#B81D24', '#2B080D'], glow: '#FF3B6B', seal: '#FF708D', stone: '#3A2B32', metal: '#9E7852' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rBacking: radius * 1.02,
        rOuter: radius * 0.96,
        rMid: radius * 0.68,
        rInner: radius * 0.44,
        rShardRing: radius * 0.88,
        backingH: 0.016,
        vortexH: radius * 1.12,
        coreY: radius * 0.68,
        ringTiers,
        shardCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texSwirl = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', { color: '#161B26', roughness: 0.90, metalness: 0.04 });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', { color: pal.stone, roughness: 0.85, metalness: 0.06 });
    const matBrass = makeMat('mat_vfx_brass', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });

    const matCircleDecal = makeCanvasDecal('mat_circle_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = w * 0.47;
        ctx.clearRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR);
        grad.addColorStop(0, 'rgba(20, 26, 40, 0.92)');
        grad.addColorStop(0.75, 'rgba(18, 22, 34, 0.86)');
        grad.addColorStop(1, 'rgba(12, 16, 26, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.seal;
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.94, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.006;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        for (let t = 0; t < 24; t++) {
            const a = (t / 24) * Math.PI * 2;
            const r0 = maxR * (t % 2 === 0 ? 0.80 : 0.83);
            const r1 = maxR * 0.92;
            ctx.lineWidth = w * (t % 3 === 0 ? 0.009 : 0.005);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.lineWidth = w * 0.008;
        for (let s = 0; s < 2; s++) {
            const rot = (s * Math.PI) / 3;
            ctx.beginPath();
            for (let k = 0; k <= 3; k++) {
                const a = rot + (k * Math.PI * 2) / 3;
                const px = cx + Math.cos(a) * maxR * 0.76;
                const py = cy + Math.sin(a) * maxR * 0.76;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        for (let n = 0; n < 6; n++) {
            const a = (n / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * maxR * 0.76, cy + Math.sin(a) * maxR * 0.76, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.007;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.18, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.35,
        metalness: 0.15,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSwirlMask = makeMat('mat_vfx_swirl_mask', 'emissive_core', {
        color: '#FFFFFF', map: texSwirl, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.38, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matSwirlMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        scrollUV: [0, -0.9],
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_brass) matByName.mat_vfx_brass.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_circle_decal', 0.45, 1.15],
            ['mat_vfx_rune_mask', 0.85, 1.60],
            ['mat_vfx_glyph_mask', 0.78, 1.50],
            ['mat_vfx_swirl_mask', 0.72, 1.45],
            ['mat_vfx_core_solid', 0.95, 1.75],
            ['mat_vfx_halo_blend', 0.65, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking * 1.02, 0],
        [L.rBacking * 1.02, L.backingH * 0.55],
        [L.rBacking * 0.98, L.backingH],
        [0, L.backingH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rBacking * 0.985, 0.004],
        [L.rBacking * 1.055, 0.004],
        [L.rBacking * 1.055, 0.022],
        [L.rBacking * 1.025, 0.028],
        [L.rBacking * 0.985, 0.024],
        [L.rBacking * 0.985, 0.004]
    ], 32);
    const bezel = markNamedPart(makeMesh('vfx_outer_bezel', bezelGeo, matBrass));
    animGroup.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal('vfx_circle_decal', backing, matCircleDecal, [L.rBacking * 1.76, L.rBacking * 1.76], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    const pylonGeo = makeRoundedBox(0.11 * L.rBase, 0.048 * L.rBase, 0.14 * L.rBase, 0.014 * L.rBase, { segments: 2, smoothness: 2.3 });
    for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2;
        const pylon = makeMesh(`vfx_anchor_pylon_${c + 1}`, pylonGeo, matBrass);
        pylon.position.set(Math.cos(ca) * L.rBacking * 1.01, 0.022 * L.rBase, Math.sin(ca) * L.rBacking * 1.01);
        pylon.rotation.y = -ca + Math.PI * 0.5;
        animGroup.add(pylon);
    }
    pylonGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.030, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.76, L.rOuter, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const obeliskGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * L.rBase],
        [0.052 * L.rBase, -0.05 * L.rBase],
        [0.068 * L.rBase, 0.05 * L.rBase],
        [0.044 * L.rBase, 0.14 * L.rBase],
        [0, 0.19 * L.rBase]
    ], 6)));
    const capGeo = makeLatheProfile([
        [0, -0.025 * L.rBase],
        [0.078 * L.rBase, -0.025 * L.rBase],
        [0.078 * L.rBase, 0.025 * L.rBase],
        [0, 0.025 * L.rBase]
    ], 6);

    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2;
        const shardY = (0.24 + (i % 2) * 0.16) * L.rBase;
        const sx = Math.cos(ang) * L.rShardRing;
        const sz = Math.sin(ang) * L.rShardRing;
        const tiltX = (rand() - 0.5) * 0.14;
        const tiltZ = (rand() - 0.5) * 0.14;

        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, obeliskGeo, matStone);
        sh.position.set(sx, shardY, sz);
        sh.rotation.set(tiltX, -ang, tiltZ);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);

        const cap = makeMesh(`vfx_shard_cap_${i + 1}`, capGeo, matBrass);
        cap.position.set(sx, shardY + 0.04 * L.rBase, sz);
        cap.rotation.set(tiltX, -ang, tiltZ);
        cap.userData.allowFloat = true;
        ringOuterPivot.add(cap);
    }
    obeliskGeo.dispose();
    capGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14 * L.rBase, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
    }));

    for (let tier = 0; tier < L.ringTiers; tier++) {
        const tFrac = tier / Math.max(1, L.ringTiers - 1);
        const rIn = L.rInner * (0.86 + tFrac * 0.42);
        const rOut = rIn + 0.14 * L.rBase;
        const tierY = tier * 0.15 * L.rBase;
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(rIn, rOut, 0.095 * L.rBase, {
                radialSeg: 18,
                ringSeg: 4,
                waveCount: 3,
                waveAmp: 0.016 * L.rBase,
                arcDeg: 105,
                startDeg: a * 120 + tier * 35
            });
            const arcM = makeMesh(`vfx_glyph_arc_${tier + 1}_${a + 1}`, arcGeo, matGlyphMask, false);
            arcM.position.set(0, tierY, 0);
            arcM.userData.allowFloat = true;
            ringInnerPivot.add(arcM);
            arcGeo.dispose();
        }
    }

    if (hasSummonCore) {
        const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
        }));

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.22 * L.rBase],
            [0.14 * L.rBase, -0.02 * L.rBase],
            [0.12 * L.rBase, 0.06 * L.rBase],
            [0, 0.24 * L.rBase]
        ], 6)));
        const shellPair = makeVolumetricShellPair('vfx_summon_core', crystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
        shellPair.coreMesh.userData.allowFloat = true;
        shellPair.haloMesh.userData.allowFloat = true;
        floatPivot.add(shellPair.group);
        crystalGeo.dispose();

        const gimbalGeo = new THREE.TorusGeometry(0.24 * L.rBase, 0.018 * L.rBase, 8, 24);
        const gimbalMesh = markNamedPart(makeMesh('vfx_core_gimbal', gimbalGeo, matBrass));
        gimbalMesh.rotation.set(Math.PI * 0.28, 0, Math.PI * 0.15);
        gimbalMesh.userData.allowFloat = true;
        floatPivot.add(gimbalMesh);
        gimbalGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rBase, 0));
        for (let m = 0; m < 4; m++) {
            const ma = (m / 4) * Math.PI * 2 + 0.4;
            const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
            mote.position.set(Math.cos(ma) * 0.34 * L.rBase, (m % 2 === 0 ? 0.14 : -0.14) * L.rBase, Math.sin(ma) * 0.34 * L.rBase);
            mote.userData.allowFloat = true;
            floatPivot.add(mote);
        }
        moteGeo.dispose();

        const vortexGeo = makeErodedVortexGeo(0.22 * L.rBase, 0.56 * L.rBase, L.vortexH, {
            radialSeg: 20,
            heightSeg: 8,
            twistTurns: 1.35
        });
        const vortexMesh = markNamedPart(makeMesh('vfx_summon_vortex', vortexGeo, matSwirlMask, false));
        vortexMesh.position.set(0, 0.02, 0);
        vortexMesh.userData.allowFloat = true;
        ringInnerPivot.add(vortexMesh);
        vortexGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.25;
            const boltGeo = makeLightningBoltGeo(
                [Math.cos(ba) * L.rInner * 0.92, 0.05, Math.sin(ba) * L.rInner * 0.92],
                [Math.cos(ba + 0.35) * 0.15 * L.rBase, L.coreY - 0.12 * L.rBase, Math.sin(ba + 0.35) * 0.15 * L.rBase],
                { segments: 7, jaggedness: 0.045 * L.rBase, radius: 0.013 * L.rBase, branches: 1, seed: 101 + b * 19 }
            );
            const boltM = makeMesh(`vfx_arcane_bolt_${b + 1}`, boltGeo, matGlyphMask, false);
            boltM.userData.allowFloat = true;
            ringInnerPivot.add(boltM);
            boltGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_magic_circle', type: 'box', parentNode: animGroup, layer: 'prop' });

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