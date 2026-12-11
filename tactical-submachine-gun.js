// Asset: tactical_submachine_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tactical submachine gun with prismatic recoil slide, modular mag/optics, and 512px HUD decal.
export const meta = {
    id: 'tactical_submachine_gun',
    name: 'Tactical Submachine Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'optic_rail'],
    sceneTags: ['weapon', 'firearm', 'submachine_gun', 'smg', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.04 },
        magStyle: { type: 'select', group: 'structure', default: 'curved_stick', options: ['curved_stick', 'drum_mag'] },
        attachmentStyle: { type: 'select', group: 'structure', default: 'reflex_suppressor', options: ['iron_compact', 'reflex_suppressor', 'holo_foregrip'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Suppressed SMG',
            values: { rarity: 'epic', accentColor: '', barrelLength: 0.24, magStyle: 'curved_stick', attachmentStyle: 'reflex_suppressor', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact PDW',
            values: { rarity: 'common', accentColor: '', barrelLength: 0.16, magStyle: 'curved_stick', attachmentStyle: 'iron_compact', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Drum Carbine',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.34, magStyle: 'drum_mag', attachmentStyle: 'holo_foregrip', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Holo SMG',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.26, magStyle: 'curved_stick', attachmentStyle: 'holo_foregrip', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Breacher Drum SMG',
            values: { rarity: 'rare', accentColor: '#FF9E2C', barrelLength: 0.20, magStyle: 'drum_mag', attachmentStyle: 'reflex_suppressor', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_cyber_trooper', 'reflex_holo_optic', 'tactical_ammo_crate', 'muzzle_flash_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.16, 0.34, 0.24);
    const magStyle = pick(options.magStyle, ['curved_stick', 'drum_mag'], 'curved_stick');
    const attachmentStyle = pick(options.attachmentStyle, ['iron_compact', 'reflex_suppressor', 'holo_foregrip'], 'reflex_suppressor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, magStyle, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        common: { primary: '#525964', core: '#2E333B', trim: '#98A4B2', rubber: '#262A30', accent: '#6C7888', glow: '#58E68C' },
        rare: { primary: '#3D5166', core: '#272D36', trim: '#B8C4D0', rubber: '#22262C', accent: '#2F6FD6', glow: '#2F81F7' },
        epic: { primary: '#454C5C', core: '#242832', trim: '#C2CCD8', rubber: '#1F2329', accent: '#C93B4B', glow: '#00E5FF' },
        legendary: { primary: '#3A3E48', core: '#20242C', trim: '#D4A24C', rubber: '#22201E', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSuppressor = attachmentStyle === 'reflex_suppressor';
    const hasForegrip = attachmentStyle === 'holo_foregrip';
    const handguardLen = (0.155 + (barrelLength - 0.16) * 0.45) * S;
    const handguardFrontZ = 0.205 * S + handguardLen;
    const barrelTipZ = handguardFrontZ + barrelLength * 0.50 * S;
    const muzzleDevLen = hasSuppressor ? 0.145 * S : 0.064 * S;
    const muzzleZ = barrelTipZ + muzzleDevLen - 0.014 * S;

    const L = strictLayout({
        S,
        upperW: 0.074 * S,
        lowerW: 0.060 * S,
        handguardW: 0.066 * S,
        handguardH: 0.074 * S,
        handguardLen,
        handguardFrontZ,
        barrelY: 0.144 * S,
        rBarrel: 0.014 * S,
        rSupp: 0.025 * S,
        barrelTipZ,
        muzzleDevLen,
        muzzleZ,
        railTopY: 0.198 * S,
        railCenterZ: 0.072 * S,
        slideY: 0.152 * S,
        slideZ: 0.088 * S,
        recoilStroke: 0.056 * S,
        magWellZ: 0.152 * S,
        rDrum: 0.082 * S,
        stockRearZ: -0.275 * S,
        offhandY: hasForegrip ? 0.055 * S : 0.105 * S,
        offhandZ: 0.205 * S + handguardLen * 0.56
    });

    const matPrimary = makeMat('mat_smg_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.76,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_smg_core', 'metal_hardware', {
        color: pal.core, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_smg_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_smg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_smg_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.06
    });
    const matGlass = makeMat('mat_smg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_smg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smg_primary) matByName.mat_smg_primary.color.set(p.primary);
        if (matByName.mat_smg_core) matByName.mat_smg_core.color.set(p.core);
        if (matByName.mat_smg_trim) matByName.mat_smg_trim.color.set(p.trim);
        if (matByName.mat_smg_accent) matByName.mat_smg_accent.color.set(p.accent);
        if (matByName.mat_smg_glow) {
            matByName.mat_smg_glow.color.set(g);
            setDayEmissive(matByName.mat_smg_glow, g, 0.40);
            setNightEmissive(matByName.mat_smg_glow, g, 1.55);
        }
    });

    // 1. Ergonomic Pistol Grip strictly centered at [0, 0, 0]
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.082 * S], [0.022 * S, -0.088 * S],
        [0.038 * S, -0.025 * S], [0.036 * S, 0.032 * S],
        [0.044 * S, 0.072 * S], [-0.024 * S, 0.074 * S],
        [-0.030 * S, 0.018 * S], [-0.038 * S, -0.038 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('smg_pistol_grip', gripGeo, matRubber));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.064 * S, 0.006 * S, 2, 2.4));
    const gripBase = makeMesh('smg_grip_baseplate', gripBaseGeo, matCore);
    gripBase.position.set(0, -0.088 * S, -0.005 * S);
    animGroup.add(gripBase);
    gripBaseGeo.dispose();

    const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.095 * S, 0.040 * S, 0.003 * S, 2, 2.3));
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`smg_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matAccent);
        panel.position.set(sx * 0.024 * S, -0.010 * S, 0.002 * S);
        panel.rotation.x = -0.18;
        animGroup.add(panel);
    }
    panelGeo.dispose();

    // 2. Lower Receiver, Trigger Guard & Articulated Trigger
    const lowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, 0.062 * S], [0.048 * S, 0.058 * S],
        [0.108 * S, 0.062 * S], [0.122 * S, 0.032 * S],
        [0.186 * S, 0.036 * S], [0.214 * S, 0.082 * S],
        [0.214 * S, 0.124 * S], [-0.056 * S, 0.124 * S]
    ], L.lowerW, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const lowerMesh = markNamedPart(makeMesh('smg_lower_receiver', lowerGeo, matCore));
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.030 * S, 0.016 * S], [0.118 * S, 0.018 * S],
        [0.124 * S, 0.064 * S], [0.106 * S, 0.064 * S],
        [0.102 * S, 0.032 * S], [0.034 * S, 0.030 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const trigGuard = makeMesh('smg_trigger_guard', trigGuardGeo, matCore);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.066 * S, 0.068 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 24] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.004 * S], [0.006 * S, 0.004 * S],
        [0.002 * S, -0.020 * S], [0.010 * S, -0.034 * S],
        [-0.002 * S, -0.036 * S], [-0.010 * S, -0.018 * S]
    ], 0.012 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    triggerPivot.add(makeMesh('smg_trigger_blade', trigGeo, matTrim));
    trigGeo.dispose();

    // 3. Chunky Sculpted Upper Receiver (wider than lower receiver -> zero coplanar)
    const upperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.070 * S, 0.114 * S], [0.220 * S, 0.114 * S],
        [0.232 * S, 0.146 * S], [0.214 * S, 0.186 * S],
        [-0.058 * S, 0.186 * S], [-0.076 * S, 0.162 * S]
    ], L.upperW, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const upperMesh = markNamedPart(makeMesh('smg_upper_receiver', upperGeo, matPrimary));
    animGroup.add(upperMesh);
    upperGeo.dispose();

    // Accent racing stripe band around mid-upper receiver (proud by 0.006 * S)
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.008 * S, 0.016 * S, 0.135 * S, 0.004 * S, 2, 2.4));
    const bandMesh = makeMesh('smg_receiver_accent_band', bandGeo, matAccent);
    bandMesh.position.set(0, 0.132 * S, 0.035 * S);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // Receiver cross-pins / domed rivets
    const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.lowerW + 0.010 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, pz] of [0.025 * S, 0.115 * S, 0.190 * S].entries()) {
        const pin = makeMesh(`smg_receiver_pin_${idx}`, pinGeo, matTrim);
        pin.position.set(0, 0.095 * S, pz);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 4. Prismatic Recoil Slide + Asymmetric +X Charging Handle
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, L.slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.086 * S, 0.004 * S, 2, 2.4));
    const boltPlate = makeMesh('smg_bolt_carrier', boltGeo, matTrim);
    boltPlate.position.set(-L.upperW * 0.5 - 0.002 * S, 0, 0.024 * S);
    recoilPivot.add(boltPlate);
    boltGeo.dispose();

    const chStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.015 * S, 0.020 * S, 0.004 * S, 2, 2.4));
    const chStem = makeMesh('smg_charging_stem', chStemGeo, matTrim);
    chStem.position.set(L.upperW * 0.5 + 0.012 * S, 0.014 * S, 0.072 * S);
    recoilPivot.add(chStem);
    chStemGeo.dispose();

    const chKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [0.011 * S, -0.016 * S], [0.014 * S, -0.008 * S],
        [0.014 * S, 0.008 * S], [0.011 * S, 0.016 * S], [0, 0.016 * S]
    ], 12));
    chKnobGeo.rotateZ(-Math.PI * 0.5);
    const chKnob = makeMesh('smg_charging_knob', chKnobGeo, matRubber);
    chKnob.position.set(L.upperW * 0.5 + 0.034 * S, 0.014 * S, 0.072 * S);
    recoilPivot.add(chKnob);
    chKnobGeo.dispose();

    // 5. Stepped Vented Handguard Shroud & Side Recessed Cooling Bays
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW, L.handguardH, L.handguardLen, 0.012 * S, 2, 2.5));
    const hgMesh = markNamedPart(makeMesh('smg_handguard', hgGeo, matPrimary));
    hgMesh.position.set(0, L.barrelY, 0.205 * S + L.handguardLen * 0.5);
    animGroup.add(hgMesh);
    hgGeo.dispose();

    const ventLen = L.handguardLen * 0.68;
    for (const sx of [-1, 1]) {
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, 0.030 * S, ventLen, 0.006 * S, 0.007 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        }));
        const ventMesh = makeMesh(`smg_hg_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        ventMesh.position.set(sx * (L.handguardW * 0.5 + 0.001 * S), L.barrelY, 0.205 * S + L.handguardLen * 0.5);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    const hgCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handguardW + 0.008 * S, L.handguardH + 0.006 * S, 0.022 * S, 0.006 * S, 2, 2.4));
    const hgCollar = makeMesh('smg_handguard_collar', hgCollarGeo, matCore);
    hgCollar.position.set(0, L.barrelY, 0.218 * S);
    animGroup.add(hgCollar);
    hgCollarGeo.dispose();

    // 6. Top Picatinny Rail Spine & Teeth
    const railStartZ = -0.048 * S;
    const railEndZ = L.handguardFrontZ - 0.010 * S;
    const railLen = railEndZ - railStartZ;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, railLen, 0.004 * S, 2, 2.5));
    const railMesh = markNamedPart(makeMesh('smg_top_rail', railGeo, matCore));
    railMesh.position.set(0, 0.190 * S, (railStartZ + railEndZ) * 0.5);
    animGroup.add(railMesh);
    railGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.3));
    const toothCount = Math.max(6, Math.floor(railLen / (0.038 * S)));
    for (let i = 0; i < toothCount; i++) {
        const tz = railStartZ + 0.018 * S + (i / Math.max(1, toothCount - 1)) * (railLen - 0.036 * S);
        const tooth = makeMesh(`smg_rail_tooth_${i}`, toothGeo, matTrim);
        tooth.position.set(0, 0.196 * S, tz);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // 7. Barrel & Muzzle Device (Strict +Z Bore Corridor)
    const barrelStartZ = 0.180 * S;
    const barrelTotalLen = L.barrelTipZ - barrelStartZ;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.35, 0], [L.rBarrel * 1.35, barrelTotalLen * 0.45],
        [L.rBarrel, barrelTotalLen * 0.52], [L.rBarrel, barrelTotalLen], [0, barrelTotalLen]
    ], 14));
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('smg_barrel', barrelGeo, matCore));
    barrelMesh.position.set(0, L.barrelY, barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    if (hasSuppressor) {
        const suppGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBarrel * 1.25, 0], [L.rSupp, 0.014 * S],
            [L.rSupp, 0.042 * S], [L.rSupp * 0.90, 0.046 * S], [L.rSupp * 0.90, 0.056 * S],
            [L.rSupp, 0.060 * S], [L.rSupp, 0.098 * S], [L.rSupp * 0.90, 0.102 * S],
            [L.rSupp * 0.90, 0.112 * S], [L.rSupp, 0.116 * S], [L.rSupp * 0.94, L.muzzleDevLen],
            [0, L.muzzleDevLen]
        ], 16));
        suppGeo.rotateX(Math.PI * 0.5);
        const suppMesh = markNamedPart(makeMesh('smg_suppressor', suppGeo, matCore));
        suppMesh.position.set(0, L.barrelY, L.barrelTipZ - 0.014 * S);
        animGroup.add(suppMesh);
        suppGeo.dispose();

        const suppRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSupp + 0.003 * S, 0], [L.rSupp + 0.003 * S, 0.016 * S], [0, 0.016 * S]
        ], 16));
        suppRingGeo.rotateX(Math.PI * 0.5);
        const suppRing = makeMesh('smg_suppressor_ring', suppRingGeo, matTrim);
        suppRing.position.set(0, L.barrelY, L.barrelTipZ + 0.010 * S);
        animGroup.add(suppRing);
        suppRingGeo.dispose();
    } else {
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, L.muzzleDevLen, 0.008 * S, 2, 2.5));
        const brakeMesh = markNamedPart(makeMesh('smg_muzzle_brake', brakeGeo, matTrim));
        brakeMesh.position.set(0, L.barrelY, L.barrelTipZ - 0.014 * S + L.muzzleDevLen * 0.5);
        animGroup.add(brakeMesh);
        brakeGeo.dispose();

        const portGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.2);
        for (const [idx, pz] of [0.012 * S, 0.032 * S].entries()) {
            const port = makeMesh(`smg_brake_port_${idx}`, portGeo, matCore);
            port.position.set(0, L.barrelY, L.barrelTipZ + pz);
            animGroup.add(port);
        }
        portGeo.dispose();
    }

    const boreCapGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.68, 0], [L.rBarrel * 0.68, 0.006 * S], [0, 0.006 * S]
    ], 12);
    boreCapGeo.rotateX(Math.PI * 0.5);
    const boreCap = makeMesh('smg_muzzle_bore', boreCapGeo, matRubber);
    boreCap.position.set(0, L.barrelY, L.muzzleZ - 0.005 * S);
    animGroup.add(boreCap);
    boreCapGeo.dispose();

    // 8. Magazine Assembly (Curved Stick vs Chunky Drum)
    const magWellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.072 * S, 0.008 * S, 2, 2.4));
    const magWell = makeMesh('smg_magwell_collar', magWellGeo, matTrim);
    magWell.position.set(0, 0.056 * S, L.magWellZ);
    animGroup.add(magWell);
    magWellGeo.dispose();

    if (magStyle === 'drum_mag') {
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.092 * S, 0.050 * S, 0.007 * S, 2, 2.4));
        const tower = markNamedPart(makeMesh('smg_drum_tower', towerGeo, matCore));
        tower.position.set(0, 0.015 * S, L.magWellZ);
        animGroup.add(tower);
        towerGeo.dispose();

        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.034 * S], [L.rDrum * 0.88, -0.034 * S], [L.rDrum, -0.024 * S],
            [L.rDrum, 0.024 * S], [L.rDrum * 0.88, 0.034 * S], [0, 0.034 * S]
        ], 20));
        drumGeo.rotateX(Math.PI * 0.5);
        const drumMesh = markNamedPart(makeMesh('smg_drum_mag', drumGeo, matCore));
        drumMesh.position.set(0, -0.078 * S, L.magWellZ + 0.004 * S);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rDrum * 0.44, 0], [L.rDrum * 0.48, 0.010 * S],
            [L.rDrum * 0.40, 0.016 * S], [0, 0.016 * S]
        ], 14));
        dialGeo.rotateX(Math.PI * 0.5);
        const dialMesh = makeMesh('smg_drum_dial', dialGeo, matTrim);
        dialMesh.position.set(0, -0.078 * S, L.magWellZ + 0.034 * S);
        animGroup.add(dialMesh);
        dialGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const boss = makeMesh(`smg_drum_bolt_${i}`, bossGeo, matAccent);
            boss.position.set(Math.cos(ang) * L.rDrum * 0.70, -0.078 * S + Math.sin(ang) * L.rDrum * 0.70, L.magWellZ + 0.036 * S);
            animGroup.add(boss);
        }
        bossGeo.dispose();
    } else {
        const magPath = [
            [0, 0.066 * S, L.magWellZ],
            [0, -0.010 * S, L.magWellZ + 0.010 * S],
            [0, -0.088 * S, L.magWellZ + 0.030 * S],
            [0, -0.156 * S, L.magWellZ + 0.060 * S]
        ];
        const magGeo = bakeConvexEdgeHighlight(makeLoftSurface(magPath, [
            { t: 0.0, profile: 'rect', scaleX: 0.021 * S, scaleY: 0.028 * S },
            { t: 0.5, profile: 'rect', scaleX: 0.020 * S, scaleY: 0.027 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.019 * S, scaleY: 0.026 * S }
        ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), 0.12);
        const magMesh = markNamedPart(makeMesh('smg_curved_mag', magGeo, matCore));
        animGroup.add(magMesh);
        magGeo.dispose();

        const magShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.066 * S, 0.006 * S, 2, 2.4));
        const magShoe = makeMesh('smg_mag_floorplate', magShoeGeo, matRubber);
        magShoe.position.set(0, -0.160 * S, L.magWellZ + 0.062 * S);
        magShoe.rotation.x = -0.34;
        animGroup.add(magShoe);
        magShoeGeo.dispose();

        const magRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.012 * S, 0.056 * S, 0.003 * S, 1, 2.3));
        const magRib = makeMesh('smg_mag_band', magRibGeo, matAccent);
        magRib.position.set(0, -0.072 * S, L.magWellZ + 0.026 * S);
        magRib.rotation.x = -0.24;
        animGroup.add(magRib);
        magRibGeo.dispose();
    }

    // 9. Telescoping PDW Buttstock Assembly (z < 0)
    const endplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.070 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    const endplate = makeMesh('smg_stock_endplate', endplateGeo, matCore);
    endplate.position.set(0, 0.144 * S, -0.074 * S);
    animGroup.add(endplate);
    endplateGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`smg_stock_rail_${sx > 0 ? 'l' : 'r'}`, [sx * 0.024 * S, 0.140 * S, -0.064 * S], [sx * 0.024 * S, 0.140 * S, L.stockRearZ + 0.024 * S], [0.009 * S, 0.009 * S], matTrim, {
            embed: 0.015 * S, radialSeg: 10, parent: animGroup
        });
    }

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.118 * S, 0.009 * S, 2, 2.5));
    const cheekMesh = makeMesh('smg_stock_cheekrest', cheekGeo, matPrimary);
    cheekMesh.position.set(0, 0.158 * S, -0.174 * S);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.044 * S], [0.020 * S, 0.064 * S],
        [0.024 * S, 0.168 * S], [-0.018 * S, 0.176 * S],
        [-0.030 * S, 0.112 * S]
    ], 0.052 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const buttMesh = markNamedPart(makeMesh('smg_buttstock_pad', buttGeo, matRubber));
    buttMesh.position.set(0, 0, L.stockRearZ + 0.018 * S);
    animGroup.add(buttMesh);
    buttGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const slingLoop = makeMesh('smg_sling_loop', slingGeo, matTrim);
    slingLoop.position.set(0.036 * S, 0.120 * S, -0.078 * S);
    slingLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(slingLoop);
    slingGeo.dispose();

    // 10. Optics, Sights & Foregrip Attachments (strictly above barrel bore & behind muzzleZ)
    if (attachmentStyle === 'reflex_suppressor') {
        const optBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, 0.088 * S, 0.005 * S, 2, 2.4));
        const optBase = markNamedPart(makeMesh('smg_reflex_base', optBaseGeo, matCore));
        optBase.position.set(0, L.railTopY + 0.007 * S, L.railCenterZ);
        animGroup.add(optBase);
        optBaseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.024 * S, 0.040 * S],
            [0.014 * S, 0.050 * S], [-0.014 * S, 0.050 * S], [-0.024 * S, 0.040 * S]
        ], 0.024 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2,
            holes: [[[-0.015 * S, 0.008 * S], [0.015 * S, 0.008 * S], [0.015 * S, 0.040 * S], [-0.015 * S, 0.040 * S]]]
        }), 0.14);
        const hoodMesh = markNamedPart(makeMesh('smg_reflex_hood', hoodGeo, matPrimary));
        hoodMesh.position.set(0, L.railTopY + 0.014 * S, L.railCenterZ + 0.024 * S);
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.005 * S, 0.001 * S, 1, 2.2);
        const lensMesh = makeMesh('smg_reflex_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.railTopY + 0.038 * S, L.railCenterZ + 0.024 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const dotGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        const dotMesh = makeMesh('smg_reflex_dot', dotGeo, matGlow, false);
        dotMesh.position.set(0, L.railTopY + 0.038 * S, L.railCenterZ + 0.024 * S);
        animGroup.add(dotMesh);
        dotGeo.dispose();
    } else if (attachmentStyle === 'holo_foregrip') {
        const holoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.104 * S, 0.009 * S, 2, 2.5));
        const holoMesh = markNamedPart(makeMesh('smg_holo_body', holoGeo, matPrimary));
        holoMesh.position.set(0, L.railTopY + 0.026 * S, L.railCenterZ);
        animGroup.add(holoMesh);
        holoGeo.dispose();

        for (const sz of [-1, 1]) {
            const winGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.2);
            const winMesh = makeMesh(`smg_holo_lens_${sz > 0 ? 'f' : 'b'}`, winGeo, matGlass, false);
            winMesh.position.set(0, L.railTopY + 0.028 * S, L.railCenterZ + sz * 0.051 * S);
            animGroup.add(winMesh);
            winGeo.dispose();
        }

        const dialCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]
        ], 10));
        dialCapGeo.rotateZ(-Math.PI * 0.5);
        const dialCap = makeMesh('smg_holo_turret', dialCapGeo, matTrim);
        dialCap.position.set(0.024 * S, L.railTopY + 0.024 * S, L.railCenterZ + 0.012 * S);
        animGroup.add(dialCap);
        dialCapGeo.dispose();

        const retGeo = new THREE.TorusGeometry(0.008 * S, 0.002 * S, 6, 12);
        const retMesh = makeMesh('smg_holo_reticle', retGeo, matGlow, false);
        retMesh.position.set(0, L.railTopY + 0.028 * S, L.railCenterZ - 0.054 * S);
        animGroup.add(retMesh);
        retGeo.dispose();

        // Angled Tactical Foregrip mounted under handguard
        const fgMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.056 * S, 0.004 * S, 2, 2.4));
        const fgMount = makeMesh('smg_foregrip_mount', fgMountGeo, matCore);
        fgMount.position.set(0, L.barrelY - L.handguardH * 0.5 - 0.005 * S, L.offhandZ);
        animGroup.add(fgMount);
        fgMountGeo.dispose();

        const fgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, -0.072 * S], [0.018 * S, -0.068 * S],
            [0.024 * S, 0.006 * S], [-0.014 * S, 0.006 * S]
        ], 0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.10);
        const fgMesh = markNamedPart(makeMesh('smg_foregrip', fgGeo, matRubber));
        fgMesh.position.set(0, L.barrelY - L.handguardH * 0.5 - 0.012 * S, L.offhandZ);
        animGroup.add(fgMesh);
        fgGeo.dispose();
    } else {
        // Chunky Iron Sights (Rear Aperture + Front Hooded Post)
        const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.020 * S, 0], [0.020 * S, 0], [0.018 * S, 0.036 * S],
            [0.008 * S, 0.042 * S], [-0.008 * S, 0.042 * S], [-0.018 * S, 0.036 * S]
        ], 0.024 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2,
            holes: [[[-0.009 * S, 0.012 * S], [0.009 * S, 0.012 * S], [0.009 * S, 0.030 * S], [-0.009 * S, 0.030 * S]]]
        }), 0.14);
        const rearSight = markNamedPart(makeMesh('smg_iron_sight_rear', rearSightGeo, matTrim));
        rearSight.position.set(0, L.railTopY - 0.002 * S, -0.022 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();
    }

    // Front Flip-Up Sight Post (strictly above barrel bore & behind muzzleZ)
    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, 0], [0.015 * S, 0], [0.012 * S, 0.032 * S], [-0.012 * S, 0.032 * S]
    ], 0.018 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2,
        holes: [[[-0.007 * S, 0.010 * S], [0.007 * S, 0.010 * S], [0.007 * S, 0.026 * S], [-0.007 * S, 0.026 * S]]]
    }), 0.14);
    const frontSight = makeMesh('smg_front_sight', frontSightGeo, matTrim);
    frontSight.position.set(0, L.railTopY - 0.002 * S, L.handguardFrontZ - 0.022 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    // 11. Localized Emissive Status LEDs & 512px Ammo Telemetry Decal
    const ledGeo = makeRoundedBox(0.006 * S, 0.008 * S, 0.024 * S, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`smg_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * (L.upperW * 0.5 + 0.002 * S), 0.168 * S, 0.160 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const ammoDecalMat = makeCanvasDecal('mat_smg_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 148px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(magStyle === 'drum_mag' ? '64' : '32', w * 0.5, h * 0.46, w - 64);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('9MM AUTO', w * 0.5, h * 0.80, w - 64);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });
    mountSurfaceDecal('smg_ammo_hud_l', upperMesh, ammoDecalMat, [0.095 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.045 * S, 0.008 * S], parent: animGroup
    });

    const stencilMat = makeCanvasDecal('mat_smg_stencil_r', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D-09', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(48, h * 0.72, w - 96, 18);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.28, transparent: true });
    mountSurfaceDecal('smg_stencil_r', upperMesh, stencilMat, [0.092 * S, 0.046 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.068 * S, 0.008 * S], parent: animGroup
    });

    // 12. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([upperMesh, hgMesh, barrelMesh, buttMesh], {
        name: 'col_smg_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripMesh, lowerMesh], {
        name: 'col_smg_lower', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}