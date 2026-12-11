// Asset: ion_scattergun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (muzzle +Z)
// Features: Chunky sci-fi ion scattergun, prismatic pump recoil slide, spinning plasma core, 512px HUD

export const meta = {
    id: 'ion_scattergun',
    name: 'Ion Scattergun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'shotgun', 'scattergun', 'scifi', 'ion', 'ranged', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.115, min: 0.095, max: 0.145, step: 0.01 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_choke', options: ['stripped', 'holo_choke', 'heavy_capacitor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Ion Scattergun', values: { rarity: 'epic', accentColor: '', barrelLength: 0.48, shroudWidth: 0.115, attachmentStyle: 'holo_choke', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Shorty', values: { rarity: 'rare', accentColor: '', barrelLength: 0.36, shroudWidth: 0.095, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Overcharged Siege Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.62, shroudWidth: 0.145, attachmentStyle: 'heavy_capacitor', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cryo-Arc Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, shroudWidth: 0.115, attachmentStyle: 'holo_choke', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Capacitor Heavy', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.44, shroudWidth: 0.135, attachmentStyle: 'heavy_capacitor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_sidearm', 'ion_energy_cell', 'tactical_trooper_helmet', 'cyber_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const shroudWidth = clamp(options.shroudWidth, 0.095, 0.145, 0.115);
    const attachmentStyle = pick(options.attachmentStyle, ['stripped', 'holo_choke', 'heavy_capacitor'], 'holo_choke');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, shroudWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { primary: '#566478', trim: '#B8C4D0', core: '#2E3440', grip: '#323741', accent: '#2F81F7', stripe: '#E4ECF4' },
        epic: { primary: '#DCE4EC', trim: '#8E99A8', core: '#2A303A', grip: '#2D323B', accent: '#00E5FF', stripe: '#FF6B35' },
        legendary: { primary: '#3A4252', trim: '#D4A24C', core: '#22262E', grip: '#282C34', accent: '#FF9E2C', stripe: '#F4D078' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.accent);

    const barrelStartZ = 0.21 * S;
    const barrelEndZ = barrelStartZ + barrelLength * S;
    const muzzleMaxZ = barrelEndZ + (attachmentStyle === 'stripped' ? 0.022 : 0.044) * S;

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        shroudW: shroudWidth * S,
        shroudHalfW: shroudWidth * 0.5 * S,
        recvW: shroudWidth * 0.92 * S,
        recvHalfW: shroudWidth * 0.46 * S,
        recvH: 0.132 * S,
        recvY: 0.118 * S,
        recvRearZ: -0.065 * S,
        recvFrontZ: 0.235 * S,
        barrelY: 0.138 * S,
        barrelStartZ,
        barrelEndZ,
        muzzleMaxZ,
        muzzleZ: muzzleMaxZ + 0.014 * S,
        rBarrelOuter: 0.026 * S,
        rBarrelInner: 0.018 * S,
        rCore: 0.030 * S,
        coreZ: 0.135 * S,
        forendY: 0.072 * S,
        slideRestZ: barrelStartZ + barrelLength * 0.44 * S,
        slideLen: clamp(barrelLength * 0.46, 0.15, 0.25, 0.20) * S,
        slideStroke: 0.062 * S,
        topRailY: 0.194 * S,
        stockRearZ: -0.275 * S,
        hudW: shroudWidth * 0.68 * S,
        hudH: 0.042 * S
    });

    const matPrimary = makeMat('mat_ion_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_ion_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_ion_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_ion_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_ion_rubber', 'secondary_trim', {
        color: '#23272F', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_ion_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_ion_glass', 'glass_clear', {
        color: '#A8E6FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_ion_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matEmissive, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    const hudDecalMat = makeCanvasDecal('mat_ion_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 112px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('08', 36, h * 0.48, 170);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ION CELL', 226, h * 0.32, 240);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#26394D';
            ctx2d.fillRect(228 + i * 38, h * 0.56, 28, 46);
        }
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.10, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.52,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.52,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_ion_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(26, 26, 46, h - 52);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SG-08', 92, h * 0.42, 370);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 32px monospace';
        ctx2d.fillText('SCATTER ION', 92, h * 0.74, 370);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_ion_primary) matByName.mat_ion_primary.color.set(p.primary);
        if (matByName.mat_ion_metal) matByName.mat_ion_metal.color.set(p.trim);
        if (matByName.mat_ion_core) matByName.mat_ion_core.color.set(p.core);
        if (matByName.mat_ion_stripe) matByName.mat_ion_stripe.color.set(p.stripe);
        if (matByName.mat_ion_emissive) {
            matByName.mat_ion_emissive.color.set(g);
            setDayEmissive(matByName.mat_ion_emissive, g, 0.48);
            setNightEmissive(matByName.mat_ion_emissive, g, 1.55);
        }
        if (matByName.mat_ion_ammo_hud) {
            setDayEmissive(matByName.mat_ion_ammo_hud, g, 0.52);
            setNightEmissive(matByName.mat_ion_ammo_hud, g, 1.35);
        }
    });

    // ---- 1. Ergonomic Pistol Grip (Center strictly at [0, 0, 0]) ----
    const gripGroup = markNamedPart(makeGroup('weapon_pistol_grip'));
    const gripProfileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.082 * S], [0.034 * S, 0.082 * S], [0.028 * S, 0.026 * S],
        [0.016 * S, -0.056 * S], [0.012 * S, -0.092 * S], [-0.044 * S, -0.084 * S],
        [-0.038 * S, -0.030 * S], [-0.028 * S, 0.032 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    gripGroup.add(makeMesh('grip_body', gripProfileGeo, matGrip));
    gripProfileGeo.dispose();

    const gripPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.4));
    const gripPommel = makeMesh('grip_pommel_cap', gripPommelGeo, matMetal);
    gripPommel.position.set(0, -0.092 * S, -0.016 * S);
    gripGroup.add(gripPommel);
    gripPommelGeo.dispose();

    for (const sx of [-1, 1]) {
        const swellGeo = makeRoundedBox(0.012 * S, 0.092 * S, 0.040 * S, 0.005 * S, 2, 2.4);
        const swell = makeMesh(`grip_palm_panel_${sx > 0 ? 'l' : 'r'}`, swellGeo, matRubber);
        swell.position.set(sx * 0.024 * S, -0.008 * S, -0.004 * S);
        swell.rotation.x = 0.16;
        gripGroup.add(swell);
        swellGeo.dispose();
    }

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.024 * S, 0.068 * S], [0.118 * S, 0.068 * S], [0.118 * S, 0.016 * S],
        [0.084 * S, -0.004 * S], [0.020 * S, -0.004 * S], [0.020 * S, 0.012 * S],
        [0.078 * S, 0.012 * S], [0.098 * S, 0.026 * S], [0.098 * S, 0.054 * S], [0.024 * S, 0.054 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    gripGroup.add(makeMesh('trigger_guard', trigGuardGeo, matCore));
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0.052 * S, 0.056 * S], [0.066 * S, 0.056 * S], [0.058 * S, 0.024 * S], [0.044 * S, 0.028 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    gripGroup.add(makeMesh('trigger_blade', triggerGeo, matMetal));
    triggerGeo.dispose();
    animGroup.add(gripGroup);

    // ---- 2. Chunky Buttstock (strictly z < 0) ----
    const stockGroup = markNamedPart(makeGroup('weapon_buttstock'));
    const stockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.045 * S, 0.166 * S], [-0.258 * S, 0.150 * S], [-0.264 * S, 0.022 * S],
        [-0.214 * S, 0.018 * S], [-0.145 * S, 0.062 * S], [-0.045 * S, 0.074 * S]
    ], L.recvW * 0.72, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    stockGroup.add(makeMesh('stock_chassis', stockBodyGeo, matPrimary));
    stockBodyGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.80, 0.036 * S, 0.135 * S, 0.012 * S, 2, 2.5));
    const cheek = makeMesh('stock_cheek_rest', cheekGeo, matGrip);
    cheek.position.set(0, 0.166 * S, -0.152 * S);
    cheek.rotation.x = 0.06;
    stockGroup.add(cheek);
    cheekGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.82, 0.146 * S, 0.028 * S, 0.010 * S, 2, 2.5));
    const buttpad = makeMesh('stock_buttpad', buttpadGeo, matRubber);
    buttpad.position.set(0, 0.086 * S, L.stockRearZ + 0.012 * S);
    stockGroup.add(buttpad);
    buttpadGeo.dispose();

    stockGroup.add(makeStrutBetween('stock_lower_brace', [0, -0.082 * S, -0.026 * S], [0, 0.036 * S, -0.228 * S], [0.014 * S, 0.016 * S], matCore, { embed: 0.016 * S }));
    animGroup.add(stockGroup);

    // ---- 3. Multi-Layer Receiver & Ion Chamber ----
    const recvGroup = markNamedPart(makeGroup('weapon_receiver'));
    const recvCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.86, L.recvH * 0.88, 0.30 * S, 0.014 * S, 2, 2.5));
    const recvCore = makeMesh('receiver_inner_core', recvCoreGeo, matCore);
    recvCore.position.set(0, L.recvY, 0.085 * S);
    recvGroup.add(recvCore);
    recvCoreGeo.dispose();

    const upperShroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.recvRearZ, 0.104 * S], [L.recvFrontZ, 0.104 * S], [L.recvFrontZ + 0.028 * S, 0.148 * S],
        [L.recvFrontZ - 0.014 * S, 0.188 * S], [L.recvRearZ + 0.014 * S, 0.188 * S], [L.recvRearZ - 0.012 * S, 0.148 * S]
    ], L.shroudW, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const upperShroud = makeMesh('receiver_upper_shroud', upperShroudGeo, matPrimary);
    recvGroup.add(upperShroud);
    upperShroudGeo.dispose();

    const lowerRecvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.94, 0.062 * S, 0.255 * S, 0.012 * S, 2, 2.4));
    const lowerRecv = makeMesh('receiver_lower_frame', lowerRecvGeo, matMetal);
    lowerRecv.position.set(0, 0.078 * S, 0.102 * S);
    recvGroup.add(lowerRecv);
    lowerRecvGeo.dispose();

    const stripeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW + 0.010 * S, 0.022 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    const stripeBand = makeMesh('receiver_accent_collar', stripeBandGeo, matStripe);
    stripeBand.position.set(0, 0.168 * S, 0.032 * S);
    recvGroup.add(stripeBand);
    stripeBandGeo.dispose();

    // Recessed Side Ion Vent Panels (+X and -X)
    for (const sx of [-1, 1]) {
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.022 * S, 0.054 * S, 0.132 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const vent = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
        vent.position.set(sx * (L.shroudHalfW + 0.005 * S), L.barrelY - 0.004 * S, L.coreZ);
        recvGroup.add(vent);
        ventGeo.dispose();

        const glassWinGeo = makeRoundedBox(0.008 * S, 0.034 * S, 0.106 * S, 0.003 * S, 2, 2.2);
        const glassWin = makeMesh(`chamber_glass_${sx > 0 ? 'l' : 'r'}`, glassWinGeo, matGlass, false);
        glassWin.position.set(sx * (L.shroudHalfW + 0.008 * S), L.barrelY - 0.004 * S, L.coreZ);
        recvGroup.add(glassWin);
        glassWinGeo.dispose();
    }

    // Rear HUD Hood & 512px Ammo Counter Decal
    const hudHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hudW + 0.016 * S, L.hudH + 0.014 * S, 0.032 * S, 0.007 * S, 2, 2.4));
    const hudHood = makeMesh('receiver_hud_hood', hudHoodGeo, matCore);
    hudHood.position.set(0, 0.164 * S, L.recvRearZ - 0.008 * S);
    recvGroup.add(hudHood);
    hudHoodGeo.dispose();

    mountSurfaceDecal('ion_ammo_hud_decal', hudHood, hudDecalMat, [L.hudW, L.hudH], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: recvGroup
    });
    mountSurfaceDecal('ion_side_badge_decal', upperShroud, badgeDecalMat, [0.118 * S, 0.044 * S], {
        face: '+x', offsetUV: [-0.072 * S, 0.008 * S], surfaceOffset: 0.0045 * S, parent: recvGroup
    });

    // Asymmetric Detail: Left (+X) Power Conduit & Right (-X) Heat Exhaust + Charging Lever
    const conduitGeo = makeTaperedTube([
        [L.recvHalfW * 0.72, 0.112 * S, -0.14 * S],
        [L.shroudHalfW + 0.022 * S, 0.098 * S, -0.04 * S],
        [L.shroudHalfW + 0.024 * S, 0.114 * S, 0.055 * S],
        [L.shroudHalfW + 0.006 * S, 0.128 * S, 0.095 * S]
    ], 0.011 * S, 14, 8);
    recvGroup.add(makeMesh('side_power_conduit_l', conduitGeo, matRubber));
    conduitGeo.dispose();

    const exhaustGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.082 * S, 0.006 * S, 2, 2.4));
    const exhaust = makeMesh('side_heat_manifold_r', exhaustGeo, matMetal);
    exhaust.position.set(-(L.shroudHalfW + 0.012 * S), 0.158 * S, 0.025 * S);
    recvGroup.add(exhaust);
    exhaustGeo.dispose();

    const chargeLeverGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.009 * S, 0.024 * S], [0.014 * S, 0.028 * S], [0.014 * S, 0.040 * S], [0, 0.040 * S]
    ], 10);
    const chargeLever = makeMesh('charging_handle_r', chargeLeverGeo, matMetal);
    chargeLever.position.set(-(L.shroudHalfW + 0.002 * S), 0.168 * S, 0.185 * S);
    chargeLever.rotation.z = Math.PI * 0.5;
    recvGroup.add(chargeLever);
    chargeLeverGeo.dispose();

    // Top Picatinny Rail
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.014 * S, 0.24 * S, 0.004 * S, 2, 2.4));
    const railBase = makeMesh('top_optic_rail_base', railBaseGeo, matCore);
    railBase.position.set(0, L.topRailY, 0.11 * S);
    recvGroup.add(railBase);
    railBaseGeo.dispose();

    const railToothGeo = makeRoundedBox(0.044 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const tooth = makeMesh(`top_rail_lug_${i}`, railToothGeo, matMetal);
        tooth.position.set(0, L.topRailY + 0.009 * S, 0.012 * S + i * 0.038 * S);
        recvGroup.add(tooth);
    }
    railToothGeo.dispose();
    animGroup.add(recvGroup);

    // ---- 4. Spinning Ion Energy Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY - 0.004 * S, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreCrystalGeo.scale(1.05, 0.85, 2.25);
    corePivot.add(makeMesh('ion_plasma_core', coreCrystalGeo, matEmissive, false));
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.006 * S, 6, 12);
    for (const dz of [-0.036 * S, 0.036 * S]) {
        const ring = makeMesh(`ion_core_ring_${dz > 0 ? 'f' : 'b'}`, coreRingGeo, matMetal);
        ring.position.set(0, 0, dz);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    // ---- 5. Barrel, Ion Coils & Zero-Obstruction Muzzle Diffuser (+Z) ----
    const barrelGroup = markNamedPart(makeGroup('weapon_barrel_assembly'));
    const barrelPts = [
        [0, 0], [L.rBarrelOuter, 0], [L.rBarrelOuter * 1.06, L.barrelLen * 0.25],
        [L.rBarrelOuter * 0.96, L.barrelLen * 0.78], [L.rBarrelOuter * 1.12, L.barrelLen * 0.92],
        [L.rBarrelOuter * 1.12, L.barrelLen], [L.rBarrelInner, L.barrelLen],
        [L.rBarrelInner, L.barrelLen * 0.88], [0, L.barrelLen * 0.88]
    ];
    const mainBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelPts, 14), 0.12);
    const mainBarrel = makeMesh('main_ion_barrel', mainBarrelGeo, matCore);
    mainBarrel.position.set(0, L.barrelY, L.barrelStartZ);
    mainBarrel.rotation.x = Math.PI * 0.5;
    barrelGroup.add(mainBarrel);
    mainBarrelGeo.dispose();

    // Lower Magazine / Accelerator Guide Tube
    const magLen = L.barrelLen * 0.86;
    const magTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, magLen], [0.015 * S, magLen + 0.014 * S], [0, magLen + 0.014 * S]
    ], 12), 0.10);
    const magTube = makeMesh('under_accelerator_tube', magTubeGeo, matMetal);
    magTube.position.set(0, L.forendY, L.barrelStartZ - 0.01 * S);
    magTube.rotation.x = Math.PI * 0.5;
    barrelGroup.add(magTube);
    magTubeGeo.dispose();

    // Barrel Shroud Bridge & Cooling Coils
    const shroudTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.76, 0.036 * S, L.barrelLen * 0.82, 0.010 * S, 2, 2.5));
    const shroudTop = makeMesh('barrel_upper_shroud', shroudTopGeo, matPrimary);
    shroudTop.position.set(0, L.barrelY + 0.030 * S, L.barrelStartZ + L.barrelLen * 0.42);
    barrelGroup.add(shroudTop);
    shroudTopGeo.dispose();

    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rBarrelOuter * 1.38, -0.012 * S], [L.rBarrelOuter * 1.48, 0],
        [L.rBarrelOuter * 1.38, 0.012 * S], [0, 0.012 * S]
    ], 12), 0.14);
    const coilGlowGeo = new THREE.TorusGeometry(L.rBarrelOuter * 1.42, 0.005 * S, 6, 14);
    const coilFracs = [0.22, 0.52, 0.80];
    for (let i = 0; i < coilFracs.length; i++) {
        const cz = L.barrelStartZ + L.barrelLen * coilFracs[i];
        const coil = makeMesh(`ion_coil_ring_${i}`, coilGeo, matMetal);
        coil.position.set(0, L.barrelY, cz);
        coil.rotation.x = Math.PI * 0.5;
        barrelGroup.add(coil);

        const glowRing = makeMesh(`ion_coil_glow_${i}`, coilGlowGeo, matEmissive, false);
        glowRing.position.set(0, L.barrelY, cz);
        barrelGroup.add(glowRing);
    }
    coilGeo.dispose();
    coilGlowGeo.dispose();

    // Barrel-to-Mag Clamp Collar
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.64, 0.102 * S, 0.036 * S, 0.009 * S, 2, 2.4));
    const barrelClamp = makeMesh('front_barrel_clamp', clampGeo, matCore);
    barrelClamp.position.set(0, (L.barrelY + L.forendY) * 0.5, L.barrelStartZ + L.barrelLen * 0.84);
    barrelGroup.add(barrelClamp);
    clampGeo.dispose();

    // Wide Scattergun Muzzle Choke (Zero-Obstruction +Z Bore Corridor)
    const chokeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.88, 0.072 * S, 0.044 * S, 0.010 * S, 2, 2.5));
    const chokeCollar = makeMesh('muzzle_choke_collar', chokeCollarGeo, matMetal);
    chokeCollar.position.set(0, L.barrelY, L.barrelEndZ - 0.018 * S);
    barrelGroup.add(chokeCollar);
    chokeCollarGeo.dispose();

    const chokeVaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.028 * S], [0.038 * S, -0.036 * S], [0.044 * S, 0.036 * S], [-0.022 * S, 0.028 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const vane = makeMesh(`muzzle_diffuser_vane_${sx > 0 ? 'l' : 'r'}`, chokeVaneGeo, attachmentStyle === 'stripped' ? matCore : matPrimary);
        vane.position.set(sx * (L.rBarrelOuter + 0.024 * S), L.barrelY, L.barrelEndZ);
        vane.rotation.y = sx * 0.14;
        barrelGroup.add(vane);
    }
    chokeVaneGeo.dispose();

    // Domed Hero Rivets on Receiver & Clamp
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.022 * S, 0.205 * S]) {
            const riv = makeMesh(`recv_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.shroudHalfW + 0.003 * S), 0.172 * S, rz);
            barrelGroup.add(riv);
        }
    }
    rivetGeo.dispose();
    animGroup.add(barrelGroup);

    // ---- 6. Prismatic Recoil / Pump Slide (`recoil_slide_pivot`, slides backward -Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.forendY, L.slideRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.94, 0.068 * S, L.slideLen, 0.014 * S, 2, 2.5));
    recoilPivot.add(makeMesh('pump_forend_body', forendGeo, matGrip));
    forendGeo.dispose();

    const ribGeo = makeRoundedBox(L.shroudW * 0.99, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.3);
    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh(`pump_grip_rib_${i + 2}`, ribGeo, matRubber);
        rib.position.set(0, -0.004 * S, i * (L.slideLen * 0.16));
        recoilPivot.add(rib);
    }
    ribGeo.dispose();

    const handStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.72, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.4));
    const handStop = makeMesh('pump_front_handstop', handStopGeo, matMetal);
    handStop.position.set(0, -0.036 * S, L.slideLen * 0.44);
    recoilPivot.add(handStop);
    handStopGeo.dispose();

    // ---- 7. Structure Knob Variants (`attachmentStyle`: stripped | holo_choke | heavy_capacitor) ----
    if (attachmentStyle === 'stripped') {
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const rearSight = makeMesh('iron_sight_rear', rearSightGeo, matMetal);
        rearSight.position.set(0, L.topRailY + 0.020 * S, 0.022 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const frontSight = makeMesh('iron_sight_front', frontSightGeo, matMetal);
        frontSight.position.set(0, L.barrelY + 0.056 * S, L.barrelEndZ - 0.038 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();
    } else {
        // Reflex Holographic Optic on Top Rail (strictly above bore)
        const opticGroup = markNamedPart(makeGroup('holo_optic_assembly'));
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.098 * S, 0.006 * S, 2, 2.4));
        const opticBase = makeMesh('holo_optic_base', opticBaseGeo, matCore);
        opticBase.position.set(0, L.topRailY + 0.018 * S, 0.125 * S);
        opticGroup.add(opticBase);
        opticBaseGeo.dispose();

        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.042 * S, 0], [0.044 * S, 0], [0.034 * S, 0.052 * S], [-0.032 * S, 0.052 * S]
        ], 0.058 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.026 * S, 0.010 * S], [0.028 * S, 0.010 * S], [0.022 * S, 0.040 * S], [-0.020 * S, 0.040 * S]]]
        }), 0.14);
        const opticHood = makeMesh('holo_optic_hood', opticHoodGeo, matPrimary);
        opticHood.position.set(0, L.topRailY + 0.026 * S, 0.125 * S);
        opticGroup.add(opticHood);
        opticHoodGeo.dispose();

        const opticLensGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const opticLens = makeMesh('holo_optic_lens', opticLensGeo, matGlass, false);
        opticLens.position.set(0, L.topRailY + 0.050 * S, 0.125 * S);
        opticGroup.add(opticLens);
        opticLensGeo.dispose();

        const reticleGeo = new THREE.TorusGeometry(0.011 * S, 0.0022 * S, 6, 12);
        const reticle = makeMesh('holo_optic_reticle', reticleGeo, matEmissive, false);
        reticle.position.set(0, L.topRailY + 0.050 * S, 0.125 * S);
        opticGroup.add(reticle);
        reticleGeo.dispose();
        animGroup.add(opticGroup);

        // Extended Scattergun Top/Bottom Choke Fins (clear of bore)
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.052 * S, 0.004 * S, 2, 2.4));
        const topFin = makeMesh('muzzle_choke_fin_top', finGeo, matMetal);
        topFin.position.set(0, L.barrelY + L.rBarrelOuter + 0.020 * S, L.barrelEndZ + 0.014 * S);
        animGroup.add(topFin);
        const botFin = makeMesh('muzzle_choke_fin_bot', finGeo, matMetal);
        botFin.position.set(0, L.barrelY - L.rBarrelOuter - 0.020 * S, L.barrelEndZ + 0.014 * S);
        animGroup.add(botFin);
        finGeo.dispose();
    }

    if (attachmentStyle === 'heavy_capacitor') {
        const capGroup = markNamedPart(makeGroup('heavy_capacitor_pods'));
        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.088 * S], [0.022 * S, -0.088 * S], [0.028 * S, -0.068 * S],
            [0.028 * S, 0.068 * S], [0.020 * S, 0.088 * S], [0, 0.088 * S]
        ], 12), 0.14);
        const podStripGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.112 * S, 0.003 * S, 1, 2.2);
        for (const sx of [-1, 1]) {
            const pod = makeMesh(`capacitor_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matMetal);
            pod.position.set(sx * (L.shroudHalfW + 0.026 * S), L.barrelY + 0.016 * S, L.barrelStartZ + L.barrelLen * 0.34);
            pod.rotation.x = Math.PI * 0.5;
            capGroup.add(pod);

            const strip = makeMesh(`capacitor_glow_${sx > 0 ? 'l' : 'r'}`, podStripGeo, matEmissive, false);
            strip.position.set(sx * (L.shroudHalfW + 0.052 * S), L.barrelY + 0.016 * S, L.barrelStartZ + L.barrelLen * 0.34);
            capGroup.add(strip);

            capGroup.add(makeStrutBetween(
                `capacitor_mount_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.shroudHalfW * 0.6), L.barrelY + 0.016 * S, L.barrelStartZ + L.barrelLen * 0.34],
                [sx * (L.shroudHalfW + 0.020 * S), L.barrelY + 0.016 * S, L.barrelStartZ + L.barrelLen * 0.34],
                0.012 * S, matCore, { embed: 0.010 * S }
            ));
        }
        podGeo.dispose();
        podStripGeo.dispose();

        const stabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.088 * S, 0.008 * S, 2, 2.4));
        const stab = makeMesh('underbarrel_ion_stabilizer', stabGeo, matCore);
        stab.position.set(0, L.forendY - 0.028 * S, L.barrelEndZ - 0.068 * S);
        capGroup.add(stab);
        stabGeo.dispose();
        animGroup.add(capGroup);
    }

    // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.forendY - 0.018 * S, L.slideRestZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.014 * S, 0.125 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.forendY - 0.042 * S, L.barrelEndZ - 0.068 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });

    const bodyHalfZ = (L.muzzleMaxZ - L.stockRearZ) * 0.5;
    const bodyCenterZ = (L.muzzleMaxZ + L.stockRearZ) * 0.5;
    addCollider({
        name: 'col_scattergun_body', type: 'box', parentNode: animGroup,
        center: [0, L.recvY + 0.012 * S, bodyCenterZ],
        halfExtents: [L.shroudHalfW + (attachmentStyle === 'heavy_capacitor' ? 0.048 * S : 0.016 * S), 0.095 * S, bodyHalfZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_scattergun_grip', type: 'box', parentNode: animGroup,
        center: [0, -0.024 * S, -0.008 * S],
        halfExtents: [0.032 * S, 0.076 * S, 0.046 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}