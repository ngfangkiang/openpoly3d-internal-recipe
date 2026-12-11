// Asset: dungeon_lock_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism
// Features: Recessed vestibule, hinged plank door, sliding deadbolt, swaying padlock, lock chains & runic sconces

export const meta = {
    id: 'dungeon_lock_door',
    name: 'Dungeon Lock Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'locked_mechanism', 'tiling_wall'],
    sceneTags: ['dungeon', 'door', 'lock', 'padlock', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_iron', options: ['crypt_iron', 'royal_vault', 'mossy_cell'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasLockChains: { type: 'boolean', group: 'structure', default: true },
        hasRunicSeal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sealed Crypt Lock Door', values: { colorway: 'crypt_iron', accentColor: '', wallHeight: 3.0, hasLockChains: true, hasRunicSeal: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Unchained Cell Door', values: { colorway: 'crypt_iron', accentColor: '', wallHeight: 2.6, hasLockChains: false, hasRunicSeal: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Open Vault Door', values: { colorway: 'royal_vault', accentColor: '', wallHeight: 3.4, hasLockChains: true, hasRunicSeal: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Arcane Night Seal', values: { colorway: 'crypt_iron', accentColor: '#00E5FF', wallHeight: 3.0, hasLockChains: false, hasRunicSeal: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Mossy Chained Cell', values: { colorway: 'mossy_cell', accentColor: '#FF9E2C', wallHeight: 3.2, hasLockChains: true, hasRunicSeal: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_iron_key', 'dungeon_stone_wall', 'dungeon_spike_trap', 'dungeon_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_iron', 'royal_vault', 'mossy_cell'], 'crypt_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasLockChains = options.hasLockChains !== undefined ? Boolean(options.hasLockChains) : true;
    const hasRunicSeal = options.hasRunicSeal !== undefined ? Boolean(options.hasRunicSeal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasLockChains, hasRunicSeal, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_iron: { stone: '#68717E', trim: '#4A515E', wood: '#6A4428', iron: '#353C46', brass: '#D4A24C', rune: '#00E5FF', flame: '#FF9E2C' },
        royal_vault: { stone: '#8E8880', trim: '#635D56', wood: '#5A3420', iron: '#2F343C', brass: '#E2B354', rune: '#FF9E2C', flame: '#FF9E2C' },
        mossy_cell: { stone: '#5E6D63', trim: '#424E46', wood: '#4F3926', iron: '#30363D', brass: '#BFA054', rune: '#3FB950', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_iron;
    const runeHex = resolveHex(accentColor, pal.rune);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 2.04,
        doorThick: 0.068,
        smooth: roleProfile.smoothness || 2.55,
        hasLockChains: hasLockChains ? 1 : 0,
        hasRunicSeal: hasRunicSeal ? 1 : 0
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const headerH = L.wallH - L.corniceH - L.doorH;
    const leafW = L.doorW - 0.08;
    const leafH = L.doorH - 0.04;
    const boltUnlocked = openAmount > 0.05 ? 1 : 0;

    const matStone = makeMat('mat_door_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_door_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_door_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_door_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_door_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matFlame = makeMat('mat_door_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalSealMat = makeCanvasDecal('mat_door_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = Math.min(w, h) * 0.42;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(3, w * 0.02);
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.62, cy + rOuter * 0.38);
        ctx.lineTo(cx - rOuter * 0.62, cy + rOuter * 0.38);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.08, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - rOuter * 0.09, cy - rOuter * 0.05, rOuter * 0.18, rOuter * 0.42);

        ctx.fillStyle = runeHex;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEALED', cx, h * 0.88, w * 0.76);
    }, {
        size: 256, roughness: 0.28, metalness: 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
        const rCol = rHex(applied.accentColor, p.rune);
        const fCol = rHex(applied.accentColor, p.flame);
        if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.stone);
        if (matByName.mat_door_trim) matByName.mat_door_trim.color.set(p.trim);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
        if (matByName.mat_door_iron) matByName.mat_door_iron.color.set(p.iron);
        if (matByName.mat_door_brass) matByName.mat_door_brass.color.set(p.brass);
        if (matByName.mat_door_rune) {
            matByName.mat_door_rune.color.set(rCol);
            setDayEmissive(matByName.mat_door_rune, rCol, 0.35);
            setNightEmissive(matByName.mat_door_rune, rCol, 1.65);
        }
        if (matByName.mat_door_flame) {
            matByName.mat_door_flame.color.set(fCol);
            setDayEmissive(matByName.mat_door_flame, fCol, 0.30);
            setNightEmissive(matByName.mat_door_flame, fCol, 1.55);
        }
        if (matByName.mat_door_seal_decal) {
            setDayEmissive(matByName.mat_door_seal_decal, rCol, 0.25);
            setNightEmissive(matByName.mat_door_seal_decal, rCol, 1.25);
        }
    });

    const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 2, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.doorH + 0.10, L.wallD + 0.056, 0.014, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.09, L.wallD + 0.072, 0.012, 1, L.smooth));

    const pierRefs = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        pierRefs.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.008, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.07);
        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(pilasterX, (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(pilaster);

        const pilasterCap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTrim);
        pilasterCap.position.set(pilasterX, L.doorH + 0.10, 0);
        animGroup.add(pilasterCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh(
        'wall_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34, 0.15, L.wallD + 0.064, 0.014, 2, L.smooth)),
        matTrim
    ));
    lintelBeam.position.set(0, L.doorH + 0.075, 0);
    animGroup.add(lintelBeam);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingGeo = makeRoundedBox(0.56, 0.055, L.wallD + 0.02, 0.010, 1, L.smooth);
    for (const [ci, cx] of [[1, -0.52], [2, 0.52]]) {
        const coping = makeMesh(`wall_top_coping_${ci}`, copingGeo, matStone);
        coping.position.set(cx, L.wallH + 0.018, 0);
        animGroup.add(coping);
    }
    copingGeo.dispose();

    const threshold = makeMesh('door_threshold', makeRoundedBox(L.doorW + 0.04, 0.044, L.wallD + 0.05, 0.010, 1, L.smooth), matTrim);
    threshold.position.set(0, 0.022, 0);
    animGroup.add(threshold);

    const ashlarSpecs = [
        [-0.78, 0.96, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [0.76, 1.38, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [-0.75, 2.12, L.wallD * 0.5 + 0.008, 0.25, 0.14],
        [0.77, 0.84, -L.wallD * 0.5 - 0.008, 0.24, 0.14],
        [-0.76, 1.56, -L.wallD * 0.5 - 0.008, 0.23, 0.13],
        [0.74, 2.24, -L.wallD * 0.5 - 0.008, 0.25, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.008, 1, 2.5), matTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(stone);
    }

    const vestibule = markNamedPart(makeMesh(
        'door_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.06, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const keystoneGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[-0.15, 0.16], [0.15, 0.16], [0.10, -0.15], [-0.10, -0.15]], L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.012 })
    );
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.11, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.wallD * 0.5 - 0.04], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const plankCount = 4;
    const plankW = (leafW - 0.06) / plankCount;
    const plankGeo = makeRoundedBox(plankW - 0.006, leafH - 0.06, L.doorThick, 0.010, 2, 2.45);
    const doorLeafRefMeshes = [];
    for (let i = 0; i < plankCount; i++) {
        const px = 0.03 + plankW * (i + 0.5);
        const plank = makeMesh(`door_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(px, L.doorH * 0.5, (rand() - 0.5) * 0.005);
        doorOff.add(plank);
        doorLeafRefMeshes.push(plank);
    }
    plankGeo.dispose();

    const frameVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, leafH, L.doorThick + 0.022, 0.010, 1, 2.6));
    const frameL = markNamedPart(makeMesh('door_iron_frame_l', frameVertGeo, matIron));
    frameL.position.set(0.028, L.doorH * 0.5, 0);
    const frameR = makeMesh('door_iron_frame_r', frameVertGeo, matIron);
    frameR.position.set(leafW - 0.028, L.doorH * 0.5, 0);
    doorOff.add(frameL, frameR);
    frameVertGeo.dispose();

    const frameHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.09, 0.058, L.doorThick + 0.022, 0.010, 1, 2.6));
    const frameTop = makeMesh('door_iron_frame_top', frameHorizGeo, matIron);
    frameTop.position.set(leafW * 0.5, leafH - 0.009, 0);
    const frameBot = makeMesh('door_iron_frame_bot', frameHorizGeo, matIron);
    frameBot.position.set(leafW * 0.5, 0.049, 0);
    doorOff.add(frameTop, frameBot);
    frameHorizGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.90, 0.076, L.doorThick + 0.032, 0.008, 1, 2.7));
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.11, 8);
    const rRivet = 0.015;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const strapYs = [0.36, 1.02, 1.68];
    for (let si = 0; si < strapYs.length; si++) {
        const sy = strapYs[si];
        const strap = makeMesh(`door_iron_strap_${si + 1}`, strapGeo, matIron);
        strap.position.set(leafW * 0.5, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si + 1}`, knuckleGeo, matBrass);
        knuckle.position.set(0.0, sy, 0.018);
        doorOff.add(knuckle);

        for (const [ri, rxFrac] of [[1, 0.14], [2, 0.50], [3, 0.86]]) {
            const rivF = makeMesh(`door_rivet_f_${si + 1}_${ri}`, rivetGeo, matBrass, false);
            rivF.position.set(leafW * rxFrac, sy, (L.doorThick + 0.032) * 0.5 + 0.003);
            rivF.scale.set(1, 1, 0.55);
            const rivB = makeMesh(`door_rivet_b_${si + 1}_${ri}`, rivetGeo, matIron, false);
            rivB.position.set(leafW * rxFrac, sy, -(L.doorThick + 0.032) * 0.5 - 0.003);
            rivB.scale.set(1, 1, 0.55);
            doorOff.add(rivF, rivB);
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    const grateFrame = markNamedPart(makeMesh(
        'door_peep_grate',
        makeRecessedPanel(0.30, 0.24, L.doorThick + 0.036, 0.04, 0.032, 0.008),
        matIron
    ));
    grateFrame.position.set(leafW * 0.5, 1.44, 0);
    doorOff.add(grateFrame);

    const barGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.20, 8);
    for (const [bi, bxOff] of [[1, -0.068], [2, 0], [3, 0.068]]) {
        const bar = makeMesh(`door_grate_bar_${bi}`, barGeo, matBrass);
        bar.position.set(leafW * 0.5 + bxOff, 1.44, 0.016);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.12, 0.056, 0.008, 1, 2.6));
    const keeper = makeMesh('lock_bolt_keeper', keeperGeo, matIron);
    keeper.position.set(leafW * 0.72, 1.02, L.doorThick * 0.5 + 0.034);
    doorOff.add(keeper);
    keeperGeo.dispose();

    const boltPivot = markNamedPart(mountPivotAtLocal('lock_bolt_pivot', doorOff, [leafW * 0.84, 1.02, L.doorThick * 0.5 + 0.038], {
        role: 'deadbolt_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-0.14, 0] }, defaultOpenRatio: boltUnlocked
    }));
    const boltOff = makeOffsetGroup(boltPivot, 'lock_bolt_offset', { pos: [boltUnlocked ? -0.12 : 0, 0, 0] });

    const boltBar = markNamedPart(makeMesh('lock_deadbolt_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.048, 0.034, 0.008, 1, 2.7)), matBrass));
    boltBar.position.set(-0.02, 0, 0);
    const boltKnob = makeMesh('lock_deadbolt_knob', new THREE.SphereGeometry(0.028, 10, 8), matBrass);
    boltKnob.position.set(-0.14, 0, 0.022);
    boltOff.add(boltBar, boltKnob);

    const haspPlate = makeMesh('lock_hasp_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.024, 0.008, 1, 2.6)), matIron);
    haspPlate.position.set(leafW * 0.80, 0.90, L.doorThick * 0.5 + 0.016);
    doorOff.add(haspPlate);

    const padlockPivot = markNamedPart(mountPivotAtLocal('padlock_pivot', doorOff, [leafW * 0.80, 0.94, L.doorThick * 0.5 + 0.056], {
        role: 'padlock_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-28, 28] }
    }));
    const padlockOff = makeOffsetGroup(padlockPivot, 'padlock_rest_offset', { rot: [0, 0, openAmount * 0.18] });

    const shackleGeo = makeTaperedTube([
        [-0.042, -0.09, 0],
        [-0.042, 0.005, 0],
        [-0.024, 0.034, 0],
        [0, 0.042, 0],
        [0.024, 0.034, 0],
        [0.042, 0.005, 0],
        [0.042, -0.09, 0]
    ], 0.014, 16, 8);
    const padlockShackle = makeMesh('padlock_shackle', shackleGeo, matIron);
    padlockOff.add(padlockShackle);

    const lockBodyPts = [[-0.072, 0.068], [0.072, 0.068], [0.082, -0.015], [0.054, -0.086], [-0.054, -0.086], [-0.082, -0.015]];
    const lockBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockBodyPts, 0.058, 0.010, { axis: 'z', cornerRadius: 0.014 }));
    const padlockBody = markNamedPart(makeMesh('padlock_body', lockBodyGeo, matIron));
    padlockBody.position.set(0, -0.135, 0);
    padlockOff.add(padlockBody);
    lockBodyGeo.dispose();

    const lockRim = makeMesh('padlock_brass_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.168, 0.036, 0.068, 0.008, 1, 2.7)), matBrass);
    lockRim.position.set(0, -0.078, 0);
    const lockEscutcheon = makeMesh('padlock_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.092, 0.014, 0.006, 1, 2.6)), matBrass);
    lockEscutcheon.position.set(0, -0.148, 0.033);
    const keyholeTop = makeMesh('padlock_keyhole_top', new THREE.CylinderGeometry(0.012, 0.012, 0.012, 8), matTrim, false);
    keyholeTop.rotation.x = Math.PI * 0.5;
    keyholeTop.position.set(0, -0.134, 0.038);
    const keyholeSlot = makeMesh('padlock_keyhole_slot', makeRoundedBox(0.012, 0.036, 0.012, 0.002, 1, 2.5), matTrim, false);
    keyholeSlot.position.set(0, -0.158, 0.038);
    const lockGem = markNamedPart(makeMesh('padlock_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.022, 0)), matRune, false));
    lockGem.position.set(0, -0.092, 0.038);
    lockGem.scale.set(1.0, 1.25, 0.55);
    padlockOff.add(lockRim, lockEscutcheon, keyholeTop, keyholeSlot, lockGem);

    const rRing = 0.062;
    const rosette = makeMesh('door_pull_rosette', new THREE.CylinderGeometry(0.044, 0.052, 0.024, 10), matBrass);
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(leafW * 0.24, 0.98, L.doorThick * 0.5 + 0.012);
    const pullRing = markNamedPart(makeMesh('door_pull_ring', new THREE.TorusGeometry(rRing, 0.013, 8, 16), matIron));
    pullRing.position.set(leafW * 0.24, 0.92, L.doorThick * 0.5 + 0.032);
    doorOff.add(rosette, pullRing);

    const rearHandleBar = makeStrutBetween(
        'door_rear_handle',
        [leafW * 0.78, 0.86, -L.doorThick * 0.5 - 0.042],
        [leafW * 0.78, 1.12, -L.doorThick * 0.5 - 0.042],
        0.014, matIron, { radialSeg: 8, parent: doorOff }
    );
    const rearBracketT = makeStrutBetween(
        'door_rear_handle_top',
        [leafW * 0.78, 1.11, -L.doorThick * 0.5],
        [leafW * 0.78, 1.11, -L.doorThick * 0.5 - 0.044],
        0.013, matBrass, { radialSeg: 6, parent: doorOff }
    );
    const rearBracketB = makeStrutBetween(
        'door_rear_handle_bot',
        [leafW * 0.78, 0.87, -L.doorThick * 0.5],
        [leafW * 0.78, 0.87, -L.doorThick * 0.5 - 0.044],
        0.013, matBrass, { radialSeg: 6, parent: doorOff }
    );
    void rearHandleBar; void rearBracketT; void rearBracketB;

    if (hasLockChains) {
        const anchorZ = L.doorThick * 0.5 + 0.034;
        const lockHubPos = [leafW * 0.80, 0.94, anchorZ + 0.012];
        const cornerAnchors = [
            [0.09, 1.68, anchorZ],
            [0.09, 0.36, anchorZ],
            [leafW - 0.09, 1.68, anchorZ],
            [leafW - 0.09, 0.36, anchorZ]
        ];
        const anchorRingGeo = new THREE.TorusGeometry(0.032, 0.010, 6, 10);
        const linkGeo = new THREE.TorusGeometry(0.022, 0.008, 6, 8);
        for (let ci = 0; ci < cornerAnchors.length; ci++) {
            const p0 = cornerAnchors[ci];
            const anchorRing = makeMesh(`lock_chain_anchor_${ci + 1}`, anchorRingGeo, matBrass);
            anchorRing.position.set(p0[0], p0[1], p0[2]);
            doorOff.add(anchorRing);

            const midX = (p0[0] + lockHubPos[0]) * 0.5;
            const midY = (p0[1] + lockHubPos[1]) * 0.5 - 0.045;
            const midZ = (p0[2] + lockHubPos[2]) * 0.5 + 0.018;
            const chainGeo = makeTaperedTube([p0, [midX, midY, midZ], lockHubPos], 0.013, 12, 6);
            const chainMesh = makeMesh(`lock_chain_span_${ci + 1}`, chainGeo, matIron);
            doorOff.add(chainMesh);

            for (const tFrac of [0.28, 0.52, 0.76]) {
                const lx = (1 - tFrac) * (1 - tFrac) * p0[0] + 2 * (1 - tFrac) * tFrac * midX + tFrac * tFrac * lockHubPos[0];
                const ly = (1 - tFrac) * (1 - tFrac) * p0[1] + 2 * (1 - tFrac) * tFrac * midY + tFrac * tFrac * lockHubPos[1];
                const lz = (1 - tFrac) * (1 - tFrac) * p0[2] + 2 * (1 - tFrac) * tFrac * midZ + tFrac * tFrac * lockHubPos[2];
                const link = makeMesh(`lock_chain_link_${ci + 1}_${Math.round(tFrac * 10)}`, linkGeo, matIron, false);
                link.position.set(lx, ly, lz);
                link.rotation.set(0.35, tFrac * Math.PI, 0.5);
                doorOff.add(link);
            }
        }
        anchorRingGeo.dispose();
        linkGeo.dispose();
    }

    if (hasRunicSeal) {
        mountSurfaceDecal('keystone_rune_decal', keystone, decalSealMat, [0.18, 0.22], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const sconceBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.18, 0.13, 0.010, 1, 2.6));
        const sconceCupGeo = new THREE.CylinderGeometry(0.056, 0.036, 0.072, 8);
        const sconceFlameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.76;
            const bracket = makeMesh(`sconce_bracket_${tag}`, sconceBracketGeo, matIron);
            bracket.position.set(sx, 1.72, L.wallD * 0.5 + 0.055);
            const cup = makeMesh(`sconce_cup_${tag}`, sconceCupGeo, matBrass);
            cup.position.set(sx, 1.82, L.wallD * 0.5 + 0.095);
            const flame = makeMesh(`sconce_flame_${tag}`, sconceFlameGeo, matFlame, false);
            flame.position.set(sx, 1.91, L.wallD * 0.5 + 0.095);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(bracket, cup, flame);
        }
        sconceBracketGeo.dispose();
        sconceCupGeo.dispose();
        sconceFlameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('slot_1', padlockOff, [0, -0.148, 0.048], [0, 0, 0], { accepts: ['pickup', 'tool', 'vfx_status'] });

    addAutoCollider(pierRefs[0], { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierRefs[1], { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeafRefMeshes, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}