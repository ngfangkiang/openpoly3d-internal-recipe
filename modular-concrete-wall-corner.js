// Asset: modular_concrete_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m Grid-Locked Precast Concrete L-Corner | 3-Tier Dado-Shaft-Cornice + Interior Gussets & Conduit
export const meta = {
    id: 'modular_concrete_wall_corner',
    name: 'Modular Concrete Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'industrial_corner'],
    sceneTags: ['concrete', 'wall', 'corner', 'modular', 'industrial', 'building', 'precast'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brutalist_grey', options: ['brutalist_grey', 'weathered_bunker', 'clean_precast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'steel_rail', options: ['flat_coping', 'steel_rail', 'security_barbed'] },
        hasUtilityConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Industrial Precast Corner', values: { colorway: 'brutalist_grey', accentColor: '', wallHeight: 3.0, topTrimStyle: 'steel_rail', hasUtilityConduit: true, nightMode: false } },
        compact_min: { label: 'Low Bare Concrete', values: { colorway: 'clean_precast', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_coping', hasUtilityConduit: false, nightMode: false } },
        grand_max: { label: 'Tall Security Perimeter', values: { colorway: 'weathered_bunker', accentColor: '', wallHeight: 3.4, topTrimStyle: 'security_barbed', hasUtilityConduit: true, nightMode: false } },
        night_or_state: { label: 'Night Beacon Corner', values: { colorway: 'brutalist_grey', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'security_barbed', hasUtilityConduit: true, nightMode: true } },
        alt_silhouette: { label: 'Clean Architectural Parapet', values: { colorway: 'clean_precast', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'flat_coping', hasUtilityConduit: true, nightMode: false } }
    },
    relatedAssets: ['modular_concrete_wall_straight', 'modular_concrete_wall_gate', 'modular_concrete_floor_slab', 'modular_concrete_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brutalist_grey', 'weathered_bunker', 'clean_precast'], 'brutalist_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_coping', 'steel_rail', 'security_barbed'], 'steel_rail');
    const hasUtilityConduit = options.hasUtilityConduit !== undefined ? Boolean(options.hasUtilityConduit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasUtilityConduit, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brutalist_grey: { concrete: '#8A9199', trim: '#636A73', steel: '#3B424C', hazard: '#D9A036', beacon: '#FF9E2C' },
        weathered_bunker: { concrete: '#787E78', trim: '#535954', steel: '#343A3D', hazard: '#C98A2B', beacon: '#FF9E2C' },
        clean_precast: { concrete: '#B4BAC2', trim: '#878E98', steel: '#4A5462', hazard: '#E0AC3A', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.brutalist_grey;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        copingH: 0.18,
        pierW: 0.38,
        pierD: 0.38,
        pierCenterX: 0.81,
        wingXW: 1.62,
        wingXCenterX: -0.19,
        wingZL: 0.81,
        wingZCenterZ: -0.595,
        wingZD: 0.32,
        shaftH: wallHeight - 0.44 - 0.18,
        railH: 0.46,
        wireH: 0.56
    });

    const matConcrete = makeMat('mat_conc_wall', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_conc_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_conc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHazard = makeMat('mat_conc_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.52, metalness: 0.14, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_conc_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matBeacon = makeMat('mat_conc_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_sector_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A30';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(16, 16, w - 32, 34);
        ctx.fillStyle = '#1E2228';
        for (let sx = -20; sx < w; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 16);
            ctx.lineTo(sx + 18, 16);
            ctx.lineTo(sx + 4, 50);
            ctx.lineTo(sx - 14, 50);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6EBF0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.62, w - 48);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PRECAST GRADE-A', w * 0.5, h * 0.85, w - 48);
    }, { width: 256, height: 192, roughness: 0.64, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brutalist_grey;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_conc_wall) matByName.mat_conc_wall.color.set(p.concrete);
        if (matByName.mat_conc_trim) matByName.mat_conc_trim.color.set(p.trim);
        if (matByName.mat_conc_steel) matByName.mat_conc_steel.color.set(p.steel);
        if (matByName.mat_conc_hazard) matByName.mat_conc_hazard.color.set(p.hazard);
        if (matByName.mat_conc_beacon) {
            matByName.mat_conc_beacon.color.set(b);
            setDayEmissive(matByName.mat_conc_beacon, b, 0.30);
            setNightEmissive(matByName.mat_conc_beacon, b, 1.55);
        }
    });

    // Primary Massing: Corner Pier + X-Wing + Z-Wing (strictly x in [-1.000, +1.000], z in [-1.000, +0.21])
    const pierCore = markNamedPart(makeMesh(
        'corner_pier_core',
        makeRoundedBox(L.pierW, L.wallH - L.copingH, L.pierD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    pierCore.position.set(L.pierCenterX, (L.wallH - L.copingH) * 0.5, 0);
    animGroup.add(pierCore);

    const pierDado = markNamedPart(makeMesh(
        'corner_pier_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(0.388, L.dadoH + 0.02, 0.416, 0.014, { segments: 1, smoothness: 2.5 })),
        matTrim
    ));
    pierDado.position.set(0.804, (L.dadoH + 0.02) * 0.5, 0);
    animGroup.add(pierDado);

    const pierCap = markNamedPart(makeMesh(
        'corner_pier_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.396, L.copingH + 0.036, 0.424, 0.016, { segments: 2, smoothness: 2.4 })),
        matTrim
    ));
    pierCap.position.set(0.800, L.wallH - L.copingH + (L.copingH + 0.036) * 0.5, 0);
    animGroup.add(pierCap);

    // X-Wing (flat mating face at x = -1.000, butts flush against corner pier at x = +0.620)
    const wingXDado = markNamedPart(makeMesh(
        'wing_x_dado',
        makeRoundedBox(L.wingXW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    wingXDado.position.set(L.wingXCenterX, L.dadoH * 0.5, 0);
    animGroup.add(wingXDado);

    const wingXShaft = markNamedPart(makeMesh(
        'wing_x_shaft',
        makeRoundedBox(L.wingXW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    wingXShaft.position.set(L.wingXCenterX, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(wingXShaft);

    const wingXCoping = markNamedPart(makeMesh(
        'wing_x_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wingXW, L.copingH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matTrim
    ));
    wingXCoping.position.set(L.wingXCenterX, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(wingXCoping);

    // Z-Wing (flat mating face at z = -1.000, butts flush against corner pier at z = -0.190, x <= 0.998)
    const wingZDado = markNamedPart(makeMesh(
        'wing_z_dado',
        makeRoundedBox(0.376, L.dadoH, L.wingZL, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matTrim
    ));
    wingZDado.position.set(L.pierCenterX, L.dadoH * 0.5, L.wingZCenterZ);
    animGroup.add(wingZDado);

    const wingZShaft = markNamedPart(makeMesh(
        'wing_z_shaft',
        makeRoundedBox(L.wingZD, L.shaftH, L.wingZL, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    wingZShaft.position.set(L.pierCenterX, L.dadoH + L.shaftH * 0.5, L.wingZCenterZ);
    animGroup.add(wingZShaft);

    const wingZCoping = markNamedPart(makeMesh(
        'wing_z_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(0.376, L.copingH, L.wingZL, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matTrim
    ));
    wingZCoping.position.set(L.pierCenterX, L.wallH - L.copingH * 0.5, L.wingZCenterZ);
    animGroup.add(wingZCoping);

    // Secondary: Recessed Architectural Formwork Bays (back plane proud of host wall by >= 0.008m)
    const bayH = L.shaftH * 0.72;
    const bayY = L.dadoH + L.shaftH * 0.52;
    const wingXBay = markNamedPart(makeMesh(
        'wing_x_recess_bay',
        makeRecessedPanel(1.24, bayH, 0.048, 0.075, 0.018, 0.008),
        matTrim
    ));
    wingXBay.position.set(L.wingXCenterX, bayY, L.wallD * 0.5 + 0.004);
    animGroup.add(wingXBay);

    const wingZBay = markNamedPart(makeMesh(
        'wing_z_recess_bay',
        makeRecessedPanel(0.044, bayH, 0.58, 0.068, 0.018, 0.008, { upAxis: '+x' }),
        matTrim
    ));
    wingZBay.position.set(L.pierCenterX + L.wingZD * 0.5 + 0.004, bayY, L.wingZCenterZ);
    animGroup.add(wingZBay);

    // Secondary: Outer Corner Steel Bumper Guards & Chunky Hex Bolts
    const bumperY = L.dadoH + 0.34;
    const bumperX = markNamedPart(makeMesh(
        'corner_bumper_x',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.56, 0.028, 0.006, 1, 2.6)),
        matHazard
    ));
    bumperX.position.set(0.81, bumperY, L.pierD * 0.5 + 0.010);
    animGroup.add(bumperX);

    const bumperZ = markNamedPart(makeMesh(
        'corner_bumper_z',
        bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.56, 0.14, 0.006, 1, 2.6)),
        matHazard
    ));
    bumperZ.position.set(L.pierCenterX + L.wingZD * 0.5 + 0.010, bumperY, -0.27);
    animGroup.add(bumperZ);

    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltOffsets = [[0.69, bumperY + 0.20], [0.93, bumperY + 0.20], [0.69, bumperY - 0.20], [0.93, bumperY - 0.20]];
    for (let i = 0; i < boltOffsets.length; i++) {
        const bolt = makeMesh(`bumper_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(boltOffsets[i][0], boltOffsets[i][1], L.pierD * 0.5 + 0.022);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Secondary (Back-3/4 Polish): Interior 90-Degree Steel Corner Gusset Brackets
    const gussetYs = [L.dadoH + 0.22, L.wallH - L.copingH - 0.26];
    const gussetXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.12, 0.028, 0.006, 1, 2.6));
    const gussetZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.12, 0.28, 0.006, 1, 2.6));
    for (let i = 0; i < gussetYs.length; i++) {
        const tag = i === 0 ? 'bot' : 'top';
        const gx = markNamedPart(makeMesh(`inner_gusset_${tag}_x`, gussetXGeo, matSteel));
        gx.position.set(0.48, gussetYs[i], -L.wallD * 0.5 - 0.008);
        const gz = markNamedPart(makeMesh(`inner_gusset_${tag}_z`, gussetZGeo, matSteel));
        gz.position.set(L.pierCenterX - L.wingZD * 0.5 - 0.008, gussetYs[i], -0.34);
        animGroup.add(gx, gz);
    }
    gussetXGeo.dispose();
    gussetZGeo.dispose();

    // Tertiary: Formwork Tie-Rod Cone Plugs (Front, Back & Side)
    const tieGeoZ = new THREE.CylinderGeometry(0.022, 0.026, 0.020, 8);
    tieGeoZ.rotateX(Math.PI * 0.5);
    const tieCoordsZ = [
        [-0.72, L.dadoH + 0.34, -L.wallD * 0.5 - 0.004],
        [0.18, L.dadoH + 0.34, -L.wallD * 0.5 - 0.004],
        [-0.72, L.wallH - L.copingH - 0.36, -L.wallD * 0.5 - 0.004],
        [0.18, L.wallH - L.copingH - 0.36, -L.wallD * 0.5 - 0.004]
    ];
    for (let i = 0; i < tieCoordsZ.length; i++) {
        const plug = makeMesh(`tie_plug_${i + 1}`, tieGeoZ, matSteel);
        plug.position.set(tieCoordsZ[i][0], tieCoordsZ[i][1], tieCoordsZ[i][2]);
        animGroup.add(plug);
    }
    tieGeoZ.dispose();

    const tieGeoX = new THREE.CylinderGeometry(0.022, 0.026, 0.020, 8);
    tieGeoX.rotateZ(Math.PI * 0.5);
    const tieCoordsX = [
        [L.pierCenterX - L.wingZD * 0.5 - 0.004, L.dadoH + 0.34, -0.74],
        [L.pierCenterX - L.wingZD * 0.5 - 0.004, L.wallH - L.copingH - 0.36, -0.74]
    ];
    for (let i = 0; i < tieCoordsX.length; i++) {
        const plug = makeMesh(`tie_plug_${i + 5}`, tieGeoX, matSteel);
        plug.position.set(tieCoordsX[i][0], tieCoordsX[i][1], tieCoordsX[i][2]);
        animGroup.add(plug);
    }
    tieGeoX.dispose();

    // Tertiary (Top-Down Polish): Roof Coping Drainage Scuppers
    const scupperX = makeMesh('scupper_drain_x', makeRoundedBox(0.14, 0.055, 0.09, 0.008, 1, 2.5), matSteel);
    scupperX.position.set(-0.56, L.wallH - 0.07, L.wallD * 0.5 + 0.026);
    const scupperZ = makeMesh('scupper_drain_z', makeRoundedBox(0.08, 0.055, 0.14, 0.008, 1, 2.5), matSteel);
    scupperZ.position.set(L.pierCenterX + L.wingZD * 0.5 + 0.010, L.wallH - 0.07, -0.62);
    animGroup.add(scupperX, scupperZ);

    // Surface Decal: Sector Stencil on X-Wing Front Bay
    mountSurfaceDecal('decal_sector_stencil_mesh', wingXBay, decalStencil, [0.46, 0.34], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0.24, -0.18], conformToSurface: 'auto'
    });

    // Structure Knob 1: Top Trim / Parapet Style
    const topY = L.wallH;
    if (topTrimStyle === 'steel_rail') {
        const postGeo = new THREE.CylinderGeometry(0.024, 0.026, L.railH, 8);
        const flangeGeo = makeRoundedBox(0.09, 0.022, 0.09, 0.006, 1, 2.6);
        const postCoords = [[-0.86, 0], [-0.04, 0], [0.80, 0], [0.80, -0.84]];
        for (let i = 0; i < postCoords.length; i++) {
            const p = markNamedPart(makeMesh(`rail_post_${i + 1}`, postGeo, matSteel));
            p.position.set(postCoords[i][0], topY + L.railH * 0.5 - 0.01, postCoords[i][1]);
            const f = makeMesh(`rail_flange_${i + 1}`, flangeGeo, matSteel);
            f.position.set(postCoords[i][0], topY + 0.011, postCoords[i][1]);
            animGroup.add(p, f);
        }
        postGeo.dispose();
        flangeGeo.dispose();

        for (const [ri, ry] of [[1, topY + L.railH * 0.48], [2, topY + L.railH - 0.02]]) {
            const railPts = [[-0.96, ry, 0], [0.80, ry, 0], [0.80, ry, -0.96]];
            const rail = markNamedPart(makeMesh(`top_rail_bar_${ri}`, makeTaperedTube(railPts, 0.020, 16, 8), matSteel));
            animGroup.add(rail);
        }
    } else if (topTrimStyle === 'security_barbed') {
        const armXs = [-0.84, -0.02, 0.78];
        for (let i = 0; i < armXs.length; i++) {
            makeStrutBetween(`barbed_arm_x_${i + 1}`, [armXs[i], topY - 0.02, 0], [armXs[i], topY + L.wireH, 0.22], 0.018, matSteel, { parent: animGroup });
        }
        makeStrutBetween('barbed_arm_z_1', [0.80, topY - 0.02, -0.86], [0.80, topY + L.wireH, -0.86], 0.018, matSteel, { parent: animGroup });
        makeStrutBetween('barbed_arm_z_brace', [0.80, topY + 0.04, -0.74], [0.80, topY + L.wireH * 0.65, -0.86], 0.012, matSteel, { parent: animGroup });

        for (let w = 0; w < 3; w++) {
            const frac = 0.38 + w * 0.28;
            const wy = topY + L.wireH * frac;
            const wz = 0.22 * frac;
            const wirePts = [[-0.96, wy, wz], [0.78, wy, wz], [0.80, wy, -0.96]];
            const wire = makeMesh(`security_wire_${w + 1}`, makeTaperedTube(wirePts, 0.007, 16, 6), matSteel);
            animGroup.add(wire);
        }
    }

    // Structure Knob 2: Utility Conduit Run + Corner Bulkhead Beacon Light
    if (hasUtilityConduit) {
        const pipeZ = -L.wallD * 0.5 - 0.028;
        const pipeX = L.pierCenterX - L.wingZD * 0.5 - 0.028;
        const conduitY = L.dadoH + L.shaftH * 0.68;
        const conduitPts = [
            [-0.96, conduitY, pipeZ],
            [pipeX, conduitY, pipeZ],
            [pipeX, conduitY, -0.96]
        ];
        const conduitRun = markNamedPart(makeMesh('inner_conduit_pipe', makeTaperedTube(conduitPts, 0.022, 16, 8), matSteel));
        animGroup.add(conduitRun);

        const dropPts = [
            [-0.58, conduitY, pipeZ],
            [-0.58, L.dadoH + 0.62, pipeZ]
        ];
        const conduitDrop = makeMesh('inner_conduit_drop', makeTaperedTube(dropPts, 0.018, 8, 8), matSteel);
        animGroup.add(conduitDrop);

        const jBox = markNamedPart(makeMesh('inner_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.28, 0.09, 0.012, 1, 2.5)), matSteel));
        jBox.position.set(-0.58, L.dadoH + 0.52, -L.wallD * 0.5 - 0.04);
        animGroup.add(jBox);

        const lampY = L.wallH - L.copingH - 0.32;
        const lampHousing = markNamedPart(makeMesh('corner_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.075, 0.016, 2, 2.5)), matSteel));
        lampHousing.position.set(0.81, lampY, L.pierD * 0.5 + 0.028);
        const lampCore = markNamedPart(makeMesh('corner_lamp_core', makeRoundedBox(0.10, 0.14, 0.040, 0.010, 1, 2.4), matBeacon, false));
        lampCore.position.set(0.81, lampY, L.pierD * 0.5 + 0.056);
        const lampLens = makeMesh('corner_lamp_lens', makeRoundedBox(0.12, 0.16, 0.032, 0.014, 1, 2.4), matGlass, false);
        lampLens.position.set(0.81, lampY, L.pierD * 0.5 + 0.068);
        animGroup.add(lampHousing, lampCore, lampLens);
    }

    // Standard Modular 2m Sockets & Dual L-Shaped Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wingXCenterX, 1.85, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_wing_x', type: 'box', parentNode: animGroup, center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, 0.21], layer: 'architecture' });
    addCollider({ name: 'col_wing_z', type: 'box', parentNode: animGroup, center: [L.pierCenterX, L.wallH * 0.5, L.wingZCenterZ], halfExtents: [0.20, L.wallH * 0.5, L.wingZL * 0.5], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}