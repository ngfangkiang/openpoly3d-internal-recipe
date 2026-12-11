// Asset: arcane_force_shield | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Halo BLEND

export const meta = {
    id: 'arcane_force_shield',
    name: 'Arcane Force Shield',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'force_barrier', 'night_beacon'],
    sceneTags: ['vfx', 'arcane', 'shield', 'barrier', 'magic', 'rune', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cyan', options: ['arcane_cyan', 'solar_aegis', 'amethyst_ward'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasCrownHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Cyan Aegis', values: { colorway: 'arcane_cyan', accentColor: '', radius: 1.15, shardCount: 6, hasCrownHalo: true, nightMode: false } },
        compact_min: { label: 'Compact Solar Ward', values: { colorway: 'solar_aegis', accentColor: '', radius: 0.85, shardCount: 4, hasCrownHalo: false, nightMode: false } },
        grand_max: { label: 'Grand Amethyst Bastion', values: { colorway: 'amethyst_ward', accentColor: '', radius: 1.45, shardCount: 8, hasCrownHalo: true, nightMode: false } },
        night_or_state: { label: 'Night Arcane Overcharge', values: { colorway: 'arcane_cyan', accentColor: '#00E5FF', radius: 1.30, shardCount: 6, hasCrownHalo: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Dome Ring', values: { colorway: 'solar_aegis', accentColor: '#FF9E2C', radius: 1.15, shardCount: 8, hasCrownHalo: false, nightMode: false } }
    },
    relatedAssets: ['arcane_teleport_circle', 'crystal_mana_pylon', 'runic_ward_obelisk', 'arcane_spell_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeLightningBoltGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cyan', 'solar_aegis', 'amethyst_ward'], 'arcane_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.85, 1.45, 1.15);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasCrownHalo = options.hasCrownHalo !== undefined ? Boolean(options.hasCrownHalo) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasCrownHalo, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcane_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E'],
            glow: '#00E5FF',
            stone: '#343D4D',
            iron: '#2A3240',
            brass: '#D4A24C'
        },
        solar_aegis: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C',
            stone: '#4A4338',
            iron: '#3B342C',
            brass: '#E0B253'
        },
        amethyst_ward: {
            ramp: ['#FFF0FF', '#E29BFF', '#8C2BFF', '#24084A'],
            glow: '#C84BFF',
            stone: '#3B324A',
            iron: '#2C2638',
            brass: '#CFA45A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rOuter: radius * 1.02,
        rInner: radius * 0.62,
        rDome: radius * 0.90,
        rCrown: radius * 0.28,
        rCore: radius * 0.20,
        domeH: radius * 1.18,
        midY: radius * 0.56,
        coreY: radius * 0.58,
        pylonH: radius * 0.24,
        backingH: 0.022
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBarrierFlip = makeVfxFlipbookTexture('magic_swirl', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_shield_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.90, metalness: 0.04, microKind: 'stone'
    });
    const matStone = makeMat('mat_shield_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microKind: 'stone'
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_shield_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_shield_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matBarrierMask = makeMat('mat_shield_barrier_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBarrierFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_shield_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_shield_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matCenterSeal = makeCanvasDecal('mat_shield_center_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#18202E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.54, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 4;
        for (let k = 0; k < 6; k++) {
            const a1 = (k / 6) * Math.PI * 2;
            const a2 = ((k + 2) / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a1) * r * 0.82, cy + Math.sin(a1) * r * 0.82);
            ctx.lineTo(cx + Math.cos(a2) * r * 0.82, cy + Math.sin(a2) * r * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const fxSpec = roleProfile.materialEffects || { scrollUV: [0.35, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.30], flipbookFps: 16 };
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.38, 0], pulseHz: fxSpec.pulseHz || 1.4, pulseAmpRange: [0.78, 1.28] });
    registerMaterialEffect(matBarrierMask, { flipbookGrid: [4, 4], flipbookFps: fxSpec.flipbookFps || 16, pulseHz: 1.3, pulseAmpRange: [0.80, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_stone) matByName.mat_shield_stone.color.set(p.stone);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_shield_rune_mask', 0.80, 1.55],
            ['mat_shield_glyph_mask', 0.78, 1.50],
            ['mat_shield_barrier_mask', 0.72, 1.45],
            ['mat_shield_core_solid', 0.92, 1.75],
            ['mat_shield_halo_blend', 0.62, 1.30],
            ['mat_shield_center_seal', 0.45, 1.15]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight Dark-Backing Plinth & Emitter Bezel
    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter * 1.04, 0], [L.rOuter * 1.02, L.backingH],
        [L.rInner * 0.72, L.backingH], [0, L.backingH]
    ], 28);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    mountSurfaceDecal('vfx_center_seal_decal', backing, matCenterSeal, [L.rInner * 1.15, L.rInner * 1.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const bezelGeo = makeLatheProfile([
        [L.rDome * 0.93, 0.008], [L.rDome * 1.06, 0.008],
        [L.rDome * 1.04, 0.068], [L.rDome * 0.95, 0.068], [L.rDome * 0.93, 0.008]
    ], 28);
    const bezel = markNamedPart(makeMesh('vfx_emitter_bezel', bezelGeo, matIron));
    animGroup.add(bezel);
    bezelGeo.dispose();

    // Grounded Anchor Pylons & Structural Meridian Shield Ribs
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.rBase, L.pylonH, 0.13 * L.rBase, 0.02 * L.rBase, 2, 2.3, 0.72));
    const pylonCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * L.rBase, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const px = Math.cos(ang) * L.rDome * 0.99;
        const pz = Math.sin(ang) * L.rDome * 0.99;

        const pylon = makeMesh(`vfx_anchor_pylon_${i + 1}`, pylonBodyGeo, matStone);
        pylon.position.set(px, L.pylonH * 0.45, pz);
        pylon.rotation.set(0, -ang + Math.PI * 0.5, 0);
        animGroup.add(pylon);

        const cap = makeMesh(`vfx_pylon_cap_${i + 1}`, pylonCapGeo, matBrass);
        cap.position.set(px * 0.98, L.pylonH * 0.94, pz * 0.98);
        cap.rotation.set(0, -ang, 0);
        animGroup.add(cap);

        const ribPts = [];
        for (let s = 0; s <= 7; s++) {
            const t = s / 7;
            const phi = t * Math.PI * 0.44;
            const rr = L.rCrown + (L.rDome - L.rCrown) * Math.cos(phi);
            const ry = 0.04 + (L.domeH - 0.04) * Math.sin(phi);
            ribPts.push([Math.cos(ang) * rr, ry, Math.sin(ang) * rr]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.028 * L.rBase, 0.022 * L.rBase, 0.018 * L.rBase], 14, 6, {
            profile: 'd_trim', capEnds: true
        });
        const rib = makeMesh(`vfx_shield_rib_${i + 1}`, ribGeo, matBrass);
        animGroup.add(rib);
        ribGeo.dispose();
    }
    pylonBodyGeo.dispose();
    pylonCapGeo.dispose();

    const crownRingGeo = makeLatheProfile([
        [L.rCrown * 0.80, L.domeH - 0.035], [L.rCrown * 1.14, L.domeH - 0.035],
        [L.rCrown * 1.10, L.domeH + 0.025], [L.rCrown * 0.84, L.domeH + 0.025],
        [L.rCrown * 0.80, L.domeH - 0.035]
    ], 24);
    const crownRing = markNamedPart(makeMesh('vfx_crown_ring', crownRingGeo, matIron));
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    // 2. Outer Counter-Rotating Ground Rune Ring & Floating Ward Tablets
    const baseRpm = (roleProfile.idleMotion && roleProfile.idleMotion.spinRpm) ? roleProfile.idleMotion.spinRpm : 14;
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.008, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: baseRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rInner * 0.86, L.rOuter * 0.98, 32);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const wardProfile = [
        [0, 0.14 * L.rBase],
        [0.085 * L.rBase, 0.07 * L.rBase],
        [0.068 * L.rBase, -0.09 * L.rBase],
        [0, -0.15 * L.rBase],
        [-0.068 * L.rBase, -0.09 * L.rBase],
        [-0.085 * L.rBase, 0.07 * L.rBase]
    ];
    const wardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wardProfile, 0.032 * L.rBase, 0.008 * L.rBase, { axis: 'z', bevelSegments: 2 }));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * L.rBase, 0.036 * L.rBase, 0.044 * L.rBase, 0.007 * L.rBase, 2, 2.2));
    for (let i = 0; i < shardCount; i++) {
        const ang = ((i + 0.5) / shardCount) * Math.PI * 2;
        const wy = L.midY * (i % 2 === 0 ? 0.72 : 1.06);
        const wr = L.rDome * 1.08;
        const wx = Math.cos(ang) * wr;
        const wz = Math.sin(ang) * wr;

        const ward = makeMesh(`vfx_ward_tablet_${i + 1}`, wardGeo, matStone);
        ward.position.set(wx, wy, wz);
        ward.rotation.set(0.14, -ang + Math.PI * 0.5, 0);
        ward.userData.allowFloat = true;
        ringOuterPivot.add(ward);

        const clasp = makeMesh(`vfx_ward_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(wx, wy + 0.07 * L.rBase, wz);
        clasp.rotation.set(0.14, -ang + Math.PI * 0.5, 0);
        clasp.userData.allowFloat = true;
        ringOuterPivot.add(clasp);
    }
    wardGeo.dispose();
    claspGeo.dispose();

    // 3. Inner Counter-Rotating Barrier Shell & Sector-Split Glyph Arcs
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.midY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -baseRpm * 1.45, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    const domeGeo = new THREE.SphereGeometry(L.rDome * 0.96, 24, 14, 0, Math.PI * 2, 0.24, Math.PI * 0.44);
    domeGeo.scale(1, (L.domeH / L.rDome) * 0.96, 1);
    const barrierDome = markNamedPart(makeMesh('vfx_barrier_dome', domeGeo, matBarrierMask, false));
    barrierDome.position.set(0, -L.midY + 0.06, 0);
    barrierDome.userData.allowFloat = true;
    ringInnerPivot.add(barrierDome);
    domeGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rDome * 0.94, L.rDome * 1.12, 0.14 * L.rBase, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // 4. Central Floating Aegis Core (Single BLEND Halo Shell)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1));
    const shellPair = makeVolumetricShellPair('vfx_aegis_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.05 * L.rBase, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * L.rCore * 1.75, (m % 2 === 0 ? 0.14 : -0.14) * L.rBase, Math.sin(ma) * L.rCore * 1.75);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 5. Optional Upper Crown Halo & Branched Arcane Lightning Arcs
    if (hasCrownHalo) {
        const crownDiscGeo = new THREE.RingGeometry(L.rCrown * 0.95, L.rCrown * 1.78, 28);
        crownDiscGeo.rotateX(-Math.PI * 0.5);
        const crownDisc = markNamedPart(makeMesh('vfx_crown_sigil_disc', crownDiscGeo, matRuneMask, false));
        crownDisc.position.set(0, L.domeH - L.midY + 0.14 * L.rBase, 0);
        crownDisc.userData.allowFloat = true;
        ringInnerPivot.add(crownDisc);
        crownDiscGeo.dispose();

        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.rBase, 0)));
        for (let c = 0; c < 4; c++) {
            const ca = (c / 4) * Math.PI * 2;
            const pr = makeMesh(`vfx_crown_prism_${c + 1}`, prismGeo, matBrass);
            pr.position.set(Math.cos(ca) * L.rCrown * 1.55, L.domeH - L.midY + 0.22 * L.rBase, Math.sin(ca) * L.rCrown * 1.55);
            pr.scale.set(0.75, 1.55, 0.75);
            pr.userData.allowFloat = true;
            ringInnerPivot.add(pr);
        }
        prismGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ba = (b / 3) * Math.PI * 2 + 0.35;
            const pA = [Math.cos(ba) * L.rDome * 0.88, -0.06 * L.rBase, Math.sin(ba) * L.rDome * 0.88];
            const pB = [Math.cos(ba + 0.35) * L.rCrown * 1.05, L.domeH - L.midY + 0.08 * L.rBase, Math.sin(ba + 0.35) * L.rCrown * 1.05];
            const boltGeo = makeLightningBoltGeo(pA, pB, {
                segments: 7, jaggedness: 0.12 * L.rBase, radius: 0.016 * L.rBase, branches: 1, seed: 31 + b * 17
            });
            const boltMesh = makeMesh(`vfx_arcane_bolt_${b + 1}`, boltGeo, matCoreSolid, false);
            boltMesh.userData.allowFloat = true;
            ringInnerPivot.add(boltMesh);
            boltGeo.dispose();
        }
    }

    // 6. Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addCollider({
        name: 'col_emitter_base', type: 'box', parentNode: animGroup,
        center: [0, 0.04, 0], halfExtents: [L.rOuter * 1.02, 0.04, L.rOuter * 1.02], layer: 'prop'
    });
    addAutoCollider(animGroup, { name: 'col_force_shield_dome', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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