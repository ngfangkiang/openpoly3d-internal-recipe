// Asset: robotic_multi_axis_assembly_gantry | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'robotic_multi_axis_assembly_gantry',
    name: 'Robotic Multi-Axis Assembly Gantry',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_assembly', 'prismatic_carriage', 'pipe_ports'],
    sceneTags: ['gantry', 'robotic_arm', 'assembly', 'factory', 'machinery', 'industrial', 'automation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_amber', options: ['safety_amber', 'cleanroom_white', 'cobalt_automation'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantrySpan: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.1 },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        hasToolCarousel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Amber Gantry Cell', values: { colorway: 'safety_amber', accentColor: '', gantrySpan: 2.2, hasControlConsole: true, hasToolCarousel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cleanroom Frame', values: { colorway: 'cleanroom_white', accentColor: '', gantrySpan: 1.8, hasControlConsole: false, hasToolCarousel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Cobalt Assembly Line', values: { colorway: 'cobalt_automation', accentColor: '', gantrySpan: 2.6, hasControlConsole: true, hasToolCarousel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Telemetry Active', values: { colorway: 'safety_amber', accentColor: '#00E5FF', gantrySpan: 2.3, hasControlConsole: true, hasToolCarousel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cleanroom Carousel Unit', values: { colorway: 'cleanroom_white', accentColor: '#FF9E2C', gantrySpan: 2.1, hasControlConsole: false, hasToolCarousel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: [
        'automated_conveyor_sorter',
        'hydraulic_stamping_press',
        'articulated_welding_robot',
        'industrial_palletizer_cell'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_amber', 'cleanroom_white', 'cobalt_automation'], 'safety_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantrySpan = clamp(options.gantrySpan, 1.8, 2.6, 2.2);
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const hasToolCarousel = options.hasToolCarousel !== undefined ? Boolean(options.hasToolCarousel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gantrySpan, hasControlConsole, hasToolCarousel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_amber: { primary: '#E09624', castIron: '#3A414A', steel: '#C2CDD8', gear: '#D4A24C', base: '#252932', rubber: '#22262E', glow: '#00E5FF' },
        cleanroom_white: { primary: '#E8EEF4', castIron: '#485260', steel: '#CDD7E2', gear: '#9BA8B8', base: '#2B313B', rubber: '#252A33', glow: '#3FB950' },
        cobalt_automation: { primary: '#2F6FD6', castIron: '#333A44', steel: '#BDC8D4', gear: '#D8A648', base: '#22262E', rubber: '#1F232B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        span: gantrySpan * S,
        halfSpan: gantrySpan * 0.5 * S,
        baseW: (gantrySpan + 0.56) * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        bedW: (gantrySpan - 0.68) * S,
        bedH: 0.08 * S,
        bedD: 0.86 * S,
        colW: 0.24 * S,
        colD: 0.34 * S,
        colH: 1.92 * S,
        bridgeY: 2.02 * S,
        bridgeH: 0.22 * S,
        bridgeD: 0.14 * S,
        bridgeBeamZ: 0.16 * S,
        trolleyW: 0.44 * S,
        trolleyH: 0.20 * S,
        trolleyD: 0.54 * S,
        trolleyTravel: Math.max(0.28, gantrySpan * 0.5 - 0.46) * S,
        rSlew: 0.17 * S,
        rGear: 0.19 * S,
        rDial: 0.088 * S,
        rCarousel: 0.22 * S,
        upperArmLen: 0.56 * S,
        forearmLen: 0.48 * S,
        hasControlConsole,
        hasToolCarousel
    });

    const matPrimary = makeMat('mat_gantry_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCastIron = makeMat('mat_gantry_cast', 'secondary_trim', {
        color: pal.castIron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_gantry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGearZ = makeMat('mat_gantry_gear_z', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRotorY = makeMat('mat_gantry_rotor_y', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_gantry_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_gantry_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gantry_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_gantry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAlertRed = makeMat('mat_gantry_estop', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gantry_primary) matByName.mat_gantry_primary.color.set(p.primary);
        if (matByName.mat_gantry_cast) matByName.mat_gantry_cast.color.set(p.castIron);
        if (matByName.mat_gantry_steel) matByName.mat_gantry_steel.color.set(p.steel);
        if (matByName.mat_gantry_gear_z) matByName.mat_gantry_gear_z.color.set(p.gear);
        if (matByName.mat_gantry_rotor_y) matByName.mat_gantry_rotor_y.color.set(p.steel);
        if (matByName.mat_gantry_glow) {
            matByName.mat_gantry_glow.color.set(g);
            setDayEmissive(matByName.mat_gantry_glow, g, 0.32);
            setNightEmissive(matByName.mat_gantry_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('gantry_base_assembly');
    animGroup.add(baseGroup);

    const basePlinth = markNamedPart(makeMesh('gantry_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, L.smooth)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(basePlinth);

    const workBed = markNamedPart(makeMesh('gantry_work_bed', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedH, L.bedD, 0.018 * S, 2, 2.5)), matCastIron));
    workBed.position.set(0, L.baseH + L.bedH * 0.5 - 0.008 * S, 0);
    baseGroup.add(workBed);

    const matBedStencil = makeCanvasDecal('mat_gantry_bed_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E09624';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 42); ctx2d.lineTo(w * 0.5, h - 42);
        ctx2d.moveTo(42, h * 0.5); ctx2d.lineTo(w - 42, h * 0.5);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E09624';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DATUM A-01', w * 0.5, h - 34, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.62 });
    mountSurfaceDecal('gantry_bed_datum_decal', workBed, matBedStencil, [L.bedW * 0.86, L.bedD * 0.82], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const locPinGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pin = makeMesh(`gantry_datum_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, locPinGeo, matSteel);
            pin.position.set(sx * (L.bedW * 0.41), L.baseH + L.bedH - 0.012 * S, sz * (L.bedD * 0.37));
            baseGroup.add(pin);
        }
    }
    locPinGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gantry_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseH - 0.008 * S, sz * (L.baseD * 0.42));
            baseGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const rearManifold = makeMesh('gantry_rear_manifold', makeRoundedBox(L.bedW * 0.72, 0.24 * S, 0.20 * S, 0.025 * S, 2, 2.5), matCastIron);
    rearManifold.position.set(0, L.baseH + 0.11 * S, -(L.baseD * 0.44));
    baseGroup.add(rearManifold);

    const flangeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S], [0.078 * S, 0.032 * S], [0.078 * S, 0.14 * S], [0, 0.14 * S]], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`gantry_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(sgn * (L.bedW * 0.24), L.baseH + 0.12 * S, -(L.baseD * 0.52));
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    const colGroupL = makeGroup('gantry_column_l_group');
    const colGroupR = makeGroup('gantry_column_r_group');
    animGroup.add(colGroupL, colGroupR);

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.16 * S, 0.26 * S, L.colD + 0.24 * S, 0.026 * S, 2, 2.5));
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.028 * S, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.10 * S, 0.18 * S, L.colD + 0.26 * S, 0.024 * S, 2, 2.5));
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0, 0.34 * S]], 0.06 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? colGroupL : colGroupR;
        const cx = sgn * L.halfSpan;

        const ped = makeMesh(`gantry_col_pedestal_${tag}`, pedGeo, matCastIron);
        ped.position.set(cx, L.baseH + 0.11 * S, 0);
        host.add(ped);

        const col = markNamedPart(makeMesh(`gantry_col_${tag}`, colGeo, matPrimary));
        col.position.set(cx, L.baseH + L.colH * 0.5 + 0.02 * S, 0);
        host.add(col);

        const cap = makeMesh(`gantry_col_cap_${tag}`, capGeo, matCastIron);
        cap.position.set(cx, L.bridgeY - 0.04 * S, 0);
        host.add(cap);

        const gFront = makeMesh(`gantry_gusset_${tag}_f`, gussetGeo, matCastIron);
        gFront.rotation.y = sgn > 0 ? Math.PI : 0;
        gFront.position.set(cx - sgn * (L.colW * 0.46), L.baseH + 0.22 * S, 0.09 * S);
        const gRear = makeMesh(`gantry_gusset_${tag}_b`, gussetGeo, matCastIron);
        gRear.rotation.y = sgn > 0 ? Math.PI : 0;
        gRear.position.set(cx - sgn * (L.colW * 0.46), L.baseH + 0.22 * S, -0.09 * S);
        host.add(gFront, gRear);
    }
    pedGeo.dispose();
    colGeo.dispose();
    capGeo.dispose();
    gussetGeo.dispose();

    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.048 * S], [L.rDial * 0.86, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(16, 10));
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialMesh = makeMesh('gantry_pressure_dial', dialBezelGeo, matSteel);
    dialMesh.position.set(L.halfSpan, L.baseH + 1.18 * S, L.colD * 0.5 - 0.01 * S);
    colGroupL.add(dialMesh);
    dialBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_gantry_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E2EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 1.75); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.75, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    const dialDecalSize = L.rDial * 1.56;
    mountSurfaceDecal('gantry_pressure_gauge_face', dialMesh, matGauge, [dialDecalSize, dialDecalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: colGroupL
    });

    const bridgeGroup = makeGroup('gantry_bridge_assembly');
    animGroup.add(bridgeGroup);

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.span + L.colW * 0.9, L.bridgeH, L.bridgeD, 0.022 * S, 2, L.smooth));
    const bridgeFront = markNamedPart(makeMesh('gantry_bridge_front', beamGeo, matPrimary));
    bridgeFront.position.set(0, L.bridgeY, L.bridgeBeamZ);
    const bridgeRear = markNamedPart(makeMesh('gantry_bridge_rear', beamGeo, matPrimary));
    bridgeRear.position.set(0, L.bridgeY, -L.bridgeBeamZ);
    bridgeGroup.add(bridgeFront, bridgeRear);
    beamGeo.dispose();

    const matBridgeStencil = makeCanvasDecal('mat_gantry_bridge_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09624';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0); ctx2d.lineTo(i * 44 + 20, 0);
            ctx2d.lineTo(i * 44 - 16, h); ctx2d.lineTo(i * 44 - 36, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(w * 0.22, h * 0.14, w * 0.56, h * 0.72);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AXIS-6 GANTRY', w * 0.5, h * 0.52, w * 0.52);
    }, { width: 512, height: 128, roughness: 0.52 });
    mountSurfaceDecal('gantry_bridge_label', bridgeFront, matBridgeStencil, [Math.min(1.15 * S, L.span * 0.55), L.bridgeH * 0.62], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: bridgeGroup
    });

    const railGeo = makeLatheProfile([
        [0, -L.halfSpan], [0.024 * S, -L.halfSpan], [0.024 * S, L.halfSpan], [0, L.halfSpan]
    ], lodSeg(12, 8));
    railGeo.rotateZ(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`gantry_linear_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
        rail.position.set(0, L.bridgeY + L.bridgeH * 0.5 + 0.016 * S, sz * L.bridgeBeamZ);
        bridgeGroup.add(rail);
    }
    const leadscrew = makeMesh('gantry_leadscrew', railGeo, matSteel);
    leadscrew.position.set(0, L.bridgeY + 0.02 * S, 0);
    bridgeGroup.add(leadscrew);
    railGeo.dispose();

    const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.026 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const motor = makeMesh(`gantry_bridge_motor_${sgn > 0 ? 'l' : 'r'}`, motorGeo, matCastIron);
        motor.position.set(sgn * (L.halfSpan + L.colW * 0.42), L.bridgeY + 0.04 * S, 0);
        bridgeGroup.add(motor);
    }
    motorGeo.dispose();

    const cableTray = makeMesh('gantry_rear_cable_tray', makeRoundedBox(L.span * 0.88, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.5), matRubber);
    cableTray.position.set(0, L.bridgeY + 0.04 * S, -(L.bridgeBeamZ + L.bridgeD * 0.5 + 0.055 * S));
    bridgeGroup.add(cableTray);

    const ribGeo = makeRoundedBox(0.05 * S, 0.075 * S, 0.15 * S, 0.008 * S, 1, 2.6);
    for (let i = -2; i <= 2; i++) {
        const rib = makeMesh(`gantry_cable_rib_${i + 3}`, ribGeo, matCastIron);
        rib.position.set(i * (L.span * 0.18), L.bridgeY + 0.045 * S, -(L.bridgeBeamZ + L.bridgeD * 0.5 + 0.055 * S));
        bridgeGroup.add(rib);
    }
    ribGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', bridgeGroup, [L.halfSpan + L.colW * 0.42, L.bridgeY + 0.04 * S, 0.19 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.065 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gantry_drive_gear', driveCogGeo, matGearZ)));
    driveCogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.052 * S], [0.07 * S, -0.052 * S], [0.07 * S, 0.052 * S], [0, 0.052 * S]], lodSeg(12, 8));
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gantry_drive_gear_hub', gearHubGeo, matCastIron));
    gearHubGeo.dispose();

    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.bridgeY + 0.02 * S, 0], {
        role: 'prismatic_carriage', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.trolleyTravel, L.trolleyTravel] }, defaultOpenRatio: 0
    }));
    const trolleyBody = markNamedPart(makeMesh('gantry_trolley_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW, L.trolleyH, L.trolleyD, 0.026 * S, 2, L.smooth)), matCastIron));
    trolleyBody.position.set(0, 0.08 * S, 0);
    trolleyPivot.add(trolleyBody);

    const trolleyServo = makeMesh('gantry_trolley_servo', bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW * 0.62, 0.16 * S, L.trolleyD * 0.56, 0.022 * S, 2, 2.5)), matPrimary);
    trolleyServo.position.set(0, 0.24 * S, 0);
    trolleyPivot.add(trolleyServo);

    const bearingGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const blk = makeMesh(`gantry_bearing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bearingGeo, matSteel);
            blk.position.set(sx * (L.trolleyW * 0.36), 0.11 * S, sz * L.bridgeBeamZ);
            trolleyPivot.add(blk);
        }
    }
    bearingGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', trolleyPivot, [0, -0.05 * S, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const slewGeo = makeLatheProfile([
        [0, -0.07 * S], [L.rSlew, -0.07 * S], [L.rSlew, 0.05 * S], [L.rSlew * 0.82, 0.07 * S], [0, 0.07 * S]
    ], lodSeg(18, 10));
    turretYawPivot.add(markNamedPart(makeMesh('arm_slew_ring', slewGeo, matRotorY)));
    slewGeo.dispose();

    const yokeBody = makeMesh('arm_shoulder_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.16 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matPrimary);
    yokeBody.position.set(0, -0.11 * S, 0);
    turretYawPivot.add(yokeBody);

    const shoulderPivot = markNamedPart(mountPivotAtLocal('shoulder_pivot', turretYawPivot, [0, -0.18 * S, 0], {
        role: 'arm_shoulder', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 55] }
    }));
    const upperArmOffset = makeOffsetGroup(shoulderPivot, 'upper_arm_offset', { rot: [0.34, 0, 0] });

    const jointDrumGeo = makeLatheProfile([[0, -0.14 * S], [0.095 * S, -0.14 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]], lodSeg(14, 8));
    jointDrumGeo.rotateZ(Math.PI * 0.5);
    upperArmOffset.add(makeMesh('arm_shoulder_drum', jointDrumGeo, matCastIron));

    const upperBoom = markNamedPart(makeMesh('arm_upper_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.upperArmLen + 0.06 * S, 0.17 * S, 0.022 * S, 2, L.smooth)), matPrimary));
    upperBoom.position.set(0, -L.upperArmLen * 0.5, 0);
    upperArmOffset.add(upperBoom);

    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', upperArmOffset, [0, -L.upperArmLen, 0], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 35] }
    }));
    const forearmOffset = makeOffsetGroup(elbowPivot, 'forearm_offset', { rot: [-0.62, 0, 0] });

    const elbowDrum = makeMesh('arm_elbow_drum', jointDrumGeo, matCastIron);
    elbowDrum.scale.set(0.84, 0.84, 0.84);
    forearmOffset.add(elbowDrum);
    jointDrumGeo.dispose();

    const forearmBoom = markNamedPart(makeMesh('arm_forearm_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.forearmLen + 0.05 * S, 0.13 * S, 0.018 * S, 2, L.smooth)), matPrimary));
    forearmBoom.position.set(0, -L.forearmLen * 0.5, 0);
    forearmOffset.add(forearmBoom);

    const armConduitGeo = makeTaperedTube([
        [0.075 * S, -0.04 * S, -0.04 * S],
        [0.105 * S, -L.forearmLen * 0.45, -0.08 * S],
        [0.065 * S, -L.forearmLen * 0.88, -0.04 * S]
    ], 0.018 * S, lodSeg(10, 6), lodSeg(8, 6));
    forearmOffset.add(makeMesh('arm_forearm_conduit', armConduitGeo, matRubber));
    armConduitGeo.dispose();

    buildTelescopingPiston(
        'shoulder_piston',
        turretYawPivot, [0, -0.10 * S, -0.12 * S],
        upperArmOffset, [0, -L.upperArmLen * 0.58, -0.095 * S],
        [0.032 * S, 0.020 * S],
        { cylinder: matCastIron, rod: matSteel },
        { embed: 0.016 * S, maxStrokeRatio: 0.72 }
    );

    buildTelescopingPiston(
        'elbow_piston',
        upperArmOffset, [0, -L.upperArmLen * 0.40, 0.095 * S],
        forearmOffset, [0, -L.forearmLen * 0.48, 0.075 * S],
        [0.028 * S, 0.018 * S],
        { cylinder: matCastIron, rod: matSteel },
        { embed: 0.014 * S, maxStrokeRatio: 0.72 }
    );

    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', forearmOffset, [0, -L.forearmLen, 0], {
        role: 'arm_wrist', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const wristCollarGeo = makeLatheProfile([
        [0, -0.10 * S], [0.068 * S, -0.10 * S], [0.076 * S, -0.04 * S], [0.062 * S, 0.02 * S], [0, 0.02 * S]
    ], lodSeg(14, 8));
    wristPivot.add(markNamedPart(makeMesh('arm_wrist_hub', wristCollarGeo, matRotorY)));
    wristCollarGeo.dispose();

    const sensorRingGeo = new THREE.TorusGeometry(0.064 * S, 0.012 * S, 8, lodSeg(16, 10));
    sensorRingGeo.rotateX(Math.PI * 0.5);
    const sensorRing = makeMesh('arm_laser_sensor_ring', sensorRingGeo, matGlow, false);
    sensorRing.position.set(0, -0.095 * S, 0);
    wristPivot.add(sensorRing);
    sensorRingGeo.dispose();

    const jawRail = makeMesh('arm_gripper_rail', makeRoundedBox(0.20 * S, 0.044 * S, 0.072 * S, 0.008 * S, 1, 2.5), matCastIron);
    jawRail.position.set(0, -0.125 * S, 0);
    wristPivot.add(jawRail);

    const jawGeo = makeBeveledExtrude([
        [-0.018 * S, 0], [0.022 * S, 0], [0.016 * S, -0.095 * S], [-0.026 * S, -0.125 * S], [-0.032 * S, -0.09 * S]
    ], 0.038 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const jaw = makeMesh(`arm_gripper_jaw_${sgn > 0 ? 'l' : 'r'}`, jawGeo, matSteel);
        jaw.scale.set(sgn > 0 ? 1 : 1, 1, 1);
        jaw.rotation.y = sgn > 0 ? Math.PI : 0;
        jaw.position.set(sgn * 0.068 * S, -0.135 * S, 0);
        wristPivot.add(jaw);
    }
    jawGeo.dispose();

    if (L.hasControlConsole) {
        const consoleX = -(L.halfSpan + L.colW * 0.5 + 0.24 * S);
        const consoleZ = 0.22 * S;
        const consoleStand = makeMesh('gantry_console_stand', makeRoundedBox(0.14 * S, 0.96 * S, 0.14 * S, 0.018 * S, 2, 2.5), matCastIron);
        consoleStand.position.set(consoleX, L.baseH + 0.46 * S, consoleZ);
        colGroupR.add(consoleStand);

        makeStrutBetween('gantry_console_arm', [-L.halfSpan, L.baseH + 0.72 * S, 0.06 * S], [consoleX, L.baseH + 0.72 * S, consoleZ], 0.036 * S, matCastIron, { embed: 0.03 * S, parent: colGroupR });

        const consoleHead = markNamedPart(makeMesh('gantry_console_housing', bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.34 * S, 0.14 * S, 0.036 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' })), matCastIron));
        consoleHead.position.set(consoleX, L.baseH + 1.04 * S, consoleZ + 0.04 * S);
        consoleHead.rotation.x = -0.26;
        colGroupR.add(consoleHead);

        const matScreen = makeCanvasDecal('mat_gantry_hmi_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('GANTRY-6 ONLINE', 30, 54, w - 60);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('X: +0.00m  Y: 1.92m', 30, 100, w - 60);
            ctx2d.fillText('TORQUE: 84%  OK', 30, 136, w - 60);
            for (let b = 0; b < 6; b++) {
                const bh = 28 + ((b * 19) % 52);
                ctx2d.fillStyle = b === 4 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(34 + b * 68, h - 30 - bh, 46, bh);
            }
        }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('gantry_hmi_display', consoleHead, matScreen, [0.33 * S, 0.25 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: consoleHead
        });

        const eStopBase = makeMesh('gantry_estop_box', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.012 * S, 1, 2.5), matPrimary);
        eStopBase.position.set(consoleX + 0.16 * S, L.baseH + 0.85 * S, consoleZ + 0.08 * S);
        const eStopCapGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.026 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]], 10);
        const eStopCap = makeMesh('gantry_estop_button', eStopCapGeo, matAlertRed);
        eStopCap.position.set(consoleX + 0.16 * S, L.baseH + 0.885 * S, consoleZ + 0.08 * S);
        colGroupR.add(eStopBase, eStopCap);
        eStopCapGeo.dispose();

        const towerMast = makeMesh('gantry_beacon_mast', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.28 * S], [0, 0.28 * S]], 10), matSteel);
        towerMast.position.set(-L.halfSpan, L.bridgeY + 0.04 * S, 0);
        const towerLens = makeMesh('gantry_beacon_lens', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.14 * S], [0.038 * S, 0.17 * S], [0, 0.17 * S]], 12), matGlow, false);
        towerLens.position.set(-L.halfSpan, L.bridgeY + 0.30 * S, 0);
        colGroupR.add(towerMast, towerLens);
    }

    if (L.hasToolCarousel) {
        const carX = L.halfSpan + L.colW * 0.5 + 0.28 * S;
        const carY = L.baseH + 0.78 * S;
        const carPed = makeMesh('gantry_carousel_pedestal', makeRoundedBox(0.24 * S, 0.76 * S, 0.24 * S, 0.022 * S, 2, 2.5), matCastIron);
        carPed.position.set(carX, L.baseH + 0.37 * S, 0);
        colGroupL.add(carPed);

        makeStrutBetween('gantry_carousel_brace', [L.halfSpan, L.baseH + 0.56 * S, 0], [carX, L.baseH + 0.56 * S, 0], 0.04 * S, matCastIron, { embed: 0.03 * S, parent: colGroupL });

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', colGroupL, [carX, carY, 0], {
            role: 'tool_carousel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const diskGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rCarousel, -0.04 * S], [L.rCarousel, 0.04 * S], [L.rCarousel * 0.85, 0.06 * S], [0, 0.06 * S]
        ], lodSeg(16, 10));
        rotorPivot.add(markNamedPart(makeMesh('gantry_carousel_disk', diskGeo, matRotorY)));
        diskGeo.dispose();

        const toolBitGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.07 * S], [0.018 * S, 0.14 * S], [0, 0.17 * S]
        ], 10);
        for (let t = 0; t < 4; t++) {
            const ang = (t * Math.PI) * 0.5;
            const toolMesh = makeMesh(`gantry_carousel_tool_${t + 1}`, toolBitGeo, t % 2 === 0 ? matGearZ : matSteel);
            toolMesh.position.set(Math.cos(ang) * (L.rCarousel * 0.68), 0.035 * S, Math.sin(ang) * (L.rCarousel * 0.68));
            rotorPivot.add(toolMesh);
        }
        toolBitGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.bedW * 0.24), L.baseH + 0.12 * S, -(L.baseD * 0.59)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bedW * 0.24, L.baseH + 0.12 * S, -(L.baseD * 0.59)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristPivot, [0, -0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('tabletop_center', animGroup, [0, L.baseH + L.bedH - 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_gantry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(colGroupL, { name: 'col_gantry_col_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(colGroupR, { name: 'col_gantry_col_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeGroup, { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_robotic_arm', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}