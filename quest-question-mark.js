// Asset: quest_question_mark | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier (quest_signifier) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'quest_question_mark',
    name: 'Quest Question Mark',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['quest_marker', 'rotary_rune', 'night_beacon'],
    sceneTags: ['quest', 'signifier', 'marker', 'rpg', 'vfx', 'floating', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quest_gold', options: ['quest_gold', 'daily_blue', 'turnin_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 8, step: 2 },
        hasAuraRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Turn-In Mark', values: { colorway: 'quest_gold', accentColor: '', scale: 1.0, shardCount: 4, hasAuraRing: true, nightMode: false } },
        compact_min: { label: 'Compact Silver Mark', values: { colorway: 'turnin_silver', accentColor: '', scale: 0.75, shardCount: 0, hasAuraRing: false, nightMode: false } },
        grand_max: { label: 'Grand Legendary Mark', values: { colorway: 'quest_gold', accentColor: '#FF9E2C', scale: 1.35, shardCount: 8, hasAuraRing: true, nightMode: false } },
        night_or_state: { label: 'Night Daily Beacon', values: { colorway: 'daily_blue', accentColor: '#00E5FF', scale: 1.05, shardCount: 6, hasAuraRing: true, nightMode: true } },
        alt_silhouette: { label: 'Minimal Daily Mark', values: { colorway: 'daily_blue', accentColor: '', scale: 1.15, shardCount: 6, hasAuraRing: false, nightMode: false } }
    },
    relatedAssets: ['quest_exclamation_mark', 'waypoint_beacon_pillar', 'golden_arcane_vortex_rune', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeTaperedTube, makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeShockwaveRingGeo, makeVfxAlphaGradient, makeVolumetricShellPair,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quest_gold', 'daily_blue', 'turnin_silver'], 'quest_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 0, 8, 4);
    const hasAuraRing = options.hasAuraRing !== undefined ? Boolean(options.hasAuraRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: scaleVal, shardCount, hasAuraRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        quest_gold: {
            body: '#F2B632',
            trim: '#D4A24C',
            bezel: '#2A231B',
            backing: '#181A20',
            glow: '#FFAA22',
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        daily_blue: {
            body: '#3282F6',
            trim: '#8FD3F4',
            bezel: '#1B2436',
            backing: '#141923',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E']
        },
        turnin_silver: {
            body: '#C2CDD8',
            trim: '#E6EEF5',
            bezel: '#2B313C',
            backing: '#181C24',
            glow: '#A8E6FF',
            ramp: ['#FFFFFF', '#D8F1FF', '#7A9BB8', '#263242']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quest_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = scaleVal;
    const L = strictLayout({
        S,
        rBacking: 0.64 * S,
        rRingInner: 0.34 * S,
        rRingOuter: 0.60 * S,
        dotY: 0.38 * S,
        rDot: 0.115 * S,
        rDotBezel: 0.132 * S,
        rHookBase: 0.094 * S,
        rShard: 0.072 * S,
        shardOrbitR: 0.52 * S
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.90, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matBezel = makeMat('mat_quest_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82, microTexture: true, microKind: 'metal'
    });
    const matBody = makeMat('mat_quest_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_quest_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCoreSolid = makeMat('mat_quest_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_quest_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_vfx_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerMaterialEffect(matRuneMask, {
        scrollUV: [0, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.3,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.32, 0],
        pulseHz: 1.5,
        pulseAmpRange: [0.75, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quest_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quest_body) matByName.mat_quest_body.color.set(p.body);
        if (matByName.mat_quest_trim) matByName.mat_quest_trim.color.set(p.trim);
        if (matByName.mat_quest_bezel) matByName.mat_quest_bezel.color.set(p.bezel);
        if (matByName.mat_vfx_backing) matByName.mat_vfx_backing.color.set(p.backing);
        for (const [mName, dInt, nInt] of [
            ['mat_quest_core', 0.90, 1.75],
            ['mat_quest_halo', 0.60, 1.35],
            ['mat_vfx_rune_mask', 0.78, 1.55],
            ['mat_vfx_glyph_mask', 0.72, 1.48]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Ground dark-backing plinth & metallic trim rim for daylight/snow readability
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking * 0.98, 0.012 * S],
        [L.rBacking * 0.88, 0.016 * S],
        [0, 0.012 * S]
    ], lodSeg(28, 16));
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const rimPts = [];
    const rimSeg = lodSeg(28, 16);
    for (let i = 0; i < rimSeg; i++) {
        const a = (i / rimSeg) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.rBacking * 0.95, 0.015 * S, Math.sin(a) * L.rBacking * 0.95]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.016 * S, rimSeg, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const rimMesh = markNamedPart(makeMesh('vfx_backing_rim', rimGeo, matBezel));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Counter-rotating rune/shard pivots
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    if (hasAuraRing) {
        const discGeo = new THREE.RingGeometry(L.rRingInner * 0.62, L.rRingOuter, lodSeg(28, 16));
        discGeo.rotateX(-Math.PI * 0.5);
        const discMesh = markNamedPart(makeMesh('vfx_ground_rune_disc', discGeo, matRuneMask, false));
        discMesh.userData.allowFloat = true;
        ringOuterPivot.add(discMesh);
        discGeo.dispose();

        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rRingInner * 0.86, L.rRingInner * 1.18, 0.10 * S, {
                arcDeg: 104, startDeg: a * 120, waveCount: 3
            });
            const arcMesh = makeMesh(`vfx_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    if (shardCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
        for (let i = 0; i < shardCount; i++) {
            const ang = (i / shardCount) * Math.PI * 2;
            const sh = makeMesh(`vfx_orbit_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matTrim : matBezel);
            sh.position.set(
                Math.cos(ang) * L.shardOrbitR,
                (0.24 + (i % 2) * 0.28) * S,
                Math.sin(ang) * L.shardOrbitR
            );
            sh.scale.set(0.75, 1.45, 0.75);
            sh.rotation.set(0.22, ang, 0.18);
            sh.userData.allowFloat = true;
            ringOuterPivot.add(sh);
        }
        shardGeo.dispose();
    }

    // Floating billboard/bobbing quest signifier pivot
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.dotY, 0], {
        role: 'billboard_y', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 16,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.06,
            bobHz: roleProfile.idleMotion.bobHz || 0.95
        }
    }));

    // Core pivot hosting the jeweled question-mark dot + single BLEND halo
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 1.3 }
    }));

    const dotGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDot, 1)));
    const dotPair = makeVolumetricShellPair('quest_dot_core', dotGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    dotPair.coreMesh.userData.allowFloat = true;
    dotPair.haloMesh.userData.allowFloat = true;
    corePivot.add(dotPair.group);
    dotGeo.dispose();

    const dotRingPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        dotRingPts.push([Math.cos(a) * L.rDotBezel, 0, Math.sin(a) * L.rDotBezel]);
    }
    const dotBezelGeo = makeTaperedTube(dotRingPts, 0.020 * S, 20, 8, { closed: true, profile: 'rect', squareness: 0.5, normalHint: [0, 1, 0] });
    const dotBezel = markNamedPart(makeMesh('quest_dot_bezel', dotBezelGeo, matBezel));
    dotBezel.userData.allowFloat = true;
    corePivot.add(dotBezel);
    dotBezelGeo.dispose();

    const prongGeo = makeRoundedBox(0.032 * S, 0.088 * S, 0.036 * S, 0.008 * S, 2);
    for (let p = 0; p < 4; p++) {
        const pa = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`quest_dot_prong_${p + 1}`, prongGeo, matTrim);
        prong.position.set(Math.cos(pa) * L.rDotBezel * 0.96, 0, Math.sin(pa) * L.rDotBezel * 0.96);
        prong.rotation.y = -pa;
        prong.userData.allowFloat = true;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    // Sculpted Question Mark (?) hook curve in floatPivot space (front faces +Z; -X viewer-left, +X viewer-right)
    const hookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.24 * S, 0.90 * S, 0),
        new THREE.Vector3(-0.26 * S, 1.07 * S, 0),
        new THREE.Vector3(-0.12 * S, 1.22 * S, 0),
        new THREE.Vector3(0.09 * S, 1.23 * S, 0),
        new THREE.Vector3(0.26 * S, 1.11 * S, 0),
        new THREE.Vector3(0.28 * S, 0.92 * S, 0),
        new THREE.Vector3(0.18 * S, 0.74 * S, 0),
        new THREE.Vector3(0.03 * S, 0.58 * S, 0),
        new THREE.Vector3(0.00 * S, 0.42 * S, 0),
        new THREE.Vector3(0.00 * S, 0.27 * S, 0)
    ]);

    const sampleCount = 24;
    const hookPts = [];
    const bodyRadii = [];
    const bezelRadii = [];
    const coreFrontPts = [];
    const coreBackPts = [];
    const coreRadii = [];

    for (let i = 0; i <= sampleCount; i++) {
        const t = i / sampleCount;
        const pt = hookCurve.getPoint(t);
        hookPts.push([pt.x, pt.y, pt.z]);
        const profileWeight = 0.86 + 0.24 * Math.sin(t * Math.PI * 0.85) - 0.16 * Math.pow(t, 2.2);
        const rB = L.rHookBase * profileWeight;
        bodyRadii.push(rB);
        bezelRadii.push(rB + 0.022 * S);

        if (i >= 2 && i <= sampleCount - 2) {
            const zHalf = rB * 0.78 - 0.003 * S;
            coreFrontPts.push([pt.x, pt.y, zHalf]);
            coreBackPts.push([pt.x, pt.y, -zHalf]);
            coreRadii.push(0.022 * S * (0.85 + 0.25 * Math.sin(t * Math.PI)));
        }
    }

    // Dark metallic outer bezel framing the ? hook (wider in XY, recessed in Z -> zero Z-fighting + daylight contrast)
    const hookBezelGeo = makeTaperedTube(hookPts, bezelRadii, lodSeg(32, 20), 10, {
        profile: 'rect', squareness: 0.48, aspect: 0.50, normalHint: [0, 0, 1], capEnds: true
    });
    const hookBezel = markNamedPart(makeMesh('quest_hook_bezel', hookBezelGeo, matBezel));
    hookBezel.userData.allowFloat = true;
    floatPivot.add(hookBezel);
    hookBezelGeo.dispose();

    // Primary golden/colored sculpted ? hook body
    const hookBodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, bodyRadii, lodSeg(36, 22), 12, {
        profile: 'rect', squareness: 0.42, aspect: 0.78, normalHint: [0, 0, 1], capEnds: true
    }), 0.10, 0.35);
    const hookBody = markNamedPart(makeMesh('quest_hook_body', hookBodyGeo, matBody));
    hookBody.userData.allowFloat = true;
    floatPivot.add(hookBody);
    hookBodyGeo.dispose();

    // Front & back glowing centerline energy spines (4-view polish including back_34)
    const coreFrontGeo = makeTaperedTube(coreFrontPts, coreRadii, lodSeg(26, 16), 8, { profile: 'round', capEnds: true });
    const coreFront = markNamedPart(makeMesh('quest_hook_core_front', coreFrontGeo, matCoreSolid, false));
    coreFront.userData.allowFloat = true;
    floatPivot.add(coreFront);
    coreFrontGeo.dispose();

    const coreBackGeo = makeTaperedTube(coreBackPts, coreRadii, lodSeg(26, 16), 8, { profile: 'round', capEnds: true });
    const coreBack = markNamedPart(makeMesh('quest_hook_core_back', coreBackGeo, matCoreSolid, false));
    coreBack.userData.allowFloat = true;
    floatPivot.add(coreBack);
    coreBackGeo.dispose();

    // Sculpted end caps & crown crest collar
    const curlTip = hookCurve.getPoint(0);
    const curlCapGeo = makeLatheProfile([
        [0, -0.025 * S],
        [0.095 * S, -0.025 * S],
        [0.106 * S, 0.005 * S],
        [0.088 * S, 0.032 * S],
        [0, 0.042 * S]
    ], 14);
    const curlCap = markNamedPart(makeMesh('quest_curl_cap', curlCapGeo, matTrim));
    curlCap.position.set(curlTip.x, curlTip.y, 0);
    curlCap.rotation.z = Math.PI;
    curlCap.userData.allowFloat = true;
    floatPivot.add(curlCap);
    curlCapGeo.dispose();

    const stemTip = hookCurve.getPoint(1);
    const ferruleGeo = makeLatheProfile([
        [0, -0.038 * S],
        [0.072 * S, -0.032 * S],
        [0.092 * S, 0.005 * S],
        [0.088 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 14);
    const stemFerrule = markNamedPart(makeMesh('quest_stem_ferrule', ferruleGeo, matTrim));
    stemFerrule.position.set(stemTip.x, stemTip.y, 0);
    stemFerrule.userData.allowFloat = true;
    floatPivot.add(stemFerrule);
    ferruleGeo.dispose();

    const crownPt = hookCurve.getPoint(0.28);
    const crownGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.195 * S, 0.022 * S, 2);
    const crownCrest = markNamedPart(makeMesh('quest_crown_crest', crownGeo, matTrim));
    crownCrest.position.set(crownPt.x, crownPt.y, 0);
    crownCrest.rotation.z = -0.08;
    crownCrest.userData.allowFloat = true;
    floatPivot.add(crownCrest);
    crownGeo.dispose();

    // Chunky brass rivets on front & back of the hook arch
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.022 * S, 0.012 * S],
        [0, 0.018 * S]
    ], 10);
    const rivetTs = [0.16, 0.56];
    for (let r = 0; r < rivetTs.length; r++) {
        const rp = hookCurve.getPoint(rivetTs[r]);
        const zSurf = L.rHookBase * 0.78;
        const rf = makeMesh(`quest_rivet_front_${r + 1}`, rivetGeo, matTrim);
        rf.position.set(rp.x, rp.y, zSurf - 0.004 * S);
        rf.rotation.x = Math.PI * 0.5;
        rf.userData.allowFloat = true;
        floatPivot.add(rf);

        const rb = makeMesh(`quest_rivet_back_${r + 1}`, rivetGeo, matTrim);
        rb.position.set(rp.x, rp.y, -zSurf + 0.004 * S);
        rb.rotation.x = -Math.PI * 0.5;
        rb.userData.allowFloat = true;
        floatPivot.add(rb);
    }
    rivetGeo.dispose();

    // Floating crown spark stars (structure detail when shards > 0)
    if (shardCount > 0) {
        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0));
        for (const [idx, sx] of [-0.38 * S, 0.40 * S].entries()) {
            const sp = makeMesh(`vfx_crown_spark_${idx === 0 ? 'l' : 'r'}`, sparkGeo, matCoreSolid, false);
            sp.position.set(sx, (idx === 0 ? 1.24 : 1.16) * S, (idx === 0 ? 0.06 : -0.06) * S);
            sp.scale.set(0.7, 1.5, 0.7);
            sp.rotation.z = idx === 0 ? 0.25 : -0.25;
            sp.userData.allowFloat = true;
            floatPivot.add(sp);
        }
        sparkGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.dotY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_quest_signifier', type: 'box', parentNode: animGroup, layer: 'prop' });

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