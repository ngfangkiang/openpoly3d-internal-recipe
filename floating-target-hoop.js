// Asset: floating_target_hoop | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: #8 vfx_signifier | Rig: rotary_mechanism | Pivot: center (locked)
// Sculpted vinyl-chibi aerial target hoop with counter-rotating chevrons, MASK energy aperture & crest decals.

export const meta = {
    id: 'floating_target_hoop',
    name: 'Floating Target Hoop',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['aerial_target', 'rotary_ring', 'floating_checkpoint', 'night_beacon'],
    sceneTags: ['vfx', 'target', 'hoop', 'ring', 'checkpoint', 'arcade', 'signifier', 'floating'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_crimson', options: ['arcade_crimson', 'cyber_cyan', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.40, step: 0.15 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasScoreCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcade Crimson Hoop', values: { colorway: 'arcade_crimson', accentColor: '', radius: 1.05, finCount: 4, hasScoreCrest: true, nightMode: false } },
        compact_min: { label: 'Compact Sprint Ring', values: { colorway: 'cyber_cyan', accentColor: '', radius: 0.75, finCount: 2, hasScoreCrest: false, nightMode: false } },
        grand_max: { label: 'Grand Championship Hoop', values: { colorway: 'solar_gold', accentColor: '', radius: 1.40, finCount: 6, hasScoreCrest: true, nightMode: false } },
        night_or_state: { label: 'Night Neon Checkpoint', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', radius: 1.15, finCount: 4, hasScoreCrest: true, nightMode: true } },
        alt_silhouette: { label: 'Twin-Fin Gold Ring', values: { colorway: 'solar_gold', accentColor: '#FF9E2C', radius: 1.20, finCount: 2, hasScoreCrest: true, nightMode: false } }
    },
    relatedAssets: ['aerial_boost_pad', 'floating_checkpoint_beacon', 'arcade_target_bullseye', 'hover_drone_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_cyan', 'solar_gold'], 'arcade_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.40, 1.05);
    const finCount = clampInt(options.finCount, 2, 6, 4);
    const hasScoreCrest = options.hasScoreCrest !== undefined ? Boolean(options.hasScoreCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, finCount, hasScoreCrest, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        arcade_crimson: {
            primary: '#D93B4B', cream: '#FFF6E5', bezel: '#272D36', rubber: '#3A414A', brass: '#D4A24C',
            glow: '#FF9E2C', ramp: ['#FFFFFF', '#FFE066', '#FF6B2B', '#6E1423']
        },
        cyber_cyan: {
            primary: '#2F6FD6', cream: '#E8F6FF', bezel: '#1E2633', rubber: '#323B48', brass: '#B8C4D0',
            glow: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#131048']
        },
        solar_gold: {
            primary: '#E09F3E', cream: '#FFF8E8', bezel: '#2C2824', rubber: '#433D38', brass: '#F0C46C',
            glow: '#FFD166', ramp: ['#FFFFFF', '#FFF3B0', '#F29E2E', '#5E3408']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBezelIn: radius * 0.74,
        rBezelOut: radius * 0.94,
        rMid: radius * 0.845,
        bezelHalfD: radius * 0.085,
        bezelBevel: radius * 0.022,
        segW: radius * 0.42,
        segH: radius * 0.165,
        segD: radius * 0.195,
        segBevel: radius * 0.032,
        rRivet: radius * 0.024,
        rChevron: radius * 0.68,
        rArcIn: radius * 0.56,
        rArcOut: radius * 0.73,
        arcDepth: radius * 0.10,
        rCore: radius * 0.125,
        rShardOrbit: radius * 1.14,
        rShard: radius * 0.068,
        crestW: radius * 0.48,
        crestH: radius * 0.34,
        crestD: radius * 0.13,
        crestY: radius * 1.16,
        podY: -radius * 1.12,
        finCount,
        hasScoreCrest
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBezel = makeMat('mat_hoop_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.82, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_hoop_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.88
    });
    const matPrimary = makeMat('mat_hoop_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.05, surfaceFinish: 'satin'
    });
    const matCream = makeMat('mat_hoop_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.48, metalness: 0.02, surfaceFinish: 'satin'
    });
    const matRubber = makeMat('mat_hoop_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matRuneMask = makeMat('mat_hoop_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_hoop_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.76,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.76,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_hoop_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_hoop_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const decalScoreMat = makeCanvasDecal('mat_hoop_score_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.74, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181E26';
        ctx.font = `900 ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100', cx, cy + w * 0.015, rMax * 0.82);
    }, {
        size: 512, clipCircle: true, roughness: 0.28, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, {
        scrollUV: roleProfile.materialEffects.scrollUV,
        pulseHz: roleProfile.materialEffects.pulseHz,
        pulseAmpRange: roleProfile.materialEffects.pulseAmpRange
    });
    registerMaterialEffect(matRuneMask, {
        scrollUV: [0.25, 0],
        pulseHz: 1.3,
        pulseAmpRange: [0.80, 1.28]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoop_primary) matByName.mat_hoop_primary.color.set(p.primary);
        if (matByName.mat_hoop_cream) matByName.mat_hoop_cream.color.set(p.cream);
        if (matByName.mat_hoop_bezel) matByName.mat_hoop_bezel.color.set(p.bezel);
        if (matByName.mat_hoop_rubber) matByName.mat_hoop_rubber.color.set(p.rubber);
        if (matByName.mat_hoop_brass) matByName.mat_hoop_brass.color.set(p.brass);
        for (const [mName, dInt, nInt] of [
            ['mat_hoop_rune_mask', 0.82, 1.60],
            ['mat_hoop_glyph_mask', 0.76, 1.50],
            ['mat_hoop_core_solid', 0.92, 1.75],
            ['mat_hoop_halo_blend', 0.62, 1.30],
            ['mat_hoop_score_decal', 0.12, 0.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Primary Floating Bobber Root Pivot (Center-Pivoted Aerial Target)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    // Sculpted Dark-Bezel Backing Hoop (Daylight/Snow Contrast Frame, Watertight Chamfered Lathe)
    const bezelProfile = [
        [L.rBezelIn, -L.bezelHalfD * 0.72],
        [L.rBezelIn + L.bezelBevel, -L.bezelHalfD],
        [L.rBezelOut - L.bezelBevel, -L.bezelHalfD],
        [L.rBezelOut, -L.bezelHalfD * 0.72],
        [L.rBezelOut, L.bezelHalfD * 0.72],
        [L.rBezelOut - L.bezelBevel, L.bezelHalfD],
        [L.rBezelIn + L.bezelBevel, L.bezelHalfD],
        [L.rBezelIn, L.bezelHalfD * 0.72],
        [L.rBezelIn, -L.bezelHalfD * 0.72]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 36);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('hoop_frame_bezel', bezelGeo, matBezel));
    bezelMesh.userData.allowFloat = true;
    floatPivot.add(bezelMesh);
    bezelGeo.dispose();

    // Inner Brushed-Brass Guide Rim (Stepped Proud of Inner Wall for Crisp Depth)
    const rimHalfD = L.bezelHalfD + 0.014 * L.R;
    const rimProfile = [
        [L.rBezelIn - 0.018 * L.R, -rimHalfD * 0.75],
        [L.rBezelIn - 0.008 * L.R, -rimHalfD],
        [L.rBezelIn + 0.022 * L.R, -rimHalfD],
        [L.rBezelIn + 0.022 * L.R, rimHalfD],
        [L.rBezelIn - 0.008 * L.R, rimHalfD],
        [L.rBezelIn - 0.018 * L.R, rimHalfD * 0.75],
        [L.rBezelIn - 0.018 * L.R, -rimHalfD * 0.72]
    ];
    const rimGeo = makeLatheProfile(rimProfile, 36);
    rimGeo.rotateX(Math.PI * 0.5);
    const rimMesh = makeMesh('hoop_inner_brass_rim', rimGeo, matBrass);
    rimMesh.userData.allowFloat = true;
    floatPivot.add(rimMesh);
    rimGeo.dispose();

    // 2. Counter-Rotating Outer Target Stripe Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const segGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.segW, L.segH, L.segD, L.segBevel, { smoothness: 2.35 })
    );
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.92, L.rRivet * 0.45],
        [L.rRivet * 0.55, L.rRivet * 0.78], [0, L.rRivet * 0.85]
    ], 12);

    const segCount = 8;
    for (let i = 0; i < segCount; i++) {
        const ang = (i / segCount) * Math.PI * 2 + Math.PI / segCount;
        const cx = Math.cos(ang) * L.rMid;
        const cy = Math.sin(ang) * L.rMid;
        const segMat = i % 2 === 0 ? matPrimary : matCream;
        const seg = makeMesh(`hoop_target_segment_${i + 1}`, segGeo, segMat);
        seg.position.set(cx, cy, 0);
        seg.rotation.z = ang - Math.PI * 0.5;
        seg.userData.allowFloat = true;
        ringOuterPivot.add(seg);

        for (const zSign of [1, -1]) {
            const rivet = makeMesh(`hoop_seg_rivet_${i + 1}_${zSign > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(cx, cy, zSign * (L.segD * 0.5 - 0.004 * L.R));
            rivet.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            rivet.userData.allowFloat = true;
            ringOuterPivot.add(rivet);
        }
    }
    segGeo.dispose();
    rivetGeo.dispose();

    // 3. Cardinal Aerodynamic Stabilizer Fins & Hover Thruster Pods (On Stationary Frame)
    const finPts = [
        [-0.08 * L.R, 0],
        [0.08 * L.R, 0],
        [0.055 * L.R, 0.22 * L.R],
        [0.0, 0.26 * L.R],
        [-0.055 * L.R, 0.22 * L.R]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.075 * L.R, 0.014 * L.R, { axis: 'z', bevelSegments: 2 }));
    const clampGeo = makeRoundedBox(0.18 * L.R, 0.10 * L.R, L.segD + 0.025 * L.R, 0.022 * L.R, { smoothness: 2.35 });
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.048 * L.R, 0], [0.056 * L.R, 0.032 * L.R], [0.038 * L.R, 0.058 * L.R], [0, 0.058 * L.R]
    ], 14);
    const finGlowGeo = makeLatheProfile([
        [0, 0], [0.030 * L.R, 0], [0.030 * L.R, 0.020 * L.R], [0, 0.024 * L.R]
    ], 12);

    const finAngles = L.finCount === 2
        ? [0, Math.PI]
        : (L.finCount === 4
            ? [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]
            : [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3]);

    for (let f = 0; f < finAngles.length; f++) {
        const fa = finAngles[f];
        const dirX = Math.cos(fa);
        const dirY = Math.sin(fa);
        const rotZ = fa - Math.PI * 0.5;

        const clampM = makeMesh(`hoop_fin_clamp_${f + 1}`, clampGeo, matRubber);
        clampM.position.set(dirX * (L.rBezelOut - 0.02 * L.R), dirY * (L.rBezelOut - 0.02 * L.R), 0);
        clampM.rotation.z = rotZ;
        clampM.userData.allowFloat = true;
        floatPivot.add(clampM);

        const finM = makeMesh(`hoop_stabilizer_fin_${f + 1}`, finGeo, matPrimary);
        finM.position.set(dirX * (L.rBezelOut + 0.015 * L.R), dirY * (L.rBezelOut + 0.015 * L.R), -0.0375 * L.R);
        finM.rotation.z = rotZ;
        finM.userData.allowFloat = true;
        floatPivot.add(finM);

        const nozzleM = makeMesh(`hoop_fin_nozzle_${f + 1}`, nozzleGeo, matBrass);
        nozzleM.position.set(dirX * (L.rBezelOut + 0.24 * L.R), dirY * (L.rBezelOut + 0.24 * L.R), 0);
        nozzleM.rotation.z = rotZ;
        nozzleM.userData.allowFloat = true;
        floatPivot.add(nozzleM);

        const glowM = makeMesh(`hoop_fin_thruster_glow_${f + 1}`, finGlowGeo, matCoreSolid, false);
        glowM.position.set(dirX * (L.rBezelOut + 0.285 * L.R), dirY * (L.rBezelOut + 0.285 * L.R), 0);
        glowM.rotation.z = rotZ;
        glowM.userData.allowFloat = true;
        floatPivot.add(glowM);
    }
    finGeo.dispose();
    clampGeo.dispose();
    nozzleGeo.dispose();
    finGlowGeo.dispose();

    // 4. Counter-Rotating Inner Chevron & MASK Energy Ring
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Sector-Split Energy Arcs (3 x 100° MASK Arcs — Zero glTF Z-Sort Flicker)
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rArcIn, L.rArcOut, L.arcDepth, {
            arcDeg: 100, startDeg: a * 120, waveCount: 3
        });
        arcGeo.rotateX(Math.PI * 0.5);
        const arcM = makeMesh(`hoop_energy_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    // Inner MASK Aperture Rune Disc
    const runeDiscGeo = new THREE.RingGeometry(L.rArcIn * 0.84, L.rBezelIn * 0.99, 32);
    const runeDisc = makeMesh('hoop_aperture_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringInnerPivot.add(runeDisc);
    runeDiscGeo.dispose();

    // 4 Sculpted Inward-Pointing Aiming Chevrons
    const chevPts = [
        [0, -0.095 * L.R],
        [0.075 * L.R, 0.045 * L.R],
        [0.032 * L.R, 0.045 * L.R],
        [0, -0.015 * L.R],
        [-0.032 * L.R, 0.045 * L.R],
        [-0.075 * L.R, 0.045 * L.R]
    ];
    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.044 * L.R, 0.008 * L.R, { axis: 'z', bevelSegments: 2 }));
    for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2;
        const chev = makeMesh(`hoop_aim_chevron_${c + 1}`, chevGeo, matCoreSolid, false);
        chev.position.set(Math.cos(ca) * L.rChevron, Math.sin(ca) * L.rChevron, -0.022 * L.R);
        chev.rotation.z = ca - Math.PI * 0.5;
        chev.userData.allowFloat = true;
        ringInnerPivot.add(chev);
    }
    chevGeo.dispose();

    // 5. Center Bullseye Hologram Core (`core_pivot` Standard Energy Core Node + Single Volumetric Halo)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['y', 'z'],
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const corePair = makeVolumetricShellPair('hoop_bullseye_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // 6. Optional Top Target Score Crest, Bottom Hover Stabilizer & Orbiting Bonus Shards
    if (L.hasScoreCrest) {
        const crestGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.crestW, L.crestH, L.crestD, 0.035 * L.R, { smoothness: 2.35 })
        );
        const crestMesh = markNamedPart(makeMesh('hoop_score_crest', crestGeo, matBezel));
        crestMesh.position.set(0, L.crestY, 0);
        crestMesh.userData.allowFloat = true;
        floatPivot.add(crestMesh);
        crestGeo.dispose();

        // Twin Structural Struts Bridging Crest into Main Bezel
        for (const xSign of [-1, 1]) {
            const strut = makeStrutBetween(
                `hoop_crest_strut_${xSign > 0 ? 'l' : 'r'}`,
                [xSign * 0.14 * L.R, L.rBezelOut - 0.04 * L.R, 0],
                [xSign * 0.14 * L.R, L.crestY - L.crestH * 0.42, 0],
                0.028 * L.R, matBrass, { embed: 0.025 * L.R, parent: floatPivot }
            );
            strut.userData.allowFloat = true;
        }

        // Front (+Z) & Back (-Z) High-Contrast Circular Target Score Decals
        const decalD = Math.min(L.crestW, L.crestH) * 0.84;
        const decalFront = mountSurfaceDecal('hoop_score_decal_front', crestMesh, decalScoreMat, [decalD, decalD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: floatPivot
        });
        if (decalFront) decalFront.userData.allowFloat = true;
        const decalBack = mountSurfaceDecal('hoop_score_decal_back', crestMesh, decalScoreMat, [decalD, decalD], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: floatPivot
        });
        if (decalBack) decalBack.userData.allowFloat = true;

        // Bottom Counterweight Hover-Gyro Pod
        const podGeo = makeLatheProfile([
            [0, -0.10 * L.R], [0.06 * L.R, -0.095 * L.R], [0.11 * L.R, -0.04 * L.R],
            [0.12 * L.R, 0.04 * L.R], [0.08 * L.R, 0.09 * L.R], [0, 0.09 * L.R]
        ], 18);
        const podMesh = markNamedPart(makeMesh('hoop_gyro_counterweight', podGeo, matBezel));
        podMesh.position.set(0, L.podY, 0);
        podMesh.userData.allowFloat = true;
        floatPivot.add(podMesh);
        podGeo.dispose();

        const podCoreGeo = makeLatheProfile([
            [0, -0.02 * L.R], [0.055 * L.R, -0.015 * L.R], [0.045 * L.R, 0.01 * L.R], [0, 0.012 * L.R]
        ], 14);
        const podGlow = makeMesh('hoop_gyro_hover_glow', podCoreGeo, matCoreSolid, false);
        podGlow.position.set(0, L.podY - 0.10 * L.R, 0);
        podGlow.userData.allowFloat = true;
        floatPivot.add(podGlow);
        podCoreGeo.dispose();

        for (const xSign of [-1, 1]) {
            const pStrut = makeStrutBetween(
                `hoop_gyro_strut_${xSign > 0 ? 'l' : 'r'}`,
                [xSign * 0.08 * L.R, -L.rBezelOut + 0.04 * L.R, 0],
                [xSign * 0.06 * L.R, L.podY + 0.05 * L.R, 0],
                0.024 * L.R, matBrass, { embed: 0.025 * L.R, parent: floatPivot }
            );
            pStrut.userData.allowFloat = true;
        }

        // 4 Orbiting Faceted Bonus Shards
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
        for (let s = 0; s < 4; s++) {
            const sa = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sh = makeMesh(`hoop_bonus_shard_${s + 1}`, shardGeo, matBrass);
            sh.position.set(Math.cos(sa) * L.rShardOrbit, Math.sin(sa) * L.rShardOrbit, (s % 2 === 0 ? 0.06 : -0.06) * L.R);
            sh.rotation.set(0.35, sa, 0.25);
            sh.userData.allowFloat = true;
            ringOuterPivot.add(sh);
        }
        shardGeo.dispose();
    }

    addSocket('vfx_origin', floatPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('top_mount', floatPivot, [0, L.hasScoreCrest ? L.crestY + L.crestH * 0.5 : L.rBezelOut, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hoop_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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