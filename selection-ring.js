// Asset: selection_ring | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Tactical ground unit selection ring with daylight dark-backing bezel, counter-rotating MASK rune arcs, and bobbing corner chevrons.
// Rig: rotary_mechanism (ring_outer_pivot, ring_inner_pivot, float_pivot) | glTF 2.0 zero-flicker MASK + single BLEND halo cap.

export const meta = {
    id: 'selection_ring',
    name: 'Tactical Selection Ring',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'unit_selection', 'night_beacon'],
    sceneTags: ['vfx', 'signifier', 'selection', 'ring', 'tactical', 'ground_rune', 'rts'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ally_cyan', options: ['ally_cyan', 'selected_gold', 'hostile_crimson', 'neutral_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.20 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasAuraCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ally Tactical Ring', values: { colorway: 'ally_cyan', accentColor: '', radius: 1.0, chevronCount: 4, hasAuraCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Unit Ring', values: { colorway: 'neutral_emerald', accentColor: '', radius: 0.65, chevronCount: 2, hasAuraCrown: false, nightMode: false } },
        grand_max: { label: 'Hero Command Ring', values: { colorway: 'selected_gold', accentColor: '', radius: 1.45, chevronCount: 6, hasAuraCrown: true, nightMode: false } },
        night_or_state: { label: 'Hostile Lock Night', values: { colorway: 'hostile_crimson', accentColor: '#FF3B6B', radius: 1.05, chevronCount: 4, hasAuraCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Flat Command Ring', values: { colorway: 'selected_gold', accentColor: '#FF9E2C', radius: 1.25, chevronCount: 6, hasAuraCrown: false, nightMode: false } }
    },
    relatedAssets: ['quest_exclamation_beacon', 'waypoint_beam_pillar', 'aoe_telegraph_ring', 'target_lock_reticle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeShockwaveRingGeo,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ally_cyan', 'selected_gold', 'hostile_crimson', 'neutral_emerald'], 'ally_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.65, 1.45, 1.0);
    const chevronCount = clampInt(options.chevronCount, 2, 6, 4);
    const hasAuraCrown = options.hasAuraCrown !== undefined ? Boolean(options.hasAuraCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, chevronCount, hasAuraCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ally_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00A8FF', '#0A2E5C'],
            glow: '#00E5FF', bezel: '#2C3542', trim: '#8FA4B8', backing: '#141922'
        },
        selected_gold: {
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808'],
            glow: '#FF9E2C', bezel: '#3A342B', trim: '#D4A24C', backing: '#1A1612'
        },
        hostile_crimson: {
            ramp: ['#FFF0E6', '#FF785A', '#D92638', '#3B0810'],
            glow: '#FF3B6B', bezel: '#38272C', trim: '#B85D68', backing: '#1B1115'
        },
        neutral_emerald: {
            ramp: ['#FFFFFF', '#A8FFCE', '#25C470', '#0B4226'],
            glow: '#2EE68A', bezel: '#263830', trim: '#7DB898', backing: '#111B16'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ally_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rBase: radius,
        rBackingIn: radius * 0.72,
        rBackingOut: radius * 1.06,
        rInnerIn: radius * 0.56,
        rInnerOut: radius * 0.68,
        rOuterDiscIn: radius * 0.74,
        rOuterDiscOut: radius * 1.01,
        rBracket: radius * 0.99,
        rChevron: radius * 0.90,
        rCrownIn: radius * 0.79,
        rCrownOut: radius * 0.95,
        backingH: 0.016,
        bezelH: 0.022,
        outerPivotY: 0.026,
        innerPivotY: 0.036,
        floatY: 0.14 + radius * 0.05,
        crownH: 0.16 + radius * 0.12,
        chevronCount,
        hasAuraCrown
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 256, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texAura = makeVfxAlphaGradient('stylized_flame', { size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_ring_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBezel = makeMat('mat_ring_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.85, microTexture: true, microKind: 'metal'
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRuneMask = makeMat('mat_ring_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ring_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAuraMask = makeMat('mat_ring_aura_mask', 'emissive_core', {
        color: '#FFFFFF', map: texAura, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_ring_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ring_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const eff = roleProfile.materialEffects || {};
    registerMaterialEffect(matRuneMask, { pulseHz: eff.pulseHz || 1.2, pulseAmpRange: [0.80, 1.22] });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.42, 0], pulseHz: 1.4, pulseAmpRange: [0.75, 1.28] });
    registerMaterialEffect(matAuraMask, { scrollUV: [0, -1.35], pulseHz: 1.6, pulseAmpRange: [0.72, 1.32] });
    registerMaterialEffect(matHaloBlend, { pulseHz: 1.1, pulseAmpRange: [0.78, 1.20] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ally_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ring_backing) matByName.mat_ring_backing.color.set(p.backing);
        if (matByName.mat_ring_bezel) matByName.mat_ring_bezel.color.set(p.bezel);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_ring_halo_blend) matByName.mat_ring_halo_blend.color.set(g);
        for (const [mName, dInt, nInt] of [
            ['mat_ring_rune_mask', 0.85, 1.65],
            ['mat_ring_glyph_mask', 0.80, 1.55],
            ['mat_ring_aura_mask', 0.72, 1.45],
            ['mat_ring_core_solid', 0.92, 1.75],
            ['mat_ring_halo_blend', 0.60, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary: Daylight dark-backing annular plinth & inner machined bezel (open center for unit feet)
    const backingGeo = makeLatheProfile([
        [L.rBackingIn, 0.0],
        [L.rBackingOut, 0.0],
        [L.rBackingOut, L.backingH * 0.65],
        [L.rBackingOut - 0.025 * L.rBase, L.backingH],
        [L.rBackingIn + 0.020 * L.rBase, L.backingH],
        [L.rBackingIn, L.backingH * 0.65],
        [L.rBackingIn, 0.0]
    ], 36);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const innerBezelGeo = makeLatheProfile([
        [L.rInnerIn, 0.004],
        [L.rInnerOut, 0.004],
        [L.rInnerOut, L.bezelH * 0.75],
        [L.rInnerOut - 0.014 * L.rBase, L.bezelH],
        [L.rInnerIn + 0.014 * L.rBase, L.bezelH],
        [L.rInnerIn, L.bezelH * 0.75],
        [L.rInnerIn, 0.004]
    ], 32);
    const innerBezel = markNamedPart(makeMesh('vfx_inner_bezel', innerBezelGeo, matBezel));
    animGroup.add(innerBezel);
    innerBezelGeo.dispose();

    // Secondary: Static diagonal stabilizer lugs on backing ring & +Z forward facing indicator arrow
    const lugGeo = makeRoundedBox(0.11 * L.rBase, 0.024, 0.14 * L.rBase, 0.008 * L.rBase, { segments: 2, smoothness: 2.2 });
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`vfx_bezel_lug_${k + 1}`, lugGeo, matBezel);
        lug.position.set(Math.sin(ang) * (L.rBackingOut - 0.03 * L.rBase), 0.014, Math.cos(ang) * (L.rBackingOut - 0.03 * L.rBase));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const arrowW = 0.14 * L.rBase;
    const arrowLen = 0.20 * L.rBase;
    const arrowBaseGeo = makeBeveledExtrude([
        [0, arrowLen],
        [arrowW, -arrowLen * 0.35],
        [0, -arrowLen * 0.05],
        [-arrowW, -arrowLen * 0.35]
    ], 0.022, 0.004, { axis: 'y', bevelSegments: 2 });
    const arrowBase = markNamedPart(makeMesh('vfx_north_arrow_base', arrowBaseGeo, matBezel));
    arrowBase.position.set(0, 0.013, L.rBackingOut + arrowLen * 0.18);
    animGroup.add(arrowBase);
    arrowBaseGeo.dispose();

    const arrowGlowGeo = makeBeveledExtrude([
        [0, arrowLen * 0.64],
        [arrowW * 0.58, -arrowLen * 0.16],
        [0, 0.0],
        [-arrowW * 0.58, -arrowLen * 0.16]
    ], 0.010, 0.002, { axis: 'y', bevelSegments: 1 });
    const arrowGlow = markNamedPart(makeMesh('vfx_north_arrow_glow', arrowGlowGeo, matCoreSolid, false));
    arrowGlow.position.set(0, 0.028, L.rBackingOut + arrowLen * 0.20);
    animGroup.add(arrowGlow);
    arrowGlowGeo.dispose();

    // Rotary Rig 1: Outer counter-clockwise tactical rune disc + sculpted metallic brackets & rivets
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.outerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerDiscGeo = new THREE.RingGeometry(L.rOuterDiscIn, L.rOuterDiscOut, 40);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = markNamedPart(makeMesh('vfx_outer_rune_disc', outerDiscGeo, matRuneMask, false));
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const brW = 0.095 * L.rBase;
    const brD = 0.075 * L.rBase;
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-brW, -brD * 0.5],
        [brW, -brD * 0.5],
        [brW * 0.72, brD * 0.5],
        [-brW * 0.72, brD * 0.5]
    ], 0.022, 0.004, { axis: 'y', bevelSegments: 2 }));
    const rivetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * L.rBase, 0.022 * L.rBase, 0.012, 6)));

    for (let i = 0; i < L.chevronCount; i++) {
        const ang = (i / L.chevronCount) * Math.PI * 2 + Math.PI / L.chevronCount;
        const br = makeMesh(`vfx_outer_bracket_${i + 1}`, bracketGeo, matBezel);
        br.position.set(Math.sin(ang) * L.rBracket, 0.008, Math.cos(ang) * L.rBracket);
        br.rotation.y = ang;
        br.userData.allowFloat = true;
        ringOuterPivot.add(br);

        const rv = makeMesh(`vfx_outer_rivet_${i + 1}`, rivetGeo, matTrim);
        rv.position.set(Math.sin(ang) * L.rBracket, 0.024, Math.cos(ang) * L.rBracket);
        rv.rotation.y = ang;
        rv.userData.allowFloat = true;
        ringOuterPivot.add(rv);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Rotary Rig 2: Inner counter-rotating sector-split glyph arcs + optional rising aura crown
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.75 }
    }));

    for (let a = 0; a < 4; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInnerIn * 1.02, L.rInnerOut * 1.08, 0.045 * L.rBase, {
            arcDeg: 72, startDeg: a * 90 + 9, waveCount: 2, waveAmp: 0.012 * L.rBase
        });
        const arcMesh = makeMesh(`vfx_inner_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    if (L.hasAuraCrown) {
        for (let c = 0; c < 3; c++) {
            const crownGeo = makeShockwaveRingGeo(L.rCrownIn, L.rCrownOut, L.crownH, {
                arcDeg: 96, startDeg: c * 120 + 12, waveCount: 3, waveAmp: 0.032 * L.rBase
            });
            const crownMesh = makeMesh(`vfx_crown_arc_${c + 1}`, crownGeo, matAuraMask, false);
            crownMesh.position.set(0, 0.012, 0);
            crownMesh.userData.allowFloat = true;
            ringInnerPivot.add(crownMesh);
            crownGeo.dispose();
        }

        // Single BLEND volumetric halo cap (max 1 BLEND mesh for zero glTF sort popping)
        const haloGeo = makeShockwaveRingGeo(L.rOuterDiscIn * 1.02, L.rOuterDiscOut * 1.03, 0.065 * L.rBase, {
            arcDeg: 360, waveCount: 4, waveAmp: 0.008 * L.rBase
        });
        const haloMesh = markNamedPart(makeMesh('vfx_halo_ring', haloGeo, matHaloBlend, false));
        haloMesh.position.set(0, 0.018, 0);
        haloMesh.userData.allowFloat = true;
        ringInnerPivot.add(haloMesh);
        haloGeo.dispose();
    }

    // Prismatic Rig 3: Floating inward-pointing tactical chevrons & luminous crystal pips
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.floatY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.06, 0.06] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.045, bobHz: 0.95 }
    }));

    const chW = 0.085 * L.rBase;
    const chL = 0.115 * L.rBase;
    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -chL * 0.65],
        [chW, chL * 0.45],
        [chW * 0.48, chL * 0.45],
        [0, -chL * 0.08],
        [-chW * 0.48, chL * 0.45],
        [-chW, chL * 0.45]
    ], 0.026 * L.rBase, 0.004 * L.rBase, { axis: 'y', bevelSegments: 2 }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * L.rBase, 0)));

    for (let i = 0; i < L.chevronCount; i++) {
        const ang = (i / L.chevronCount) * Math.PI * 2 + Math.PI / L.chevronCount;
        const chev = makeMesh(`vfx_float_chevron_${i + 1}`, chevGeo, matTrim);
        chev.position.set(Math.sin(ang) * L.rChevron, 0, Math.cos(ang) * L.rChevron);
        chev.rotation.y = ang;
        chev.userData.allowFloat = true;
        floatPivot.add(chev);

        const gem = makeMesh(`vfx_float_gem_${i + 1}`, gemGeo, matCoreSolid, false);
        gem.position.set(Math.sin(ang) * (L.rChevron + 0.015 * L.rBase), 0.026 * L.rBase, Math.cos(ang) * (L.rChevron + 0.015 * L.rBase));
        gem.rotation.set(0.3, ang, 0.2);
        gem.userData.allowFloat = true;
        floatPivot.add(gem);
    }
    chevGeo.dispose();
    gemGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, 0.04, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_selection_ring_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}