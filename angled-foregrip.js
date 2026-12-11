// Asset: angled_foregrip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Modular 1913 Picatinny tactical angled foregrip pickup with quick-detach lever, knurled grip pads & optional finger shelf.

export const meta = {
    id: 'angled_foregrip',
    name: 'Tactical Angled Foregrip',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'underbarrel_grip'],
    sceneTags: ['foregrip', 'angled_foregrip', 'attachment', 'tactical', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_fde', options: ['tactical_fde', 'obsidian_ops', 'od_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.04 },
        gripAngleDeg: { type: 'number', group: 'proportion', default: 26, min: 18, max: 34, step: 4 },
        hasFingerShelf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'FDE Tactical AFG', values: { colorway: 'tactical_fde', accentColor: '', gripLength: 0.44, gripAngleDeg: 26, hasFingerShelf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Pro Compact', values: { colorway: 'obsidian_ops', accentColor: '', gripLength: 0.34, gripAngleDeg: 18, hasFingerShelf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Carbine AFG', values: { colorway: 'od_ranger', accentColor: '', gripLength: 0.54, gripAngleDeg: 34, hasFingerShelf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Tritium', values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', gripLength: 0.46, gripAngleDeg: 28, hasFingerShelf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slick Competition', values: { colorway: 'od_ranger', accentColor: '#FF9E2C', gripLength: 0.40, gripAngleDeg: 22, hasFingerShelf: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['holo_reflex_sight', 'tactical_suppressor', 'extended_magazine_pack', 'rail_laser_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_fde', 'obsidian_ops', 'od_ranger'], 'tactical_fde');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripLength = clamp(options.gripLength, 0.34, 0.54, 0.44);
    const gripAngleDeg = clamp(options.gripAngleDeg, 18, 34, 26);
    const hasFingerShelf = options.hasFingerShelf !== undefined ? Boolean(options.hasFingerShelf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gripLength, gripAngleDeg, hasFingerShelf, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_fde: { polymer: '#A88B68', rubber: '#262A30', steel: '#4D5661', hardware: '#C8B07A', glow: '#38E878', stencil: '#2C241B' },
        obsidian_ops: { polymer: '#363C46', rubber: '#1D2026', steel: '#5B6573', hardware: '#B8C4D0', glow: '#00E5FF', stencil: '#D4DCE6' },
        od_ranger: { polymer: '#4D5E46', rubber: '#242923', steel: '#49525C', hardware: '#D4A24C', glow: '#FF9E2C', stencil: '#E6E2D3' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_fde;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = gripLength * S;
    const halfLen = len * 0.5;
    const bodyW = 0.104 * S;
    const angleRad = (gripAngleDeg * Math.PI) / 180;
    const slopeStartZ = -halfLen + 0.048 * S;
    const slopeEndZ = halfLen - 0.068 * S;
    const slopeSpanZ = Math.max(0.14 * S, slopeEndZ - slopeStartZ);
    const slopeRiseY = Math.min(0.145 * S, slopeSpanZ * Math.tan(angleRad) * 0.68);
    const heelBotY = 0.018 * S;
    const frontValleyY = heelBotY + slopeRiseY;
    const topY = frontValleyY + 0.078 * S;
    const railBaseH = 0.022 * S;
    const railJawH = 0.032 * S;
    const railDeckY = topY + railBaseH * 0.5;
    const slopePitchRad = Math.atan2(slopeRiseY, slopeSpanZ);
    const slopeHypot = Math.hypot(slopeSpanZ, slopeRiseY);
    const slopeMidZ = (slopeStartZ + slopeEndZ) * 0.5;
    const slopeMidY = (heelBotY + frontValleyY) * 0.5;

    const L = strictLayout({
        S, len, halfLen, bodyW, halfW: bodyW * 0.5,
        angleRad, slopeStartZ, slopeEndZ, slopeSpanZ, slopeRiseY,
        heelBotY, frontValleyY, topY, railBaseH, railJawH, railDeckY,
        slopePitchRad, slopeHypot, slopeMidZ, slopeMidY,
        centerY: (heelBotY + topY + railJawH) * 0.5,
        rBolt: 0.011 * S, rNut: 0.018 * S, rPin: 0.007 * S
    });

    const matPolymer = makeMat('mat_afg_polymer', 'primary_surface', {
        color: pal.polymer, roughness: 0.62, metalness: 0.04,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_afg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_afg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHardware = makeMat('mat_afg_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLed = makeMat('mat_afg_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_fde;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_afg_polymer) matByName.mat_afg_polymer.color.set(p.polymer);
        if (matByName.mat_afg_rubber) matByName.mat_afg_rubber.color.set(p.rubber);
        if (matByName.mat_afg_steel) matByName.mat_afg_steel.color.set(p.steel);
        if (matByName.mat_afg_hardware) matByName.mat_afg_hardware.color.set(p.hardware);
        if (matByName.mat_afg_led) {
            matByName.mat_afg_led.color.set(g);
            setDayEmissive(matByName.mat_afg_led, g, 0.30);
            setNightEmissive(matByName.mat_afg_led, g, 1.50);
        }
    });

    const evalSlopeY = (z) => {
        const t = Math.max(0, Math.min(1, (z - L.slopeStartZ) / L.slopeSpanZ));
        return L.heelBotY + t * L.slopeRiseY;
    };

    // 1. Primary sculpted angled chassis body (2D [z, y] extruded along X)
    const chassisPts = [
        [-L.halfLen, L.topY],
        [L.halfLen, L.topY],
        [L.halfLen, L.frontValleyY + 0.016 * S],
        [L.halfLen - 0.012 * S, L.frontValleyY - 0.022 * S],
        [L.halfLen - 0.044 * S, L.frontValleyY - 0.018 * S],
        [L.slopeEndZ, L.frontValleyY],
        [L.slopeStartZ, L.heelBotY],
        [-L.halfLen + 0.014 * S, L.heelBotY + 0.014 * S],
        [-L.halfLen, L.heelBotY + 0.056 * S]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyW, 0.010 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.12);
    const chassisMesh = markNamedPart(makeMesh('foregrip_chassis_body', chassisGeo, matPolymer));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    // 2. Top 1913 Picatinny clamp spine, dovetail jaws & recoil cross-lugs
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.06, L.railBaseH, L.len * 0.94, 0.005 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('foregrip_rail_base', railBaseGeo, matSteel));
    railBase.position.set(0, L.topY + L.railBaseH * 0.25, 0);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const jawOuterX = L.halfW * 1.04;
    const jawInnerX = L.halfW * 0.44;
    const jawTopY = L.railDeckY + L.railJawH;
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const jawPts = [
            [sx * jawInnerX, L.railDeckY - 0.006 * S],
            [sx * jawOuterX, L.railDeckY - 0.006 * S],
            [sx * (jawOuterX + 0.008 * S), L.railDeckY + L.railJawH * 0.55],
            [sx * (jawOuterX - 0.004 * S), jawTopY],
            [sx * (jawInnerX + 0.006 * S), jawTopY],
            [sx * (jawInnerX - 0.004 * S), L.railDeckY + L.railJawH * 0.62],
            [sx * (jawInnerX + 0.005 * S), L.railDeckY + L.railJawH * 0.22]
        ];
        const orderedPts = sx > 0 ? jawPts : jawPts.slice().reverse();
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(orderedPts, L.len * 0.88, 0.004 * S, {
            axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
        }), 0.14);
        const jawMesh = markNamedPart(makeMesh(`foregrip_rail_jaw_${sideTag}`, jawGeo, matSteel));
        animGroup.add(jawMesh);
        jawGeo.dispose();
    }

    const lugCount = 5;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(jawInnerX * 2.25, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.5));
    for (let i = 0; i < lugCount; i++) {
        const zLug = (-0.34 + (i / (lugCount - 1)) * 0.68) * L.len;
        const lug = makeMesh(`foregrip_recoil_lug_${i + 1}`, lugGeo, matHardware);
        lug.position.set(0, L.railDeckY + 0.006 * S, zLug);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Transverse rail clamp cross-bolt, washers & knurled locking nut
    const clampZ = -0.02 * S;
    const clampY = L.railDeckY + L.railJawH * 0.45;
    const boltShaftGeo = makeLatheProfile([
        [0, -(jawOuterX + 0.018 * S)], [L.rBolt * 0.85, -(jawOuterX + 0.018 * S)],
        [L.rBolt * 0.85, jawOuterX + 0.018 * S], [0, jawOuterX + 0.018 * S]
    ], 10);
    const boltShaft = makeMesh('foregrip_clamp_bolt_shaft', boltShaftGeo, matHardware);
    boltShaft.rotation.z = -Math.PI * 0.5;
    boltShaft.position.set(0, clampY, clampZ);
    animGroup.add(boltShaft);
    boltShaftGeo.dispose();

    const hexHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNut * 0.92, 0], [L.rNut * 0.92, 0.014 * S], [L.rNut * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 6));
    const hexHead = markNamedPart(makeMesh('foregrip_clamp_bolt_head', hexHeadGeo, matHardware));
    hexHead.rotation.z = -Math.PI * 0.5;
    hexHead.position.set(jawOuterX + 0.002 * S, clampY, clampZ);
    animGroup.add(hexHead);
    hexHeadGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rNut, 0], [L.rNut * 1.06, 0.005 * S], [L.rNut * 1.06, 0.014 * S], [L.rNut * 0.86, 0.018 * S], [0, 0.018 * S]
    ], 12));
    const clampNut = markNamedPart(makeMesh('foregrip_clamp_nut', nutGeo, matSteel));
    clampNut.rotation.z = Math.PI * 0.5;
    clampNut.position.set(-(jawOuterX + 0.002 * S), clampY, clampZ);
    animGroup.add(clampNut);
    nutGeo.dispose();

    // 4. Articulated Quick-Detach (QD) Locking Lever on -X rail clamp
    const qdPivot = markNamedPart(mountPivotAtLocal('qd_lever_pivot', animGroup, [-(jawOuterX + 0.008 * S), clampY, clampZ], {
        role: 'latch_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
    }));
    const qdOffset = makeOffsetGroup(qdPivot, 'qd_lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.088 * S, 0.004 * S, 2, 2.4));
    const leverArm = makeMesh('foregrip_qd_lever_arm', leverArmGeo, matSteel);
    leverArm.position.set(-0.008 * S, 0, -0.036 * S);
    qdOffset.add(leverArm);
    leverArmGeo.dispose();

    const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 2, 2.4));
    const leverTab = makeMesh('foregrip_qd_lever_tab', leverTabGeo, matHardware);
    leverTab.position.set(-0.012 * S, 0, -0.074 * S);
    qdOffset.add(leverTab);
    leverTabGeo.dispose();

    // 5. Underside rubberized angled palm pad & transverse anti-slip grip ribs
    const padThick = 0.018 * S;
    const palmPadGeo = makeRoundedBox(L.bodyW * 0.84, padThick, L.slopeHypot * 0.92, 0.006 * S, 2, 2.3);
    const palmPad = markNamedPart(makeMesh('foregrip_palm_pad', palmPadGeo, matRubber));
    palmPad.position.set(0, L.slopeMidY + 0.002 * S, L.slopeMidZ);
    palmPad.rotation.x = -L.slopePitchRad;
    animGroup.add(palmPad);
    palmPadGeo.dispose();

    const ribCount = 6;
    const ribGeo = makeRoundedBox(L.bodyW * 0.90, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < ribCount; i++) {
        const u = 0.12 + (i / (ribCount - 1)) * 0.76;
        const rz = L.slopeStartZ + u * L.slopeSpanZ;
        const ry = evalSlopeY(rz);
        if (hasFingerShelf && Math.abs(u - 0.56) < 0.11) continue;
        const rib = makeMesh(`foregrip_grip_rib_${i + 1}`, ribGeo, matRubber);
        rib.position.set(0, ry - 0.004 * S, rz);
        rib.rotation.x = -L.slopePitchRad;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 6. Forward barricade hand-stop bumper & rear heel storage cap
    const stopGeo = makeRoundedBox(L.bodyW * 0.88, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    const handStop = markNamedPart(makeMesh('foregrip_handstop_bumper', stopGeo, matRubber));
    handStop.position.set(0, L.frontValleyY - 0.008 * S, L.halfLen - 0.022 * S);
    animGroup.add(handStop);
    stopGeo.dispose();

    const heelCapGeo = makeRoundedBox(L.bodyW * 0.84, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const heelCap = markNamedPart(makeMesh('foregrip_heel_cap', heelCapGeo, matRubber));
    heelCap.position.set(0, L.heelBotY + 0.036 * S, -L.halfLen + 0.010 * S);
    heelCap.rotation.x = 0.24;
    animGroup.add(heelCap);
    heelCapGeo.dispose();

    const heelPlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.015 * S, 0.012 * S], [0, 0.012 * S]
    ], 10));
    const heelPlug = makeMesh('foregrip_heel_plug', heelPlugGeo, matSteel);
    heelPlug.rotation.x = -Math.PI * 0.5 + 0.24;
    heelPlug.position.set(0, L.heelBotY + 0.036 * S, -L.halfLen - 0.002 * S);
    animGroup.add(heelPlug);
    heelPlugGeo.dispose();

    // 7. Optional modular A2 finger shelf & bilateral thumb-index wings (structure knob)
    if (hasFingerShelf) {
        const shelfZ = L.slopeStartZ + L.slopeSpanZ * 0.56;
        const shelfY = evalSlopeY(shelfZ);
        const shelfPts = [
            [-0.024 * S, 0.016 * S],
            [0.024 * S, 0.016 * S],
            [0.016 * S, -0.026 * S],
            [-0.010 * S, -0.030 * S]
        ];
        const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shelfPts, L.bodyW * 0.86, 0.005 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.12);
        const shelfMesh = markNamedPart(makeMesh('foregrip_finger_shelf', shelfGeo, matPolymer));
        shelfMesh.position.set(0, shelfY, shelfZ);
        shelfMesh.rotation.x = -L.slopePitchRad;
        animGroup.add(shelfMesh);
        shelfGeo.dispose();

        const shelfPinGeo = makeLatheProfile([
            [0, -(L.halfW + 0.004 * S)], [L.rPin, -(L.halfW + 0.004 * S)],
            [L.rPin, L.halfW + 0.004 * S], [0, L.halfW + 0.004 * S]
        ], 8);
        const shelfPin = makeMesh('foregrip_shelf_roll_pin', shelfPinGeo, matHardware);
        shelfPin.rotation.z = -Math.PI * 0.5;
        shelfPin.position.set(0, shelfY + 0.014 * S, shelfZ);
        animGroup.add(shelfPin);
        shelfPinGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, L.len * 0.34, 0.006 * S, 2, 2.4));
        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            const wing = markNamedPart(makeMesh(`foregrip_thumb_wing_${sideTag}`, wingGeo, matPolymer));
            wing.position.set(sx * (L.halfW + 0.004 * S), L.topY - 0.018 * S, L.halfLen * 0.24);
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    // 8. Bilateral recessed flank pockets, knurled grip plates & hex assembly bolts
    const pocketZ = -L.halfLen * 0.16;
    const pocketY = (L.topY + evalSlopeY(pocketZ)) * 0.50;
    const pocketLen = L.len * 0.44;
    const pocketH = Math.max(0.044 * S, (L.topY - evalSlopeY(pocketZ)) * 0.44);
    for (const [sideTag, sx, upAx] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const pocketGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, pocketH, pocketLen, 0.008 * S, 0.006 * S, 0.002 * S, {
            upAxis: upAx
        }), 0.10);
        const pocket = makeMesh(`foregrip_side_pocket_${sideTag}`, pocketGeo, matPolymer);
        pocket.position.set(sx * (L.halfW + 0.002 * S), pocketY, pocketZ);
        animGroup.add(pocket);
        pocketGeo.dispose();

        const sidePadGeo = makeRoundedBox(0.008 * S, pocketH * 0.66, pocketLen * 0.80, 0.003 * S, 1, 2.3);
        const sidePad = makeMesh(`foregrip_side_grip_${sideTag}`, sidePadGeo, matRubber);
        sidePad.position.set(sx * (L.halfW + 0.004 * S), pocketY, pocketZ);
        animGroup.add(sidePad);
        sidePadGeo.dispose();
    }

    const sideBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 6));
    const boltSpecs = [
        [-L.halfLen * 0.68, L.heelBotY + 0.044 * S],
        [0.0, evalSlopeY(0) + 0.032 * S],
        [L.halfLen * 0.64, L.frontValleyY + 0.028 * S]
    ];
    for (let bi = 0; bi < boltSpecs.length; bi++) {
        const [bz, by] = boltSpecs[bi];
        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            const bolt = makeMesh(`foregrip_side_bolt_${sideTag}_${bi + 1}`, sideBoltGeo, matHardware);
            bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(sx * (L.halfW - 0.001 * S), by, bz);
            animGroup.add(bolt);
        }
    }
    sideBoltGeo.dispose();

    // 9. Localized tritium rail-lock status pip (rear-left upper flank, <= 4% emissive budget)
    const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, 0.034 * S, 0.004 * S, 2, 2.4));
    const lockBezel = makeMesh('foregrip_lock_bezel', lockBezelGeo, matSteel);
    lockBezel.position.set(L.halfW + 0.001 * S, L.topY - 0.020 * S, -L.halfLen * 0.64);
    animGroup.add(lockBezel);
    lockBezelGeo.dispose();

    const lockPipGeo = makeRoundedBox(0.008 * S, 0.009 * S, 0.018 * S, 0.002 * S, 1, 2.5);
    const lockPip = markNamedPart(makeMesh('foregrip_lock_pip', lockPipGeo, matLed, false));
    lockPip.position.set(L.halfW + 0.006 * S, L.topY - 0.020 * S, -L.halfLen * 0.64);
    animGroup.add(lockPip);
    lockPipGeo.dispose();

    // 10. Crisp 256px tactical stencil decal on unobstructed +X upper flank
    const stencilMat = makeCanvasDecal('mat_afg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencil;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 18, w - 24, h - 36);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AFG-02', w * 0.5, h * 0.38, w - 40);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MIL-STD 1913', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });
    mountSurfaceDecal('foregrip_spec_decal', chassisMesh, stencilMat, [0.088 * S, 0.040 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0.042 * S], parent: animGroup
    });

    // 11. Standard sockets & analytical physics collider
    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip_offhand', animGroup, [0, L.slopeMidY - 0.014 * S, L.slopeMidZ], [-L.slopePitchRad, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_foregrip_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}