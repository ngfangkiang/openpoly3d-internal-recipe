// Asset: prison_steel_door | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Heavy Prison Cell Steel Door Module with Articulated Hinge & Vestibule
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Align: locked (2.000m)

export const meta = {
    id: 'prison_steel_door',
    name: 'Prison Steel Door',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'security_lock'],
    sceneTags: ['prison', 'steel', 'door', 'cell', 'security', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'max_security', options: ['max_security', 'rust_cellblock', 'clean_facility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasFoodSlot: { type: 'boolean', group: 'structure', default: true },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Max-Sec Cell Door', values: { colorway: 'max_security', accentColor: '', wallHeight: 3.0, hasFoodSlot: true, hasSecurityLight: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'max_security', accentColor: '', wallHeight: 2.6, hasFoodSlot: false, hasSecurityLight: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Facility', values: { colorway: 'clean_facility', accentColor: '', wallHeight: 3.4, hasFoodSlot: true, hasSecurityLight: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night Alert', values: { colorway: 'max_security', accentColor: '#FF4B3E', wallHeight: 2.8, hasFoodSlot: false, hasSecurityLight: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Rust Cellblock Ajar', values: { colorway: 'rust_cellblock', accentColor: '#FF9E2C', wallHeight: 3.2, hasFoodSlot: true, hasSecurityLight: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_cell_bars_wall', 'prison_concrete_wall', 'prison_watchtower_gate', 'prison_security_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['max_security', 'rust_cellblock', 'clean_facility'], 'max_security');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasFoodSlot = options.hasFoodSlot !== undefined ? Boolean(options.hasFoodSlot) : true;
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasFoodSlot, hasSecurityLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        max_security: { concrete: '#78808A', concreteTrim: '#525964', steel: '#5F6E7D', iron: '#353C45', chrome: '#B8C4D0', glass: '#8FD3F4', led: '#FF4B3E', stencil: '#E6B422' },
        rust_cellblock: { concrete: '#7A766E', concreteTrim: '#555049', steel: '#6C5A50', iron: '#383432', chrome: '#A6ADB5', glass: '#9CB8C4', led: '#FF9E2C', stencil: '#D98C36' },
        clean_facility: { concrete: '#B4BDC7', concreteTrim: '#7B8694', steel: '#7D8FA3', iron: '#3E4752', chrome: '#CFD8E2', glass: '#9CE0FF', led: '#00E5FF', stencil: '#F0C419' }
    };
    const pal = PALETTES[colorway] || PALETTES.max_security;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        doorW: 1.06,
        doorH: 2.04,
        doorThick: 0.082,
        frameW: 0.10,
        viewY: 1.56,
        viewW: 0.44,
        viewH: 0.22,
        slotY: 1.02,
        slotW: 0.36,
        slotH: 0.14,
        hasFoodSlot: hasFoodSlot ? 1 : 0,
        hasSecurityLight: hasSecurityLight ? 1 : 0
    });

    const matConcrete = makeMat('mat_prison_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matConcreteTrim = makeMat('mat_prison_trim', 'stone_mineral', {
        color: pal.concreteTrim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_prison_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.72,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_prison_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_prison_chrome', 'secondary_trim', {
        color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_prison_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matLed = makeMat('mat_prison_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matFrontStencil = makeCanvasDecal('mat_cell_stencil_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stencil;
        ctx.fillRect(28, h - 68, w - 56, 36);
        ctx.fillStyle = '#1E2329';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 32);
            ctx.lineTo(sx + 20, h - 32);
            ctx.lineTo(sx + 38, h - 68);
            ctx.lineTo(sx + 18, h - 68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL 04B', w * 0.5, h * 0.42, w - 72);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08 });

    const matBackStencil = makeCanvasDecal('mat_cell_stencil_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262C34';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCKDOWN', w * 0.5, h * 0.38, w - 52);
        ctx.fillStyle = '#E5EBF0';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.68, w - 52);
    }, { width: 256, height: 160, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.max_security;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_prison_concrete) matByName.mat_prison_concrete.color.set(p.concrete);
        if (matByName.mat_prison_trim) matByName.mat_prison_trim.color.set(p.concreteTrim);
        if (matByName.mat_prison_steel) matByName.mat_prison_steel.color.set(p.steel);
        if (matByName.mat_prison_iron) matByName.mat_prison_iron.color.set(p.iron);
        if (matByName.mat_prison_chrome) matByName.mat_prison_chrome.color.set(p.chrome);
        if (matByName.mat_prison_glass) matByName.mat_prison_glass.color.set(p.glass);
        if (matByName.mat_prison_led) {
            matByName.mat_prison_led.color.set(glow);
            setDayEmissive(matByName.mat_prison_led, glow, 0.35);
            setNightEmissive(matByName.mat_prison_led, glow, 1.65);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.032, 0.012, 1, 2.5);
    const bumpGeo = makeRoundedBox(sidePierW - 0.04, 0.075, L.wallD + 0.024, 0.008, 1, 2.6);
    const pierMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matConcreteTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const rail = makeMesh(`wall_bumper_rail_${tag}`, bumpGeo, matConcreteTrim);
        rail.position.set(px, 1.12, 0);
        animGroup.add(rail);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    bumpGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matConcrete));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.052, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matConcreteTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topCapBar = makeMesh('wall_top_cap_rib', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.036, L.wallD - 0.12, 0.008, 1, 2.6)), matIron);
    topCapBar.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(topCapBar);

    const tieGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.018, 8);
    tieGeo.rotateX(Math.PI * 0.5);
    const tieCoords = [
        [-0.77, 0.82, L.wallD * 0.5 + 0.005], [0.77, 0.82, L.wallD * 0.5 + 0.005],
        [-0.77, 2.24, L.wallD * 0.5 + 0.005], [0.77, 2.24, L.wallD * 0.5 + 0.005],
        [-0.77, 0.82, -L.wallD * 0.5 - 0.005], [0.77, 0.82, -L.wallD * 0.5 - 0.005],
        [-0.77, 2.24, -L.wallD * 0.5 - 0.005], [0.77, 2.24, -L.wallD * 0.5 - 0.005]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const tie = makeMesh(`wall_tie_plug_${i + 1}`, tieGeo, matConcreteTrim);
        tie.position.set(tieCoords[i][0], tieCoords[i][1], tieCoords[i][2]);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const vestibule = markNamedPart(makeMesh('door_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.052, 0.20, 0.008), matConcreteTrim));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const threshold = markNamedPart(makeMesh('door_threshold_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.032, L.wallD + 0.04, 0.006, 1, 2.6)), matIron));
    threshold.position.set(0, 0.016, 0);
    animGroup.add(threshold);

    const jambSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.doorH + 0.02, L.wallD + 0.056, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`steel_jamb_${tag}`, jambSideGeo, matIron));
        jamb.position.set(sgn * (L.doorW * 0.5 + L.frameW * 0.36), (L.doorH + 0.02) * 0.5, 0);
        animGroup.add(jamb);
    }
    jambSideGeo.dispose();

    const jambTop = markNamedPart(makeMesh('steel_jamb_top', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + L.frameW * 1.72, L.frameW, L.wallD + 0.068, 0.010, 1, 2.6)), matIron));
    jambTop.position.set(0, L.doorH + L.frameW * 0.5, 0);
    animGroup.add(jambTop);

    const rPin = 0.024;
    const hingeGeo = new THREE.CylinderGeometry(rPin, rPin, 0.14, 10);
    const pinCapGeo = new THREE.CylinderGeometry(rPin * 0.72, rPin * 0.72, 0.17, 8);
    const hingeYs = [0.34, 1.04, 1.74];
    for (let i = 0; i < hingeYs.length; i++) {
        const hKnuckle = makeMesh(`hinge_knuckle_${i + 1}`, hingeGeo, matIron);
        hKnuckle.position.set(-L.doorW * 0.5 + 0.036, hingeYs[i], L.wallD * 0.5 - 0.022);
        const hPin = makeMesh(`hinge_pin_${i + 1}`, pinCapGeo, matChrome);
        hPin.position.set(-L.doorW * 0.5 + 0.036, hingeYs[i], L.wallD * 0.5 - 0.022);
        animGroup.add(hKnuckle, hPin);
    }
    hingeGeo.dispose();
    pinCapGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.042, 0, L.wallD * 0.5 - 0.036], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.084;
    const leafH = L.doorH - 0.052;
    const doorLeaf = markNamedPart(makeMesh('prison_door_leaf', makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, 2.5), matSteel));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5 + 0.032, 0);
    doorOff.add(doorLeaf);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.03, 0.064, L.doorThick + 0.022, 0.008, 1, 2.6));
    for (const [ri, ry] of [[1, 0.34], [2, 1.24], [3, 1.84]]) {
        const rib = makeMesh(`door_rib_${ri}`, ribGeo, matIron);
        rib.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rib);
    }
    ribGeo.dispose();

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, leafH - 0.04, L.doorThick + 0.016, 0.008, 1, 2.6));
    for (const [si, sx] of [['l', 0.045], ['r', leafW - 0.045]]) {
        const stile = makeMesh(`door_stile_${si}`, stileGeo, matIron);
        stile.position.set(sx, leafH * 0.5 + 0.032, 0);
        doorOff.add(stile);
    }
    stileGeo.dispose();

    const rRivet = 0.013;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rivetX = [0.045, leafW * 0.34, leafW * 0.66, leafW - 0.045];
    const rivetY = [0.34, 1.24, 1.84];
    let rIdx = 0;
    for (const ry of rivetY) {
        for (const rx of rivetX) {
            for (const fz of [1, -1]) {
                rIdx++;
                const rv = makeMesh(`door_rivet_${rIdx}`, rivetGeo, matChrome, false);
                rv.position.set(rx, ry, fz * (L.doorThick * 0.5 + 0.011));
                rv.scale.set(1, 1, 0.55);
                doorOff.add(rv);
            }
        }
    }
    rivetGeo.dispose();

    const viewFrame = markNamedPart(makeMesh('door_view_frame', makeRecessedPanel(L.viewW, L.viewH, L.doorThick + 0.036, 0.034, 0.032, 0.006), matIron));
    viewFrame.position.set(leafW * 0.5, L.viewY, 0);
    doorOff.add(viewFrame);

    const viewGlass = makeMesh('door_view_glass', makeRoundedBox(L.viewW - 0.068, L.viewH - 0.068, 0.014, 0.003, 1, 2.4), matGlass, false);
    viewGlass.position.set(leafW * 0.5, L.viewY, 0);
    doorOff.add(viewGlass);

    const rBar = 0.011;
    const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.viewH - 0.042, 8);
    for (const [bi, bx] of [[1, -0.10], [2, 0], [3, 0.10]]) {
        const bar = makeMesh(`door_view_bar_${bi}`, barGeo, matChrome);
        bar.position.set(leafW * 0.5 + bx, L.viewY, 0.022);
        doorOff.add(bar);
        const barBack = makeMesh(`door_view_bar_back_${bi}`, barGeo, matChrome);
        barBack.position.set(leafW * 0.5 + bx, L.viewY, -0.022);
        doorOff.add(barBack);
    }
    barGeo.dispose();

    const lockbox = markNamedPart(makeMesh('door_lockbox', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, L.doorThick + 0.046, 0.010, 1, 2.6)), matIron));
    lockbox.position.set(leafW - 0.11, 0.96, 0);
    doorOff.add(lockbox);

    const boltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.065, 8);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const [bi, by] of [[1, 0.91], [2, 1.01]]) {
        const bolt = makeMesh(`door_deadbolt_${bi}`, boltGeo, matChrome);
        bolt.position.set(leafW + 0.016, by, 0);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    const handlePts = [[0, 0.08, 0], [0, 0.08, 0.068], [0, -0.08, 0.068], [0, -0.08, 0]];
    const handleGeo = makeTaperedTube(handlePts, 0.014, 16, 8, { profile: 'round' });
    const handleFront = markNamedPart(makeMesh('door_handle_front', handleGeo, matChrome));
    handleFront.position.set(leafW - 0.11, 0.96, L.doorThick * 0.5 + 0.018);
    doorOff.add(handleFront);
    const handleBack = makeMesh('door_handle_back', handleGeo, matChrome);
    handleBack.position.set(leafW - 0.11, 0.96, -(L.doorThick * 0.5 + 0.018));
    handleBack.rotation.y = Math.PI;
    doorOff.add(handleBack);
    handleGeo.dispose();

    if (hasFoodSlot) {
        const slotFrame = markNamedPart(makeMesh('food_slot_frame', makeRecessedPanel(L.slotW, L.slotH, L.doorThick + 0.034, 0.028, 0.028, 0.006), matIron));
        slotFrame.position.set(leafW * 0.44, L.slotY, 0);
        doorOff.add(slotFrame);

        const slotFlap = markNamedPart(makeMesh('food_slot_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.056, L.slotH - 0.048, 0.024, 0.006, 1, 2.5)), matSteel));
        slotFlap.position.set(leafW * 0.44, L.slotY, L.doorThick * 0.5 + 0.014);
        doorOff.add(slotFlap);

        const slotLatch = makeMesh('food_slot_latch', makeRoundedBox(0.062, 0.026, 0.022, 0.005, 1, 2.5), matChrome);
        slotLatch.position.set(leafW * 0.44, L.slotY + L.slotH * 0.5 + 0.008, L.doorThick * 0.5 + 0.022);
        doorOff.add(slotLatch);
    }

    mountSurfaceDecal('decal_cell_number_front', doorLeaf, matFrontStencil, [0.42, 0.21], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.34], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_lockdown_back', doorLeaf, matBackStencil, [0.32, 0.20], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.34], conformToSurface: 'auto'
    });

    if (hasSecurityLight) {
        const lampY = Math.min(L.doorH + 0.28, L.wallH - L.corniceH - 0.14);
        const lampBase = markNamedPart(makeMesh('security_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.11, 0.072, 0.012, 1, 2.6)), matIron));
        lampBase.position.set(0, lampY, L.wallD * 0.5 + 0.032);
        animGroup.add(lampBase);

        const lampLens = markNamedPart(makeMesh('security_lamp_lens', makeRoundedBox(0.21, 0.068, 0.062, 0.016, 2, 2.2), matLed, false));
        lampLens.position.set(0, lampY, L.wallD * 0.5 + 0.062);
        animGroup.add(lampLens);

        const rCage = 0.007;
        const cageGeo = makeTaperedTube([[0, 0.044, -0.02], [0, 0.044, 0.042], [0, -0.044, 0.042], [0, -0.044, -0.02]], rCage, 12, 6, { profile: 'round' });
        for (const [ci, cx] of [[1, -0.075], [2, 0], [3, 0.075]]) {
            const cage = makeMesh(`security_lamp_cage_${ci}`, cageGeo, matChrome);
            cage.position.set(cx, lampY, L.wallD * 0.5 + 0.064);
            animGroup.add(cage);
        }
        cageGeo.dispose();

        const conduitPts = [[0.14, lampY, L.wallD * 0.5 + 0.024], [0.76, lampY, L.wallD * 0.5 + 0.024], [0.76, 1.34, L.wallD * 0.5 + 0.024]];
        const conduit = makeMesh('security_conduit_pipe', makeTaperedTube(conduitPts, 0.015, 16, 8, { profile: 'round' }), matIron);
        animGroup.add(conduit);

        const keypad = markNamedPart(makeMesh('security_keypad_front', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.056, 0.010, 1, 2.6)), matIron));
        keypad.position.set(0.76, 1.24, L.wallD * 0.5 + 0.024);
        animGroup.add(keypad);

        const keypadLed = makeMesh('security_keypad_led', makeRoundedBox(0.088, 0.032, 0.018, 0.005, 1, 2.4), matLed, false);
        keypadLed.position.set(0.76, 1.30, L.wallD * 0.5 + 0.050);
        animGroup.add(keypadLed);

        const backIntercom = makeMesh('security_intercom_back', bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.19, 0.048, 0.010, 1, 2.6)), matIron);
        backIntercom.position.set(0.76, 1.24, -(L.wallD * 0.5 + 0.020));
        animGroup.add(backIntercom);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.76, 1.72, L.wallD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([pierMeshes[0]], { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshes[1]], { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([doorLeaf], { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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