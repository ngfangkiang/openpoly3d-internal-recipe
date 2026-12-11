// Asset: modular_warehouse_bay_door | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked industrial warehouse twin-leaf bay door with recessed loading vestibule,
// optional corrugated dock canopy, rubber bumpers, hazard decals, and manual override lever.

export const meta = {
    id: 'modular_warehouse_bay_door',
    name: 'Modular Warehouse Bay Door',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'industrial_bay'],
    sceneTags: ['warehouse', 'logistics', 'bay_door', 'industrial', 'modular', 'dock'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'logistics_amber', options: ['logistics_amber', 'depot_slate', 'cold_storage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        hasDockCanopy: { type: 'boolean', group: 'structure', default: true },
        hasSafetyBumpers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Logistics Bay',
            values: { colorway: 'logistics_amber', accentColor: '', wallHeight: 3.2, hasDockCanopy: true, hasSafetyBumpers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Bare Low Bay Door',
            values: { colorway: 'depot_slate', accentColor: '', wallHeight: 2.8, hasDockCanopy: false, hasSafetyBumpers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'High Open Loading Dock',
            values: { colorway: 'logistics_amber', accentColor: '', wallHeight: 3.6, hasDockCanopy: true, hasSafetyBumpers: true, openAmount: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Active Bay',
            values: { colorway: 'depot_slate', accentColor: '#FF9E2C', wallHeight: 3.2, hasDockCanopy: true, hasSafetyBumpers: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cold Storage Dock',
            values: { colorway: 'cold_storage', accentColor: '#00E5FF', wallHeight: 3.0, hasDockCanopy: false, hasSafetyBumpers: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_warehouse_pallet_rack',
        'modular_warehouse_wall_panel',
        'industrial_forklift_loader',
        'warehouse_cargo_pallet_stack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['logistics_amber', 'depot_slate', 'cold_storage'], 'logistics_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const hasDockCanopy = options.hasDockCanopy !== undefined ? Boolean(options.hasDockCanopy) : true;
    const hasSafetyBumpers = options.hasSafetyBumpers !== undefined ? Boolean(options.hasSafetyBumpers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasDockCanopy, hasSafetyBumpers, openAmount, nightMode });

    const profile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        logistics_amber: {
            wall: '#8B939E',
            dado: '#5C6470',
            door: '#D98E2B',
            steel: '#3A414A',
            trim: '#B8C4D0',
            rubber: '#2B2F36',
            glass: '#8FD3F4',
            beacon: '#FF9E2C',
            light: '#FFF3D6',
            hazardBg: '#E6A82E'
        },
        depot_slate: {
            wall: '#767E8A',
            dado: '#4A515C',
            door: '#4E6B8A',
            steel: '#323842',
            trim: '#A9B5C2',
            rubber: '#262A30',
            glass: '#8FD3F4',
            beacon: '#FF9E2C',
            light: '#E8F4FF',
            hazardBg: '#E09F24'
        },
        cold_storage: {
            wall: '#DCE4EC',
            dado: '#7E8E9E',
            door: '#3B7EA8',
            steel: '#44505E',
            trim: '#C6D4E1',
            rubber: '#2B323A',
            glass: '#A4E5F6',
            beacon: '#00E5FF',
            light: '#DCF8FF',
            hazardBg: '#F0B429'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.logistics_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        doorW: 1.36,
        doorH: 2.14,
        leafGap: 0.014,
        leafThick: 0.068,
        jambW: 0.08,
        smooth: profile.smoothness || 2.35,
        bSeg: profile.bevelSegments || 2
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const headerH = L.wallH - L.corniceH - L.doorH;
    const leafW = (L.doorW - 0.06 - L.leafGap) * 0.5;

    const matWall = makeMat('mat_bay_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDado = makeMat('mat_bay_dado', 'stone_mineral', {
        color: pal.dado, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDoor = makeMat('mat_bay_door', 'primary_surface', {
        color: pal.door, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bay_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bay_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_bay_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matBeacon = makeMat('mat_bay_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLight = makeMat('mat_bay_light', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.light, nightEmissiveIntensity: 1.55
    });

    const matSignDecal = makeCanvasDecal('decal_bay_sign', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6A82E';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(18, 18, 92, h - 36);
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', 64, h * 0.52, 84);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BAY DOCK', 128, h * 0.38, w - 148);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CLEARANCE 2.1M', 128, h * 0.72, w - 148);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12 });

    const matHazardDecal = makeCanvasDecal('decal_hazard_strip', (ctx, w, h) => {
        ctx.fillStyle = pal.hazardBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1F2329';
        const stripe = 28;
        for (let i = -h; i < w + h; i += stripe * 2) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + stripe, 0);
            ctx.lineTo(i + stripe - h, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1F2329';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 128, height: 256, roughness: 0.48, metalness: 0.08 });

    const matCtrlDecal = makeCanvasDecal('decal_ctrl_panel', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8A96A6';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3FB950';
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.34, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E04848';
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.68, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(w * 0.58, h * 0.22, w * 0.28, h * 0.56);
        ctx.fillStyle = '#1F2329';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CTRL', w * 0.72, h * 0.5, w * 0.24);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.logistics_amber;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bay_wall) matByName.mat_bay_wall.color.set(p.wall);
        if (matByName.mat_bay_dado) matByName.mat_bay_dado.color.set(p.dado);
        if (matByName.mat_bay_door) matByName.mat_bay_door.color.set(p.door);
        if (matByName.mat_bay_steel) matByName.mat_bay_steel.color.set(p.steel);
        if (matByName.mat_bay_trim) matByName.mat_bay_trim.color.set(p.trim);
        if (matByName.mat_bay_beacon) {
            matByName.mat_bay_beacon.color.set(b);
            setDayEmissive(matByName.mat_bay_beacon, b, 0.35);
            setNightEmissive(matByName.mat_bay_beacon, b, 1.65);
        }
        if (matByName.mat_bay_light) {
            matByName.mat_bay_light.color.set(p.light);
            setDayEmissive(matByName.mat_bay_light, p.light, 0.20);
            setNightEmissive(matByName.mat_bay_light, p.light, 1.55);
        }
    });

    // Primary 2.000m Grid-Locked Structural Piers, Header & Cornice
    const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smooth });
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH + 0.06, L.wallD + 0.046, 0.010, { segments: 1, smoothness: L.smooth }));
    const rearRibGeo = makeRoundedBox(0.064, L.wallH - L.corniceH - L.dadoH - 0.08, 0.044, 0.008, { segments: 1, smoothness: L.smooth });
    const parapetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.075, L.wallD + 0.02, 0.010, { segments: 1, smoothness: L.smooth }));

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        if (sgn < 0) pierL = pier; else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matDado);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = makeMesh(`door_jamb_${tag}`, jambGeo, matSteel);
        jamb.position.set(sgn * (L.doorW * 0.5 + L.jambW * 0.5 - 0.008), (L.doorH + 0.06) * 0.5, 0);
        animGroup.add(jamb);

        const rearRib = makeMesh(`rear_rib_${tag}`, rearRibGeo, matSteel);
        rearRib.position.set(pierX, L.dadoH + (L.wallH - L.corniceH - L.dadoH) * 0.5, -(L.wallD * 0.5 + 0.016));
        animGroup.add(rearRib);

        const parapet = makeMesh(`top_parapet_${tag}`, parapetGeo, matSteel);
        parapet.position.set(sgn * 0.78, L.wallH + 0.032, 0);
        animGroup.add(parapet);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    rearRibGeo.dispose();
    parapetGeo.dispose();

    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })), matDado));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const lintel = markNamedPart(makeMesh('door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.jambW * 2 - 0.016, 0.11, L.wallD + 0.056, 0.012, { segments: 1, smoothness: L.smooth })), matSteel));
    lintel.position.set(0, L.doorH + 0.055, 0);
    animGroup.add(lintel);

    const rearConduit = makeMesh('rear_conduit_bar', makeRoundedBox(1.86, 0.048, 0.048, 0.010, { segments: 1, smoothness: L.smooth }), matTrim);
    rearConduit.position.set(0, L.doorH + 0.16, -(L.wallD * 0.5 + 0.022));
    animGroup.add(rearConduit);

    // Recessed Vestibule Alcove & Threshold Plate (Zero Blind Sealed Door)
    const vestibule = markNamedPart(makeMesh('bay_vestibule', makeRecessedPanel(L.doorW - 0.012, L.doorH - 0.008, 0.24, 0.05, 0.20, 0.008), matDado));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const threshold = makeMesh('bay_threshold_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.016, 0.028, L.wallD + 0.06, 0.006, { segments: 1, smoothness: L.smooth })), matSteel);
    threshold.position.set(0, 0.014, 0);
    animGroup.add(threshold);

    // Overhead Bay Signage Plate & Status Beacon
    const signY = Math.min(L.wallH - L.corniceH - 0.16, L.doorH + 0.34);
    const signPlate = markNamedPart(makeMesh('bay_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.24, 0.036, 0.008, { segments: 1, smoothness: L.smooth })), matSteel));
    signPlate.position.set(-0.14, signY, L.wallD * 0.5 + 0.016);
    animGroup.add(signPlate);
    mountSurfaceDecal('bay_sign_decal', signPlate, matSignDecal, [0.70, 0.20], { face: '+z', surfaceOffset: 0.0045 });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.056, 0.035], [0.044, 0.052], [0, 0.052]], 12);
    const beaconHousing = markNamedPart(makeMesh('beacon_housing', beaconBaseGeo, matSteel));
    beaconHousing.position.set(0.46, signY - 0.04, L.wallD * 0.5 + 0.048);
    beaconHousing.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconHousing);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.040, 0], [0.038, 0.052], [0.026, 0.074], [0, 0.082]], 12);
    const beaconDome = markNamedPart(makeMesh('beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0.46, signY - 0.04, L.wallD * 0.5 + 0.095);
    beaconDome.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Articulated Twin-Leaf Industrial Bay Doors (door_l_pivot & door_r_pivot)
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, L.doorH - 0.044, L.leafThick, 0.012, { segments: L.bSeg, smoothness: L.smooth }));
    const ribGeo = makeRoundedBox(leafW - 0.07, 0.062, L.leafThick + 0.022, 0.008, { segments: 1, smoothness: L.smooth });
    const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(leafW * 0.64, 0.34, L.leafThick + 0.028, 0.032, 0.024, 0.006));
    const winGlassGeo = makeRoundedBox(leafW * 0.64 - 0.056, 0.28, 0.016, 0.004, { segments: 1, smoothness: 2.2 });
    const handleGeo = makeRoundedBox(0.24, 0.042, 0.046, 0.010, { segments: 1, smoothness: L.smooth });
    const hingeGeo = makeRoundedBox(0.095, 0.068, 0.036, 0.008, { segments: 1, smoothness: L.smooth });

    let doorOffL = null;
    let doorOffR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pivotX = sgn * (L.doorW * 0.5 - 0.03);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, 0, L.wallD * 0.5 - 0.03], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn < 0 ? [-100, 0] : [0, 100] },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.52, 0] });
        if (sgn < 0) doorOffL = off; else doorOffR = off;

        const dir = -sgn;
        const leafCenterX = dir * (leafW * 0.5);
        const leaf = markNamedPart(makeMesh(`door_leaf_${tag}`, leafGeo, matDoor));
        leaf.position.set(leafCenterX, L.doorH * 0.5 + 0.012, 0);
        off.add(leaf);

        for (const [ri, ry] of [[1, 0.34], [2, 0.78], [3, 1.24]]) {
            const rib = makeMesh(`door_rib_${tag}_${ri}`, ribGeo, matTrim);
            rib.position.set(leafCenterX, ry, 0);
            off.add(rib);
        }

        const winFrame = makeMesh(`door_win_frame_${tag}`, winFrameGeo, matSteel);
        winFrame.position.set(leafCenterX, 1.72, 0);
        off.add(winFrame);

        const winGlass = makeMesh(`door_win_glass_${tag}`, winGlassGeo, matGlass, false);
        winGlass.position.set(leafCenterX, 1.72, 0.016);
        off.add(winGlass);

        const handle = makeMesh(`door_handle_${tag}`, handleGeo, matSteel);
        handle.position.set(dir * (leafW - 0.18), 1.02, L.leafThick * 0.5 + 0.022);
        off.add(handle);

        for (const [hi, hy] of [[1, 0.46], [2, 1.66]]) {
            const hinge = makeMesh(`door_hinge_${tag}_${hi}`, hingeGeo, matSteel);
            hinge.position.set(dir * 0.042, hy, L.leafThick * 0.5 + 0.012);
            off.add(hinge);
        }
    }
    leafGeo.dispose();
    ribGeo.dispose();
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    handleGeo.dispose();
    hingeGeo.dispose();

    // Optional Structure 1: Overhead Corrugated Dock Canopy & Floodlight Bar
    if (hasDockCanopy) {
        const canopyY = L.wallH - L.corniceH - 0.04;
        const canopyPts = [[0, 0.10], [0.56, 0.0], [0.56, -0.055], [0, 0.02]];
        const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyPts, 1.94, 0.010, { axis: 'x', cornerRadius: 0.008 }));
        const canopyRoof = markNamedPart(makeMesh('canopy_roof', canopyGeo, matSteel));
        canopyRoof.position.set(0, canopyY, L.wallD * 0.5 - 0.01);
        animGroup.add(canopyRoof);
        canopyGeo.dispose();

        const fasciaGeo = makeRoundedBox(0.032, 0.12, 0.56, 0.006, { segments: 1, smoothness: L.smooth });
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const fascia = makeMesh(`canopy_fascia_${tag}`, fasciaGeo, matDoor);
            fascia.position.set(sgn * 0.96, canopyY + 0.01, L.wallD * 0.5 + 0.27);
            animGroup.add(fascia);

            makeStrutBetween(
                `canopy_strut_${tag}`,
                [sgn * 0.84, canopyY - 0.34, L.wallD * 0.5 - 0.01],
                [sgn * 0.84, canopyY - 0.02, L.wallD * 0.5 + 0.44],
                0.018, matTrim, { embed: 0.02, parent: animGroup }
            );
        }
        fasciaGeo.dispose();

        const lightBar = markNamedPart(makeMesh('dock_light_housing', makeRoundedBox(0.86, 0.056, 0.088, 0.010, { segments: 1, smoothness: L.smooth }), matSteel));
        lightBar.position.set(0, canopyY - 0.02, L.wallD * 0.5 + 0.34);
        animGroup.add(lightBar);

        const lightLens = makeMesh('dock_light_lens', makeRoundedBox(0.76, 0.020, 0.052, 0.004, { segments: 1, smoothness: 2.2 }), matLight, false);
        lightLens.position.set(0, canopyY - 0.052, L.wallD * 0.5 + 0.34);
        animGroup.add(lightLens);
    }

    // Optional Structure 2: Heavy Rubber Dock Bumpers, Hazard Decals & Manual Override Control Box
    if (hasSafetyBumpers) {
        const plateGeo = makeRoundedBox(0.22, 0.46, 0.024, 0.006, { segments: 1, smoothness: L.smooth });
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.38, 0.11, 0.022, { segments: 2, smoothness: L.smooth }));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const bx = sgn * 0.84;
            const plate = makeMesh(`bumper_plate_${tag}`, plateGeo, matSteel);
            plate.position.set(bx, 0.42, L.wallD * 0.5 + 0.024);
            animGroup.add(plate);

            const bumper = markNamedPart(makeMesh(`dock_bumper_${tag}`, bumperGeo, matRubber));
            bumper.position.set(bx, 0.42, L.wallD * 0.5 + 0.08);
            animGroup.add(bumper);

            const hazardPlate = makeMesh(`hazard_plate_${tag}`, makeRoundedBox(0.18, 0.44, 0.020, 0.005, { segments: 1, smoothness: L.smooth }), matSteel);
            hazardPlate.position.set(bx, 0.96, L.wallD * 0.5 + 0.008);
            animGroup.add(hazardPlate);
            mountSurfaceDecal(`hazard_decal_${tag}`, hazardPlate, matHazardDecal, [0.16, 0.40], { face: '+z', surfaceOffset: 0.0045 });
        }
        plateGeo.dispose();
        bumperGeo.dispose();

        const ctrlBox = markNamedPart(makeMesh('control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.26, 0.11, 0.012, { segments: 1, smoothness: L.smooth })), matSteel));
        ctrlBox.position.set(0.84, 1.44, L.wallD * 0.5 + 0.052);
        animGroup.add(ctrlBox);
        mountSurfaceDecal('control_panel_decal', ctrlBox, matCtrlDecal, [0.15, 0.21], { face: '+z', surfaceOffset: 0.0045 });

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.74, 1.44, L.wallD * 0.5 + 0.052], {
            role: 'manual_override',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-45, 45] },
            defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.72 + 0.35, 0, 0] });
        const leverArm = makeMesh('override_lever_arm', makeRoundedBox(0.022, 0.16, 0.022, 0.006, { segments: 1, smoothness: 2.2 }), matTrim);
        leverArm.position.set(-0.016, 0.072, 0);
        const leverKnob = makeMesh('override_lever_knob', makeRoundedBox(0.044, 0.044, 0.044, 0.016, { segments: 2, smoothness: 2.2 }), matDoor);
        leverKnob.position.set(-0.016, 0.16, 0);
        leverOff.add(leverArm, leverKnob);
    }

    // Standard Modular 2m Sockets & Hinge Mechanism Interface Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.028, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical Colliders (Navigable Opening + Dynamic Door Leaves)
    if (pierL) addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierR) addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (doorOffL) addAutoCollider(doorOffL, { name: 'col_door_l', type: 'box', parentNode: doorOffL, layer: 'mechanism' });
    if (doorOffR) addAutoCollider(doorOffR, { name: 'col_door_r', type: 'box', parentNode: doorOffR, layer: 'mechanism' });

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