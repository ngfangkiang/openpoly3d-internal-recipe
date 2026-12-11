// Asset: glowing_checkpoint_ring | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Ground-anchored rotary checkpoint beacon with dark-backed daylight pad, perimeter emitter pylons,
// counter-rotating MASK glyph arcs, flipbook energy column, and optional dual-shell beacon core.

export const meta = {
    id: 'glowing_checkpoint_ring',
    name: 'Glowing Checkpoint Ring',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['checkpoint_marker', 'rotary_beacon', 'night_beacon'],
    sceneTags: ['vfx', 'checkpoint', 'ring', 'beacon', 'signifier', 'waypoint', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'solar_amber', 'emerald_ready'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.40, step: 0.15 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasBeaconCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cyber Checkpoint Ring', values: { colorway: 'cyber_cyan', accentColor: '', radius: 1.05, pylonCount: 4, hasBeaconCore: true, nightMode: false } },
        compact_min: { label: 'Compact Waypoint Pad', values: { colorway: 'emerald_ready', accentColor: '', radius: 0.80, pylonCount: 3, hasBeaconCore: false, nightMode: false } },
        grand_max: { label: 'Grand Solar Checkpoint', values: { colorway: 'solar_amber', accentColor: '', radius: 1.40, pylonCount: 6, hasBeaconCore: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Surge', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', radius: 1.10, pylonCount: 4, hasBeaconCore: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Ring Array', values: { colorway: 'emerald_ready', accentColor: '#3BF59A', radius: 1.25, pylonCount: 6, hasBeaconCore: false, nightMode: false } }
    },
    relatedAssets: ['floating_quest_exclamation', 'holographic_waypoint_pillar', 'arcane_teleport_pad', 'racing_boost_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'solar_amber', 'emerald_ready'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.40, 1.05);
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasBeaconCore = options.hasBeaconCore !== undefined ? Boolean(options.hasBeaconCore) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, pylonCount, hasBeaconCore, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cyber_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0095FF', '#0D1E4D'],
            glow: '#00E5FF',
            body: '#2C3442',
            hardware: '#9AA8B8',
            slate: '#171C26'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF1A8', '#FF9E2C', '#5C2406'],
            glow: '#FF9E2C',
            body: '#3C3530',
            hardware: '#D4A24C',
            slate: '#1D1916'
        },
        emerald_ready: {
            ramp: ['#FFFFFF', '#B2FFD6', '#22D37A', '#0A3D26'],
            glow: '#3BF59A',
            body: '#273835',
            hardware: '#A8B8B2',
            slate: '#14201E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rScale: radius,
        rBaseOuter: radius * 1.06,
        rBezelOuter: radius * 1.00,
        rBezelInner: radius * 0.84,
        rPylonRing: radius * 0.94,
        rMedallion: radius * 0.54,
        rRingInner: radius * 0.58,
        rRingOuter: radius * 0.92,
        baseH: 0.044,
        medallionH: 0.036,
        pylonH: radius * 0.34,
        pylonW: radius * 0.16,
        pylonD: radius * 0.13,
        columnH: radius * 1.18,
        beaconY: radius * 0.82,
        rCore: radius * 0.19,
        pylonCount,
        hasBeaconCore
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texPulseFlip = makeVfxFlipbookTexture('shockwave_pulse', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBaseDark = makeMat('mat_cp_base_dark', 'stone_mineral', {
        color: pal.slate, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matTrimArmor = makeMat('mat_cp_trim_armor', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_cp_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRuneMask = makeMat('mat_cp_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_cp_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeamMask = makeMat('mat_cp_beam_mask', 'emissive_core', {
        color: '#FFFFFF', map: texPulseFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_cp_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_cp_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPadDecal = makeCanvasDecal('mat_cp_pad_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#121722';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.06, w * 0.045]);
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((i * Math.PI) * 0.5);
            ctx.beginPath();
            ctx.moveTo(0, -rMax * 0.50);
            ctx.lineTo(w * 0.055, -rMax * 0.30);
            ctx.lineTo(-w * 0.055, -rMax * 0.30);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05, alphaTest: 0.4,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.38, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.4,
        pulseAmpRange: [0.76, 1.30]
    });
    registerMaterialEffect(matBeamMask, {
        flipbookGrid: [4, 4],
        flipbookFps: roleProfile.materialEffects.flipbookFps || 16,
        pulseHz: 1.5,
        pulseAmpRange: [0.74, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cp_base_dark) matByName.mat_cp_base_dark.color.set(p.slate);
        if (matByName.mat_cp_trim_armor) matByName.mat_cp_trim_armor.color.set(p.body);
        if (matByName.mat_cp_hardware) matByName.mat_cp_hardware.color.set(p.hardware);
        if (matByName.mat_cp_halo_blend) matByName.mat_cp_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_cp_rune_mask', 0.85, 1.65],
            ['mat_cp_glyph_mask', 0.78, 1.55],
            ['mat_cp_beam_mask', 0.72, 1.50],
            ['mat_cp_core_solid', 0.95, 1.80],
            ['mat_cp_halo_blend', 0.65, 1.35],
            ['mat_cp_pad_decal', 0.45, 1.10]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary grounded daylight dark-backing plinth & stepped emitter bezel
    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseOuter, 0],
        [L.rBaseOuter, L.baseH * 0.58],
        [L.rBaseOuter - 0.035, L.baseH],
        [L.rBezelInner, L.baseH],
        [L.rBezelInner - 0.04, 0.018],
        [0, 0.018]
    ], 32);
    const baseMesh = markNamedPart(makeMesh('checkpoint_daylight_base', baseGeo, matBaseDark));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [L.rBezelInner + 0.012, L.baseH - 0.008],
        [L.rBezelOuter, L.baseH - 0.008],
        [L.rBezelOuter, L.baseH + 0.014],
        [L.rBezelOuter - 0.024, L.baseH + 0.022],
        [L.rBezelInner + 0.024, L.baseH + 0.022],
        [L.rBezelInner + 0.012, L.baseH + 0.010],
        [L.rBezelInner + 0.012, L.baseH - 0.008]
    ], 32);
    const bezelMesh = markNamedPart(makeMesh('checkpoint_bezel_collar', bezelGeo, matHardware));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, 0.008],
        [L.rMedallion, 0.008],
        [L.rMedallion, L.medallionH * 0.72],
        [L.rMedallion - 0.022, L.medallionH],
        [0, L.medallionH]
    ], 28);
    const medallionMesh = markNamedPart(makeMesh('checkpoint_center_plinth', medallionGeo, matBaseDark));
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const decalDiam = (L.rMedallion - 0.022) * 1.82;
    mountSurfaceDecal('checkpoint_pad_decal', medallionMesh, matPadDecal, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Grounded perimeter emitter pylons (secondary physical hardware framing the VFX ring)
    const pylonBodyGeo = makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.022 * L.rScale, { segments: 2, smoothness: 2.35, taper: 0.72 });
    const pylonFootGeo = makeRoundedBox(L.pylonW * 1.24, 0.048, L.pylonD * 1.32, 0.014, { segments: 2, smoothness: 2.2 });
    const pylonClampGeo = makeRoundedBox(L.pylonW * 1.08, 0.036 * L.rScale, L.pylonD * 1.08, 0.010, { segments: 2, smoothness: 2.2 });
    const pylonLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rScale, 0)));

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const px = Math.cos(ang) * L.rPylonRing;
        const pz = Math.sin(ang) * L.rPylonRing;
        const yaw = Math.atan2(-px, -pz);

        const foot = makeMesh(`checkpoint_pylon_foot_${i + 1}`, pylonFootGeo, matHardware);
        foot.position.set(px, L.baseH + 0.008, pz);
        foot.rotation.y = yaw;
        animGroup.add(foot);

        const body = makeMesh(`checkpoint_pylon_body_${i + 1}`, pylonBodyGeo, matTrimArmor);
        body.position.set(px, L.baseH + L.pylonH * 0.44, pz);
        body.rotation.set(0.14, yaw, 0);
        animGroup.add(body);

        const clampMesh = makeMesh(`checkpoint_pylon_clamp_${i + 1}`, pylonClampGeo, matHardware);
        clampMesh.position.set(px * 0.985, L.baseH + L.pylonH * 0.72, pz * 0.985);
        clampMesh.rotation.set(0.14, yaw, 0);
        animGroup.add(clampMesh);

        const lens = makeMesh(`checkpoint_pylon_lens_${i + 1}`, pylonLensGeo, matCoreSolid, false);
        lens.position.set(px * 0.91, L.baseH + L.pylonH * 0.66, pz * 0.91);
        lens.rotation.y = yaw;
        animGroup.add(lens);
    }
    pylonBodyGeo.dispose();
    pylonFootGeo.dispose();
    pylonClampGeo.dispose();
    pylonLensGeo.dispose();

    // Outer counter-rotating ring pivot (sector-split MASK shockwave arcs + floating chevron hardware)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.baseH + 0.032, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingOuter * 0.80, L.rRingOuter * 1.02, 0.14 * L.rScale, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`checkpoint_outer_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringOuterPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const chevronPts = [
        [-0.08 * L.rScale, -0.04 * L.rScale],
        [0, 0.07 * L.rScale],
        [0.08 * L.rScale, -0.04 * L.rScale],
        [0.045 * L.rScale, -0.055 * L.rScale],
        [0, 0.015 * L.rScale],
        [-0.045 * L.rScale, -0.055 * L.rScale]
    ];
    const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, 0.026 * L.rScale, 0.006 * L.rScale, { axis: 'z', bevelSegments: 2 }));
    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2;
        const chev = makeMesh(`checkpoint_float_chevron_${i + 1}`, chevronGeo, matHardware);
        chev.position.set(Math.cos(ang) * L.rRingOuter * 0.90, 0.24 * L.rScale + (i % 2) * 0.08 * L.rScale, Math.sin(ang) * L.rRingOuter * 0.90);
        chev.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        chev.userData.allowFloat = true;
        ringOuterPivot.add(chev);
    }
    chevronGeo.dispose();

    // Inner counter-rotating ring pivot (MASK ground rune disc + flipbook energy column + upper crown arcs)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.baseH + 0.065, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    const runeDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.66, L.rRingOuter * 0.86, 32);
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDiscMesh = markNamedPart(makeMesh('checkpoint_rune_disc', runeDiscGeo, matRuneMask, false));
    runeDiscMesh.userData.allowFloat = true;
    ringInnerPivot.add(runeDiscMesh);
    runeDiscGeo.dispose();

    const columnGeo = makeErodedVortexGeo(L.rRingInner * 0.82, L.rRingOuter * 0.86, L.columnH, {
        radialSeg: 24, heightSeg: 8, twistTurns: 0.85, waistPinch: 0.18
    });
    const columnMesh = markNamedPart(makeMesh('checkpoint_energy_column', columnGeo, matBeamMask, false));
    columnMesh.position.set(0, 0.03, 0);
    columnMesh.userData.allowFloat = true;
    ringInnerPivot.add(columnMesh);
    columnGeo.dispose();

    for (let a = 0; a < 3; a++) {
        const upperArcGeo = makeShockwaveRingGeo(L.rRingInner * 0.90, L.rRingInner * 1.12, 0.10 * L.rScale, {
            arcDeg: 94, startDeg: a * 120 + 45, waveCount: 2
        });
        const upperArc = makeMesh(`checkpoint_upper_arc_${a + 1}`, upperArcGeo, matGlyphMask, false);
        upperArc.position.set(0, L.columnH * 0.64, 0);
        upperArc.userData.allowFloat = true;
        ringInnerPivot.add(upperArc);
        upperArcGeo.dispose();
    }

    // Floating central checkpoint beacon (Y-bobbing prismatic_slide + single BLEND volumetric shell pair)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.beaconY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.9 }
    }));

    if (L.hasBeaconCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
        const shellPair = makeVolumetricShellPair('checkpoint_beacon_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
        shellPair.coreMesh.userData.allowFloat = true;
        shellPair.haloMesh.userData.allowFloat = true;
        corePivot.add(shellPair.group);
        coreGeo.dispose();

        // Dark-metal gimbal brackets framing the beacon core for daylight readability
        const bracketPts = [
            [-L.rCore * 0.34, -L.rCore * 1.15],
            [L.rCore * 0.34, -L.rCore * 1.15],
            [L.rCore * 0.56, -L.rCore * 0.85],
            [L.rCore * 0.28, -L.rCore * 0.78],
            [-L.rCore * 0.28, -L.rCore * 0.78],
            [-L.rCore * 0.56, -L.rCore * 0.85]
        ];
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, L.rCore * 0.28, 0.008 * L.rScale, { axis: 'z', bevelSegments: 2 }));
        const topBracket = makeMesh('checkpoint_core_cap_top', bracketGeo, matTrimArmor);
        topBracket.rotation.z = Math.PI;
        topBracket.userData.allowFloat = true;
        floatPivot.add(topBracket);

        const botBracket = makeMesh('checkpoint_core_cap_bot', bracketGeo, matTrimArmor);
        botBracket.userData.allowFloat = true;
        floatPivot.add(botBracket);
        bracketGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * L.rScale, 0)));
        for (let m = 0; m < 3; m++) {
            const ma = (m / 3) * Math.PI * 2;
            const pip = makeMesh(`checkpoint_core_pip_${m + 1}`, pipGeo, matHardware);
            pip.position.set(Math.cos(ma) * L.rCore * 1.65, (m % 2 === 0 ? 0.06 : -0.06) * L.rScale, Math.sin(ma) * L.rCore * 1.65);
            pip.rotation.set(0.35, ma, 0.25);
            pip.userData.allowFloat = true;
            floatPivot.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.beaconY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_checkpoint_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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