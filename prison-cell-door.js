// Asset: prison_cell_door | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Blueprint: 2m grid-locked concrete & heavy steel prison cellblock doorway with hinged barred gate,
// articulated food-tray hatch, mechanical deadbolt, overhead security lamp, and corridor/cell detail.

export const meta = {
    id: 'prison_cell_door',
    name: 'Prison Cell Door',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['prison', 'cell', 'door', 'bars', 'security', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cellblock_concrete', options: ['cellblock_concrete', 'maximum_steel', 'rust_penitentiary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSecurityRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cellblock Standard', values: { colorway: 'cellblock_concrete', accentColor: '', wallHeight: 3.0, barCount: 5, hasSecurityRig: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell', values: { colorway: 'cellblock_concrete', accentColor: '', wallHeight: 2.6, barCount: 3, hasSecurityRig: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Max-Sec Open Gate', values: { colorway: 'maximum_steel', accentColor: '', wallHeight: 3.4, barCount: 7, hasSecurityRig: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Alert Night', values: { colorway: 'maximum_steel', accentColor: '#FF4D4F', wallHeight: 3.0, barCount: 6, hasSecurityRig: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Old Rust Block', values: { colorway: 'rust_penitentiary', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 4, hasSecurityRig: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_bunk_bed', 'prison_guard_tower', 'prison_cell_wall', 'prison_yard_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cellblock_concrete', 'maximum_steel', 'rust_penitentiary'], 'cellblock_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 3, 7, 5);
    const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityRig, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cellblock_concrete: { concrete: '#7D848D', trim: '#565D66', steel: '#4A5460', darkIron: '#2F353D', brass: '#CFA049', lamp: '#FF9E2C', hazard: '#E6B422' },
        maximum_steel: { concrete: '#5E6874', trim: '#3D4550', steel: '#6C7A89', darkIron: '#262C34', brass: '#B8C4D0', lamp: '#00E5FF', hazard: '#E5534B' },
        rust_penitentiary: { concrete: '#7A746C', trim: '#5A5048', steel: '#6A4B3C', darkIron: '#3A2E2A', brass: '#B8843E', lamp: '#FF9E2C', hazard: '#D98A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cellblock_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.04,
        doorH: 2.04,
        sidePierW: (2.0 - 1.04) * 0.5,
        headerH: wallHeight - 0.22 - 2.04,
        leafW: 1.04 - 0.06,
        leafH: 2.04 - 0.06,
        stileW: 0.056,
        stileD: 0.058,
        kickH: 0.18,
        midRailY: 1.02,
        upperRailY: 1.68,
        rBar: 0.014,
        rHinge: 0.017,
        rRivet: 0.0085,
        rConduit: 0.012,
        barCount,
        hasSecurityRig
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cell_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_cell_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLamp = makeMat('mat_cell_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('mat_cell_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, 30);
        ctx.fillRect(0, h - 30, w, 30);
        ctx.fillStyle = '#1C2026';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0); ctx.lineTo(sx + 20, 0); ctx.lineTo(sx + 6, 30); ctx.lineTo(sx - 14, 30);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 30); ctx.lineTo(sx + 20, h - 30); ctx.lineTo(sx + 6, h); ctx.lineTo(sx - 14, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#9AA5B1';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 38, w - 24, h - 76);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL B-04', w * 0.5, h * 0.5 + 4, w - 56);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    const decalKeypadMat = makeCanvasDecal('mat_cell_keypad_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D2228';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#133A3E';
        ctx.fillRect(24, 22, w - 48, 62);
        ctx.fillStyle = '#5AF2E0';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-LOCK', w * 0.5, 54, w - 64);
        ctx.fillStyle = '#7D8894';
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillRect(34 + c * 68, 108 + r * 34, 48, 22);
            }
        }
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cellblock_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_dark_iron) matByName.mat_cell_dark_iron.color.set(p.darkIron);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_lamp) {
            matByName.mat_cell_lamp.color.set(lHex);
            setDayEmissive(matByName.mat_cell_lamp, lHex, 0.30);
            setNightEmissive(matByName.mat_cell_lamp, lHex, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Concrete Structure ----
    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.018, L.dadoH, L.wallD + 0.036, 0.010, 1, smoothVal);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, L.doorH + 0.02, L.wallD + 0.044, 0.010, 1, 2.7));
    let pierLMesh = null;
    let pierRMesh = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`cell_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        if (sgn < 0) pierLMesh = pier; else pierRMesh = pier;

        const dado = makeMesh(`cell_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = markNamedPart(makeMesh(`cell_jamb_${tag}`, jambGeo, matDarkIron));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.027), (L.doorH + 0.02) * 0.5, 0);
        animGroup.add(jamb);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();

    const headerMesh = markNamedPart(makeMesh('cell_wall_header', makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matConcrete));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceMesh = markNamedPart(makeMesh('cell_wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const lintelMesh = markNamedPart(makeMesh('cell_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.18, 0.086, L.wallD + 0.056, 0.010, 1, 2.7)), matDarkIron));
    lintelMesh.position.set(0, L.doorH + 0.043, 0);
    animGroup.add(lintelMesh);

    const thresholdMesh = markNamedPart(makeMesh('cell_door_threshold', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, 0.026, L.wallD + 0.032, 0.006, 1, 2.7)), matDarkIron));
    thresholdMesh.position.set(0, 0.013, 0);
    thresholdMesh.userData.aoOccluder = false;
    animGroup.add(thresholdMesh);

    // Concrete block relief courses & interior back-3/4 formwork details (strictly inboard of |x| <= 0.88)
    const blockGeo = makeRoundedBox(0.24, 0.13, 0.022, 0.006, 1, 2.5);
    const blockCoords = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.008],
        [-0.76, 1.84, L.wallD * 0.5 + 0.008],
        [0.77, 1.98, L.wallD * 0.5 + 0.008],
        [-0.76, 1.18, -L.wallD * 0.5 - 0.008],
        [0.78, 1.56, -L.wallD * 0.5 - 0.008],
        [0.75, 0.78, -L.wallD * 0.5 - 0.008]
    ];
    for (let i = 0; i < blockCoords.length; i++) {
        const blk = makeMesh(`cell_masonry_relief_${i + 1}`, blockGeo, matTrim);
        blk.position.set(blockCoords[i][0], blockCoords[i][1], blockCoords[i][2]);
        animGroup.add(blk);
    }
    blockGeo.dispose();

    // Back-3/4 cell interior ventilation grille on -Z header face
    const ventH = Math.min(0.24, L.headerH - 0.14);
    if (ventH >= 0.14) {
        const ventPanel = markNamedPart(makeMesh('cell_back_vent', makeRecessedPanel(0.46, ventH, 0.044, 0.036, 0.026, 0.006, { upAxis: '-z' }), matDarkIron));
        ventPanel.position.set(0, L.doorH + 0.11 + ventH * 0.5, -L.wallD * 0.5 - 0.014);
        animGroup.add(ventPanel);
        const slatGeo = makeRoundedBox(0.37, 0.016, 0.020, 0.004, 1, 2.5);
        for (let si = 0; si < 3; si++) {
            const slat = makeMesh(`cell_vent_slat_${si + 1}`, slatGeo, matSteel);
            slat.position.set(0, L.doorH + 0.11 + ventH * (0.28 + si * 0.22), -L.wallD * 0.5 - 0.022);
            slat.rotation.x = 0.35;
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // Front cell plaque plate + decal
    const plaqueY = L.doorH + 0.19;
    const plaqueBase = markNamedPart(makeMesh('cell_number_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.17, 0.024, 0.006, 1, 2.7)), matDarkIron));
    plaqueBase.position.set(0, plaqueY, L.wallD * 0.5 + 0.012);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('cell_number_decal', plaqueBase, decalPlaqueMat, [0.40, 0.145], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // ---- 2. Hinged Prison Cell Barred Door (`door_l_pivot` -> `door_open_offset`) ----
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.018, 0, L.wallD * 0.5 - 0.042], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    // 3 heavy barrel hinges along the left hinge axis
    const hingeGeo = makeLatheProfile([
        [0, -0.052], [L.rHinge * 0.72, -0.052], [L.rHinge, -0.042],
        [L.rHinge, 0.042], [L.rHinge * 0.72, 0.052], [0, 0.052]
    ], 10);
    for (const [hi, hy] of [[1, 0.34], [2, 1.02], [3, 1.72]]) {
        const hinge = makeMesh(`door_hinge_${hi}`, hingeGeo, matBrass);
        hinge.position.set(-L.doorW * 0.5 + 0.018, hy, L.wallD * 0.5 - 0.042);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    // Left & right vertical door stiles
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.stileD, 0.008, 1, 2.7));
    const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matSteel));
    stileL.position.set(L.stileW * 0.5 + 0.012, 0.03 + L.leafH * 0.5, 0);
    const stileR = markNamedPart(makeMesh('door_stile_r', stileGeo, matSteel));
    stileR.position.set(L.leafW - L.stileW * 0.5, 0.03 + L.leafH * 0.5, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    const innerSpanW = L.leafW - L.stileW * 2 - 0.012;
    const innerCenterX = 0.012 + L.stileW + innerSpanW * 0.5;

    // Top rail, bottom kickplate, mid lock cross-rail, upper tie rail
    const topRail = makeMesh('door_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, 0.068, L.stileD + 0.008, 0.008, 1, 2.7)), matSteel);
    topRail.position.set(innerCenterX, 0.03 + L.leafH - 0.034, 0);
    const botKick = markNamedPart(makeMesh('door_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, L.kickH, L.stileD + 0.008, 0.008, 1, 2.7)), matSteel));
    botKick.position.set(innerCenterX, 0.03 + L.kickH * 0.5, 0);
    const midRail = markNamedPart(makeMesh('door_rail_mid', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, 0.14, L.stileD + 0.012, 0.008, 1, 2.7)), matSteel));
    midRail.position.set(innerCenterX, L.midRailY, 0);
    const upperRail = makeMesh('door_rail_upper', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, 0.048, L.stileD + 0.006, 0.006, 1, 2.7)), matDarkIron);
    upperRail.position.set(innerCenterX, L.upperRailY, 0);
    doorOff.add(topRail, botKick, midRail, upperRail);

    // Dynamic vertical steel prison bars (`barCount` 3..7) with chamfered weld collars
    const barBotY = 0.03 + L.kickH - 0.015;
    const barTopY = 0.03 + L.leafH - 0.052;
    const barLen = barTopY - barBotY;
    const barGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.38, 0], [L.rBar * 1.38, 0.026],
        [L.rBar, 0.034], [L.rBar, barLen - 0.034],
        [L.rBar * 1.38, barLen - 0.026], [L.rBar * 1.38, barLen], [0, barLen]
    ], 10);
    for (let bi = 0; bi < L.barCount; bi++) {
        const frac = (bi + 1) / (L.barCount + 1);
        const bx = 0.012 + L.stileW + innerSpanW * frac;
        const bar = makeMesh(`door_bar_${bi + 1}`, barGeo, matDarkIron);
        bar.position.set(bx, barBotY, 0);
        doorOff.add(bar);
    }
    barGeo.dispose();

    // Chunky rivets across mid cross-rail and kickplate (front + back)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    for (let ri = 0; ri < 4; ri++) {
        const rx = innerCenterX - innerSpanW * 0.36 + (innerSpanW * 0.72) * (ri / 3);
        for (const zSgn of [-1, 1]) {
            const rv = makeMesh(`door_rivet_mid_${ri + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            rv.position.set(rx, L.midRailY, zSgn * (L.stileD * 0.5 + 0.007));
            doorOff.add(rv);
        }
    }
    rivetGeo.dispose();

    // Heavy mechanical deadbolt lock box, keyhole cylinder, lever handle & deadbolt tongue
    const lockBoxX = L.leafW - 0.11;
    const lockBox = markNamedPart(makeMesh('door_lock_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.096, 0.010, 1, 2.7)), matDarkIron));
    lockBox.position.set(lockBoxX, L.midRailY, 0);
    doorOff.add(lockBox);

    const cylGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.018], [0.019, 0.024], [0, 0.024]], 10);
    const lockCyl = makeMesh('door_lock_cylinder', cylGeo, matBrass);
    lockCyl.rotation.x = Math.PI * 0.5;
    lockCyl.position.set(lockBoxX - 0.015, L.midRailY + 0.036, 0.044);
    doorOff.add(lockCyl);
    cylGeo.dispose();

    const handleHub = makeMesh('door_handle_hub', makeRoundedBox(0.036, 0.036, 0.042, 0.008, 1, 2.6), matBrass);
    handleHub.position.set(lockBoxX + 0.02, L.midRailY - 0.036, 0.056);
    const handleBar = makeMesh('door_handle_lever', makeRoundedBox(0.11, 0.024, 0.022, 0.008, 1, 2.6), matBrass);
    handleBar.position.set(lockBoxX - 0.022, L.midRailY - 0.036, 0.072);
    const deadbolt = makeMesh('door_deadbolt_tongue', makeRoundedBox(0.052, 0.044, 0.024, 0.005, 1, 2.6), matBrass);
    deadbolt.position.set(L.leafW + 0.012, L.midRailY, 0);
    doorOff.add(handleHub, handleBar, deadbolt);

    // Secondary autonomous joint: articulated food-tray pass-through hatch on mid cross-rail
    const hatchPivot = markNamedPart(mountPivotAtLocal('food_hatch_pivot', doorOff, [innerCenterX - 0.12, L.midRailY - 0.052, L.stileD * 0.5 + 0.008], {
        role: 'food_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 95] }, defaultOpenRatio: 0
    }));
    const hatchFlap = makeMesh('food_hatch_flap', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.095, 0.018, 0.005, 1, 2.6)), matDarkIron);
    hatchFlap.position.set(0, 0.048, 0.008);
    const hatchLatch = makeMesh('food_hatch_latch', makeRoundedBox(0.054, 0.018, 0.022, 0.005, 1, 2.6), matBrass);
    hatchLatch.position.set(0, 0.072, 0.018);
    hatchPivot.add(hatchFlap, hatchLatch);

    // ---- 3. Optional Security Rig (Overhead Bulkhead Lamp + Wall Keypad + Steel Conduit) ----
    if (L.hasSecurityRig) {
        const lampY = Math.min(L.wallH - L.corniceH - 0.12, plaqueY + 0.24);
        const lampBase = markNamedPart(makeMesh('sec_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.11, 0.072, 0.012, 1, 2.7)), matDarkIron));
        lampBase.position.set(0, lampY, L.wallD * 0.5 + 0.028);
        animGroup.add(lampBase);

        const lampCore = markNamedPart(makeMesh('sec_lamp_core', makeRoundedBox(0.14, 0.058, 0.044, 0.014, 2, 2.4), matLamp, false));
        lampCore.position.set(0, lampY, L.wallD * 0.5 + 0.064);
        animGroup.add(lampCore);

        const lampGlass = makeMesh('sec_lamp_lens', makeRoundedBox(0.165, 0.076, 0.058, 0.018, 2, 2.4), matGlass, false);
        lampGlass.position.set(0, lampY, L.wallD * 0.5 + 0.072);
        animGroup.add(lampGlass);

        const cageBarGeo = makeRoundedBox(0.19, 0.010, 0.010, 0.003, 1, 2.5);
        for (const cy of [-0.024, 0.024]) {
            const cb = makeMesh(`sec_lamp_cage_${cy > 0 ? 't' : 'b'}`, cageBarGeo, matSteel);
            cb.position.set(0, lampY + cy, L.wallD * 0.5 + 0.104);
            animGroup.add(cb);
        }
        cageBarGeo.dispose();

        // Wall-mounted electronic security keypad on right pier (+X)
        const kpX = 0.74;
        const kpY = 1.28;
        const kpBox = markNamedPart(makeMesh('sec_keypad_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.056, 0.010, 1, 2.7)), matDarkIron));
        kpBox.position.set(kpX, kpY, L.wallD * 0.5 + 0.022);
        animGroup.add(kpBox);
        mountSurfaceDecal('sec_keypad_decal', kpBox, decalKeypadMat, [0.128, 0.175], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const kpLed = makeMesh('sec_keypad_led', new THREE.SphereGeometry(0.012, 8, 6), matLamp, false);
        kpLed.position.set(kpX + 0.048, kpY + 0.088, L.wallD * 0.5 + 0.052);
        animGroup.add(kpLed);

        // Steel electrical conduit linking keypad up to bulkhead lamp
        const conduitGeo = makeTaperedTube([
            [kpX, kpY + 0.10, L.wallD * 0.5 + 0.018],
            [kpX, lampY, L.wallD * 0.5 + 0.018],
            [0.09, lampY, L.wallD * 0.5 + 0.018]
        ], L.rConduit, 18, 8);
        const conduitMesh = makeMesh('sec_power_conduit', conduitGeo, matSteel);
        animGroup.add(conduitMesh);
    }

    // ---- 4. Standard Modular 2m Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.76, 1.52, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    if (pierLMesh) addAutoCollider(pierLMesh, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierRMesh) addAutoCollider(pierRMesh, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, corniceMesh], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stileL, stileR, topRail, botKick], { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}