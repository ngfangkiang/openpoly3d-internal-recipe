// Asset: charged_contact_beam_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Heavy industrial sci-fi beam rifle with reciprocating emitter shroud, spinning plasma core, and asymmetric power conduit.
// Pivot: grip-center [0,0,0] | Forward/Muzzle: +Z | Rig: handheld_showcase

export const meta = {
    id: 'charged_contact_beam_rifle',
    name: 'Charged Contact Beam Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'beam_rifle', 'scifi', 'industrial', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        receiverBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOpticScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Contact Beam', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.44, receiverBulk: 1.0, hasOpticScope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Carbine Beam Cutter', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, receiverBulk: 0.85, hasOpticScope: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Lancer', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.56, receiverBulk: 1.18, hasOpticScope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Arc Mode', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.48, receiverBulk: 1.0, hasOpticScope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Breacher', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.40, receiverBulk: 1.15, hasOpticScope: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_trooper_helmet', 'plasma_energy_cell_pickup', 'beam_impact_burst_vfx', 'tactical_weapon_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.56, 0.44);
    const receiverBulk = clamp(options.receiverBulk, 0.85, 1.2, 1.0);
    const hasOpticScope = options.hasOpticScope !== undefined ? Boolean(options.hasOpticScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, receiverBulk, hasOpticScope, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#5B6B7C', frame: '#2E343D', barrel: '#B4C0CC', coil: '#C89246', grip: '#252930', glow: '#00E5FF' },
        epic: { armor: '#3E4658', frame: '#232730', barrel: '#BCC8D8', coil: '#B874D6', grip: '#20222A', glow: '#FF3B6B' },
        legendary: { armor: '#D69A32', frame: '#2C313A', barrel: '#C6D2DE', coil: '#D4A24C', grip: '#262A32', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        recW: 0.104 * receiverBulk * S,
        recH: 0.132 * receiverBulk * S,
        recLen: 0.33 * S,
        recCenterY: 0.128 * S,
        recCenterZ: 0.095 * S,
        barrelY: 0.146 * S,
        barrelStartZ: 0.245 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.028 * S,
        rCollar: 0.046 * S,
        recoilStroke: 0.055 * S,
        stockLen: 0.275 * S,
        stockH: 0.128 * S,
        stockW: 0.072 * S,
        rGrip: 0.023 * S,
        rCore: 0.032 * S,
        rCell: 0.026 * S,
        hasOpticScope
    });

    const recTopY = L.recCenterY + L.recH * 0.5;
    const recBotY = L.recCenterY - L.recH * 0.5;
    const muzzleZ = L.barrelStartZ + L.barrelLen + 0.014 * S;

    const matArmor = makeMat('mat_rifle_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rifle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBarrel = makeMat('mat_rifle_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCoil = makeMat('mat_rifle_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_rifle_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_rifle_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.6, pulseAmpRange: [0.35, 1.0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_armor) matByName.mat_rifle_armor.color.set(p.armor);
        if (matByName.mat_rifle_frame) matByName.mat_rifle_frame.color.set(p.frame);
        if (matByName.mat_rifle_barrel) matByName.mat_rifle_barrel.color.set(p.barrel);
        if (matByName.mat_rifle_coil) matByName.mat_rifle_coil.color.set(p.coil);
        if (matByName.mat_rifle_core) {
            matByName.mat_rifle_core.color.set(g);
            setDayEmissive(matByName.mat_rifle_core, g, 0.42);
            setNightEmissive(matByName.mat_rifle_core, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip (Locked strictly around [0, 0, 0]) & Trigger Assembly
    const gripProfile = [
        [0, -0.078 * S], [L.rGrip * 1.15, -0.074 * S], [L.rGrip * 1.05, -0.056 * S],
        [L.rGrip * 0.96, -0.012 * S], [L.rGrip * 1.06, 0.018 * S], [L.rGrip * 0.94, 0.054 * S],
        [L.rGrip * 1.18, 0.072 * S], [0, 0.076 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14, [0.92, 1.0, 1.24]);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    gripMesh.rotation.x = -0.22;
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, 2.5));
    const gripBase = makeMesh('rifle_grip_pommel', gripBaseGeo, matFrame);
    gripBase.position.set(0, -0.078 * S, -0.018 * S);
    animGroup.add(gripBase);
    gripBaseGeo.dispose();

    const guardPts = [
        [0, -0.042 * S, 0.022 * S], [0, -0.048 * S, 0.068 * S],
        [0, -0.032 * S, 0.106 * S], [0, 0.028 * S, 0.114 * S], [0, 0.068 * S, 0.106 * S]
    ];
    const trigGuardGeo = makeTaperedTube(guardPts, 0.0085 * S, 14, 8, { profile: 'rect', aspect: 1.5, normalHint: [1, 0, 0] });
    animGroup.add(makeMesh('rifle_trigger_guard', trigGuardGeo, matFrame));
    trigGuardGeo.dispose();

    const triggerGeo = makeBeveledExtrude([
        [0, 0.026 * S], [0.016 * S, 0.026 * S], [0.006 * S, -0.014 * S],
        [0.014 * S, -0.024 * S], [0.002 * S, -0.026 * S], [-0.008 * S, -0.004 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S });
    const triggerMesh = makeMesh('rifle_trigger', triggerGeo, matCoil);
    triggerMesh.position.set(0, 0.028 * S, 0.056 * S);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Heavy Rear Shoulder Stock (Strict Z < 0)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.315 * S, 0.036 * S], [-0.210 * S, 0.046 * S], [-0.125 * S, 0.074 * S],
        [-0.040 * S, 0.068 * S], [-0.040 * S, 0.168 * S], [-0.145 * S, 0.172 * S],
        [-0.315 * S, 0.160 * S]
    ], L.stockW, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const stockMesh = markNamedPart(makeMesh('rifle_shoulder_stock', stockGeo, matArmor));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 1.12, 0.142 * S, 0.038 * S, 0.010 * S, 2, 2.4));
    const buttpad = markNamedPart(makeMesh('rifle_stock_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, 0.098 * S, -0.324 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stockW * 0.90, 0.036 * S, 0.135 * S, 0.012 * S, 2, 2.5));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekRestGeo, matFrame);
    cheekRest.position.set(0, 0.174 * S, -0.195 * S);
    animGroup.add(cheekRest);
    cheekRestGeo.dispose();

    // 3. Central Receiver Chassis, Armored Shroud & Recessed Side Heat Vents
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, L.recH * 0.92, L.recLen, 0.014 * S, 2, 2.5));
    const chassisMesh = markNamedPart(makeMesh('rifle_receiver_chassis', chassisGeo, matFrame));
    chassisMesh.position.set(0, L.recCenterY, L.recCenterZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.06, L.recH * 0.54, L.recLen * 0.78, 0.016 * S, 2, 2.6, 0.94));
    const shroudMesh = markNamedPart(makeMesh('rifle_upper_shroud', shroudGeo, matArmor));
    shroudMesh.position.set(0, L.recCenterY + L.recH * 0.24, L.recCenterZ + 0.015 * S);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const lowerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.96, L.recH * 0.42, L.recLen * 0.62, 0.013 * S, 2, 2.5));
    const lowerGuard = makeMesh('rifle_lower_receiver', lowerGuardGeo, matArmor);
    lowerGuard.position.set(0, L.recCenterY - L.recH * 0.28, L.recCenterZ + 0.055 * S);
    animGroup.add(lowerGuard);
    lowerGuardGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, L.recH * 0.42, 0.135 * S, 0.012 * S, 0.008 * S, 0.004 * S,
            { face: sx > 0 ? '+x' : '-x' }
        ));
        const ventMesh = makeMesh(`rifle_side_vent_${tag}`, ventGeo, matFrame);
        ventMesh.position.set(sx * (L.recW * 0.54 + 0.004 * S), L.recCenterY - 0.006 * S, L.recCenterZ + 0.012 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        const stripGeo = makeRoundedBox(0.006 * S, 0.014 * S, 0.092 * S, 0.002 * S, 2, 2.4);
        const strip = makeMesh(`rifle_vent_glow_${idx}`, stripGeo, matCore, false);
        strip.position.set(sx * (L.recW * 0.54 + 0.007 * S), L.recCenterY - 0.006 * S, L.recCenterZ + 0.012 * S);
        animGroup.add(strip);
        stripGeo.dispose();
    }

    // 4. Open-Frame Energy Core Cradle & core_pivot (Spinning Plasma Prism)
    const coreZ = L.recCenterZ + 0.055 * S;
    const coreY = L.barrelY + 0.006 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(0.86, 0.86, 1.48);
    corePivot.add(makeMesh('rifle_plasma_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.006 * S, 8, 18);
    for (const sz of [-1, 1]) {
        const ring = makeMesh(`rifle_core_ring_${sz > 0 ? 'f' : 'b'}`, coreRingGeo, matCoil);
        ring.position.set(0, 0, sz * 0.028 * S);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.18, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    const cradleTop = makeMesh('rifle_core_cradle_top', cradleGeo, matBarrel);
    cradleTop.position.set(0, recTopY + 0.008 * S, coreZ);
    animGroup.add(cradleTop);
    cradleGeo.dispose();

    // 5. Forend Handguard, Offhand Grip & Underbarrel Capacitor
    const handguardLen = Math.min(L.barrelLen * 0.56, 0.25 * S);
    const handguardZ = L.barrelStartZ + handguardLen * 0.48;
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.86, 0.082 * S, handguardLen, 0.015 * S, 2, 2.5, 0.92));
    const handguard = markNamedPart(makeMesh('rifle_handguard', handguardGeo, matArmor));
    handguard.position.set(0, L.barrelY - 0.048 * S, handguardZ);
    animGroup.add(handguard);
    handguardGeo.dispose();

    const offhandPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.036 * S, handguardLen * 0.72, 0.010 * S, 2, 2.4));
    const offhandPad = markNamedPart(makeMesh('rifle_offhand_grip_pad', offhandPadGeo, matGrip));
    offhandPad.position.set(0, L.barrelY - 0.088 * S, handguardZ + 0.012 * S);
    animGroup.add(offhandPad);
    offhandPadGeo.dispose();

    const capProfile = [
        [0, 0], [0.020 * S, 0.004 * S], [0.024 * S, 0.022 * S],
        [0.024 * S, 0.115 * S], [0.018 * S, 0.132 * S], [0, 0.136 * S]
    ];
    const underCapGeo = makeLatheProfile(capProfile, 12);
    const underCap = makeMesh('rifle_underbarrel_capacitor', underCapGeo, matCoil);
    underCap.rotation.x = Math.PI * 0.5;
    underCap.position.set(0, L.barrelY - 0.052 * S, L.barrelStartZ + handguardLen * 0.65);
    animGroup.add(underCap);
    underCapGeo.dispose();

    // 6. Reciprocating Emitter Assembly (recoil_slide_pivot: strict -Z prismatic_slide)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilSlideOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const barrelProfile = [
        [0, -0.025 * S], [L.rBarrel * 1.18, -0.020 * S], [L.rBarrel * 1.18, L.barrelLen * 0.18],
        [L.rBarrel * 0.96, L.barrelLen * 0.22], [L.rBarrel * 0.96, L.barrelLen * 0.78],
        [L.rCollar * 1.05, L.barrelLen * 0.84], [L.rCollar * 1.12, L.barrelLen * 0.96],
        [L.rBarrel * 0.84, L.barrelLen], [0, L.barrelLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 16);
    const barrelMesh = markNamedPart(makeMesh('rifle_emitter_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilSlideOffset.add(barrelMesh);
    barrelGeo.dispose();

    const finProfile = [
        [0, 0], [L.rBarrel * 1.56, 0.003 * S], [L.rBarrel * 1.62, 0.012 * S],
        [L.rBarrel * 1.56, 0.022 * S], [0, 0.025 * S]
    ];
    const finGeo = makeLatheProfile(finProfile, 14);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`rifle_cooling_fin_${i + 1}`, finGeo, i === 1 ? matCoil : matFrame);
        fin.rotation.x = Math.PI * 0.5;
        fin.position.set(0, 0, L.barrelLen * (0.28 + i * 0.19));
        recoilSlideOffset.add(fin);
    }
    finGeo.dispose();

    // 3 Radial Contact-Beam Focusing Prongs (strictly outside bore corridor & z <= barrelLen)
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.012 * S], [L.barrelLen * 0.30, -0.008 * S], [L.barrelLen * 0.33, 0.006 * S],
        [L.barrelLen * 0.24, 0.018 * S], [0, 0.016 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.14);
    const prongAngles = [Math.PI * 0.16, Math.PI * 0.84, -Math.PI * 0.5];
    for (let i = 0; i < prongAngles.length; i++) {
        const ang = prongAngles[i];
        const prong = makeMesh(`rifle_emitter_prong_${i + 1}`, prongGeo, matArmor);
        const rProng = L.rCollar * 1.06;
        prong.position.set(Math.cos(ang) * rProng, Math.sin(ang) * rProng, L.barrelLen * 0.65);
        prong.rotation.z = ang - Math.PI * 0.5;
        recoilSlideOffset.add(prong);
    }
    prongGeo.dispose();

    const muzzleGlowGeo = new THREE.TorusGeometry(L.rBarrel * 0.78, 0.0055 * S, 8, 18);
    const muzzleGlow = makeMesh('rifle_muzzle_emitter_ring', muzzleGlowGeo, matCore, false);
    muzzleGlow.position.set(0, 0, L.barrelLen - 0.004 * S);
    recoilSlideOffset.add(muzzleGlow);
    muzzleGlowGeo.dispose();

    // 7. Asymmetric Hero Accents: Left-Side (+X) Power Cell & Conduit + Right-Side (-X) Telemetry Decal
    const cellProfile = [
        [0, 0], [L.rCell * 0.88, 0.006 * S], [L.rCell, 0.020 * S],
        [L.rCell, 0.112 * S], [L.rCell * 0.84, 0.128 * S], [0, 0.132 * S]
    ];
    const cellGeo = makeLatheProfile(cellProfile, 12);
    const cellMesh = markNamedPart(makeMesh('rifle_side_power_cell', cellGeo, matCoil));
    cellMesh.rotation.x = Math.PI * 0.5;
    cellMesh.position.set(L.recW * 0.58, L.recCenterY - 0.018 * S, L.recCenterZ - 0.055 * S);
    animGroup.add(cellMesh);
    cellGeo.dispose();

    const cellClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, 0.032 * S, 0.006 * S, 2, 2.4));
    const cellClamp = makeMesh('rifle_cell_bracket', cellClampGeo, matFrame);
    cellClamp.position.set(L.recW * 0.48, L.recCenterY - 0.018 * S, L.recCenterZ + 0.008 * S);
    animGroup.add(cellClamp);
    cellClampGeo.dispose();

    const conduitPts = [
        [L.recW * 0.58, L.recCenterY - 0.018 * S, L.recCenterZ + 0.068 * S],
        [L.recW * 0.64, L.recCenterY - 0.036 * S, L.barrelStartZ - 0.02 * S],
        [L.recW * 0.42, L.barrelY - 0.048 * S, L.barrelStartZ + 0.055 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, [0.010 * S, 0.011 * S, 0.010 * S], 14, 8);
    animGroup.add(makeMesh('rifle_power_conduit', conduitGeo, matGrip));
    conduitGeo.dispose();

    // 8. Top Rail & Optional Armored Holosight Scope (structure knob)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.255 * S, 0.004 * S, 2, 2.5));
    const topRail = markNamedPart(makeMesh('rifle_top_rail', railGeo, matFrame));
    topRail.position.set(0, recTopY + 0.012 * S, L.recCenterZ + 0.008 * S);
    animGroup.add(topRail);
    railGeo.dispose();

    if (hasOpticScope) {
        const scopeY = recTopY + 0.056 * S;
        const scopeZ = L.recCenterZ - 0.008 * S;
        const scopeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.118 * S, 0.006 * S, 2, 2.4));
        const scopeBase = makeMesh('rifle_optic_mount', scopeBaseGeo, matFrame);
        scopeBase.position.set(0, recTopY + 0.028 * S, scopeZ);
        animGroup.add(scopeBase);
        scopeBaseGeo.dispose();

        const scopeHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.132 * S, 0.012 * S, 2, 2.5));
        const scopeHood = markNamedPart(makeMesh('rifle_optic_housing', scopeHoodGeo, matArmor));
        scopeHood.position.set(0, scopeY, scopeZ);
        animGroup.add(scopeHood);
        scopeHoodGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(0.021 * S, 0.021 * S, 0.008 * S, 14);
        lensGeo.rotateX(Math.PI * 0.5);
        for (const sz of [-1, 1]) {
            const lens = makeMesh(`rifle_optic_lens_${sz > 0 ? 'f' : 'b'}`, lensGeo, matGlass, false);
            lens.position.set(0, scopeY, scopeZ + sz * 0.065 * S);
            animGroup.add(lens);
        }
        lensGeo.dispose();

        const dialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const dial = makeMesh('rifle_optic_turret', dialGeo, matCoil);
        dial.position.set(0, scopeY + 0.026 * S, scopeZ);
        animGroup.add(dial);
        dialGeo.dispose();
    }

    // 9. Industrial Rivets & 512px Holographic Charge Telemetry Decal
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const zOff of [-0.08 * S, 0.095 * S]) {
            const riv = makeMesh(`rifle_rivet_${sx > 0 ? 'l' : 'r'}_${zOff > 0 ? 'f' : 'b'}`, rivetGeo, matBarrel);
            riv.position.set(sx * (L.recW * 0.53), L.recCenterY + L.recH * 0.24, L.recCenterZ + zOff);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const hudMat = makeCanvasDecal('mat_rifle_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('BEAM 98%', 34, 86, w - 68);
        for (let i = 0; i < 8; i++) {
            ctx2d.fillStyle = i < 7 ? glowHex : '#384454';
            ctx2d.fillRect(34 + i * 54, 118, 42, 68);
        }
        ctx2d.fillStyle = '#E6A83A';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CONTACT-MK4', 34, 224, w - 68);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_telemetry_screen', shroudMesh, hudMat, [0.115 * S, 0.052 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const stencilMat = makeCanvasDecal('mat_rifle_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(16, 20, w - 32, 34);
        ctx2d.fillStyle = '#F2C14E';
        for (let i = 0; i < 7; i++) {
            ctx2d.fillRect(24 + i * 32, 24, 16, 26);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('CB-04', 24, 110, w - 48);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.10 });
    mountSurfaceDecal('rifle_stock_stencil', stockMesh, stencilMat, [0.095 * S, 0.048 * S], {
        face: '+x', offsetUV: [-0.03 * S, 0.01 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 10. Strongly-Bound Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.092 * S, handguardZ + 0.012 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, recTopY + 0.022 * S, L.recCenterZ - 0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_rifle_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}