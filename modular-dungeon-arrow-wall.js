// Asset: modular_dungeon_arrow_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m Grid-Locked Dungeon Arrow Trap Wall · Recessed Firing Bay + Hinged Iron Shutters + Prismatic Bolt Volley
export const meta = {
    id: 'modular_dungeon_arrow_wall',
    name: 'Modular Dungeon Arrow Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arrow_trap_shutter', 'prismatic_bolt_volley', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'modular', 'trap', 'arrow', 'fantasy', 'stone', 'iron'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        arrowRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'spiked_crenel', 'flat_cornice'] },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Armed Crypt Trap', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, arrowRows: 3, topTrimStyle: 'battlement', openAmount: 0.6, nightMode: false } },
        compact_min: { label: 'Sealed Low Corridor', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, arrowRows: 2, topTrimStyle: 'flat_cornice', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Obsidian Spike Volley', values: { colorway: 'obsidian_forge', accentColor: '#FF4B2B', wallHeight: 3.4, arrowRows: 3, topTrimStyle: 'spiked_crenel', openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Night', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, arrowRows: 3, topTrimStyle: 'spiked_crenel', openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Keep Trap', values: { colorway: 'sandstone_keep', accentColor: '#00E5FF', wallHeight: 3.2, arrowRows: 2, topTrimStyle: 'battlement', openAmount: 0.3, nightMode: false } }
    },
    relatedAssets: ['dungeon_spike_floor_tile', 'dungeon_portcullis_arch', 'dungeon_pressure_plate', 'dungeon_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_forge'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const arrowRows = clampInt(options.arrowRows, 2, 3, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'spiked_crenel', 'flat_cornice'], 'battlement');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, arrowRows, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6D7684', trim: '#4D5562', darkStone: '#383E49', iron: '#353C46', brass: '#D4A24C', wood: '#7A5130', fletch: '#C93B4B', glow: '#FF9E2C' },
        sandstone_keep: { stone: '#C6AA80', trim: '#927856', darkStone: '#69553B', iron: '#3C4048', brass: '#DEB056', wood: '#6E4726', fletch: '#B8333F', glow: '#FF9E2C' },
        mossy_ruin: { stone: '#5F6E64', trim: '#445249', darkStone: '#2E3832', iron: '#2F363D', brass: '#B8954A', wood: '#57402D', fletch: '#3B8C5A', glow: '#3FB950' },
        obsidian_forge: { stone: '#464954', trim: '#2E313A', darkStone: '#21232B', iron: '#4B525E', brass: '#D9933B', wood: '#4D3222', fletch: '#D93B3B', glow: '#FF4B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 1.04;
    const bayH = 1.12;
    const bayBotY = 0.86;
    const bayTopY = bayBotY + bayH;
    const corniceH = 0.22;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        corniceH,
        bayW,
        bayH,
        bayBotY,
        bayTopY,
        bayCenterY: bayBotY + bayH * 0.5,
        sidePierW: (2.0 - bayW) * 0.5,
        headerH: wallHeight - corniceH - bayTopY,
        shutterThick: 0.044,
        boltSlideMax: 0.24,
        arrowCols: 3,
        arrowRows
    });

    const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_trap_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_trap_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_trap_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matFletch = makeMat('mat_trap_fletch', 'cloth_accent', {
        color: pal.fletch, roughness: 0.68, metalness: 0.02
    });
    const matGlow = makeMat('mat_trap_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matWarningDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 32, 40, 0.86)';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 18);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.strokeStyle = '#E8C478';
        ctx.lineWidth = 5;
        for (const dy of [-46, 0, 46]) {
            ctx.beginPath();
            ctx.moveTo(54, h * 0.5 + dy);
            ctx.lineTo(w - 64, h * 0.5 + dy);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(w - 78, h * 0.5 + dy - 16);
            ctx.lineTo(w - 50, h * 0.5 + dy);
            ctx.lineTo(w - 78, h * 0.5 + dy + 16);
            ctx.closePath();
            ctx.fillStyle = '#D4A24C';
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TRAP', w * 0.5, 48, w - 48);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
        if (matByName.mat_trap_trim) matByName.mat_trap_trim.color.set(p.trim);
        if (matByName.mat_trap_dark_stone) matByName.mat_trap_dark_stone.color.set(p.darkStone);
        if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
        if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
        if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
        if (matByName.mat_trap_fletch) matByName.mat_trap_fletch.color.set(p.fletch);
        if (matByName.mat_trap_glow) {
            matByName.mat_trap_glow.color.set(g);
            setDayEmissive(matByName.mat_trap_glow, g, 0.32);
            setNightEmissive(matByName.mat_trap_glow, g, 1.65);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Masonry Shell (Zero Y-Overlap, Flat X Mating Faces) ----
    const wallCoreBot = markNamedPart(makeMesh('wall_core_bot', makeRoundedBox(L.wallW, L.bayBotY, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    wallCoreBot.position.set(0, L.bayBotY * 0.5, 0);
    animGroup.add(wallCoreBot);

    const pierGeo = makeRoundedBox(L.sidePierW, L.bayH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.bayCenterY, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const wallHeader = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    wallHeader.position.set(0, L.bayTopY + L.headerH * 0.5, 0);
    animGroup.add(wallHeader);

    const wallCornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // ---- 2. Secondary 3-Tier Architectural Trim (Inset strictly inside |x| <= 0.996m) ----
    const wallDado = markNamedPart(makeMesh('wall_dado', makeRoundedBox(L.wallW - 0.008, L.dadoH, L.wallD + 0.048, 0.012, 1, 2.5), matTrim));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const wallDadoCap = makeMesh('wall_dado_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.056, L.wallD + 0.068, 0.010, 1, 2.6)), matTrim);
    wallDadoCap.position.set(0, L.dadoH + 0.028, 0);
    animGroup.add(wallDadoCap);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.bayH + 0.16, L.wallD + 0.056, 0.014, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * (L.bayW * 0.5 + 0.065), L.bayCenterY, 0);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const wallLintel = markNamedPart(makeMesh('wall_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.30, 0.16, L.wallD + 0.072, 0.014, 1, 2.6)), matTrim));
    wallLintel.position.set(0, L.bayTopY + 0.08, 0);
    animGroup.add(wallLintel);

    const wallSill = makeMesh('wall_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.28, 0.11, L.wallD + 0.068, 0.012, 1, 2.6)), matTrim);
    wallSill.position.set(0, L.bayBotY - 0.055, 0);
    animGroup.add(wallSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.13], [0.13, 0.13], [0.09, -0.13], [-0.09, -0.13]], L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.bayTopY + 0.12, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // ---- 3. Recessed Arrow-Firing Embrasure Chamber (recessDepth = 0.22m >= 0.18m) ----
    const trapBayRecess = markNamedPart(makeMesh('trap_bay_recess', makeRecessedPanel(L.bayW, L.bayH, 0.28, 0.065, 0.22, 0.010), matDarkStone));
    trapBayRecess.position.set(0, L.bayCenterY, 0.03);
    trapBayRecess.userData.aoOccluder = false;
    animGroup.add(trapBayRecess);

    const slitPlate = markNamedPart(makeMesh('trap_slit_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.16, L.bayH - 0.16, 0.036, 0.008, 1, 2.6)), matIron));
    slitPlate.position.set(0, L.bayCenterY, -0.02);
    animGroup.add(slitPlate);

    const portXList = [-0.26, 0.0, 0.26];
    const portYList = L.arrowRows === 2
        ? [L.bayCenterY - 0.20, L.bayCenterY + 0.20]
        : [L.bayCenterY - 0.28, L.bayCenterY, L.bayCenterY + 0.28];

    const rPort = 0.044;
    const portHoleGeo = new THREE.CylinderGeometry(rPort, rPort, 0.048, lodSeg(10, 8));
    portHoleGeo.rotateX(Math.PI * 0.5);
    const bezelGeo = new THREE.TorusGeometry(rPort + 0.006, 0.011, 6, lodSeg(12, 8));
    let portIdx = 0;
    for (const py of portYList) {
        for (const px of portXList) {
            portIdx++;
            const hole = makeMesh(`trap_port_${portIdx}`, portHoleGeo, matDarkStone, false);
            hole.position.set(px, py, -0.004);
            const bezel = makeMesh(`port_bezel_${portIdx}`, bezelGeo, matBrass);
            bezel.position.set(px, py, 0.004);
            animGroup.add(hole, bezel);
        }
    }
    portHoleGeo.dispose();
    bezelGeo.dispose();

    // ---- 4. Prismatic Sliding Arrow Volley Carriage (drawer_bolts_pivot) ----
    const boltsPivot = markNamedPart(mountPivotAtLocal('drawer_bolts_pivot', animGroup, [0, L.bayCenterY, -0.02], {
        role: 'trap_bolt_volley', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [0, L.boltSlideMax] }, slideAxis: [0, 0, 1], defaultOpenRatio: openAmount
    }));
    const boltsOff = makeOffsetGroup(boltsPivot, 'bolts_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.boltSlideMax] });

    const rShaft = 0.011;
    const shaftGeo = new THREE.CylinderGeometry(rShaft, rShaft, 0.30, lodSeg(8, 6));
    shaftGeo.rotateX(Math.PI * 0.5);
    const headGeo = makeFaceted(makeLatheProfile([[0, 0], [0.024, 0.015], [0.018, 0.045], [0, 0.095]], 4));
    headGeo.rotateX(Math.PI * 0.5);
    const fletchGeo = makeRoundedBox(0.036, 0.006, 0.064, 0.002, 1, 2.5);

    let boltIdx = 0;
    for (const py of portYList) {
        for (const px of portXList) {
            boltIdx++;
            const ly = py - L.bayCenterY;
            const shaft = makeMesh(`bolt_shaft_${boltIdx}`, shaftGeo, matWood);
            shaft.position.set(px, ly, 0.02);
            const head = makeMesh(`bolt_head_${boltIdx}`, headGeo, matIron);
            head.position.set(px, ly, 0.165);
            const fletch = makeMesh(`bolt_fletch_${boltIdx}`, fletchGeo, matFletch);
            fletch.position.set(px, ly, -0.09);
            boltsOff.add(shaft, head, fletch);
        }
    }
    shaftGeo.dispose();
    headGeo.dispose();
    fletchGeo.dispose();

    // ---- 5. Articulated Double Iron Trap Shutters (door_l_pivot & door_r_pivot) ----
    const leafW = L.bayW * 0.5 - 0.035;
    const leafH = L.bayH - 0.06;
    const shutterSwingRad = openAmount * 1.65;

    const doorPivotL = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.bayW * 0.5 + 0.02, L.bayCenterY, L.wallD * 0.5 - 0.01], {
        role: 'shutter_hinge_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOffL = makeOffsetGroup(doorPivotL, 'door_l_open_offset', { rot: [0, -shutterSwingRad, 0] });

    const doorPivotR = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.bayW * 0.5 - 0.02, L.bayCenterY, L.wallD * 0.5 - 0.01], {
        role: 'shutter_hinge_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 110] }, defaultOpenRatio: openAmount
    }));
    const doorOffR = makeOffsetGroup(doorPivotR, 'door_r_open_offset', { rot: [0, shutterSwingRad, 0] });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.shutterThick, 0.008, 1, 2.6));
    const strapGeo = makeRoundedBox(leafW * 0.88, 0.068, L.shutterThick + 0.020, 0.006, 1, 2.6);
    const hingePinGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.11, lodSeg(8, 6));
    const bossGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));

    let shutterLeafL = null;
    for (const [sgn, host, tag] of [[1, doorOffL, 'l'], [-1, doorOffR, 'r']]) {
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, leafGeo, matIron));
        leaf.position.set(sgn * (leafW * 0.5), 0, 0);
        host.add(leaf);
        if (tag === 'l') shutterLeafL = leaf;

        for (const [si, sy] of [[1, -0.32], [2, 0.32]]) {
            const strap = makeMesh(`shutter_strap_${tag}_${si}`, strapGeo, matBrass);
            strap.position.set(sgn * (leafW * 0.5), sy, 0);
            const pin = makeMesh(`shutter_hinge_${tag}_${si}`, hingePinGeo, matBrass);
            pin.position.set(0, sy, 0.018);
            host.add(strap, pin);
        }
        const boss = makeMesh(`shutter_boss_${tag}`, bossGeo, matBrass);
        boss.position.set(sgn * (leafW * 0.72), 0, L.shutterThick * 0.5 + 0.012);
        host.add(boss);
    }
    leafGeo.dispose();
    strapGeo.dispose();
    hingePinGeo.dispose();
    bossGeo.dispose();

    if (shutterLeafL) {
        mountSurfaceDecal('shutter_warning_decal', shutterLeafL, matWarningDecal, [0.28, 0.28], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: doorOffL
        });
    }

    // ---- 6. Arcane Trigger Rune Core (core_pivot) & Flanking Torch Sconces ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayTopY + 0.12, L.wallD * 0.5 + 0.056], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, bobAmpMeters: 0, bobHz: 0 }
    }));
    const runeBezel = makeMesh('trap_rune_bezel', new THREE.TorusGeometry(0.068, 0.014, 6, lodSeg(10, 8)), matBrass);
    const runeCore = markNamedPart(makeMesh('trap_rune_core', makeFaceted(new THREE.OctahedronGeometry(0.052, 0)), matGlow, false));
    runeCore.scale.set(1.0, 1.25, 0.65);
    corePivot.add(runeBezel, runeCore);

    const sconceCupGeo = makeLatheProfile([[0, 0], [0.022, 0.01], [0.052, 0.09], [0.062, 0.13], [0, 0.13]], lodSeg(10, 8));
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sx = sgn * 0.76;
        const sy = L.bayCenterY + 0.34;
        const sz = L.wallD * 0.5;
        const plate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.08, 0.18, 0.024, 0.008, 1, 2.5), matIron);
        plate.position.set(sx, sy, sz + 0.012);
        const arm = makeStrutBetween(`sconce_arm_${tag}`, [sx, sy - 0.04, sz + 0.01], [sx, sy + 0.04, sz + 0.13], [0.014, 0.012], matIron, { parent: animGroup });
        const cup = makeMesh(`sconce_cup_${tag}`, sconceCupGeo, matBrass);
        cup.position.set(sx, sy + 0.02, sz + 0.13);
        const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matGlow, false);
        flame.scale.set(0.85, 1.45, 0.85);
        flame.position.set(sx, sy + 0.19, sz + 0.13);
        animGroup.add(plate, arm, cup, flame);
    }
    sconceCupGeo.dispose();
    flameGeo.dispose();

    // ---- 7. Top-Down Crown Silhouette (topTrimStyle adds/removes meshes, |x| <= 0.96) ----
    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.28, L.wallD + 0.04, 0.014, 1, 2.5));
        const merlonCapGeo = makeRoundedBox(0.50, 0.056, L.wallD + 0.072, 0.010, 1, 2.6);
        for (const [mi, mx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + 0.14, 0);
            const cap = makeMesh(`wall_merlon_cap_${mi}`, merlonCapGeo, matTrim);
            cap.position.set(mx, L.wallH + 0.28 + 0.028, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'spiked_crenel') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.26, L.wallD + 0.04, 0.014, 1, 2.5));
        for (const [mi, mx] of [[1, -0.72], [2, 0.72]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matTrim));
            merlon.position.set(mx, L.wallH + 0.13, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
        const rail = makeMesh('crest_iron_rail', makeRoundedBox(1.06, 0.052, 0.068, 0.008, 1, 2.6), matIron);
        rail.position.set(0, L.wallH + 0.04, 0);
        animGroup.add(rail);
        const rSpike = 0.032;
        const spikeGeo = makeFaceted(makeLatheProfile([[0, 0], [rSpike, 0.02], [rSpike * 0.7, 0.12], [0, 0.30]], 4));
        for (let si = 0; si < 5; si++) {
            const sx = -0.40 + si * 0.20;
            const spike = makeMesh(`crest_spike_${si + 1}`, spikeGeo, matIron);
            spike.position.set(sx, L.wallH + 0.06, 0);
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    } else {
        const flatCap = makeMesh('cornice_top_lip', makeRoundedBox(L.wallW - 0.02, 0.048, L.wallD + 0.02, 0.008, 1, 2.5), matDarkStone);
        flatCap.position.set(0, L.wallH + 0.024, 0);
        animGroup.add(flatCap);
    }

    // ---- 8. Anti-Tiling Ashlar Relief Stones & Back-3/4 Torsion Gearbox ----
    const ashlarCoords = [
        [-0.74, 0.64, L.wallD * 0.5 + 0.010],
        [0.76, 1.12, L.wallD * 0.5 + 0.010],
        [-0.72, 2.34, L.wallD * 0.5 + 0.010],
        [0.70, 2.28, -L.wallD * 0.5 - 0.010],
        [-0.74, 1.24, -L.wallD * 0.5 - 0.010],
        [0.74, 0.66, -L.wallD * 0.5 - 0.010]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.022, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarCoords.length; i++) {
        const stone = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matDarkStone);
        stone.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        stone.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    const rearZ = -L.wallD * 0.5;
    const rearHatch = markNamedPart(makeMesh('rear_hatch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.96, 0.044, 0.010, 1, 2.6)), matIron));
    rearHatch.position.set(0, L.bayCenterY, rearZ - 0.020);
    animGroup.add(rearHatch);

    const rearStrapGeo = makeRoundedBox(0.98, 0.062, 0.056, 0.008, 1, 2.6);
    for (const [ri, ry] of [[1, L.bayCenterY - 0.34], [2, L.bayCenterY + 0.34]]) {
        const rStrap = makeMesh(`rear_strap_${ri}`, rearStrapGeo, matBrass);
        rStrap.position.set(0, ry, rearZ - 0.024);
        animGroup.add(rStrap);
    }
    rearStrapGeo.dispose();

    const rDrum = 0.088;
    const drumGeo = makeLatheProfile([[0, -0.32], [rDrum, -0.32], [rDrum, -0.26], [rDrum * 0.78, -0.24], [rDrum * 0.78, 0.24], [rDrum, 0.26], [rDrum, 0.32], [0, 0.32]], lodSeg(12, 8));
    drumGeo.rotateZ(Math.PI * 0.5);
    const torsionDrum = markNamedPart(makeMesh('rear_torsion_drum', drumGeo, matWood));
    torsionDrum.position.set(0, L.bayCenterY, rearZ - 0.13);
    animGroup.add(torsionDrum);
    drumGeo.dispose();

    const brkGeo = makeRoundedBox(0.056, 0.18, 0.16, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const brk = makeMesh(`rear_bracket_${tag}`, brkGeo, matIron);
        brk.position.set(sgn * 0.35, L.bayCenterY, rearZ - 0.09);
        animGroup.add(brk);
    }
    brkGeo.dispose();

    const crankArm = makeStrutBetween('rear_winch_crank', [0.35, L.bayCenterY, rearZ - 0.13], [0.46, L.bayCenterY - 0.14, rearZ - 0.13], [0.016, 0.014], matBrass, { parent: animGroup });
    animGroup.add(crankArm);

    // ---- 9. Modular Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vfx_muzzle', animGroup, [0, L.bayCenterY, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + 0.26, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_wall_main', type: 'box', parentNode: animGroup, center: [0, L.wallH * 0.5, 0], halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture' });
    addAutoCollider(doorOffL, { name: 'col_shutter_l', type: 'box', parentNode: doorPivotL, layer: 'mechanism' });
    addAutoCollider(doorOffR, { name: 'col_shutter_r', type: 'box', parentNode: doorPivotR, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}