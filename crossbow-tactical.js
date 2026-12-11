// Asset: crossbow_tactical | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tactical Compound Crossbow | Archetype: handheld_weapon | Rig: handheld_showcase
// Proportions: Chunky vinyl_chibi tactical compound arbalest; grip-center [0,0,0], muzzle +Z.

export const meta = {
    id: 'crossbow_tactical',
    name: 'Tactical Compound Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'optic_mount', 'energy_core'],
    sceneTags: ['weapon', 'crossbow', 'tactical', 'ranged', 'compound', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        prodSpan: { type: 'number', group: 'proportion', default: 0.64, min: 0.50, max: 0.80, step: 0.06 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'optic_quiver', options: ['standard', 'optic_quiver', 'stripped'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Compound', values: { rarity: 'epic', accentColor: '', railLength: 0.78, prodSpan: 0.64, attachmentStyle: 'optic_quiver', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Mini-Arbalest', values: { rarity: 'rare', accentColor: '', railLength: 0.62, prodSpan: 0.50, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Arbalest', values: { rarity: 'legendary', accentColor: '', railLength: 0.94, prodSpan: 0.80, attachmentStyle: 'optic_quiver', nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night-Ops Plasma Bolt', values: { rarity: 'epic', accentColor: '#00E5FF', railLength: 0.80, prodSpan: 0.66, attachmentStyle: 'optic_quiver', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Iron-Sight', values: { rarity: 'legendary', accentColor: '#FF9E2C', railLength: 0.72, prodSpan: 0.74, attachmentStyle: 'standard', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_bolt_quiver', 'carbon_broadhead_bolt', 'scifi_reflex_optic', 'tactical_ranger_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeStrutBetween, inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 0.62, 0.94, 0.78);
    const prodSpan = clamp(options.prodSpan, 0.50, 0.80, 0.64);
    const attachmentStyle = pick(options.attachmentStyle, ['standard', 'optic_quiver', 'stripped'], 'optic_quiver');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, railLength, prodSpan, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#3B4654', rail: '#9EAAB8', limb: '#2A303A', accent: '#5D8AA8', grip: '#252930', string: '#C8D0D8', glow: '#38BDF8' },
        epic: { body: '#303642', rail: '#B4C0CE', limb: '#232830', accent: '#6E56CF', grip: '#22262E', string: '#D8DEE6', glow: '#00E5FF' },
        legendary: { body: '#2C313A', rail: '#C6D0DC', limb: '#1E222A', accent: '#D4A24C', grip: '#3A2B22', string: '#E8DEC8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const railLenS = railLength * S;
    const prodHalfX = prodSpan * 0.5 * S;
    const stockLenS = 0.28 * S;
    const muzzleZ = railLenS * 0.68;
    const stockRearZ = -stockLenS;
    const L = strictLayout({
        S,
        railLenS,
        prodHalfX,
        stockLenS,
        muzzleZ,
        stockRearZ,
        gripLen: 0.145 * S,
        rGrip: 0.024 * S,
        recvW: 0.088 * S,
        recvH: 0.096 * S,
        recvLen: railLenS * 0.66,
        recvY: 0.118 * S,
        recvCenterZ: railLenS * 0.24,
        railW: 0.064 * S,
        railH: 0.036 * S,
        railY: 0.172 * S,
        boltY: 0.194 * S,
        riserZ: muzzleZ - 0.048 * S,
        rCam: 0.044 * S,
        camThick: 0.022 * S,
        camTipZ: muzzleZ - 0.175 * S,
        latchZ: 0.045 * S,
        recoilStroke: 0.068 * S,
        foregripZ: railLenS * 0.42,
        foregripY: 0.028 * S,
        picatinnyTopY: 0.214 * S,
        opticZ: 0.085 * S,
        rOptic: 0.032 * S,
        rBolt: 0.0085 * S,
        rString: 0.0042 * S,
        rStirrup: 0.0095 * S,
        hasOptic: attachmentStyle === 'optic_quiver',
        hasQuiver: attachmentStyle === 'optic_quiver',
        hasIronSights: attachmentStyle === 'standard',
        hasLoadedBolt: attachmentStyle !== 'stripped'
    });

    const matBody = makeMat('mat_cb_body', 'primary_surface', { color: pal.body, roughness: 0.52, metalness: 0.14, microKind: 'panel_lines' });
    const matRail = makeMat('mat_cb_rail', 'metal_hardware', { color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLimb = makeMat('mat_cb_limb', 'secondary_trim', { color: pal.limb, roughness: 0.44, metalness: 0.18, microKind: 'carbon_weave' });
    const matAccent = makeMat('mat_cb_accent', 'metal_hardware', { color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_cb_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matString = makeMat('mat_cb_string', 'cloth_accent', { color: pal.string, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLens = makeMat('mat_cb_lens', 'glass_clear', { color: '#7AD7F0', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.65, depthWrite: false });
    const matGlow = makeMat('mat_cb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cb_body) matByName.mat_cb_body.color.set(p.body);
        if (matByName.mat_cb_rail) matByName.mat_cb_rail.color.set(p.rail);
        if (matByName.mat_cb_limb) matByName.mat_cb_limb.color.set(p.limb);
        if (matByName.mat_cb_accent) matByName.mat_cb_accent.color.set(p.accent);
        if (matByName.mat_cb_grip) matByName.mat_cb_grip.color.set(p.grip);
        if (matByName.mat_cb_glow) {
            matByName.mat_cb_glow.color.set(g);
            setDayEmissive(matByName.mat_cb_glow, g, 0.35);
            setNightEmissive(matByName.mat_cb_glow, g, 1.50);
        }
    });

    // Layer 1: Ergonomic Pistol Grip (strictly centered at [0,0,0]), Trigger Guard & Tactical Stock
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matAccent, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'cb_pistol_grip'
    });
    const gripFrame = makeGroup('cb_grip_frame');
    gripFrame.rotation.set(0.20, 0, 0);
    gripFrame.add(gripRes.group);
    animGroup.add(markNamedPart(gripFrame));

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, 0.085 * S], [0.095 * S, 0.085 * S], [0.105 * S, 0.025 * S],
        [0.072 * S, 0.008 * S], [0.006 * S, 0.012 * S], [-0.015 * S, 0.036 * S]
    ], 0.032 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2,
        holes: [[[0.008 * S, 0.068 * S], [0.076 * S, 0.068 * S], [0.078 * S, 0.028 * S], [0.010 * S, 0.028 * S]]]
    }), 0.12);
    const guardMesh = markNamedPart(makeMesh('cb_trigger_guard', guardGeo, matBody));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, 0.074 * S], [0.056 * S, 0.074 * S], [0.044 * S, 0.034 * S], [0.030 * S, 0.038 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(makeMesh('cb_trigger_shoe', triggerGeo, matAccent));
    triggerGeo.dispose();

    const stockTubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, L.stockLenS * 0.92, 0.012 * S, 2, 2.5));
    const stockTube = markNamedPart(makeMesh('cb_stock_buffer', stockTubeGeo, matBody));
    stockTube.position.set(0, L.recvY + 0.008 * S, L.stockRearZ * 0.52);
    animGroup.add(stockTube);
    stockTubeGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070 * S, 0.028 * S, L.stockLenS * 0.54, 0.009 * S, 2, 2.5));
    const cheekRest = makeMesh('cb_stock_cheekrest', cheekGeo, matGrip);
    cheekRest.position.set(0, L.recvY + 0.038 * S, L.stockRearZ * 0.54);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.048 * S], [0.042 * S, 0.040 * S], [0.036 * S, -0.105 * S],
        [0.008 * S, -0.118 * S], [-0.018 * S, -0.098 * S], [-0.014 * S, 0.038 * S]
    ], 0.058 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const buttpad = markNamedPart(makeMesh('cb_stock_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, L.recvY + 0.002 * S, L.stockRearZ + 0.012 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    makeStrutBetween('cb_stock_lower_strut',
        [0, 0.005 * S, -0.018 * S],
        [0, L.recvY - 0.088 * S, L.stockRearZ + 0.028 * S],
        [0.015 * S, 0.018 * S], matLimb, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    // Layer 2: Main Receiver Chassis, Recessed Side Vent Bays & Upper Flight Barrel
    const recvGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, L.recvLen, 0.016 * S, 2, 2.55));
    const receiver = markNamedPart(makeMesh('cb_receiver_body', recvGeo, matBody));
    receiver.position.set(0, L.recvY, L.recvCenterZ);
    animGroup.add(receiver);
    recvGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.018 * S, 0.054 * S, L.recvLen * 0.44, 0.010 * S, 0.010 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        }), 0.12);
        const bay = makeMesh(`cb_side_bay_${tag}`, bayGeo, matLimb);
        bay.position.set(sx * (L.recvW * 0.5 + 0.004 * S), L.recvY - 0.004 * S, L.recvCenterZ + 0.04 * S);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.railW, L.railH, L.railLenS * 0.88, 0.014 * S, 0.012 * S, 0.005 * S, {
        upAxis: '+y'
    }), 0.16);
    const flightRail = markNamedPart(makeMesh('cb_flight_rail', railGeo, matRail));
    flightRail.position.set(0, L.railY, L.muzzleZ - L.railLenS * 0.44);
    animGroup.add(flightRail);
    railGeo.dispose();

    const foreguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.88, 0.054 * S, L.railLenS * 0.36, 0.012 * S, 2, 2.5));
    const foreguard = markNamedPart(makeMesh('cb_foreguard_shroud', foreguardGeo, matLimb));
    foreguard.position.set(0, L.recvY - 0.018 * S, L.foregripZ);
    animGroup.add(foreguard);
    foreguardGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0.045 * S], [0.034 * S, 0.045 * S], [0.022 * S, -0.058 * S],
        [-0.022 * S, -0.058 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const foregrip = markNamedPart(makeMesh('cb_angled_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY + 0.028 * S, L.foregripZ);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    // Front Foot Stirrup (strictly below the flight rail so +Z bore corridor is 100% unobstructed)
    const stirrupGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.034 * S, L.recvY - 0.018 * S, L.riserZ],
        [-0.078 * S, L.recvY - 0.056 * S, L.muzzleZ + 0.052 * S],
        [-0.052 * S, L.recvY - 0.072 * S, L.muzzleZ + 0.095 * S],
        [0, L.recvY - 0.074 * S, L.muzzleZ + 0.105 * S],
        [0.052 * S, L.recvY - 0.072 * S, L.muzzleZ + 0.095 * S],
        [0.078 * S, L.recvY - 0.056 * S, L.muzzleZ + 0.052 * S],
        [0.034 * S, L.recvY - 0.018 * S, L.riserZ]
    ], L.rStirrup, 22, 8, { profile: 'round', capEnds: true }), 0.12);
    animGroup.add(markNamedPart(makeMesh('cb_foot_stirrup', stirrupGeo, matLimb)));
    stirrupGeo.dispose();

    // Layer 3: Sculpted Front Riser Yoke, Split Compound Bow Limbs, Eccentric Cams & Bowstring
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.052 * S, -0.048 * S], [0.052 * S, -0.048 * S],
        [0.145 * S, 0.018 * S], [0.132 * S, 0.056 * S],
        [0.048 * S, 0.028 * S], [-0.048 * S, 0.028 * S],
        [-0.132 * S, 0.056 * S], [-0.145 * S, 0.018 * S]
    ], 0.058 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const riser = markNamedPart(makeMesh('cb_front_riser', riserGeo, matRail));
    riser.position.set(0, L.recvY + 0.016 * S, L.riserZ);
    animGroup.add(riser);
    riserGeo.dispose();

    const camProfile = [
        [0, -L.camThick * 0.5],
        [L.rCam * 0.72, -L.camThick * 0.5],
        [L.rCam, -L.camThick * 0.34],
        [L.rCam * 0.80, -L.camThick * 0.12],
        [L.rCam * 0.80, L.camThick * 0.12],
        [L.rCam, L.camThick * 0.34],
        [L.rCam * 0.72, L.camThick * 0.5],
        [0, L.camThick * 0.5]
    ];
    const camGeo = bakeConvexEdgeHighlight(makeLatheProfile(camProfile, 18, [1.08, 1.0, 0.92]), 0.16);
    const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.camThick * 0.78], [0.014 * S, -L.camThick * 0.78],
        [0.016 * S, 0], [0.014 * S, L.camThick * 0.78], [0, L.camThick * 0.78]
    ], 10), 0.14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const limbRootX = sx * 0.105 * S;
        const limbRootZ = L.riserZ + 0.028 * S;
        const limbMidX = sx * (L.prodHalfX * 0.62);
        const limbMidZ = L.riserZ - 0.036 * S;
        const limbTipX = sx * L.prodHalfX;
        const limbTipZ = L.camTipZ;

        // Split upper & lower quad limbs for authentic compound crossbow silhouette
        for (const [idx, yOff] of [-0.018 * S, 0.018 * S].entries()) {
            const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [limbRootX, L.recvY + 0.016 * S + yOff, limbRootZ],
                [limbMidX, L.recvY + 0.022 * S + yOff * 0.85, limbMidZ],
                [limbTipX, L.boltY - 0.006 * S + yOff * 0.72, limbTipZ]
            ], [0.016 * S, 0.014 * S, 0.011 * S], 14, 6, {
                profile: 'rect', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true
            }), 0.14);
            animGroup.add(makeMesh(`cb_limb_${tag}_${idx}`, limbGeo, matLimb));
            limbGeo.dispose();
        }

        // Limb pocket clamp at riser junction
        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.056 * S, 0.010 * S, 2, 2.5));
        const pocket = makeMesh(`cb_limb_pocket_${tag}`, pocketGeo, matAccent);
        pocket.position.set(sx * 0.112 * S, L.recvY + 0.016 * S, L.riserZ + 0.022 * S);
        pocket.rotation.set(0, -sx * 0.36, 0);
        animGroup.add(pocket);
        pocketGeo.dispose();

        // Eccentric Compound Cam at limb tip
        const camMesh = markNamedPart(makeMesh(`cb_cam_${tag}`, camGeo, matAccent));
        camMesh.position.set(limbTipX, L.boltY - 0.006 * S, limbTipZ);
        animGroup.add(camMesh);

        const hubMesh = makeMesh(`cb_cam_axle_${tag}`, hubCapGeo, matRail);
        hubMesh.position.set(limbTipX, L.boltY - 0.006 * S, limbTipZ);
        animGroup.add(hubMesh);

        // Secondary power cables crossing under the flight rail
        const cableGeo = makeTaperedTube([
            [limbTipX * 0.94, L.recvY + 0.010 * S, limbTipZ + 0.012 * S],
            [0, L.recvY + 0.002 * S, L.recvCenterZ + 0.12 * S],
            [-sx * 0.112 * S, L.recvY + 0.008 * S, L.riserZ + 0.010 * S]
        ], L.rString * 0.78, 12, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`cb_power_cable_${tag}`, cableGeo, matString));
        cableGeo.dispose();
    }
    camGeo.dispose();
    hubCapGeo.dispose();

    // Main taut bowstring spanning left cam -> latch carriage -> right cam
    const stringGeo = makeTaperedTube([
        [-L.prodHalfX * 0.96, L.boltY - 0.004 * S, L.camTipZ - 0.008 * S],
        [0, L.boltY - 0.002 * S, L.latchZ + 0.014 * S],
        [L.prodHalfX * 0.96, L.boltY - 0.004 * S, L.camTipZ - 0.008 * S]
    ], L.rString, 16, 6, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('cb_bowstring', stringGeo, matString)));
    stringGeo.dispose();

    // Layer 4: Reciprocating Draw-Latch Carriage (prismatic_slide -Z) & Core Energy Capacitor
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.railY + 0.014 * S, L.latchZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.096 * S, 0.010 * S, 2, 2.5));
    recoilHost.add(makeMesh('cb_latch_carriage', sledGeo, matAccent));
    sledGeo.dispose();

    for (const sx of [-1, 1]) {
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.5));
        const handle = makeMesh(`cb_cocking_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matGrip);
        handle.position.set(sx * 0.052 * S, 0, -0.012 * S);
        recoilHost.add(handle);
        handleGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recvY + 0.004 * S, L.recvCenterZ - 0.085 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('cb_energy_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // Top Picatinny Optic Rail Base (elevated strictly above bolt line)
    const picRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.20 * S, 0.004 * S, 2, 2.5));
    const picRail = markNamedPart(makeMesh('cb_picatinny_rail', picRailGeo, matRail));
    picRail.position.set(0, L.picatinnyTopY - 0.008 * S, L.opticZ);
    animGroup.add(picRail);
    picRailGeo.dispose();

    // Structure Variant A: Tactical Reflex/ACOG Optic + Asymmetric Side 3-Bolt Quiver
    if (L.hasOptic) {
        const opticMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.115 * S, 0.006 * S, 2, 2.5));
        const opticMount = makeMesh('cb_optic_mount', opticMountGeo, matLimb);
        opticMount.position.set(0, L.picatinnyTopY + 0.015 * S, L.opticZ);
        animGroup.add(opticMount);
        opticMountGeo.dispose();

        const opticTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.095 * S],
            [L.rOptic * 0.86, -0.095 * S],
            [L.rOptic * 0.96, -0.072 * S],
            [L.rOptic * 0.78, -0.030 * S],
            [L.rOptic * 0.78, 0.032 * S],
            [L.rOptic * 1.12, 0.078 * S],
            [L.rOptic * 1.12, 0.105 * S],
            [0, 0.105 * S]
        ], 16), 0.15);
        const opticBody = markNamedPart(makeMesh('cb_tactical_optic', opticTubeGeo, matBody));
        opticBody.rotation.set(Math.PI * 0.5, 0, 0);
        opticBody.position.set(0, L.picatinnyTopY + 0.056 * S, L.opticZ + 0.01 * S);
        animGroup.add(opticBody);
        opticTubeGeo.dispose();

        const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.014 * S, 0.018 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
        ], 10), 0.14);
        const topTurret = makeMesh('cb_optic_turret_top', turretGeo, matAccent);
        topTurret.position.set(0, L.picatinnyTopY + 0.078 * S, L.opticZ + 0.008 * S);
        animGroup.add(topTurret);
        const sideTurret = makeMesh('cb_optic_turret_side', turretGeo, matAccent);
        sideTurret.rotation.set(0, 0, -Math.PI * 0.5);
        sideTurret.position.set(L.rOptic * 0.72, L.picatinnyTopY + 0.056 * S, L.opticZ + 0.008 * S);
        animGroup.add(sideTurret);
        turretGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rOptic * 0.92, -0.004 * S], [L.rOptic * 0.92, 0.004 * S], [0, 0.004 * S]
        ], 16);
        const frontLens = makeMesh('cb_optic_lens_front', lensGeo, matLens, false);
        frontLens.rotation.set(Math.PI * 0.5, 0, 0);
        frontLens.position.set(0, L.picatinnyTopY + 0.056 * S, L.opticZ + 0.114 * S);
        animGroup.add(frontLens);
        lensGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.010 * S, 0.026 * S, 0.003 * S, 2, 2.4));
        const opticPip = makeMesh('cb_optic_reticle_pip', pipGeo, matGlow, false);
        opticPip.position.set(0, L.picatinnyTopY + 0.096 * S, L.opticZ - 0.042 * S);
        animGroup.add(opticPip);
        pipGeo.dispose();
    }

    if (L.hasQuiver) {
        const qX = -(L.recvW * 0.5 + 0.058 * S);
        const qY = L.recvY - 0.012 * S;
        const qZ = L.recvCenterZ + 0.05 * S;
        makeStrutBetween('cb_quiver_bracket',
            [-(L.recvW * 0.45), qY, qZ],
            [qX, qY, qZ],
            0.012 * S, matRail, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.5));
        const quiverHood = markNamedPart(makeMesh('cb_side_quiver_hood', hoodGeo, matBody));
        quiverHood.position.set(qX, qY, qZ + 0.115 * S);
        animGroup.add(quiverHood);
        hoodGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.028 * S, 0.008 * S, 2, 2.5));
        const quiverClip = makeMesh('cb_side_quiver_clip', clipGeo, matAccent);
        quiverClip.position.set(qX, qY, qZ - 0.055 * S);
        animGroup.add(quiverClip);
        clipGeo.dispose();

        const spareShaftGeo = makeLatheProfile([
            [0, -0.145 * S], [L.rBolt * 0.85, -0.145 * S], [L.rBolt * 0.85, 0.135 * S], [0, 0.135 * S]
        ], 8);
        for (const [bi, yOff] of [-0.020 * S, 0, 0.020 * S].entries()) {
            const spare = makeMesh(`cb_quiver_bolt_${bi}`, spareShaftGeo, matLimb);
            spare.rotation.set(Math.PI * 0.5, 0, 0);
            spare.position.set(qX - 0.004 * S, qY + yOff, qZ + 0.01 * S);
            animGroup.add(spare);
        }
        spareShaftGeo.dispose();
    }

    // Structure Variant B: Chunky Flip-Up Iron Sights & Side Laser Module
    if (L.hasIronSights) {
        const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, 0], [0.022 * S, 0], [0.026 * S, 0.044 * S],
            [0.010 * S, 0.048 * S], [0.010 * S, 0.024 * S], [-0.010 * S, 0.024 * S],
            [-0.010 * S, 0.048 * S], [-0.026 * S, 0.044 * S]
        ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const rearSight = markNamedPart(makeMesh('cb_iron_sight_rear', rearSightGeo, matAccent));
        rearSight.position.set(0, L.picatinnyTopY - 0.004 * S, L.opticZ - 0.068 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();

        const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, 0], [0.016 * S, 0], [0.020 * S, 0.036 * S],
            [0.006 * S, 0.036 * S], [0.004 * S, 0.020 * S], [-0.004 * S, 0.020 * S],
            [-0.006 * S, 0.036 * S], [-0.020 * S, 0.036 * S]
        ], 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const frontSight = makeMesh('cb_iron_sight_front', frontSightGeo, matAccent);
        frontSight.position.set(0, L.picatinnyTopY - 0.004 * S, L.opticZ + 0.074 * S);
        animGroup.add(frontSight);
        frontSightGeo.dispose();

        const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.095 * S, 0.008 * S, 2, 2.5));
        const laserPod = markNamedPart(makeMesh('cb_side_laser_pod', laserGeo, matBody));
        laserPod.position.set(L.recvW * 0.5 + 0.016 * S, L.recvY + 0.012 * S, L.foregripZ + 0.04 * S);
        animGroup.add(laserPod);
        laserGeo.dispose();

        const laserLensGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 10);
        const laserLens = makeMesh('cb_laser_emitter', laserLensGeo, matGlow, false);
        laserLens.rotation.set(Math.PI * 0.5, 0, 0);
        laserLens.position.set(L.recvW * 0.5 + 0.016 * S, L.recvY + 0.012 * S, L.foregripZ + 0.090 * S);
        animGroup.add(laserLens);
        laserLensGeo.dispose();
    }

    // Loaded Tactical Carbon Bolt on Flight Rail (strictly stopping before muzzleZ)
    if (L.hasLoadedBolt) {
        const boltStartZ = L.latchZ + 0.018 * S;
        const boltTipZ = L.muzzleZ - 0.012 * S;
        const boltLen = boltTipZ - boltStartZ;
        const shaftGeo = makeLatheProfile([
            [0, 0], [L.rBolt, 0], [L.rBolt, boltLen * 0.84], [0, boltLen * 0.84]
        ], 10);
        const boltShaft = markNamedPart(makeMesh('cb_loaded_bolt_shaft', shaftGeo, matLimb));
        boltShaft.rotation.set(Math.PI * 0.5, 0, 0);
        boltShaft.position.set(0, L.boltY, boltStartZ);
        animGroup.add(boltShaft);
        shaftGeo.dispose();

        const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [L.rBolt * 1.9, 0.012 * S], [L.rBolt * 1.5, boltLen * 0.08], [0, boltLen * 0.16]
        ], 4)), 0.16);
        const broadhead = makeMesh('cb_loaded_bolt_broadhead', headGeo, matRail);
        broadhead.rotation.set(Math.PI * 0.5, 0, 0);
        broadhead.position.set(0, L.boltY, boltStartZ + boltLen * 0.84);
        animGroup.add(broadhead);
        headGeo.dispose();

        const nockGeo = makeLatheProfile([
            [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const boltNock = makeMesh('cb_loaded_bolt_nock', nockGeo, matGlow, false);
        boltNock.rotation.set(Math.PI * 0.5, 0, 0);
        boltNock.position.set(0, L.boltY, boltStartZ);
        animGroup.add(boltNock);
        nockGeo.dispose();

        const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.068 * S, 0], [0.056 * S, 0.016 * S], [0.010 * S, 0.014 * S]
        ], 0.004 * S, 0.001 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }), 0.10);
        for (const [vi, ang] of [-0.95, 0.95].entries()) {
            const vane = makeMesh(`cb_bolt_vane_${vi}`, vaneGeo, matAccent);
            vane.position.set(0, L.boltY, boltStartZ + 0.018 * S);
            vane.rotation.set(0, 0, ang);
            animGroup.add(vane);
        }
        vaneGeo.dispose();
    }

    // Layer 5: Oversized Vinyl Hardware Rivets & 512px Receiver Telemetry Decal
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const [ri, zOff] of [-0.08 * S, 0.06 * S, 0.18 * S].entries()) {
            const riv = makeMesh(`cb_rivet_${sideTag}_${ri}`, rivetGeo, matRail);
            riv.position.set(sx * (L.recvW * 0.50), L.recvY + 0.028 * S, L.recvCenterZ + zOff);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_cb_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(26, 36, 92, 26);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('XB-04 TAC', 136, 118, w - 160);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText(roleProfile.roleTrack.toUpperCase(), 28, 198, w - 56);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('cb_receiver_marking', receiver, specDecalMat, [0.13 * S, 0.064 * S], {
        face: '+x', offsetUV: [-0.07 * S, 0.004 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boltY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.picatinnyTopY, L.opticZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_crossbow_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}