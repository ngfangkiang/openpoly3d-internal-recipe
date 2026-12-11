// Asset: quest_exclamation_mark | Pack: world_signifier_pack | OpenPoly3D V1.0 Recipe
// Iconic 3D RPG quest exclamation signifier with dark daylight bezel, counter-rotating runes, and bobbing diamond core.

export const meta = {
    id: 'quest_exclamation_mark',
    name: 'Quest Exclamation Mark',
    pack: 'world_signifier_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['quest_marker', 'world_signifier', 'rotary_rune', 'night_beacon'],
    sceneTags: ['quest', 'exclamation', 'marker', 'signifier', 'rpg', 'vfx', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'main_quest_gold', options: ['main_quest_gold', 'side_quest_cyan', 'urgent_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasHaloRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Main Quest Gold', values: { colorway: 'main_quest_gold', accentColor: '', radius: 1.0, shardCount: 4, hasHaloRings: true, nightMode: false } },
        compact_min: { label: 'Minimal Side Marker', values: { colorway: 'side_quest_cyan', accentColor: '', radius: 0.75, shardCount: 0, hasHaloRings: false, nightMode: false } },
        grand_max: { label: 'Grand Urgent Alert', values: { colorway: 'urgent_crimson', accentColor: '', radius: 1.35, shardCount: 6, hasHaloRings: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Glow', values: { colorway: 'main_quest_gold', accentColor: '#FF9E2C', radius: 1.05, shardCount: 4, hasHaloRings: true, nightMode: true } },
        alt_silhouette: { label: 'Orbiting Shard Signifier', values: { colorway: 'side_quest_cyan', accentColor: '#00E5FF', radius: 1.20, shardCount: 6, hasHaloRings: false, nightMode: false } }
    },
    relatedAssets: ['quest_question_mark', 'waypoint_beacon_pillar', 'objective_compass_arrow', 'boss_danger_skull_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['main_quest_gold', 'side_quest_cyan', 'urgent_crimson'], 'main_quest_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.75, 1.35, 1.0);
    const shardCount = clampInt(options.shardCount, 0, 6, 4);
    const hasHaloRings = options.hasHaloRings !== undefined ? Boolean(options.hasHaloRings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, shardCount, hasHaloRings, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        main_quest_gold: {
            primary: '#F2B63D',
            trim: '#FFF0C2',
            bezel: '#2A2520',
            backing: '#1B1A1E',
            glow: '#FF9E2C',
            ramp: ['#FFFFFF', '#FFF2A6', '#F2A93B', '#5C3808']
        },
        side_quest_cyan: {
            primary: '#35A8E8',
            trim: '#D9F4FF',
            bezel: '#1D2938',
            backing: '#141B24',
            glow: '#00E5FF',
            ramp: ['#FFFFFF', '#99F6FF', '#0077FF', '#1A0B4E']
        },
        urgent_crimson: {
            primary: '#DF3F52',
            trim: '#FFD8CC',
            bezel: '#2C1B22',
            backing: '#1C1419',
            glow: '#FF3B6B',
            ramp: ['#FFF0E6', '#FF6B4A', '#B81D24', '#2B080D']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.main_quest_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: radius,
        rOuter: 0.62 * radius,
        rInner: 0.34 * radius,
        floatBaseY: 0.44 * radius,
        rDot: 0.145 * radius,
        barGapY: 0.24 * radius,
        barH: 0.78 * radius,
        barWTop: 0.21 * radius,
        barWBot: 0.105 * radius,
        barD: 0.16 * radius,
        barLocalY: 0.63 * radius,
        barWorldY: 1.07 * radius,
        rHalo: 0.48 * radius,
        rShard: 0.058 * radius
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_signifier_backing', 'stone_mineral', {
        color: pal.backing, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matBezel = makeMat('mat_signifier_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matPrimary = makeMat('mat_signifier_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.72, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_signifier_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.45
    });
    const matCoreSolid = makeMat('mat_signifier_core', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_signifier_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.60,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.60, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_signifier_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_signifier_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matGroundDecal = makeCanvasDecal('mat_signifier_ground_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181A22';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const rr = i % 2 === 0 ? w * 0.24 : w * 0.095;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.15 });

    registerMaterialEffect(matRuneMask, {
        scrollUV: [0, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.78, 1.28]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.35, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.5,
        pulseAmpRange: [0.75, 1.32]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.main_quest_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_signifier_backing) matByName.mat_signifier_backing.color.set(p.backing);
        if (matByName.mat_signifier_bezel) matByName.mat_signifier_bezel.color.set(p.bezel);
        if (matByName.mat_signifier_primary) matByName.mat_signifier_primary.color.set(p.primary);
        if (matByName.mat_signifier_trim) matByName.mat_signifier_trim.color.set(p.trim);
        for (const [mName, dInt, nInt] of [
            ['mat_signifier_core', 0.90, 1.75],
            ['mat_signifier_halo', 0.60, 1.25],
            ['mat_signifier_rune_mask', 0.80, 1.55],
            ['mat_signifier_glyph_mask', 0.75, 1.50]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // 1. Daylight-Readable Stepped Ground Backing & Cardinal Chevrons
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rOuter * 1.04, 0],
        [L.rOuter * 1.04, 0.014],
        [L.rOuter * 0.98, 0.018],
        [L.rInner * 0.94, 0.018],
        [L.rInner * 0.88, 0.026],
        [0, 0.026]
    ], 28);
    const backingMesh = markNamedPart(makeMesh('signifier_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    mountSurfaceDecal('signifier_ground_emblem', backingMesh, matGroundDecal, [L.rInner * 1.48, L.rInner * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const chevronPts = [
        [-0.075 * L.S, -0.055 * L.S],
        [0.075 * L.S, -0.055 * L.S],
        [0.0, 0.065 * L.S]
    ];
    const chevronGeo = makeBeveledExtrude(chevronPts, 0.024 * L.S, 0.006 * L.S, {
        axis: 'y', cornerRadius: 0.010 * L.S, cornerSegments: 2, bevelSegments: 2
    });
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2;
        const chev = makeMesh(`signifier_ground_chevron_${c + 1}`, chevronGeo, matBezel);
        chev.position.set(Math.sin(ang) * L.rOuter * 0.95, 0.022 * L.S, Math.cos(ang) * L.rOuter * 0.95);
        chev.rotation.y = ang + Math.PI;
        animGroup.add(chev);
    }
    chevronGeo.dispose();

    // 2. Counter-Rotating Ground Rune Ring
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.026, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const runeDiscGeo = new THREE.RingGeometry(L.rInner * 0.96, L.rOuter * 0.92, 28);
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDisc = makeMesh('signifier_ground_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringOuterPivot.add(runeDisc);
    runeDiscGeo.dispose();

    // 3. Floating Exclamation Mark Assembly (Y-Bobbing Prismatic Slide)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.floatBaseY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion.spinRpm || 16,
            spinAxis: 'y',
            bobAmpMeters: roleProfile.idleMotion.bobAmpMeters || 0.06,
            bobHz: roleProfile.idleMotion.bobHz || 0.9
        }
    }));

    // 3A. Lower Diamond Dot Core (Single Volumetric Shell Pair + Dark Metal Bezel)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dotCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDot, 0)));
    const dotShellPair = makeVolumetricShellPair('signifier_dot_crystal', dotCrystalGeo, matCoreSolid, matHaloBlend, { coreScale: 0.74 });
    dotShellPair.coreMesh.userData.allowFloat = true;
    dotShellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(dotShellPair.group);
    dotCrystalGeo.dispose();

    const dotCollarGeo = makeLatheProfile([
        [L.rDot * 0.78, -0.028 * L.S],
        [L.rDot * 1.14, -0.022 * L.S],
        [L.rDot * 1.18, 0],
        [L.rDot * 1.14, 0.022 * L.S],
        [L.rDot * 0.78, 0.028 * L.S]
    ], 8);
    const dotBezel = markNamedPart(makeMesh('signifier_dot_bezel', dotCollarGeo, matBezel));
    dotBezel.userData.allowFloat = true;
    floatPivot.add(dotBezel);
    dotCollarGeo.dispose();

    const dotCapGeo = makeLatheProfile([
        [0, 0],
        [L.rDot * 0.56, 0],
        [L.rDot * 0.36, 0.036 * L.S],
        [0, 0.052 * L.S]
    ], 8);
    const dotCapTop = makeMesh('signifier_dot_cap_top', dotCapGeo, matTrim);
    dotCapTop.position.set(0, L.rDot * 0.74, 0);
    dotCapTop.userData.allowFloat = true;
    floatPivot.add(dotCapTop);

    const dotCapBot = makeMesh('signifier_dot_cap_bot', dotCapGeo, matTrim);
    dotCapBot.position.set(0, -L.rDot * 0.74, 0);
    dotCapBot.rotation.x = Math.PI;
    dotCapBot.userData.allowFloat = true;
    floatPivot.add(dotCapBot);
    dotCapGeo.dispose();

    // 3B. Upper Sculpted Exclamation Bar (Dark Metal Outer Bezel + Gilded Core Plate + Front/Back Gems)
    const halfBarH = L.barH * 0.5;
    const bezelPts = [
        [-L.barWBot, -halfBarH],
        [L.barWBot, -halfBarH],
        [L.barWTop, halfBarH * 0.74],
        [L.barWTop * 0.66, halfBarH],
        [-L.barWTop * 0.66, halfBarH],
        [-L.barWTop, halfBarH * 0.74]
    ];
    const barBezelGeo = makeBeveledExtrude(bezelPts, L.barD, 0.020 * L.S, {
        axis: 'z', cornerRadius: 0.042 * L.S, cornerSegments: 4, bevelSegments: 3
    });
    const barBezel = markNamedPart(makeMesh('signifier_bar_bezel', barBezelGeo, matBezel));
    barBezel.position.set(0, L.barLocalY, 0);
    barBezel.userData.allowFloat = true;
    floatPivot.add(barBezel);
    barBezelGeo.dispose();

    const inset = 0.028 * L.S;
    const platePts = [
        [-(L.barWBot - inset * 0.85), -(halfBarH - inset)],
        [L.barWBot - inset * 0.85, -(halfBarH - inset)],
        [L.barWTop - inset, (halfBarH - inset) * 0.74],
        [(L.barWTop - inset) * 0.66, halfBarH - inset],
        [-(L.barWTop - inset) * 0.66, halfBarH - inset],
        [-(L.barWTop - inset), (halfBarH - inset) * 0.74]
    ];
    const barPlateGeo = makeBeveledExtrude(platePts, L.barD + 0.024 * L.S, 0.018 * L.S, {
        axis: 'z', cornerRadius: 0.032 * L.S, cornerSegments: 4, bevelSegments: 2
    });
    const barPlate = markNamedPart(makeMesh('signifier_bar_core_plate', barPlateGeo, matPrimary));
    barPlate.position.set(0, L.barLocalY, 0);
    barPlate.userData.allowFloat = true;
    floatPivot.add(barPlate);
    barPlateGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * L.S, 0)));
    gemGeo.scale(0.85, 1.55, 0.42);
    const gemZ = L.barD * 0.5 + 0.018 * L.S;
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const gem = makeMesh(`signifier_bar_gem_${sideTag}`, gemGeo, matCoreSolid, false);
        gem.position.set(0, L.barLocalY + 0.08 * L.S, sgn * gemZ);
        gem.userData.allowFloat = true;
        floatPivot.add(gem);
    }
    gemGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.barWBot * 1.18, 0],
        [L.barWBot * 1.28, 0.036 * L.S],
        [L.barWBot * 1.08, 0.072 * L.S],
        [0, 0.072 * L.S]
    ], 12);
    const barCollar = makeMesh('signifier_bar_ferrule_collar', collarGeo, matTrim);
    barCollar.position.set(0, L.barLocalY - halfBarH - 0.022 * L.S, 0);
    barCollar.userData.allowFloat = true;
    floatPivot.add(barCollar);
    collarGeo.dispose();

    const crestPts = [
        [-0.12 * L.S, 0],
        [0.12 * L.S, 0],
        [0.16 * L.S, 0.075 * L.S],
        [0.055 * L.S, 0.055 * L.S],
        [0.0, 0.135 * L.S],
        [-0.055 * L.S, 0.055 * L.S],
        [-0.16 * L.S, 0.075 * L.S]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.072 * L.S, 0.010 * L.S, {
        axis: 'z', cornerRadius: 0.012 * L.S, cornerSegments: 2, bevelSegments: 2
    });
    const crownCrest = markNamedPart(makeMesh('signifier_crown_crest', crestGeo, matTrim));
    crownCrest.position.set(0, L.barLocalY + halfBarH - 0.014 * L.S, 0);
    crownCrest.userData.allowFloat = true;
    floatPivot.add(crownCrest);
    crestGeo.dispose();

    const rivetGeo = makeRoundedBox(0.044 * L.S, 0.044 * L.S, L.barD + 0.042 * L.S, 0.012 * L.S, 2);
    for (const [rTag, rSgn] of [['l', 1], ['r', -1]]) {
        const rivet = makeMesh(`signifier_bar_rivet_${rTag}`, rivetGeo, matTrim);
        rivet.position.set(rSgn * (L.barWTop * 0.72), L.barLocalY + halfBarH * 0.62, 0);
        rivet.userData.allowFloat = true;
        floatPivot.add(rivet);
    }
    rivetGeo.dispose();

    // 4. Orbiting Halo Rings & Faceted Spark Shards (Counter-Rotating Inner Pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.barWorldY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -20, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    if (hasHaloRings) {
        for (let a = 0; a < 3; a++) {
            const arcGeo = makeShockwaveRingGeo(L.rHalo * 0.84, L.rHalo * 1.06, 0.095 * L.S, {
                arcDeg: 100, startDeg: a * 120, waveCount: 3
            });
            const arcMesh = makeMesh(`signifier_glyph_arc_${a + 1}`, arcGeo, matGlyphMask, false);
            arcMesh.userData.allowFloat = true;
            ringInnerPivot.add(arcMesh);
            arcGeo.dispose();
        }

        const bracketPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const ang = -0.68 + t * 1.36;
            bracketPts.push([Math.cos(ang) * L.rHalo * 0.98, Math.sin(t * Math.PI) * 0.05 * L.S, Math.sin(ang) * L.rHalo * 0.98]);
        }
        const bracketGeo = makeTaperedTube(bracketPts, [0.014 * L.S, 0.022 * L.S, 0.014 * L.S], 12, 6, { profile: 'd_trim' });
        for (let b = 0; b < 2; b++) {
            const br = makeMesh(`signifier_halo_bracket_${b + 1}`, bracketGeo, matBezel);
            br.rotation.y = b * Math.PI;
            br.userData.allowFloat = true;
            ringInnerPivot.add(br);
        }
        bracketGeo.dispose();
    }

    if (shardCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
        shardGeo.scale(0.75, 1.45, 0.75);
        for (let i = 0; i < shardCount; i++) {
            const ang = (i / shardCount) * Math.PI * 2 + 0.4;
            const isGlow = i % 2 === 0;
            const shard = makeMesh(`signifier_orbit_shard_${i + 1}`, shardGeo, isGlow ? matCoreSolid : matTrim, !isGlow);
            shard.position.set(
                Math.cos(ang) * L.rHalo * 0.94,
                (i % 2 === 0 ? 0.22 : -0.20) * L.S,
                Math.sin(ang) * L.rHalo * 0.94
            );
            shard.rotation.set(0.22, ang, 0.16);
            shard.userData.allowFloat = true;
            ringInnerPivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('vfx_origin', animGroup, [0, L.barWorldY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_signifier_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}