// Asset: padded_climbing_harness | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted ergonomic padded climbing harness with forged buckles, articulated belay carabiner, gear rack & chalk bag.
export const meta = {
    id: 'padded_climbing_harness',
    name: 'Padded Climbing Harness',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'articulated_carabiner', 'modular_climbing_rack'],
    sceneTags: ['climbing', 'harness', 'wearable', 'outdoor', 'mountaineering', 'gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_cobalt', options: ['alpine_cobalt', 'canyon_ember', 'summit_emerald'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        hasGearRack: { type: 'boolean', group: 'structure', default: true },
        hasChalkBag: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Cobalt Pro',
            values: { colorway: 'alpine_cobalt', fitClearance: 1.0, hasGearRack: true, hasChalkBag: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ultralight Minimal',
            values: { colorway: 'summit_emerald', fitClearance: 0.9, hasGearRack: false, hasChalkBag: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition Full Rack',
            values: { colorway: 'canyon_ember', fitClearance: 1.2, hasGearRack: true, hasChalkBag: true, openAmount: 0.3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Alpine Beacon',
            values: { colorway: 'alpine_cobalt', fitClearance: 1.05, hasGearRack: true, hasChalkBag: false, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bouldering Chalk Kit',
            values: { colorway: 'canyon_ember', fitClearance: 1.0, hasGearRack: false, hasChalkBag: true, openAmount: 0.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['climbing_helmet', 'alpine_ice_axe', 'expedition_rucksack', 'locking_carabiner_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeTaperedTube, makeLoftSurface, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cobalt', 'canyon_ember', 'summit_emerald'], 'alpine_cobalt');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const hasGearRack = options.hasGearRack !== undefined ? Boolean(options.hasGearRack) : true;
    const hasChalkBag = options.hasChalkBag !== undefined ? Boolean(options.hasChalkBag) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasGearRack, hasChalkBag, openAmount, nightMode, scale: S });

    const PALETTES = {
        alpine_cobalt: {
            shell: '#2F6FD6', liner: '#525964', webbing: '#2E333B', accent: '#FF7A2F',
            metal: '#B8C4D0', gate: '#E06024', chalk: '#3B4A66', fleece: '#FFF6E5',
            wood: '#9C6B3F', beacon: '#FF9E2C'
        },
        canyon_ember: {
            shell: '#C93B4B', liner: '#4A4346', webbing: '#2E333B', accent: '#D4A24C',
            metal: '#B8C4D0', gate: '#D4A24C', chalk: '#5A3A22', fleece: '#E2C285',
            wood: '#6E4726', beacon: '#FF9E2C'
        },
        summit_emerald: {
            shell: '#3B8C5A', liner: '#46525A', webbing: '#2E333B', accent: '#00C8E6',
            metal: '#A6B4C2', gate: '#00B8D4', chalk: '#2E6F40', fleece: '#EEF5FB',
            wood: '#9C6B3F', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const baseHalfW = Math.max(0.185, (clr.torsoHalfW || 0.195) * fitClearance);
    const baseHalfD = Math.max(0.135, (clr.torsoDepth ? clr.torsoDepth * 0.56 : 0.145) * fitClearance);

    const L = strictLayout({
        S,
        rWaistX: baseHalfW * S,
        rWaistZ: baseHalfD * S,
        waistFrontH: 0.068 * S,
        waistBackH: 0.116 * S,
        waistThick: 0.022 * S,
        legOffsetX: baseHalfW * 0.54 * S,
        legCenterY: -0.205 * S,
        legCenterZ: 0.008 * S,
        rLegX: 0.088 * fitClearance * S,
        rLegZ: 0.096 * fitClearance * S,
        legOuterH: 0.072 * S,
        legInnerH: 0.044 * S,
        legThick: 0.017 * S,
        belayTopY: -0.006 * S,
        belayBotY: -0.142 * S,
        belayZ: baseHalfD * S + 0.036 * S,
        chalkAttachZ: -(baseHalfD * S + 0.026 * S),
        rChalkTop: 0.056 * S,
        rChalkBot: 0.046 * S,
        chalkH: 0.145 * S
    });

    const matShell = makeMat('mat_pad_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_mesh_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWebbing = makeMat('mat_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matAccent = makeMat('mat_belay_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.62, metalness: 0.04, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_buckle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGate = makeMat('mat_carabiner_gate', 'metal_hardware', {
        color: pal.gate, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChalk = makeMat('mat_chalk_bag', 'secondary_trim', {
        color: pal.chalk, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFleece = makeMat('mat_chalk_fleece', 'cloth_accent', {
        color: pal.fleece, roughness: 0.90, metalness: 0.01, microKind: 'cloth'
    });
    const matWood = makeMat('mat_brush_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBeacon = makeMat('mat_beacon_led', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSafetyPatch = makeCanvasDecal('mat_safety_patch', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALPINE PRO', w * 0.5, h * 0.34, w - 48);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('15 kN · CE EN12277', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 256, roughness: 0.76, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
        if (matByName.mat_pad_shell) matByName.mat_pad_shell.color.set(p.shell);
        if (matByName.mat_mesh_liner) matByName.mat_mesh_liner.color.set(p.liner);
        if (matByName.mat_webbing) matByName.mat_webbing.color.set(p.webbing);
        if (matByName.mat_belay_accent) matByName.mat_belay_accent.color.set(p.accent);
        if (matByName.mat_buckle_metal) matByName.mat_buckle_metal.color.set(p.metal);
        if (matByName.mat_carabiner_gate) matByName.mat_carabiner_gate.color.set(p.gate);
        if (matByName.mat_chalk_bag) matByName.mat_chalk_bag.color.set(p.chalk);
        if (matByName.mat_chalk_fleece) matByName.mat_chalk_fleece.color.set(p.fleece);
        if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_led, p.beacon, 0.20);
            setNightEmissive(matByName.mat_beacon_led, p.beacon, 1.55);
        }
    });

    const evalEllipse = (rx, rz, a, yVal = 0) => [Math.sin(a) * rx, yVal, Math.cos(a) * rz];

    const buildOvalLoft = (rx, rz, segCount, yVal, evalScaleXY, radialSeg = 12) => {
        const pts = [];
        const stations = [];
        for (let i = 0; i < segCount; i++) {
            const t = i / segCount;
            const a = t * Math.PI * 2;
            pts.push(evalEllipse(rx, rz, a, yVal));
            const [sx, sy] = evalScaleXY(a);
            stations.push({ t, profile: 'circle', scaleX: sx, scaleY: sy });
        }
        return makeLoftSurface(pts, stations, { closed: true, tubularSeg: segCount, radialSeg, normalHint: [0, 1, 0] });
    };

    // --- 1. Primary: Ergonomic Padded Waist Belt ---
    const waistGroup = markNamedPart(makeGroup('waist_belt_assembly'));
    animGroup.add(waistGroup);

    const waistPadGeo = buildOvalLoft(L.rWaistX, L.rWaistZ, 36, 0, (a) => {
        const rearBias = (1 - Math.cos(a)) * 0.5;
        const h = (L.waistFrontH + (L.waistBackH - L.waistFrontH) * Math.pow(rearBias, 1.15)) * 0.5;
        const th = L.waistThick * (0.85 + 0.35 * rearBias) * 0.5;
        return [h, th];
    }, 12);
    waistGroup.add(markNamedPart(makeMesh('waist_pad_shell', waistPadGeo, matShell)));

    const waistLinerGeo = buildOvalLoft(L.rWaistX - 0.009 * S, L.rWaistZ - 0.009 * S, 32, 0, (a) => {
        const rearBias = (1 - Math.cos(a)) * 0.5;
        const h = (L.waistFrontH + (L.waistBackH - L.waistFrontH) * Math.pow(rearBias, 1.15)) * 0.44;
        const th = L.waistThick * 0.34;
        return [h, th];
    }, 10);
    waistGroup.add(makeMesh('waist_inner_liner', waistLinerGeo, matLiner));

    const waistWebGeo = buildOvalLoft(L.rWaistX + 0.011 * S, L.rWaistZ + 0.011 * S, 36, 0, () => [0.019 * S, 0.006 * S], 8);
    waistGroup.add(markNamedPart(makeMesh('waist_outer_webbing', waistWebGeo, matWebbing)));

    for (const [idx, ySign] of [-1, 1].entries()) {
        const pipePts = [];
        for (let i = 0; i < 32; i++) {
            const a = (i / 32) * Math.PI * 2;
            const rearBias = (1 - Math.cos(a)) * 0.5;
            const hHalf = (L.waistFrontH + (L.waistBackH - L.waistFrontH) * Math.pow(rearBias, 1.15)) * 0.49;
            pipePts.push(evalEllipse(L.rWaistX + 0.002 * S, L.rWaistZ + 0.002 * S, a, ySign * hHalf));
        }
        waistGroup.add(makeMesh(`waist_piping_${idx === 0 ? 'bot' : 'top'}`, makeTaperedTube(pipePts, 0.0055 * S, 32, 6, { closed: true }), matAccent));
    }

    // Rear lumbar woven safety patch plate + decal
    const lumbarPatchPlate = makeMesh('lumbar_patch_plate', makeRoundedBox(0.106 * S, 0.052 * S, 0.014 * S, 0.005 * S, 2, 2.3), matWebbing);
    lumbarPatchPlate.position.set(0, 0.024 * S, -(L.rWaistZ + 0.012 * S));
    waistGroup.add(lumbarPatchPlate);
    mountSurfaceDecal('decal_safety_patch', lumbarPatchPlate, matSafetyPatch, [0.094 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: waistGroup
    });

    // Rear haul loop + alpine night strobe beacon
    const haulPts = [
        [-0.028 * S, -0.010 * S, -(L.rWaistZ + 0.004 * S)],
        [-0.022 * S, -0.028 * S, -(L.rWaistZ + 0.032 * S)],
        [0, -0.034 * S, -(L.rWaistZ + 0.038 * S)],
        [0.022 * S, -0.028 * S, -(L.rWaistZ + 0.032 * S)],
        [0.028 * S, -0.010 * S, -(L.rWaistZ + 0.004 * S)]
    ];
    waistGroup.add(markNamedPart(makeMesh('rear_haul_loop', makeTaperedTube(haulPts, 0.0065 * S, 16, 6), matAccent)));

    const beaconHousing = makeMesh('rear_beacon_housing', makeRoundedBox(0.034 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4), matWebbing);
    beaconHousing.position.set(-0.072 * S, 0.018 * S, -(L.rWaistZ + 0.016 * S));
    beaconHousing.rotation.y = 0.34;
    waistGroup.add(beaconHousing);
    const beaconLens = makeMesh('rear_beacon_lens', makeRoundedBox(0.022 * S, 0.014 * S, 0.009 * S, 0.004 * S, 2, 2.5), matBeacon, false);
    beaconLens.position.set(0, 0, -0.008 * S);
    beaconHousing.add(beaconLens);

    // --- 2. Primary: Front Speed-Lock Waist Buckle, Tie-In Bridges & Belay Loop ---
    const buckleGroup = markNamedPart(makeGroup('front_waist_buckle'));
    buckleGroup.position.set(0, 0, L.rWaistZ + 0.015 * S);
    waistGroup.add(buckleGroup);

    buckleGroup.add(makeMesh('waist_buckle_frame', makeRoundedBox(0.074 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal));
    const buckleSlot = makeMesh('waist_buckle_inner', makeRoundedBox(0.044 * S, 0.034 * S, 0.019 * S, 0.004 * S, 2, 2.2), matWebbing);
    buckleGroup.add(buckleSlot);
    const buckleBar = makeMesh('waist_buckle_crossbar', makeRoundedBox(0.012 * S, 0.044 * S, 0.022 * S, 0.004 * S, 2, 2.3), matGate);
    buckleBar.position.set(0.008 * S, 0, 0.002 * S);
    buckleGroup.add(buckleBar);
    const buckleKeeper = makeMesh('waist_strap_keeper', makeRoundedBox(0.020 * S, 0.046 * S, 0.020 * S, 0.004 * S, 2, 2.3), matAccent);
    buckleKeeper.position.set(-0.056 * S, 0, -0.004 * S);
    buckleGroup.add(buckleKeeper);

    // Upper & lower tie-in loops
    const upperTiePts = [
        [0, 0.004 * S, L.rWaistZ + 0.002 * S],
        [0, -0.012 * S, L.rWaistZ + 0.036 * S],
        [0, -0.026 * S, L.rWaistZ + 0.026 * S],
        [0, -0.016 * S, L.rWaistZ - 0.002 * S]
    ];
    waistGroup.add(makeMesh('tie_in_upper', makeTaperedTube(upperTiePts, 0.009 * S, 16, 8, { closed: true }), matWebbing));

    const lowerBridgePts = [
        [-L.legOffsetX * 0.58, L.legCenterY + 0.038 * S, L.legCenterZ + L.rLegZ * 0.72],
        [-0.026 * S, L.belayBotY - 0.004 * S, L.belayZ - 0.010 * S],
        [0, L.belayBotY, L.belayZ],
        [0.026 * S, L.belayBotY - 0.004 * S, L.belayZ - 0.010 * S],
        [L.legOffsetX * 0.58, L.legCenterY + 0.038 * S, L.legCenterZ + L.rLegZ * 0.72]
    ];
    waistGroup.add(markNamedPart(makeMesh('tie_in_lower_bridge', makeTaperedTube(lowerBridgePts, 0.010 * S, 20, 8), matWebbing)));

    // Iconic Vertical Belay Loop (high-visibility accent)
    const belayMidY = (L.belayTopY + L.belayBotY) * 0.5;
    const belayHalfH = (L.belayTopY - L.belayBotY) * 0.5 + 0.012 * S;
    const belayLoopPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        belayLoopPts.push([0, belayMidY + Math.cos(a) * belayHalfH, L.belayZ + Math.sin(a) * 0.024 * S]);
    }
    waistGroup.add(markNamedPart(makeMesh('belay_loop', makeTaperedTube(belayLoopPts, 0.0095 * S, 24, 8, { closed: true }), matAccent)));

    const belayBartack = makeMesh('belay_bartack_wrap', makeRoundedBox(0.024 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.3), matWebbing);
    belayBartack.position.set(0, belayMidY, L.belayZ - 0.018 * S);
    waistGroup.add(belayBartack);

    // --- Articulated Belay Carabiner (mounted on belay loop, gate opens via openAmount) ---
    const carabinerPivot = markNamedPart(mountPivotAtLocal('carabiner_pivot', waistGroup, [0, belayMidY, L.belayZ + 0.024 * S], {
        role: 'carabiner_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-45, 45] }
    }));
    const carabinerOffset = makeOffsetGroup(carabinerPivot, 'carabiner_offset', { rot: [0.16, 0.12, 0] });

    const binerSpinePts = [
        [0.018 * S, 0.004 * S, 0.022 * S],
        [0.018 * S, 0.018 * S, 0.004 * S],
        [0, 0.024 * S, -0.004 * S],
        [-0.022 * S, 0.012 * S, 0.002 * S],
        [-0.024 * S, -0.048 * S, 0.002 * S],
        [0, -0.068 * S, 0.004 * S],
        [0.020 * S, -0.056 * S, 0.014 * S],
        [0.020 * S, -0.042 * S, 0.022 * S]
    ];
    carabinerOffset.add(markNamedPart(makeMesh('belay_carabiner_body', makeTaperedTube(binerSpinePts, 0.0068 * S, 22, 8), matMetal)));

    // Hinged Carabiner Spring Gate + Screw-Lock Sleeve
    const gatePivot = markNamedPart(mountPivotAtLocal('belay_gate_pivot', carabinerOffset, [0.020 * S, -0.042 * S, 0.022 * S], {
        role: 'carabiner_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-42, 0] }, defaultOpenRatio: openAmount
    }));
    const gateOffset = makeOffsetGroup(gatePivot, 'belay_gate_offset', { rot: [0, 0, openAmount * 0.62] });
    const gateShaft = makeMesh('belay_gate_shaft', makeTaperedTube([[0, 0, 0], [-0.002 * S, 0.046 * S, 0]], 0.0055 * S, 8, 8), matGate);
    gateOffset.add(gateShaft);

    const screwSleeveGeo = makeLatheProfile([
        [0, -0.013 * S], [0.0085 * S, -0.013 * S], [0.0092 * S, -0.008 * S],
        [0.0092 * S, 0.008 * S], [0.0085 * S, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const screwSleeve = makeMesh('belay_screw_sleeve', screwSleeveGeo, matGate);
    screwSleeve.position.set(-0.001 * S, 0.023 * S, 0);
    gateOffset.add(screwSleeve);

    // --- 3. Primary: Dual Padded Leg Loops & Elastic Riser Straps ---
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_loop_${tag}_pivot`, animGroup, [sgn * L.legOffsetX, L.legCenterY, L.legCenterZ], {
            role: `leg_loop_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: sgn > 0 ? [-10, 25] : [-25, 10] }
        }));

        const legPadGeo = buildOvalLoft(L.rLegX, L.rLegZ, 28, 0, (a) => {
            const outerBias = (1 + sgn * Math.sin(a)) * 0.5;
            const h = (L.legInnerH + (L.legOuterH - L.legInnerH) * outerBias) * 0.5;
            const th = L.legThick * (0.82 + 0.36 * outerBias) * 0.5;
            return [h, th];
        }, 10);
        legPivot.add(markNamedPart(makeMesh(`leg_pad_${tag}`, legPadGeo, matShell)));

        const legLinerGeo = buildOvalLoft(L.rLegX - 0.007 * S, L.rLegZ - 0.007 * S, 24, 0, (a) => {
            const outerBias = (1 + sgn * Math.sin(a)) * 0.5;
            const h = (L.legInnerH + (L.legOuterH - L.legInnerH) * outerBias) * 0.42;
            return [h, L.legThick * 0.30];
        }, 8);
        legPivot.add(makeMesh(`leg_liner_${tag}`, legLinerGeo, matLiner));

        const legWebGeo = buildOvalLoft(L.rLegX + 0.0085 * S, L.rLegZ + 0.0085 * S, 28, 0, () => [0.013 * S, 0.0045 * S], 8);
        legPivot.add(makeMesh(`leg_webbing_${tag}`, legWebGeo, matWebbing));

        // Side anodized speed buckle on each leg loop
        const legBuckle = makeMesh(`leg_buckle_${tag}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.044 * S, 0.004 * S, 2, 2.3), matMetal);
        legBuckle.position.set(sgn * (L.rLegX + 0.011 * S), 0, 0.016 * S);
        legBuckle.rotation.y = -sgn * 0.18;
        legPivot.add(legBuckle);

        const legBuckleBar = makeMesh(`leg_buckle_bar_${tag}`, makeRoundedBox(0.017 * S, 0.030 * S, 0.010 * S, 0.003 * S, 2, 2.2), matGate);
        legBuckleBar.position.set(sgn * 0.001 * S, 0, 0.006 * S);
        legBuckle.add(legBuckleBar);

        // Front riser webbing connecting leg loop to waist belt
        makeStrutBetween(
            `front_riser_${tag}`,
            [sgn * L.legOffsetX * 0.65, L.legCenterY + 0.020 * S, L.legCenterZ + L.rLegZ * 0.78],
            [sgn * L.rWaistX * 0.42, -0.016 * S, L.rWaistZ * 0.88],
            [0.009 * S, 0.009 * S],
            matWebbing,
            { embed: 0.015 * S, radialSeg: 6, parent: waistGroup }
        );

        // Rear elastic drop-seat riser strap + plastic quick-release buckle
        const rearStart = [sgn * L.legOffsetX * 0.85, L.legCenterY + 0.022 * S, L.legCenterZ - L.rLegZ * 0.82];
        const rearEnd = [sgn * L.rWaistX * 0.62, -0.026 * S, -L.rWaistZ * 0.82];
        makeStrutBetween(`rear_riser_${tag}`, rearStart, rearEnd, [0.0075 * S, 0.0075 * S], matWebbing, {
            embed: 0.016 * S, radialSeg: 6, parent: waistGroup
        });

        const rearClip = makeMesh(`rear_riser_clip_${tag}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.3), matMetal);
        rearClip.position.set(
            (rearStart[0] + rearEnd[0]) * 0.5,
            (rearStart[1] + rearEnd[1]) * 0.5,
            (rearStart[2] + rearEnd[2]) * 0.5 - 0.004 * S
        );
        waistGroup.add(rearClip);

        addCollider({
            name: `col_leg_loop_${tag}`,
            type: 'box',
            parentNode: legPivot,
            center: [0, 0, 0],
            halfExtents: [L.rLegX + 0.016 * S, L.legOuterH * 0.55, L.rLegZ + 0.016 * S],
            layer: 'equipment'
        });
        void idx;
    }

    // --- 4. Secondary: 4 Molded Gear Loops (Front L/R + Rear L/R) ---
    const gearLoopConfigs = [
        { id: 'fl', sgn: 1, a0: 0.55, a1: 1.32, outOffset: 0.044 * S },
        { id: 'fr', sgn: -1, a0: -0.55, a1: -1.32, outOffset: 0.044 * S },
        { id: 'rl', sgn: 1, a0: 1.72, a1: 2.48, outOffset: 0.042 * S },
        { id: 'rr', sgn: -1, a0: -1.72, a1: -2.48, outOffset: 0.042 * S }
    ];

    for (const cfg of gearLoopConfigs) {
        const pts = [];
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const a = cfg.a0 + (cfg.a1 - cfg.a0) * u;
            const bulge = Math.sin(u * Math.PI);
            const rx = L.rWaistX + 0.006 * S + cfg.outOffset * bulge;
            const rz = L.rWaistZ + 0.006 * S + cfg.outOffset * bulge;
            const yDrop = -0.006 * S - 0.022 * S * bulge;
            pts.push(evalEllipse(rx, rz, a, yDrop));
        }
        waistGroup.add(markNamedPart(makeMesh(`gear_loop_${cfg.id}`, makeTaperedTube(pts, 0.0062 * S, 16, 6), matAccent)));

        for (const [endIdx, ang] of [cfg.a0, cfg.a1].entries()) {
            const tab = makeMesh(`gear_tab_${cfg.id}_${endIdx}`, makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.003 * S, 2, 2.2), matWebbing);
            const tp = evalEllipse(L.rWaistX + 0.009 * S, L.rWaistZ + 0.009 * S, ang, -0.006 * S);
            tab.position.set(tp[0], tp[1], tp[2]);
            tab.rotation.y = ang;
            waistGroup.add(tab);
        }
    }

    // --- 5. Optional Structure Knob 1: Asymmetric Climbing Gear Rack (Quickdraws + Belay Device) ---
    if (hasGearRack) {
        const rackGroup = markNamedPart(makeGroup('climbing_gear_rack'));
        waistGroup.add(rackGroup);

        // Two staggered quickdraws clipped onto Front-Left gear loop (+X)
        for (const [qIdx, qAng] of [0.82, 1.08].entries()) {
            const qBase = evalEllipse(L.rWaistX + 0.044 * S, L.rWaistZ + 0.044 * S, qAng, -0.026 * S);
            const qGroup = makeGroup(`quickdraw_${qIdx + 1}`);
            qGroup.position.set(qBase[0], qBase[1], qBase[2]);
            qGroup.rotation.set(0.08 * (qIdx === 0 ? 1 : -1), qAng + 0.25, 0.14);
            rackGroup.add(qGroup);

            const topBinerPts = [
                [0, 0.004 * S, 0], [0.014 * S, -0.008 * S, 0], [0.012 * S, -0.036 * S, 0],
                [-0.012 * S, -0.036 * S, 0], [-0.014 * S, -0.008 * S, 0]
            ];
            qGroup.add(makeMesh(`qd_top_biner_${qIdx + 1}`, makeTaperedTube(topBinerPts, 0.0042 * S, 14, 6, { closed: true }), matMetal));

            const dogbone = makeMesh(`qd_dogbone_${qIdx + 1}`, makeRoundedBox(0.016 * S, 0.068 * S, 0.007 * S, 0.003 * S, 2, 2.2), qIdx === 0 ? matAccent : matShell);
            dogbone.position.set(0, -0.066 * S, 0);
            qGroup.add(dogbone);

            const botBinerPts = [
                [0, -0.094 * S, 0], [0.014 * S, -0.106 * S, 0], [0.012 * S, -0.136 * S, 0],
                [-0.012 * S, -0.136 * S, 0], [-0.014 * S, -0.106 * S, 0]
            ];
            qGroup.add(makeMesh(`qd_bot_biner_${qIdx + 1}`, makeTaperedTube(botBinerPts, 0.0042 * S, 14, 6, { closed: true }), matGate));
        }

        // Tubular ATC Belay Device + HMS Carabiner on Front-Right gear loop (-X)
        const atcAng = -0.92;
        const atcBase = evalEllipse(L.rWaistX + 0.044 * S, L.rWaistZ + 0.044 * S, atcAng, -0.026 * S);
        const atcGroup = markNamedPart(makeGroup('atc_belay_device'));
        atcGroup.position.set(atcBase[0], atcBase[1], atcBase[2]);
        atcGroup.rotation.set(0.06, atcAng - 0.2, -0.12);
        rackGroup.add(atcGroup);

        const hmsPts = [
            [0, 0.004 * S, 0], [0.018 * S, -0.012 * S, 0], [0.014 * S, -0.048 * S, 0],
            [-0.014 * S, -0.048 * S, 0], [-0.018 * S, -0.012 * S, 0]
        ];
        atcGroup.add(makeMesh('atc_hms_biner', makeTaperedTube(hmsPts, 0.0048 * S, 14, 6, { closed: true }), matMetal));

        const atcBody = makeMesh('atc_body', makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.006 * S, 2, 2.4), matGate);
        atcBody.position.set(0, -0.064 * S, 0);
        atcGroup.add(atcBody);

        const atcCablePts = [
            [-0.014 * S, -0.056 * S, 0], [-0.020 * S, -0.092 * S, 0.006 * S],
            [0, -0.102 * S, 0.008 * S], [0.020 * S, -0.092 * S, 0.006 * S], [0.014 * S, -0.056 * S, 0]
        ];
        atcGroup.add(makeMesh('atc_keeper_cable', makeTaperedTube(atcCablePts, 0.0026 * S, 12, 6), matWebbing));
    }

    // --- 6. Optional Structure Knob 2: Asymmetric Articulated Rear Chalk Bag & Brush ---
    if (hasChalkBag) {
        const chalkPivot = markNamedPart(mountPivotAtLocal('chalk_bag_pivot', waistGroup, [0.026 * S, -0.032 * S, L.chalkAttachZ - 0.010 * S], {
            role: 'chalk_bag_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 26], z: [-20, 20] }
        }));
        const chalkOffset = makeOffsetGroup(chalkPivot, 'chalk_bag_offset', { rot: [0.14, 0.18, -0.08] });

        // Mini clip connecting chalk bag to rear haul loop
        const clipPts = [
            [0, 0.012 * S, 0.006 * S], [0.010 * S, 0, -0.004 * S],
            [0, -0.018 * S, -0.006 * S], [-0.010 * S, 0, -0.004 * S]
        ];
        chalkOffset.add(makeMesh('chalk_bag_clip', makeTaperedTube(clipPts, 0.0036 * S, 12, 6, { closed: true }), matMetal));

        const bagBodyGeo = makeLatheProfile([
            [0, -L.chalkH - 0.016 * S],
            [L.rChalkBot * 0.86, -L.chalkH - 0.016 * S],
            [L.rChalkBot, -L.chalkH],
            [L.rChalkTop * 0.96, -0.048 * S],
            [L.rChalkTop, -0.018 * S],
            [L.rChalkTop * 0.78, -0.014 * S],
            [L.rChalkTop * 0.74, -0.042 * S],
            [0, -0.042 * S]
        ], 18);
        const bagBody = markNamedPart(makeMesh('chalk_bag_body', bagBodyGeo, matChalk));
        bagBody.position.set(0, -0.006 * S, -0.042 * S);
        chalkOffset.add(bagBody);

        const fleeceRimPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            fleeceRimPts.push([Math.sin(a) * L.rChalkTop * 0.98, -0.022 * S, -0.042 * S + Math.cos(a) * L.rChalkTop * 0.98]);
        }
        chalkOffset.add(makeMesh('chalk_bag_fleece_rim', makeTaperedTube(fleeceRimPts, 0.010 * S, 18, 8, { closed: true }), matFleece));

        const stripeGeo = makeLatheProfile([
            [L.rChalkBot * 0.99, -L.chalkH * 0.68],
            [L.rChalkTop * 0.99, -L.chalkH * 0.68],
            [L.rChalkTop * 1.02, -L.chalkH * 0.50],
            [L.rChalkBot * 0.99, -L.chalkH * 0.50]
        ], 18);
        const bagStripe = makeMesh('chalk_bag_accent_band', stripeGeo, matAccent);
        bagStripe.position.set(0, -0.006 * S, -0.042 * S);
        chalkOffset.add(bagStripe);

        // Wooden bouldering brush tucked in side elastic loop
        const brushLoop = makeMesh('chalk_brush_loop', makeRoundedBox(0.014 * S, 0.022 * S, 0.020 * S, 0.004 * S, 2, 2.2), matWebbing);
        brushLoop.position.set(L.rChalkTop + 0.005 * S, -0.072 * S, -0.042 * S);
        chalkOffset.add(brushLoop);

        const brushHandle = makeMesh('boulder_brush_handle', makeRoundedBox(0.011 * S, 0.118 * S, 0.014 * S, 0.004 * S, 2, 2.3), matWood);
        brushHandle.position.set(L.rChalkTop + 0.007 * S, -0.066 * S, -0.042 * S);
        brushHandle.rotation.z = -0.10;
        chalkOffset.add(brushHandle);

        const brushBristles = makeMesh('boulder_brush_bristles', makeRoundedBox(0.016 * S, 0.032 * S, 0.013 * S, 0.003 * S, 2, 2.2), matFleece);
        brushBristles.position.set(0.007 * S, 0.038 * S, 0);
        brushHandle.add(brushBristles);

        addCollider({
            name: 'col_chalk_bag',
            type: 'capsule',
            parentNode: chalkPivot,
            center: [0, -0.088 * S, -0.042 * S],
            radius: L.rChalkTop * 1.05,
            height: L.chalkH * 1.1,
            axis: 'y',
            layer: 'equipment'
        });
    }

    // --- 7. Sockets & Primary Waist Collider ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', waistGroup, [L.rWaistX + 0.048 * S, -0.026 * S, 0.022 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addSocket('custom_belay_anchor', waistGroup, [0, belayMidY, L.belayZ + 0.030 * S], [0, 0, 0], {
        accepts: ['tool', 'prop_small']
    });

    addCollider({
        name: 'col_harness_waist',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [L.rWaistX + 0.048 * S, L.waistBackH * 0.55, L.rWaistZ + 0.048 * S],
        layer: 'equipment'
    });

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