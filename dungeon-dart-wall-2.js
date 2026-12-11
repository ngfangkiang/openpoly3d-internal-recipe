// Asset: dungeon_dart_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m modular dungeon dart-trap wall with recessed 6/9-barrel nozzle bay, twin hinged iron shutters,
// sliding dart volley rack, arming lever, and rear tension-mechanism detailing.

export const meta = {
    id: 'dungeon_dart_wall',
    name: 'Dungeon Dart Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'trap_dart_launcher', 'openable_shutter', 'arming_lever', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'trap', 'dart', 'modular', 'fantasy', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_vault', 'sandstone_tomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        dartRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWarningSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Armed Crypt Dart Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, dartRows: 3, hasWarningSconces: true, openAmount: 0.45, nightMode: false }
        },
        compact_min: {
            label: 'Sealed Low Dart Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, dartRows: 2, hasWarningSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Obsidian Full-Volley Wall',
            values: { colorway: 'obsidian_vault', accentColor: '#FF3B6B', wallHeight: 3.4, dartRows: 3, hasWarningSconces: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Night Ambush',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, dartRows: 2, hasWarningSconces: true, openAmount: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Tomb Trap',
            values: { colorway: 'sandstone_tomb', accentColor: '#FF9E2C', wallHeight: 3.2, dartRows: 3, hasWarningSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_spike_floor_tile', 'dungeon_pressure_plate', 'dungeon_portcullis_wall', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_vault', 'sandstone_tomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const dartRows = clampInt(options.dartRows, 2, 3, 3);
    const hasWarningSconces = options.hasWarningSconces !== undefined ? Boolean(options.hasWarningSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, dartRows, hasWarningSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: {
            stone: '#6D7684',
            trim: '#4D5563',
            darkStone: '#3B424E',
            iron: '#343B45',
            brass: '#C99848',
            wood: '#684426',
            glow: '#46E878'
        },
        obsidian_vault: {
            stone: '#484D5C',
            trim: '#323744',
            darkStone: '#252933',
            iron: '#2C313A',
            brass: '#D4A24C',
            wood: '#52341F',
            glow: '#FF3B6B'
        },
        sandstone_tomb: {
            stone: '#C4A67A',
            trim: '#917652',
            darkStone: '#6E573B',
            iron: '#3D3B38',
            brass: '#D6A44B',
            wood: '#6E4726',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayHVal = dartRows === 3 ? 1.18 : 0.90;
    const bayBotVal = 0.86;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        bayW: 1.04,
        bayH: bayHVal,
        bayBotY: bayBotVal,
        bayTopY: bayBotVal + bayHVal,
        bayCenterY: bayBotVal + bayHVal * 0.5,
        bayRecessD: 0.22,
        pierW: (2.0 - 1.04) * 0.5,
        dartCols: 3,
        dartRowsCount: dartRows,
        rNozzle: 0.052,
        rDartShaft: 0.011,
        rRivet: 0.014,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_dart_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_dart_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_dart_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_dart_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_dart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matGlow = makeMat('mat_dart_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_dart_warning_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B303A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.5);
        ctx.lineTo(w * 0.78, h * 0.5);
        ctx.moveTo(w * 0.68, h * 0.34);
        ctx.lineTo(w * 0.80, h * 0.5);
        ctx.lineTo(w * 0.68, h * 0.66);
        ctx.stroke();

        ctx.fillStyle = '#E8DFC8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD · III', w * 0.5, h * 0.26, w * 0.76);
        ctx.fillText('DART TRAP', w * 0.5, h * 0.76, w * 0.76);
    }, {
        width: 256, height: 128, roughness: 0.62, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dart_stone) matByName.mat_dart_stone.color.set(p.stone);
        if (matByName.mat_dart_trim) matByName.mat_dart_trim.color.set(p.trim);
        if (matByName.mat_dart_dark_stone) matByName.mat_dart_dark_stone.color.set(p.darkStone);
        if (matByName.mat_dart_iron) matByName.mat_dart_iron.color.set(p.iron);
        if (matByName.mat_dart_brass) matByName.mat_dart_brass.color.set(p.brass);
        if (matByName.mat_dart_wood) matByName.mat_dart_wood.color.set(p.wood);
        if (matByName.mat_dart_glow) {
            matByName.mat_dart_glow.color.set(g);
            setDayEmissive(matByName.mat_dart_glow, g, 0.35);
            setNightEmissive(matByName.mat_dart_glow, g, 1.55);
        }
        if (matByName.mat_dart_warning_decal) {
            setDayEmissive(matByName.mat_dart_warning_decal, g, 0.12);
            setNightEmissive(matByName.mat_dart_warning_decal, g, 0.75);
        }
    });

    // ---- 1. Primary 2.000m Locked Structural Masonry (Zero Coplanar Overlap, Flat x = ±1.0) ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoBase = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matTrim));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);
    dadoGeo.dispose();

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.dadoH + shaftH * 0.5, 0);
        animGroup.add(pier);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14, shaftH - 0.04, L.wallD + 0.045, 0.014, 1, L.smooth)), matTrim);
        pilaster.position.set(sgn * (L.bayW * 0.5 + 0.075), L.dadoH + shaftH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();

    const apronH = L.bayBotY - L.dadoH;
    const apronGeo = makeRoundedBox(L.bayW, apronH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const apronMesh = markNamedPart(makeMesh('wall_lower_apron', apronGeo, matStone));
    apronMesh.position.set(0, L.dadoH + apronH * 0.5, 0);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const headerH = (L.wallH - L.corniceH) - L.bayTopY;
    const headerGeo = makeRoundedBox(L.bayW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('wall_upper_header', headerGeo, matStone));
    headerMesh.position.set(0, L.bayTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice_crown', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // ---- 2. Secondary Framing: Recessed Dart Bay, Sill, Lintel, Keystone & Coping ----
    const bayRecessGeo = makeRecessedPanel(L.bayW - 0.016, L.bayH, L.wallD - 0.02, 0.065, L.bayRecessD, 0.010);
    const bayRecess = markNamedPart(makeMesh('dart_trap_bay', bayRecessGeo, matDarkStone));
    bayRecess.position.set(0, L.bayCenterY, 0.0);
    bayRecess.userData.aoOccluder = false;
    animGroup.add(bayRecess);
    bayRecessGeo.dispose();

    const baySill = makeMesh('dart_bay_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.16, 0.075, L.wallD + 0.07, 0.012, 1, L.smooth)), matTrim);
    baySill.position.set(0, L.bayBotY - 0.02, 0.008);
    animGroup.add(baySill);

    const bayLintel = makeMesh('dart_bay_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.22, 0.13, L.wallD + 0.08, 0.014, 1, L.smooth)), matTrim);
    bayLintel.position.set(0, L.bayTopY + 0.065, 0.008);
    animGroup.add(bayLintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.18, 0.12], [0.18, 0.12], [0.13, -0.11], [-0.13, -0.11]
    ], 0.09, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('wall_trap_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, L.bayTopY + 0.09, L.wallD * 0.5 + 0.032);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('trap_warning_plaque_decal', keystone, matPlaqueDecal, [0.24, 0.12], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Top-down cornice coping ribs & iron tie-clamps (strictly |x| <= 0.96)
    const copingGeo = makeRoundedBox(0.38, 0.036, L.wallD + 0.02, 0.008, 1, 2.4);
    for (const [ci, cx] of [-0.68, 0.0, 0.68].entries()) {
        const coping = makeMesh(`cornice_coping_${ci + 1}`, copingGeo, matDarkStone);
        coping.position.set(cx, L.wallH + 0.012, 0);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.024, L.wallD + 0.05, 0.005, 1, 2.6));
    for (const [ti, tx] of [-0.34, 0.34].entries()) {
        const tieClamp = makeMesh(`cornice_iron_clamp_${ti + 1}`, clampGeo, matIron);
        tieClamp.position.set(tx, L.wallH + 0.008, 0);
        animGroup.add(tieClamp);
    }
    clampGeo.dispose();

    // ---- 3. Dart Launcher Plate, Turned Brass Nozzles & Sliding Dart Volley Rack ----
    const backPlateZ = -0.04;
    const launcherPlate = markNamedPart(makeMesh('dart_launcher_plate', makeRoundedBox(L.bayW - 0.14, L.bayH - 0.14, 0.045, 0.008, 1, 2.5), matIron));
    launcherPlate.position.set(0, L.bayCenterY, backPlateZ);
    animGroup.add(launcherPlate);

    const nozzleGeo = makeLatheProfile([
        [0.0, 0.0],
        [L.rNozzle * 1.18, 0.0],
        [L.rNozzle * 1.18, 0.022],
        [L.rNozzle * 0.92, 0.032],
        [L.rNozzle * 0.88, 0.095],
        [L.rNozzle * 1.04, 0.105],
        [L.rNozzle * 1.04, 0.125],
        [L.rNozzle * 0.62, 0.125],
        [L.rNozzle * 0.56, 0.085],
        [0.0, 0.085]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);

    const dartRackPivot = markNamedPart(mountPivotAtLocal('drawer_darts_pivot', animGroup, [0, L.bayCenterY, backPlateZ + 0.02], {
        role: 'dart_volley_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [0, 0.22] }, defaultOpenRatio: openAmount
    }));
    const dartRackOff = makeOffsetGroup(dartRackPivot, 'dart_rack_offset', { pos: [0, 0, openAmount * 0.15] });

    const dartShaftGeo = makeLatheProfile([
        [0.0, 0.0],
        [L.rDartShaft, 0.0],
        [L.rDartShaft, 0.14],
        [L.rDartShaft * 1.35, 0.155],
        [0.0, 0.155]
    ], 10);
    dartShaftGeo.rotateX(Math.PI * 0.5);

    const dartTipGeo = makeFaceted(makeLatheProfile([
        [0.0, 0.145],
        [L.rDartShaft * 1.75, 0.155],
        [L.rDartShaft * 0.65, 0.215],
        [0.0, 0.245]
    ], 6));
    dartTipGeo.rotateX(Math.PI * 0.5);

    const colSpacing = 0.27;
    const rowSpacing = L.dartRowsCount === 3 ? 0.30 : 0.34;
    let nozzleIdx = 0;
    for (let r = 0; r < L.dartRowsCount; r++) {
        const localY = (r - (L.dartRowsCount - 1) * 0.5) * rowSpacing;
        for (let c = 0; c < L.dartCols; c++) {
            nozzleIdx++;
            const localX = (c - 1) * colSpacing;
            const nozzle = makeMesh(`dart_nozzle_${nozzleIdx}`, nozzleGeo, matBrass);
            nozzle.position.set(localX, L.bayCenterY + localY, backPlateZ + 0.015);
            animGroup.add(nozzle);

            const shaft = makeMesh(`dart_shaft_${nozzleIdx}`, dartShaftGeo, matWood);
            shaft.position.set(localX, localY, 0.0);
            dartRackOff.add(shaft);

            const tip = makeMesh(`dart_tip_${nozzleIdx}`, dartTipGeo, matGlow, false);
            tip.position.set(localX, localY, 0.0);
            dartRackOff.add(tip);
        }
    }
    nozzleGeo.dispose();
    dartShaftGeo.dispose();
    dartTipGeo.dispose();

    // ---- 4. Twin Hinged Armored Iron Shutters (door_l_pivot & door_r_pivot) ----
    const leafW = (L.bayW - 0.10) * 0.5;
    const leafH = L.bayH - 0.08;
    const shutterZ = L.wallD * 0.5 - 0.025;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.062, 0.064, 0.008, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const hingeX = sgn * (L.bayW * 0.5 - 0.04);
        const dirX = -sgn;
        const limits = sgn < 0 ? { y: [-110, 0] } : { y: [0, 110] };
        const openRad = sgn < 0 ? -openAmount * 1.55 : openAmount * 1.55;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.bayCenterY, shutterZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });

        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, makeRoundedBox(leafW, leafH, 0.046, 0.010, 1, 2.4), matIron));
        leaf.position.set(dirX * leafW * 0.5, 0, 0);
        doorOff.add(leaf);

        const trimPlate = makeMesh(`shutter_plate_${tag}`, makeRoundedBox(leafW * 0.72, leafH * 0.72, 0.056, 0.008, 1, 2.4), matDarkStone);
        trimPlate.position.set(dirX * leafW * 0.5, 0, 0);
        doorOff.add(trimPlate);

        for (const [si, sy] of [-leafH * 0.34, leafH * 0.34].entries()) {
            const strap = makeMesh(`shutter_strap_${tag}_${si + 1}`, strapGeo, matBrass);
            strap.position.set(dirX * leafW * 0.5, sy, 0);
            doorOff.add(strap);

            const rivet = makeMesh(`shutter_rivet_${tag}_${si + 1}`, rivetGeo, matBrass);
            rivet.position.set(dirX * leafW * 0.84, sy, 0.032);
            doorOff.add(rivet);
        }

        const hingeKnuckle = makeMesh(`shutter_knuckle_${tag}`, makeRoundedBox(0.042, 0.14, 0.068, 0.008, 1, 2.6), matBrass);
        hingeKnuckle.position.set(0, 0, 0.01);
        doorOff.add(hingeKnuckle);
    }
    strapGeo.dispose();

    // ---- 5. Manual Trap Arming Lever (lever_pivot on Right Pier) ----
    const leverBaseX = -0.78;
    const leverBaseY = 1.24;
    const leverBox = markNamedPart(makeMesh('trap_lever_housing', makeRoundedBox(0.14, 0.24, 0.07, 0.010, 1, 2.5), matIron));
    leverBox.position.set(leverBaseX, leverBaseY, L.wallD * 0.5 + 0.025);
    animGroup.add(leverBox);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBaseX, leverBaseY, L.wallD * 0.5 + 0.05], {
        role: 'trap_arming_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-42, 42] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 1.15, 0, 0] });

    const leverArm = makeStrutBetween('trap_lever_arm', [0, 0, -0.01], [0, 0.20, 0.12], 0.016, matIron, { parent: leverOff });
    const leverKnobGeo = makeLatheProfile([
        [0.0, -0.038], [0.026, -0.032], [0.034, 0.0], [0.026, 0.032], [0.0, 0.038]
    ], 12);
    const leverKnob = makeMesh('trap_lever_knob', leverKnobGeo, matBrass);
    leverKnob.position.set(0, 0.21, 0.125);
    leverOff.add(leverKnob);
    leverKnobGeo.dispose();

    // ---- 6. Optional Twin Warning Sconces (hasWarningSconces) ----
    if (hasWarningSconces) {
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = Math.min(L.wallH - 0.62, L.bayTopY + 0.04);
            const sz = L.wallD * 0.5 + 0.065;

            const wallPlate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.11, 0.22, 0.04, 0.008, 1, 2.5), matIron);
            wallPlate.position.set(sx, sy - 0.04, L.wallD * 0.5 + 0.014);
            animGroup.add(wallPlate);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sy - 0.08, L.wallD * 0.5 + 0.01], [sx, sy, sz + 0.03], 0.016, matIron, { parent: animGroup });

            const cup = makeMesh(`sconce_cup_${tag}`, makeRoundedBox(0.10, 0.06, 0.10, 0.010, 1, 2.4), matBrass);
            cup.position.set(sx, sy + 0.01, sz + 0.035);
            animGroup.add(cup);

            const crystal = makeMesh(`sconce_crystal_${tag}`, crystalGeo, matGlow, false);
            crystal.position.set(sx, sy + 0.085, sz + 0.035);
            animGroup.add(crystal);
        }
        crystalGeo.dispose();
    }

    // ---- 7. Back-3/4 Mechanical Detail & Anti-Tiling Ashlar Relief ----
    const rearHatch = markNamedPart(makeMesh('rear_service_hatch', makeRecessedPanel(0.92, 0.96, 0.07, 0.06, 0.04, 0.008, { face: '-z' }), matIron));
    rearHatch.position.set(0, L.bayCenterY, -L.wallD * 0.5 - 0.024);
    animGroup.add(rearHatch);

    const rearPipeGeo = makeTaperedTube([
        [-0.58, L.dadoH + 0.08, -L.wallD * 0.5 - 0.045],
        [-0.58, L.bayCenterY, -L.wallD * 0.5 - 0.055],
        [-0.42, L.bayCenterY, -L.wallD * 0.5 - 0.035]
    ], [0.026, 0.024, 0.024], 14, 10);
    const rearPipe = makeMesh('rear_pressure_conduit', rearPipeGeo, matBrass);
    animGroup.add(rearPipe);
    rearPipeGeo.dispose();

    for (const [bi, bx] of [-0.66, 0.66].entries()) {
        const rearRib = makeMesh(`rear_buttress_rib_${bi + 1}`, makeRoundedBox(0.11, shaftH * 0.72, 0.075, 0.010, 1, 2.5), matTrim);
        rearRib.position.set(bx, L.dadoH + shaftH * 0.36, -L.wallD * 0.5 - 0.032);
        animGroup.add(rearRib);
    }

    const ashlarSpecs = [
        [-0.76, 0.68, L.wallD * 0.5 + 0.008],
        [0.77, 1.02, L.wallD * 0.5 + 0.008],
        [0.75, 1.62, L.wallD * 0.5 + 0.008],
        [-0.32, L.dadoH + 0.20, L.wallD * 0.5 + 0.008],
        [0.34, L.wallH - L.corniceH - 0.16, -L.wallD * 0.5 - 0.008],
        [-0.74, L.wallH - L.corniceH - 0.34, -L.wallD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.022, 0.007, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }
    ashlarGeo.dispose();
    rivetGeo.dispose();

    // ---- 8. Standard Modular Snap Sockets, Muzzle FX Sockets & Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + 0.18, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    for (let c = 0; c < L.dartCols; c++) {
        const mx = (c - 1) * colSpacing;
        addSocket(`dart_muzzle_${c + 1}`, animGroup, [mx, L.bayCenterY, L.wallD * 0.5 + 0.02], [0, 0, 0], {
            accepts: ['projectile', 'vfx_muzzle']
        });
    }

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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