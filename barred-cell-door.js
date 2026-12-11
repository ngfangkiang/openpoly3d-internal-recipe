// Asset: barred_cell_door | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m concrete cellblock wall with hinged iron-barred cell door, tray flap & bulkhead light.
// Rig: hinge_mechanism (door_l_pivot, tray_flap_pivot) | Grid-locked 2.0m x wallHeight

export const meta = {
    id: 'barred_cell_door',
    name: 'Barred Cell Door',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_cell_door', 'pass_through_tray', 'tiling_wall'],
    sceneTags: ['prison', 'cell', 'door', 'bars', 'jail', 'modular', 'security', 'escape'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_block', options: ['concrete_block', 'rust_penitentiary', 'high_sec_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'integer', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Cell Block', values: { colorway: 'concrete_block', accentColor: '', wallHeight: 3.0, barCount: 5, hasSecurityLight: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell', values: { colorway: 'concrete_block', accentColor: '', wallHeight: 2.6, barCount: 4, hasSecurityLight: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Max-Sec Open Cell', values: { colorway: 'high_sec_slate', accentColor: '', wallHeight: 3.4, barCount: 7, hasSecurityLight: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night Alert', values: { colorway: 'high_sec_slate', accentColor: '#FF4D4F', wallHeight: 3.0, barCount: 6, hasSecurityLight: true, openAmount: 0.3, nightMode: true } },
        alt_silhouette: { label: 'Old Rust Cellblock', values: { colorway: 'rust_penitentiary', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 5, hasSecurityLight: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_watchtower_wall', 'cell_bunk_bed', 'prison_security_gate', 'warden_key_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_block', 'rust_penitentiary', 'high_sec_slate'], 'concrete_block');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 7, 5);
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        concrete_block: { concrete: '#8A9199', trim: '#5B636E', steel: '#3D454F', bars: '#2A3038', brass: '#D4A24C', plate: '#2B313A', light: '#FF9E2C' },
        rust_penitentiary: { concrete: '#7D776E', trim: '#56514B', steel: '#4D3F38', bars: '#362D29', brass: '#C88E3C', plate: '#3A322C', light: '#FF9E2C' },
        high_sec_slate: { concrete: '#646D7A', trim: '#434B57', steel: '#2F3640', bars: '#222830', brass: '#C9A45A', plate: '#232931', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_block;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.36,
        corniceH: 0.20,
        doorW: 1.06,
        doorH: 2.04,
        jambW: 0.064,
        sillH: 0.036,
        stileW: 0.056,
        stileD: 0.058,
        railH: 0.064,
        railD: 0.048,
        rBar: 0.0155,
        rHinge: 0.022,
        rConduit: 0.014,
        rBulb: 0.058,
        barCount,
        hasSecurityLight
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const weatheringPreset = roleProfile.weatheringPreset || 'subtle';

    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: weatheringPreset
    });
    const matTrim = makeMat('mat_cell_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: weatheringPreset
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: weatheringPreset
    });
    const matBars = makeMat('mat_cell_bars', 'metal_hardware', {
        color: pal.bars, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlate = makeMat('mat_cell_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.46, metalness: 0.24
    });
    const matBulb = makeMat('mat_cell_bulb', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCellSign = makeCanvasDecal('decal_cell_number', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A82E';
        ctx.fillRect(0, 0, w, Math.round(h * 0.22));
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 28) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 14, 0);
            ctx.lineTo(sx + 2, Math.round(h * 0.22));
            ctx.lineTo(sx - 12, Math.round(h * 0.22));
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9BA4B0';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL B-04', w * 0.5, h * 0.58, w * 0.86);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('BLOCK 02  MAX SEC', w * 0.5, h * 0.84, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_block;
        const lHex = rHex(applied.accentColor, p.light);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_bars) matByName.mat_cell_bars.color.set(p.bars);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_plate) matByName.mat_cell_plate.color.set(p.plate);
        if (matByName.mat_cell_bulb) {
            matByName.mat_cell_bulb.color.set(lHex);
            setDayEmissive(matByName.mat_cell_bulb, lHex, 0.30);
            setNightEmissive(matByName.mat_cell_bulb, lHex, 1.65);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoW = sidePierW - 0.016;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.036, 0.012, 1, smoothVal);
    const pierMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.doorW * 0.5 + 0.008 + dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);
    }
    pierGeo.dispose();
    dadoGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.022, 0.24, 0.006, 1, 2.6));
    for (const [ti, tx] of [[-0.64, 'l'], [0.64, 'r']]) {
        const topPlate = makeMesh(`cornice_tie_plate_${tx}`, topPlateGeo, matSteel);
        topPlate.position.set(ti, L.wallH + 0.004, 0);
        animGroup.add(topPlate);
    }
    topPlateGeo.dispose();

    const blockSpecs = [
        [-0.76, 0.78, L.wallD * 0.5 + 0.009, 0.28, 0.16],
        [0.76, 1.32, L.wallD * 0.5 + 0.009, 0.28, 0.16],
        [-0.75, 2.18, L.wallD * 0.5 + 0.009, 0.26, 0.15],
        [0.76, 0.86, -(L.wallD * 0.5 + 0.009), 0.28, 0.16],
        [-0.76, 1.62, -(L.wallD * 0.5 + 0.009), 0.28, 0.16]
    ];
    for (let i = 0; i < blockSpecs.length; i++) {
        const [bx, by, bz, bw, bh] = blockSpecs[i];
        const blk = makeMesh(`wall_relief_block_${i + 1}`, makeRoundedBox(bw, bh, 0.024, 0.006, 1, 2.5), matTrim);
        blk.position.set(bx, by, bz);
        animGroup.add(blk);
    }

    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH - L.jambW, L.wallD + 0.048, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = markNamedPart(makeMesh(`door_frame_jamb_${tag}`, jambGeo, matSteel));
        jamb.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), (L.doorH - L.jambW) * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'door_frame_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, L.jambW, L.wallD + 0.060, 0.008, 1, 2.6)),
        matSteel
    ));
    lintel.position.set(0, L.doorH - L.jambW * 0.5, 0);
    animGroup.add(lintel);

    const innerOpeningW = L.doorW - L.jambW * 2;
    const threshold = markNamedPart(makeMesh(
        'door_frame_threshold',
        bakeConvexEdgeHighlight(makeRoundedBox(innerOpeningW - 0.004, L.sillH, L.wallD + 0.066, 0.006, 1, 2.6)),
        matSteel
    ));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);

    const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [bi, by] of [[1, 0.45], [2, 1.15], [3, 1.82]]) {
            const bFront = makeMesh(`jamb_bolt_f_${tag}_${bi}`, boltGeo, matBars);
            bFront.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), by, (L.wallD + 0.048) * 0.5 + 0.005);
            const bBack = makeMesh(`jamb_bolt_b_${tag}_${bi}`, boltGeo, matBars);
            bBack.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), by, -((L.wallD + 0.048) * 0.5 + 0.005));
            animGroup.add(bFront, bBack);
        }
    }
    boltGeo.dispose();

    const signPlate = markNamedPart(makeMesh('cell_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, 0.020, 0.006, 1, 2.6)), matPlate));
    signPlate.position.set(-0.76, 1.82, L.wallD * 0.5 + 0.008);
    animGroup.add(signPlate);
    mountSurfaceDecal('cell_sign_decal', signPlate, decalCellSign, [0.29, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const shacklePlate = makeMesh('rear_shackle_plate', makeRoundedBox(0.14, 0.14, 0.022, 0.006, 1, 2.6), matSteel);
    shacklePlate.position.set(0.75, 1.26, -(L.wallD * 0.5 + 0.009));
    animGroup.add(shacklePlate);
    const shackleRingGeo = new THREE.TorusGeometry(0.048, 0.011, 6, lodSeg(14, 8));
    const shackleRing = makeMesh('rear_shackle_ring', shackleRingGeo, matBars);
    shackleRing.position.set(0.75, 1.22, -(L.wallD * 0.5 + 0.042));
    shackleRing.rotation.x = 0.28;
    animGroup.add(shackleRing);
    shackleRingGeo.dispose();

    const doorPivotX = -innerOpeningW * 0.5 + 0.012;
    const doorPivotZ = L.wallD * 0.5 - 0.048;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorPivotX, 0, doorPivotZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = innerOpeningW - 0.024;
    const leafBotY = L.sillH + 0.010;
    const leafH = L.doorH - L.jambW - leafBotY - 0.012;
    const leafMidY = leafBotY + leafH * 0.5;

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, leafH, L.stileD, 0.008, 1, 2.6));
    const stileHinge = markNamedPart(makeMesh('door_stile_hinge', stileGeo, matSteel));
    stileHinge.position.set(L.stileW * 0.5, leafMidY, 0);
    const stileLatch = markNamedPart(makeMesh('door_stile_latch', stileGeo, matSteel));
    stileLatch.position.set(leafW - L.stileW * 0.5, leafMidY, 0);
    doorOff.add(stileHinge, stileLatch);
    stileGeo.dispose();

    const railSpanW = leafW - L.stileW * 2 + 0.016;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.railD, 0.006, 1, 2.6));
    const railYs = [
        ['top', leafBotY + leafH - L.railH * 0.5],
        ['upper', leafBotY + leafH * 0.68],
        ['lower', leafBotY + leafH * 0.34],
        ['bot', leafBotY + L.railH * 0.5]
    ];
    for (const [rTag, ry] of railYs) {
        const rail = markNamedPart(makeMesh(`door_rail_${rTag}`, railGeo, matSteel));
        rail.position.set(leafW * 0.5, ry, 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    const barStartX = L.stileW;
    const barEndX = leafW - L.stileW;
    const barClearW = barEndX - barStartX;
    const barLen = leafH - L.railH + 0.02;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, lodSeg(10, 6));
    const collarGeo = new THREE.CylinderGeometry(L.rBar * 1.45, L.rBar * 1.45, 0.026, lodSeg(8, 6));

    const trayCenterX = leafW * 0.5;
    const trayHalfW = 0.145;
    const trayBotY = railYs[2][1] + L.railH * 0.5;
    const trayTopY = trayBotY + 0.16;

    for (let bi = 0; bi < L.barCount; bi++) {
        const bx = barStartX + ((bi + 1) / (L.barCount + 1)) * barClearW;
        const inTrayZone = Math.abs(bx - trayCenterX) < trayHalfW - 0.015;
        if (inTrayZone) {
            const topSegLen = (leafBotY + leafH - L.railH * 0.5) - trayTopY;
            const topSegGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, topSegLen + 0.02, lodSeg(10, 6));
            const barTop = makeMesh(`door_bar_top_${bi + 1}`, topSegGeo, matBars);
            barTop.position.set(bx, trayTopY + topSegLen * 0.5, 0);
            doorOff.add(barTop);
            topSegGeo.dispose();

            const botSegLen = (railYs[2][1] - L.railH * 0.5) - (leafBotY + L.railH * 0.5);
            const botSegGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, botSegLen + 0.02, lodSeg(10, 6));
            const barBot = makeMesh(`door_bar_bot_${bi + 1}`, botSegGeo, matBars);
            barBot.position.set(bx, leafBotY + L.railH * 0.5 + botSegLen * 0.5, 0);
            doorOff.add(barBot);
            botSegGeo.dispose();
        } else {
            const bar = makeMesh(`door_bar_${bi + 1}`, barGeo, matBars);
            bar.position.set(bx, leafMidY, 0);
            doorOff.add(bar);
        }
        const collar = makeMesh(`door_bar_collar_${bi + 1}`, collarGeo, matSteel);
        collar.position.set(bx, railYs[1][1] + L.railH * 0.5 + 0.008, 0);
        doorOff.add(collar);
    }
    barGeo.dispose();
    collarGeo.dispose();

    const trayTopBar = makeMesh('door_tray_lintel', bakeConvexEdgeHighlight(makeRoundedBox(trayHalfW * 2 + 0.04, 0.036, L.railD + 0.008, 0.006, 1, 2.6)), matSteel);
    trayTopBar.position.set(trayCenterX, trayTopY + 0.012, 0);
    doorOff.add(trayTopBar);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`door_tray_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032, 0.18, L.railD + 0.006, 0.005, 1, 2.6), matSteel);
        post.position.set(trayCenterX + sgn * trayHalfW, trayBotY + 0.08, 0);
        doorOff.add(post);
    }

    const trayPivot = markNamedPart(mountPivotAtLocal('tray_flap_pivot', doorOff, [trayCenterX, trayBotY + 0.012, L.railD * 0.5 + 0.008], {
        role: 'hatch_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 95] }, defaultOpenRatio: 0
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_flap_offset', { rot: [0, 0, 0] });
    const trayFlap = markNamedPart(makeMesh('door_tray_flap', bakeConvexEdgeHighlight(makeRoundedBox(trayHalfW * 2 - 0.02, 0.155, 0.018, 0.005, 1, 2.6)), matPlate));
    trayFlap.position.set(0, 0.075, 0.008);
    const trayKnob = makeMesh('door_tray_knob', new THREE.CylinderGeometry(0.014, 0.016, 0.022, 8).rotateX(Math.PI * 0.5), matBrass);
    trayKnob.position.set(0, 0.115, 0.024);
    trayOff.add(trayFlap, trayKnob);

    const lockBox = markNamedPart(makeMesh('door_lock_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.24, 0.092, 0.010, 1, 2.6)), matPlate));
    lockBox.position.set(leafW - 0.095, 1.04, 0);
    doorOff.add(lockBox);

    const keyholePlate = makeMesh('door_keyhole_escutcheon', makeBeveledExtrude([[-0.022, -0.044], [0.022, -0.044], [0.022, 0.044], [-0.022, 0.044]], 0.012, 0.003, { axis: 'z', cornerRadius: 0.008 }), matBrass);
    keyholePlate.position.set(leafW - 0.095, 1.04, 0.049);
    doorOff.add(keyholePlate);

    const deadbolt = makeMesh('door_deadbolt', makeRoundedBox(0.068, 0.036, 0.032, 0.005, 1, 2.6), matBrass);
    deadbolt.position.set(leafW + 0.004, 1.04, 0);
    doorOff.add(deadbolt);

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.16, 0.022, 0.006, 1, 2.5));
    for (const [hTag, hz] of [['front', 0.064], ['rear', -0.064]]) {
        const hGrip = makeMesh(`door_handle_${hTag}`, handleGeo, matBars);
        hGrip.position.set(leafW - 0.135, 1.04, hz);
        doorOff.add(hGrip);
        for (const [si, sy] of [[1, 1.10], [2, 0.98]]) {
            makeStrutBetween(`door_handle_post_${hTag}_${si}`, [leafW - 0.135, sy, hz], [leafW - 0.135, sy, hz > 0 ? 0.036 : -0.036], 0.010, matSteel, { embed: 0.010, radialSeg: 6, parent: doorOff });
        }
    }
    handleGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, lodSeg(10, 6));
    for (const [hi, hy] of [[1, 0.34], [2, 1.04], [3, 1.74]]) {
        const hinge = makeMesh(`door_hinge_barrel_${hi}`, hingeGeo, matBrass);
        hinge.position.set(0, hy, 0.022);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    if (L.hasSecurityLight) {
        const lightY = L.doorH + Math.min(0.32, headerH * 0.52);
        const lightZ = L.wallD * 0.5 + 0.012;
        const housingGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.095, 0.028], [0.072, 0.044], [0, 0.044]], lodSeg(14, 8));
        housingGeo.rotateX(Math.PI * 0.5);
        const lightBase = markNamedPart(makeMesh('security_light_base', housingGeo, matSteel));
        lightBase.position.set(0, lightY, lightZ - 0.012);
        animGroup.add(lightBase);
        housingGeo.dispose();

        const bulbGeo = new THREE.SphereGeometry(L.rBulb, lodSeg(12, 8), lodSeg(8, 6), 0, Math.PI * 2, 0, Math.PI * 0.55);
        bulbGeo.rotateX(Math.PI * 0.5);
        const lightBulb = markNamedPart(makeMesh('security_light_bulb', bulbGeo, matBulb, false));
        lightBulb.position.set(0, lightY, lightZ + 0.026);
        animGroup.add(lightBulb);
        bulbGeo.dispose();

        const cageGeo = new THREE.TorusGeometry(L.rBulb + 0.012, 0.006, 6, lodSeg(14, 8), Math.PI);
        for (const [ci, rotZ] of [[1, 0], [2, Math.PI * 0.5]]) {
            const cage = makeMesh(`security_light_cage_${ci}`, cageGeo, matBars);
            cage.position.set(0, lightY, lightZ + 0.026);
            cage.rotation.z = rotZ;
            animGroup.add(cage);
        }
        cageGeo.dispose();

        makeStrutBetween('security_conduit_horiz', [0.08, lightY, lightZ + 0.008], [0.68, lightY, lightZ + 0.008], L.rConduit, matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
        makeStrutBetween('security_conduit_vert', [0.68, lightY, lightZ + 0.008], [0.68, L.wallH - L.corniceH, lightZ + 0.008], L.rConduit, matSteel, { embed: 0.015, radialSeg: 8, parent: animGroup });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0, -0.36], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.76, 1.56, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}