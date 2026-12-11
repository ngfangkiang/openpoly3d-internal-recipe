// Asset: altimeter_wrist_gauge | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted wrist-mounted expedition altimeter with hinged protective cage, rotating bezel, 3D dual needles, and luminous dial.

export const meta = {
    id: 'altimeter_wrist_gauge',
    name: 'Altimeter Wrist Gauge',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_wrist', 'hinged_guard', 'rotating_bezel', 'readable_gauge'],
    sceneTags: ['altimeter', 'wrist_gauge', 'wearable', 'aviation', 'expedition', 'instrument'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_brass', options: ['alpine_brass', 'tactical_stealth', 'rescue_orange'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.65, min: 0.0, max: 1.0, step: 0.05 },
        hasGuardLid: { type: 'boolean', group: 'structure', default: true },
        hasSideSensor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Brass Expedition',
            values: { colorway: 'alpine_brass', fitClearance: 1.0, openAmount: 0.65, hasGuardLid: true, hasSideSensor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Bare Instrument',
            values: { colorway: 'tactical_stealth', fitClearance: 0.85, openAmount: 0.0, hasGuardLid: false, hasSideSensor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Rescue Oversized Cuff',
            values: { colorway: 'rescue_orange', fitClearance: 1.2, openAmount: 0.85, hasGuardLid: true, hasSideSensor: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Jump Tritium',
            values: { colorway: 'tactical_stealth', fitClearance: 1.05, openAmount: 0.75, hasGuardLid: true, hasSideSensor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Streamlined Guarded',
            values: { colorway: 'rescue_orange', fitClearance: 1.0, openAmount: 0.4, hasGuardLid: true, hasSideSensor: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['aviator_goggles', 'expedition_compass_pouch', 'skydiver_backpack', 'tactical_wrist_comm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_brass', 'tactical_stealth', 'rescue_orange'], 'alpine_brass');
    const fitClearance = clamp(options.fitClearance, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
    const hasGuardLid = options.hasGuardLid !== undefined ? Boolean(options.hasGuardLid) : true;
    const hasSideSensor = options.hasSideSensor !== undefined ? Boolean(options.hasSideSensor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasGuardLid, hasSideSensor, nightMode, scale: S });

    const PALETTES = {
        alpine_brass: { case: '#D4A24C', bezel: '#3A414A', strap: '#5A3A22', accent: '#C93B4B', lume: '#00E5FF', dialBg: '#1A2128', trim: '#B8C4D0' },
        tactical_stealth: { case: '#525964', bezel: '#2E333B', strap: '#3B4A3E', accent: '#FF9E2C', lume: '#39FF14', dialBg: '#14181E', trim: '#7A828E' },
        rescue_orange: { case: '#B8C4D0', bezel: '#E66A2C', strap: '#2E333B', accent: '#FF9E2C', lume: '#FF9E2C', dialBg: '#1B2430', trim: '#3A414A' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const wristFitMul = clamp((clr.templeHalfW || 0.14) / 0.14, 0.85, 1.28, fitClearance);

    const rWristX = 0.064 * S * wristFitMul;
    const rWristY = 0.052 * S * wristFitMul;
    const strapThick = 0.013 * S;
    const strapW = 0.068 * S;
    const cuffPadY = rWristY + strapThick * 0.55;
    const rCase = 0.068 * S;
    const caseH = 0.036 * S;
    const caseBaseY = cuffPadY + 0.002 * S;
    const caseTopY = caseBaseY + caseH;
    const rDial = rCase * 0.78;
    const dialY = caseTopY - 0.005 * S;
    const bezelH = 0.011 * S;
    const bezelTopY = caseTopY + bezelH;
    const rCrown = 0.014 * S;

    const L = strictLayout({
        S, fitClearance, openAmount, hasGuardLid, hasSideSensor,
        rWristX, rWristY, strapThick, strapW, cuffPadY,
        rCase, caseH, caseBaseY, caseTopY, rDial, dialY, bezelH, bezelTopY, rCrown
    });

    const matStrap = makeMat('mat_wrist_strap', 'primary_surface', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matCase = makeMat('mat_gauge_case', 'metal_hardware', {
        color: pal.case, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matBezel = makeMat('mat_gauge_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_gauge_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_gauge_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.08
    });
    const matDialPlate = makeMat('mat_dial_plate', 'secondary_trim', {
        color: pal.dialBg, roughness: 0.62, metalness: 0.06
    });
    const matLume = makeMat('mat_gauge_lume', 'emissive_core', {
        color: pal.lume, roughness: 0.14, metalness: 0.10,
        emissive: pal.lume, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.lume, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.lume, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });

    const matDialDecal = makeCanvasDecal('mat_altimeter_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;

        ctx.fillStyle = pal.dialBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#3B4450';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.80, -Math.PI * 0.5, -Math.PI * 0.1);
        ctx.stroke();

        for (let i = 0; i < 50; i++) {
            const ang = -Math.PI * 0.5 + (i / 50) * Math.PI * 2;
            const isMajor = i % 5 === 0;
            const r0 = rMax * (isMajor ? 0.72 : 0.80);
            const r1 = rMax * 0.88;
            ctx.strokeStyle = isMajor ? '#FFF6E5' : '#9AA6B4';
            ctx.lineWidth = isMajor ? w * 0.014 : w * 0.006;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.095)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let n = 0; n < 10; n++) {
            const ang = -Math.PI * 0.5 + (n / 10) * Math.PI * 2;
            const rn = rMax * 0.58;
            ctx.fillText(String(n), cx + Math.cos(ang) * rn, cy + Math.sin(ang) * rn, w * 0.12);
        }

        ctx.fillStyle = '#0D1217';
        ctx.fillRect(cx + rMax * 0.14, cy - rMax * 0.10, rMax * 0.34, rMax * 0.20);
        ctx.strokeStyle = '#7A828E';
        ctx.lineWidth = w * 0.006;
        ctx.strokeRect(cx + rMax * 0.14, cy - rMax * 0.10, rMax * 0.34, rMax * 0.20);
        ctx.fillStyle = pal.lume;
        ctx.font = `bold ${Math.round(w * 0.045)}px monospace`;
        ctx.fillText('1013', cx + rMax * 0.31, cy + rMax * 0.005, rMax * 0.30);

        ctx.fillStyle = '#B8C4D0';
        ctx.font = `bold ${Math.round(w * 0.044)}px sans-serif`;
        ctx.fillText('ALT x1000 FT', cx, cy + rMax * 0.28, rMax * 0.72);
        ctx.fillStyle = pal.accent;
        ctx.font = `bold ${Math.round(w * 0.036)}px sans-serif`;
        ctx.fillText('BARO', cx, cy - rMax * 0.26, rMax * 0.45);
    }, {
        size: 512, clipCircle: true, roughness: 0.44, metalness: 0.05,
        dayEmissive: pal.lume, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.lume, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_brass;
        if (matByName.mat_wrist_strap) matByName.mat_wrist_strap.color.set(p.strap);
        if (matByName.mat_gauge_case) matByName.mat_gauge_case.color.set(p.case);
        if (matByName.mat_gauge_bezel) matByName.mat_gauge_bezel.color.set(p.bezel);
        if (matByName.mat_gauge_trim) matByName.mat_gauge_trim.color.set(p.trim);
        if (matByName.mat_gauge_accent) matByName.mat_gauge_accent.color.set(p.accent);
        if (matByName.mat_dial_plate) matByName.mat_dial_plate.color.set(p.dialBg);
        if (matByName.mat_gauge_lume) {
            matByName.mat_gauge_lume.color.set(p.lume);
            setDayEmissive(matByName.mat_gauge_lume, p.lume, 0.22);
            setNightEmissive(matByName.mat_gauge_lume, p.lume, 1.55);
        }
        if (matByName.mat_altimeter_dial_decal) {
            setDayEmissive(matByName.mat_altimeter_dial_decal, p.lume, 0.14);
            setNightEmissive(matByName.mat_altimeter_dial_decal, p.lume, 1.15);
        }
    });

    // ---- 1. Wrist Strap Loop, Leather Backing Cuff & Bottom Buckle ----
    const strapGroup = makeGroup('wrist_strap_assembly');
    animGroup.add(strapGroup);

    const loopPts = [];
    const loopSteps = 28;
    for (let i = 0; i < loopSteps; i++) {
        const a = (i / loopSteps) * Math.PI * 2;
        loopPts.push([
            Math.cos(a) * (L.rWristX + L.strapThick * 0.45),
            Math.sin(a) * (L.rWristY + L.strapThick * 0.45),
            0
        ]);
    }
    const strapLoopMesh = markNamedPart(makeMesh(
        'wrist_strap_loop',
        makeTaperedTube(loopPts, L.strapW * 0.34, 32, 10, { profile: 'strap', aspect: 0.26, closed: true, normalHint: [0, 0, 1] }),
        matStrap
    ));
    strapGroup.add(strapLoopMesh);

    const padPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = Math.PI * 0.18 + (i / 14) * Math.PI * 0.64;
        padPts.push([
            Math.cos(a) * (L.rWristX + L.strapThick * 0.72),
            Math.sin(a) * (L.rWristY + L.strapThick * 0.72),
            0
        ]);
    }
    const cuffPadMesh = markNamedPart(makeMesh(
        'wrist_cuff_pad',
        makeTaperedTube(padPts, L.strapW * 0.56, 20, 10, { profile: 'strap', aspect: 0.22, normalHint: [0, 0, 1] }),
        matStrap
    ));
    strapGroup.add(cuffPadMesh);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const keeper = makeMesh(
            `strap_keeper_${idx === 0 ? 'r' : 'l'}`,
            makeRoundedBox(0.018 * S, 0.022 * S, L.strapW * 0.78, 0.004 * S, 2, 2.3),
            matStrap
        );
        keeper.position.set(sgn * (L.rWristX + L.strapThick * 0.42), -L.rWristY * 0.42, 0);
        keeper.rotation.z = sgn * 0.36;
        strapGroup.add(keeper);
    }

    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const rAng = Math.PI * 0.5 + sx * 0.68;
            const rivet = makeMesh(
                `cuff_rivet_${ix * 2 + iz + 1}`,
                makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.004 * S], [0.003 * S, 0.007 * S], [0, 0.007 * S]], 10),
                matTrim
            );
            rivet.position.set(
                Math.cos(rAng) * (L.rWristX + L.strapThick * 0.78),
                Math.sin(rAng) * (L.rWristY + L.strapThick * 0.78),
                sz * L.strapW * 0.38
            );
            rivet.rotation.z = rAng - Math.PI * 0.5;
            strapGroup.add(rivet);
        }
    }

    const claspPivot = markNamedPart(mountPivotAtLocal('clasp_pivot', animGroup, [0, -(L.rWristY + L.strapThick * 0.52), 0], {
        role: 'strap_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));
    const buckleFrame = makeMesh('buckle_frame', makeRoundedBox(0.036 * S, 0.014 * S, L.strapW * 0.84, 0.004 * S, 2, 2.4), matTrim);
    buckleFrame.position.set(0, -0.003 * S, 0);
    const buckleBar = makeMesh('buckle_tongue', makeRoundedBox(0.026 * S, 0.008 * S, 0.009 * S, 0.002 * S, 2, 2.2), matCase);
    buckleBar.position.set(0.002 * S, -0.007 * S, 0);
    claspPivot.add(buckleFrame, buckleBar);

    // ---- 2. Main Altimeter Case Housing & Lugs ----
    const caseBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rCase * 0.84, 0],
        [L.rCase * 0.94, L.caseH * 0.14],
        [L.rCase * 0.98, L.caseH * 0.32],
        [L.rCase * 0.92, L.caseH * 0.52],
        [L.rCase * 1.00, L.caseH * 0.76],
        [L.rCase * 0.96, L.caseH],
        [L.rDial * 1.03, L.caseH],
        [L.rDial * 1.02, L.caseH - 0.008 * S],
        [0, L.caseH - 0.008 * S]
    ], 32);
    const caseBodyMesh = markNamedPart(makeMesh('altimeter_case_body', caseBodyGeo, matCase));
    caseBodyMesh.position.set(0, L.caseBaseY, 0);
    animGroup.add(caseBodyMesh);

    const caseBackMesh = makeMesh(
        'case_back_plate',
        makeLatheProfile([[0, 0], [L.rCase * 0.76, 0], [L.rCase * 0.80, 0.006 * S], [0, 0.006 * S]], 24),
        matTrim
    );
    caseBackMesh.position.set(0, L.caseBaseY - 0.005 * S, 0);
    animGroup.add(caseBackMesh);

    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const lug = makeMesh(
                `case_lug_${iz === 0 ? 'b' : 'f'}${ix === 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.020 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.3, 0.88),
                matCase
            );
            lug.position.set(sx * L.rCase * 0.54, L.caseBaseY + 0.008 * S, sz * L.rCase * 0.88);
            lug.rotation.x = sz * 0.24;
            animGroup.add(lug);
        }
    }
    for (const [iz, sz] of [-1, 1].entries()) {
        const springBar = makeMesh(
            `lug_spring_bar_${iz === 0 ? 'b' : 'f'}`,
            makeTaperedTube([[-L.rCase * 0.56, 0, 0], [L.rCase * 0.56, 0, 0]], 0.0045 * S, 8, 8),
            matTrim
        );
        springBar.position.set(0, L.caseBaseY + 0.004 * S, sz * L.rCase * 0.98);
        animGroup.add(springBar);
    }

    // ---- 3. Rotating Knurled Calibration Bezel ----
    const bezelPivot = markNamedPart(mountPivotAtLocal('bezel_pivot', animGroup, [0, L.caseTopY, 0], {
        role: 'calibration_bezel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const bezelRingGeo = makeLatheProfile([
        [L.rDial * 0.99, 0],
        [L.rCase * 1.02, 0],
        [L.rCase * 1.04, L.bezelH * 0.45],
        [L.rCase * 0.98, L.bezelH],
        [L.rDial * 0.99, L.bezelH],
        [L.rDial * 0.99, 0]
    ], 32);
    bezelPivot.add(markNamedPart(makeMesh('bezel_ring', bezelRingGeo, matBezel)));

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const tab = makeMesh(`bezel_grip_tab_${i + 1}`, makeRoundedBox(0.016 * S, L.bezelH * 0.92, 0.010 * S, 0.003 * S, 2, 2.3), matTrim);
        tab.position.set(Math.cos(ang) * (L.rCase * 0.99), L.bezelH * 0.52, Math.sin(ang) * (L.rCase * 0.99));
        tab.rotation.y = -ang + Math.PI * 0.5;
        bezelPivot.add(tab);
    }
    const zeroPip = makeMesh('bezel_zero_pip', makeRoundedBox(0.011 * S, 0.006 * S, 0.012 * S, 0.002 * S, 2, 2.2), matLume);
    zeroPip.position.set(0, L.bezelH + 0.001 * S, -(L.rDial + L.rCase) * 0.5);
    bezelPivot.add(zeroPip);

    // ---- 4. Recessed Dial, Decal, 3D Needles & Glass Dome ----
    const dialPlateMesh = markNamedPart(makeMesh(
        'altimeter_dial_plate',
        makeLatheProfile([[0, 0], [L.rDial * 1.01, 0], [L.rDial * 1.01, 0.004 * S], [0, 0.004 * S]], 28),
        matDialPlate
    ));
    dialPlateMesh.position.set(0, L.dialY, 0);
    animGroup.add(dialPlateMesh);

    mountSurfaceDecal('altimeter_dial_decal', dialPlateMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0022 * S
    });

    const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialY + 0.0078 * S, 0], {
        role: 'altitude_needle', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const needleOffset = makeOffsetGroup(needlePivot, 'needle_reading_offset', { rot: [0, -0.92, 0] });

    const needleHub = makeMesh(
        'needle_center_hub',
        makeLatheProfile([[0, -0.002 * S], [0.008 * S, -0.002 * S], [0.008 * S, 0.0035 * S], [0.004 * S, 0.0055 * S], [0, 0.0055 * S]], 14),
        matTrim
    );
    const mainBladePts = [
        [-0.0045 * S, 0.014 * S],
        [0.0045 * S, 0.014 * S],
        [0.0026 * S, -L.rDial * 0.78],
        [0, -L.rDial * 0.88],
        [-0.0026 * S, -L.rDial * 0.78]
    ];
    const mainBlade = makeMesh('needle_main_blade', makeBeveledExtrude(mainBladePts, 0.0022 * S, 0.0006 * S, { axis: 'y' }), matAccent);
    mainBlade.position.set(0, 0.0012 * S, 0);

    const lumeTip = makeMesh('needle_lume_tip', makeRoundedBox(0.0045 * S, 0.0028 * S, 0.012 * S, 0.001 * S, 2, 2.2), matLume);
    lumeTip.position.set(0, 0.0018 * S, -L.rDial * 0.72);

    const subHand = makeMesh('needle_sub_hand', makeRoundedBox(0.004 * S, 0.0018 * S, L.rDial * 0.56, 0.0008 * S, 2, 2.2), matTrim);
    subHand.position.set(L.rDial * 0.14, -0.0012 * S, L.rDial * 0.14);
    subHand.rotation.y = 2.35;

    needleOffset.add(needleHub, mainBlade, lumeTip, subHand);

    const glassDomeGeo = makeLatheProfile([
        [L.rDial * 0.99, 0],
        [L.rDial * 0.99, 0.003 * S],
        [L.rDial * 0.76, 0.0075 * S],
        [L.rDial * 0.42, 0.0102 * S],
        [0, 0.0112 * S]
    ], 28);
    const glassDome = markNamedPart(makeMesh('altimeter_glass_dome', glassDomeGeo, matGlass, false));
    glassDome.position.set(0, L.caseTopY + 0.0025 * S, 0);
    animGroup.add(glassDome);

    // ---- 5. Side Calibration Crown (+X) ----
    const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.rCase + 0.008 * S, L.caseBaseY + L.caseH * 0.54, 0], {
        role: 'calibration_crown', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crownStem = makeMesh('crown_stem', makeTaperedTube([[-0.018 * S, 0, 0], [0.004 * S, 0, 0]], 0.006 * S, 8, 10), matTrim);
    const crownWheel = makeMesh('crown_wheel', makeBeveledExtrude(makeCogPoints(12, L.rCrown, L.rCrown * 0.84, 0.5), 0.012 * S, 0.002 * S, { axis: 'x' }), matCase);
    crownWheel.position.set(0.006 * S, 0, 0);
    crownPivot.add(crownStem, crownWheel);

    for (const [iz, sz] of [-1, 1].entries()) {
        const cGuard = makeMesh(`crown_guard_${iz === 0 ? 'b' : 'f'}`, makeRoundedBox(0.018 * S, 0.016 * S, 0.011 * S, 0.003 * S, 2, 2.3), matCase);
        cGuard.position.set(L.rCase * 0.96, L.caseBaseY + L.caseH * 0.54, sz * 0.019 * S);
        animGroup.add(cGuard);
    }

    // ---- 6. Asymmetric Barometric Pressure Sensor Pod (-X) ----
    if (L.hasSideSensor) {
        const sensorHost = makeMesh('baro_sensor_housing', makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4), matBezel);
        sensorHost.position.set(-(L.rCase + 0.005 * S), L.caseBaseY + L.caseH * 0.50, -0.004 * S);
        animGroup.add(sensorHost);

        const ventCap = makeMesh(
            'baro_vent_cap',
            makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0.006 * S, 0.008 * S], [0, 0.008 * S]], 14),
            matTrim
        );
        ventCap.position.set(-(L.rCase + 0.014 * S), L.caseBaseY + L.caseH * 0.52, -0.008 * S);
        ventCap.rotation.z = Math.PI * 0.5;
        animGroup.add(ventCap);

        const statusLed = makeMesh('baro_status_led', makeRoundedBox(0.008 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.2), matLume);
        statusLed.position.set(-(L.rCase + 0.010 * S), L.caseBaseY + L.caseH * 0.72, 0.008 * S);
        animGroup.add(statusLed);

        const conduit = makeMesh(
            'baro_conduit_tube',
            makeTaperedTube([
                [-(L.rCase + 0.006 * S), L.caseBaseY + L.caseH * 0.42, 0.010 * S],
                [-(L.rCase + 0.008 * S), L.caseBaseY + L.caseH * 0.32, 0.032 * S],
                [-L.rCase * 0.58, L.caseBaseY + 0.010 * S, L.rCase * 0.80]
            ], 0.0038 * S, 12, 8),
            matTrim
        );
        animGroup.add(conduit);
    }

    // ---- 7. Hinged Protective Bezel Guard Cage (-Z Hinge, Opens -X) ----
    if (L.hasGuardLid) {
        const hingeZ = -(L.rCase * 0.98);
        const hingeY = L.bezelTopY + 0.002 * S;

        const hingeBase = makeMesh('lid_hinge_base', makeRoundedBox(0.028 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.3), matCase);
        hingeBase.position.set(0, L.caseTopY + 0.003 * S, hingeZ + 0.002 * S);
        const hingePin = makeMesh('lid_hinge_pin', makeTaperedTube([[-0.018 * S, 0, 0], [0.018 * S, 0, 0]], 0.0035 * S, 8, 8), matTrim);
        hingePin.position.set(0, hingeY, hingeZ);
        const frontCatch = makeMesh('case_front_catch', makeRoundedBox(0.020 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.3), matTrim);
        frontCatch.position.set(0, L.caseTopY + 0.004 * S, L.rCase * 0.99);
        animGroup.add(hingeBase, hingePin, frontCatch);

        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
            role: 'protective_guard_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }, defaultOpenRatio: L.openAmount
        }));
        const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * (105 * Math.PI / 180), 0, 0] });

        const hingeEar = makeMesh('lid_hinge_ear', makeRoundedBox(0.016 * S, 0.012 * S, 0.016 * S, 0.003 * S, 2, 2.3), matCase);
        hingeEar.position.set(0, 0.002 * S, 0.004 * S);

        const guardCenterZ = -hingeZ;
        const guardRingGeo = makeLatheProfile([
            [L.rDial * 0.96, 0],
            [L.rCase * 1.00, 0],
            [L.rCase * 0.98, 0.009 * S],
            [L.rDial * 0.96, 0.009 * S],
            [L.rDial * 0.96, 0]
        ], 28);
        const guardRing = markNamedPart(makeMesh('lid_guard_ring', guardRingGeo, matCase));
        guardRing.position.set(0, 0.002 * S, guardCenterZ);

        const guardBarX = makeMesh('lid_guard_bar_x', makeRoundedBox(L.rCase * 1.92, 0.005 * S, 0.008 * S, 0.002 * S, 2, 2.2), matCase);
        guardBarX.position.set(0, 0.010 * S, guardCenterZ);

        const guardBarZ = makeMesh('lid_guard_bar_z', makeRoundedBox(0.008 * S, 0.005 * S, L.rCase * 1.92, 0.002 * S, 2, 2.2), matCase);
        guardBarZ.position.set(0, 0.016 * S, guardCenterZ);

        const guardCenterBoss = makeMesh(
            'lid_guard_boss',
            makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.007 * S], [0.009 * S, 0.009 * S], [0, 0.009 * S]], 16),
            matTrim
        );
        guardCenterBoss.position.set(0, 0.012 * S, guardCenterZ);

        const frontLatch = makeMesh('lid_front_latch', makeRoundedBox(0.022 * S, 0.009 * S, 0.014 * S, 0.003 * S, 2, 2.2), matAccent);
        frontLatch.position.set(0, 0.004 * S, guardCenterZ + L.rCase * 0.99);

        lidOffset.add(hingeEar, guardRing, guardBarX, guardBarZ, guardCenterBoss, frontLatch);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(caseBodyMesh, { name: 'col_altimeter_pod', type: 'box', pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider(strapGroup, { name: 'col_wrist_strap', type: 'box', pad: 0.005 * S, layer: 'equipment' });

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