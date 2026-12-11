// Asset: floating_exclamation_mark | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (quest_signifier) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'floating_exclamation_mark',
    name: 'Floating Exclamation Mark',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['quest_marker', 'rotary_rune', 'night_beacon'],
    sceneTags: ['quest', 'exclamation', 'marker', 'signifier', 'alert', 'vfx', 'rpg'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quest_gold', options: ['quest_gold', 'alert_crimson', 'side_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasHaloCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Main Quest Gold', values: { colorway: 'quest_gold', accentColor: '', scale: 1.0, shardCount: 6, hasHaloCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Side Marker', values: { colorway: 'side_cyan', accentColor: '', scale: 0.75, shardCount: 4, hasHaloCrown: false, nightMode: false } },
        grand_max: { label: 'Grand Boss Alert', values: { colorway: 'alert_crimson', accentColor: '', scale: 1.35, shardCount: 8, hasHaloCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Quest Beacon', values: { colorway: 'quest_gold', accentColor: '#FFCC33', scale: 1.05, shardCount: 6, hasHaloCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Crimson Alert Spire', values: { colorway: 'alert_crimson', accentColor: '#FF3B5C', scale: 1.15, shardCount: 8, hasHaloCrown: false, nightMode: false } }
    },
    relatedAssets: ['floating_question_mark', 'waypoint_beacon_pillar', 'quest_objective_ring', 'danger_warning_chevron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeFaceted, bakeConvexEdgeHighlight,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quest_gold', 'alert_crimson', 'side_cyan'], 'quest_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasHaloCrown = options.hasHaloCrown !== undefined ? Boolean(options.hasHaloCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, shardCount, hasHaloCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        quest_gold: {
            body: '#F5B82E', bezel: '#252A36', trim: '#D4A24C', stone: '#3E3A34',
            glow: '#FFCC33', ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        alert_crimson: {
            body: '#E63950', bezel: '#22252E', trim: '#B8C4D0', stone: '#3A2B32',
            glow: '#FF3B5C', ramp: ['#FFF0E6', '#FF7866', '#D91E36', '#3B0812']
        },
        side_cyan: {
            body: '#22B8E6', bezel: '#1E2636', trim: '#B8C4D0', stone: '#2F3B4C',
            glow: '#00E5FF', ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#12154A']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quest_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = scaleVal;

    const L = strictLayout({
        S,
        rRingInner: 0.36 * S,
        rRingOuter: 0.64 * S,
        coreY: 0.76 * S,
        dotLocalY: -0.34 * S,
        rDot: 0.135 * S,
        stemBotY: -0.09 * S,
        stemTopY: 0.68 * S,
        stemTopW: 0.34 * S,
        stemTopD: 0.22 * S,
        stemBotW: 0.15 * S,
        stemBotD: 0.13 * S,
        rHalo: 0.32 * S,
        spinRpmOuter: roleProfile.idleMotion?.spinRpm || 14,
        bobAmp: roleProfile.idleMotion?.bobAmpMeters || 0.06,
        bobHz: roleProfile.idleMotion?.bobHz || 0.95
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.90, metalness: 0.04, aoMode: 'cool'
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06
    });
    const matBezelDark = makeMat('mat_bezel_dark', 'metal_hardware', {
        color: pal.bezel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.84
    });
    const matTrimMetal = makeMat('mat_trim_metal', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88
    });
    const matMarkBody = makeMat('mat_mark_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.10, aoMode: 'warm',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerMaterialEffect(matRuneMask, { pulseHz: 1.1, pulseAmpRange: [0.80, 1.25] });
    registerMaterialEffect(matGlyphMask, { scrollUV: [0.35, 0], pulseHz: 1.45, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quest_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mark_body) matByName.mat_mark_body.color.set(p.body);
        if (matByName.mat_bezel_dark) matByName.mat_bezel_dark.color.set(p.bezel);
        if (matByName.mat_trim_metal) matByName.mat_trim_metal.color.set(p.trim);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        for (const [mName, dInt, nInt] of [
            ['mat_mark_body', 0.10, 0.28],
            ['mat_vfx_rune_mask', 0.80, 1.60],
            ['mat_vfx_glyph_mask', 0.72, 1.50],
            ['mat_vfx_core_solid', 0.95, 1.80],
            ['mat_vfx_halo_blend', 0.62, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0], [L.rRingOuter * 1.05, 0], [L.rRingOuter * 1.05, 0.012],
        [L.rRingInner * 0.55, 0.014], [0, 0.010]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.022, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinRpmOuter, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner * 0.70, L.rRingOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const sh = makeMesh(`vfx_orbit_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(
            Math.cos(ang) * L.rRingOuter * 0.88,
            0.14 * S + (i % 2) * 0.12 * S,
            Math.sin(ang) * L.rRingOuter * 0.88
        );
        sh.rotation.set(0.24, ang, 0.16);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.18 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));
    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.82, L.rRingInner * 1.08, 0.10 * S, {
            arcDeg: 102, startDeg: a * 120, waveCount: 3
        });
        const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
        arcMesh.userData.allowFloat = true;
        ringInnerPivot.add(arcMesh);
        arcGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: L.bobAmp, bobHz: L.bobHz }
    }));
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const squirclePts = [];
    const sqSeg = 16;
    for (let i = 0; i < sqSeg; i++) {
        const th = (i / sqSeg) * Math.PI * 2;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const px = Math.sign(c) * Math.pow(Math.abs(c), 0.72);
        const py = Math.sign(s) * Math.pow(Math.abs(s), 0.72);
        squirclePts.push([px, py]);
    }

    const stemPath = [
        [0, L.stemBotY, 0],
        [0, L.stemBotY + 0.25 * (L.stemTopY - L.stemBotY), 0],
        [0, L.stemBotY + 0.65 * (L.stemTopY - L.stemBotY), 0],
        [0, L.stemTopY, 0]
    ];
    const stemStations = [
        { t: 0.00, profile: squirclePts, scaleX: 0.042 * S, scaleY: 0.036 * S },
        { t: 0.10, profile: squirclePts, scaleX: L.stemBotW * 0.50, scaleY: L.stemBotD * 0.50 },
        { t: 0.52, profile: squirclePts, scaleX: 0.125 * S, scaleY: 0.092 * S },
        { t: 0.86, profile: squirclePts, scaleX: L.stemTopW * 0.50, scaleY: L.stemTopD * 0.50 },
        { t: 0.95, profile: squirclePts, scaleX: L.stemTopW * 0.42, scaleY: L.stemTopD * 0.42 },
        { t: 1.00, profile: squirclePts, scaleX: 0.055 * S, scaleY: 0.045 * S }
    ];
    const stemGeo = makeLoftSurface(stemPath, stemStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const stemMesh = markNamedPart(makeMesh('mark_stem_body', stemGeo, matMarkBody));
    stemMesh.userData.allowFloat = true;
    corePivot.add(stemMesh);
    stemGeo.dispose();

    const bezelTopGeo = makeRoundedBox(L.stemTopW * 1.10, 0.072 * S, L.stemTopD * 1.16, 0.022 * S, { smoothness: 2.3 });
    const bezelTop = markNamedPart(makeMesh('mark_stem_bezel_top', bezelTopGeo, matBezelDark));
    bezelTop.position.set(0, L.stemTopY - 0.11 * S, 0);
    bezelTop.userData.allowFloat = true;
    corePivot.add(bezelTop);
    bezelTopGeo.dispose();

    const bezelBotGeo = makeRoundedBox(L.stemBotW * 1.24, 0.064 * S, L.stemBotD * 1.24, 0.018 * S, { smoothness: 2.3 });
    const bezelBot = markNamedPart(makeMesh('mark_stem_bezel_bot', bezelBotGeo, matBezelDark));
    bezelBot.position.set(0, L.stemBotY + 0.095 * S, 0);
    bezelBot.userData.allowFloat = true;
    corePivot.add(bezelBot);
    bezelBotGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const railPts = [
            [sgn * L.stemBotW * 0.54, L.stemBotY + 0.09 * S, 0],
            [sgn * 0.132 * S, L.stemBotY + 0.39 * S, 0],
            [sgn * L.stemTopW * 0.53, L.stemTopY - 0.11 * S, 0]
        ];
        const railGeo = makeTaperedTube(railPts, [0.024 * S, 0.028 * S, 0.032 * S], 10, 8, { profile: 'round' });
        const railMesh = makeMesh(`mark_stem_spine_${idx === 0 ? 'r' : 'l'}`, railGeo, matBezelDark);
        railMesh.userData.allowFloat = true;
        corePivot.add(railMesh);
        railGeo.dispose();
    }

    const inlayGeo = makeRoundedBox(0.068 * S, 0.36 * S, 0.026 * S, 0.010 * S, {
        smoothness: 2.2, taper: 1.38, taperAnchor: 'bottom'
    });
    for (const [idx, sgnZ] of [1, -1].entries()) {
        const inlay = makeMesh(`mark_stem_inlay_${idx === 0 ? 'f' : 'b'}`, inlayGeo, matCoreSolid, false);
        inlay.position.set(0, L.stemBotY + 0.39 * S, sgnZ * 0.096 * S);
        inlay.rotation.x = sgnZ * -0.055;
        inlay.userData.allowFloat = true;
        corePivot.add(inlay);
    }
    inlayGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crownGem = markNamedPart(makeMesh('mark_crown_gem', crownGemGeo, matTrimMetal));
    crownGem.position.set(0, L.stemTopY + 0.042 * S, 0);
    crownGem.scale.set(0.95, 1.35, 0.95);
    crownGem.userData.allowFloat = true;
    corePivot.add(crownGem);
    crownGemGeo.dispose();

    const rivetGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.010 * S], [0.014 * S, 0.018 * S], [0, 0.020 * S]
    ], 10);
    const rivetPositions = [
        [-L.stemTopW * 0.34, L.stemTopY - 0.11 * S, L.stemTopD * 0.58, Math.PI * 0.5],
        [L.stemTopW * 0.34, L.stemTopY - 0.11 * S, L.stemTopD * 0.58, Math.PI * 0.5],
        [-L.stemTopW * 0.34, L.stemTopY - 0.11 * S, -L.stemTopD * 0.58, -Math.PI * 0.5],
        [L.stemTopW * 0.34, L.stemTopY - 0.11 * S, -L.stemTopD * 0.58, -Math.PI * 0.5]
    ];
    for (let r = 0; r < rivetPositions.length; r++) {
        const [rx, ry, rz, rotX] = rivetPositions[r];
        const riv = makeMesh(`mark_rivet_${r + 1}`, rivetGeo, matTrimMetal);
        riv.position.set(rx, ry, rz);
        riv.rotation.x = rotX;
        riv.userData.allowFloat = true;
        corePivot.add(riv);
    }
    rivetGeo.dispose();

    const dotGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rDot, 1));
    const dotPair = makeVolumetricShellPair('vfx_dot_core', dotGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    dotPair.group.position.set(0, L.dotLocalY, 0);
    dotPair.coreMesh.userData.allowFloat = true;
    dotPair.haloMesh.userData.allowFloat = true;
    corePivot.add(dotPair.group);
    dotGeo.dispose();

    const gimbalGeo = makeLatheProfile([
        [L.rDot * 1.06, -0.022 * S], [L.rDot * 1.24, -0.016 * S], [L.rDot * 1.26, 0],
        [L.rDot * 1.24, 0.016 * S], [L.rDot * 1.06, 0.022 * S], [L.rDot * 1.06, -0.022 * S]
    ], 20);
    const dotGimbal = markNamedPart(makeMesh('mark_dot_gimbal', gimbalGeo, matBezelDark));
    dotGimbal.position.set(0, L.dotLocalY, 0);
    dotGimbal.rotation.set(0.26, 0, -0.16);
    dotGimbal.userData.allowFloat = true;
    corePivot.add(dotGimbal);
    gimbalGeo.dispose();

    const prongGeo = makeRoundedBox(0.036 * S, 0.062 * S, 0.036 * S, 0.008 * S, { smoothness: 2.2 });
    for (let p = 0; p < 4; p++) {
        const pa = (p / 4) * Math.PI * 2;
        const prong = makeMesh(`mark_dot_prong_${p + 1}`, prongGeo, matTrimMetal);
        prong.position.set(Math.cos(pa) * L.rDot * 1.18, 0, Math.sin(pa) * L.rDot * 1.18);
        prong.userData.allowFloat = true;
        dotGimbal.add(prong);
    }
    prongGeo.dispose();

    if (hasHaloCrown) {
        const haloGeo = makeLatheProfile([
            [L.rHalo * 0.90, -0.018 * S], [L.rHalo * 1.04, -0.014 * S], [L.rHalo * 1.06, 0],
            [L.rHalo * 1.04, 0.014 * S], [L.rHalo * 0.90, 0.018 * S], [L.rHalo * 0.90, -0.018 * S]
        ], 24);
        const haloMesh = markNamedPart(makeMesh('mark_halo_ring', haloGeo, matBezelDark));
        haloMesh.position.set(0, L.stemTopY - 0.16 * S, -0.03 * S);
        haloMesh.rotation.x = Math.PI * 0.5;
        haloMesh.userData.allowFloat = true;
        corePivot.add(haloMesh);
        haloGeo.dispose();

        const rayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
        const rayAngles = [-1.05, -0.38, 0.38, 1.05];
        for (let k = 0; k < rayAngles.length; k++) {
            const ra = rayAngles[k];
            const ray = makeMesh(`mark_star_ray_${k + 1}`, rayGeo, matCoreSolid, false);
            ray.position.set(
                Math.sin(ra) * L.rHalo * 1.18,
                L.stemTopY - 0.16 * S + Math.cos(ra) * L.rHalo * 1.18,
                -0.03 * S
            );
            ray.rotation.z = -ra;
            ray.scale.set(0.65, 2.0, 0.65);
            ray.userData.allowFloat = true;
            corePivot.add(ray);
        }
        rayGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}