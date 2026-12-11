// Asset: modular_bunker_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked reinforced concrete bulkhead with articulated steel blast door, vault wheel, viewport, and security beacon.

export const meta = {
    id: 'modular_bunker_door',
    name: 'Modular Bunker Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_blast_door', 'tiling_wall', 'vault_lock_wheel'],
    sceneTags: ['bunker', 'door', 'modular', 'blast_door', 'industrial', 'military', 'concrete'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_olive', options: ['concrete_olive', 'vault_steel', 'rust_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasViewport: { type: 'boolean', group: 'structure', default: true },
        hasSecurityPanel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sealed Olive Bunker',
            values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 3.0, hasViewport: true, hasSecurityPanel: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'concrete_olive', accentColor: '', wallHeight: 2.6, hasViewport: false, hasSecurityPanel: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Vault Door',
            values: { colorway: 'vault_steel', accentColor: '', wallHeight: 3.4, hasViewport: true, hasSecurityPanel: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Red Alert Night',
            values: { colorway: 'vault_steel', accentColor: '#FF4D2E', wallHeight: 3.2, hasViewport: true, hasSecurityPanel: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rust Outpost Blind Leaf',
            values: { colorway: 'rust_outpost', accentColor: '#FFB300', wallHeight: 2.8, hasViewport: false, hasSecurityPanel: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_bunker_wall', 'modular_bunker_corner', 'bunker_supply_crate', 'bunker_vent_bulkhead'],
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

    const colorway = pick(options.colorway, ['concrete_olive', 'vault_steel', 'rust_outpost'], 'concrete_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasViewport = options.hasViewport !== undefined ? Boolean(options.hasViewport) : true;
    const hasSecurityPanel = options.hasSecurityPanel !== undefined ? Boolean(options.hasSecurityPanel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasViewport, hasSecurityPanel, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_olive: {
            concrete: '#767D84', trim: '#535A63', door: '#4E5D4E', steel: '#3B424B',
            hazard: '#D89E28', glass: '#7FA8B8', beacon: '#FF9E2C'
        },
        vault_steel: {
            concrete: '#6A737E', trim: '#474F5A', door: '#455466', steel: '#343B45',
            hazard: '#E0A42A', glass: '#8FD3F4', beacon: '#00E5FF'
        },
        rust_outpost: {
            concrete: '#82776C', trim: '#5E5349', door: '#6E4B3A', steel: '#3A3634',
            hazard: '#C98A2B', glass: '#9BB0A8', beacon: '#FF6B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.12,
        doorH: 2.04,
        frameThick: 0.085,
        leafThick: 0.092,
        rWheel: 0.165,
        rHinge: 0.036,
        rBeacon: 0.052,
        rPipe: 0.032
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDoor = makeMat('mat_bunker_door', 'primary_surface', {
        color: pal.door, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.14
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A42A';
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h, h);
            ctx.lineTo(x - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1B1F25';
        ctx.fillRect(24, h * 0.26, w - 48, h * 0.48);
        ctx.strokeStyle = '#E0A42A';
        ctx.lineWidth = 5;
        ctx.strokeRect(24, h * 0.26, w - 48, h * 0.48);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLAST DOOR // 04', w * 0.5, h * 0.5, w - 72);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.12, transparent: true });

    const matKeypadDecal = makeCanvasDecal('mat_bunker_keypad', (ctx, w, h) => {
        ctx.fillStyle = '#1A2026';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#102A33';
        ctx.fillRect(20, 18, w - 40, 56);
        ctx.strokeStyle = '#38B6C9';
        ctx.lineWidth = 4;
        ctx.strokeRect(20, 18, w - 40, 56);
        ctx.fillStyle = '#6CE5F5';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCKED', w * 0.5, 46, w - 56);
        ctx.fillStyle = '#4A5562';
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillRect(28 + c * 68, 92 + r * 36, 52, 24);
            }
        }
    }, {
        width: 256, height: 256, roughness: 0.32, metalness: 0.10, transparent: false,
        dayEmissive: '#1D6A7A', dayEmissiveIntensity: 0.22,
        nightEmissive: '#38D6F0', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_olive;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_door) matByName.mat_bunker_door.color.set(p.door);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_glass) matByName.mat_bunker_glass.color.set(p.glass);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.35);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Concrete Bulkhead ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.014, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, pierH - L.dadoH - 0.04, 0.075, 0.012, 1, 2.5));
    const tieGeo = makeRoundedBox(0.068, 0.068, 0.018, 0.008, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5 - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const rearButtress = makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim);
        rearButtress.position.set(sgn * 0.78, L.dadoH + (pierH - L.dadoH) * 0.5, -L.wallD * 0.5 - 0.032);
        animGroup.add(rearButtress);

        for (const [ti, ty] of [[1, 0.92], [2, 1.76]]) {
            const tieF = makeMesh(`formwork_tie_f_${tag}_${ti}`, tieGeo, matSteel);
            tieF.position.set(sgn * 0.80, ty, L.wallD * 0.5 + 0.006);
            animGroup.add(tieF);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    buttressGeo.dispose();
    tieGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matConcrete));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const lugPts = [[-0.07, 0], [0.07, 0], [0.05, 0.09], [-0.05, 0.09]];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.038, 0.008, { axis: 'z', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`roof_lifting_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.68, L.wallH - 0.012, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 2. Armored Steel Door Frame & Recessed Airlock Vestibule ----
    const frameDepth = L.wallD + 0.048;
    const frameSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.doorH + L.frameThick, frameDepth, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frameSide = markNamedPart(makeMesh(`door_frame_${tag}`, frameSideGeo, matSteel));
        frameSide.position.set(sgn * (L.doorW * 0.5 + L.frameThick * 0.5 - 0.01), (L.doorH + L.frameThick) * 0.5, 0);
        animGroup.add(frameSide);
    }
    frameSideGeo.dispose();

    const frameTop = markNamedPart(makeMesh('door_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.frameThick * 2 - 0.02, L.frameThick + 0.02, frameDepth + 0.012, 0.012, 1, 2.6)), matSteel));
    frameTop.position.set(0, L.doorH + L.frameThick * 0.5, 0);
    animGroup.add(frameTop);

    const threshold = makeMesh('door_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02, 0.052, frameDepth + 0.02, 0.008, 1, 2.6)), matSteel);
    threshold.position.set(0, 0.026, 0);
    animGroup.add(threshold);

    const hazardSill = makeMesh('door_threshold_hazard', makeRoundedBox(L.doorW - 0.08, 0.018, 0.042, 0.004, 1, 2.6), matHazard);
    hazardSill.position.set(0, 0.056, L.wallD * 0.5 + 0.004);
    animGroup.add(hazardSill);

    const vestibule = markNamedPart(makeMesh('gate_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH - 0.05, 0.28, 0.055, 0.22, 0.010), matTrim));
    vestibule.position.set(0, 0.05 + (L.doorH - 0.05) * 0.5, -0.02);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // ---- 3. Articulated Heavy Blast Door Leaf (Zeroed Hinge Pivot) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.036, 0, L.wallD * 0.5 + 0.008], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.068;
    const leafH = L.doorH - 0.064;
    const doorLeaf = markNamedPart(makeMesh('bunker_door_leaf', makeRoundedBox(leafW, leafH, L.leafThick, 0.016, 2, 2.4), matDoor));
    doorLeaf.position.set(leafW * 0.5, 0.056 + leafH * 0.5, 0);
    doorOff.add(doorLeaf);

    // Chamfered octagonal blast armor plate on front face
    const octPts = [
        [-0.38, -0.44], [0.38, -0.44], [0.44, -0.36], [0.44, 0.36],
        [0.38, 0.44], [-0.38, 0.44], [-0.44, 0.36], [-0.44, -0.36]
    ];
    const armorPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.024, 0.008, { axis: 'z', cornerRadius: 0.012 }));
    const armorPlate = makeMesh('door_armor_plate', armorPlateGeo, matSteel);
    armorPlate.position.set(leafW * 0.5, 0.96, L.leafThick * 0.5 + 0.004);
    doorOff.add(armorPlate);
    armorPlateGeo.dispose();

    // Front & back horizontal reinforcement ribs
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.064, 0.024, 0.008, 1, 2.6));
    for (const [ri, ry] of [[1, 0.32], [2, 1.72]]) {
        const ribF = makeMesh(`door_rib_f_${ri}`, ribGeo, matSteel);
        ribF.position.set(leafW * 0.5, ry, L.leafThick * 0.5 + 0.012);
        const ribB = makeMesh(`door_rib_b_${ri}`, ribGeo, matSteel);
        ribB.position.set(leafW * 0.5, ry, -L.leafThick * 0.5 - 0.012);
        doorOff.add(ribF, ribB);
    }
    ribGeo.dispose();

    // Back-face emergency release handle (back_34 detail)
    const backHandleBar = makeMesh('door_back_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.036, 0.048, 0.008, 1, 2.6)), matHazard);
    backHandleBar.position.set(leafW * 0.72, 1.02, -L.leafThick * 0.5 - 0.028);
    doorOff.add(backHandleBar);

    // Heavy machined hinge barrels bridging frame and leaf
    const hingeProfile = [[0, -0.10], [L.rHinge, -0.10], [L.rHinge, -0.075], [L.rHinge * 0.82, -0.07], [L.rHinge * 0.82, 0.07], [L.rHinge, 0.075], [L.rHinge, 0.10], [0, 0.10]];
    const hingeGeo = makeLatheProfile(hingeProfile, 12);
    for (const [hi, hy] of [[1, 0.48], [2, 1.56]]) {
        const barrel = makeMesh(`door_hinge_barrel_${hi}`, hingeGeo, matSteel);
        barrel.position.set(0.004, hy, L.leafThick * 0.5 + 0.006);
        doorOff.add(barrel);
    }
    hingeGeo.dispose();

    // Sliding steel dog locking bolts on latch edge
    const boltGeo = makeRoundedBox(0.095, 0.044, 0.044, 0.008, 1, 2.6);
    for (const [bi, by] of [[1, 0.66], [2, 1.32]]) {
        const bolt = makeMesh(`door_lock_bolt_${bi}`, boltGeo, matSteel);
        bolt.position.set(leafW - 0.012, by, 0);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    // Hazard stencil decal on lower front blast leaf
    mountSurfaceDecal('door_hazard_decal', doorLeaf, matStencilDecal, [leafW * 0.74, 0.22], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.58], conformToSurface: 'auto', parent: doorOff
    });

    // ---- 4. Articulated Vault Locking Wheel (Mounted on doorOff) ----
    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOff, [leafW * 0.54, 0.96, L.leafThick * 0.5 + 0.068], {
        role: 'lock_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, openAmount * 2.2] });

    const hubProfile = [[0, -0.055], [0.056, -0.055], [0.056, 0.015], [0.042, 0.032], [0, 0.032]];
    const hubGeo = makeLatheProfile(hubProfile, 14);
    hubGeo.rotateX(Math.PI * 0.5);
    const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matSteel));
    wheelOff.add(wheelHub);
    hubGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.022, 10, 22);
    const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', rimGeo, matHazard));
    wheelOff.add(wheelRim);
    rimGeo.dispose();

    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) * 0.5 + Math.PI * 0.25;
        makeStrutBetween(
            `vault_wheel_spoke_${si + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0],
            0.015, matSteel, { embed: 0.014, radialSeg: 8, parent: wheelOff }
        );
    }

    // ---- 5. Optional Armored Ballistic Viewport (Structure Knob 1) ----
    if (hasViewport) {
        const vpY = 1.54;
        const vpW = 0.42;
        const vpH = 0.20;
        const vpBezel = markNamedPart(makeMesh('door_viewport_bezel', makeRecessedPanel(vpW, vpH, 0.052, 0.036, 0.032, 0.008), matSteel));
        vpBezel.position.set(leafW * 0.5, vpY, L.leafThick * 0.5 + 0.018);
        doorOff.add(vpBezel);

        const vpGlass = makeMesh('door_viewport_glass', makeRoundedBox(vpW - 0.072, vpH - 0.072, 0.014, 0.004, 1, 2.5), matGlass, false);
        vpGlass.position.set(leafW * 0.5, vpY, L.leafThick * 0.5 + 0.024);
        doorOff.add(vpGlass);

        const barGeo = makeRoundedBox(0.016, vpH - 0.064, 0.016, 0.004, 1, 2.5);
        for (const [gi, gx] of [[1, -0.075], [2, 0.075]]) {
            const gBar = makeMesh(`door_viewport_bar_${gi}`, barGeo, matSteel);
            gBar.position.set(leafW * 0.5 + gx, vpY, L.leafThick * 0.5 + 0.042);
            doorOff.add(gBar);
        }
        barGeo.dispose();
    }

    // ---- 6. Optional Security Keypad, Warning Beacon & Rear Conduit (Structure Knob 2) ----
    if (hasSecurityPanel) {
        const kpX = 0.77;
        const kpY = 1.24;
        const kpBox = markNamedPart(makeMesh('security_keypad_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.26, 0.075, 0.012, 1, 2.5)), matSteel));
        kpBox.position.set(kpX, kpY, L.wallD * 0.5 + 0.028);
        animGroup.add(kpBox);

        mountSurfaceDecal('security_keypad_face', kpBox, matKeypadDecal, [0.145, 0.205], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const kpLed = makeMesh('security_keypad_led', makeRoundedBox(0.082, 0.018, 0.016, 0.005, 1, 2.5), matBeacon, false);
        kpLed.position.set(kpX, kpY + 0.145, L.wallD * 0.5 + 0.042);
        animGroup.add(kpLed);

        const beaconY = L.doorH + Math.min(headerH * 0.56, 0.34);
        const beaconBase = markNamedPart(makeMesh('warning_beacon_base', makeRoundedBox(0.15, 0.11, 0.12, 0.012, 1, 2.5), matSteel));
        beaconBase.position.set(0, beaconY, L.wallD * 0.5 + 0.048);
        animGroup.add(beaconBase);

        const lensProfile = [[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.068], [L.rBeacon * 0.72, 0.105], [0, 0.112]];
        const lensGeo = makeLatheProfile(lensProfile, 14);
        const beaconLens = markNamedPart(makeMesh('warning_beacon_lens', lensGeo, matBeacon, false));
        beaconLens.position.set(0, beaconY + 0.052, L.wallD * 0.5 + 0.062);
        animGroup.add(beaconLens);
        lensGeo.dispose();

        const cageGeo = new THREE.TorusGeometry(L.rBeacon + 0.012, 0.007, 6, 14);
        cageGeo.rotateX(Math.PI * 0.5);
        for (const [ci, cy] of [[1, 0.072], [2, 0.118]]) {
            const ring = makeMesh(`warning_beacon_cage_${ci}`, cageGeo, matSteel);
            ring.position.set(0, beaconY + cy, L.wallD * 0.5 + 0.062);
            animGroup.add(ring);
        }
        cageGeo.dispose();

        // Rear horizontal steel conduit & mounting clamps (clamped strictly inside |x| <= 0.96)
        const conduitY = L.wallH - L.corniceH - 0.18;
        const conduitZ = -L.wallD * 0.5 - 0.042;
        makeStrutBetween('rear_conduit_pipe', [-0.95, conduitY, conduitZ], [0.95, conduitY, conduitZ], L.rPipe, matSteel, { embed: 0.0, radialSeg: 10, parent: animGroup });

        const clampGeo = makeRoundedBox(0.056, 0.095, 0.088, 0.008, 1, 2.5);
        for (const [ci, cx] of [[1, -0.68], [2, 0.68]]) {
            const cMesh = makeMesh(`rear_conduit_clamp_${ci}`, clampGeo, matHazard);
            cMesh.position.set(cx, conduitY, -L.wallD * 0.5 - 0.026);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();
    }

    // ---- 7. Standard 2m Modular Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.06, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'architecture' });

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