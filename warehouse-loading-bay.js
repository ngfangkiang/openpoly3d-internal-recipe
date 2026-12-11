// Asset: warehouse_loading_bay | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2m industrial warehouse loading bay with double steel doors, recessed dock vestibule, and hazard canopy.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid: 2.0m locked (no scale knob)

export const meta = {
    id: 'warehouse_loading_bay',
    name: 'Industrial Warehouse Loading Bay',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'night_beacon'],
    sceneTags: ['warehouse', 'logistics', 'industrial', 'modular', 'loading_bay', 'cargo'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_hazard', options: ['steel_hazard', 'cargo_olive', 'cobalt_depot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.8, max: 3.4, step: 0.2 },
        hasCanopyAndBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Steel Hazard Bay', values: { colorway: 'steel_hazard', accentColor: '', wallHeight: 3.0, hasCanopyAndBeacon: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Bare Low Dock', values: { colorway: 'steel_hazard', accentColor: '', wallHeight: 2.8, hasCanopyAndBeacon: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Cobalt Bay', values: { colorway: 'cobalt_depot', accentColor: '', wallHeight: 3.4, hasCanopyAndBeacon: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Beacon', values: { colorway: 'cargo_olive', accentColor: '#FF9E2C', wallHeight: 3.2, hasCanopyAndBeacon: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Open Olive Partition', values: { colorway: 'cargo_olive', accentColor: '#00E5FF', wallHeight: 3.2, hasCanopyAndBeacon: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['warehouse_pallet_rack', 'industrial_cargo_forklift', 'wooden_shipping_pallet', 'warehouse_corrugated_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_hazard', 'cargo_olive', 'cobalt_depot'], 'steel_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.4, 3.0);
    const hasCanopyAndBeacon = options.hasCanopyAndBeacon !== undefined ? Boolean(options.hasCanopyAndBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasCanopyAndBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_hazard: { siding: '#6C7886', concrete: '#7D828A', steel: '#343B45', hazard: '#E5A823', door: '#53606E', glow: '#FF9E2C' },
        cargo_olive: { siding: '#5B6B58', concrete: '#777B74', steel: '#2F3632', hazard: '#D98E2B', door: '#485646', glow: '#FF9E2C' },
        cobalt_depot: { siding: '#3E5E82', concrete: '#7A818C', steel: '#2B3542', hazard: '#E8B02C', door: '#314D6C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.24,
        doorH: 2.06,
        leafThick: 0.064,
        rBollard: 0.055,
        rBeacon: 0.052,
        rPipe: 0.026
    });

    const matSiding = makeMat('mat_wh_siding', 'primary_surface', {
        color: pal.siding, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.48,
        microKind: roleProfile.primaryMicroKind || 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_wh_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_wh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_wh_door', 'primary_surface', {
        color: pal.door, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.54, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_wh_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.12
    });
    const matGlass = makeMat('mat_wh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.22, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_wh_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wh_siding) matByName.mat_wh_siding.color.set(p.siding);
        if (matByName.mat_wh_concrete) matByName.mat_wh_concrete.color.set(p.concrete);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_door) matByName.mat_wh_door.color.set(p.door);
        if (matByName.mat_wh_hazard) matByName.mat_wh_hazard.color.set(p.hazard);
        if (matByName.mat_wh_beacon) {
            matByName.mat_wh_beacon.color.set(g);
            setDayEmissive(matByName.mat_wh_beacon, g, 0.26);
            setNightEmissive(matByName.mat_wh_beacon, g, 1.60);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.008, L.dadoH, L.wallD + 0.048, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, L.doorH + 0.10, L.wallD + 0.056, 0.012, 1, 2.6));
    const ribGeo = makeRoundedBox(0.036, pierH - L.dadoH - 0.08, 0.022, 0.006, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wh_pier_${tag}`, pierGeo, matSiding));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wh_dado_${tag}`, dadoGeo, matConcrete);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = markNamedPart(makeMesh(`wh_pilaster_${tag}`, pilasterGeo, matSteel));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.048), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);

        for (const [ri, rxOff] of [[1, -0.06], [2, 0.05], [3, 0.14]]) {
            const rx = sgn * (L.doorW * 0.5 + 0.16 + rxOff);
            if (Math.abs(rx) <= 0.96) {
                for (const sz of [-1, 1]) {
                    const rib = makeMesh(`wh_rib_${tag}_${sz > 0 ? 'f' : 'b'}_${ri}`, ribGeo, matSteel);
                    rib.position.set(rx, L.dadoH + (pierH - L.dadoH) * 0.5, sz * (L.wallD * 0.5 + 0.008));
                    animGroup.add(rib);
                }
            }
        }
    }
    pierGeo.dispose(); dadoGeo.dispose(); pilasterGeo.dispose(); ribGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wh_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matSiding));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh('wh_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.19, 0.12, L.wallD + 0.064, 0.014, 1, 2.6)), matHazard));
    lintelBeam.position.set(0, L.doorH + 0.05, 0);
    animGroup.add(lintelBeam);

    const cornice = markNamedPart(makeMesh('wh_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matSteel));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const threshold = makeMesh('wh_threshold_plate', makeRoundedBox(L.doorW, 0.028, L.wallD + 0.04, 0.006, 1, 2.6), matSteel);
    threshold.position.set(0, 0.014, 0);
    animGroup.add(threshold);

    const vestibule = markNamedPart(makeMesh('wh_dock_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH - 0.02, 0.24, 0.055, 0.19, 0.010), matConcrete));
    vestibule.position.set(0, L.doorH * 0.5, -0.03);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, pierH - 0.16, 8);
    for (const [pi, px] of [[1, -0.86], [2, -0.78]]) {
        const pipe = makeMesh(`wh_rear_conduit_${pi}`, pipeGeo, matSteel);
        pipe.position.set(px, pierH * 0.5, -(L.wallD * 0.5 + L.rPipe + 0.01));
        animGroup.add(pipe);
    }
    pipeGeo.dispose();

    const matFrontSign = makeCanvasDecal('mat_wh_bay_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222831';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#1B2028';
        for (let sx = -40; sx < w + 40; sx += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 22, 0); ctx2d.lineTo(sx + 6, 24); ctx2d.lineTo(sx - 16, 24);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 24); ctx2d.lineTo(sx + 22, h - 24); ctx2d.lineTo(sx + 6, h); ctx2d.lineTo(sx - 16, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 01 · CARGO', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.14 });
    mountSurfaceDecal('wh_bay_sign_front', headerMesh, matFrontSign, [0.96, 0.28], {
        face: '+z', offsetUV: [0, 0.03], surfaceOffset: 0.012, parent: animGroup
    });

    const matRearSign = makeCanvasDecal('mat_wh_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DOCK 01', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 160, roughness: 0.40, metalness: 0.12 });
    mountSurfaceDecal('wh_bay_sign_rear', headerMesh, matRearSign, [0.84, 0.24], {
        face: '-z', offsetUV: [0, 0.02], surfaceOffset: 0.012, parent: animGroup
    });

    const leafW = L.doorW * 0.5 - 0.024;
    const leafH = L.doorH - 0.05;
    const leafGeo = makeRoundedBox(leafW, leafH, L.leafThick, 0.010, 2, 2.5);
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.86, 0.08, L.leafThick + 0.020, 0.008, 1, 2.7));
    const winFrameGeo = makeRecessedPanel(leafW * 0.56, 0.38, L.leafThick + 0.018, 0.036, 0.026, 0.006);
    const winGlassGeo = makeRoundedBox(leafW * 0.44, 0.28, 0.016, 0.004, 1, 2.6);
    const handleGeo = makeRoundedBox(0.032, 0.22, 0.048, 0.008, 1, 2.5);
    const hingeGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.10, 8);

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const hingeX = sgn * (L.doorW * 0.5 - 0.016);
        const limits = side === 'l' ? { y: [-105, 0] } : { y: [0, 105] };
        const openAngle = side === 'l' ? -openAmount * 1.48 : openAmount * 1.48;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, 0.028, L.wallD * 0.5 - 0.032], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openAngle, 0] });

        const xDir = -sgn;
        const leafCenterX = xDir * (leafW * 0.5 + 0.006);
        const leaf = markNamedPart(makeMesh(`wh_door_leaf_${side}`, leafGeo, matDoor));
        leaf.position.set(leafCenterX, leafH * 0.5, 0);
        doorOff.add(leaf);

        for (const [bi, by] of [[1, 0.36], [2, 1.02]]) {
            const brace = makeMesh(`wh_door_brace_${side}_${bi}`, braceGeo, matSteel);
            brace.position.set(leafCenterX, by, 0);
            doorOff.add(brace);
        }

        const winFrame = makeMesh(`wh_door_win_frame_${side}`, winFrameGeo, matSteel);
        winFrame.position.set(leafCenterX, 1.54, 0);
        const winGlass = makeMesh(`wh_door_win_glass_${side}`, winGlassGeo, matGlass, false);
        winGlass.position.set(leafCenterX, 1.54, 0.012);
        doorOff.add(winFrame, winGlass);

        const handle = makeMesh(`wh_door_handle_${side}`, handleGeo, matHazard);
        handle.position.set(xDir * (leafW - 0.08), 0.96, L.leafThick * 0.5 + 0.022);
        doorOff.add(handle);

        for (const [hi, hy] of [[1, 0.38], [2, 1.66]]) {
            const knuckle = makeMesh(`wh_door_hinge_${side}_${hi}`, hingeGeo, matSteel);
            knuckle.position.set(xDir * 0.008, hy, L.leafThick * 0.5 + 0.008);
            doorOff.add(knuckle);
        }
    }
    leafGeo.dispose(); braceGeo.dispose(); winFrameGeo.dispose(); winGlassGeo.dispose(); handleGeo.dispose(); hingeGeo.dispose();

    if (hasCanopyAndBeacon) {
        const canopyY = L.doorH + 0.20;
        const canopyDeck = markNamedPart(makeMesh('wh_loading_canopy', makeRoundedBox(1.86, 0.075, 0.58, 0.016, 2, 2.5), matSteel));
        canopyDeck.position.set(0, canopyY, L.wallD * 0.5 + 0.27);
        canopyDeck.rotation.x = 0.14;
        animGroup.add(canopyDeck);

        const canopyFascia = makeMesh('wh_canopy_fascia', makeRoundedBox(1.84, 0.085, 0.045, 0.010, 1, 2.6), matHazard);
        canopyFascia.position.set(0, canopyY - 0.04, L.wallD * 0.5 + 0.55);
        animGroup.add(canopyFascia);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`wh_canopy_strut_${tag}`,
                [sgn * 0.78, L.wallH - L.corniceH - 0.08, L.wallD * 0.5],
                [sgn * 0.78, canopyY - 0.02, L.wallD * 0.5 + 0.48],
                0.018, matSteel, { parent: animGroup, embed: 0.025 }
            );

            const bollardBase = makeMesh(`wh_bollard_base_${tag}`, new THREE.CylinderGeometry(L.rBollard * 1.45, L.rBollard * 1.55, 0.036, 10), matSteel);
            bollardBase.position.set(sgn * 0.80, 0.018, L.wallD * 0.5 + 0.16);
            const bollardPost = markNamedPart(makeMesh(`wh_hazard_bollard_${tag}`, new THREE.CylinderGeometry(L.rBollard, L.rBollard, 0.74, 10), matHazard));
            bollardPost.position.set(sgn * 0.80, 0.39, L.wallD * 0.5 + 0.16);
            const bollardCap = makeMesh(`wh_bollard_cap_${tag}`, new THREE.SphereGeometry(L.rBollard, 10, 6), matSteel);
            bollardCap.position.set(sgn * 0.80, 0.76, L.wallD * 0.5 + 0.16);
            animGroup.add(bollardBase, bollardPost, bollardCap);
        }

        const beaconX = 0.78;
        const beaconY = L.doorH + 0.38;
        const beaconBracket = makeMesh('wh_beacon_bracket', makeRoundedBox(0.08, 0.09, 0.14, 0.012, 1, 2.6), matSteel);
        beaconBracket.position.set(beaconX, beaconY, L.wallD * 0.5 + 0.06);
        const beaconLens = markNamedPart(makeMesh('wh_dock_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
        beaconLens.position.set(beaconX, beaconY + 0.065, L.wallD * 0.5 + 0.10);
        animGroup.add(beaconBracket, beaconLens);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.028, 0.02], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_warehouse_bay', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}