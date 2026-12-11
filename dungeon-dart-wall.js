// Asset: dungeon_dart_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m dungeon dart trap wall with articulated armored shutter, sliding dart battery, rear tension gears, and optional torch sconces.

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
    affordances: ['modular_2m_snap', 'kinetic_dart_trap', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'modular', 'trap', 'dart', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_vault', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        dartRows: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSideSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Dart Wall', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, dartRows: 2, hasSideSconces: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Single-Row Trap', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, dartRows: 1, hasSideSconces: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Obsidian Armed Battery', values: { colorway: 'obsidian_vault', accentColor: '', wallHeight: 3.4, dartRows: 3, hasSideSconces: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Venom Armed Night', values: { colorway: 'crypt_slate', accentColor: '#3FB950', wallHeight: 3.0, dartRows: 2, hasSideSconces: false, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Volley', values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', wallHeight: 3.2, dartRows: 3, hasSideSconces: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['dungeon_pressure_plate', 'dungeon_spike_floor', 'dungeon_portcullis_gate', 'dungeon_torch_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_vault', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const dartRows = clampInt(options.dartRows, 1, 3, 2);
    const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, dartRows, hasSideSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4B5360', iron: '#343B46', brass: '#CFA049', wood: '#5E3D24', glow: '#3FB950', flame: '#FF9E2C' },
        obsidian_vault: { stone: '#3F4450', trim: '#2B2F39', iron: '#252932', brass: '#D8A94E', wood: '#4A3120', glow: '#FF3B6B', flame: '#FF6B2C' },
        mossy_ruin: { stone: '#5E6E64', trim: '#435048', iron: '#31393E', brass: '#B89448', wood: '#503A28', glow: '#56D364', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        sillH: 0.48,
        corniceH: 0.24,
        bayW: 1.04,
        bayH: 1.12,
        bayBotY: 0.92,
        bayTopY: 2.04,
        bayCenterY: 1.48,
        bayDepth: 0.28,
        bayRecess: 0.22,
        shutterThick: 0.056,
        dartRows,
        hasSideSconces: hasSideSconces ? 1 : 0,
        rBarrel: 0.044,
        rDart: 0.020,
        rPipe: 0.022,
        rCogLarge: 0.17,
        rCogSmall: 0.105
    });

    const matStone = makeMat('mat_dart_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_dart_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_dart_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02
    });
    const matIron = makeMat('mat_dart_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dart_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_dart_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matFlame = makeMat('mat_dart_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_dart_warning_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#CFA049';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#8F6A2B';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        // Stylized crossed darts & diamond sigil
        ctx.save();
        ctx.translate(w * 0.5, h * 0.48);
        ctx.strokeStyle = '#D8B15E';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-76, -54);
        ctx.lineTo(76, 54);
        ctx.moveTo(76, -54);
        ctx.lineTo(-76, 54);
        ctx.stroke();

        // Arrowhead triangles
        ctx.fillStyle = '#E6C677';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(sgn * 84, -60);
            ctx.lineTo(sgn * 54, -56);
            ctx.lineTo(sgn * 66, -34);
            ctx.closePath();
            ctx.fill();
        }

        // Center diamond eye
        ctx.fillStyle = '#2A303A';
        ctx.strokeStyle = '#CFA049';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(0, -34);
        ctx.lineTo(44, 0);
        ctx.lineTo(0, 34);
        ctx.lineTo(-44, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#D8B15E';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD', w * 0.5, h * 0.84, w - 80);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_dart_stone) matByName.mat_dart_stone.color.set(p.stone);
        if (matByName.mat_dart_trim) matByName.mat_dart_trim.color.set(p.trim);
        if (matByName.mat_dart_wood) matByName.mat_dart_wood.color.set(p.wood);
        if (matByName.mat_dart_iron) matByName.mat_dart_iron.color.set(p.iron);
        if (matByName.mat_dart_brass) matByName.mat_dart_brass.color.set(p.brass);
        if (matByName.mat_dart_glow) {
            matByName.mat_dart_glow.color.set(g);
            setDayEmissive(matByName.mat_dart_glow, g, 0.32);
            setNightEmissive(matByName.mat_dart_glow, g, 1.55);
        }
        if (matByName.mat_dart_flame) {
            matByName.mat_dart_flame.color.set(f);
            setDayEmissive(matByName.mat_dart_flame, f, 0.40);
            setNightEmissive(matByName.mat_dart_flame, f, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked 3-Tier Masonry Wall ----
    const dado = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    dado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const lowerSill = markNamedPart(makeMesh(
        'wall_lower_sill',
        makeRoundedBox(L.wallW, L.sillH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    lowerSill.position.set(0, L.dadoH + L.sillH * 0.5, 0);
    animGroup.add(lowerSill);

    const sidePierW = (L.wallW - L.bayW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.bayH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.bayCenterY, 0);
        animGroup.add(pier);

        const pilaster = makeMesh(
            `wall_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.wallH - L.dadoH - L.corniceH, L.wallD + 0.048, 0.014, 1, 2.5)),
            matTrim
        );
        pilaster.position.set(sgn * (L.bayW * 0.5 + 0.085), L.dadoH + (L.wallH - L.dadoH - L.corniceH) * 0.5, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(
            `wall_pilaster_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.08, L.wallD + 0.072, 0.012, 1, 2.6)),
            matTrim
        );
        pilCap.position.set(sgn * (L.bayW * 0.5 + 0.085), L.wallH - L.corniceH - 0.04, 0);
        animGroup.add(pilCap);
    }
    pierGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.bayTopY;
    const header = markNamedPart(makeMesh(
        'wall_upper_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    header.position.set(0, L.bayTopY + headerH * 0.5, 0);
    animGroup.add(header);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down coping stones (inboard of +-0.996m so zero tiling interference)
    const copingGeo = makeRoundedBox(0.56, 0.045, L.wallD + 0.02, 0.010, 1, 2.5);
    for (const [ci, cx] of [[-0.64], [0], [0.64]].map((v, i) => [i + 1, v[0]])) {
        const cap = makeMesh(`wall_top_coping_${ci}`, copingGeo, matStone);
        cap.position.set(cx, L.wallH - 0.005, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    // Anti-tiling asymmetric ashlar relief stones (strictly inboard of +-0.85m)
    const ashlarSpecs = [
        [-0.80, 0.68, L.wallD * 0.5 + 0.009],
        [0.78, 1.18, L.wallD * 0.5 + 0.009],
        [-0.79, 1.84, L.wallD * 0.5 + 0.009],
        [0.72, L.bayTopY + headerH * 0.5, L.wallD * 0.5 + 0.009],
        [-0.76, 1.32, -L.wallD * 0.5 - 0.009],
        [0.79, 0.72, -L.wallD * 0.5 - 0.009]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const stone = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        stone.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    // Floor-level iron trigger conduit along dado
    const conduit = makeMesh('dado_trigger_conduit', makeRoundedBox(1.88, 0.055, 0.042, 0.008, 1, 2.6), matIron);
    conduit.position.set(0, L.dadoH - 0.06, L.wallD * 0.5 + 0.026);
    animGroup.add(conduit);

    // ---- 2. Recessed Dart Embrasure & Firing Barrels ----
    const dartBay = markNamedPart(makeMesh(
        'dart_bay_recess',
        makeRecessedPanel(L.bayW, L.bayH, L.bayDepth, 0.075, L.bayRecess, 0.012),
        matIron
    ));
    dartBay.position.set(0, L.bayCenterY, 0.05);
    dartBay.userData.aoOccluder = false;
    animGroup.add(dartBay);

    const bayBackZ = 0.05 + L.bayDepth * 0.5 - L.bayRecess;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, 0.032],
        [L.rBarrel, 0.036],
        [L.rBarrel, 0.135],
        [L.rBarrel * 1.12, 0.145],
        [L.rBarrel * 0.72, 0.150],
        [0, 0.150]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    const dartShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rDart * 1.15, 0],
        [L.rDart * 0.85, 0.04],
        [L.rDart * 0.65, 0.14],
        [L.rDart * 1.05, 0.15],
        [0, 0.155]
    ], 10);
    dartShaftGeo.rotateX(Math.PI * 0.5);

    const dartTipGeo = makeLatheProfile([
        [0, 0],
        [L.rDart * 0.92, 0.008],
        [L.rDart * 0.45, 0.045],
        [0, 0.088]
    ], 8);
    dartTipGeo.rotateX(Math.PI * 0.5);

    const dartRackPivot = markNamedPart(mountPivotAtLocal('dart_rack_pivot', animGroup, [0, L.bayCenterY, bayBackZ + 0.02], {
        role: 'dart_battery_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        limitsMeters: { z: [0, 0.16] },
        defaultOpenRatio: openAmount
    }));
    const dartRackOff = makeOffsetGroup(dartRackPivot, 'dart_rack_slide_offset', [0, 0, 0], [0, 0, openAmount * 0.14]);

    const colOffsets = [-0.27, 0, 0.27];
    const rowOffsets = dartRows === 1 ? [0] : (dartRows === 2 ? [-0.20, 0.20] : [-0.28, 0, 0.28]);

    for (let r = 0; r < rowOffsets.length; r++) {
        const ry = rowOffsets[r];
        const rail = makeMesh(`dart_rail_r${r + 1}`, makeRoundedBox(0.82, 0.048, 0.036, 0.006, 1, 2.5), matBrass);
        rail.position.set(0, L.bayCenterY + ry, bayBackZ + 0.015);
        animGroup.add(rail);

        for (let c = 0; c < colOffsets.length; c++) {
            const cx = colOffsets[c];
            const idx = r * colOffsets.length + c + 1;
            const barrel = makeMesh(`dart_barrel_${idx}`, barrelGeo, matIron);
            barrel.position.set(cx, L.bayCenterY + ry, bayBackZ);
            animGroup.add(barrel);

            const shaft = makeMesh(`dart_shaft_${idx}`, dartShaftGeo, matBrass);
            shaft.position.set(cx, ry, 0.01);
            dartRackOff.add(shaft);

            const tip = makeMesh(`dart_tip_${idx}`, dartTipGeo, matGlow, false);
            tip.position.set(cx, ry, 0.155);
            dartRackOff.add(tip);
        }
    }
    barrelGeo.dispose();
    dartShaftGeo.dispose();
    dartTipGeo.dispose();

    // ---- 3. Articulated Armored Shutter (Hinged Upper Rim -> Swings Upward -X) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bayTopY - 0.03, 0.195], {
        role: 'trap_shutter_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(lidPivot, 'shutter_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

    const shutterH = L.bayH - 0.08;
    const shutterW = L.bayW - 0.10;
    const shutterPlate = markNamedPart(makeMesh(
        'shutter_armor_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, L.shutterThick, 0.014, 2, 2.5)),
        matIron
    ));
    shutterPlate.position.set(0, -shutterH * 0.5, L.shutterThick * 0.5);
    shutterOff.add(shutterPlate);

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW + 0.02, 0.068, L.shutterThick + 0.022, 0.008, 1, 2.6));
    for (const [bi, by] of [[-0.14], [-shutterH + 0.14]].map((v, i) => [i + 1, v[0]])) {
        const band = makeMesh(`shutter_trim_band_${bi}`, bandGeo, matBrass);
        band.position.set(0, by, L.shutterThick * 0.5);
        shutterOff.add(band);
    }
    bandGeo.dispose();

    // Stylized sculpted warning plaque decal on front of shutter
    mountSurfaceDecal('shutter_warning_plaque', shutterPlate, matPlaqueDecal, [0.52, 0.52], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: shutterOff
    });

    // Upper hinge knuckles bridging wall header & shutter
    const knuckleGeo = makeRoundedBox(0.12, 0.07, 0.085, 0.012, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`shutter_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
        knuckle.position.set(sgn * 0.34, L.bayTopY - 0.02, 0.195);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    // ---- 4. Rear Mechanical Spring & Gear Tension Housing (Back-3/4 Detail) ----
    const rearHousing = markNamedPart(makeMesh(
        'rear_tension_housing',
        makeRoundedBox(0.96, 1.04, 0.14, 0.016, 1, 2.5),
        matIron
    ));
    rearHousing.position.set(0, L.bayCenterY, -L.wallD * 0.5 - 0.05);
    animGroup.add(rearHousing);

    const rearHatch = makeMesh('rear_service_hatch', makeRoundedBox(0.42, 0.56, 0.04, 0.010, 1, 2.5), matWood);
    rearHatch.position.set(-0.20, L.bayCenterY - 0.06, -L.wallD * 0.5 - 0.125);
    animGroup.add(rearHatch);

    const cogLargeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCogLarge, L.rCogLarge * 0.76, 0.48), 0.042, 0.006, { axis: 'z' }));
    const cogLarge = makeMesh('rear_gear_main', cogLargeGeo, matBrass);
    cogLarge.position.set(0.22, L.bayCenterY + 0.14, -L.wallD * 0.5 - 0.14);
    animGroup.add(cogLarge);
    cogLargeGeo.dispose();

    const cogSmallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rCogSmall, L.rCogSmall * 0.72, 0.48), 0.046, 0.006, { axis: 'z' }));
    const cogSmall = makeMesh('rear_gear_pinion', cogSmallGeo, matIron);
    cogSmall.position.set(0.22, L.bayCenterY - 0.13, -L.wallD * 0.5 - 0.14);
    animGroup.add(cogSmall);
    cogSmallGeo.dispose();

    const tensionRod = makeStrutBetween(
        'rear_tension_rod',
        [0.22, L.bayCenterY - 0.13, -L.wallD * 0.5 - 0.13],
        [0.22, L.dadoH + 0.12, -L.wallD * 0.5 - 0.06],
        L.rPipe,
        matIron,
        { embed: 0.02, parent: animGroup }
    );
    markNamedPart(tensionRod);

    // ---- 5. Optional Flanking Iron Torch Sconces ----
    if (hasSideSconces) {
        const cupGeo = makeLatheProfile([
            [0, 0],
            [0.032, 0],
            [0.045, 0.06],
            [0.072, 0.13],
            [0.060, 0.14],
            [0, 0.14]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = Math.min(L.wallH - 0.65, 2.08);
            const mount = makeMesh(`sconce_mount_${tag}`, makeRoundedBox(0.08, 0.18, 0.05, 0.010, 1, 2.5), matIron);
            mount.position.set(sx, sy, L.wallD * 0.5 + 0.02);
            animGroup.add(mount);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sy - 0.04, L.wallD * 0.5 + 0.02],
                [sx, sy + 0.06, L.wallD * 0.5 + 0.14],
                0.016,
                matIron,
                { embed: 0.015, parent: animGroup }
            );

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy + 0.03, L.wallD * 0.5 + 0.14);
            animGroup.add(cup);

            const flame = makeMesh(`sconce_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.056, 0)), matFlame, false);
            flame.position.set(sx, sy + 0.21, L.wallD * 0.5 + 0.14);
            animGroup.add(flame);
        }
        cupGeo.dispose();
    }

    // ---- 6. Standard Sockets & Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vfx_muzzle', dartRackOff, [0, 0, 0.24], [0, 0, 0], { accepts: ['projectile', 'vfx_muzzle'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + headerH * 0.5, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shutterPlate, { name: 'col_shutter', type: 'box', parentNode: shutterOff, layer: 'mechanism' });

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