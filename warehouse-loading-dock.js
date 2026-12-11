// Asset: warehouse_loading_dock | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism
// Features: Recessed loading bay, roll-up shutter, dock leveler, bumpers, canopy & hazard signage

export const meta = {
    id: 'warehouse_loading_dock',
    name: 'Warehouse Loading Dock',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'industrial_dock'],
    sceneTags: ['warehouse', 'loading_dock', 'modular', 'industrial', 'logistics', 'shutter_door', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'steel_blue', 'cargo_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasDockCanopy: { type: 'boolean', group: 'structure', default: true },
        hasSafetyBollards: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Bay',
            values: { colorway: 'hazard_yellow', accentColor: '', wallHeight: 3.0, hasDockCanopy: true, hasSafetyBollards: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Dock',
            values: { colorway: 'hazard_yellow', accentColor: '', wallHeight: 2.6, hasDockCanopy: false, hasSafetyBollards: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Freight Bay',
            values: { colorway: 'steel_blue', accentColor: '', wallHeight: 3.4, hasDockCanopy: true, hasSafetyBollards: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Dispatch',
            values: { colorway: 'cargo_orange', accentColor: '#FF9E2C', wallHeight: 3.0, hasDockCanopy: true, hasSafetyBollards: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Apron Steel Dock',
            values: { colorway: 'steel_blue', accentColor: '#00E5FF', wallHeight: 3.2, hasDockCanopy: false, hasSafetyBollards: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['warehouse_pallet_rack', 'industrial_forklift', 'wooden_cargo_pallet', 'warehouse_corrugated_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'steel_blue', 'cargo_orange'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasDockCanopy = options.hasDockCanopy !== undefined ? Boolean(options.hasDockCanopy) : true;
    const hasSafetyBollards = options.hasSafetyBollards !== undefined ? Boolean(options.hasSafetyBollards) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasDockCanopy, hasSafetyBollards, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { wall: '#C7CED6', concrete: '#7D848D', shutter: '#9AA4B0', hazard: '#E5A924', steel: '#3B424C', rubber: '#262A30', glow: '#FF9E2C' },
        steel_blue: { wall: '#B4C3D4', concrete: '#727A84', shutter: '#60768F', hazard: '#E6B422', steel: '#2E3642', rubber: '#22262C', glow: '#00E5FF' },
        cargo_orange: { wall: '#CFC8BE', concrete: '#787B80', shutter: '#8F969E', hazard: '#DE6E2B', steel: '#393E46', rubber: '#25282E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dockDeckH: 0.46,
        dockDeckD: 0.84,
        dockDeckZ: 0.09,
        corniceH: 0.20,
        doorW: 1.26,
        doorH: 1.72,
        sidePierW: 0.37,
        maxSlide: 1.24,
        rDrum: 0.11,
        rBeacon: 0.036,
        rBolt: 0.016,
        rPipe: 0.022
    });

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matWall = makeMat('mat_dock_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matShutter = makeMat('mat_dock_shutter', 'primary_surface', {
        color: pal.shutter, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_dock_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matSteel = makeMat('mat_dock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignalGreen = makeMat('mat_dock_signal_green', 'emissive_core', {
        color: '#34D058', roughness: 0.14, metalness: 0.05,
        emissive: '#34D058', emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: '#34D058', dayEmissiveIntensity: 0.28, nightEmissive: '#34D058', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_wall) matByName.mat_dock_wall.color.set(p.wall);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_shutter) matByName.mat_dock_shutter.color.set(p.shutter);
        if (matByName.mat_dock_hazard) matByName.mat_dock_hazard.color.set(p.hazard);
        if (matByName.mat_dock_steel) matByName.mat_dock_steel.color.set(p.steel);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.24);
            setNightEmissive(matByName.mat_dock_glow, g, 1.55);
        }
    });

    const dockPlatform = markNamedPart(makeMesh(
        'dock_platform',
        makeRoundedBox(L.wallW, L.dockDeckH, L.dockDeckD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    dockPlatform.position.set(0, L.dockDeckH * 0.5, L.dockDeckZ);
    animGroup.add(dockPlatform);

    const apronCurb = makeMesh(
        'dock_apron_steel_curb',
        bakeConvexEdgeHighlight(makeRoundedBox(1.98, 0.068, 0.055, 0.010, 1, 2.6)),
        matSteel
    );
    apronCurb.position.set(0, L.dockDeckH - 0.034, L.dockDeckZ + L.dockDeckD * 0.5 - 0.016);
    animGroup.add(apronCurb);

    const levelerPlate = markNamedPart(makeMesh(
        'dock_leveler_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.036, 0.34, 0.008, 1, 2.6)),
        matSteel
    ));
    levelerPlate.position.set(0, L.dockDeckH + 0.008, 0.28);
    animGroup.add(levelerPlate);

    const levelerLip = makeMesh(
        'dock_leveler_lip',
        makeRoundedBox(1.12, 0.026, 0.11, 0.006, 1, 2.6),
        matHazard
    );
    levelerLip.position.set(0, L.dockDeckH + 0.004, 0.485);
    levelerLip.rotation.x = 0.16;
    animGroup.add(levelerLip);

    const pierH = L.wallH - L.dockDeckH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, L.dockDeckH + pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const rearStud = makeMesh(
            `rear_steel_stud_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, pierH - 0.04, 0.06, 0.008, 1, 2.6)),
            matSteel
        );
        rearStud.position.set(sgn * 0.78, L.dockDeckH + pierH * 0.5, -L.wallD * 0.5 - 0.02);
        animGroup.add(rearStud);
    }
    pierGeo.dispose();

    const headerYBot = L.dockDeckH + L.doorH;
    const headerH = L.wallH - L.corniceH - headerYBot;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, headerYBot + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const parapet = markNamedPart(makeMesh(
        'wall_parapet',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    parapet.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(parapet);

    const roofVent = makeMesh(
        'roof_exhaust_vent',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.22, 0.02, 2, 2.4)),
        matShutter
    );
    roofVent.position.set(-0.56, L.wallH + 0.06, -0.02);
    animGroup.add(roofVent);

    const roofJunction = makeMesh(
        'roof_junction_box',
        makeRoundedBox(0.18, 0.09, 0.16, 0.015, 1, 2.5),
        matHazard
    );
    roofJunction.position.set(0.62, L.wallH + 0.035, 0.02);
    animGroup.add(roofJunction);

    const vestibule = markNamedPart(makeMesh(
        'dock_bay_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.28, 0.055, 0.22, 0.010),
        matSteel
    ));
    vestibule.position.set(0, L.dockDeckH + L.doorH * 0.5, -0.02);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const bayWorkLight = makeMesh(
        'bay_interior_light_bar',
        makeRoundedBox(0.86, 0.04, 0.06, 0.01, 1, 2.5),
        matGlow,
        false
    );
    bayWorkLight.position.set(0, headerYBot - 0.09, -0.06);
    animGroup.add(bayWorkLight);

    const sealSideGeo = makeRoundedBox(0.13, L.doorH, 0.13, 0.028, 2, 2.3);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`dock_seal_pad_${tag}`, sealSideGeo, matRubber);
        pad.position.set(sgn * (L.doorW * 0.5 + 0.06), L.dockDeckH + L.doorH * 0.5, L.wallD * 0.5 + 0.055);
        animGroup.add(pad);

        const guideTrack = makeMesh(
            `shutter_guide_track_${tag}`,
            makeRoundedBox(0.055, L.doorH + 0.12, 0.065, 0.008, 1, 2.6),
            matSteel
        );
        guideTrack.position.set(sgn * (L.doorW * 0.5 - 0.03), L.dockDeckH + (L.doorH + 0.12) * 0.5, -L.wallD * 0.5 - 0.015);
        animGroup.add(guideTrack);
    }
    sealSideGeo.dispose();

    const sealTop = markNamedPart(makeMesh(
        'dock_seal_header_pad',
        makeRoundedBox(L.doorW + 0.27, 0.14, 0.15, 0.032, 2, 2.3),
        matRubber
    ));
    sealTop.position.set(0, headerYBot + 0.072, L.wallD * 0.5 + 0.062);
    animGroup.add(sealTop);

    const drumHood = markNamedPart(makeMesh(
        'shutter_drum_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.10, L.rDrum * 2.1, 0.22, 0.024, 2, 2.4)),
        matSteel
    ));
    drumHood.position.set(0, headerYBot + 0.06, -L.wallD * 0.5 - 0.09);
    animGroup.add(drumHood);

    const slideY = openAmount * L.maxSlide;
    const shutterPivot = markNamedPart(mountPivotAtLocal('drawer_shutter_pivot', animGroup, [0, L.dockDeckH, 0.09], {
        role: 'shutter_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { pos: [0, slideY, 0] });

    const visibleCurtainH = Math.max(0.28, L.doorH - slideY);
    const shutterLeaf = markNamedPart(makeMesh(
        'shutter_door_curtain',
        makeRoundedBox(L.doorW - 0.06, visibleCurtainH, 0.056, 0.008, 1, 2.6),
        matShutter
    ));
    shutterLeaf.position.set(0, visibleCurtainH * 0.5 + 0.02, 0);
    shutterOff.add(shutterLeaf);

    const ribCount = Math.max(2, Math.floor(visibleCurtainH / 0.22));
    const ribGeo = makeRoundedBox(L.doorW - 0.10, 0.032, 0.074, 0.006, 1, 2.6);
    for (let i = 0; i < ribCount; i++) {
        const ry = 0.16 + i * ((visibleCurtainH - 0.20) / Math.max(1, ribCount - 1));
        if (ry < visibleCurtainH - 0.04) {
            const rib = makeMesh(`shutter_slat_rib_${i + 1}`, ribGeo, matSteel);
            rib.position.set(0, ry, 0);
            shutterOff.add(rib);
        }
    }
    ribGeo.dispose();

    const bottomBar = makeMesh(
        'shutter_bottom_hazard_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.04, 0.088, 0.082, 0.012, 1, 2.5)),
        matHazard
    );
    bottomBar.position.set(0, 0.056, 0.004);
    shutterOff.add(bottomBar);

    const handleGeo = makeRoundedBox(0.14, 0.036, 0.046, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const handle = makeMesh(`shutter_pull_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
        handle.position.set(sgn * 0.34, 0.14, 0.042);
        shutterOff.add(handle);
    }
    handleGeo.dispose();

    const rearConduit = makeMesh(
        'rear_power_conduit',
        makeTaperedTube([[0.82, L.dockDeckH + 0.05, -0.19], [0.82, L.wallH - 0.34, -0.19], [0.64, L.wallH - 0.26, -0.19]], L.rPipe, 12, 8),
        matSteel
    );
    animGroup.add(rearConduit);

    const baySignMat = makeCanvasDecal('mat_dock_bay_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#1E242B';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 22, 0); ctx2d.lineTo(sx + 6, 34); ctx2d.lineTo(sx - 16, 34);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 34); ctx2d.lineTo(sx + 22, h - 34); ctx2d.lineTo(sx + 6, h); ctx2d.lineTo(sx - 16, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAY 04', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('LOADING DOCK', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.14 });

    const signBacking = markNamedPart(makeMesh(
        'dock_bay_sign_plate',
        makeRoundedBox(0.68, 0.24, 0.032, 0.008, 1, 2.5),
        matSteel
    ));
    const signY = Math.min(L.wallH - L.corniceH - 0.14, headerYBot + 0.26);
    signBacking.position.set(0, signY, L.wallD * 0.5 + 0.022);
    animGroup.add(signBacking);
    mountSurfaceDecal('dock_bay_sign_decal', signBacking, baySignMat, [0.64, 0.21], { face: '+z', surfaceOffset: 0.005, parent: animGroup });

    const apronHazardMat = makeCanvasDecal('mat_dock_apron_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        for (let sx = -64; sx < w + 64; sx += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 32, 0); ctx2d.lineTo(sx + 4, h); ctx2d.lineTo(sx - 28, h);
            ctx2d.closePath(); ctx2d.fill();
        }
    }, { width: 512, height: 128, roughness: 0.52, metalness: 0.06 });
    mountSurfaceDecal('dock_apron_hazard_decal', dockPlatform, apronHazardMat, [1.14, 0.11], {
        face: '+z', offsetUV: [0, 0.09], surfaceOffset: 0.006, parent: animGroup
    });

    if (hasDockCanopy) {
        const canopyY = Math.min(L.wallH - 0.14, headerYBot + 0.42);
        const canopyRoof = markNamedPart(makeMesh(
            'dock_canopy_roof',
            bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.088, 0.72, 0.022, 2, 2.4)),
            matSteel
        ));
        canopyRoof.position.set(0, canopyY, L.wallD * 0.5 + 0.34);
        canopyRoof.rotation.x = 0.13;
        animGroup.add(canopyRoof);

        const canopyTrim = makeMesh(
            'dock_canopy_fascia',
            makeRoundedBox(1.92, 0.044, 0.048, 0.010, 1, 2.5),
            matHazard
        );
        canopyTrim.position.set(0, canopyY - 0.052, L.wallD * 0.5 + 0.68);
        animGroup.add(canopyTrim);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `canopy_tie_rod_${tag}`,
                [sgn * 0.80, Math.min(L.wallH - 0.08, canopyY + 0.16), L.wallD * 0.5],
                [sgn * 0.80, canopyY - 0.02, L.wallD * 0.5 + 0.56],
                0.018, matSteel, { parent: animGroup, embed: 0.025 }
            );
        }

        const floodHousing = makeMesh(
            'dock_floodlight_housing',
            makeRoundedBox(0.38, 0.072, 0.14, 0.016, 2, 2.4),
            matSteel
        );
        floodHousing.position.set(0, canopyY - 0.078, L.wallD * 0.5 + 0.44);
        floodHousing.rotation.x = 0.25;
        const floodLens = makeMesh(
            'dock_floodlight_lens',
            makeRoundedBox(0.32, 0.028, 0.09, 0.008, 1, 2.4),
            matGlow,
            false
        );
        floodLens.position.set(0, canopyY - 0.106, L.wallD * 0.5 + 0.45);
        floodLens.rotation.x = 0.25;
        animGroup.add(floodHousing, floodLens);

        const sigBox = markNamedPart(makeMesh(
            'dock_traffic_signal_box',
            makeRoundedBox(0.14, 0.30, 0.11, 0.018, 2, 2.4),
            matSteel
        ));
        sigBox.position.set(0.82, L.dockDeckH + 1.46, L.wallD * 0.5 + 0.052);
        const sigAmber = makeMesh('dock_signal_amber', new THREE.CylinderGeometry(0.036, 0.036, 0.03, 12), matGlow, false);
        sigAmber.rotation.x = Math.PI * 0.5;
        sigAmber.position.set(0.82, L.dockDeckH + 1.53, L.wallD * 0.5 + 0.102);
        const sigGreen = makeMesh('dock_signal_green', new THREE.CylinderGeometry(0.036, 0.036, 0.03, 12), matSignalGreen, false);
        sigGreen.rotation.x = Math.PI * 0.5;
        sigGreen.position.set(0.82, L.dockDeckH + 1.39, L.wallD * 0.5 + 0.102);
        animGroup.add(sigBox, sigAmber, sigGreen);
    }

    if (hasSafetyBollards) {
        const bumperGeo = makeRoundedBox(0.22, 0.28, 0.11, 0.026, 2, 2.3);
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.032, 8);
        const curbGeo = makeRoundedBox(0.11, 0.14, 0.32, 0.024, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bumper = markNamedPart(makeMesh(`dock_rubber_bumper_${tag}`, bumperGeo, matRubber));
            bumper.position.set(sgn * 0.74, L.dockDeckH * 0.54, L.dockDeckZ + L.dockDeckD * 0.5 + 0.042);
            animGroup.add(bumper);

            for (const dy of [-0.08, 0.08]) {
                const bolt = makeMesh(`bumper_bolt_${tag}_${dy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
                bolt.rotation.x = Math.PI * 0.5;
                bolt.position.set(sgn * 0.74, L.dockDeckH * 0.54 + dy, L.dockDeckZ + L.dockDeckD * 0.5 + 0.092);
                animGroup.add(bolt);
            }

            const wheelCurb = makeMesh(`dock_safety_curb_${tag}`, curbGeo, matHazard);
            wheelCurb.position.set(sgn * 0.85, L.dockDeckH + 0.06, 0.31);
            animGroup.add(wheelCurb);
        }
        bumperGeo.dispose();
        boltGeo.dispose();
        curbGeo.dispose();

        const ctrlBox = markNamedPart(makeMesh(
            'dock_control_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, 0.12, 0.018, 2, 2.4)),
            matHazard
        ));
        ctrlBox.position.set(-0.82, L.dockDeckH + 0.96, L.wallD * 0.5 + 0.055);
        animGroup.add(ctrlBox);

        const beacon = makeMesh(
            'dock_control_beacon',
            new THREE.CylinderGeometry(L.rBeacon, L.rBeacon * 1.15, 0.072, 12),
            matGlow,
            false
        );
        beacon.position.set(-0.82, L.dockDeckH + 1.13, L.wallD * 0.5 + 0.055);
        animGroup.add(beacon);

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.82, L.dockDeckH + 0.96, L.wallD * 0.5 + 0.11], {
            role: 'control_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-40, 40] }, defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 0.85, 0, 0] });
        const leverArm = makeMesh('control_lever_arm', makeRoundedBox(0.024, 0.13, 0.024, 0.006, 1, 2.5), matSteel);
        leverArm.position.set(0, 0.055, 0.024);
        const leverKnob = makeMesh('control_lever_knob', new THREE.SphereGeometry(0.026, 10, 8), matRubber);
        leverKnob.position.set(0, 0.125, 0.024);
        leverOff.add(leverArm, leverKnob);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.dockDeckH, -0.04], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, signY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(dockPlatform, { name: 'col_dock_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[0], { name: 'col_dock_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_dock_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_dock_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}