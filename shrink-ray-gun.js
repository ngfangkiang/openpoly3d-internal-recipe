// Asset: shrink_ray_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky retro-sci-fi vinyl_chibi shrink ray gun with reciprocating emitter coils,
// spinning quantum core chamber, rotary focusing dish, and asymmetric side-mounted scope.

export const meta = {
    id: 'shrink_ray_gun',
    name: 'Quantum Shrink Ray Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'raygun', 'shrink_ray', 'scifi', 'retro_scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        coilCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTopScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quantum Shrink Ray',
            values: { rarity: 'epic', accentColor: '', barrelLength: 0.34, coilCount: 3, hasTopScope: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mini-Zapper',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.24, coilCount: 2, hasTopScope: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Omega Micro-Cannon',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, coilCount: 4, hasTopScope: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Ray',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.38, coilCount: 3, hasTopScope: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Lab Prototype',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', barrelLength: 0.32, coilCount: 4, hasTopScope: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_energy_cell', 'retro_lab_goggles', 'plasma_shrink_bolt', 'miniature_containment_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.46, 0.34);
    const coilCount = clampInt(options.coilCount, 2, 4, 3);
    const hasTopScope = options.hasTopScope !== undefined ? Boolean(options.hasTopScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, coilCount, hasTopScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { body: '#3B8C88', trim: '#2E3440', metal: '#C2CEDB', brass: '#CFA052', grip: '#3A404A', glow: '#00E5FF' },
        epic: { body: '#2F6FD6', trim: '#2A303C', metal: '#CAD6E2', brass: '#D4A24C', grip: '#4A3528', glow: '#00E5FF' },
        legendary: { body: '#C93B4B', trim: '#282C36', metal: '#DCE4EC', brass: '#E2B24C', grip: '#3D2B22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasTopScope,
        barrelY: 0.144 * S,
        barrelStartZ: 0.178 * S,
        barrelLen: barrelLength * S,
        recoilStroke: 0.042 * S,
        muzzleZ: (0.178 + barrelLength + 0.032) * S,
        rBodyMax: 0.058 * S,
        rRearCap: 0.034 * S,
        rFrontCollar: 0.040 * S,
        rCoreDome: 0.039 * S,
        rDishOuter: 0.058 * S,
        rDishInner: 0.020 * S,
        rBarrelBase: 0.025 * S,
        rBarrelTip: 0.017 * S,
        rScope: 0.022 * S
    });

    const matBody = makeMat('mat_ray_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.12, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.24,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ray_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.65, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_ray_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_ray_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_ray_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_ray_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ray_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ray_body) matByName.mat_ray_body.color.set(p.body);
        if (matByName.mat_ray_trim) matByName.mat_ray_trim.color.set(p.trim);
        if (matByName.mat_ray_metal) matByName.mat_ray_metal.color.set(p.metal);
        if (matByName.mat_ray_brass) matByName.mat_ray_brass.color.set(p.brass);
        if (matByName.mat_ray_grip) matByName.mat_ray_grip.color.set(p.grip);
        if (matByName.mat_ray_glow) {
            matByName.mat_ray_glow.color.set(g);
            setDayEmissive(matByName.mat_ray_glow, g, 0.42);
            setNightEmissive(matByName.mat_ray_glow, g, 1.55);
        }
    });

    const segRadial = lodSeg(20, 12);

    // 1. Ergonomic Swept Pistol Grip (centered cleanly around [0, 0, 0])
    const gripGeo = makeLoftSurface([
        [0, -0.082 * S, -0.024 * S],
        [0, -0.030 * S, -0.008 * S],
        [0, 0.025 * S, 0.006 * S],
        [0, 0.088 * S, 0.020 * S]
    ], [
        { t: 0.0, profile: 'rect', scaleX: 0.023 * S, scaleY: 0.032 * S },
        { t: 0.35, profile: 'rect', scaleX: 0.021 * S, scaleY: 0.029 * S },
        { t: 0.72, profile: 'rect', scaleX: 0.022 * S, scaleY: 0.031 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.025 * S, scaleY: 0.036 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('raygun_grip_core', gripGeo, matTrim)));
    gripGeo.dispose();

    const panelGeo = makeRoundedBox(0.012 * S, 0.118 * S, 0.044 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`raygun_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matGrip);
        panel.position.set(sx * 0.020 * S, -0.004 * S, -0.002 * S);
        panel.rotation.x = 0.24;
        animGroup.add(panel);
    }
    panelGeo.dispose();

    const pommelGeo = makeLatheProfile([
        [0, -0.024 * S], [0.022 * S, -0.024 * S], [0.028 * S, -0.014 * S],
        [0.026 * S, 0.008 * S], [0.020 * S, 0.016 * S], [0, 0.016 * S]
    ], segRadial);
    const pommel = markNamedPart(makeMesh('raygun_pommel_cap', pommelGeo, matBrass));
    pommel.position.set(0, -0.082 * S, -0.024 * S);
    pommel.rotation.x = 0.24;
    animGroup.add(pommel);
    pommelGeo.dispose();

    const guardGeo = makeBeveledExtrude([
        [0.012 * S, -0.024 * S], [0.096 * S, -0.020 * S], [0.114 * S, 0.014 * S],
        [0.104 * S, 0.072 * S], [0.086 * S, 0.072 * S], [0.094 * S, 0.016 * S],
        [0.082 * S, -0.006 * S], [0.012 * S, -0.008 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 });
    animGroup.add(markNamedPart(makeMesh('raygun_trigger_guard', guardGeo, matMetal)));
    guardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.044 * S, 0.068 * S], [0.064 * S, 0.068 * S], [0.060 * S, 0.032 * S],
        [0.048 * S, 0.014 * S], [0.038 * S, 0.020 * S], [0.046 * S, 0.038 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 });
    animGroup.add(makeMesh('raygun_trigger', triggerGeo, matBrass));
    triggerGeo.dispose();

    // 2. Lower Receiver Chassis & Side Heat-Sink Bays
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.068 * S, 0.258 * S, 0.014 * S, 2, 2.5));
    const lowerChassis = markNamedPart(makeMesh('raygun_lower_chassis', lowerGeo, matTrim));
    lowerChassis.position.set(0, 0.096 * S, 0.044 * S);
    animGroup.add(lowerChassis);
    lowerGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.014 * S, 0.038 * S, 0.132 * S, 0.008 * S, 0.008 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`raygun_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        vent.position.set(sx * 0.042 * S, 0.096 * S, 0.048 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Underbarrel Capacitor Foregrip
    const foregripGeo = makeLatheProfile([
        [0, -0.056 * S], [0.022 * S, -0.056 * S], [0.028 * S, -0.042 * S],
        [0.028 * S, 0.042 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
    ], segRadial);
    const foregrip = markNamedPart(makeMesh('raygun_underbarrel_capacitor', foregripGeo, matGrip));
    foregrip.position.set(0, 0.046 * S, 0.146 * S);
    foregrip.rotation.x = Math.PI * 0.5;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const foreCapGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.018 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
    ], segRadial);
    const foreCap = makeMesh('raygun_capacitor_cap', foreCapGeo, matBrass);
    foreCap.position.set(0, 0.046 * S, 0.194 * S);
    foreCap.rotation.x = Math.PI * 0.5;
    animGroup.add(foreCap);
    foreCapGeo.dispose();

    // 3. Upper Retro-Futuristic Teardrop Receiver & Rear Mode Dial
    const receiverGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.146 * S],
        [0.034 * S, -0.146 * S],
        [0.046 * S, -0.118 * S],
        [0.056 * S, -0.055 * S],
        [L.rBodyMax, 0.018 * S],
        [0.054 * S, 0.105 * S],
        [0.044 * S, 0.165 * S],
        [L.rFrontCollar, 0.194 * S],
        [0, 0.194 * S]
    ], segRadial), 0.10);
    const receiver = markNamedPart(makeMesh('raygun_receiver_hull', receiverGeo, matBody));
    receiver.position.set(0, L.barrelY, 0);
    receiver.rotation.x = Math.PI * 0.5;
    animGroup.add(receiver);
    receiverGeo.dispose();

    const frontCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.044 * S, -0.014 * S], [0.048 * S, 0.004 * S],
        [0.048 * S, 0.026 * S], [0.038 * S, 0.034 * S], [0, 0.034 * S]
    ], segRadial), 0.12);
    const frontCollar = markNamedPart(makeMesh('raygun_front_collar', frontCollarGeo, matBrass));
    frontCollar.position.set(0, L.barrelY, 0.174 * S);
    frontCollar.rotation.x = Math.PI * 0.5;
    animGroup.add(frontCollar);
    frontCollarGeo.dispose();

    const rearDialGeo = makeLatheProfile([
        [0, -0.022 * S], [0.030 * S, -0.022 * S], [0.036 * S, -0.012 * S],
        [0.036 * S, 0.016 * S], [0, 0.016 * S]
    ], segRadial);
    const rearDial = markNamedPart(makeMesh('raygun_rear_mode_dial', rearDialGeo, matBrass));
    rearDial.position.set(0, L.barrelY, -0.146 * S);
    rearDial.rotation.x = Math.PI * 0.5;
    animGroup.add(rearDial);
    rearDialGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_ray_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MINI', w * 0.5, h * 0.34, w * 0.55);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('1:64', w * 0.5, h * 0.78, w * 0.52);
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.28, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('raygun_rear_dial_face', rearDial, dialDecalMat, [0.052 * S, 0.052 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Dorsal Rear Fin (back_34 & top_down silhouette)
    const dorsalFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.128 * S, 0.028 * S], [-0.044 * S, 0.042 * S], [-0.052 * S, 0.098 * S],
        [-0.106 * S, 0.088 * S], [-0.140 * S, 0.052 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const dorsalFin = markNamedPart(makeMesh('raygun_dorsal_fin', dorsalFinGeo, matBody));
    dorsalFin.position.set(0, L.barrelY, 0);
    animGroup.add(dorsalFin);
    dorsalFinGeo.dispose();

    // Receiver Side Telemetry & Hazard Decals
    const sideDecalMat = makeCanvasDecal('mat_ray_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SHRINK-X9', 28, 66, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('QUANTUM REDUCER', 28, 108, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 4 ? glowHex : '#485262';
            ctx2d.fillRect(28 + i * 74, 134, 56, 34);
        }
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('CAUTION: ATOMIC COMPRESSION', 28, 214, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.28, metalness: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    mountSurfaceDecal('raygun_telemetry_plate_l', lowerChassis, sideDecalMat, [0.096 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0095 * S, offsetUV: [0.008 * S, 0], parent: animGroup
    });
    mountSurfaceDecal('raygun_telemetry_plate_r', lowerChassis, sideDecalMat, [0.096 * S, 0.044 * S], {
        face: '-x', surfaceOffset: 0.0095 * S, offsetUV: [-0.008 * S, 0], parent: animGroup
    });

    // 4. Quantum Energy Core Containment Chamber (core_pivot)
    const chamberBaseGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.014 * S], [0.040 * S, 0.022 * S], [0, 0.022 * S]
    ], segRadial);
    const chamberBase = markNamedPart(makeMesh('raygun_core_cradle', chamberBaseGeo, matBrass));
    chamberBase.position.set(0, L.barrelY + 0.038 * S, 0.018 * S);
    animGroup.add(chamberBase);
    chamberBaseGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [L.rCoreDome, 0], [L.rCoreDome, 0.032 * S],
        [L.rCoreDome * 0.86, 0.056 * S], [L.rCoreDome * 0.48, 0.072 * S], [0, 0.076 * S]
    ], segRadial);
    const domeMesh = markNamedPart(makeMesh('raygun_core_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.barrelY + 0.054 * S, 0.018 * S);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const domeCapGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.009 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
    ], segRadial);
    const domeCap = makeMesh('raygun_core_dome_finial', domeCapGeo, matBrass);
    domeCap.position.set(0, L.barrelY + 0.124 * S, 0.018 * S);
    animGroup.add(domeCap);
    domeCapGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.088 * S, 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    corePivot.add(makeMesh('raygun_core_crystal', crystalGeo, matGlow, false));
    crystalGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(0.028 * S, 0.004 * S, 6, 16);
    const innerRing = makeMesh('raygun_core_gyro_ring', innerRingGeo, matBrass);
    innerRing.rotation.x = Math.PI * 0.35;
    corePivot.add(innerRing);
    innerRingGeo.dispose();

    // Twin Side Power Conduits (asymmetric routing for visual richness)
    const conduitLGeo = makeTaperedTube([
        [0.038 * S, L.barrelY + 0.012 * S, -0.092 * S],
        [0.068 * S, L.barrelY - 0.008 * S, -0.012 * S],
        [0.064 * S, L.barrelY - 0.010 * S, 0.092 * S],
        [0.036 * S, L.barrelY + 0.002 * S, 0.178 * S]
    ], 0.009 * S, 14, 8);
    animGroup.add(makeMesh('raygun_conduit_l', conduitLGeo, matBrass));
    conduitLGeo.dispose();

    const conduitRGeo = makeTaperedTube([
        [-0.038 * S, L.barrelY + 0.006 * S, -0.084 * S],
        [-0.064 * S, L.barrelY + 0.018 * S, 0.014 * S],
        [-0.060 * S, L.barrelY + 0.010 * S, 0.108 * S],
        [-0.036 * S, L.barrelY + 0.002 * S, 0.178 * S]
    ], 0.008 * S, 14, 8);
    animGroup.add(makeMesh('raygun_conduit_r', conduitRGeo, matMetal));
    conduitRGeo.dispose();

    // Chunky Domed Receiver Rivets
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zPos of [-0.072 * S, 0.128 * S]) {
            const riv = makeMesh(`raygun_rivet_${sx > 0 ? 'l' : 'r'}_${zPos > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * 0.050 * S, L.barrelY + 0.018 * S, zPos);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Reciprocating Emitter Barrel & Cooling Coils (recoil_slide_pivot -> -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const barrelGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rBarrelBase, -0.018 * S],
        [L.rBarrelBase * 0.94, L.barrelLen * 0.45],
        [L.rBarrelTip * 1.08, L.barrelLen * 0.88],
        [L.rBarrelTip, L.barrelLen],
        [0.010 * S, L.barrelLen],
        [0.008 * S, L.barrelLen - 0.016 * S],
        [0, L.barrelLen - 0.016 * S]
    ], segRadial);
    const barrelMesh = markNamedPart(makeMesh('raygun_emitter_barrel', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(barrelMesh);
    barrelGeo.dispose();

    const coilStartZ = 0.048 * S;
    const coilEndZ = L.barrelLen - 0.074 * S;
    for (let i = 0; i < L.coilCount; i++) {
        const u = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const zCoil = coilStartZ + (coilEndZ - coilStartZ) * u;
        const rOuter = (0.064 - 0.020 * u) * S;
        const rInner = (0.020 - 0.003 * u) * S;
        const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rInner, -0.013 * S], [rOuter * 0.92, -0.014 * S], [rOuter, -0.006 * S],
            [rOuter, 0.006 * S], [rOuter * 0.92, 0.014 * S], [rInner, 0.013 * S],
            [rInner, -0.013 * S]
        ], segRadial), 0.12);
        const coilMat = i % 2 === 0 ? matBrass : matBody;
        const coilMesh = makeMesh(`raygun_emitter_coil_${i + 1}`, coilGeo, coilMat);
        coilMesh.position.set(0, 0, zCoil);
        coilMesh.rotation.x = Math.PI * 0.5;
        recoilOffset.add(coilMesh);
        coilGeo.dispose();
    }

    // 3 Radial Barrel Stabilizer Fins (binding all coils cleanly to the barrel)
    const finGeo = makeRoundedBox(0.010 * S, 0.024 * S, Math.max(0.08 * S, coilEndZ - coilStartZ + 0.04 * S), 0.003 * S, 2, 2.2);
    for (let f = 0; f < 3; f++) {
        const ang = (f * Math.PI * 2) / 3 + Math.PI / 6;
        const fin = makeMesh(`raygun_barrel_rib_${f + 1}`, finGeo, matTrim);
        fin.position.set(Math.cos(ang) * 0.028 * S, Math.sin(ang) * 0.028 * S, (coilStartZ + coilEndZ) * 0.5);
        fin.rotation.z = ang - Math.PI * 0.5;
        recoilOffset.add(fin);
    }
    finGeo.dispose();

    // Rotary Focusing Dish & Emitter Prongs (ring_1_pivot, open center for zero +Z bore obstruction)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', recoilOffset, [0, 0, L.barrelLen - 0.026 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rDishInner, -0.010 * S],
        [L.rDishInner + 0.010 * S, -0.012 * S],
        [L.rDishOuter, 0.018 * S],
        [L.rDishOuter, 0.026 * S],
        [L.rDishOuter - 0.008 * S, 0.028 * S],
        [L.rDishInner + 0.004 * S, 0.002 * S],
        [L.rDishInner, -0.010 * S]
    ], segRadial), 0.14);
    const dishMesh = markNamedPart(makeMesh('raygun_focusing_dish', dishGeo, matBrass));
    dishMesh.rotation.x = Math.PI * 0.5;
    ringPivot.add(dishMesh);
    dishGeo.dispose();

    const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    for (let p = 0; p < 3; p++) {
        const ang = (p * Math.PI * 2) / 3 + Math.PI * 0.5;
        const pBase = [Math.cos(ang) * (L.rDishOuter * 0.78), Math.sin(ang) * (L.rDishOuter * 0.78), 0.014 * S];
        const pTip = [Math.cos(ang) * (L.rDishOuter * 0.64), Math.sin(ang) * (L.rDishOuter * 0.64), 0.052 * S];
        makeStrutBetween(`raygun_emitter_prong_${p + 1}`, pBase, pTip, [0.007 * S, 0.0045 * S], matMetal, {
            embedA: 0.008 * S, embedB: 0.004 * S, radialSeg: 8, parent: ringPivot
        });
        const tipMesh = makeMesh(`raygun_prong_tip_${p + 1}`, tipGeo, matGlow, false);
        tipMesh.position.set(pTip[0], pTip[1], pTip[2] + 0.004 * S);
        ringPivot.add(tipMesh);
    }
    tipGeo.dispose();

    // 6. Optional Asymmetric Side-Mounted Retro Quantum Scope (zero bore/dome collision)
    if (L.hasTopScope) {
        const scopeX = 0.064 * S;
        const scopeY = L.barrelY + 0.044 * S;
        makeStrutBetween('raygun_scope_mount_rear', [0.036 * S, L.barrelY + 0.016 * S, -0.020 * S], [scopeX, scopeY, -0.020 * S], 0.008 * S, matTrim, {
            embed: 0.010 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('raygun_scope_mount_front', [0.034 * S, L.barrelY + 0.016 * S, 0.095 * S], [scopeX, scopeY, 0.095 * S], 0.008 * S, matTrim, {
            embed: 0.010 * S, radialSeg: 8, parent: animGroup
        });

        const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.062 * S], [0.018 * S, -0.062 * S], [0.021 * S, -0.048 * S],
            [0.016 * S, -0.025 * S], [0.016 * S, 0.072 * S],
            [L.rScope, 0.098 * S], [L.rScope, 0.122 * S], [0, 0.122 * S]
        ], segRadial), 0.10);
        const scopeTube = markNamedPart(makeMesh('raygun_quantum_scope', scopeGeo, matBrass));
        scopeTube.position.set(scopeX, scopeY, 0.030 * S);
        scopeTube.rotation.x = Math.PI * 0.5;
        animGroup.add(scopeTube);
        scopeGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rScope * 0.78, 0], [L.rScope * 0.72, 0.007 * S], [0, 0.009 * S]
        ], 14);
        const lensMesh = makeMesh('raygun_scope_lens', lensGeo, matGlow, false);
        lensMesh.position.set(scopeX, scopeY, 0.150 * S);
        lensMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const eyepieceGeo = makeLatheProfile([
            [0, -0.012 * S], [0.019 * S, -0.012 * S], [0.019 * S, 0.004 * S], [0, 0.004 * S]
        ], 14);
        const eyepiece = makeMesh('raygun_scope_eyepiece', eyepieceGeo, matGrip);
        eyepiece.position.set(scopeX, scopeY, -0.032 * S);
        eyepiece.rotation.x = Math.PI * 0.5;
        animGroup.add(eyepiece);
        eyepieceGeo.dispose();
    }

    // 7. Standard Blind-Plug Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.042 * S, 0.146 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0.064 * S, L.barrelY + 0.066 * S, 0.035 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_raygun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}