// Asset: modular_warehouse_bay_wall | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial warehouse loading bay wall with twin hinged steel doors, recessed vestibule, and caged bay light.
export const meta = {
    id: 'modular_warehouse_bay_wall',
    name: 'Modular Warehouse Bay Wall',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'industrial_bay'],
    sceneTags: ['warehouse', 'logistics', 'industrial', 'wall', 'modular', 'bay', 'door'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'safety_amber', 'cold_storage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasBayLight: { type: 'boolean', group: 'structure', default: true },
        hasDockBumpers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Loading Bay', values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.0, hasBayLight: true, hasDockBumpers: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 2.6, hasBayLight: false, hasDockBumpers: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Safety Bay', values: { colorway: 'safety_amber', accentColor: '', wallHeight: 3.4, hasBayLight: true, hasDockBumpers: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Bay', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', wallHeight: 3.0, hasBayLight: true, hasDockBumpers: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Cold Storage Bay', values: { colorway: 'cold_storage', accentColor: '#00E5FF', wallHeight: 3.2, hasBayLight: false, hasDockBumpers: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_warehouse_pallet_rack', 'industrial_forklift_truck', 'warehouse_cargo_pallet_stack', 'modular_warehouse_corner_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'safety_amber', 'cold_storage'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasBayLight = options.hasBayLight !== undefined ? Boolean(options.hasBayLight) : true;
    const hasDockBumpers = options.hasDockBumpers !== undefined ? Boolean(options.hasDockBumpers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasBayLight, hasDockBumpers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_slate: { wall: '#5D6672', concrete: '#7D848C', steel: '#39404A', door: '#4A5564', hazard: '#E5A924', rubber: '#262A30', beacon: '#FF9E2C' },
        safety_amber: { wall: '#666E76', concrete: '#868A8E', steel: '#343A42', door: '#C87E28', hazard: '#F0B429', rubber: '#23272D', beacon: '#FF9E2C' },
        cold_storage: { wall: '#B8C4CE', concrete: '#8A959E', steel: '#465464', door: '#3A6B94', hazard: '#2F88D8', rubber: '#2A323B', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.54,
        corniceH: 0.20,
        doorW: 1.12,
        doorH: 1.96,
        sidePierW: 0.44,
        leafW: 0.515,
        leafH: 1.90,
        leafD: 0.056,
        headerH: wallHeight - 0.20 - 1.96
    });

    const smooth = roleProfile.smoothness || 2.5;
    const weath = roleProfile.weatheringPreset || 'subtle';

    const matConcrete = makeMat('mat_wh_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: weath, aoYRange: [0, L.wallH]
    });
    const matWall = makeMat('mat_wh_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52,
        microTexture: true, microKind: 'panel_lines', weathering: weath, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_wh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: weath, aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_wh_door', 'primary_surface', {
        color: pal.door, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.64,
        microTexture: true, microKind: 'panel_lines', weathering: weath
    });
    const matHazard = makeMat('mat_wh_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.14, weathering: weath, aoYRange: [0, L.wallH]
    });
    const matRubber = makeMat('mat_wh_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_wh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matBeacon = makeMat('mat_wh_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const decalHeaderMat = makeCanvasDecal('decal_bay_header_mat', (ctx, w, h) => {
        ctx.fillStyle = '#242A32';
        ctx.fillRect(0, 0, w, h);
        const stripeH = Math.round(h * 0.20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, stripeH);
        ctx.fillRect(0, h - stripeH, w, stripeH);
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0); ctx.lineTo(sx + 20, 0); ctx.lineTo(sx + 4, stripeH); ctx.lineTo(sx - 16, stripeH);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - stripeH); ctx.lineTo(sx + 20, h - stripeH); ctx.lineTo(sx + 4, h); ctx.lineTo(sx - 16, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 04  ·  LOADING', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08 });

    const decalSignMat = makeCanvasDecal('decal_safety_sign_mat', (ctx, w, h) => {
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(20, 20, w - 40, Math.round(h * 0.34));
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.25, w * 0.80);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('KEEP BAY CLEAR', w * 0.5, h * 0.64, w * 0.82);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('MAX LOAD 2500 KG', w * 0.5, h * 0.83, w * 0.82);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_wh_wall) matByName.mat_wh_wall.color.set(p.wall);
        if (matByName.mat_wh_concrete) matByName.mat_wh_concrete.color.set(p.concrete);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_door) matByName.mat_wh_door.color.set(p.door);
        if (matByName.mat_wh_hazard) matByName.mat_wh_hazard.color.set(p.hazard);
        if (matByName.mat_wh_beacon) {
            matByName.mat_wh_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_wh_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_wh_beacon, bHex, 1.6);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.032, 0.012, 1, smooth);
    const ibeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, pierH, L.wallD + 0.056, 0.010, 1, smooth));
    const ribH = pierH - L.dadoH - 0.08;
    const ribGeo = makeRoundedBox(0.036, ribH, 0.024, 0.006, 1, 2.4);
    const topBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.044, 0.20, 0.008, 1, 2.6));

    let pierMeshL = null;
    let pierMeshR = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierMeshL = pier; else pierMeshR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matConcrete);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const ibeam = markNamedPart(makeMesh(`wall_ibeam_${tag}`, ibeamGeo, matSteel));
        ibeam.position.set(sgn * (L.doorW * 0.5 + 0.055), pierH * 0.5, 0);
        animGroup.add(ibeam);

        for (const [ri, rxAbs] of [[1, 0.78], [2, 0.91]]) {
            const fRib = makeMesh(`wall_rib_front_${tag}_${ri}`, ribGeo, matSteel);
            fRib.position.set(sgn * rxAbs, L.dadoH + 0.04 + ribH * 0.5, L.wallD * 0.5 + 0.006);
            animGroup.add(fRib);

            const bRib = makeMesh(`wall_rib_back_${tag}_${ri}`, ribGeo, matSteel);
            bRib.position.set(sgn * rxAbs, L.dadoH + 0.04 + ribH * 0.5, -(L.wallD * 0.5 + 0.006));
            animGroup.add(bRib);
        }

        const topBrk = makeMesh(`roof_tie_bracket_${tag}`, topBracketGeo, matSteel);
        topBrk.position.set(sgn * 0.72, L.wallH + 0.014, 0);
        animGroup.add(topBrk);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    ibeamGeo.dispose();
    ribGeo.dispose();
    topBracketGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const headerGirder = makeMesh(
        'wall_header_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.10, 0.09, L.wallD + 0.068, 0.010, 1, smooth)),
        matHazard
    );
    headerGirder.position.set(0, L.doorH + 0.045, 0);
    animGroup.add(headerGirder);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matSteel
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const backChanGeo = makeRoundedBox(L.wallW - 0.024, 0.065, 0.042, 0.008, 1, 2.6);
    for (const [ci, cy] of [[1, L.doorH + 0.14], [2, L.wallH - L.corniceH - 0.12]]) {
        if (cy > L.doorH + 0.06 && cy < L.wallH - L.corniceH - 0.04) {
            const chan = makeMesh(`back_steel_channel_${ci}`, backChanGeo, matSteel);
            chan.position.set(0, cy, -(L.wallD * 0.5 + 0.014));
            animGroup.add(chan);
        }
    }
    backChanGeo.dispose();

    const backBox = markNamedPart(makeMesh('back_junction_box', makeRecessedPanel(0.26, 0.34, 0.08, 0.028, 0.036, 0.008, { face: '-z' }), matSteel));
    backBox.position.set(0.78, 1.38, -(L.wallD * 0.5 + 0.032));
    animGroup.add(backBox);

    const vestibule = markNamedPart(makeMesh(
        'bay_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.012, 0.24, 0.055, 0.20, 0.010),
        matSteel
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const threshold = makeMesh('bay_threshold_sill', makeRoundedBox(L.doorW - 0.016, 0.028, L.wallD + 0.024, 0.006, 1, 2.5), matConcrete);
    threshold.position.set(0, 0.014, 0);
    animGroup.add(threshold);

    const doorLeafGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, smooth);
    const kickGeo = makeRoundedBox(L.leafW - 0.036, 0.38, 0.016, 0.004, 1, 2.5);
    const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.24, 0.30, 0.024, 0.028, 0.014, 0.006));
    const winGlassGeo = makeRoundedBox(0.18, 0.24, 0.010, 0.003, 1, 2.2);
    const crashBarGeo = makeRoundedBox(L.leafW * 0.72, 0.048, 0.044, 0.010, 1, 2.5);
    const pullHandleGeo = makeRoundedBox(0.032, 0.18, 0.044, 0.008, 1, 2.5);
    const hingeGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.11, 8);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.wallD * 0.5 - 0.015], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorW * 0.5 - 0.04, 0, L.wallD * 0.5 - 0.015], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 95] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.45, 0] });

    let doorLeafMeshL = null;

    for (const [sideTag, hostOff, leafSign] of [['l', doorLOff, 1], ['r', doorROff, -1]]) {
        const cx = leafSign * L.leafW * 0.5;
        const leaf = markNamedPart(makeMesh(`bay_door_leaf_${sideTag}`, doorLeafGeo, matDoor));
        leaf.position.set(cx, 0.03 + L.leafH * 0.5, 0);
        hostOff.add(leaf);
        if (sideTag === 'l') doorLeafMeshL = leaf;

        const kick = makeMesh(`bay_door_kickplate_${sideTag}`, kickGeo, matHazard);
        kick.position.set(cx, 0.24, L.leafD * 0.5 + 0.004);
        hostOff.add(kick);

        const winFrame = makeMesh(`bay_door_winframe_${sideTag}`, winFrameGeo, matSteel);
        winFrame.position.set(cx, 1.54, L.leafD * 0.5 + 0.005);
        hostOff.add(winFrame);

        const winGlass = makeMesh(`bay_door_glass_${sideTag}`, winGlassGeo, matGlass, false);
        winGlass.position.set(cx, 1.54, L.leafD * 0.5 + 0.008);
        hostOff.add(winGlass);

        const crashBar = makeMesh(`bay_door_pushbar_${sideTag}`, crashBarGeo, matSteel);
        crashBar.position.set(cx, 0.96, L.leafD * 0.5 + 0.026);
        hostOff.add(crashBar);

        const pull = makeMesh(`bay_door_pull_${sideTag}`, pullHandleGeo, matSteel);
        pull.position.set(leafSign * (L.leafW * 0.80), 0.98, -(L.leafD * 0.5 + 0.018));
        hostOff.add(pull);

        for (const [hi, hy] of [[1, 0.42], [2, 1.52]]) {
            const hinge = makeMesh(`bay_door_hinge_${sideTag}_${hi}`, hingeGeo, matSteel);
            hinge.position.set(0, hy, L.leafD * 0.5 + 0.010);
            hostOff.add(hinge);
        }
    }
    doorLeafGeo.dispose();
    kickGeo.dispose();
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    crashBarGeo.dispose();
    pullHandleGeo.dispose();
    hingeGeo.dispose();

    const headerDecalH = Math.min(0.32, Math.max(0.20, L.headerH - 0.12));
    mountSurfaceDecal('decal_bay_header', headerMesh, decalHeaderMat, [0.92, headerDecalH], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.03]
    });
    if (doorLeafMeshL) {
        mountSurfaceDecal('decal_safety_sign', doorLeafMeshL, decalSignMat, [0.30, 0.22], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.24]
        });
    }

    if (hasBayLight) {
        const lightY = L.wallH - L.corniceH - 0.08;
        const lampBase = markNamedPart(makeMesh('bay_light_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.11, 0.14, 0.018, 2, 2.5)), matSteel));
        lampBase.position.set(0, lightY, L.wallD * 0.5 + 0.055);
        animGroup.add(lampBase);

        const lampLens = markNamedPart(makeMesh('bay_light_lens', makeRoundedBox(0.26, 0.068, 0.07, 0.014, 2, 2.4), matBeacon, false));
        lampLens.position.set(0, lightY - 0.008, L.wallD * 0.5 + 0.105);
        animGroup.add(lampLens);

        const cageGeo = makeRoundedBox(0.016, 0.092, 0.095, 0.004, 1, 2.4);
        for (const [ci, cx] of [[1, -0.08], [2, 0.08]]) {
            const cage = makeMesh(`bay_light_cage_${ci}`, cageGeo, matSteel);
            cage.position.set(cx, lightY - 0.006, L.wallD * 0.5 + 0.102);
            animGroup.add(cage);
        }
        cageGeo.dispose();

        const conduitH = lightY - 1.35;
        const conduit = makeMesh('bay_light_conduit', new THREE.CylinderGeometry(0.016, 0.016, conduitH, 8), matSteel);
        conduit.position.set(-0.78, 1.35 + conduitH * 0.5, L.wallD * 0.5 + 0.022);
        animGroup.add(conduit);

        const switchBox = makeMesh('bay_light_switchbox', makeRoundedBox(0.11, 0.16, 0.064, 0.010, 1, 2.5), matSteel);
        switchBox.position.set(-0.78, 1.32, L.wallD * 0.5 + 0.028);
        animGroup.add(switchBox);
    }

    if (hasDockBumpers) {
        const bumperGeo = makeRoundedBox(0.24, 0.34, 0.095, 0.020, 2, 2.4);
        const plateGeo = makeRoundedBox(0.28, 0.044, 0.036, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.78;
            const bumper = markNamedPart(makeMesh(`dock_bumper_${tag}`, bumperGeo, matRubber));
            bumper.position.set(bx, 0.28, L.wallD * 0.5 + 0.052);
            animGroup.add(bumper);

            for (const [pi, py] of [[1, 0.11], [2, 0.45]]) {
                const plate = makeMesh(`dock_bumper_plate_${tag}_${pi}`, plateGeo, matHazard);
                plate.position.set(bx, py, L.wallD * 0.5 + 0.026);
                animGroup.add(plate);
            }
        }
        bumperGeo.dispose();
        plateGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.78, 1.48, L.wallD * 0.5 + 0.022], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('pipe_port', animGroup, [-0.78, L.wallH - L.corniceH - 0.14, -(L.wallD * 0.5 + 0.022)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    if (pierMeshL) addAutoCollider(pierMeshL, { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierMeshR) addAutoCollider(pierMeshR, { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, corniceMesh], { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLPivot, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorRPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}