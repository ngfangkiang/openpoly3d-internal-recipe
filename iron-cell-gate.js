// Asset: iron_cell_gate | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m locked
export const meta = {
    id: 'iron_cell_gate',
    name: 'Iron Cell Gate',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'prison_cell'],
    sceneTags: ['prison', 'cell', 'gate', 'iron', 'bars', 'modular', 'security', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_block', options: ['iron_block', 'rusty_gaol', 'max_security'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasSecurityLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cellblock Iron Gate', values: { colorway: 'iron_block', accentColor: '', wallHeight: 3.0, barCount: 5, hasSecurityLight: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell', values: { colorway: 'iron_block', accentColor: '', wallHeight: 2.6, barCount: 3, hasSecurityLight: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Max-Sec Open Gate', values: { colorway: 'max_security', accentColor: '', wallHeight: 3.4, barCount: 7, hasSecurityLight: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night', values: { colorway: 'max_security', accentColor: '#FF5A36', wallHeight: 3.0, barCount: 7, hasSecurityLight: true, openAmount: 0.3, nightMode: true } },
        alt_silhouette: { label: 'Rusty Gaol Gate', values: { colorway: 'rusty_gaol', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 5, hasSecurityLight: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['concrete_cell_wall', 'prison_bunk_bed', 'security_control_lever', 'warden_watch_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_block', 'rusty_gaol', 'max_security'], 'iron_block');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const rawBars = clampInt(options.barCount, 3, 7, 5);
    const barCount = rawBars % 2 === 0 ? rawBars + 1 : rawBars;
    const hasSecurityLight = options.hasSecurityLight !== undefined ? Boolean(options.hasSecurityLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_block: { concrete: '#7D848D', trim: '#565D66', iron: '#353C45', steel: '#9AA4B0', brass: '#CFA049', light: '#FFB347', plaqueBg: '#2B313A', plaqueFg: '#E6ECF2' },
        rusty_gaol: { concrete: '#77716A', trim: '#524B45', iron: '#4A3932', steel: '#8B7D74', brass: '#B88942', light: '#FF9E2C', plaqueBg: '#3A2D27', plaqueFg: '#F0DEC6' },
        max_security: { concrete: '#6A737E', trim: '#464E59', iron: '#272E38', steel: '#B4C0CC', brass: '#D4A84F', light: '#FF5A36', plaqueBg: '#1F2630', plaqueFg: '#F2F6FA' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_block;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceMainH: 0.14,
        copingH: 0.08,
        doorW: 1.12,
        doorH: 2.06,
        sillH: 0.036,
        jambW: 0.064,
        leafGap: 0.018,
        stileW: 0.056,
        stileD: 0.056,
        railH: 0.064,
        rBar: 0.018,
        rHinge: 0.024,
        rBulb: 0.052
    });
    const corniceTotalH = L.corniceMainH + L.copingH;
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cell_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_cell_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D8ECFA', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matLight = makeMat('mat_cell_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(6, Math.round(w * 0.025));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plaqueFg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(h * 0.24)}px sans-serif`;
        ctx.fillText('BLOCK B', w * 0.5, h * 0.30, w * 0.82);
        ctx.fillStyle = pal.brass;
        ctx.font = `800 ${Math.round(h * 0.36)}px monospace`;
        ctx.fillText('CELL 04', w * 0.5, h * 0.68, w * 0.84);
    }, { width: 256, height: 160, roughness: 0.45, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_block;
        const glow = rHex(applied.accentColor, p.light);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_iron) matByName.mat_cell_iron.color.set(p.iron);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_light) {
            matByName.mat_cell_light.color.set(glow);
            setDayEmissive(matByName.mat_cell_light, glow, 0.28);
            setNightEmissive(matByName.mat_cell_light, glow, 1.65);
        }
    });

    // --- 1. Modular 2.000m Concrete Surround (Flush Mating Faces at x = ±1.000m) ---
    const pierH = L.wallH - corniceTotalH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.010, L.dadoH, L.wallD + 0.036, 0.012, 1, smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, L.doorH - L.sillH, L.wallD + 0.032, 0.010, 1, smooth));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.13, 0], [0, -0.13]], L.wallD + 0.044, 0.008, { axis: 'z', cornerRadius: 0.008 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = markNamedPart(makeMesh(`frame_jamb_${tag}`, jambGeo, matIron));
        jamb.position.set(sgn * (L.doorW * 0.5 - L.jambW * 0.5), L.sillH + (L.doorH - L.sillH) * 0.5, 0);
        animGroup.add(jamb);

        const gusset = makeMesh(`frame_gusset_${tag}`, gussetGeo, matSteel);
        gusset.position.set(sgn * (L.doorW * 0.5 - L.jambW + 0.004), L.doorH - 0.055, 0);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    gussetGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matConcrete));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceMain = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceMainH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTrim));
    corniceMain.position.set(0, pierH + L.corniceMainH * 0.5, 0);
    animGroup.add(corniceMain);

    const copingCap = makeMesh('wall_coping_cap', makeRoundedBox(L.wallW - 0.016, L.copingH, L.wallD + 0.02, 0.010, 1, smooth), matConcrete);
    copingCap.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingCap);

    // Steel doorway lintel & floor threshold sill
    const lintel = markNamedPart(makeMesh('frame_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.06, 0.088, L.wallD + 0.044, 0.010, 1, smooth)), matIron));
    lintel.position.set(0, L.doorH + 0.036, 0);
    animGroup.add(lintel);

    const sill = markNamedPart(makeMesh('frame_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, L.sillH, L.wallD + 0.032, 0.008, 1, smooth)), matIron));
    sill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sill);

    // Subtle concrete ashlar relief blocks on both front (+Z) and back (-Z) faces
    const blockCoords = [
        [-0.78, 0.88, L.wallD * 0.5 + 0.005],
        [0.78, 1.32, L.wallD * 0.5 + 0.005],
        [-0.76, 1.94, L.wallD * 0.5 + 0.005],
        [-0.78, 1.18, -L.wallD * 0.5 - 0.005],
        [0.78, 0.92, -L.wallD * 0.5 - 0.005],
        [0.76, 2.02, -L.wallD * 0.5 - 0.005]
    ];
    const blockGeo = makeRoundedBox(0.24, 0.13, 0.018, 0.006, 1, smooth);
    for (let i = 0; i < blockCoords.length; i++) {
        const blk = makeMesh(`wall_block_${i + 1}`, blockGeo, matTrim);
        blk.position.set(blockCoords[i][0], blockCoords[i][1], blockCoords[i][2]);
        animGroup.add(blk);
    }
    blockGeo.dispose();

    // Door jamb strike keeper box (+X side) & wall-side hinge mounts (-X side)
    const strikeBox = markNamedPart(makeMesh('jamb_strike_box', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.24, 0.095, 0.008, 1, smooth)), matSteel));
    strikeBox.position.set(L.doorW * 0.5 - L.jambW - 0.012, 1.06, L.wallD * 0.5 - 0.055);
    animGroup.add(strikeBox);

    // Wall-mounted electronic lock keypad + status LED on front right (+X) pier
    const keypadBox = markNamedPart(makeMesh('pier_lock_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.17, 0.042, 0.008, 1, smooth)), matIron));
    keypadBox.position.set(0.76, 1.24, L.wallD * 0.5 + 0.015);
    animGroup.add(keypadBox);

    const statusLed = makeMesh('pier_status_led', makeRoundedBox(0.052, 0.022, 0.014, 0.004, 1, smooth), matLight, false);
    statusLed.position.set(0.76, 1.29, L.wallD * 0.5 + 0.036);
    animGroup.add(statusLed);

    // --- 2. Articulated Hinged Iron Cell Gate (Zeroed Pivot + Offset Group) ---
    const hingeX = -L.doorW * 0.5 + L.jambW + 0.008;
    const hingeZ = L.wallD * 0.5 - 0.055;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const leafW = L.doorW - L.jambW * 2 - L.leafGap * 2;
    const leafBotY = L.sillH + 0.016;
    const leafTopY = L.doorH - 0.024;
    const leafH = leafTopY - leafBotY;
    const leafMidY = leafBotY + leafH * 0.5;
    const innerSpanW = leafW - L.stileW * 2;

    // Hinge knuckle barrels connecting jamb to gate stile
    const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, 10);
    for (const [hi, hy] of [[1, leafBotY + 0.34], [2, leafTopY - 0.34]]) {
        const knk = makeMesh(`hinge_barrel_${hi}`, knuckleGeo, matSteel);
        knk.position.set(0, hy, 0);
        doorOff.add(knk);
    }
    knuckleGeo.dispose();

    // Left & right vertical stiles
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, leafH, L.stileD, 0.009, 1, smooth));
    const stileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matIron));
    stileL.position.set(L.stileW * 0.5 + 0.008, leafMidY, 0);
    const stileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matIron));
    stileR.position.set(leafW - L.stileW * 0.5 + 0.008, leafMidY, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    // Top, middle, and bottom horizontal rails (stepped depth vs stiles for zero Z-fighting)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.024, L.railH, L.stileD - 0.008, 0.008, 1, smooth));
    const railYs = [leafBotY + L.railH * 0.5, leafBotY + leafH * 0.48, leafTopY - L.railH * 0.5];
    const railNames = ['gate_rail_bot', 'gate_rail_mid', 'gate_rail_top'];
    for (let i = 0; i < railYs.length; i++) {
        const rail = markNamedPart(makeMesh(railNames[i], railGeo, matIron));
        rail.position.set(leafW * 0.5 + 0.008, railYs[i], 0);
        doorOff.add(rail);
    }
    railGeo.dispose();

    // Dynamic vertical wrought-iron bars + middle-rail forged collars
    const barLen = leafH - L.railH + 0.02;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, 10);
    const collarGeo = new THREE.CylinderGeometry(L.rBar * 1.48, L.rBar * 1.48, 0.092, 10);
    const stepX = innerSpanW / (barCount + 1);
    for (let i = 0; i < barCount; i++) {
        const bx = L.stileW + 0.008 + stepX * (i + 1);
        const bar = makeMesh(`gate_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, leafMidY, 0);
        const collar = makeMesh(`gate_bar_collar_${i + 1}`, collarGeo, matSteel);
        collar.position.set(bx, railYs[1], 0);
        doorOff.add(bar, collar);
    }
    barGeo.dispose();
    collarGeo.dispose();

    // Food-pass hatch frame & steel flap (iconic prison gate detail)
    const hatchY = railYs[1] - 0.16;
    const hatchFrame = markNamedPart(makeMesh('gate_food_slot_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.15, L.stileD + 0.018, 0.008, 1, smooth)), matIron));
    hatchFrame.position.set(leafW * 0.46 + 0.008, hatchY, 0);
    const hatchFlap = makeMesh('gate_food_flap', makeRoundedBox(0.24, 0.085, 0.022, 0.006, 1, smooth), matSteel);
    hatchFlap.position.set(leafW * 0.46 + 0.008, hatchY, L.stileD * 0.5 + 0.012);
    doorOff.add(hatchFrame, hatchFlap);

    // Heavy lockbox housing, keyhole plate, brass cylinder, deadbolt, and front/back pull handles
    const lockX = leafW - L.stileW - 0.055;
    const lockY = 1.06;
    const lockbox = markNamedPart(makeMesh('gate_lockbox', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, L.stileD + 0.032, 0.010, 1, smooth)), matIron));
    lockbox.position.set(lockX, lockY, 0);
    doorOff.add(lockbox);

    const keyPlateGeo = makeRoundedBox(0.068, 0.11, 0.014, 0.005, 1, smooth);
    const cylGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.028, 10);
    cylGeo.rotateX(Math.PI * 0.5);
    const handlePts = [[0, 0.08, 0], [0, 0.08, 0.062], [0, -0.08, 0.062], [0, -0.08, 0]];
    const handleGeo = makeTaperedTube(handlePts, 0.012, 14, 8, { capEnds: true });

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'front' : 'back';
        const kPlate = makeMesh(`gate_keyhole_${sideTag}`, keyPlateGeo, matSteel);
        kPlate.position.set(lockX, lockY, sgn * (L.stileD * 0.5 + 0.020));
        const cyl = makeMesh(`gate_lock_cyl_${sideTag}`, cylGeo, matBrass);
        cyl.position.set(lockX, lockY + 0.012, sgn * (L.stileD * 0.5 + 0.026));
        const handle = makeMesh(`gate_handle_${sideTag}`, handleGeo, matSteel);
        handle.position.set(lockX - 0.048, lockY, sgn * (L.stileD * 0.5 + 0.012));
        if (sgn < 0) handle.rotation.y = Math.PI;
        doorOff.add(kPlate, cyl, handle);
    }
    keyPlateGeo.dispose();
    cylGeo.dispose();
    handleGeo.dispose();

    const deadbolt = makeMesh('gate_deadbolt', makeRoundedBox(0.09, 0.042, 0.032, 0.006, 1, smooth), matSteel);
    deadbolt.position.set(leafW + 0.016, lockY, 0);
    doorOff.add(deadbolt);

    // --- 3. Optional Caged Security Bulkhead Light, Conduit & Cell Plaque ---
    if (hasSecurityLight) {
        const lampY = L.doorH + Math.min(headerH * 0.52, 0.34);
        const lampZ = L.wallD * 0.5 + 0.022;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.095, 0.036], [0.072, 0.048], [0, 0.048]], 14);
        lampBaseGeo.rotateX(Math.PI * 0.5);
        const lampBase = markNamedPart(makeMesh('security_lamp_base', lampBaseGeo, matIron));
        lampBase.position.set(0, lampY, L.wallD * 0.5 - 0.008);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const bulb = makeMesh('security_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matLight, false);
        bulb.position.set(0, lampY, lampZ + 0.034);
        animGroup.add(bulb);

        const glassDomeGeo = new THREE.SphereGeometry(L.rBulb * 1.48, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
        glassDomeGeo.rotateX(Math.PI * 0.5);
        const glassDome = makeMesh('security_lamp_glass', glassDomeGeo, matGlass, false);
        glassDome.position.set(0, lampY, lampZ + 0.016);
        animGroup.add(glassDome);
        glassDomeGeo.dispose();

        const cageRingGeo = new THREE.TorusGeometry(L.rBulb * 1.56, 0.009, 6, 14, Math.PI);
        const cageH = makeMesh('security_lamp_cage_h', cageRingGeo, matSteel);
        cageH.position.set(0, lampY, lampZ + 0.024);
        const cageV = makeMesh('security_lamp_cage_v', cageRingGeo, matSteel);
        cageV.position.set(0, lampY, lampZ + 0.024);
        cageV.rotation.z = Math.PI * 0.5;
        animGroup.add(cageH, cageV);
        cageRingGeo.dispose();

        // Steel electrical conduit running from bulkhead lamp to right pier
        const conduitPts = [
            [0.08, lampY, L.wallD * 0.5 + 0.016],
            [0.76, lampY, L.wallD * 0.5 + 0.016],
            [0.76, 1.32, L.wallD * 0.5 + 0.016]
        ];
        const conduit = markNamedPart(makeMesh('security_conduit_pipe', makeTaperedTube(conduitPts, 0.014, 14, 8, { capEnds: true }), matSteel));
        animGroup.add(conduit);

        const clampGeo = makeRoundedBox(0.044, 0.026, 0.036, 0.005, 1, smooth);
        const clampTop = makeMesh('conduit_clamp_1', clampGeo, matIron);
        clampTop.position.set(0.46, lampY, L.wallD * 0.5 + 0.016);
        const clampSide = makeMesh('conduit_clamp_2', clampGeo, matIron);
        clampSide.position.set(0.76, 1.76, L.wallD * 0.5 + 0.016);
        clampSide.rotation.z = Math.PI * 0.5;
        animGroup.add(clampTop, clampSide);
        clampGeo.dispose();

        // Cell block number plaque on left (-X) front pier
        const plaquePlate = markNamedPart(makeMesh('cell_plaque_plate', makeRoundedBox(0.28, 0.175, 0.020, 0.006, 1, smooth), matIron));
        plaquePlate.position.set(-0.76, 1.56, L.wallD * 0.5 + 0.008);
        animGroup.add(plaquePlate);
        mountSurfaceDecal('cell_plaque_decal', plaquePlate, matPlaqueDecal, [0.25, 0.155], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // --- 4. Sockets & Colliders (Doorway Openable for Traversal) ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.76, 1.58, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_pier_l', type: 'box', parentNode: animGroup, center: [-(L.wallW * 0.5 - sidePierW * 0.5), L.wallH * 0.5, 0], halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_pier_r', type: 'box', parentNode: animGroup, center: [L.wallW * 0.5 - sidePierW * 0.5, L.wallH * 0.5, 0], halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_header', type: 'box', parentNode: animGroup, center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0], halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}