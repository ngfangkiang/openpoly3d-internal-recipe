// Asset: heavy_articulated_bowgun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi heavy articulated bowgun with recoiling fluted barrel, folding recurve limbs, energy core, and modular side attachments.

export const meta = {
    id: 'heavy_articulated_bowgun',
    name: 'Heavy Articulated Bowgun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'articulated_limbs', 'recoil_action'],
    sceneTags: ['weapon', 'bowgun', 'crossbow', 'heavy', 'ranged', 'hunter', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        limbSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.46, max: 0.80, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'shield_plate', options: ['bare', 'shield_plate', 'drum_mag'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wyvern Siege Bowgun', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, limbSpan: 0.62, attachmentStyle: 'shield_plate', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Carbine Bowgun', values: { rarity: 'rare', accentColor: '', barrelLength: 0.44, limbSpan: 0.46, attachmentStyle: 'bare', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Dreadnought Gatling', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.72, limbSpan: 0.80, attachmentStyle: 'drum_mag', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Night Repeater', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.60, limbSpan: 0.66, attachmentStyle: 'shield_plate', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bastion Drum Arbalest', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.52, limbSpan: 0.76, attachmentStyle: 'drum_mag', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wyvern_bolt_quiver', 'heavy_hunter_pauldrons', 'siege_ammo_crate', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, wrapRibbonOnSurface,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.44, 0.72, 0.56);
    const limbSpan = clamp(options.limbSpan, 0.46, 0.80, 0.62);
    const attachmentStyle = pick(options.attachmentStyle, ['bare', 'shield_plate', 'drum_mag'], 'shield_plate');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, limbSpan, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#9AA8B8', frame: '#343B46', brass: '#B69A68', wood: '#7A5232', grip: '#453124', cord: '#2A2E35', glow: '#2F81F7' },
        epic: { armor: '#6E748C', frame: '#292D3A', brass: '#C48E48', wood: '#5A3A2C', grip: '#3A2634', cord: '#262830', glow: '#A371F7' },
        legendary: { armor: '#C4CFD9', frame: '#323842', brass: '#D4A24C', wood: '#8C5B34', grip: '#543522', cord: '#2C3038', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelBaseZ = 0.28 * S;
    const barrelLen = barrelLength * S;
    const brakeLen = 0.115 * S;
    const barrelMaxZ = barrelBaseZ + barrelLen + brakeLen;

    const L = strictLayout({
        S,
        rGrip: 0.025 * S,
        gripLen: 0.165 * S,
        receiverW: 0.122 * S,
        receiverH: 0.132 * S,
        receiverLen: 0.40 * S,
        receiverY: 0.112 * S,
        receiverZ: 0.12 * S,
        stockLen: 0.29 * S,
        barrelY: 0.138 * S,
        barrelBaseZ,
        barrelLen,
        rBarrel: 0.030 * S,
        brakeLen,
        recoilStroke: 0.072 * S,
        muzzleZ: barrelMaxZ + 0.016 * S,
        railTopY: 0.205 * S,
        railZ: 0.14 * S,
        foreGripY: 0.015 * S,
        foreGripZ: 0.255 * S,
        limbY: 0.102 * S,
        limbPivotX: 0.088 * S,
        limbPivotZ: 0.275 * S,
        limbArmLen: Math.max(0.13 * S, limbSpan * 0.5 * S - 0.088 * S),
        rCam: 0.036 * S,
        rDrum: 0.086 * S,
        rRivet: 0.0085 * S
    });

    const matArmor = makeMat('mat_wpn_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_wpn_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_wpn_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wpn_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLens = makeMat('mat_wpn_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_armor) matByName.mat_wpn_armor.color.set(p.armor);
        if (matByName.mat_wpn_frame) matByName.mat_wpn_frame.color.set(p.frame);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_core) {
            matByName.mat_wpn_core.color.set(g);
            setDayEmissive(matByName.mat_wpn_core, g, 0.35);
            setNightEmissive(matByName.mat_wpn_core, g, 1.45);
        }
    });

    // ---- 1. Ergonomic Pistol Grip & Trigger Assembly (Centered at [0, 0, 0]) ----
    const gripProfile = [
        [0, -L.gripLen * 0.56],
        [L.rGrip * 1.38, -L.gripLen * 0.54],
        [L.rGrip * 1.45, -L.gripLen * 0.42],
        [L.rGrip * 1.05, -L.gripLen * 0.34],
        [L.rGrip * 1.12, -L.gripLen * 0.05],
        [L.rGrip * 1.02, L.gripLen * 0.25],
        [L.rGrip * 1.24, L.gripLen * 0.48],
        [0, L.gripLen * 0.52]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 14, [0.82, 1.0, 1.22]);
    const gripMesh = markNamedPart(makeMesh('bowgun_pistol_grip', gripCoreGeo, matGrip));
    gripMesh.position.set(0, -0.006 * S, -0.004 * S);
    gripMesh.rotation.x = -0.22;
    animGroup.add(gripMesh);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.08, -L.gripLen * 0.32, L.gripLen * 0.32, {
        turns: 4.5, samples: 48, thickness: 0.0055 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('bowgun_grip_wrap', wrapGeo, matCord);
    wrapMesh.position.copy(gripMesh.position);
    wrapMesh.rotation.copy(gripMesh.rotation);
    wrapMesh.scale.set(0.84, 1.0, 1.22);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.2, 0.026 * S, L.rGrip * 2.8, 0.008 * S, 2, 2.5));
    const pommelMesh = makeMesh('bowgun_grip_pommel', pommelGeo, matBrass);
    pommelMesh.position.set(0, -L.gripLen * 0.52, -0.024 * S);
    pommelMesh.rotation.x = -0.22;
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.058 * S], [0.115 * S, 0.058 * S], [0.105 * S, -0.018 * S],
        [0.032 * S, -0.022 * S], [0.024 * S, -0.004 * S], [0.088 * S, -0.002 * S],
        [0.092 * S, 0.042 * S], [0.018 * S, 0.042 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const guardMesh = markNamedPart(makeMesh('bowgun_trigger_guard', guardGeo, matFrame));
    guardMesh.position.set(0, 0.006 * S, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.052 * S, 0.046 * S], [0.068 * S, 0.046 * S], [0.058 * S, 0.008 * S], [0.044 * S, 0.012 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    const triggerMesh = makeMesh('bowgun_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.006 * S, 0);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // ---- 2. Heavy Rear Shoulder Stock (z < 0, Back-3/4 Detail) ----
    const stockPts = [
        [-0.06 * S, 0.058 * S], [-0.06 * S, 0.168 * S],
        [-0.14 * S, 0.162 * S], [-0.31 * S, 0.145 * S],
        [-0.33 * S, 0.008 * S], [-0.26 * S, 0.002 * S],
        [-0.15 * S, 0.038 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.072 * S, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.12);
    const stockMesh = markNamedPart(makeMesh('bowgun_stock_body', stockGeo, matWood));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.152 * S, 0.038 * S, 0.012 * S, 2, 2.5));
    const buttpadMesh = markNamedPart(makeMesh('bowgun_buttpad', buttpadGeo, matGrip));
    buttpadMesh.position.set(0, 0.076 * S, -0.332 * S);
    animGroup.add(buttpadMesh);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.044 * S, 0.145 * S, 0.012 * S, 2, 2.5));
    const cheekMesh = makeMesh('bowgun_cheek_rest', cheekGeo, matGrip);
    cheekMesh.position.set(0, 0.156 * S, -0.215 * S);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.124 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const stockCollar = makeMesh('bowgun_stock_collar', stockCollarGeo, matBrass);
    stockCollar.position.set(0, 0.112 * S, -0.076 * S);
    animGroup.add(stockCollar);
    stockCollarGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const slingMesh = makeMesh('bowgun_rear_sling_loop', slingGeo, matBrass);
    slingMesh.position.set(0, 0.010 * S, -0.295 * S);
    slingMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(slingMesh);
    slingGeo.dispose();

    // ---- 3. Layered Heavy Receiver, Top Rail & Rangefinder Optic ----
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverLen, 0.016 * S, 2, 2.55));
    const receiverMesh = markNamedPart(makeMesh('bowgun_receiver_core', receiverGeo, matFrame));
    receiverMesh.position.set(0, L.receiverY, L.receiverZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.075 * S, 0.135 * S], [0.315 * S, 0.135 * S], [0.335 * S, 0.188 * S],
        [0.245 * S, 0.205 * S], [-0.035 * S, 0.205 * S], [-0.085 * S, 0.175 * S]
    ], L.receiverW * 1.10, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const cowlMesh = markNamedPart(makeMesh('bowgun_receiver_cowling', cowlGeo, matArmor));
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(0.022 * S, 0.064 * S, 0.175 * S, 0.010 * S, 0.012 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const ventMesh = makeMesh(`bowgun_side_vent_${tag}`, ventGeo, matArmor);
        ventMesh.position.set(sx * (L.receiverW * 0.5 + 0.006 * S), L.receiverY - 0.004 * S, 0.125 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // Top Picatinny / Dovetail Rail + Armored Rangefinder Sight
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.26 * S, 0.004 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('bowgun_optic_rail', railBaseGeo, matFrame));
    railBase.position.set(0, L.railTopY + 0.006 * S, L.railZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const ribGeo = makeRoundedBox(0.054 * S, 0.010 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const rib = makeMesh(`bowgun_rail_rib_${i}`, ribGeo, matBrass);
        rib.position.set(0, L.railTopY + 0.014 * S, L.railZ - 0.10 * S + i * 0.04 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const sightMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    const sightMount = makeMesh('bowgun_sight_mount', sightMountGeo, matFrame);
    sightMount.position.set(0, L.railTopY + 0.026 * S, L.railZ - 0.01 * S);
    animGroup.add(sightMount);
    sightMountGeo.dispose();

    const scopeProfile = [
        [0, -0.078 * S], [0.026 * S, -0.078 * S], [0.028 * S, -0.042 * S],
        [0.022 * S, -0.030 * S], [0.022 * S, 0.032 * S],
        [0.033 * S, 0.046 * S], [0.033 * S, 0.084 * S], [0, 0.084 * S]
    ];
    const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile(scopeProfile, 14), 0.12);
    const scopeMesh = markNamedPart(makeMesh('bowgun_rangefinder_scope', scopeGeo, matArmor));
    scopeMesh.position.set(0, L.railTopY + 0.058 * S, L.railZ - 0.008 * S);
    scopeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(scopeMesh);
    scopeGeo.dispose();

    const lensFGeo = makeLatheProfile([[0, -0.004 * S], [0.026 * S, -0.004 * S], [0.026 * S, 0.004 * S], [0, 0.004 * S]], 14);
    const lensF = makeMesh('bowgun_scope_lens_front', lensFGeo, matLens, false);
    lensF.position.set(0, L.railTopY + 0.058 * S, L.railZ + 0.076 * S);
    lensF.rotation.x = Math.PI * 0.5;
    animGroup.add(lensF);
    const lensB = makeMesh('bowgun_scope_lens_rear', lensFGeo, matLens, false);
    lensB.position.set(0, L.railTopY + 0.058 * S, L.railZ - 0.086 * S);
    lensB.rotation.x = Math.PI * 0.5;
    lensB.scale.set(0.76, 1.0, 0.76);
    animGroup.add(lensB);
    lensFGeo.dispose();

    // ---- 4. Core Pivot (Energy Condenser Chamber on Receiver Spine) ----
    const coreRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 16);
    const coreHousing = makeMesh('bowgun_core_cage', coreRingGeo, matBrass);
    coreHousing.position.set(0, L.receiverY + 0.028 * S, 0.015 * S);
    coreHousing.rotation.y = Math.PI * 0.5;
    animGroup.add(coreHousing);
    coreRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.receiverY + 0.028 * S, 0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const crystalMesh = makeMesh('bowgun_energy_core', crystalGeo, matCore, false);
    crystalMesh.scale.set(2.05, 0.88, 0.88);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    // ---- 5. Forend, Offhand Grip & Heavy Limb Trunnion Yoke ----
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.062 * S, 0.185 * S, 0.014 * S, 2, 2.5));
    const forendMesh = markNamedPart(makeMesh('bowgun_forend_guard', forendGeo, matWood));
    forendMesh.position.set(0, 0.052 * S, 0.245 * S);
    animGroup.add(forendMesh);
    forendGeo.dispose();

    const foreGripGeo = makeLatheProfile([
        [0, -0.055 * S], [0.024 * S, -0.052 * S], [0.020 * S, -0.022 * S],
        [0.023 * S, 0.018 * S], [0.028 * S, 0.042 * S], [0, 0.044 * S]
    ], 12);
    const foreGripMesh = markNamedPart(makeMesh('bowgun_offhand_grip', foreGripGeo, matGrip));
    foreGripMesh.position.set(0, L.foreGripY, L.foreGripZ);
    foreGripMesh.rotation.x = 0.24;
    animGroup.add(foreGripMesh);
    foreGripGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.limbPivotX * 2.28, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.5));
    const yokeMesh = markNamedPart(makeMesh('bowgun_limb_trunnion_yoke', yokeGeo, matBrass));
    yokeMesh.position.set(0, L.limbY, L.limbPivotZ);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, 0.046 * S, 0.008 * S, 2, 2.4));
    const latchMesh = makeMesh('bowgun_string_latch', latchGeo, matBrass);
    latchMesh.position.set(0, L.limbY, 0.165 * S);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    // ---- 6. Articulated Recurve Bow Limbs, Twin Cams & Tensioned Bowstrings ----
    const knuckleGeo = makeLatheProfile([
        [0, -0.044 * S], [0.028 * S, -0.044 * S], [0.032 * S, -0.032 * S],
        [0.032 * S, 0.032 * S], [0.028 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const camGeo = makeLatheProfile([
        [0, -0.020 * S], [L.rCam, -0.020 * S], [L.rCam, -0.011 * S],
        [L.rCam * 0.72, -0.006 * S], [L.rCam * 0.72, 0.006 * S],
        [L.rCam, 0.011 * S], [L.rCam, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limbPivot = markNamedPart(mountPivotAtLocal(`limb_${tag}_pivot`, animGroup, [sgn * L.limbPivotX, L.limbY, L.limbPivotZ], {
            role: 'bow_limb', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [-12, 62] } : { y: [-62, 12] }
        }));

        const knuckle = makeMesh(`bowgun_limb_knuckle_${tag}`, knuckleGeo, matBrass);
        limbPivot.add(knuckle);

        const tipX = sgn * L.limbArmLen;
        const tipZ = -L.limbArmLen * 0.42;
        const limbPts = [
            [-sgn * 0.012 * S, 0, 0],
            [sgn * L.limbArmLen * 0.34, 0.006 * S, 0.016 * S],
            [sgn * L.limbArmLen * 0.72, 0.004 * S, -L.limbArmLen * 0.14],
            [tipX, 0, tipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts,
            [0.026 * S, 0.028 * S, 0.022 * S, 0.016 * S],
            14, 8,
            { profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }
        ), 0.14);
        const limbMesh = makeMesh(`bowgun_limb_arm_${tag}`, limbGeo, matArmor);
        limbPivot.add(limbMesh);
        limbGeo.dispose();

        const spinePts = [
            [sgn * 0.015 * S, 0.024 * S, 0.004 * S],
            [sgn * L.limbArmLen * 0.45, 0.028 * S, 0.004 * S],
            [sgn * L.limbArmLen * 0.82, 0.020 * S, -L.limbArmLen * 0.24]
        ];
        const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            spinePts,
            [0.014 * S, 0.015 * S, 0.010 * S],
            10, 6,
            { profile: 'd_trim', aspect: 0.7, normalHint: [0, 1, 0] }
        ), 0.12);
        const spineMesh = makeMesh(`bowgun_limb_spine_${tag}`, spineGeo, matFrame);
        limbPivot.add(spineMesh);
        spineGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const clampMesh = makeMesh(`bowgun_limb_clamp_${tag}`, clampGeo, matBrass);
        clampMesh.position.set(sgn * L.limbArmLen * 0.44, 0.005 * S, 0.006 * S);
        clampMesh.rotation.y = sgn * 0.28;
        limbPivot.add(clampMesh);
        clampGeo.dispose();

        const camMesh = makeMesh(`bowgun_limb_cam_${tag}`, camGeo, matBrass);
        camMesh.position.set(tipX, 0, tipZ);
        limbPivot.add(camMesh);

        const stringStart = [sgn * (L.limbPivotX + L.limbArmLen), L.limbY, L.limbPivotZ + tipZ];
        const stringEnd = [sgn * 0.022 * S, L.limbY, 0.165 * S];
        makeStrutBetween(`bowgun_bowstring_${tag}`, stringStart, stringEnd, 0.0052 * S, matCord, {
            embed: 0.006 * S, radialSeg: 6, parent: animGroup
        });
    }
    knuckleGeo.dispose();
    camGeo.dispose();

    // ---- 7. Recoiling Fluted Barrel, Hydraulic Pistons & Slotted Muzzle Brake ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelBaseZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const barrelProfile = [
        [0, -0.045 * S],
        [L.rBarrel * 1.38, -0.045 * S],
        [L.rBarrel * 1.38, 0.065 * S],
        [L.rBarrel * 1.12, 0.082 * S],
        [L.rBarrel * 1.12, L.barrelLen * 0.56],
        [L.rBarrel * 1.24, L.barrelLen * 0.58],
        [L.rBarrel * 1.24, L.barrelLen * 0.64],
        [L.rBarrel * 0.96, L.barrelLen * 0.66],
        [L.rBarrel * 0.96, L.barrelLen],
        [L.rBarrel * 0.52, L.barrelLen],
        [L.rBarrel * 0.52, L.barrelLen - 0.032 * S],
        [0, L.barrelLen - 0.032 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 14), 0.12);
    const barrelMesh = markNamedPart(makeMesh('bowgun_heavy_barrel', barrelGeo, matFrame));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const shroudLen = L.barrelLen * 0.52;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.95, L.rBarrel * 2.75, shroudLen, 0.012 * S, 2, 2.55));
    const shroudMesh = markNamedPart(makeMesh('bowgun_barrel_shroud', shroudGeo, matArmor));
    shroudMesh.position.set(0, 0, shroudLen * 0.5 + 0.015 * S);
    recoilPivot.add(shroudMesh);
    shroudGeo.dispose();

    const barrelRingGeo = makeLatheProfile([
        [L.rBarrel * 1.02, -0.018 * S], [L.rBarrel * 1.48, -0.018 * S],
        [L.rBarrel * 1.54, 0], [L.rBarrel * 1.48, 0.018 * S],
        [L.rBarrel * 1.02, 0.018 * S]
    ], 14);
    const midCollar = makeMesh('bowgun_barrel_collar', barrelRingGeo, matBrass);
    midCollar.position.set(0, 0, L.barrelLen * 0.61);
    midCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(midCollar);
    barrelRingGeo.dispose();

    const pistonGeo = makeLatheProfile([
        [0, -0.02 * S], [0.011 * S, -0.02 * S], [0.011 * S, L.barrelLen * 0.58], [0, L.barrelLen * 0.58]
    ], 10);
    for (const sx of [-1, 1]) {
        const piston = makeMesh(`bowgun_recoil_rod_${sx > 0 ? 'l' : 'r'}`, pistonGeo, matBrass);
        piston.position.set(sx * (L.rBarrel * 1.42), -0.016 * S, 0.01 * S);
        piston.rotation.x = Math.PI * 0.5;
        recoilPivot.add(piston);
    }
    pistonGeo.dispose();

    const brakeZ = L.barrelLen + L.brakeLen * 0.44;
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 3.15, L.rBarrel * 2.85, L.brakeLen, 0.012 * S, 2, 2.6));
    const brakeMesh = markNamedPart(makeMesh('bowgun_muzzle_brake', brakeGeo, matArmor));
    brakeMesh.position.set(0, 0, brakeZ);
    recoilPivot.add(brakeMesh);
    brakeGeo.dispose();

    const brakeCoreGeo = makeRoundedBox(L.rBarrel * 3.24, L.rBarrel * 0.72, L.brakeLen * 0.58, 0.004 * S, 1, 2.2);
    const brakeVent = makeMesh('bowgun_muzzle_heat_vent', brakeCoreGeo, matCore, false);
    brakeVent.position.set(0, 0, brakeZ);
    recoilPivot.add(brakeVent);
    brakeCoreGeo.dispose();

    const muzzleCapGeo = makeLatheProfile([
        [L.rBarrel * 0.62, -0.014 * S], [L.rBarrel * 1.32, -0.014 * S],
        [L.rBarrel * 1.38, 0.012 * S], [L.rBarrel * 0.62, 0.012 * S]
    ], 14);
    const muzzleCap = makeMesh('bowgun_muzzle_crown', muzzleCapGeo, matBrass);
    muzzleCap.position.set(0, 0, L.barrelLen + L.brakeLen - 0.008 * S);
    muzzleCap.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleCap);
    muzzleCapGeo.dispose();

    // ---- 8. Receiver Guild Emblem Decal (512px) ----
    const crestMat = makeCanvasDecal('mat_bowgun_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.80, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.20, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HBG-01', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.25 });

    mountSurfaceDecal('bowgun_receiver_badge', cowlMesh, crestMat, [0.068 * S, 0.048 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.03 * S, 0], parent: animGroup
    });

    // ---- 9. Structure Knob Attachments ('shield_plate' | 'drum_mag' | 'bare') ----
    if (attachmentStyle === 'shield_plate') {
        const shieldX = L.receiverW * 0.5 + 0.068 * S;
        const shieldZ = 0.265 * S;
        const shieldY = L.barrelY + 0.004 * S;

        makeStrutBetween('bowgun_shield_arm_top', [L.receiverW * 0.42, L.receiverY + 0.038 * S, 0.24 * S], [shieldX - 0.012 * S, shieldY + 0.036 * S, shieldZ], 0.014 * S, matBrass, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('bowgun_shield_arm_bot', [L.receiverW * 0.42, L.receiverY - 0.028 * S, 0.24 * S], [shieldX - 0.012 * S, shieldY - 0.036 * S, shieldZ], 0.014 * S, matBrass, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });

        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.088 * S, -0.095 * S], [0.082 * S, -0.072 * S], [0.098 * S, 0.0],
            [0.082 * S, 0.072 * S], [-0.088 * S, 0.095 * S], [-0.104 * S, 0.0]
        ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
        const shieldMesh = markNamedPart(makeMesh('bowgun_ballistic_shield', shieldGeo, matArmor));
        shieldMesh.position.set(shieldX, shieldY, shieldZ);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.145 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        const trimMesh = makeMesh('bowgun_shield_spine', trimGeo, matBrass);
        trimMesh.position.set(shieldX + 0.004 * S, shieldY, shieldZ);
        animGroup.add(trimMesh);
        trimGeo.dispose();

        for (const [rz, ry] of [[-0.062 * S, 0.056 * S], [0.056 * S, 0.044 * S], [-0.062 * S, -0.056 * S], [0.056 * S, -0.044 * S]]) {
            const riv = makeMesh(`bowgun_shield_rivet_${rz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'd'}`, rivetGeo, matBrass);
            riv.position.set(shieldX + 0.015 * S, shieldY + ry, shieldZ + rz);
            animGroup.add(riv);
        }

        mountSurfaceDecal('bowgun_shield_emblem', shieldMesh, crestMat, [0.092 * S, 0.092 * S], {
            face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
        });
    } else if (attachmentStyle === 'drum_mag') {
        const drumX = -(L.receiverW * 0.5 + 0.056 * S);
        const drumY = L.receiverY - 0.032 * S;
        const drumZ = 0.145 * S;

        const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.072 * S, 0.010 * S, 2, 2.4));
        const chuteMesh = makeMesh('bowgun_drum_feed_chute', chuteGeo, matBrass);
        chuteMesh.position.set(drumX + 0.042 * S, drumY + 0.022 * S, drumZ);
        animGroup.add(chuteMesh);
        chuteGeo.dispose();

        const drumProfile = [
            [0, -0.052 * S], [L.rDrum * 0.92, -0.052 * S], [L.rDrum, -0.038 * S],
            [L.rDrum, 0.038 * S], [L.rDrum * 0.92, 0.052 * S], [0, 0.052 * S]
        ];
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 16), 0.14);
        const drumMesh = markNamedPart(makeMesh('bowgun_rotary_drum', drumGeo, matArmor));
        drumMesh.position.set(drumX, drumY, drumZ);
        drumMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -0.060 * S], [0.032 * S, -0.060 * S], [0.032 * S, 0.060 * S], [0, 0.060 * S]
        ], 12);
        const hubMesh = makeMesh('bowgun_drum_hub', hubGeo, matBrass);
        hubMesh.position.set(drumX, drumY, drumZ);
        hubMesh.rotation.z = Math.PI * 0.5;
        animGroup.add(hubMesh);
        hubGeo.dispose();

        const dialMat = makeCanvasDecal('mat_bowgun_drum_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.frame;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            for (let i = 0; i < 6; i++) {
                const a = (i / 6) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28, w * 0.065, 0, Math.PI * 2);
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('24', w * 0.5, h * 0.5, w * 0.36);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20 });

        mountSurfaceDecal('bowgun_drum_gauge', drumMesh, dialMat, [L.rDrum * 1.65, L.rDrum * 1.65], {
            face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.14 * S, 0.005 * S, 2, 2.4));
        const capMesh = makeMesh('bowgun_side_rail_cap', capGeo, matBrass);
        capMesh.position.set(L.receiverW * 0.5 + 0.014 * S, L.receiverY + 0.012 * S, 0.24 * S);
        animGroup.add(capMesh);
        capGeo.dispose();
    }

    rivetGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foreGripY, L.foreGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.016 * S, L.railZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([stockMesh, receiverMesh, cowlMesh, yokeMesh], {
        name: 'col_bowgun_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([barrelMesh, shroudMesh, brakeMesh], {
        name: 'col_bowgun_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}