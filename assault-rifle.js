// Asset: assault_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky Stylized Tactical Assault Rifle (handheld_weapon / handheld_showcase)
export const meta = {
    id: 'assault_rifle',
    name: 'Tactical Assault Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'optic_mount'],
    sceneTags: ['weapon', 'rifle', 'assault_rifle', 'firearm', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        stockLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.30, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_suppressor', options: ['iron_sights', 'holo_reflex', 'holo_suppressor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Carbine', values: { rarity: 'epic', accentColor: '', barrelLength: 0.34, stockLength: 0.24, attachmentStyle: 'holo_suppressor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Short Rifle', values: { rarity: 'common', accentColor: '', barrelLength: 0.24, stockLength: 0.16, attachmentStyle: 'iron_sights', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Marksman Vanguard', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.44, stockLength: 0.30, attachmentStyle: 'holo_suppressor', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.36, stockLength: 0.24, attachmentStyle: 'holo_reflex', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Striker', values: { rarity: 'rare', accentColor: '#FF9E2C', barrelLength: 0.28, stockLength: 0.22, attachmentStyle: 'holo_reflex', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_pistol', 'energy_ammo_crate', 'tactical_ballistic_shield', 'scifi_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.44, 0.34);
    const stockLength = clamp(options.stockLength, 0.16, 0.30, 0.24);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sights', 'holo_reflex', 'holo_suppressor'], 'holo_suppressor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, stockLength, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { body: '#525964', metal: '#98A4B3', core: '#2E333B', grip: '#323740', accent: '#6E7A8A', glow: '#FF9E2C' },
        rare: { body: '#3B5672', metal: '#B4C2D0', core: '#262C36', grip: '#2D323A', accent: '#2F6FD6', glow: '#00E5FF' },
        epic: { body: '#454C5C', metal: '#B8C4D0', core: '#252932', grip: '#2C3038', accent: '#7B5CD6', glow: '#00E5FF' },
        legendary: { body: '#3A414A', metal: '#D4A24C', core: '#22262E', grip: '#3A2E28', accent: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHolo = attachmentStyle === 'holo_reflex' || attachmentStyle === 'holo_suppressor';
    const hasSuppressor = attachmentStyle === 'holo_suppressor';
    const handguardLen = barrelLength * 0.62 * S;
    const receiverFrontZ = 0.185 * S;
    const handguardEndZ = receiverFrontZ + handguardLen;
    const barrelTipZ = receiverFrontZ + barrelLength * S;
    const muzzleDevLen = (hasSuppressor ? 0.125 : 0.068) * S;
    const muzzleZ = barrelTipZ + muzzleDevLen - 0.012 * S;

    const L = strictLayout({
        S,
        hasHolo,
        hasSuppressor,
        receiverRearZ: -0.085 * S,
        receiverFrontZ,
        receiverLen: 0.27 * S,
        receiverW: 0.064 * S,
        upperY: 0.128 * S,
        upperH: 0.068 * S,
        lowerY: 0.072 * S,
        lowerH: 0.056 * S,
        railTopY: 0.174 * S,
        barrelY: 0.128 * S,
        rBarrel: 0.0145 * S,
        handguardLen,
        handguardEndZ,
        handguardW: 0.068 * S,
        handguardH: 0.076 * S,
        handguardBotY: 0.090 * S,
        barrelTipZ,
        muzzleDevLen,
        muzzleZ,
        rSuppressor: 0.0255 * S,
        stockLen: stockLength * S,
        stockEndZ: -0.085 * S - stockLength * S,
        magZ: 0.112 * S,
        magY: -0.012 * S,
        foregripZ: receiverFrontZ + handguardLen * 0.52,
        foregripY: 0.042 * S,
        opticZ: 0.045 * S,
        boltY: 0.134 * S,
        boltZ: 0.048 * S,
        rRivet: 0.0065 * S
    });

    const matBody = makeMat('mat_ar_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.46, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_ar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_ar_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_ar_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_ar_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_ar_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.38, metalness: 0.28
    });
    const matGlass = makeMat('mat_ar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_ar_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ar_body) matByName.mat_ar_body.color.set(p.body);
        if (matByName.mat_ar_metal) matByName.mat_ar_metal.color.set(p.metal);
        if (matByName.mat_ar_accent) matByName.mat_ar_accent.color.set(p.accent);
        if (matByName.mat_ar_emissive) {
            matByName.mat_ar_emissive.color.set(g);
            setDayEmissive(matByName.mat_ar_emissive, g, 0.35);
            setNightEmissive(matByName.mat_ar_emissive, g, 1.55);
        }
    });

    // 1. Pistol Grip (strictly centered at [0, 0, 0] for socket_grip)
    const gripPts = [
        [-0.024 * S, -0.068 * S], [0.022 * S, -0.060 * S], [0.036 * S, 0.010 * S],
        [0.032 * S, 0.062 * S], [-0.018 * S, 0.064 * S], [-0.030 * S, 0.008 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripPts, 0.044 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.10);
    const pistolGrip = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matGrip));
    pistolGrip.position.set(0, -0.004 * S, 0);
    animGroup.add(pistolGrip);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.056 * S, 0.006 * S, 2, 2.5));
    const gripCap = makeMesh('rifle_grip_basecap', gripCapGeo, matCore);
    gripCap.position.set(0, -0.068 * S, -0.003 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    // 2. Lower & Upper Receiver (5-layer hard-surface massing)
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.92, L.lowerH, L.receiverLen * 0.94, 0.010 * S, 2, 2.6));
    const lowerRec = markNamedPart(makeMesh('rifle_lower_receiver', lowerGeo, matCore));
    lowerRec.position.set(0, L.lowerY, (L.receiverRearZ + L.receiverFrontZ) * 0.5 - 0.004 * S);
    animGroup.add(lowerRec);
    lowerGeo.dispose();

    const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.upperH, L.receiverLen, 0.012 * S, 2, 2.65));
    const upperRec = markNamedPart(makeMesh('rifle_upper_receiver', upperGeo, matBody));
    upperRec.position.set(0, L.upperY, (L.receiverRearZ + L.receiverFrontZ) * 0.5);
    animGroup.add(upperRec);
    upperGeo.dispose();

    // Trigger Guard & Articulated Trigger Pivot (+X pulls backward -Z)
    const tgBot = makeStrutBetween('rifle_trigger_guard_bot', [0, 0.016 * S, 0.012 * S], [0, 0.016 * S, 0.078 * S], 0.006 * S, matCore, { embed: 0.006 * S, parent: animGroup });
    const tgFront = makeStrutBetween('rifle_trigger_guard_front', [0, 0.016 * S, 0.078 * S], [0, 0.056 * S, 0.088 * S], 0.006 * S, matCore, { embed: 0.008 * S, parent: animGroup });
    markNamedPart(tgBot);
    markNamedPart(tgFront);

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.052 * S, 0.048 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 24] }
    }));
    const trigGeo = makeBeveledExtrude([
        [-0.004 * S, 0.004 * S], [0.006 * S, 0.004 * S], [0.004 * S, -0.022 * S], [-0.008 * S, -0.028 * S], [-0.006 * S, -0.012 * S]
    ], 0.009 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const triggerBlade = makeMesh('rifle_trigger_blade', trigGeo, matMetal);
    triggerPivot.add(triggerBlade);
    trigGeo.dispose();

    // 3. Magazine Well & Curved Chunky Magazine
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.96, 0.056 * S, 0.086 * S, 0.009 * S, 2, 2.5));
    const magWell = markNamedPart(makeMesh('rifle_magwell', magWellGeo, matBody));
    magWell.position.set(0, 0.046 * S, L.magZ);
    animGroup.add(magWell);
    magWellGeo.dispose();

    const magPts = [
        [-0.032 * S, 0.068 * S], [0.032 * S, 0.068 * S],
        [0.036 * S, -0.012 * S], [0.048 * S, -0.088 * S],
        [-0.014 * S, -0.098 * S], [-0.028 * S, -0.016 * S]
    ];
    const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(magPts, 0.042 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.12);
    const magazine = markNamedPart(makeMesh('rifle_magazine', magGeo, matGrip));
    magazine.position.set(0, L.magY, L.magZ);
    animGroup.add(magazine);
    magGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.020 * S, 0.072 * S, 0.006 * S, 2, 2.4));
    const magBase = makeMesh('rifle_mag_baseplate', magBaseGeo, matAccent);
    magBase.position.set(0, L.magY - 0.095 * S, L.magZ + 0.017 * S);
    magBase.rotation.x = -0.16;
    animGroup.add(magBase);
    magBaseGeo.dispose();

    // Magazine side tactile ribs
    const magRibGeo = makeRoundedBox(0.048 * S, 0.009 * S, 0.052 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`rifle_mag_rib_${i}`, magRibGeo, matCore);
        rib.position.set(0, L.magY - (0.018 + i * 0.024) * S, L.magZ + (0.003 + i * 0.004) * S);
        rib.rotation.x = -0.14;
        animGroup.add(rib);
    }
    magRibGeo.dispose();

    // 4. Collapsible Tactical Stock (-Z behind grip)
    const bufferGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.02 * S], [0.020 * S, L.stockLen * 0.85], [0, L.stockLen * 0.85]
    ], 12);
    const bufferTube = markNamedPart(makeMesh('rifle_buffer_tube', bufferGeo, matCore));
    bufferTube.rotation.x = -Math.PI * 0.5;
    bufferTube.position.set(0, L.upperY - 0.006 * S, L.receiverRearZ + 0.014 * S);
    animGroup.add(bufferTube);
    bufferGeo.dispose();

    const stockPts = [
        [0, 0.030 * S], [-L.stockLen * 0.88, 0.034 * S], [-L.stockLen * 0.96, 0.022 * S],
        [-L.stockLen * 0.96, -0.088 * S], [-L.stockLen * 0.68, -0.072 * S], [-L.stockLen * 0.20, -0.024 * S],
        [0, -0.016 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.052 * S, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const stockBody = markNamedPart(makeMesh('rifle_stock_body', stockGeo, matBody));
    stockBody.position.set(0, L.upperY - 0.010 * S, L.receiverRearZ + 0.012 * S);
    animGroup.add(stockBody);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.126 * S, 0.026 * S, 0.009 * S, 2, 2.4));
    const buttpad = markNamedPart(makeMesh('rifle_stock_buttpad', buttpadGeo, matRubber));
    buttpad.position.set(0, L.upperY - 0.038 * S, L.stockEndZ + 0.012 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.026 * S, L.stockLen * 0.56, 0.009 * S, 2, 2.6));
    const cheekRest = makeMesh('rifle_cheek_rest', cheekGeo, matGrip);
    cheekRest.position.set(0, L.upperY + 0.024 * S, L.receiverRearZ - L.stockLen * 0.48);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    // 5. Handguard Shroud with Recessed Side Cooling Panels
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.014 * S, 2, 2.55), 0.14);
    const handguard = markNamedPart(makeMesh('rifle_handguard', hgGeo, matBody));
    handguard.position.set(0, L.barrelY - 0.004 * S, L.receiverFrontZ + L.handguardLen * 0.5 - 0.008 * S);
    animGroup.add(handguard);
    hgGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.014 * S, 0.036 * S, L.handguardLen * 0.72, 0.006 * S, 0.008 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`rifle_hg_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.handguardW * 0.5 + 0.001 * S), L.barrelY - 0.004 * S, L.receiverFrontZ + L.handguardLen * 0.5 - 0.008 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Angled Tactical Foregrip (at grip_offhand)
    const afgPts = [
        [-0.048 * S, 0.014 * S], [0.048 * S, 0.014 * S], [0.056 * S, -0.014 * S],
        [0.014 * S, -0.034 * S], [-0.038 * S, -0.018 * S]
    ];
    const afgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(afgPts, 0.042 * S, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.10);
    const foregrip = markNamedPart(makeMesh('rifle_angled_foregrip', afgGeo, matGrip));
    foregrip.position.set(0, L.handguardBotY - 0.012 * S, L.foregripZ);
    animGroup.add(foregrip);
    afgGeo.dispose();

    // 6. Top Picatinny Rail Spine & Chunky Teeth
    const railLen = L.receiverLen + L.handguardLen - 0.025 * S;
    const railZ = (L.receiverRearZ + L.handguardEndZ) * 0.5;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, railLen, 0.004 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('rifle_top_rail', railBaseGeo, matCore));
    railBase.position.set(0, L.railTopY - 0.009 * S, railZ);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const toothCount = Math.max(8, Math.floor(railLen / (0.032 * S)));
    const toothGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.014 * S, 0.002 * S, 2, 2.2);
    for (let i = 0; i < toothCount; i++) {
        const tz = L.receiverRearZ + 0.024 * S + (i / (toothCount - 1)) * (railLen - 0.036 * S);
        const tooth = makeMesh(`rifle_rail_tooth_${i}`, toothGeo, matMetal);
        tooth.position.set(0, L.railTopY - 0.002 * S, tz);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // 7. Barrel, Gas Block & Muzzle Device (Strict +Z Bore Clearance)
    const barrelLenTotal = L.barrelTipZ - L.receiverFrontZ + 0.03 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.15, barrelLenTotal * 0.35],
        [L.rBarrel, barrelLenTotal * 0.40], [L.rBarrel, barrelLenTotal], [L.rBarrel * 0.58, barrelLenTotal],
        [L.rBarrel * 0.55, barrelLenTotal - 0.018 * S], [0, barrelLenTotal - 0.018 * S]
    ], 14);
    const barrelMesh = markNamedPart(makeMesh('rifle_barrel', barrelGeo, matCore));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.receiverFrontZ - 0.024 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gasBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.048 * S, 0.038 * S, 0.007 * S, 2, 2.5));
    const gasBlock = markNamedPart(makeMesh('rifle_gas_block', gasBlockGeo, matMetal));
    gasBlock.position.set(0, L.barrelY + 0.010 * S, L.handguardEndZ + 0.012 * S);
    animGroup.add(gasBlock);
    gasBlockGeo.dispose();

    if (L.hasSuppressor) {
        const supGeo = makeLatheProfile([
            [0, 0], [L.rSuppressor * 0.82, 0], [L.rSuppressor, 0.014 * S],
            [L.rSuppressor, L.muzzleDevLen * 0.45], [L.rSuppressor * 0.94, L.muzzleDevLen * 0.52],
            [L.rSuppressor, L.muzzleDevLen * 0.60], [L.rSuppressor, L.muzzleDevLen - 0.010 * S],
            [L.rSuppressor * 0.84, L.muzzleDevLen], [L.rBarrel * 0.62, L.muzzleDevLen],
            [L.rBarrel * 0.60, L.muzzleDevLen - 0.020 * S], [0, L.muzzleDevLen - 0.020 * S]
        ], 16);
        const suppressor = markNamedPart(makeMesh('rifle_suppressor', supGeo, matCore));
        suppressor.rotation.x = Math.PI * 0.5;
        suppressor.position.set(0, L.barrelY, L.barrelTipZ - 0.012 * S);
        animGroup.add(suppressor);
        supGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rSuppressor * 1.12, 0], [L.rSuppressor * 1.12, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const supCollar = makeMesh('rifle_suppressor_collar', collarGeo, matMetal);
        supCollar.rotation.x = Math.PI * 0.5;
        supCollar.position.set(0, L.barrelY, L.barrelTipZ - 0.006 * S);
        animGroup.add(supCollar);
        collarGeo.dispose();
    } else {
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, L.muzzleDevLen, 0.007 * S, 2, 2.5), 0.14);
        const brake = markNamedPart(makeMesh('rifle_muzzle_brake', brakeGeo, matMetal));
        brake.position.set(0, L.barrelY, L.barrelTipZ + L.muzzleDevLen * 0.5 - 0.012 * S);
        animGroup.add(brake);
        brakeGeo.dispose();

        const boreGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.72, 0], [L.rBarrel * 0.72, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const boreRing = makeMesh('rifle_muzzle_crown', boreGeo, matCore);
        boreRing.rotation.x = Math.PI * 0.5;
        boreRing.position.set(0, L.barrelY, L.muzzleZ - 0.006 * S);
        animGroup.add(boreRing);
        boreGeo.dispose();
    }

    // 8. Recoil Slide Pivot (Prismatic -Z backward only) + Bolt Carrier & Charging Handle
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boltY, L.boltZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.048 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.072 * S, 0.004 * S, 2, 2.4));
    const boltCarrier = makeMesh('rifle_bolt_carrier', boltGeo, matMetal);
    boltCarrier.position.set(-L.receiverW * 0.44, 0, 0);
    recoilOffset.add(boltCarrier);
    boltGeo.dispose();

    const chGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.5));
    const chargeHandle = makeMesh('rifle_charging_handle', chGeo, matAccent);
    chargeHandle.position.set(-L.receiverW * 0.58, 0.004 * S, 0.018 * S);
    recoilOffset.add(chargeHandle);
    chGeo.dispose();

    // Right-side asymmetric brass deflector
    const deflGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const brassDeflector = makeMesh('rifle_brass_deflector', deflGeo, matCore);
    brassDeflector.position.set(-L.receiverW * 0.50, L.boltY, L.boltZ - 0.048 * S);
    animGroup.add(brassDeflector);
    deflGeo.dispose();

    // 9. Optics / Iron Sights & Core Pivot
    if (L.hasHolo) {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.118 * S, 0.007 * S, 2, 2.5));
        const opticBase = markNamedPart(makeMesh('rifle_holo_base', opticBaseGeo, matCore));
        opticBase.position.set(0, L.railTopY + 0.012 * S, L.opticZ);
        animGroup.add(opticBase);
        opticBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, 0], [-0.024 * S, 0.048 * S], [0.024 * S, 0.048 * S], [0.028 * S, 0],
            [0.019 * S, 0], [0.016 * S, 0.038 * S], [-0.016 * S, 0.038 * S], [-0.019 * S, 0]
        ], 0.088 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const opticHood = markNamedPart(makeMesh('rifle_holo_hood', hoodGeo, matBody));
        opticHood.position.set(0, L.railTopY + 0.022 * S, L.opticZ);
        animGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.005 * S, 0.002 * S, 2, 2.2);
        const opticLens = makeMesh('rifle_holo_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, L.railTopY + 0.044 * S, L.opticZ + 0.028 * S);
        animGroup.add(opticLens);
        lensGeo.dispose();

        // Tactical Side Laser Module (asymmetric -X side)
        const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.076 * S, 0.006 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('rifle_side_laser_pod', laserGeo, matCore));
        laserPod.position.set(-L.handguardW * 0.56, L.barrelY - 0.002 * S, L.handguardEndZ - 0.048 * S);
        animGroup.add(laserPod);
        laserGeo.dispose();

        const laserTipGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]
        ], 10);
        const laserTip = makeMesh('rifle_laser_emitter', laserTipGeo, matGlow, false);
        laserTip.rotation.x = Math.PI * 0.5;
        laserTip.position.set(-L.handguardW * 0.56, L.barrelY - 0.002 * S, L.handguardEndZ - 0.010 * S);
        animGroup.add(laserTip);
        laserTipGeo.dispose();
    } else {
        // Flip-up Iron Sights (Rear + Front, strictly above bore line)
        const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        const rearSight = markNamedPart(makeMesh('rifle_rear_iron_sight', rearSightGeo, matMetal));
        rearSight.position.set(0, L.railTopY + 0.018 * S, L.receiverRearZ + 0.042 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.042 * S, 0.026 * S, 0.005 * S, 2, 2.4));
        const frontSight = markNamedPart(makeMesh('rifle_front_iron_sight', frontSightGeo, matMetal));
        frontSight.position.set(0, L.railTopY + 0.020 * S, L.handguardEndZ - 0.028 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();
    }

    // Core Pivot (Energy Cell / Reticle Emitter Core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hasHolo ? L.railTopY + 0.044 * S : L.upperY + 0.016 * S, L.opticZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((L.hasHolo ? 0.0085 : 0.012) * S, 0)));
    corePivot.add(makeMesh('rifle_core_emitter', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // 10. Asymmetric Left-Side (+X) Ammo HUD Module + 512px Canvas Decal
    const hudBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.042 * S, 0.088 * S, 0.005 * S, 2, 2.5));
    const hudBox = markNamedPart(makeMesh('rifle_ammo_hud_box', hudBoxGeo, matCore));
    hudBox.position.set(L.receiverW * 0.50, L.upperY, 0.035 * S);
    animGroup.add(hudBox);
    hudBoxGeo.dispose();

    const ammoDecalMat = makeCanvasDecal('mat_ar_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 112px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('30', 36, h * 0.46, 180);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('/30 AUTO', 200, h * 0.50, 260);
        for (let i = 0; i < 10; i++) {
            ctx2d.fillStyle = i < 8 ? glowHex : '#2E3947';
            ctx2d.fillRect(36 + i * 44, h - 54, 34, 24);
        }
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.12, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rifle_ammo_hud_screen', hudBox, ammoDecalMat, [0.072 * S, 0.032 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 11. Chunky Rivets, Fire Selector & Sling Swivel Loops
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [L.receiverW * 0.49, L.lowerY + 0.012 * S, -0.042 * S],
        [-L.receiverW * 0.49, L.lowerY + 0.012 * S, -0.042 * S],
        [L.receiverW * 0.49, L.lowerY + 0.012 * S, 0.056 * S],
        [-L.receiverW * 0.49, L.lowerY + 0.012 * S, 0.056 * S],
        [L.handguardW * 0.49, L.barrelY + 0.022 * S, L.receiverFrontZ + 0.024 * S],
        [-L.handguardW * 0.49, L.barrelY + 0.022 * S, L.receiverFrontZ + 0.024 * S]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const riv = makeMesh(`rifle_rivet_${i}`, rivetGeo, matMetal);
        riv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const slingRear = makeMesh('rifle_sling_loop_rear', slingGeo, matMetal);
    slingRear.position.set(0.028 * S, L.upperY - 0.022 * S, L.stockEndZ + 0.055 * S);
    slingRear.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRear);

    const slingFront = makeMesh('rifle_sling_loop_front', slingGeo, matMetal);
    slingFront.position.set(L.handguardW * 0.52, L.barrelY - 0.016 * S, L.handguardEndZ - 0.032 * S);
    slingFront.rotation.y = Math.PI * 0.5;
    animGroup.add(slingFront);
    slingGeo.dispose();

    // 12. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.opticZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.handguardBotY, L.foregripZ + 0.055 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_rifle_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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