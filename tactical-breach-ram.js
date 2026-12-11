// Asset: tactical_breach_ram | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_breach_ram',
    name: 'Tactical Breach Ram',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_required', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'tactical', 'breach', 'ram', 'scifi_trooper', 'swat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'swat_black', options: ['swat_black', 'hazard_amber', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ramLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.78, max: 1.06, step: 0.07 },
        headWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.28, step: 0.02 },
        hasBreachCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SWAT Tactical Ram', values: { finish: 'swat_black', accentColor: '', ramLength: 0.90, headWidth: 0.22, hasBreachCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact CQB Ram', values: { finish: 'arctic_ops', accentColor: '', ramLength: 0.78, headWidth: 0.18, hasBreachCrown: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Ram', values: { finish: 'hazard_amber', accentColor: '', ramLength: 1.06, headWidth: 0.28, hasBreachCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Kinetic', values: { finish: 'swat_black', accentColor: '#00E5FF', ramLength: 0.92, headWidth: 0.22, hasBreachCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Flat-Face', values: { finish: 'hazard_amber', accentColor: '#FF9E2C', ramLength: 0.85, headWidth: 0.26, hasBreachCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_riot_shield', 'breacher_operator_chibi', 'tactical_door_charge', 'armored_gear_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeStrutBetween, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['swat_black', 'hazard_amber', 'arctic_ops'], 'swat_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ramLength = clamp(options.ramLength, 0.78, 1.06, 0.90);
    const headWidth = clamp(options.headWidth, 0.18, 0.28, 0.22);
    const hasBreachCrown = options.hasBreachCrown !== undefined ? Boolean(options.hasBreachCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, ramLength, headWidth, hasBreachCrown, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        swat_black: { body: '#3A414A', head: '#B8C4D0', core: '#262B33', trim: '#D4A24C', rubber: '#22262C', strap: '#47505C', glow: '#00E5FF' },
        hazard_amber: { body: '#D98E2B', head: '#C0CAD4', core: '#2C313A', trim: '#2E333B', rubber: '#252930', strap: '#3E4652', glow: '#FF9E2C' },
        arctic_ops: { body: '#CBD4DE', head: '#A6B4C4', core: '#323A45', trim: '#2F6FD6', rubber: '#2A3038', strap: '#556170', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.swat_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = ramLength * S;
    const rearLen = totalLen * 0.24;
    const fwdLen = totalLen * 0.76;
    const bodyWVal = Math.max(0.118 * S, headWidth * 0.60 * S);
    const housingRearZVal = -rearLen * 0.56;
    const housingFrontZVal = fwdLen * 0.63;
    const headPivotZVal = housingFrontZVal + 0.088 * S;
    const headDepthZVal = 0.132 * S;
    const crownExtraZVal = hasBreachCrown ? 0.036 * S : 0.018 * S;

    const L = strictLayout({
        S,
        totalLen,
        rearLen,
        fwdLen,
        bodyY: 0.122 * S,
        bodyW: bodyWVal,
        bodyH: 0.126 * S,
        headW: headWidth * S,
        headH: headWidth * 0.94 * S,
        headDepthZ: headDepthZVal,
        housingRearZ: housingRearZVal,
        housingFrontZ: housingFrontZVal,
        housingLen: housingFrontZVal - housingRearZVal,
        housingCenterZ: (housingRearZVal + housingFrontZVal) * 0.5,
        rearCapEndZ: -rearLen,
        frontGripZ: fwdLen * 0.47,
        gripLen: 0.136 * S,
        rGrip: 0.022 * S,
        headPivotZ: headPivotZVal,
        recoilStroke: 0.054 * S,
        coreZ: housingRearZVal + (housingFrontZVal - housingRearZVal) * 0.74,
        decalZ: housingRearZVal + (housingFrontZVal - housingRearZVal) * 0.30,
        muzzleZ: headPivotZVal + headDepthZVal * 0.5 + crownExtraZVal + 0.008 * S,
        hasBreachCrown: hasBreachCrown ? 1 : 0
    });

    const matBody = makeMat('mat_ram_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matHead = makeMat('mat_ram_head', 'metal_hardware', {
        color: pal.head, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_ram_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_ram_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.36
    });
    const matRubber = makeMat('mat_ram_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_ram_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_ram_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.swat_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ram_body) matByName.mat_ram_body.color.set(p.body);
        if (matByName.mat_ram_head) matByName.mat_ram_head.color.set(p.head);
        if (matByName.mat_ram_trim) matByName.mat_ram_trim.color.set(p.trim);
        if (matByName.mat_ram_strap) matByName.mat_ram_strap.color.set(p.strap);
        if (matByName.mat_ram_glow) {
            matByName.mat_ram_glow.color.set(g);
            setDayEmissive(matByName.mat_ram_glow, g, 0.35);
            setNightEmissive(matByName.mat_ram_glow, g, 1.45);
        }
    });

    // Layer 1: Inner Structural Spine & Rear Counterweight
    const spineLen = (L.headPivotZ - L.housingRearZ) + 0.04 * S;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.72, spineLen, 0.016 * S, 2, 2.5));
    const spineMesh = markNamedPart(makeMesh('ram_inner_spine', spineGeo, matCore));
    spineMesh.position.set(0, L.bodyY, L.housingRearZ + spineLen * 0.5 - 0.02 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.housingLen, 0.022 * S, 2, 2.55));
    const housingMesh = markNamedPart(makeMesh('ram_main_housing', housingGeo, matBody));
    housingMesh.position.set(0, L.bodyY, L.housingCenterZ);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const rearSpan = Math.abs(L.housingRearZ - L.rearCapEndZ);
    const rRearBase = L.bodyH * 0.44;
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rRearBase * 0.56, 0],
        [rRearBase * 0.76, rearSpan * 0.20],
        [rRearBase * 0.86, rearSpan * 0.52],
        [rRearBase, rearSpan * 0.82],
        [rRearBase * 0.96, rearSpan + 0.015 * S],
        [0, rearSpan + 0.015 * S]
    ], 16));
    const rearCap = markNamedPart(makeMesh('ram_rear_counterweight', rearCapGeo, matCore));
    rearCap.rotation.x = Math.PI * 0.5;
    rearCap.position.set(0, L.bodyY, L.rearCapEndZ);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const bumperGeo = makeLatheProfile([
        [0, 0],
        [rRearBase * 0.64, 0],
        [rRearBase * 0.92, 0.018 * S],
        [rRearBase * 0.92, 0.036 * S],
        [rRearBase * 0.68, 0.044 * S],
        [0, 0.044 * S]
    ], 16);
    const rearBumper = makeMesh('ram_rear_bumper', bumperGeo, matRubber);
    rearBumper.rotation.x = Math.PI * 0.5;
    rearBumper.position.set(0, L.bodyY, L.rearCapEndZ - 0.012 * S);
    animGroup.add(rearBumper);
    bumperGeo.dispose();

    // Layer 2: Recessed Side Bays, Top Picatinny Rail & Asymmetric Tactical Modules
    const bayLen = L.housingLen * 0.36;
    const bayH = L.bodyH * 0.62;
    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.020 * S, bayH, bayLen, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = makeMesh(`ram_side_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matCore);
        bay.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyY, L.coreZ);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    const railLen = L.housingLen * 0.72;
    const railBaseY = L.bodyY + L.bodyH * 0.5 + 0.006 * S;
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.020 * S, railLen, 0.005 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('ram_top_rail_base', railBaseGeo, matCore));
    railBase.position.set(0, railBaseY, L.housingCenterZ + 0.02 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugCount = 5;
    const lugGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.026 * S, 0.003 * S, 2, 2.4);
    for (let i = 0; i < lugCount; i++) {
        const t = lugCount > 1 ? i / (lugCount - 1) - 0.5 : 0;
        const lug = makeMesh(`ram_rail_lug_${i + 1}`, lugGeo, matHead);
        lug.position.set(0, railBaseY + 0.012 * S, L.housingCenterZ + 0.02 * S + t * (railLen * 0.78));
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Left-flank Kinetic Capacitor Core (core_pivot)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.066 * S, 0.088 * S, 0.008 * S, 2, 2.5));
    const coreBezel = makeMesh('ram_core_bezel', bezelGeo, matTrim);
    coreBezel.position.set(L.bodyW * 0.5 + 0.014 * S, L.bodyY, L.coreZ);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bodyW * 0.5 + 0.026 * S, L.bodyY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('ram_kinetic_core', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    // Asymmetric Right-flank Tactical Strobe / Breach Sensor Pod
    const strobeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.024 * S, 0.016 * S],
        [0.024 * S, 0.086 * S],
        [0.028 * S, 0.104 * S],
        [0.022 * S, 0.112 * S],
        [0, 0.112 * S]
    ], 14));
    const strobePod = markNamedPart(makeMesh('ram_tactical_strobe', strobeGeo, matCore));
    strobePod.rotation.x = Math.PI * 0.5;
    strobePod.position.set(-(L.bodyW * 0.5 + 0.024 * S), L.bodyY + 0.008 * S, L.coreZ - 0.045 * S);
    animGroup.add(strobePod);
    strobeGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.019 * S, 0.008 * S], [0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const strobeLens = makeMesh('ram_strobe_lens', lensGeo, matGlow, false);
    strobeLens.rotation.x = Math.PI * 0.5;
    strobeLens.position.set(-(L.bodyW * 0.5 + 0.024 * S), L.bodyY + 0.008 * S, L.coreZ + 0.062 * S);
    animGroup.add(strobeLens);
    lensGeo.dispose();

    // 512px Tactical Stencil Decal on unobstructed mid-rear housing flanks
    const stencilMat = makeCanvasDecal('mat_ram_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 10, 56);
            ctx2d.lineTo(i * 64 - 40, 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.head;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 70, w - 28, h - 84);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BREACH-04', w * 0.5, h * 0.55, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('KINETIC RAM // MK-IV', w * 0.5, h * 0.80, w - 64);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.20 });

    const decalOffsetZ = L.decalZ - L.housingCenterZ;
    mountSurfaceDecal('ram_stencil_l', housingMesh, stencilMat, [0.16 * S, 0.08 * S], {
        face: '+x', offsetUV: [-decalOffsetZ, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('ram_stencil_r', housingMesh, stencilMat, [0.16 * S, 0.08 * S], {
        face: '-x', offsetUV: [decalOffsetZ, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 3 & 4: Ergonomic Dual Grips (Rear at [0,0,0], Front at [0,0,L.frontGripZ]) + Sculpted Knuckle Guards
    const gripConfigs = [
        { tag: 'rear', z: 0, guardDir: 1 },
        { tag: 'front', z: L.frontGripZ, guardDir: 1 }
    ];
    for (const gc of gripConfigs) {
        const gLathe = makeLatheProfile([
            [0, -L.gripLen * 0.52],
            [L.rGrip * 1.15, -L.gripLen * 0.52],
            [L.rGrip * 1.18, -L.gripLen * 0.42],
            [L.rGrip * 0.96, -L.gripLen * 0.25],
            [L.rGrip * 1.06, 0],
            [L.rGrip * 0.96, L.gripLen * 0.28],
            [L.rGrip * 1.24, L.gripLen * 0.46],
            [L.rGrip * 1.24, L.gripLen * 0.58],
            [0, L.gripLen * 0.58]
        ], 14);
        const gripMesh = markNamedPart(makeMesh(`ram_grip_${gc.tag}`, gLathe, matRubber));
        gripMesh.position.set(0, 0, gc.z);
        animGroup.add(gripMesh);
        gLathe.dispose();

        const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.36, L.gripLen * 0.36, {
            turns: 4.5, width: 0.014 * S, thickness: 0.005 * S, embed: 0.001 * S, profile: 'strap'
        });
        const wrapMesh = makeMesh(`ram_grip_wrap_${gc.tag}`, wrapGeo, matTrim);
        wrapMesh.position.set(0, 0, gc.z);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const guardPts = [
            [-0.032 * S, 0.072 * S],
            [0.068 * S, 0.072 * S],
            [0.078 * S, -0.048 * S],
            [0.048 * S, -0.092 * S],
            [-0.034 * S, -0.092 * S],
            [-0.034 * S, -0.064 * S],
            [0.036 * S, -0.064 * S],
            [0.052 * S, -0.038 * S],
            [0.044 * S, 0.046 * S],
            [-0.032 * S, 0.046 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.034 * S, 0.007 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.12);
        const guardMesh = markNamedPart(makeMesh(`ram_knuckle_guard_${gc.tag}`, guardGeo, matCore));
        guardMesh.position.set(0, 0, gc.z);
        animGroup.add(guardMesh);
        guardGeo.dispose();
    }

    const underBrace = makeStrutBetween(
        'ram_under_brace',
        [0, -0.078 * S, 0.048 * S],
        [0, -0.078 * S, L.frontGripZ - 0.020 * S],
        0.012 * S, matTrim, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(underBrace);

    // Layer 5: Articulated Recoil Impact Head (recoil_slide_pivot, slides -Z on impact)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.bodyY, L.headPivotZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.078 * S],
        [L.bodyW * 0.56, -0.078 * S],
        [L.bodyW * 0.64, -0.056 * S],
        [L.headW * 0.44, -0.022 * S],
        [L.headW * 0.44, 0],
        [0, 0]
    ], 16));
    const headCollar = makeMesh('ram_head_collar', collarGeo, matTrim);
    headCollar.rotation.x = Math.PI * 0.5;
    recoilPivot.add(headCollar);
    collarGeo.dispose();

    const hw = L.headW * 0.5;
    const hh = L.headH * 0.5;
    const ch = 0.28;
    const octPts = [
        [-hw * (1 - ch), -hh], [hw * (1 - ch), -hh],
        [hw, -hh * (1 - ch)], [hw, hh * (1 - ch)],
        [hw * (1 - ch), hh], [-hw * (1 - ch), hh],
        [-hw, hh * (1 - ch)], [-hw, -hh * (1 - ch)]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.headDepthZ, 0.016 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const headMesh = markNamedPart(makeMesh('ram_impact_head', headGeo, matHead));
    headMesh.position.set(0, 0, 0);
    recoilPivot.add(headMesh);
    headGeo.dispose();

    const strikeGeo = makeRecessedPanel(L.headW * 0.72, L.headH * 0.72, 0.020 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
    const strikePlate = makeMesh('ram_strike_plate', strikeGeo, matCore);
    strikePlate.position.set(0, 0, L.headDepthZ * 0.5 + 0.006 * S);
    recoilPivot.add(strikePlate);
    strikeGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3));
    const studOffX = L.headW * 0.17;
    const studOffY = L.headH * 0.17;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`ram_strike_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matHead);
            stud.position.set(sx * studOffX, sy * studOffY, L.headDepthZ * 0.5 + 0.011 * S);
            recoilPivot.add(stud);
        }
    }
    studGeo.dispose();

    // Dual Side Hydraulic Damper Rods bridging Housing to Impact Head
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ram_hydraulic_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.bodyW * 0.42), L.bodyY - 0.026 * S, L.housingFrontZ - 0.04 * S],
            [sx * (L.bodyW * 0.42), L.bodyY - 0.026 * S, L.headPivotZ + 0.02 * S],
            0.013 * S, matHead, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // Structural Toggle: Heavy Breaching Crown Teeth & Guard Collar
    if (hasBreachCrown) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, 0], [0.018 * S, 0], [0.009 * S, 0.034 * S], [-0.009 * S, 0.034 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
        const toothCoords = [
            [0, hh * 0.78, 0],
            [0, -hh * 0.78, Math.PI],
            [hw * 0.78, 0, -Math.PI * 0.5],
            [-hw * 0.78, 0, Math.PI * 0.5]
        ];
        for (const [idx, [tx, ty, rz]] of toothCoords.entries()) {
            const tooth = makeMesh(`ram_crown_tooth_${idx + 1}`, toothGeo, matHead);
            tooth.rotation.set(Math.PI * 0.5, 0, rz);
            tooth.position.set(tx, ty, L.headDepthZ * 0.5 + 0.002 * S);
            recoilPivot.add(tooth);
        }
        toothGeo.dispose();

        const crownBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.06, L.headH * 0.24, 0.038 * S, 0.008 * S, 2, 2.5));
        const crownBand = makeMesh('ram_crown_band', crownBandGeo, matTrim);
        crownBand.position.set(0, 0, -L.headDepthZ * 0.18);
        recoilPivot.add(crownBand);
        crownBandGeo.dispose();
    }

    // Oversized Domed Hardware Rivets
    const rBolt = 0.010 * S;
    const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, bz] of [L.housingRearZ + 0.04 * S, L.housingFrontZ - 0.04 * S].entries()) {
            const bolt = makeMesh(`ram_bolt_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, boltGeo, matHead);
            bolt.position.set(sx * (L.bodyW * 0.50), L.bodyY + L.bodyH * 0.34, bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Rear Sling Ring + Skinned Tactical Wrist Lanyard (<= 0.14 * S)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const slingRing = makeMesh('ram_sling_ring', ringGeo, matHead);
    slingRing.rotation.y = Math.PI * 0.5;
    slingRing.position.set(0, L.bodyY - 0.042 * S, L.rearCapEndZ - 0.012 * S);
    animGroup.add(slingRing);
    ringGeo.dispose();

    if (roleProfile.enableTasselOrPlume !== false) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bodyY - 0.056 * S, L.rearCapEndZ - 0.014 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const lanyard = makeSkinnedTube('ram_tactical_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.062 * S, -0.012 * S],
            [0.010 * S, -0.128 * S, -0.018 * S]
        ], [0.014 * S, 0.018 * S, 0.010 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0, L.frontGripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.bodyY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addSocket('optic_rail', animGroup, [0, railBaseY + 0.018 * S, L.housingCenterZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_ram_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(recoilPivot, { name: 'col_ram_head', type: 'box', parentNode: recoilPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}