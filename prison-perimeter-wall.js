// Asset: prison_perimeter_wall | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.000m seamless reinforced-concrete prison perimeter wall with 3-tier facade,
// concertina razor-wire / electric-fence crown, industrial floodlight, and 4-view detailing.

export const meta = {
    id: 'prison_perimeter_wall',
    name: 'Prison Perimeter Wall',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'security_barrier'],
    sceneTags: ['prison', 'wall', 'perimeter', 'modular', 'concrete', 'razor_wire', 'security', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'reinforced_concrete', options: ['reinforced_concrete', 'maximum_security', 'weathered_penitentiary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'razor_coil', options: ['razor_coil', 'electric_wires', 'plain_coping'] },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Maximum Razor Perimeter',
            values: { colorway: 'reinforced_concrete', accentColor: '', wallHeight: 3.0, topTrimStyle: 'razor_coil', hasSecurityLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Plain Concrete Wall',
            values: { colorway: 'reinforced_concrete', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plain_coping', hasSecurityLight: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Max-Sec Razor Wall',
            values: { colorway: 'maximum_security', accentColor: '', wallHeight: 3.6, topTrimStyle: 'razor_coil', hasSecurityLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Electric Fence',
            values: { colorway: 'maximum_security', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'electric_wires', hasSecurityLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered High-Voltage Wall',
            values: { colorway: 'weathered_penitentiary', accentColor: '#E8B931', wallHeight: 3.4, topTrimStyle: 'electric_wires', hasSecurityLight: false, nightMode: false }
        }
    },
    relatedAssets: ['prison_security_gate', 'prison_watchtower_corner', 'prison_cell_block_wall', 'prison_yard_floodlight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['reinforced_concrete', 'maximum_security', 'weathered_penitentiary'], 'reinforced_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['razor_coil', 'electric_wires', 'plain_coping'], 'razor_coil');
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSecurityLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        reinforced_concrete: {
            concrete: '#8A9199',
            concreteDark: '#646B73',
            coping: '#767E87',
            steel: '#9EA8B3',
            iron: '#363C44',
            hazard: '#E5A823',
            ceramic: '#DCE3EA',
            light: '#FFE7B3',
            beacon: '#FF4B3E'
        },
        maximum_security: {
            concrete: '#6F7680',
            concreteDark: '#4D535C',
            coping: '#5B626C',
            steel: '#AEB8C4',
            iron: '#2B3038',
            hazard: '#F0B429',
            ceramic: '#CFD9E2',
            light: '#FFCF7A',
            beacon: '#FF3B30'
        },
        weathered_penitentiary: {
            concrete: '#928B7E',
            concreteDark: '#6B6459',
            coping: '#7D766A',
            steel: '#8C9298',
            iron: '#3E3934',
            hazard: '#D99B26',
            ceramic: '#E2DCCF',
            light: '#FFE2A8',
            beacon: '#FF6B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.reinforced_concrete;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const dadoH = 0.44;
    const copingH = 0.20;
    const shaftH = wallHeight - dadoH - copingH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        copingH,
        shaftH,
        buttressX: 0.78,
        buttressW: 0.24,
        buttressD: 0.46,
        bayW: 1.14,
        bayD: 0.044,
        bayRecess: 0.022,
        rCoil: 0.155,
        rWire: 0.009,
        rPipe: 0.022,
        rInsulator: 0.026,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matConcreteDark = makeMat('mat_wall_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matCoping = makeMat('mat_wall_coping', 'stone_mineral', {
        color: pal.coping,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_wall_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_wall_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.44,
        metalness: 0.12
    });
    const matCeramic = makeMat('mat_wall_ceramic', 'glass_clear', {
        color: pal.ceramic,
        roughness: 0.16,
        metalness: 0.08
    });
    const matLight = makeMat('mat_wall_light_core', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_wall_beacon_core', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const decalWarningMat = makeCanvasDecal('decal_prison_warning', (ctx, w, h) => {
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(20, 20, w - 40, 72);
        ctx.fillStyle = '#F2B824';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED AREA', w * 0.5, 58, w - 64);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HIGH SECURITY', w * 0.5, 134, w - 64);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SECTOR 04 · DO NOT CLIMB', w * 0.5, 192, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    const decalStencilMat = makeCanvasDecal('decal_sector_stencil', (ctx, w, h) => {
        ctx.fillStyle = '#3B424A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8DEE6';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E5A823';
        ctx.fillRect(14, 14, w - 28, 36);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.62, w - 56);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.reinforced_concrete;
        const lHex = rHex(applied.accentColor, p.light);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.concrete);
        if (matByName.mat_wall_concrete_dark) matByName.mat_wall_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_wall_coping) matByName.mat_wall_coping.color.set(p.coping);
        if (matByName.mat_wall_steel) matByName.mat_wall_steel.color.set(p.steel);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_hazard) matByName.mat_wall_hazard.color.set(p.hazard);
        if (matByName.mat_wall_ceramic) matByName.mat_wall_ceramic.color.set(p.ceramic);
        if (matByName.mat_wall_light_core) {
            matByName.mat_wall_light_core.color.set(lHex);
            setDayEmissive(matByName.mat_wall_light_core, lHex, 0.25);
            setNightEmissive(matByName.mat_wall_light_core, lHex, 1.65);
        }
        if (matByName.mat_wall_beacon_core) {
            matByName.mat_wall_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_wall_beacon_core, bHex, 0.30);
            setNightEmissive(matByName.mat_wall_beacon_core, bHex, 1.50);
        }
    });

    // ---- 1. Primary 3-Tier Concrete Massing (Exact 2.000m flatAxes: ['x'] Mating) ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matConcreteDark));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const shaftMesh = markNamedPart(makeMesh('wall_core_shaft', shaftGeo, matConcrete));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const copingGeo = makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const copingMesh = markNamedPart(makeMesh('wall_top_coping', copingGeo, matCoping));
    copingMesh.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    // ---- 2. Secondary Massing: Tapered Buttresses, Sloped Footings & Recessed Precast Bays ----
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, L.shaftH, L.buttressD, 0.018, { segments: 2, smoothness: L.smoothness, taper: 0.90 }));
    const footProfile = [[0, -0.18], [0.13, -0.18], [0.13, -0.08], [0.03, 0.18], [0, 0.18]];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footProfile, L.buttressW - 0.02, 0.012, { axis: 'x', cornerRadius: 0.012 }));
    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.11, 0.024, 0.008, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.buttressX;
        const buttress = markNamedPart(makeMesh(`buttress_rib_${tag}`, buttressGeo, matConcreteDark));
        buttress.position.set(bx, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(buttress);

        const footF = makeMesh(`buttress_foot_f_${tag}`, footGeo, matCoping);
        footF.position.set(bx, L.dadoH + 0.16, L.wallD * 0.5 + 0.02);
        animGroup.add(footF);

        const footB = makeMesh(`buttress_foot_b_${tag}`, footGeo, matCoping);
        footB.position.set(bx, L.dadoH + 0.16, -(L.wallD * 0.5 + 0.02));
        footB.rotation.y = Math.PI;
        animGroup.add(footB);

        for (const [ai, ay] of [[1, L.dadoH + L.shaftH * 0.28], [2, L.dadoH + L.shaftH * 0.74]]) {
            const plateF = makeMesh(`buttress_anchor_f_${tag}_${ai}`, anchorGeo, matIron);
            plateF.position.set(bx, ay, L.buttressD * 0.5 - 0.004);
            animGroup.add(plateF);
        }
    }
    buttressGeo.dispose();
    footGeo.dispose();
    anchorGeo.dispose();

    const upperBayH = L.shaftH * 0.42;
    const lowerBayH = L.shaftH * 0.36;
    const upperBayY = L.dadoH + L.shaftH * 0.74;
    const lowerBayY = L.dadoH + L.shaftH * 0.24;

    const frontUpperBayGeo = makeRecessedPanel(L.bayW, upperBayH, L.bayD, 0.055, L.bayRecess, 0.010, { upAxis: '+z' });
    const frontUpperBay = markNamedPart(makeMesh('recess_bay_front_upper', frontUpperBayGeo, matCoping));
    frontUpperBay.position.set(0, upperBayY, L.wallD * 0.5 + 0.012);
    animGroup.add(frontUpperBay);
    frontUpperBayGeo.dispose();

    const frontLowerBayGeo = makeRecessedPanel(L.bayW, lowerBayH, L.bayD, 0.055, L.bayRecess, 0.010, { upAxis: '+z' });
    const frontLowerBay = markNamedPart(makeMesh('recess_bay_front_lower', frontLowerBayGeo, matCoping));
    frontLowerBay.position.set(0, lowerBayY, L.wallD * 0.5 + 0.012);
    animGroup.add(frontLowerBay);
    frontLowerBayGeo.dispose();

    const backBayH = L.shaftH * 0.76;
    const backBayGeo = makeRecessedPanel(L.bayW, backBayH, L.bayD, 0.060, L.bayRecess, 0.010, { upAxis: '-z' });
    const backBay = markNamedPart(makeMesh('recess_bay_back', backBayGeo, matCoping));
    backBay.position.set(0, L.dadoH + L.shaftH * 0.5, -(L.wallD * 0.5 + 0.012));
    animGroup.add(backBay);
    backBayGeo.dispose();

    // ---- 3. Tertiary Hardware: Horizontal Steel Tie Band, Bolts, Drainage Weep Scuppers ----
    const tieBandY = L.dadoH + L.shaftH * 0.48;
    const tieBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.095, 0.036, 0.008, 1, 2.6));
    const tieBand = markNamedPart(makeMesh('steel_tie_band_mid', tieBandGeo, matIron));
    tieBand.position.set(0, tieBandY, L.wallD * 0.5 + 0.014);
    animGroup.add(tieBand);
    tieBandGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltXs = [-0.58, -0.22, 0.22, 0.58];
    for (let i = 0; i < boltXs.length; i++) {
        const bolt = makeMesh(`tie_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(boltXs[i], tieBandY, L.wallD * 0.5 + 0.032);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const weepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.09, 0.044, 0.010, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const weep = makeMesh(`drain_weep_${tag}`, weepGeo, matIron);
        weep.position.set(sgn * 0.36, 0.22, L.wallD * 0.5 + 0.042);
        animGroup.add(weep);
    }
    weepGeo.dispose();

    // ---- 4. Back-3/4 Asymmetric Conduit Box, Pipe & Sector Stencil ----
    const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.32, 0.095, 0.014, 2, 2.4));
    const conduitBox = markNamedPart(makeMesh('back_conduit_box', conduitBoxGeo, matIron));
    conduitBox.position.set(-0.36, L.dadoH + L.shaftH * 0.42, -(L.wallD * 0.5 + 0.052));
    animGroup.add(conduitBox);
    conduitBoxGeo.dispose();

    const conduitPipePts = [
        [-0.36, L.dadoH + 0.06, -(L.wallD * 0.5 + 0.046)],
        [-0.36, L.wallH - L.copingH - 0.06, -(L.wallD * 0.5 + 0.046)]
    ];
    const conduitPipeGeo = makeTaperedTube(conduitPipePts, L.rPipe, lodSeg(12, 6), lodSeg(8, 6));
    const conduitPipe = markNamedPart(makeMesh('back_conduit_pipe', conduitPipeGeo, matSteel));
    animGroup.add(conduitPipe);
    conduitPipeGeo.dispose();

    const clampGeo = makeRoundedBox(0.088, 0.036, 0.052, 0.008, 1, 2.6);
    for (const [ci, cy] of [[1, L.dadoH + L.shaftH * 0.16], [2, L.dadoH + L.shaftH * 0.76]]) {
        const cMesh = makeMesh(`back_conduit_clamp_${ci}`, clampGeo, matIron);
        cMesh.position.set(-0.36, cy, -(L.wallD * 0.5 + 0.038));
        animGroup.add(cMesh);
    }
    clampGeo.dispose();

    // ---- 5. Front Security Warning Sign & Back Sector Stencil Plate (Canvas Decals) ----
    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.024, 0.008, 1, 2.5));
    const signPlate = markNamedPart(makeMesh('warning_sign_plate', signPlateGeo, matHazard));
    signPlate.position.set(0.14, upperBayY, L.wallD * 0.5 + 0.032);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    mountSurfaceDecal('decal_warning_sign', signPlate, decalWarningMat, [0.51, 0.245], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const stencilPlateGeo = makeRoundedBox(0.46, 0.23, 0.022, 0.006, 1, 2.5);
    const stencilPlate = markNamedPart(makeMesh('back_stencil_plate', stencilPlateGeo, matIron));
    stencilPlate.position.set(0.22, L.dadoH + L.shaftH * 0.56, -(L.wallD * 0.5 + 0.032));
    animGroup.add(stencilPlate);
    stencilPlateGeo.dispose();

    mountSurfaceDecal('decal_sector_stencil', stencilPlate, decalStencilMat, [0.42, 0.205], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 6. Structure Knob 1: Top Security Crown (`razor_coil` | `electric_wires` | `plain_coping`) ----
    const crownBaseY = L.wallH;
    const postXs = [-L.buttressX, 0.0, L.buttressX];
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.032, 0.16, 0.008, 1, 2.6));

    if (topTrimStyle === 'razor_coil') {
        const coilCenterY = crownBaseY + 0.26;
        const coilCenterZ = 0.04;
        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const bPlate = makeMesh(`outrigger_base_${i + 1}`, basePlateGeo, matIron);
            bPlate.position.set(px, crownBaseY + 0.008, 0);
            animGroup.add(bPlate);

            makeStrutBetween(
                `outrigger_stem_${i + 1}`,
                [px, crownBaseY - 0.02, 0],
                [px, crownBaseY + 0.15, 0.02],
                0.020,
                matIron,
                { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
            makeStrutBetween(
                `outrigger_fork_f_${i + 1}`,
                [px, crownBaseY + 0.14, 0.02],
                [px, crownBaseY + 0.36, 0.21],
                0.015,
                matIron,
                { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
            makeStrutBetween(
                `outrigger_fork_b_${i + 1}`,
                [px, crownBaseY + 0.14, 0.02],
                [px, crownBaseY + 0.34, -0.14],
                0.015,
                matIron,
                { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }

        const wireBarPtsA = [[-0.96, crownBaseY + 0.35, 0.20], [0.96, crownBaseY + 0.35, 0.20]];
        const wireBarPtsB = [[-0.96, crownBaseY + 0.33, -0.13], [0.96, crownBaseY + 0.33, -0.13]];
        const barGeoA = makeTaperedTube(wireBarPtsA, L.rWire, lodSeg(12, 6), lodSeg(6, 4));
        const barGeoB = makeTaperedTube(wireBarPtsB, L.rWire, lodSeg(12, 6), lodSeg(6, 4));
        animGroup.add(markNamedPart(makeMesh('razor_support_bar_f', barGeoA, matSteel)));
        animGroup.add(makeMesh('razor_support_bar_b', barGeoB, matSteel));
        barGeoA.dispose();
        barGeoB.dispose();

        const coilPts = [];
        const coilSamples = lodSeg(72, 40);
        const coilTurns = 7.5;
        for (let i = 0; i <= coilSamples; i++) {
            const t = i / coilSamples;
            const ang = t * Math.PI * 2 * coilTurns;
            const x = -0.94 + t * 1.88;
            const y = coilCenterY + Math.sin(ang) * L.rCoil;
            const z = coilCenterZ + Math.cos(ang) * L.rCoil;
            coilPts.push([x, y, z]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.011, lodSeg(76, 40), lodSeg(6, 4));
        const coilMesh = markNamedPart(makeMesh('razor_wire_coil', coilGeo, matSteel));
        animGroup.add(coilMesh);
        coilGeo.dispose();

        const clipGeo = makeRoundedBox(0.036, 0.016, 0.024, 0.004, 1, 2.4);
        for (let i = 0; i < 6; i++) {
            const cx = -0.75 + i * 0.30;
            const clip = makeMesh(`razor_barb_clip_${i + 1}`, clipGeo, matSteel);
            clip.position.set(cx, coilCenterY + L.rCoil, coilCenterZ);
            animGroup.add(clip);
        }
        clipGeo.dispose();
    } else if (topTrimStyle === 'electric_wires') {
        const insProfile = [
            [0, 0], [0.018, 0], [L.rInsulator, 0.012], [0.016, 0.024],
            [L.rInsulator, 0.036], [0.016, 0.048], [L.rInsulator, 0.060], [0.014, 0.070], [0, 0.070]
        ];
        const insGeo = makeLatheProfile(insProfile, lodSeg(10, 6));
        insGeo.rotateX(Math.PI * 0.5);

        const wireTiers = [
            [crownBaseY + 0.16, 0.04],
            [crownBaseY + 0.30, 0.08],
            [crownBaseY + 0.44, 0.12]
        ];

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const bPlate = makeMesh(`elec_post_base_${i + 1}`, basePlateGeo, matIron);
            bPlate.position.set(px, crownBaseY + 0.008, 0);
            animGroup.add(bPlate);

            makeStrutBetween(
                `elec_post_${i + 1}`,
                [px, crownBaseY - 0.02, 0],
                [px, crownBaseY + 0.49, 0.12],
                0.020,
                matIron,
                { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
            );

            for (let t = 0; t < wireTiers.length; t++) {
                const ins = makeMesh(`elec_insulator_${i + 1}_${t + 1}`, insGeo, matCeramic);
                ins.position.set(px, wireTiers[t][0], wireTiers[t][1] + 0.015);
                animGroup.add(ins);
            }
        }
        insGeo.dispose();

        for (let t = 0; t < wireTiers.length; t++) {
            const wy = wireTiers[t][0];
            const wz = wireTiers[t][1] + 0.055;
            const wGeo = makeTaperedTube([[-0.96, wy, wz], [0.96, wy, wz]], L.rWire, lodSeg(12, 6), lodSeg(6, 4));
            animGroup.add(markNamedPart(makeMesh(`elec_tension_wire_${t + 1}`, wGeo, matSteel)));
            wGeo.dispose();
        }

        const hvBeaconGeo = makeRoundedBox(0.075, 0.068, 0.075, 0.016, 2, 2.4);
        const hvBeacon = markNamedPart(makeMesh('elec_status_beacon', hvBeaconGeo, matBeacon, false));
        hvBeacon.position.set(0, crownBaseY + 0.51, 0.12);
        animGroup.add(hvBeacon);
        hvBeaconGeo.dispose();
    } else {
        const ridgeProfile = [[-0.18, 0], [0.18, 0], [0.09, 0.11], [-0.09, 0.11]];
        const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgeProfile, 1.988, 0.012, { axis: 'x', cornerRadius: 0.012 }));
        const ridgeMesh = markNamedPart(makeMesh('coping_ridge_cap', ridgeGeo, matConcreteDark));
        ridgeMesh.position.set(0, crownBaseY - 0.01, 0);
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();

        const rollerGeo = makeTaperedTube([[-0.88, crownBaseY + 0.145, 0], [0.88, crownBaseY + 0.145, 0]], 0.036, lodSeg(14, 8), lodSeg(10, 6));
        const rollerMesh = markNamedPart(makeMesh('anti_climb_roller', rollerGeo, matSteel));
        animGroup.add(rollerMesh);
        rollerGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `roller_bracket_${tag}`,
                [sgn * 0.84, crownBaseY + 0.04, 0],
                [sgn * 0.84, crownBaseY + 0.145, 0],
                0.022,
                matIron,
                { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }
    }
    basePlateGeo.dispose();

    // ---- 7. Structure Knob 2: Asymmetric Gooseneck Security Floodlight & Status Pod ----
    if (hasSecurityLight) {
        const lampX = -L.buttressX;
        const lampY = L.wallH - L.copingH - 0.12;
        const lampBaseZ = L.buttressD * 0.5;

        const mountFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.038, 0.010, 1, 2.5));
        const mountFlange = markNamedPart(makeMesh('light_mount_flange', mountFlangeGeo, matIron));
        mountFlange.position.set(lampX, lampY, lampBaseZ + 0.008);
        animGroup.add(mountFlange);
        mountFlangeGeo.dispose();

        const armPts = [
            [lampX, lampY, lampBaseZ - 0.01],
            [lampX, lampY + 0.08, lampBaseZ + 0.16],
            [lampX, lampY + 0.06, lampBaseZ + 0.28],
            [lampX, lampY - 0.04, lampBaseZ + 0.34]
        ];
        const armGeo = makeTaperedTube(armPts, 0.020, lodSeg(14, 8), lodSeg(8, 6));
        const armMesh = markNamedPart(makeMesh('light_gooseneck_arm', armGeo, matIron));
        animGroup.add(armMesh);
        armGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, 0.16, 0.020, 2, 2.4));
        const hoodMesh = markNamedPart(makeMesh('light_flood_hood', hoodGeo, matIron));
        hoodMesh.position.set(lampX, lampY - 0.08, lampBaseZ + 0.34);
        hoodMesh.rotation.x = 0.42;
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.19, 0.032, 0.12, 0.008, 1, 2.5);
        const lensMesh = markNamedPart(makeMesh('light_lens_core', lensGeo, matLight, false));
        lensMesh.position.set(lampX, lampY - 0.142, lampBaseZ + 0.366);
        lensMesh.rotation.x = 0.42;
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const podX = L.buttressX;
        const podY = L.wallH - L.copingH - 0.18;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.16, 0.085, 0.014, 2, 2.4));
        const podMesh = markNamedPart(makeMesh('security_beacon_pod', podGeo, matIron));
        podMesh.position.set(podX, podY, lampBaseZ + 0.026);
        animGroup.add(podMesh);
        podGeo.dispose();

        const beaconLensGeo = makeRoundedBox(0.064, 0.054, 0.038, 0.012, 1, 2.4);
        const beaconLens = markNamedPart(makeMesh('security_beacon_lens', beaconLensGeo, matBeacon, false));
        beaconLens.position.set(podX, podY + 0.02, lampBaseZ + 0.064);
        animGroup.add(beaconLens);
        beaconLensGeo.dispose();
    }

    // ---- 8. Modular 2m Snap Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + L.shaftH * 0.55, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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