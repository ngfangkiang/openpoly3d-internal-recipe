// Asset: picatinny_rail_handguard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Modular MIL-STD-1913 quad-rail tactical handguard with hollow bore, M-LOK bays, flip-up tritium sight, and sliding handstop.

export const meta = {
    id: 'picatinny_rail_handguard',
    name: 'Picatinny Rail Handguard',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'modular_rail', 'optic_mount', 'underbarrel_mount'],
    sceneTags: ['weapon', 'tactical', 'handguard', 'picatinny', 'rail', 'scifi_trooper', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'fde_tan', 'od_ranger', 'titanium_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.56, step: 0.04 },
        hasRailCovers: { type: 'boolean', group: 'structure', default: true },
        hasFlipSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Quad Rail', values: { finish: 'tactical_black', accentColor: '', railLength: 0.44, hasRailCovers: true, hasFlipSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Stubby Rail', values: { finish: 'od_ranger', accentColor: '', railLength: 0.32, hasRailCovers: false, hasFlipSight: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'DMR Extended FDE', values: { finish: 'fde_tan', accentColor: '', railLength: 0.56, hasRailCovers: true, hasFlipSight: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Tritium', values: { finish: 'tactical_black', accentColor: '#00E5FF', railLength: 0.48, hasRailCovers: true, hasFlipSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Skeletonized Titanium', values: { finish: 'titanium_spec', accentColor: '#FF9E2C', railLength: 0.40, hasRailCovers: false, hasFlipSight: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_red_dot_optic', 'modular_vertical_foregrip', 'tactical_rifle_suppressor', 'compact_laser_peq_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_black', 'fde_tan', 'od_ranger', 'titanium_spec'], 'tactical_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railLength = clamp(options.railLength, 0.32, 0.56, 0.44);
    const hasRailCovers = options.hasRailCovers !== undefined ? Boolean(options.hasRailCovers) : true;
    const hasFlipSight = options.hasFlipSight !== undefined ? Boolean(options.hasFlipSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, railLength, hasRailCovers, hasFlipSight, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_black: { body: '#343A42', rail: '#262B32', core: '#1D2127', grip: '#2B3038', bolt: '#9AA6B4', glow: '#39FF88' },
        fde_tan: { body: '#A88E68', rail: '#866F4F', core: '#2E2B26', grip: '#5C4D3A', bolt: '#C4B090', glow: '#FF9E2C' },
        od_ranger: { body: '#4A5A46', rail: '#364334', core: '#242923', grip: '#2D342C', bolt: '#9CA89A', glow: '#56E37A' },
        titanium_spec: { body: '#8C96A4', rail: '#5A6370', core: '#282E36', grip: '#323842', bolt: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = railLength * S;
    const L = strictLayout({
        S,
        len,
        zRear: -len * 0.46,
        zFront: len * 0.54,
        boreY: 0.068 * S,
        rShroud: 0.044 * S,
        rBore: 0.024 * S,
        rCollar: 0.056 * S,
        rFrontCrown: 0.052 * S,
        railW: 0.030 * S,
        railH: 0.015 * S,
        toothPitch: 0.026 * S,
        toothLen: 0.014 * S,
        collarLen: 0.062 * S,
        crownLen: 0.044 * S,
        slideStroke: 0.042 * S
    });

    const matBody = makeMat('mat_hg_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRail = makeMat('mat_hg_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_hg_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_hg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_hg_rubber', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matBolt = makeMat('mat_hg_bolt', 'metal_hardware', {
        color: pal.bolt, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_hg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hg_body) matByName.mat_hg_body.color.set(p.body);
        if (matByName.mat_hg_rail) matByName.mat_hg_rail.color.set(p.rail);
        if (matByName.mat_hg_core) matByName.mat_hg_core.color.set(p.core);
        if (matByName.mat_hg_grip) matByName.mat_hg_grip.color.set(p.grip);
        if (matByName.mat_hg_rubber) matByName.mat_hg_rubber.color.set(p.grip);
        if (matByName.mat_hg_bolt) matByName.mat_hg_bolt.color.set(p.bolt);
        if (matByName.mat_hg_glow) {
            matByName.mat_hg_glow.color.set(g);
            setDayEmissive(matByName.mat_hg_glow, g, 0.35);
            setNightEmissive(matByName.mat_hg_glow, g, 1.45);
        }
    });

    const makeOctPts = (rad, flatRatio = 0.44) => {
        const c = rad * flatRatio;
        return [
            [-c, -rad], [c, -rad], [rad, -c], [rad, c],
            [c, rad], [-c, rad], [-rad, c], [-rad, -c]
        ];
    };

    const makeHolePts = (rad, segs = 12) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = -(i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const zMid = (L.zRear + L.zFront) * 0.5;
    const boreHole = makeHolePts(L.rBore, 12);

    // Layer 2: Primary hollow octagonal handguard shroud
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctPts(L.rShroud, 0.46), L.len - L.collarLen * 0.5, 0.006 * S,
        { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [boreHole] }
    ), 0.14);
    const shroudMesh = markNamedPart(makeMesh('handguard_main_shroud', shroudGeo, matBody));
    shroudMesh.position.set(0, L.boreY, zMid + L.collarLen * 0.15);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    // Layer 1: Flared rear barrel-nut locking collar + anti-rotation tabs
    const rearCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctPts(L.rCollar, 0.50), L.collarLen, 0.008 * S,
        { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2, holes: [boreHole] }
    ), 0.15);
    const rearCollar = markNamedPart(makeMesh('handguard_rear_collar', rearCollarGeo, matCore));
    rearCollar.position.set(0, L.boreY, L.zRear + L.collarLen * 0.5);
    animGroup.add(rearCollar);
    rearCollarGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.022 * S], [0.016 * S, -0.026 * S],
        [0.016 * S, 0.026 * S], [-0.022 * S, 0.018 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const tab = makeMesh(`anti_rotation_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matRail);
        tab.position.set(sx * (L.rCollar - 0.004 * S), L.boreY + 0.008 * S, L.zRear - 0.004 * S);
        animGroup.add(tab);
    }
    tabGeo.dispose();

    // Inner bore heatshield sleeve & upper gas-tube conduit (keeps bore center +Z completely unobstructed)
    const linerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeHolePts(L.rBore + 0.006 * S, 12).reverse(), L.len * 0.92, 0.002 * S,
        { axis: 'z', bevelSegments: 1, holes: [makeHolePts(L.rBore * 0.88, 12)] }
    ), 0.08);
    const linerMesh = makeMesh('inner_heatshield_liner', linerGeo, matCore);
    linerMesh.position.set(0, L.boreY, zMid);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const gasTubeGeo = makeTaperedTube([
        [0, L.boreY + L.rBore + 0.008 * S, L.zRear + 0.012 * S],
        [0, L.boreY + L.rBore + 0.008 * S, L.zFront - 0.024 * S]
    ], [0.0048 * S, 0.0048 * S], 6, 8, { capEnds: true });
    const gasTube = makeMesh('inner_gas_tube', gasTubeGeo, matBolt);
    animGroup.add(gasTube);
    gasTubeGeo.dispose();

    // Flared front muzzle crown collar for bold Z-axis silhouette variation
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctPts(L.rFrontCrown, 0.44), L.crownLen, 0.007 * S,
        { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [boreHole] }
    ), 0.15);
    const frontCrown = markNamedPart(makeMesh('handguard_front_crown', crownGeo, matRail));
    frontCrown.position.set(0, L.boreY, L.zFront - L.crownLen * 0.5);
    animGroup.add(frontCrown);
    crownGeo.dispose();

    // Bottom barrel-nut clamp block + oversized domed hex cross-bolts
    const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.036 * S, L.collarLen * 0.92, 0.007 * S, 2, 2.5));
    const clampBlock = markNamedPart(makeMesh('barrel_nut_clamp_block', clampBlockGeo, matRail));
    clampBlock.position.set(0, L.boreY - L.rCollar - 0.006 * S, L.zRear + L.collarLen * 0.5);
    animGroup.add(clampBlock);
    clampBlockGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S], [0.009 * S, -0.032 * S], [0.011 * S, -0.027 * S],
        [0.007 * S, -0.025 * S], [0.007 * S, 0.025 * S], [0.011 * S, 0.027 * S],
        [0.009 * S, 0.032 * S], [0, 0.032 * S]
    ], 8), 0.14);
    for (let i = 0; i < 2; i++) {
        const bz = L.zRear + L.collarLen * (0.30 + i * 0.40);
        const bolt = makeMesh(`clamp_cross_bolt_${i + 1}`, boltGeo, matBolt);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(0, L.boreY - L.rCollar - 0.008 * S, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Layer 3: Quad-Rail MIL-STD-1913 Picatinny rails (Top, Bottom, Left, Right)
    const railProfile = [
        [-L.railW * 0.36, 0], [L.railW * 0.36, 0],
        [L.railW * 0.50, L.railH * 0.55], [L.railW * 0.42, L.railH],
        [-L.railW * 0.42, L.railH], [-L.railW * 0.50, L.railH * 0.55]
    ];
    const railBaseLen = L.len - 0.016 * S;
    const topRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        railProfile, railBaseLen, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ), 0.14);

    const topRail = markNamedPart(makeMesh('picatinny_rail_top', topRailGeo, matRail));
    topRail.position.set(0, L.boreY + L.rShroud - 0.003 * S, zMid);
    animGroup.add(topRail);

    const botRail = markNamedPart(makeMesh('picatinny_rail_bottom', topRailGeo, matRail));
    botRail.rotation.z = Math.PI;
    botRail.position.set(0, L.boreY - L.rShroud + 0.003 * S, zMid + 0.022 * S);
    animGroup.add(botRail);
    topRailGeo.dispose();

    const sideRailLen = L.len - L.collarLen - L.crownLen * 0.45;
    const sideRailZ = L.zRear + L.collarLen + sideRailLen * 0.5 - 0.004 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        railProfile, sideRailLen, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ), 0.14);
    for (const sx of [-1, 1]) {
        const sRail = markNamedPart(makeMesh(`picatinny_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matRail));
        sRail.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        sRail.position.set(sx * (L.rShroud - 0.003 * S), L.boreY, sideRailZ);
        animGroup.add(sRail);
    }
    sideRailGeo.dispose();

    // Chunky Picatinny cross-slot teeth on top & bottom rails
    const toothCount = Math.max(8, Math.floor((railBaseLen - 0.03 * S) / L.toothPitch));
    const toothSpan = (toothCount - 1) * L.toothPitch;
    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.96, 0.009 * S, L.toothLen, 0.0022 * S, 1, 2.3), 0.12);
    for (let i = 0; i < toothCount; i++) {
        const tz = zMid - toothSpan * 0.5 + i * L.toothPitch;
        const tTop = makeMesh(`pic_tooth_top_${i + 1}`, toothGeo, matRail);
        tTop.position.set(0, L.boreY + L.rShroud + L.railH - 0.002 * S, tz);
        animGroup.add(tTop);
        if (tz > L.zRear + L.collarLen + 0.008 * S) {
            const tBot = makeMesh(`pic_tooth_bot_${i + 1}`, toothGeo, matRail);
            tBot.position.set(0, L.boreY - L.rShroud - L.railH + 0.002 * S, tz);
            animGroup.add(tBot);
        }
    }
    toothGeo.dispose();

    // Recessed ventilation / M-LOK bays on upper-flank and lower-flank chamfers
    const bayCount = Math.max(2, Math.floor((L.len - L.collarLen - L.crownLen) / (0.092 * S)));
    const baySpan = (bayCount - 1) * 0.078 * S;
    const bayGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, 0.018 * S, 0.056 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '+x' }), 0.10);
    const bayGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(0.012 * S, 0.018 * S, 0.056 * S, 0.004 * S, 0.007 * S, 0.002 * S, { upAxis: '-x' }), 0.10);
    for (let i = 0; i < bayCount; i++) {
        const bz = sideRailZ - baySpan * 0.5 + i * 0.078 * S;
        const bL = makeMesh(`vent_bay_l_${i + 1}`, bayGeoL, matCore);
        bL.position.set(L.rShroud * 0.84, L.boreY + L.rShroud * 0.58, bz);
        bL.rotation.z = Math.PI * 0.25;
        animGroup.add(bL);

        const bR = makeMesh(`vent_bay_r_${i + 1}`, bayGeoR, matCore);
        bR.position.set(-L.rShroud * 0.84, L.boreY + L.rShroud * 0.58, bz);
        bR.rotation.z = -Math.PI * 0.25;
        animGroup.add(bR);
    }
    bayGeoL.dispose();
    bayGeoR.dispose();

    // Layer 4: Ergonomic angled handguard grip centered cleanly at [0, 0, 0] for socket_grip
    const gripBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.058 * S, 0.022 * S], [0.062 * S, 0.022 * S],
        [0.044 * S, -0.026 * S], [0.008 * S, -0.036 * S],
        [-0.042 * S, -0.022 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('angled_tactical_grip', gripBodyGeo, matGrip));
    gripMesh.position.set(0, 0.004 * S, 0);
    animGroup.add(gripMesh);
    gripBodyGeo.dispose();

    const gripClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.118 * S, 0.004 * S, 2, 2.4));
    const gripClamp = makeMesh('grip_rail_clamp', gripClampGeo, matCore);
    gripClamp.position.set(0, L.boreY - L.rShroud - L.railH + 0.002 * S, 0);
    animGroup.add(gripClamp);
    gripClampGeo.dispose();

    // Optional rubberized side rail covers + prismatic sliding forward barricade stop
    if (hasRailCovers) {
        const coverLen = sideRailLen * 0.72;
        const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.railW * 1.18, coverLen, 0.006 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const cov = markNamedPart(makeMesh(`rail_cover_${sx > 0 ? 'l' : 'r'}`, coverGeo, matRubber));
            cov.position.set(sx * (L.rShroud + L.railH * 0.78), L.boreY, sideRailZ - 0.012 * S);
            animGroup.add(cov);
        }
        coverGeo.dispose();

        const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.boreY - L.rShroud - L.railH - 0.004 * S, L.zFront - L.crownLen - 0.038 * S], {
            role: 'handstop_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
        }));
        const slideOffset = makeOffsetGroup(slidePivot, 'handstop_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, 0.008 * S], [0.022 * S, 0.008 * S],
            [0.028 * S, -0.032 * S], [0.008 * S, -0.036 * S],
            [-0.018 * S, -0.014 * S]
        ], 0.032 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        slideOffset.add(makeMesh('sliding_barricade_stop', stopGeo, matRubber));
        stopGeo.dispose();
    } else {
        // Exposed side Picatinny teeth when rail covers are removed
        const sideToothCount = Math.max(5, Math.floor((sideRailLen - 0.02 * S) / L.toothPitch));
        const sSpan = (sideToothCount - 1) * L.toothPitch;
        const sToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.railW * 0.94, L.toothLen, 0.002 * S, 1, 2.3), 0.12);
        for (const sx of [-1, 1]) {
            for (let i = 0; i < sideToothCount; i++) {
                const st = makeMesh(`pic_tooth_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sToothGeo, matRail);
                st.position.set(sx * (L.rShroud + L.railH - 0.002 * S), L.boreY, sideRailZ - sSpan * 0.5 + i * L.toothPitch);
                animGroup.add(st);
            }
        }
        sToothGeo.dispose();
    }

    // Asymmetric left-side QD sling swivel cup on rear collar
    const qdCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.006 * S],
        [0.016 * S, 0.014 * S], [0.010 * S, 0.014 * S], [0.010 * S, 0.006 * S], [0, 0.006 * S]
    ], 12), 0.14);
    const qdCup = markNamedPart(makeMesh('qd_sling_cup_l', qdCupGeo, matBolt));
    qdCup.rotation.z = -Math.PI * 0.5;
    qdCup.position.set(L.rCollar - 0.004 * S, L.boreY, L.zRear + L.collarLen * 0.52);
    animGroup.add(qdCup);
    qdCupGeo.dispose();

    // Asymmetric right-side forward tactical laser/status micro-pod (core_pivot)
    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.4));
    const podHousing = markNamedPart(makeMesh('rail_laser_pod', podHousingGeo, matCore));
    podHousing.position.set(-(L.rFrontCrown + 0.006 * S), L.boreY, L.zFront - L.crownLen * 0.55);
    animGroup.add(podHousing);
    podHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-(L.rFrontCrown + 0.006 * S), L.boreY, L.zFront - L.crownLen * 0.04], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
    corePivot.add(makeMesh('laser_emitter_lens', lensGeo, matGlow, false));
    lensGeo.dispose();

    // Layer 5: Optional articulated flip-up front backup iron sight with tritium bead
    if (hasFlipSight) {
        const sightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.042 * S, 0.004 * S, 2, 2.4));
        const sightBase = markNamedPart(makeMesh('front_sight_base', sightBaseGeo, matCore));
        sightBase.position.set(0, L.boreY + L.rShroud + L.railH + 0.004 * S, L.zFront - L.crownLen * 0.52);
        animGroup.add(sightBase);
        sightBaseGeo.dispose();

        const sightPivot = markNamedPart(mountPivotAtLocal('front_sight_pivot', animGroup, [0, L.boreY + L.rShroud + L.railH + 0.010 * S, L.zFront - L.crownLen * 0.42], {
            role: 'sight_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }
        }));
        const sightOffset = makeOffsetGroup(sightPivot, 'front_sight_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, 0], [0.016 * S, 0], [0.018 * S, 0.036 * S],
            [0.010 * S, 0.040 * S], [0.008 * S, 0.012 * S], [-0.008 * S, 0.012 * S],
            [-0.010 * S, 0.040 * S], [-0.018 * S, 0.036 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        sightOffset.add(makeMesh('front_sight_ears', earGeo, matRail));
        earGeo.dispose();

        const postGeo = makeRoundedBox(0.0045 * S, 0.022 * S, 0.0045 * S, 0.0012 * S, 1, 2.2);
        const postMesh = makeMesh('front_sight_post', postGeo, matBolt);
        postMesh.position.set(0, 0.019 * S, 0);
        sightOffset.add(postMesh);
        postGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        const beadMesh = makeMesh('tritium_sight_bead', beadGeo, matGlow, false);
        beadMesh.position.set(0, 0.031 * S, 0);
        sightOffset.add(beadMesh);
        beadGeo.dispose();
    }

    // Laser-etched MIL-SPEC serial decal on unobstructed rear right collar face
    const specDecalMat = makeCanvasDecal('mat_hg_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MIL-1913', w * 0.5, h * 0.36, w - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('OP3D-HG', w * 0.5, h * 0.72, w - 24);
    }, {
        width: 256, height: 128, roughness: 0.36, metalness: 0.25,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    mountSurfaceDecal('handguard_spec_plate', rearCollar, specDecalMat, [0.046 * S, 0.024 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Standard hardware sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.boreY, L.zFront + 0.03 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.boreY + L.rShroud + L.railH + 0.006 * S, L.zRear + L.len * 0.35], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('underbarrel_slot', animGroup, [0, L.boreY - L.rShroud - L.railH - 0.006 * S, L.zFront - L.len * 0.28], [0, 0, Math.PI], { accepts: ['tool', 'weapon_ranged'] });

    addAutoCollider(animGroup, { name: 'col_handguard_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}