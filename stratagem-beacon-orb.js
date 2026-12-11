// Asset: stratagem_beacon_orb | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Tactical glowing stratagem beacon orb with ground emitter pad, split armored shells, counter-rotating holo-rings & optional skybeam.

export const meta = {
    id: 'stratagem_beacon_orb',
    name: 'Glowing Stratagem Beacon Orb',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tactical_beacon', 'world_signifier', 'rotary_orb', 'night_beacon'],
    sceneTags: ['scifi', 'tactical', 'beacon', 'stratagem', 'orb', 'hologram', 'signifier', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_cyan', options: ['orbital_cyan', 'strike_crimson', 'support_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasSkyBeam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Call-In Beacon', values: { colorway: 'orbital_cyan', accentColor: '', radius: 1.0, finCount: 4, hasSkyBeam: true, nightMode: false } },
        compact_min: { label: 'Compact Support Orb', values: { colorway: 'support_amber', accentColor: '', radius: 0.8, finCount: 3, hasSkyBeam: false, nightMode: false } },
        grand_max: { label: 'Grand Strike Barrage', values: { colorway: 'strike_crimson', accentColor: '', radius: 1.3, finCount: 6, hasSkyBeam: true, nightMode: false } },
        night_or_state: { label: 'Night Tactical Lock', values: { colorway: 'orbital_cyan', accentColor: '#00E5FF', radius: 1.1, finCount: 5, hasSkyBeam: true, nightMode: true } },
        alt_silhouette: { label: 'Armed Ground Relay', values: { colorway: 'strike_crimson', accentColor: '#FF3B6B', radius: 1.2, finCount: 4, hasSkyBeam: false, nightMode: false } }
    },
    relatedAssets: ['tactical_orbital_drop_pod', 'holographic_rally_flag', 'scifi_supply_beacon_crate', 'plasma_shield_emitter_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_cyan', 'strike_crimson', 'support_amber'], 'orbital_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.8, 1.3, 1.0);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasSkyBeam = options.hasSkyBeam !== undefined ? Boolean(options.hasSkyBeam) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, finCount, hasSkyBeam, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        orbital_cyan: {
            armor: '#36414F',
            trim: '#D4A24C',
            metal: '#7D8B99',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#0E1C4D']
        },
        strike_crimson: {
            armor: '#3A3238',
            trim: '#D89B48',
            metal: '#7C828C',
            glow: '#FF3B6B',
            ramp: ['#FFF5F0', '#FF8066', '#E01E37', '#3D0814']
        },
        support_amber: {
            armor: '#3E4239',
            trim: '#D4A24C',
            metal: '#8A9296',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFF099', '#FF941A', '#4D2604']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = radius;
    const L = strictLayout({
        S,
        rBaseOuter: 0.56 * S,
        rBaseDeck: 0.42 * S,
        baseH: 0.072 * S,
        rRingInner: 0.46 * S,
        rRingOuter: 0.72 * S,
        rOrb: 0.25 * S,
        orbY: 0.54 * S,
        beamH: 1.55 * S,
        rBeamBot: 0.11 * S,
        rBeamTop: 0.20 * S,
        finCount
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBeamFlip = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_beacon_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04, aoAxis: 'radial'
    });
    const matArmor = makeMat('mat_beacon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_beacon_brass', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.88
    });
    const matCoreSolid = makeMat('mat_beacon_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 1.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_beacon_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_beacon_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_beacon_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_beacon_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBeamFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    const decalPadMat = makeCanvasDecal('mat_beacon_pad_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1B222C';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
            ctx.stroke();
        }

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
            const a = (s / 6) * Math.PI * 2 - Math.PI / 6;
            const px = cx + Math.cos(a) * w * 0.22;
            const py = cy + Math.sin(a) * h * 0.22;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#E8F4FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STRATAGEM', cx, cy - 12, w * 0.44);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('LOCK // 01', cx, cy + 16, w * 0.44);
    }, {
        size: 512, clipCircle: true, roughness: 0.38, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerMaterialEffect(matRuneMask, {
        scrollUV: [0.15, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.80, 1.25]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.42, 0],
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.30]
    });
    registerMaterialEffect(matBeamMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 18,
        scrollUV: [0, -1.6],
        pulseHz: 1.9,
        pulseAmpRange: [0.80, 1.35]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beacon_armor) matByName.mat_beacon_armor.color.set(p.armor);
        if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
        if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_beacon_core_solid', 1.0, 1.85],
            ['mat_beacon_halo_blend', 0.65, 1.35],
            ['mat_beacon_rune_mask', 0.85, 1.55],
            ['mat_beacon_glyph_mask', 0.80, 1.50],
            ['mat_beacon_beam_mask', 0.90, 1.70],
            ['mat_beacon_pad_decal', 0.22, 0.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Ground Daylight-Contrast Backing & Emitter Pad
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rRingOuter * 1.06, 0],
        [L.rRingOuter * 1.04, 0.014 * S],
        [L.rBaseOuter * 1.02, 0.018 * S],
        [L.rBaseOuter * 0.96, 0.046 * S],
        [0, 0.046 * S]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0.036 * S],
        [L.rBaseDeck * 1.12, 0.036 * S],
        [L.rBaseDeck * 1.08, 0.064 * S],
        [L.rBaseDeck * 0.98, L.baseH],
        [0, L.baseH]
    ], 24);
    const bezelMesh = markNamedPart(makeMesh('beacon_emitter_bezel', bezelGeo, matMetal));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const padDecalW = L.rBaseDeck * 1.72;
    mountSurfaceDecal('decal_beacon_pad', bezelMesh, decalPadMat, [padDecalW, padDecalW], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    // Radial Stabilizer Claws + Bolts + Status Strips
    const clawPts = [
        [0, 0],
        [0.19 * S, 0],
        [0.16 * S, 0.055 * S],
        [0.06 * S, 0.115 * S],
        [0, 0.092 * S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.075 * S, 0.012 * S, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 8);
    const stripGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.075 * S, 0.005 * S, { segments: 2, smoothness: 2.2 });

    const baseColliderNodes = [backingMesh, bezelMesh];
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / 4;
        const finGroup = makeOffsetGroup(animGroup, `beacon_claw_grp_${i + 1}`, {
            rot: [0, ang, 0],
            pos: [0, 0.012 * S, 0]
        });

        const claw = makeMesh(`beacon_anchor_claw_${i + 1}`, clawGeo, matArmor);
        claw.position.set(0, 0, L.rBaseDeck * 0.88);
        finGroup.add(claw);
        baseColliderNodes.push(claw);

        const bolt = makeMesh(`beacon_claw_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(0, 0.098 * S, L.rBaseDeck * 0.96);
        finGroup.add(bolt);

        const strip = makeMesh(`beacon_claw_led_${i + 1}`, stripGeo, matCoreSolid, false);
        strip.position.set(0, 0.068 * S, L.rBaseDeck * 1.12);
        strip.rotation.x = 0.42;
        finGroup.add(strip);
    }
    clawGeo.dispose();
    boltGeo.dispose();
    stripGeo.dispose();

    // 2. Counter-Rotating Outer Perimeter Ring & Floating Tactical Chevrons
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const groundRuneGeo = new THREE.RingGeometry(L.rRingInner * 0.96, L.rRingOuter, 32);
    groundRuneGeo.rotateX(-Math.PI * 0.5);
    const groundRune = makeMesh('vfx_ground_perimeter_ring', groundRuneGeo, matRuneMask, false);
    groundRune.userData.allowFloat = true;
    ringOuterPivot.add(groundRune);
    groundRuneGeo.dispose();

    const chevPts = [
        [0, 0.085 * S],
        [0.068 * S, 0.018 * S],
        [0.040 * S, 0.018 * S],
        [0, 0.052 * S],
        [-0.040 * S, 0.018 * S],
        [-0.068 * S, 0.018 * S]
    ];
    const chevFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.024 * S, 0.005 * S, {
        axis: 'z', bevelSegments: 2
    }));
    const chevCoreGeo = makeBeveledExtrude(
        chevPts.map(([px, py]) => [px * 0.68, py * 0.72 + 0.012 * S]),
        0.032 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
    );

    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const rOrbital = L.rRingOuter * 0.84;
        const chevHost = makeOffsetGroup(ringOuterPivot, `beacon_chev_host_${i + 1}`, {
            rot: [0, -ang + Math.PI * 0.5, 0],
            pos: [Math.cos(ang) * rOrbital, (0.24 + (i % 2) * 0.09) * S, Math.sin(ang) * rOrbital]
        });

        const cf = makeMesh(`vfx_chevron_bezel_${i + 1}`, chevFrameGeo, matBacking);
        cf.userData.allowFloat = true;
        chevHost.add(cf);

        const cc = makeMesh(`vfx_chevron_glow_${i + 1}`, chevCoreGeo, matCoreSolid, false);
        cc.userData.allowFloat = true;
        chevHost.add(cc);
    }
    chevFrameGeo.dispose();
    chevCoreGeo.dispose();

    // 3. Hovering Stratagem Beacon Orb (float_pivot -> core_pivot)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 0.85 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Single Volumetric Shell Pair (Strict 1 BLEND Halo Cap)
    const coreSphereGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rOrb * 0.94, 2));
    const corePair = makeVolumetricShellPair('beacon_energy_core', coreSphereGeo, matCoreSolid, matHaloBlend, {
        coreScale: 0.78
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreSphereGeo.dispose();

    // Upper & Lower Split Armored Tactical Shells
    const upperShellPts = [
        [0, L.rOrb * 0.24],
        [L.rOrb * 1.02, L.rOrb * 0.24],
        [L.rOrb * 1.04, L.rOrb * 0.34],
        [L.rOrb * 0.96, L.rOrb * 0.62],
        [L.rOrb * 0.76, L.rOrb * 0.86],
        [L.rOrb * 0.44, L.rOrb * 0.98],
        [0, L.rOrb * 1.02]
    ];
    const upperShellGeo = bakeConvexEdgeHighlight(makeLatheProfile(upperShellPts, 24));
    const upperShell = markNamedPart(makeMesh('beacon_shell_upper', upperShellGeo, matArmor));
    upperShell.userData.allowFloat = true;
    corePivot.add(upperShell);
    upperShellGeo.dispose();

    const lowerShellPts = [
        [0, -L.rOrb * 1.00],
        [L.rOrb * 0.46, -L.rOrb * 0.94],
        [L.rOrb * 0.78, -L.rOrb * 0.80],
        [L.rOrb * 0.98, -L.rOrb * 0.56],
        [L.rOrb * 1.04, -L.rOrb * 0.32],
        [L.rOrb * 1.02, -L.rOrb * 0.24],
        [0, -L.rOrb * 0.24]
    ];
    const lowerShellGeo = bakeConvexEdgeHighlight(makeLatheProfile(lowerShellPts, 24));
    const lowerShell = markNamedPart(makeMesh('beacon_shell_lower', lowerShellGeo, matArmor));
    lowerShell.userData.allowFloat = true;
    corePivot.add(lowerShell);
    lowerShellGeo.dispose();

    // Top Polar Emitter Collar & Optic Lens + Bottom Stabilizer Emitter Cap
    const collarGeo = makeLatheProfile([
        [0, L.rOrb * 0.94],
        [L.rOrb * 0.48, L.rOrb * 0.94],
        [L.rOrb * 0.45, L.rOrb * 1.08],
        [L.rOrb * 0.32, L.rOrb * 1.12],
        [0, L.rOrb * 1.10]
    ], 20);
    const polarCollar = makeMesh('beacon_polar_collar', collarGeo, matMetal);
    polarCollar.userData.allowFloat = true;
    corePivot.add(polarCollar);
    collarGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, L.rOrb * 1.04],
        [L.rOrb * 0.28, L.rOrb * 1.04],
        [L.rOrb * 0.24, L.rOrb * 1.15],
        [0, L.rOrb * 1.18]
    ], 16);
    const polarLens = makeMesh('beacon_polar_lens', lensGeo, matCoreSolid, false);
    polarLens.userData.allowFloat = true;
    corePivot.add(polarLens);
    lensGeo.dispose();

    const botCapGeo = makeLatheProfile([
        [0, -L.rOrb * 1.12],
        [L.rOrb * 0.30, -L.rOrb * 1.08],
        [L.rOrb * 0.42, -L.rOrb * 0.92],
        [0, -L.rOrb * 0.90]
    ], 16);
    const botCap = makeMesh('beacon_bottom_emitter', botCapGeo, matBrass);
    botCap.userData.allowFloat = true;
    corePivot.add(botCap);
    botCapGeo.dispose();

    // Equatorial Armor Ribs & Chunky Rivets
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.rOrb * 0.84, 0.058 * S, 0.012 * S, {
        segments: 2, smoothness: 2.35
    }));
    const rivetGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]
    ], 8);

    const orbColliderNodes = [upperShell, lowerShell, polarCollar, botCap];
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const ribHost = makeOffsetGroup(corePivot, `beacon_rib_host_${i + 1}`, {
            rot: [0, ang, 0]
        });
        const rib = makeMesh(`beacon_equator_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(0, 0, L.rOrb * 0.98);
        rib.userData.allowFloat = true;
        ribHost.add(rib);
        orbColliderNodes.push(rib);

        for (const sgnY of [-1, 1]) {
            const rv = makeMesh(`beacon_rib_rivet_${i + 1}_${sgnY > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            rv.position.set(0, sgnY * L.rOrb * 0.32, L.rOrb * 1.07);
            rv.rotation.x = Math.PI * 0.5;
            rv.userData.allowFloat = true;
            ribHost.add(rv);
        }
    }
    ribGeo.dispose();
    rivetGeo.dispose();

    // 4. Counter-Rotating Inner Gyro-Arcs & Holographic Glyph Bands
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.orbY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.1 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rOrb * 1.38, L.rOrb * 1.66, 0.095 * S, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_orb_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    // Two Tilted Metallic Gyro-Stabilizer Arcs for 4-View Mechanical Silhouette
    for (let g = 0; g < 2; g++) {
        const arcPts = [];
        const rGyro = L.rOrb * 1.32;
        const startA = g * Math.PI - 0.85;
        const endA = g * Math.PI + 0.85;
        for (let k = 0; k <= 12; k++) {
            const a = startA + (k / 12) * (endA - startA);
            arcPts.push([Math.cos(a) * rGyro, Math.sin(a) * rGyro * 0.42, Math.sin(a) * rGyro * 0.90]);
        }
        const gyroGeo = makeTaperedTube(arcPts, [0.012 * S, 0.022 * S, 0.012 * S], {
            tubularSeg: 14, radialSeg: 8, profile: 'd_trim'
        });
        const gyroMesh = makeMesh(`beacon_gyro_arc_${g + 1}`, gyroGeo, g === 0 ? matBrass : matMetal);
        gyroMesh.userData.allowFloat = true;
        ringInnerPivot.add(gyroMesh);
        gyroGeo.dispose();
    }

    // 5. Optional Vertical Stratagem Call-In Skybeam & Orbital Target Reticle
    if (hasSkyBeam) {
        const beamBaseY = L.orbY + L.rOrb * 0.96;
        const vortexGeo = makeErodedVortexGeo(L.rBeamBot, L.rBeamTop, L.beamH, {
            radialSeg: 20, heightSeg: 10, twistTurns: 1.4, waistPinch: 0.18
        });
        const beamMesh = markNamedPart(makeMesh('vfx_stratagem_skybeam', vortexGeo, matBeamMask, false));
        beamMesh.position.set(0, beamBaseY, 0);
        beamMesh.userData.allowFloat = true;
        animGroup.add(beamMesh);
        vortexGeo.dispose();

        const spireGeo = makeLatheProfile([
            [0, beamBaseY],
            [0.036 * S, beamBaseY],
            [0.024 * S, beamBaseY + L.beamH * 0.55],
            [0.012 * S, beamBaseY + L.beamH * 0.94],
            [0, beamBaseY + L.beamH * 0.98]
        ], 12);
        const spireMesh = makeMesh('vfx_skybeam_core_spire', spireGeo, matCoreSolid, false);
        spireMesh.userData.allowFloat = true;
        animGroup.add(spireMesh);
        spireGeo.dispose();

        const reticleY = L.beamH * 0.72;
        const diamondGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
        for (let a = 0; a < 3; a++) {
            const retGeo = makeShockwaveRingGeo(L.rBeamTop * 1.15, L.rBeamTop * 1.75, 0.065 * S, {
                arcDeg: 92, startDeg: a * 120 + 18, waveCount: 2
            });
            const retMesh = makeMesh(`vfx_upper_reticle_arc_${a + 1}`, retGeo, matGlyphMask, false);
            retMesh.position.set(0, reticleY, 0);
            retMesh.userData.allowFloat = true;
            ringInnerPivot.add(retMesh);
            retGeo.dispose();

            const da = ((a * 120 + 64) * Math.PI) / 180;
            const dMesh = makeMesh(`vfx_reticle_node_${a + 1}`, diamondGeo, matBacking);
            dMesh.position.set(Math.cos(da) * L.rBeamTop * 1.45, reticleY + 0.03 * S, Math.sin(da) * L.rBeamTop * 1.45);
            dMesh.userData.allowFloat = true;
            ringInnerPivot.add(dMesh);
        }
        diamondGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const sgn = b === 0 ? 1 : -1;
            const boltArcGeo = makeLightningBoltGeo(
                [sgn * L.rBaseDeck * 0.65, L.baseH, 0],
                [sgn * L.rOrb * 0.72, L.orbY - L.rOrb * 0.35, 0],
                { segments: 8, jaggedness: 0.045 * S, radius: 0.011 * S, branches: 1, seed: 41 + b * 17 }
            );
            const boltArc = makeMesh(`vfx_emitter_arc_${b + 1}`, boltArcGeo, matCoreSolid, false);
            boltArc.userData.allowFloat = true;
            animGroup.add(boltArc);
            boltArcGeo.dispose();
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('vfx_origin', animGroup, [0, L.orbY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('top_stack', floatPivot, [0, L.rOrb + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseColliderNodes, { name: 'col_beacon_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(orbColliderNodes, { name: 'col_beacon_orb', type: 'sphere', parentNode: floatPivot, layer: 'prop' });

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