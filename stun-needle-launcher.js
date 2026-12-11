// Asset: stun_needle_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi sci-fi electro-magnetic stun needle launcher with reciprocating slide, rotary needle drum & spinning arc core
export const meta = {
    id: 'stun_needle_launcher',
    name: 'Stun Needle Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'launcher', 'scifi', 'stun', 'needle', 'cyber', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.28, max: 0.56, step: 0.04 },
        hasOptic: { type: 'boolean', group: 'structure', default: true },
        hasStock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Arc Carbine', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.42, hasOptic: true, hasStock: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stun Pistol', values: { rarity: 'rare', accentColor: '', barrelLength: 0.28, hasOptic: false, hasStock: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Rail Disruptor', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, hasOptic: true, hasStock: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Arc', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.44, hasOptic: true, hasStock: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'CQB Reflex Striker', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.36, hasOptic: true, hasStock: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_enforcer_trooper', 'stun_needle_dart', 'tactical_power_cell', 'holo_target_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.28, 0.56, 0.42);
    const hasOptic = options.hasOptic !== undefined ? Boolean(options.hasOptic) : true;
    const hasStock = options.hasStock !== undefined ? Boolean(options.hasStock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasOptic, hasStock, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#DCE4EE', frame: '#323946', barrel: '#B8C4D0', coil: '#8E99A8', grip: '#2C313A', glow: '#2F81F7' },
        epic: { body: '#46526A', frame: '#252B36', barrel: '#C0CCD8', coil: '#C87D44', grip: '#242730', glow: '#FF3B6B' },
        legendary: { body: '#EEF3F8', frame: '#2E3440', barrel: '#C4D0DC', coil: '#D4A24C', grip: '#2A2E38', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelStartZ = 0.295 * S;
    const barrelLenScaled = barrelLength * S;
    const barrelEndZ = barrelStartZ + barrelLenScaled;

    const L = strictLayout({
        S,
        recW: 0.090 * S,
        recH: 0.110 * S,
        recY: 0.123 * S,
        recZ: 0.088 * S,
        coreW: 0.074 * S,
        coreY: 0.110 * S,
        coreZ: 0.090 * S,
        barrelY: 0.132 * S,
        chamberZ: 0.256 * S,
        barrelStartZ,
        barrelLen: barrelLenScaled,
        barrelEndZ,
        muzzleZ: barrelEndZ + 0.014 * S,
        rBarrel: 0.017 * S,
        rDrum: 0.044 * S,
        drumY: 0.048 * S,
        drumZ: 0.232 * S,
        slideStroke: 0.046 * S,
        railTopY: 0.204 * S
    });

    const matBody = makeMat('mat_wpn_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_wpn_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBarrel = makeMat('mat_wpn_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCoil = makeMat('mat_wpn_coil', 'secondary_trim', {
        color: pal.coil, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_wpn_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_body) matByName.mat_wpn_body.color.set(p.body);
        if (matByName.mat_wpn_frame) matByName.mat_wpn_frame.color.set(p.frame);
        if (matByName.mat_wpn_barrel) matByName.mat_wpn_barrel.color.set(p.barrel);
        if (matByName.mat_wpn_coil) matByName.mat_wpn_coil.color.set(p.coil);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.38);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.45);
        }
    });

    // Layer 4: Ergonomic pistol grip centered strictly at [0, 0, 0]
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.072 * S], [0.022 * S, -0.068 * S],
        [0.038 * S, 0.008 * S], [0.034 * S, 0.078 * S],
        [-0.028 * S, 0.078 * S], [-0.032 * S, 0.010 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('weapon_grip', gripGeo, matGrip)));
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.5));
    const gripCap = makeMesh('weapon_grip_cap', gripCapGeo, matFrame);
    gripCap.position.set(0, -0.074 * S, -0.008 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, 0.058 * S], [0.112 * S, 0.058 * S], [0.102 * S, -0.004 * S],
        [0.024 * S, -0.014 * S], [0.024 * S, 0.002 * S], [0.088 * S, 0.008 * S],
        [0.094 * S, 0.044 * S], [0.024 * S, 0.044 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('weapon_trigger_guard', tGuardGeo, matFrame)));
    tGuardGeo.dispose();

    const trigGeo = makeBeveledExtrude([
        [0.048 * S, 0.056 * S], [0.060 * S, 0.056 * S],
        [0.054 * S, 0.026 * S], [0.064 * S, 0.014 * S],
        [0.052 * S, 0.012 * S], [0.042 * S, 0.030 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    animGroup.add(makeMesh('weapon_trigger', trigGeo, matCoil));
    trigGeo.dispose();

    // Layer 1 & 2: Inner gunmetal receiver core + chamfered vinyl outer shroud
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, 0.114 * S, 0.308 * S, 0.012 * S, 2, 2.55), 0.12);
    const recCore = markNamedPart(makeMesh('weapon_receiver_core', coreGeo, matFrame));
    recCore.position.set(0, L.coreY, L.coreZ);
    animGroup.add(recCore);
    coreGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, 0.276 * S, 0.016 * S, 2, 2.55), 0.14);
    const recShroud = markNamedPart(makeMesh('weapon_receiver_shroud', shroudGeo, matBody));
    recShroud.position.set(0, L.recY, L.recZ);
    animGroup.add(recShroud);
    shroudGeo.dispose();

    // Recessed side cooling vents (proud of shroud outer wall to prevent Z-fighting)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.022 * S, 0.046 * S, 0.112 * S, 0.007 * S, 0.007 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`weapon_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.recW * 0.5 + 0.005 * S), L.recY - 0.004 * S, L.recZ + 0.048 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Dedicated rear-left status screen housing + 512px holographic charge decal
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, 0.088 * S, 0.004 * S, 2, 2.4));
    const statusPlate = markNamedPart(makeMesh('weapon_status_plate', plateGeo, matFrame));
    statusPlate.position.set(L.recW * 0.5 + 0.004 * S, L.recY + 0.006 * S, L.recZ - 0.072 * S);
    animGroup.add(statusPlate);
    plateGeo.dispose();

    const statusDecalMat = makeCanvasDecal('mat_wpn_status_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('STUN-ARC', 32, 86, w - 64);
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillStyle = '#EAF6FF';
        ctx2d.fillText('12 / 12 ND', 32, 146, w - 64);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#324154';
            ctx2d.fillRect(32 + i * 74, 182, 58, 44);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('weapon_status_decal', statusPlate, statusDecalMat, [0.074 * S, 0.042 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Reciprocating top recoil slide (strictly slides backward -Z)
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0.178 * S, L.recZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }
    }));
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.244 * S, 0.011 * S, 2, 2.6), 0.14);
    slidePivot.add(makeMesh('weapon_slide_body', slideGeo, matFrame));
    slideGeo.dispose();

    const serrGeo = makeRoundedBox(0.076 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const serr = makeMesh(`weapon_slide_serr_${i}`, serrGeo, matBarrel);
        serr.position.set(0, 0.002 * S, -0.092 * S + i * 0.026 * S);
        slidePivot.add(serr);
    }
    serrGeo.dispose();

    const glowStripGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.110 * S, 0.003 * S, 2, 2.2);
    const glowStrip = makeMesh('weapon_slide_indicator', glowStripGeo, matGlow, false);
    glowStrip.position.set(0, 0.022 * S, 0.028 * S);
    slidePivot.add(glowStrip);
    glowStripGeo.dispose();

    // Flanking rear iron sights (clear of centerline bore)
    const sightGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rs = makeMesh(`weapon_rear_sight_${sx > 0 ? 'l' : 'r'}`, sightGeo, matBarrel);
        rs.position.set(sx * 0.022 * S, 0.028 * S, -0.106 * S);
        slidePivot.add(rs);
    }
    sightGeo.dispose();

    // Magnetic chamber yokes bridging receiver to front barrel collar
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.118 * S, 0.007 * S, 2, 2.5));
    const yokeTop = makeMesh('weapon_chamber_yoke_top', yokeGeo, matFrame);
    yokeTop.position.set(0, L.barrelY + 0.048 * S, L.chamberZ);
    animGroup.add(yokeTop);
    const yokeBot = makeMesh('weapon_chamber_yoke_bot', yokeGeo, matFrame);
    yokeBot.position.set(0, L.barrelY - 0.048 * S, L.chamberZ);
    animGroup.add(yokeBot);
    yokeGeo.dispose();

    // Spinning capacitor energy core inside chamber
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.chamberZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rCore = 0.026 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
    crystalGeo.scale(0.85, 0.85, 1.35);
    corePivot.add(makeMesh('weapon_core_crystal', crystalGeo, matGlow, false));
    crystalGeo.dispose();

    const finGeo = makeRoundedBox(0.008 * S, 0.032 * S, 0.052 * S, 0.003 * S, 2, 2.2);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const fin = makeMesh(`weapon_core_fin_${i}`, finGeo, matCoil);
        fin.position.set(Math.cos(ang) * 0.024 * S, Math.sin(ang) * 0.024 * S, 0);
        fin.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(fin);
    }
    finGeo.dispose();

    // Protective glass chamber sleeve (closed lathe cylinder along Z)
    const glassGeo = makeLatheProfile([
        [0.036 * S, -0.034 * S], [0.040 * S, -0.026 * S],
        [0.040 * S, 0.026 * S], [0.036 * S, 0.034 * S]
    ], 16);
    const chamberGlass = makeMesh('weapon_chamber_glass', glassGeo, matGlass, false);
    chamberGlass.rotation.x = Math.PI * 0.5;
    chamberGlass.position.set(0, L.barrelY, L.chamberZ);
    animGroup.add(chamberGlass);
    glassGeo.dispose();

    // Rotary stun-needle magazine drum beneath chamber
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [L.rDrum * 0.82, -0.052 * S], [L.rDrum, -0.038 * S],
        [L.rDrum, 0.038 * S], [L.rDrum * 0.82, 0.052 * S], [0, 0.052 * S]
    ], 16), 0.12);
    const drumMesh = markNamedPart(makeMesh('weapon_needle_drum', drumGeo, matFrame));
    drumMesh.rotation.x = Math.PI * 0.5;
    drumMesh.position.set(0, L.drumY, L.drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const cellGeo = makeLatheProfile([
        [0, -0.048 * S], [0.008 * S, -0.048 * S], [0.009 * S, 0.042 * S],
        [0.005 * S, 0.052 * S], [0, 0.054 * S]
    ], 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const cell = makeMesh(`weapon_needle_cell_${i}`, cellGeo, i % 2 === 0 ? matCoil : matGlow, false);
        cell.rotation.x = Math.PI * 0.5;
        cell.position.set(Math.cos(ang) * (L.rDrum * 0.62), L.drumY + Math.sin(ang) * (L.rDrum * 0.62), L.drumZ + 0.006 * S);
        animGroup.add(cell);
    }
    cellGeo.dispose();

    // Front barrel collar
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.098 * S, 0.054 * S, 0.012 * S, 2, 2.55), 0.14);
    const collar = markNamedPart(makeMesh('weapon_front_collar', collarGeo, matBody));
    collar.position.set(0, L.barrelY, L.barrelStartZ + 0.012 * S);
    animGroup.add(collar);
    collarGeo.dispose();

    // Central electromagnetic needle barrel (watertight lathe rotated +Y -> +Z)
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.032 * S],
        [L.rBarrel, 0.045 * S], [L.rBarrel * 0.92, L.barrelLen * 0.84],
        [L.rBarrel * 1.24, L.barrelLen * 0.88], [L.rBarrel * 1.24, L.barrelLen * 0.96],
        [L.rBarrel * 0.78, L.barrelLen], [0, L.barrelLen]
    ], 16), 0.14);
    const barrelMesh = markNamedPart(makeMesh('weapon_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Induction coil rings stepped along barrel
    const coilCount = barrelLength >= 0.48 ? 4 : 3;
    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rBarrel * 1.48, -0.012 * S], [L.rBarrel * 1.56, 0],
        [L.rBarrel * 1.48, 0.012 * S], [0, 0.012 * S]
    ], 14), 0.12);
    for (let i = 0; i < coilCount; i++) {
        const t = 0.24 + (i / Math.max(1, coilCount - 1)) * 0.48;
        const coil = makeMesh(`weapon_coil_${i}`, coilGeo, matCoil);
        coil.rotation.x = Math.PI * 0.5;
        coil.position.set(0, L.barrelY, L.barrelStartZ + L.barrelLen * t);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    // Twin electro-induction accelerator prongs flanking the bore (zero bore obstruction)
    const prongLen = L.barrelLen * 0.92;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.032 * S], [prongLen * 0.62, -0.022 * S], [prongLen, -0.008 * S],
        [prongLen, 0.008 * S], [prongLen * 0.62, 0.022 * S], [0, 0.032 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`weapon_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matBody));
        prong.position.set(sx * 0.036 * S, L.barrelY, L.barrelStartZ + 0.012 * S);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // Underbarrel ergonomic foregrip & offhand stabilizer
    const foreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.295 * S, 0.088 * S], [0.405 * S, 0.088 * S],
        [0.388 * S, 0.034 * S], [0.312 * S, 0.034 * S]
    ], 0.050 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('weapon_foregrip', foreGeo, matGrip)));
    foreGeo.dispose();

    // Asymmetric hero detail: left-side high-voltage power conduit & brass clamps
    const cableGeo = makeTaperedTube([
        [0.044 * S, L.recY - 0.028 * S, L.recZ + 0.075 * S],
        [0.062 * S, L.recY - 0.034 * S, L.chamberZ - 0.012 * S],
        [0.058 * S, L.barrelY - 0.022 * S, L.barrelStartZ + 0.014 * S],
        [0.038 * S, L.barrelY - 0.014 * S, L.barrelStartZ + 0.030 * S]
    ], [0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('weapon_conduit_cable', cableGeo, matGrip)));
    cableGeo.dispose();

    const clampGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    for (const [idx, cz] of [L.recZ + 0.078 * S, L.barrelStartZ + 0.014 * S].entries()) {
        const cl = makeMesh(`weapon_conduit_clamp_${idx}`, clampGeo, matCoil);
        cl.position.set(0.046 * S, L.recY - 0.026 * S, cz);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // Chunky domed vinyl hardware rivets
    const rRivet = 0.008 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [iz, rz] of [L.recZ - 0.095 * S, L.recZ + 0.105 * S].entries()) {
            const riv = makeMesh(`weapon_rivet_${sx > 0 ? 'l' : 'r'}_${iz}`, rivetGeo, matCoil);
            riv.position.set(sx * (L.recW * 0.50), L.recY + 0.034 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Structure Knob 1: Top Holo-Reflex Optic
    if (hasOptic) {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.096 * S, 0.005 * S, 2, 2.4));
        const opticBase = markNamedPart(makeMesh('weapon_optic_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.railTopY + 0.008 * S, L.recZ + 0.010 * S);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.026 * S, 0], [0.026 * S, 0], [0.030 * S, 0.044 * S],
            [0.018 * S, 0.056 * S], [-0.018 * S, 0.056 * S], [-0.030 * S, 0.044 * S]
        ], 0.072 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.018 * S, 0.010 * S], [0.018 * S, 0.010 * S], [0.020 * S, 0.040 * S], [-0.020 * S, 0.040 * S]]]
        }), 0.12);
        const opticHood = markNamedPart(makeMesh('weapon_optic_hood', hoodGeo, matBody));
        opticHood.position.set(0, L.railTopY + 0.016 * S, L.recZ + 0.010 * S);
        animGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.0);
        const opticLens = makeMesh('weapon_optic_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.railTopY + 0.041 * S, L.recZ + 0.016 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();

        const dotGeo = new THREE.SphereGeometry(0.004 * S, 6, 6);
        const opticDot = makeMesh('weapon_optic_reticle', dotGeo, matGlow, false);
        opticDot.position.set(0, L.railTopY + 0.041 * S, L.recZ + 0.016 * S);
        animGroup.add(opticDot);
        dotGeo.dispose();
    }

    // Structure Knob 2: Rear Tactical Buttstock vs Compact End-Cap
    if (hasStock) {
        const stockZ = -0.235 * S;
        makeStrutBetween('weapon_stock_strut_top', [0, 0.146 * S, -0.052 * S], [0, 0.142 * S, stockZ + 0.018 * S], 0.013 * S, matFrame, { embed: 0.014 * S, parent: animGroup });
        makeStrutBetween('weapon_stock_strut_bot', [0, 0.072 * S, -0.048 * S], [0, 0.042 * S, stockZ + 0.022 * S], 0.012 * S, matFrame, { embed: 0.014 * S, parent: animGroup });

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.124 * S, 0.010 * S, 2, 2.5));
        const cheek = markNamedPart(makeMesh('weapon_stock_cheek', cheekGeo, matBody));
        cheek.position.set(0, 0.152 * S, -0.152 * S);
        animGroup.add(cheek);
        cheekGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [stockZ - 0.016 * S, 0.012 * S], [stockZ + 0.022 * S, 0.022 * S],
            [stockZ + 0.024 * S, 0.162 * S], [stockZ - 0.014 * S, 0.168 * S]
        ], 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
        animGroup.add(markNamedPart(makeMesh('weapon_stock_pad', padGeo, matGrip)));
        padGeo.dispose();
    } else {
        const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070 * S, 0.088 * S, 0.032 * S, 0.010 * S, 2, 2.5));
        const rearCap = markNamedPart(makeMesh('weapon_rear_cap', rearCapGeo, matFrame));
        rearCap.position.set(0, L.recY - 0.004 * S, -0.064 * S);
        animGroup.add(rearCap);
        rearCapGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const rearRing = makeMesh('weapon_rear_ring', ringGeo, matCoil);
        rearRing.position.set(0, L.recY - 0.012 * S, -0.084 * S);
        rearRing.rotation.y = Math.PI * 0.5;
        animGroup.add(rearRing);
        ringGeo.dispose();
    }

    // Strongly-bound sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.045 * S, 0.350 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.004 * S, L.recZ + 0.010 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}