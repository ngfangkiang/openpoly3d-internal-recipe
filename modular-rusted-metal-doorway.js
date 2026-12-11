// Asset: modular_rusted_metal_doorway | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked industrial rusted metal doorway with articulated steel bulkhead door,
// riveted corrosion plates, overhead conduit/caged light, and walk-through physics colliders.

export const meta = {
    id: 'modular_rusted_metal_doorway',
    name: 'Modular Rusted Metal Doorway',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['industrial', 'rusted', 'metal', 'doorway', 'modular', 'warehouse', 'bulkhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxidized_iron', options: ['oxidized_iron', 'weathered_olive', 'hazard_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadPipeAndLight: { type: 'boolean', group: 'structure', default: true },
        doorStyle: { type: 'select', group: 'structure', default: 'armored_panel', options: ['armored_panel', 'grated_viewport'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Rusted Bulkhead Doorway',
            values: { colorway: 'oxidized_iron', accentColor: '', wallHeight: 3.0, hasOverheadPipeAndLight: true, doorStyle: 'armored_panel', openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Steel Frame',
            values: { colorway: 'oxidized_iron', accentColor: '', wallHeight: 2.6, hasOverheadPipeAndLight: false, doorStyle: 'armored_panel', openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Hazard Gate',
            values: { colorway: 'hazard_steel', accentColor: '', wallHeight: 3.4, hasOverheadPipeAndLight: true, doorStyle: 'grated_viewport', openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Bulkhead',
            values: { colorway: 'oxidized_iron', accentColor: '#FF9E2C', wallHeight: 3.0, hasOverheadPipeAndLight: true, doorStyle: 'grated_viewport', openAmount: 0.3, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Bunker Grate',
            values: { colorway: 'weathered_olive', accentColor: '#FF5A36', wallHeight: 3.2, hasOverheadPipeAndLight: false, doorStyle: 'grated_viewport', openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['modular_rusted_metal_wall', 'modular_rusted_metal_corner', 'industrial_hazard_barrel_stack', 'heavy_warehouse_pallet_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxidized_iron', 'weathered_olive', 'hazard_steel'], 'oxidized_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadPipeAndLight = options.hasOverheadPipeAndLight !== undefined ? Boolean(options.hasOverheadPipeAndLight) : true;
    const doorStyle = pick(options.doorStyle, ['armored_panel', 'grated_viewport'], 'armored_panel');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasOverheadPipeAndLight, doorStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oxidized_iron: {
            wall: '#5A5E63',
            rust: '#8C4A2B',
            door: '#6A5B52',
            steel: '#363C44',
            brass: '#B88944',
            lamp: '#FF9E2C',
            hazard: '#D49B2A'
        },
        weathered_olive: {
            wall: '#565F54',
            rust: '#7E4528',
            door: '#5D6659',
            steel: '#32383A',
            brass: '#AD8647',
            lamp: '#FF7833',
            hazard: '#C99832'
        },
        hazard_steel: {
            wall: '#4D5662',
            rust: '#944D2A',
            door: '#7B6847',
            steel: '#2E343D',
            brass: '#C99A49',
            lamp: '#FFB02E',
            hazard: '#E0A826'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.08,
        doorH: 2.04,
        jambW: 0.072,
        thresholdH: 0.032,
        doorThick: 0.072,
        rPipe: 0.044,
        rHinge: 0.022,
        rDome: 0.068
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const headerH = L.wallH - L.corniceH - L.doorH;
    const leafW = L.doorW - L.jambW * 2 - 0.016;
    const leafH = L.doorH - L.jambW - L.thresholdH - 0.014;

    const matWall = makeMat('mat_rusted_wall', 'primary_surface', {
        color: pal.wall,
        roughness: 0.78,
        metalness: 0.28,
        hdrMetalness: 0.48,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matRust = makeMat('mat_rust_oxide', 'secondary_trim', {
        color: pal.rust,
        roughness: 0.90,
        metalness: 0.08,
        hdrMetalness: 0.16,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_door_plate', 'primary_surface', {
        color: pal.door,
        roughness: 0.66,
        metalness: 0.38,
        hdrMetalness: 0.62,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_dark_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_worn_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
        color: '#9EC5D6',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matLamp = makeMat('mat_bulkhead_lamp', 'emissive_core', {
        color: lampHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHeaderMat = makeCanvasDecal('decal_header_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#2B2F35';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.5, 0);
            ctx.lineTo(x + h * 0.5, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#262A30';
        ctx.fillRect(10, 26, w - 20, h - 52);
        ctx.strokeStyle = '#8C4A2B';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 26, w - 20, h - 52);
        ctx.fillStyle = '#E8DEC8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 // CAUTION', w * 0.5, h * 0.5 + 1, w - 36);
    }, { width: 512, height: 128, roughness: 0.82, metalness: 0.08 });

    const decalDoorMat = makeCanvasDecal('decal_door_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-04', w * 0.5, h * 0.42, w - 52);
        ctx.fillStyle = '#D9CFC0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AUTHORIZED ONLY', w * 0.5, h * 0.72, w - 52);
    }, { width: 256, height: 160, roughness: 0.84, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_rusted_wall) matByName.mat_rusted_wall.color.set(p.wall);
        if (matByName.mat_rust_oxide) matByName.mat_rust_oxide.color.set(p.rust);
        if (matByName.mat_door_plate) matByName.mat_door_plate.color.set(p.door);
        if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.steel);
        if (matByName.mat_worn_brass) matByName.mat_worn_brass.color.set(p.brass);
        if (matByName.mat_bulkhead_lamp) {
            matByName.mat_bulkhead_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_bulkhead_lamp, lHex, 0.35);
            setNightEmissive(matByName.mat_bulkhead_lamp, lHex, 1.55);
        }
    });

    // --- 1. Primary 2.000m Grid-Locked Structural Frame ---
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.036, 0.010, 1, 2.5));
    const recessW = sidePierW - 0.10;
    const recessH = Math.max(0.8, L.doorH - L.dadoH - 0.24);
    const recessGeo = makeRecessedPanel(recessW, recessH, 0.036, 0.036, 0.024, 0.008, { upAxis: '+z' });
    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, pierH - L.dadoH - 0.10, 0.044, 0.008, 1, 2.6));

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matRust);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const frontRecess = makeMesh(`wall_recess_${tag}`, recessGeo, matSteel);
        frontRecess.position.set(px, L.dadoH + recessH * 0.5 + 0.12, L.wallD * 0.5 + 0.018);
        animGroup.add(frontRecess);

        const backRib = makeMesh(`wall_back_rib_${tag}`, backRibGeo, matSteel);
        backRib.position.set(px, L.dadoH + (pierH - L.dadoH - 0.10) * 0.5 + 0.04, -L.wallD * 0.5 - 0.016);
        animGroup.add(backRib);

        const brace = makeStrutBetween(
            `wall_back_brace_${tag}`,
            [px - sgn * 0.14, L.dadoH + 0.06, -L.wallD * 0.5 - 0.012],
            [px + sgn * 0.12, pierH - 0.12, -L.wallD * 0.5 - 0.012],
            0.020,
            matRust,
            { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
        brace.castShadow = true;
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    recessGeo.dispose();
    backRibGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.036, 0.044, 0.006, 1, 2.5));
    for (const [tag, zOff] of [['f', (L.wallD + 0.06) * 0.5 - 0.022], ['b', -(L.wallD + 0.06) * 0.5 + 0.022]]) {
        const flange = makeMesh(`cornice_flange_${tag}`, flangeGeo, matRust);
        flange.position.set(0, L.wallH - 0.018, zOff);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // --- 2. Heavy Steel Door Jamb, Lintel, Gussets & Threshold ---
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH, L.wallD + 0.048, 0.010, 1, 2.5));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0, -0.16]], L.wallD + 0.064, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matSteel));
        jamb.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), L.doorH * 0.5, 0);
        animGroup.add(jamb);

        const gusset = makeMesh(`jamb_gusset_${tag}`, gussetGeo, matRust);
        gusset.position.set(sgn * (L.doorW * 0.5 - L.jambW), L.doorH - L.jambW, 0);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    jambGeo.dispose();
    gussetGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'door_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.jambW * 2, L.jambW, L.wallD + 0.048, 0.010, 1, 2.5)),
        matSteel
    ));
    lintel.position.set(0, L.doorH - L.jambW * 0.5, 0);
    animGroup.add(lintel);

    const threshold = markNamedPart(makeMesh(
        'door_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - L.jambW * 2, L.thresholdH, L.wallD + 0.024, 0.006, 1, 2.5)),
        matRust
    ));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    // --- 3. Asymmetric Rust Patches, Keypad, Rear Junction Box & Header Stencil ---
    const rustPatchSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.008, 0.24, 0.16],
        [0.74, 1.96, L.wallD * 0.5 + 0.008, 0.22, 0.14],
        [-0.76, 1.66, -L.wallD * 0.5 - 0.008, 0.26, 0.18],
        [0.75, 0.84, -L.wallD * 0.5 - 0.008, 0.22, 0.15]
    ];
    for (let i = 0; i < rustPatchSpecs.length; i++) {
        const [rx, ry, rz, rw, rh] = rustPatchSpecs[i];
        const patch = makeMesh(`rust_patch_${i + 1}`, makeRoundedBox(rw, rh, 0.018, 0.006, 1, 2.4), matRust);
        patch.position.set(rx, ry, rz);
        animGroup.add(patch);
    }

    const keypadBox = markNamedPart(makeMesh('jamb_keypad_box', makeRoundedBox(0.11, 0.16, 0.048, 0.008, 1, 2.5), matSteel));
    keypadBox.position.set(0.76, 1.24, L.wallD * 0.5 + 0.024);
    animGroup.add(keypadBox);

    const keypadLed = makeMesh('jamb_keypad_led', makeRoundedBox(0.042, 0.018, 0.012, 0.003, 1, 2.4), matLamp, false);
    keypadLed.position.set(0.76, 1.28, L.wallD * 0.5 + 0.048);
    animGroup.add(keypadLed);

    const rearBox = makeMesh('rear_junction_box', makeRoundedBox(0.18, 0.22, 0.068, 0.010, 1, 2.5), matSteel);
    rearBox.position.set(-0.76, 1.18, -L.wallD * 0.5 - 0.032);
    animGroup.add(rearBox);

    makeStrutBetween(
        'rear_conduit_pipe',
        [-0.76, 1.28, -L.wallD * 0.5 - 0.032],
        [-0.76, L.wallH - L.corniceH - 0.02, -L.wallD * 0.5 - 0.032],
        0.018,
        matRust,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
    );

    const headerSignW = Math.min(0.86, L.doorW - 0.16);
    const headerSignH = Math.min(0.20, headerH - 0.08);
    if (headerSignH >= 0.10) {
        mountSurfaceDecal('header_hazard_sign', headerMesh, decalHeaderMat, [headerSignW, headerSignH], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [0, 0]
        });
    }

    // --- 4. Articulated Rusted Metal Door (hinge_mechanism) ---
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.doorW * 0.5 + L.jambW + 0.008, 0, L.wallD * 0.5 - 0.024],
        {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafCenterY = L.thresholdH + 0.008 + leafH * 0.5;
    const doorLeaf = markNamedPart(makeMesh(
        'door_leaf_panel',
        makeRoundedBox(leafW, leafH, L.doorThick, 0.010, 2, 2.5),
        matDoor
    ));
    doorLeaf.position.set(leafW * 0.5, leafCenterY, 0);
    doorOff.add(doorLeaf);

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.04, 0.078, L.doorThick + 0.022, 0.008, 1, 2.6));
    for (const [bi, by] of [[1, L.thresholdH + 0.22], [2, L.thresholdH + 0.94], [3, L.thresholdH + leafH - 0.16]]) {
        const bar = makeMesh(`door_crossbar_${bi}`, barGeo, matSteel);
        bar.position.set(leafW * 0.5, by, 0);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const hingeGeo = makeLatheProfile(
        [[0, -0.055], [L.rHinge, -0.055], [L.rHinge, 0.055], [0, 0.055]],
        10
    );
    for (const [hi, hy] of [[1, 0.34], [2, 1.02], [3, 1.70]]) {
        const hinge = makeMesh(`door_hinge_${hi}`, hingeGeo, matBrass);
        hinge.position.set(0, hy, L.doorThick * 0.5 + 0.010);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    const lockPlate = makeMesh('door_lock_plate', makeRoundedBox(0.095, 0.22, 0.016, 0.006, 1, 2.5), matSteel);
    lockPlate.position.set(leafW - 0.11, 0.98, L.doorThick * 0.5 + 0.008);
    doorOff.add(lockPlate);

    const leverHandle = markNamedPart(makeMesh('door_lever_handle', makeRoundedBox(0.13, 0.026, 0.032, 0.008, 1, 2.5), matBrass));
    leverHandle.position.set(leafW - 0.15, 0.98, L.doorThick * 0.5 + 0.042);
    doorOff.add(leverHandle);

    makeStrutBetween(
        'door_handle_spindle',
        [leafW - 0.11, 0.98, L.doorThick * 0.5],
        [leafW - 0.11, 0.98, L.doorThick * 0.5 + 0.042],
        0.012,
        matBrass,
        { embed: 0.010, radialSeg: 8, parent: doorOff }
    );

    const panicBar = makeMesh('door_panic_bar', makeRoundedBox(leafW * 0.72, 0.036, 0.032, 0.008, 1, 2.5), matBrass);
    panicBar.position.set(leafW * 0.5, 0.98, -L.doorThick * 0.5 - 0.044);
    doorOff.add(panicBar);

    for (const [mi, mx] of [[1, leafW * 0.18], [2, leafW * 0.82]]) {
        makeStrutBetween(
            `door_panic_mount_${mi}`,
            [mx, 0.98, -L.doorThick * 0.5],
            [mx, 0.98, -L.doorThick * 0.5 - 0.044],
            0.012,
            matSteel,
            { embed: 0.010, radialSeg: 8, parent: doorOff }
        );
    }

    if (doorStyle === 'armored_panel') {
        const lowerPanel = makeMesh(
            'door_armor_recess_low',
            makeRecessedPanel(leafW - 0.16, 0.54, 0.026, 0.032, 0.018, 0.006, { upAxis: '+z' }),
            matRust
        );
        lowerPanel.position.set(leafW * 0.5, L.thresholdH + 0.58, L.doorThick * 0.5 + 0.012);
        doorOff.add(lowerPanel);

        const upperPanel = makeMesh(
            'door_armor_recess_high',
            makeRecessedPanel(leafW - 0.16, 0.64, 0.026, 0.032, 0.018, 0.006, { upAxis: '+z' }),
            matRust
        );
        upperPanel.position.set(leafW * 0.5, L.thresholdH + 1.38, L.doorThick * 0.5 + 0.012);
        doorOff.add(upperPanel);

        makeStrutBetween(
            'door_diag_brace_1',
            [0.14, L.thresholdH + 0.28, -L.doorThick * 0.5 - 0.010],
            [leafW - 0.14, L.thresholdH + 0.88, -L.doorThick * 0.5 - 0.010],
            0.018,
            matSteel,
            { embed: 0.010, radialSeg: 6, parent: doorOff }
        );
        makeStrutBetween(
            'door_diag_brace_2',
            [0.14, L.thresholdH + 1.04, -L.doorThick * 0.5 - 0.010],
            [leafW - 0.14, L.thresholdH + 1.72, -L.doorThick * 0.5 - 0.010],
            0.018,
            matSteel,
            { embed: 0.010, radialSeg: 6, parent: doorOff }
        );

        mountSurfaceDecal('door_stencil_decal', doorLeaf, decalDoorMat, [0.42, 0.26], {
            face: '+z',
            surfaceOffset: 0.028,
            offsetUV: [0, 0.34]
        });
    } else {
        const vpW = 0.44;
        const vpH = 0.38;
        const vpY = L.thresholdH + 1.42;
        const vpFrame = markNamedPart(makeMesh(
            'door_viewport_frame',
            makeRecessedPanel(vpW, vpH, L.doorThick + 0.034, 0.044, 0.024, 0.008, { upAxis: '+z' }),
            matSteel
        ));
        vpFrame.position.set(leafW * 0.5, vpY, 0);
        doorOff.add(vpFrame);

        const vpGlass = makeMesh('door_viewport_glass', makeRoundedBox(vpW - 0.09, vpH - 0.09, 0.016, 0.004, 1, 2.4), matGlass, false);
        vpGlass.position.set(leafW * 0.5, vpY, L.doorThick * 0.5 + 0.004);
        doorOff.add(vpGlass);

        const grateGeo = makeLatheProfile([[0, -vpH * 0.42], [0.009, -vpH * 0.42], [0.009, vpH * 0.42], [0, vpH * 0.42]], 8);
        for (const [gi, gx] of [[1, -0.10], [2, 0], [3, 0.10]]) {
            const bar = makeMesh(`door_grate_bar_${gi}`, grateGeo, matRust);
            bar.position.set(leafW * 0.5 + gx, vpY, L.doorThick * 0.5 + 0.020);
            doorOff.add(bar);
        }
        grateGeo.dispose();

        mountSurfaceDecal('door_stencil_decal', doorLeaf, decalDoorMat, [0.42, 0.26], {
            face: '+z',
            surfaceOffset: 0.006,
            offsetUV: [0, -0.34]
        });
    }

    // --- 5. Optional Overhead Rusted Pipe & Caged Bulkhead Light ---
    if (hasOverheadPipeAndLight) {
        const pipeY = L.wallH - L.corniceH - 0.09;
        const pipeZ = L.wallD * 0.5 + 0.075;
        const pipeLen = L.wallW - 0.08;
        const pipeGeo = makeLatheProfile(
            [[0, -pipeLen * 0.5], [L.rPipe, -pipeLen * 0.5], [L.rPipe, pipeLen * 0.5], [0, pipeLen * 0.5]],
            12
        );
        const overheadPipe = markNamedPart(makeMesh('overhead_conduit_pipe', pipeGeo, matRust));
        overheadPipe.rotation.z = -Math.PI * 0.5;
        overheadPipe.position.set(0, pipeY, pipeZ);
        animGroup.add(overheadPipe);
        pipeGeo.dispose();

        const collarGeo = makeLatheProfile(
            [[0, -0.024], [L.rPipe + 0.016, -0.024], [L.rPipe + 0.016, 0.024], [0, 0.024]],
            12
        );
        for (const [ci, cx] of [[1, -0.66], [2, 0.66]]) {
            const collar = makeMesh(`overhead_pipe_collar_${ci}`, collarGeo, matSteel);
            collar.rotation.z = -Math.PI * 0.5;
            collar.position.set(cx, pipeY, pipeZ);
            animGroup.add(collar);

            makeStrutBetween(
                `overhead_pipe_mount_${ci}`,
                [cx, pipeY, L.wallD * 0.5 - 0.01],
                [cx, pipeY, pipeZ],
                0.016,
                matSteel,
                { embed: 0.012, radialSeg: 8, parent: animGroup }
            );
        }
        collarGeo.dispose();

        const lampY = L.doorH + Math.min(0.28, headerH * 0.5);
        const lampZ = L.wallD * 0.5 + 0.022;
        const lampBase = markNamedPart(makeMesh(
            'bulkhead_lamp_base',
            makeLatheProfile([[0, 0], [L.rDome + 0.020, 0], [L.rDome + 0.016, 0.032], [0, 0.032]], 12),
            matSteel
        ));
        lampBase.rotation.x = Math.PI * 0.5;
        lampBase.position.set(0.68, lampY, lampZ - 0.016);
        animGroup.add(lampBase);

        const lampBulb = makeMesh(
            'bulkhead_lamp_bulb',
            new THREE.SphereGeometry(L.rDome * 0.64, 10, 8),
            matLamp,
            false
        );
        lampBulb.position.set(0.68, lampY, lampZ + 0.026);
        animGroup.add(lampBulb);

        const lampGlass = makeMesh(
            'bulkhead_lamp_dome',
            new THREE.SphereGeometry(L.rDome, 12, 10),
            matGlass,
            false
        );
        lampGlass.position.set(0.68, lampY, lampZ + 0.022);
        animGroup.add(lampGlass);

        const cageGeo = new THREE.TorusGeometry(L.rDome + 0.008, 0.007, 6, 14);
        const cageV = makeMesh('bulkhead_lamp_cage_v', cageGeo, matSteel);
        cageV.position.set(0.68, lampY, lampZ + 0.022);
        cageV.rotation.y = Math.PI * 0.5;
        const cageH = makeMesh('bulkhead_lamp_cage_h', cageGeo, matSteel);
        cageH.position.set(0.68, lampY, lampZ + 0.022);
        cageH.rotation.x = Math.PI * 0.5;
        animGroup.add(cageV, cageH);
        cageGeo.dispose();
    }

    // --- 6. Modular Snap Sockets & Walkthrough Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.76, 1.56, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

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