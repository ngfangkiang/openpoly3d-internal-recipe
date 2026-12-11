// Asset: prison_razor_fence | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked high-security perimeter fence with concrete plinth, welded mesh, Y-outrigger arms,
// sculpted concertina razor coils, and optional asymmetric strobe beacon & hazard signage.

export const meta = {
    id: 'prison_razor_fence',
    name: 'Prison Razor Fence',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_wall'],
    sceneTags: ['prison', 'fence', 'razor_wire', 'security', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'penitentiary_gray', options: ['penitentiary_gray', 'rusted_quarantine', 'tactical_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        razorCoilDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Maximum Security Perimeter',
            values: { colorway: 'penitentiary_gray', accentColor: '', wallHeight: 3.0, razorCoilDensity: 2, hasSecurityLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Single-Coil Fence',
            values: { colorway: 'penitentiary_gray', accentColor: '', wallHeight: 2.6, razorCoilDensity: 1, hasSecurityLight: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Triple-Coil Lockdown',
            values: { colorway: 'tactical_dark', accentColor: '', wallHeight: 3.4, razorCoilDensity: 3, hasSecurityLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Alarm Lockdown',
            values: { colorway: 'tactical_dark', accentColor: '#FF3B30', wallHeight: 3.0, razorCoilDensity: 3, hasSecurityLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rusted Quarantine Fence',
            values: { colorway: 'rusted_quarantine', accentColor: '#FF9E2C', wallHeight: 3.2, razorCoilDensity: 2, hasSecurityLight: false, nightMode: false }
        }
    },
    relatedAssets: ['prison_watchtower', 'prison_security_gate', 'prison_cell_door', 'prison_floodlight_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['penitentiary_gray', 'rusted_quarantine', 'tactical_dark'], 'penitentiary_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const razorCoilDensity = clampInt(options.razorCoilDensity, 1, 3, 2);
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, razorCoilDensity, hasSecurityLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        penitentiary_gray: {
            concrete: '#7D848C',
            concreteTrim: '#5C636B',
            steel: '#5A636E',
            meshIron: '#3A414A',
            razor: '#C8D2DC',
            hazard: '#E5B22A',
            beacon: '#FF5A2C',
            glass: '#FFA88C'
        },
        rusted_quarantine: {
            concrete: '#7A766E',
            concreteTrim: '#58544D',
            steel: '#6E5040',
            meshIron: '#47362E',
            razor: '#B2AAA0',
            hazard: '#D98E2B',
            beacon: '#FF9E2C',
            glass: '#FFD08A'
        },
        tactical_dark: {
            concrete: '#5E646C',
            concreteTrim: '#42474F',
            steel: '#3C434D',
            meshIron: '#282E36',
            razor: '#BAC6D4',
            hazard: '#E8B828',
            beacon: '#FF3B30',
            glass: '#FF8A80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.penitentiary_gray;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        totalH: wallHeight,
        curbH: 0.42,
        curbCapH: 0.06,
        curbD: 0.34,
        curbCapD: 0.38,
        postX: 0.88,
        postW: 0.11,
        postD: 0.11,
        postBaseY: 0.48,
        armRiseY: 0.46,
        armSpreadZ: 0.28,
        postTopY: wallHeight - 0.52,
        railBotY: 0.64,
        railTopY: wallHeight - 0.62,
        railMidY: 0.64 + (wallHeight - 1.26) * 0.5,
        railH: 0.064,
        railD: 0.062,
        rBar: 0.011,
        rCoil: 0.155,
        rWire: 0.008,
        rBolt: 0.015,
        rBeacon: 0.062,
        coilSpanHalfX: 0.965,
        razorCoilDensity,
        hasSecurityLight
    });

    const matConcrete = makeMat('mat_fence_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matConcreteTrim = makeMat('mat_fence_concrete_trim', 'stone_mineral', {
        color: pal.concreteTrim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_fence_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.46,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matMeshIron = makeMat('mat_fence_mesh_iron', 'secondary_trim', {
        color: pal.meshIron,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matRazor = makeMat('mat_fence_razor', 'metal_hardware', {
        color: pal.razor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matHazard = makeMat('mat_fence_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.52,
        metalness: 0.12
    });
    const matBeaconGlass = makeMat('mat_fence_beacon_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.62,
        depthWrite: false
    });
    const matBeaconCore = makeMat('mat_fence_beacon_core', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const decalWarningMat = makeCanvasDecal('decal_fence_warning', (ctx, w, h) => {
        ctx.fillStyle = '#E8B828';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 28, 34);
            ctx.lineTo(sx - 28, 34);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 34);
            ctx.lineTo(sx + stripeW, h - 34);
            ctx.lineTo(sx + stripeW - 28, h);
            ctx.lineTo(sx - 28, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(20, 44, w - 40, h - 88);
        ctx.strokeStyle = '#E8B828';
        ctx.lineWidth = 6;
        ctx.strokeRect(26, 50, w - 52, h - 100);
        ctx.fillStyle = '#F2C12E';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED', w * 0.5, h * 0.42, w - 76);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('RAZOR WIRE ZONE', w * 0.5, h * 0.65, w - 76);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.08, transparent: false });

    const decalSectorMat = makeCanvasDecal('decal_fence_sector', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA4AE';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.penitentiary_gray;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fence_concrete) matByName.mat_fence_concrete.color.set(p.concrete);
        if (matByName.mat_fence_concrete_trim) matByName.mat_fence_concrete_trim.color.set(p.concreteTrim);
        if (matByName.mat_fence_steel) matByName.mat_fence_steel.color.set(p.steel);
        if (matByName.mat_fence_mesh_iron) matByName.mat_fence_mesh_iron.color.set(p.meshIron);
        if (matByName.mat_fence_razor) matByName.mat_fence_razor.color.set(p.razor);
        if (matByName.mat_fence_hazard) matByName.mat_fence_hazard.color.set(p.hazard);
        if (matByName.mat_fence_beacon_glass) matByName.mat_fence_beacon_glass.color.set(p.glass);
        if (matByName.mat_fence_beacon_core) {
            matByName.mat_fence_beacon_core.color.set(b);
            setDayEmissive(matByName.mat_fence_beacon_core, b, 0.28);
            setNightEmissive(matByName.mat_fence_beacon_core, b, 1.85);
        }
    });

    // 1. Concrete Foundation Plinth & Stepped Curb Cap (Exact 2.000m flush X mating)
    const plinth = markNamedPart(makeMesh(
        'fence_concrete_plinth',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    plinth.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(plinth);

    const curbCap = markNamedPart(makeMesh(
        'fence_curb_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.curbCapH, L.curbCapD, 0.012, 2, 2.5)),
        matConcreteTrim
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5, 0);
    animGroup.add(curbCap);

    // Concrete reinforcement bumper blocks (front + back for 4-view & anti-tiling detail)
    const bumperGeo = makeRoundedBox(0.28, 0.16, 0.036, 0.010, 1, 2.4);
    const bumperCoords = [
        [-0.46, 0.21, L.curbD * 0.5 + 0.012],
        [0.42, 0.21, L.curbD * 0.5 + 0.012],
        [-0.38, 0.21, -(L.curbD * 0.5 + 0.012)],
        [0.48, 0.21, -(L.curbD * 0.5 + 0.012)]
    ];
    for (let i = 0; i < bumperCoords.length; i++) {
        const b = makeMesh(`curb_bumper_${i + 1}`, bumperGeo, matConcreteTrim);
        b.position.set(bumperCoords[i][0], bumperCoords[i][1], bumperCoords[i][2]);
        animGroup.add(b);
    }
    bumperGeo.dispose();

    // Back-face sector stencil plate on concrete plinth
    const backPlate = markNamedPart(makeMesh(
        'fence_sector_plate_back',
        makeRoundedBox(0.32, 0.15, 0.022, 0.006, 1, 2.4),
        matMeshIron
    ));
    backPlate.position.set(0.04, 0.22, -(L.curbD * 0.5 + 0.010));
    animGroup.add(backPlate);
    mountSurfaceDecal('decal_sector_back', backPlate, decalSectorMat, [0.28, 0.12], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 2. Heavy Steel Posts, Baseplates, Anchor Bolts & Gusset Flanges (inboard at x = ±0.88m)
    const postH = L.postTopY - L.postBaseY + 0.02;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 2, 2.5));
    const flangeGeo = makeRoundedBox(0.036, postH - 0.10, L.postD + 0.038, 0.008, 1, 2.4);
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.034, 0.24, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    const collarGeo = makeRoundedBox(L.postW + 0.032, 0.082, L.postD + 0.032, 0.010, 1, 2.5);
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026, 0.042, L.postD + 0.026, 0.010, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const basePlate = markNamedPart(makeMesh(`fence_baseplate_${tag}`, basePlateGeo, matMeshIron));
        basePlate.position.set(px, L.postBaseY + 0.008, 0);
        animGroup.add(basePlate);

        for (const [bx, bz] of [[-0.068, -0.082], [0.068, -0.082], [-0.068, 0.082], [0.068, 0.082]]) {
            const bolt = makeMesh(`base_bolt_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matRazor);
            bolt.position.set(px + bx, L.postBaseY + 0.028, bz);
            animGroup.add(bolt);
        }

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matSteel));
        post.position.set(px, L.postBaseY + postH * 0.5 - 0.01, 0);
        animGroup.add(post);

        const flange = makeMesh(`post_flange_${tag}`, flangeGeo, matMeshIron);
        flange.position.set(px, L.postBaseY + postH * 0.5, 0);
        animGroup.add(flange);

        const cap = makeMesh(`post_cap_${tag}`, postCapGeo, matMeshIron);
        cap.position.set(px, L.postTopY + 0.012, 0);
        animGroup.add(cap);

        for (const [ri, ry] of [[1, L.railBotY], [2, L.railMidY], [3, L.railTopY]]) {
            const collar = makeMesh(`rail_collar_${tag}_${ri}`, collarGeo, matMeshIron);
            collar.position.set(px, ry, 0);
            animGroup.add(collar);
        }
    }
    postGeo.dispose();
    flangeGeo.dispose();
    basePlateGeo.dispose();
    boltGeo.dispose();
    collarGeo.dispose();
    postCapGeo.dispose();

    // 3. Continuous Horizontal Structural Rails (Exact 2.000m flush X mating)
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const [rName, ry] of [['fence_rail_bot', L.railBotY], ['fence_rail_mid', L.railMidY], ['fence_rail_top', L.railTopY]]) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matSteel));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 4. High-Security Welded Mesh Panel (Vertical Pickets + Offset Horizontal Wires + Rear Cross-Braces)
    const barCount = 13;
    const barSpanH = L.railTopY - L.railBotY + 0.03;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barSpanH, 6);
    for (let i = 0; i < barCount; i++) {
        const t = i / (barCount - 1);
        const bx = -0.75 + t * 1.50;
        const bar = makeMesh(`mesh_picket_${i + 1}`, barGeo, matMeshIron);
        bar.position.set(bx, (L.railTopY + L.railBotY) * 0.5, 0);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const crossWireCount = 6;
    const crossWireGeo = makeRoundedBox(L.postX * 2 - L.postW + 0.04, 0.016, 0.016, 0.004, 1, 2.4);
    for (let i = 0; i < crossWireCount; i++) {
        const frac = (i + 1) / (crossWireCount + 1);
        const wy = L.railBotY + frac * (L.railTopY - L.railBotY);
        if (Math.abs(wy - L.railMidY) < 0.08) continue;
        const wire = makeMesh(`mesh_cross_wire_${i + 1}`, crossWireGeo, matMeshIron);
        wire.position.set(0, wy, 0.018);
        animGroup.add(wire);
    }
    crossWireGeo.dispose();

    // Rear diagonal tension X-braces (adds structural realism and back_34 detail)
    makeStrutBetween(
        'rear_brace_a',
        [-L.postX + 0.03, L.railBotY + 0.02, -0.044],
        [L.postX - 0.03, L.railTopY - 0.02, -0.044],
        0.014,
        matSteel,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'rear_brace_b',
        [L.postX - 0.03, L.railBotY + 0.02, -0.044],
        [-L.postX + 0.03, L.railTopY - 0.02, -0.044],
        0.014,
        matSteel,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
    );

    // 5. Y-Outrigger Security Arms & Continuous 2.000m Tension Strands
    const armTipY = L.postTopY + L.armRiseY;
    const armTipCapGeo = makeRoundedBox(0.046, 0.046, 0.046, 0.010, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            makeStrutBetween(
                `outrigger_arm_${tag}_${zTag}`,
                [px, L.postTopY - 0.01, 0],
                [px, armTipY, zSgn * L.armSpreadZ],
                [0.028, 0.022],
                matSteel,
                { embed: 0.022, radialSeg: 6, parent: animGroup }
            );
            const tipCap = makeMesh(`outrigger_tip_${tag}_${zTag}`, armTipCapGeo, matMeshIron);
            tipCap.position.set(px, armTipY, zSgn * L.armSpreadZ);
            animGroup.add(tipCap);
        }
    }
    armTipCapGeo.dispose();

    // Tension wires spanning exact 2.000m across outrigger tips & mid-cradle
    const tensionWireGeo = makeRoundedBox(L.wallW, L.rWire * 2, L.rWire * 2, 0.002, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const wireCoords = [
        [armTipY - 0.02, L.armSpreadZ],
        [armTipY - 0.02, -L.armSpreadZ],
        [L.postTopY + L.armRiseY * 0.52, L.armSpreadZ * 0.52],
        [L.postTopY + L.armRiseY * 0.52, -L.armSpreadZ * 0.52]
    ];
    for (let i = 0; i < wireCoords.length; i++) {
        const tw = makeMesh(`tension_wire_${i + 1}`, tensionWireGeo, matRazor);
        tw.position.set(0, wireCoords[i][0], wireCoords[i][1]);
        animGroup.add(tw);
    }
    tensionWireGeo.dispose();

    // 6. Sculpted Concertina Razor Coils & Chunky Razor Barbs (1..3 coils via razorCoilDensity)
    const coilConfigs = L.razorCoilDensity === 1
        ? [{ name: 'center', y: L.postTopY + 0.25, z: 0.0, r: L.rCoil * 1.15, turns: 6.5, phase: 0.0 }]
        : L.razorCoilDensity === 2
            ? [
                { name: 'front', y: L.postTopY + 0.26, z: 0.135, r: L.rCoil, turns: 6.5, phase: 0.0 },
                { name: 'back', y: L.postTopY + 0.26, z: -0.135, r: L.rCoil, turns: 6.5, phase: Math.PI }
            ]
            : [
                { name: 'front', y: L.postTopY + 0.23, z: 0.145, r: L.rCoil * 0.94, turns: 6.5, phase: 0.0 },
                { name: 'back', y: L.postTopY + 0.23, z: -0.145, r: L.rCoil * 0.94, turns: 6.5, phase: Math.PI },
                { name: 'crown', y: L.postTopY + 0.39, z: 0.0, r: L.rCoil * 0.92, turns: 6.0, phase: Math.PI * 0.5 }
            ];

    const barbPts = [
        [-0.026, 0.0],
        [-0.008, 0.018],
        [0.008, 0.018],
        [0.026, 0.0],
        [0.008, -0.018],
        [-0.008, -0.018]
    ];
    const barbGeo = makeFaceted(makeBeveledExtrude(barbPts, 0.008, 0.002, { axis: 'z', cornerRadius: 0.001 }));
    const helixSamples = lodSeg(52, 28);
    const coilTubularSeg = lodSeg(56, 30);

    for (let ci = 0; ci < coilConfigs.length; ci++) {
        const cfg = coilConfigs[ci];
        const pts = [];
        for (let si = 0; si <= helixSamples; si++) {
            const u = si / helixSamples;
            const x = -L.coilSpanHalfX + u * (L.coilSpanHalfX * 2);
            const ang = cfg.phase + u * cfg.turns * Math.PI * 2;
            const y = cfg.y + Math.sin(ang) * cfg.r;
            const z = cfg.z + Math.cos(ang) * cfg.r;
            pts.push([x, y, z]);
        }
        const coilGeo = makeTaperedTube(pts, 0.010, coilTubularSeg, 6, {
            profile: 'ribbon',
            aspect: 1.8,
            normalHint: [0, 1, 0]
        });
        const coilMesh = markNamedPart(makeMesh(`razor_coil_${cfg.name}`, coilGeo, matRazor));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        // Stylized diamond razor barbs mounted along outer helical crests
        const barbCount = 10;
        for (let bi = 0; bi < barbCount; bi++) {
            const bu = (bi + 0.5) / barbCount;
            const bx = -L.coilSpanHalfX + bu * (L.coilSpanHalfX * 2);
            const bang = cfg.phase + bu * cfg.turns * Math.PI * 2;
            const by = cfg.y + Math.sin(bang) * (cfg.r + 0.004);
            const bz = cfg.z + Math.cos(bang) * (cfg.r + 0.004);
            const barb = makeMesh(`razor_barb_${cfg.name}_${bi + 1}`, barbGeo, matRazor, false);
            barb.position.set(bx, by, bz);
            barb.rotation.set(bang, 0.35, 0.25);
            animGroup.add(barb);
        }
    }
    barbGeo.dispose();

    // 7. Asymmetric Security Hardware: Hazard Sign, Junction Box, Conduit & Strobe Beacon
    if (L.hasSecurityLight) {
        // Front warning sign plate mounted asymmetrically on mid-rail
        const signPlate = markNamedPart(makeMesh(
            'fence_warning_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.30, 0.024, 0.008, 1, 2.5)),
            matHazard
        ));
        signPlate.position.set(-0.22, L.railMidY + 0.04, L.railD * 0.5 + 0.022);
        animGroup.add(signPlate);
        mountSurfaceDecal('decal_warning_front', signPlate, decalWarningMat, [0.53, 0.26], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const signClampGeo = makeRoundedBox(0.036, 0.32, 0.034, 0.005, 1, 2.4);
        for (const cx of [-0.42, -0.02]) {
            const clampMesh = makeMesh(`sign_clamp_${cx < -0.2 ? 'r' : 'l'}`, signClampGeo, matMeshIron);
            clampMesh.position.set(cx, L.railMidY + 0.04, L.railD * 0.5 + 0.004);
            animGroup.add(clampMesh);
        }
        signClampGeo.dispose();

        // Electrical junction box mounted on left post (+X side, facing +Z)
        const jbox = markNamedPart(makeMesh(
            'security_junction_box',
            makeRecessedPanel(0.20, 0.26, 0.12, 0.026, 0.028, 0.008, { face: '+z' }),
            matMeshIron
        ));
        jbox.position.set(L.postX - 0.14, L.railMidY - 0.18, 0.055);
        animGroup.add(jbox);

        // Status LED diode on junction box
        const jboxLed = makeMesh('jbox_status_led', new THREE.SphereGeometry(0.015, 8, 6), matBeaconCore, false);
        jboxLed.position.set(L.postX - 0.08, L.railMidY - 0.11, 0.116);
        animGroup.add(jboxLed);

        // Steel conduit snaking from junction box up the left post to the beacon bracket
        const conduitPts = [
            [L.postX - 0.14, L.railMidY - 0.05, 0.055],
            [L.postX - 0.08, L.railMidY + 0.18, 0.068],
            [L.postX - 0.06, L.railTopY - 0.06, 0.068],
            [L.postX - 0.06, L.postTopY + 0.08, 0.12],
            [L.postX - 0.06, L.postTopY + 0.18, 0.24]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.014, 18, 6, { profile: 'round' });
        const conduitMesh = markNamedPart(makeMesh('security_conduit', conduitGeo, matSteel));
        animGroup.add(conduitMesh);
        conduitGeo.dispose();

        // Armored Strobe Beacon Assembly mounted on front-left outrigger bracket
        const bx = L.postX - 0.06;
        const by = L.postTopY + 0.20;
        const bz = 0.26;

        makeStrutBetween(
            'beacon_mount_bracket',
            [L.postX, L.postTopY - 0.02, 0.02],
            [bx, by - 0.02, bz],
            0.020,
            matMeshIron,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const beaconBaseGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.074, 0.0],
            [0.078, 0.018],
            [0.068, 0.048],
            [0.0, 0.048]
        ], 12);
        const beaconBase = markNamedPart(makeMesh('security_beacon_base', beaconBaseGeo, matMeshIron));
        beaconBase.position.set(bx, by - 0.036, bz);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconCoreGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.034, 0.008],
            [0.038, 0.052],
            [0.024, 0.082],
            [0.0, 0.092]
        ], 10);
        const beaconCore = markNamedPart(makeMesh('security_beacon_core', beaconCoreGeo, matBeaconCore, false));
        beaconCore.position.set(bx, by + 0.012, bz);
        animGroup.add(beaconCore);
        beaconCoreGeo.dispose();

        const beaconGlassGeo = makeLatheProfile([
            [0.0, 0.0],
            [L.rBeacon, 0.006],
            [L.rBeacon, 0.078],
            [L.rBeacon * 0.72, 0.118],
            [0.0, 0.132]
        ], 14);
        const beaconGlass = markNamedPart(makeMesh('security_beacon_glass', beaconGlassGeo, matBeaconGlass, false));
        beaconGlass.position.set(bx, by + 0.008, bz);
        animGroup.add(beaconGlass);
        beaconGlassGeo.dispose();

        const beaconCrown = makeMesh('security_beacon_crown', makeRoundedBox(0.088, 0.018, 0.088, 0.006, 1, 2.4), matHazard);
        beaconCrown.position.set(bx, by + 0.142, bz);
        animGroup.add(beaconCrown);
    }

    // Standard Modular 2m Snap Sockets + Wall Mount + Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.22, L.railMidY, L.railD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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