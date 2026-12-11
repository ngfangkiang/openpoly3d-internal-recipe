// Asset: muzzle_compensator | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical Muzzle Compensator — Stylized Vinyl-Chibi Hard-Surface Attachment Pickup
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'muzzle_compensator',
    name: 'Tactical Muzzle Compensator',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment'],
    sceneTags: ['muzzle', 'compensator', 'attachment', 'tactical', 'loot', 'pickup', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chamberCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeatShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Tri-Port', values: { rarity: 'epic', accentColor: '', chamberCount: 3, hasHeatShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Micro-Brake', values: { rarity: 'rare', accentColor: '', chamberCount: 2, hasHeatShroud: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Quad-Chamber', values: { rarity: 'legendary', accentColor: '', chamberCount: 4, hasHeatShroud: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Thermal Night Ops', values: { rarity: 'epic', accentColor: '#00E5FF', chamberCount: 3, hasHeatShroud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Competition Brake', values: { rarity: 'legendary', accentColor: '#FF9E2C', chamberCount: 4, hasHeatShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_reflex_sight', 'extended_tactical_mag', 'angled_foregrip_attachment', 'tactical_suppressor_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chamberCount = clampInt(options.chamberCount, 2, 4, 3);
    const hasHeatShroud = options.hasHeatShroud !== undefined ? Boolean(options.hasHeatShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, chamberCount, hasHeatShroud, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { body: '#495464', trim: '#2A3038', hardware: '#B8C4D0', glow: '#2F81F7' },
        epic: { body: '#3D4552', trim: '#262B33', hardware: '#D4A24C', glow: '#00E5FF' },
        legendary: { body: '#2F343D', trim: '#23262C', hardware: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chamberSpan = (0.068 * chamberCount) * S;
    const rearHubLen = 0.095 * S;
    const collarLen = 0.082 * S;
    const crownLen = 0.056 * S;
    const bodyLen = chamberSpan + 0.044 * S;
    const bodyW = 0.132 * S;
    const bodyH = 0.128 * S;
    const footH = 0.022 * S;
    const centerY = footH + bodyH * 0.5;
    const bodyZ = 0.026 * S;
    const rearHubZ = bodyZ - bodyLen * 0.5 - rearHubLen * 0.46;
    const collarZ = rearHubZ - rearHubLen * 0.5 - collarLen * 0.44;
    const rearZ = collarZ - collarLen * 0.5;
    const crownZ = bodyZ + bodyLen * 0.5 + crownLen * 0.44;
    const muzzleZ = crownZ + crownLen * 0.5;

    const L = strictLayout({
        S,
        chamberCount,
        hasHeatShroud,
        chamberSpan,
        rearHubLen,
        collarLen,
        crownLen,
        bodyLen,
        bodyW,
        bodyH,
        footH,
        centerY,
        bodyZ,
        rearHubZ,
        collarZ,
        rearZ,
        crownZ,
        muzzleZ,
        rCollar: 0.056 * S,
        rCrown: 0.052 * S,
        rBore: 0.026 * S,
        rBolt: 0.009 * S,
        portDepth: 0.018 * S,
        portH: bodyH * 0.54,
        portLen: 0.048 * S,
        portRecess: 0.012 * S
    });

    const matBody = makeMat('mat_comp_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_comp_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_comp_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBore = makeMat('mat_comp_bore', 'stone_mineral', {
        color: '#1C2026',
        roughness: 0.78,
        metalness: 0.16
    });
    const matGlow = makeMat('mat_comp_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('decal_comp_spec', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = glowHex;
        ctx.fillRect(42, 46, w - 84, 28);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`COMP-0${chamberCount}`, w * 0.5, h * 0.44, w - 96);

        ctx.fillStyle = pal.hardware;
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('7.62 // FWD >>', w * 0.5, h * 0.74, w - 96);
    }, {
        width: 512,
        height: 256,
        roughness: 0.36,
        metalness: 0.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_body) matByName.mat_comp_body.color.set(p.body);
        if (matByName.mat_comp_trim) matByName.mat_comp_trim.color.set(p.trim);
        if (matByName.mat_comp_hardware) matByName.mat_comp_hardware.color.set(p.hardware);
        if (matByName.mat_comp_glow) {
            matByName.mat_comp_glow.color.set(g);
            setDayEmissive(matByName.mat_comp_glow, g, 0.25);
            setNightEmissive(matByName.mat_comp_glow, g, 1.35);
        }
    });

    // 1. Primary Compensator Body & Rear Housing
    const mainBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyLen, 0.018 * S, 2, 2.55));
    const mainBodyMesh = markNamedPart(makeMesh('comp_main_body', mainBodyGeo, matBody));
    mainBodyMesh.position.set(0, L.centerY, L.bodyZ);
    animGroup.add(mainBodyMesh);
    mainBodyGeo.dispose();

    const rearHubW = L.bodyW * 1.12;
    const rearHubH = L.bodyH * 1.06;
    const rearHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearHubW, rearHubH, L.rearHubLen, 0.016 * S, 2, 2.5));
    const rearHubMesh = markNamedPart(makeMesh('comp_rear_housing', rearHubGeo, matBody));
    rearHubMesh.position.set(0, L.centerY, L.rearHubZ);
    animGroup.add(rearHubMesh);
    rearHubGeo.dispose();

    // 2. Integrated Stabilizer Rail Foot & Anti-Slip Pads (Flush Floor Contact)
    const footLen = L.bodyLen + L.rearHubLen * 0.72;
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.76, L.footH + 0.014 * S, footLen, 0.008 * S, 2, 2.4));
    const footMesh = markNamedPart(makeMesh('comp_lower_rail_foot', footGeo, matTrim));
    footMesh.position.set(0, (L.footH + 0.014 * S) * 0.5, L.bodyZ - L.rearHubLen * 0.30);
    animGroup.add(footMesh);
    footGeo.dispose();

    const padGeo = makeRoundedBox(L.bodyW * 0.86, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.4);
    const padFront = makeMesh('comp_foot_pad_front', padGeo, matHardware);
    padFront.position.set(0, 0.007 * S, L.bodyZ + L.bodyLen * 0.34);
    animGroup.add(padFront);
    const padRear = makeMesh('comp_foot_pad_rear', padGeo, matHardware);
    padRear.position.set(0, 0.007 * S, L.rearHubZ);
    animGroup.add(padRear);
    padGeo.dispose();

    // 3. Rear Threaded Mounting Collar, Quick-Detach Ring & Rear Bore Socket (Back 3/4 Polish)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarLen * 0.5],
        [L.rCollar * 0.86, -L.collarLen * 0.5],
        [L.rCollar * 0.94, -L.collarLen * 0.34],
        [L.rCollar * 0.94, -L.collarLen * 0.14],
        [L.rCollar * 1.12, -L.collarLen * 0.06],
        [L.rCollar * 1.12, L.collarLen * 0.24],
        [L.rCollar * 1.02, L.collarLen * 0.5],
        [0, L.collarLen * 0.5]
    ], 18));
    const collarMesh = markNamedPart(makeMesh('comp_rear_collar', collarGeo, matHardware));
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.centerY, L.collarZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const qdRingGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCollar * 1.22, -0.018 * S],
        [L.rCollar * 1.26, 0],
        [L.rCollar * 1.22, 0.018 * S],
        [0, 0.018 * S]
    ], 18);
    const qdRingMesh = markNamedPart(makeMesh('comp_qd_ring', qdRingGeo, matTrim));
    qdRingMesh.rotation.x = Math.PI * 0.5;
    qdRingMesh.position.set(0, L.centerY, L.collarZ + 0.006 * S);
    animGroup.add(qdRingMesh);
    qdRingGeo.dispose();

    const threadNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rCollar * 1.04, -0.014 * S],
        [L.rCollar * 1.08, 0],
        [L.rCollar * 1.04, 0.014 * S],
        [0, 0.014 * S]
    ], 6));
    const threadNutMesh = makeMesh('comp_thread_nut', threadNutGeo, matHardware);
    threadNutMesh.rotation.x = Math.PI * 0.5;
    threadNutMesh.position.set(0, L.centerY, L.rearZ + 0.018 * S);
    animGroup.add(threadNutMesh);
    threadNutGeo.dispose();

    const rearBoreGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rBore * 1.15, -0.006 * S],
        [L.rBore * 1.15, 0.008 * S],
        [0, 0.008 * S]
    ], 14);
    const rearBoreMesh = makeMesh('comp_rear_bore_cup', rearBoreGeo, matBore);
    rearBoreMesh.rotation.x = Math.PI * 0.5;
    rearBoreMesh.position.set(0, L.centerY, L.rearZ - 0.001 * S);
    animGroup.add(rearBoreMesh);
    rearBoreGeo.dispose();

    // 4. Front Muzzle Crown & Recessed Bore Aperture
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.crownLen * 0.5],
        [L.rCrown * 1.14, -L.crownLen * 0.5],
        [L.rCrown * 1.18, -L.crownLen * 0.16],
        [L.rCrown * 1.04, L.crownLen * 0.24],
        [L.rCrown * 0.96, L.crownLen * 0.5],
        [0, L.crownLen * 0.5]
    ], 18));
    const crownMesh = markNamedPart(makeMesh('comp_front_crown', crownGeo, matHardware));
    crownMesh.rotation.x = Math.PI * 0.5;
    crownMesh.position.set(0, L.centerY, L.crownZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const frontRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [L.rCrown * 1.28, -0.010 * S],
        [L.rCrown * 1.28, 0.010 * S],
        [0, 0.010 * S]
    ], 8));
    const frontRingMesh = makeMesh('comp_front_ring', frontRingGeo, matTrim);
    frontRingMesh.rotation.x = Math.PI * 0.5;
    frontRingMesh.position.set(0, L.centerY, L.bodyZ + L.bodyLen * 0.5 + 0.002 * S);
    animGroup.add(frontRingMesh);
    frontRingGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rBore, -0.010 * S],
        [L.rBore * 1.18, 0.008 * S],
        [0, 0.008 * S]
    ], 14);
    const boreMesh = markNamedPart(makeMesh('comp_bore_insert', boreGeo, matBore));
    boreMesh.rotation.x = Math.PI * 0.5;
    boreMesh.position.set(0, L.centerY, L.muzzleZ - 0.002 * S);
    animGroup.add(boreMesh);
    boreGeo.dispose();

    // 5. Baffle Chambers: Side Gas Ports, Top Anti-Rise Vents & Baffle Fins
    const portGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(L.portDepth, L.portH, L.portLen, 0.007 * S, L.portRecess, 0.003 * S, { upAxis: '+x' }));
    const portGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(L.portDepth, L.portH, L.portLen, 0.007 * S, L.portRecess, 0.003 * S, { upAxis: '-x' }));
    const topVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.56, 0.016 * S, L.portLen * 0.84, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' }));
    const finGeo = makeRoundedBox(L.bodyW + 0.018 * S, L.bodyH * 0.84, 0.014 * S, 0.004 * S, 1, 2.4);

    const startZ = L.bodyZ - L.chamberSpan * 0.5 + (L.chamberSpan / L.chamberCount) * 0.5;
    const stepZ = L.chamberSpan / L.chamberCount;
    for (let i = 0; i < L.chamberCount; i++) {
        const cz = startZ + i * stepZ;

        const portL = makeMesh(`comp_port_l_${i + 1}`, portGeoL, matBore);
        portL.position.set(L.bodyW * 0.5 + L.portDepth * 0.36, L.centerY, cz);
        animGroup.add(portL);

        const portR = makeMesh(`comp_port_r_${i + 1}`, portGeoR, matBore);
        portR.position.set(-(L.bodyW * 0.5 + L.portDepth * 0.36), L.centerY, cz);
        animGroup.add(portR);

        const ventTop = makeMesh(`comp_top_vent_${i + 1}`, topVentGeo, matTrim);
        ventTop.position.set(0, L.centerY + L.bodyH * 0.5 + 0.004 * S, cz);
        animGroup.add(ventTop);

        const finMesh = makeMesh(`comp_baffle_fin_${i + 1}`, finGeo, matHardware);
        finMesh.position.set(0, L.centerY, cz + stepZ * 0.48);
        animGroup.add(finMesh);
    }
    portGeoL.dispose();
    portGeoR.dispose();
    topVentGeo.dispose();
    finGeo.dispose();

    // 6. Asymmetric Quick-Detach Cam Locking Lever (Articulated Hinge)
    const qdLeverPivot = mountPivotAtLocal('qd_lever_pivot', animGroup, [L.rCollar * 1.16, L.centerY, L.collarZ + 0.006 * S], {
        role: 'hinge_latch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 65] }
    });
    const qdLeverOffset = makeOffsetGroup(qdLeverPivot, 'qd_lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const leverPts = [
        [-0.012 * S, -0.018 * S],
        [0.064 * S, -0.014 * S],
        [0.072 * S, 0.008 * S],
        [0.058 * S, 0.018 * S],
        [-0.012 * S, 0.018 * S]
    ];
    const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S }));
    const leverArmMesh = markNamedPart(makeMesh('comp_qd_lever_arm', leverArmGeo, matHardware));
    leverArmMesh.position.set(0.010 * S, 0, 0.006 * S);
    qdLeverOffset.add(leverArmMesh);
    leverArmGeo.dispose();

    const leverPadGeo = makeRoundedBox(0.020 * S, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.4);
    const leverPadMesh = makeMesh('comp_qd_lever_pad', leverPadGeo, matTrim);
    leverPadMesh.position.set(0.018 * S, 0, 0.056 * S);
    qdLeverOffset.add(leverPadMesh);
    leverPadGeo.dispose();

    // 7. Energy / Thermal Telemetry Core (Localized <= 10% Accent under core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, L.rearHubZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });

    const coreRingGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rCollar * 1.18, -0.006 * S],
        [L.rCollar * 1.18, 0.006 * S],
        [0, 0.006 * S]
    ], 18);
    const coreRingMesh = markNamedPart(makeMesh('comp_core_ring', coreRingGeo, matGlow, false));
    coreRingMesh.rotation.x = Math.PI * 0.5;
    coreRingMesh.position.set(0, 0, -L.rearHubLen * 0.44);
    corePivot.add(coreRingMesh);
    coreRingGeo.dispose();

    const statusBarGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.048 * S, 0.003 * S, 1, 2.4);
    const statusBarL = makeMesh('comp_status_bar_l', statusBarGeo, matGlow, false);
    statusBarL.position.set(rearHubW * 0.5 + 0.004 * S, 0.018 * S, 0);
    corePivot.add(statusBarL);
    const statusBarR = makeMesh('comp_status_bar_r', statusBarGeo, matGlow, false);
    statusBarR.position.set(-(rearHubW * 0.5 + 0.004 * S), 0.018 * S, 0);
    corePivot.add(statusBarR);
    statusBarGeo.dispose();

    // 8. Conditional Structure: Ventilated Upper Heat Shroud, Side Rails & Strike Teeth
    if (L.hasHeatShroud) {
        const shroudW = L.bodyW * 1.18;
        const shroudPts = [
            [-shroudW * 0.5, -0.012 * S],
            [-shroudW * 0.36, 0.026 * S],
            [shroudW * 0.36, 0.026 * S],
            [shroudW * 0.5, -0.012 * S],
            [shroudW * 0.40, -0.012 * S],
            [shroudW * 0.30, 0.012 * S],
            [-shroudW * 0.30, 0.012 * S],
            [-shroudW * 0.40, -0.012 * S]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.bodyLen * 0.86, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S }));
        const shroudMesh = markNamedPart(makeMesh('comp_heat_shroud', shroudGeo, matBody));
        shroudMesh.position.set(0, L.centerY + L.bodyH * 0.5 + 0.010 * S, L.bodyZ);
        animGroup.add(shroudMesh);
        shroudGeo.dispose();

        const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, L.bodyLen * 0.88, 0.005 * S, 1, 2.5));
        const sideRailL = markNamedPart(makeMesh('comp_side_rail_l', sideRailGeo, matTrim));
        sideRailL.position.set(L.bodyW * 0.5 + 0.012 * S, L.centerY + L.bodyH * 0.34, L.bodyZ);
        animGroup.add(sideRailL);
        const sideRailR = markNamedPart(makeMesh('comp_side_rail_r', sideRailGeo, matTrim));
        sideRailR.position.set(-(L.bodyW * 0.5 + 0.012 * S), L.centerY + L.bodyH * 0.34, L.bodyZ);
        animGroup.add(sideRailR);
        sideRailGeo.dispose();

        const boltGeo = makeLatheProfile([
            [0, -0.006 * S],
            [L.rBolt, -0.006 * S],
            [L.rBolt * 0.92, 0.006 * S],
            [0, 0.006 * S]
        ], 6);
        let boltIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-0.32, 0.32]) {
                const bolt = makeMesh(`comp_shroud_bolt_${boltIdx++}`, boltGeo, matHardware);
                bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                bolt.position.set(sx * (L.bodyW * 0.5 + 0.022 * S), L.centerY + L.bodyH * 0.34, L.bodyZ + L.bodyLen * sz);
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.4));
        for (let t = 0; t < 4; t++) {
            const ang = (t * 0.5 + 0.25) * Math.PI;
            const tooth = makeMesh(`comp_strike_tooth_${t + 1}`, toothGeo, matHardware);
            tooth.position.set(
                Math.cos(ang) * L.rCrown * 0.84,
                L.centerY + Math.sin(ang) * L.rCrown * 0.84,
                L.muzzleZ + 0.008 * S
            );
            tooth.rotation.z = ang;
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    // 9. Surface Decal on Unobstructed Top Deck of Rear Housing
    mountSurfaceDecal('comp_top_decal', rearHubMesh, decalMat, [rearHubW * 0.72, L.rearHubLen * 0.68], {
        face: '+y',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 10. Hardware Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.centerY, L.muzzleZ + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('barrel_port', animGroup, [0, L.centerY, L.rearZ], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_compensator_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}