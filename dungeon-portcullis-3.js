// Asset: dungeon_portcullis | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m dungeon archway with vertical prismatic iron portcullis grate, ratchet lever, overhead cog winch & twin sconces.
// Rig: hinge_mechanism (lever_pivot + gate_slide_pivot prismatic_slide + optional winch_drum_pivot) | alignMode: locked.

export const meta = {
    id: 'dungeon_portcullis',
    name: 'Dungeon Portcullis',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'sliding_portcullis', 'tiling_wall'],
    sceneTags: ['dungeon', 'portcullis', 'gate', 'arch', 'modular', 'iron', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_iron', options: ['crypt_iron', 'fortress_sandstone', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.8, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasWinchAndSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Iron Portcullis', values: { colorway: 'crypt_iron', accentColor: '', wallHeight: 3.0, barCount: 5, hasWinchAndSconces: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Gatehouse', values: { colorway: 'crypt_iron', accentColor: '', wallHeight: 2.8, barCount: 4, hasWinchAndSconces: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Raised Keep Gate', values: { colorway: 'fortress_sandstone', accentColor: '', wallHeight: 3.4, barCount: 7, hasWinchAndSconces: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Torchlit Crypt Night', values: { colorway: 'crypt_iron', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 6, hasWinchAndSconces: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Obsidian Vault Gate', values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.2, barCount: 5, hasWinchAndSconces: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_stone_wall_2m', 'dungeon_spike_trap_floor', 'dungeon_torch_brazier', 'dungeon_iron_cell_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_iron', 'fortress_sandstone', 'obsidian_vault'], 'crypt_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 7, 5);
    const hasWinchAndSconces = options.hasWinchAndSconces !== undefined ? Boolean(options.hasWinchAndSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasWinchAndSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_iron: { stone: '#6A7380', trim: '#4B525E', darkStone: '#3E444F', iron: '#343A44', brass: '#C89B4B', wood: '#6E4726', flame: '#FF9E2C' },
        fortress_sandstone: { stone: '#C2A67C', trim: '#8F7655', darkStone: '#6E5A40', iron: '#3B4048', brass: '#D4A24C', wood: '#7D512C', flame: '#FF9E2C' },
        obsidian_vault: { stone: '#464B58', trim: '#313642', darkStone: '#252933', iron: '#2A303B', brass: '#9AA8B8', wood: '#4A3628', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_iron;
    const flameHex = resolveHex(accentColor, pal.flame);

    const doorW = 1.12;
    const doorH = 1.92;
    const corniceH = 0.22;
    const grateH = doorH - 0.08;
    const maxLift = Math.max(0.58, wallHeight - corniceH - grateH - 0.06);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH,
        doorW,
        doorH,
        sidePierW: (2.0 - doorW) * 0.5,
        headerH: wallHeight - corniceH - doorH,
        sillH: 0.044,
        grateW: doorW - 0.06,
        grateH,
        grateRailD: 0.044,
        grateBarW: 0.036,
        grateBarD: 0.036,
        spikeH: 0.12,
        maxLift,
        liftY: openAmount * maxLift,
        barCount,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_port_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_port_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_port_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.87, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_port_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_port_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_port_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matFlame = makeMat('mat_port_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_port_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkStone,
            primaryColor: pal.brass,
            accentColor: flameHex,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.42, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_iron;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_port_stone) matByName.mat_port_stone.color.set(p.stone);
        if (matByName.mat_port_trim) matByName.mat_port_trim.color.set(p.trim);
        if (matByName.mat_port_dark_stone) matByName.mat_port_dark_stone.color.set(p.darkStone);
        if (matByName.mat_port_iron) matByName.mat_port_iron.color.set(p.iron);
        if (matByName.mat_port_brass) matByName.mat_port_brass.color.set(p.brass);
        if (matByName.mat_port_wood) matByName.mat_port_wood.color.set(p.wood);
        if (matByName.mat_port_flame) {
            matByName.mat_port_flame.color.set(f);
            setDayEmissive(matByName.mat_port_flame, f, 0.35);
            setNightEmissive(matByName.mat_port_flame, f, 1.65);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['x']
    });
    const dadoW = L.sidePierW - 0.012;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smoothness);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, L.smoothness));
    const guideGeo = makeRoundedBox(0.044, L.doorH + 0.02, 0.095, 0.008, 1, 2.6);

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier; else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.doorW * 0.5 + dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.07), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const guide = makeMesh(`gate_guide_${tag}`, guideGeo, matIron);
        guide.position.set(sgn * (L.doorW * 0.5 - 0.016), L.doorH * 0.5 + 0.01, 0);
        animGroup.add(guide);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    guideGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD - 0.016, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const slotHousing = makeMesh(
        'gate_slot_housing',
        makeRoundedBox(L.doorW + 0.08, 0.09, 0.14, 0.010, 1, 2.5),
        matDarkStone
    );
    slotHousing.position.set(0, L.doorH + 0.04, 0);
    animGroup.add(slotHousing);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingGeo = makeRoundedBox(0.36, 0.048, L.wallD + 0.04, 0.010, 1, 2.4);
    for (const [ci, cx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
        const cap = makeMesh(`parapet_coping_${ci + 1}`, copingGeo, matDarkStone);
        cap.position.set(cx, L.wallH + 0.020, 0);
        animGroup.add(cap);
    }
    copingGeo.dispose();

    const threshold = markNamedPart(makeMesh(
        'gate_threshold_sill',
        makeRoundedBox(L.doorW + 0.04, L.sillH, L.wallD + 0.036, 0.008, 1, 2.4),
        matDarkStone
    ));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);

    const haunchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, -0.10], [0.14, -0.10], [0.09, 0.12], [-0.14, 0.12]],
        L.wallD + 0.072, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    for (const sgn of [-1, 1]) {
        const haunch = makeMesh(`arch_haunch_${sgn > 0 ? 'l' : 'r'}`, haunchGeo, matTrim);
        haunch.position.set(sgn * (L.doorW * 0.5 - 0.06), L.doorH - 0.03, 0);
        if (sgn < 0) haunch.rotation.y = Math.PI;
        animGroup.add(haunch);
    }
    haunchGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.14], [-0.085, -0.14]],
        L.wallD + 0.096, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_heraldry_front', keystone, matCrest, [0.17, 0.21], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ashlarSpecs = [
        [-0.79, 0.86, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [0.78, 1.18, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [-0.76, 1.96, L.wallD * 0.5 + 0.008, 0.25, 0.14],
        [0.77, 2.28, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.78, 1.04, -(L.wallD * 0.5 + 0.008), 0.24, 0.14],
        [0.79, 1.72, -(L.wallD * 0.5 + 0.008), 0.23, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.006, 1, 2.5), matTrim);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }

    const backPlaque = makeMesh('gate_back_lockplate', makeRoundedBox(0.24, 0.18, 0.024, 0.008, 1, 2.6), matIron);
    backPlaque.position.set(0, L.doorH + 0.26, -(L.wallD * 0.5));
    animGroup.add(backPlaque);

    const gatePivot = markNamedPart(mountPivotAtLocal('gate_slide_pivot', animGroup, [0, 0, 0], {
        role: 'portcullis_slide', kind: 'prismatic_slide', axes: ['y'],
        slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.maxLift] }, defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, 'gate_open_offset', { pos: [0, L.liftY, 0] });

    const railYLevels = [L.sillH + L.spikeH + 0.04, L.sillH + L.grateH * 0.50, L.sillH + L.grateH - 0.05];
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.068, L.grateRailD, 0.008, 1, 2.6));
    for (const [ri, ry] of railYLevels.entries()) {
        const rail = markNamedPart(makeMesh(`portcullis_rail_${ri + 1}`, railGeo, matIron));
        rail.position.set(0, ry, 0);
        gateOff.add(rail);
    }
    railGeo.dispose();

    const barSpanW = L.grateW - 0.14;
    const barHeight = L.grateH - L.spikeH;
    const barCenterY = L.sillH + L.spikeH + barHeight * 0.5;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateBarW, barHeight, L.grateBarD, 0.006, 1, 2.6));
    const rSpike = 0.024;
    const spikeGeo = makeFaceted(new THREE.ConeGeometry(rSpike, L.spikeH + 0.02, 4));
    const rivetGeo = makeRoundedBox(0.026, 0.026, L.grateRailD + 0.020, 0.006, 1, 2.4);

    for (let bi = 0; bi < L.barCount; bi++) {
        const t = L.barCount > 1 ? bi / (L.barCount - 1) : 0.5;
        const bx = -barSpanW * 0.5 + t * barSpanW;

        const bar = makeMesh(`portcullis_bar_${bi + 1}`, barGeo, matIron);
        bar.position.set(bx, barCenterY, 0.008);
        gateOff.add(bar);

        const spike = makeMesh(`portcullis_spike_${bi + 1}`, spikeGeo, matIron);
        spike.position.set(bx, L.sillH + L.spikeH * 0.5 + 0.004, 0.008);
        spike.rotation.x = Math.PI;
        spike.rotation.y = Math.PI * 0.25;
        gateOff.add(spike);

        for (const [ri, ry] of railYLevels.entries()) {
            const rivet = makeMesh(`portcullis_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(bx, ry, 0.002);
            gateOff.add(rivet);
        }
    }
    barGeo.dispose();
    spikeGeo.dispose();
    rivetGeo.dispose();

    const rShackle = 0.042;
    const shackleGeo = new THREE.TorusGeometry(rShackle, 0.012, 6, 12);
    for (const sgn of [-1, 1]) {
        const shackle = makeMesh(`portcullis_shackle_${sgn > 0 ? 'l' : 'r'}`, shackleGeo, matBrass);
        shackle.position.set(sgn * 0.34, L.sillH + L.grateH - 0.01, 0);
        gateOff.add(shackle);
    }
    shackleGeo.dispose();

    const leverX = -0.78;
    const leverY = 1.24;
    const leverZ = L.wallD * 0.5 + 0.024;
    const leverPlate = markNamedPart(makeMesh(
        'lever_ratchet_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.28, 0.044, 0.012, 1, 2.6)),
        matIron
    ));
    leverPlate.position.set(leverX, leverY, leverZ);
    animGroup.add(leverPlate);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ + 0.018], {
        role: 'gate_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 25] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0.35 - openAmount * 1.15, 0, 0] });

    const leverArm = makeMesh('lever_iron_arm', makeRoundedBox(0.028, 0.28, 0.028, 0.006, 1, 2.6), matIron);
    leverArm.position.set(0, 0.13, 0.016);
    leverOff.add(leverArm);

    const leverGrip = makeMesh('lever_wood_grip', makeRoundedBox(0.058, 0.11, 0.058, 0.018, 2, 2.4), matWood);
    leverGrip.position.set(0, 0.28, 0.016);
    leverOff.add(leverGrip);

    const leverCollar = makeMesh('lever_brass_collar', makeRoundedBox(0.048, 0.032, 0.048, 0.008, 1, 2.4), matBrass);
    leverCollar.position.set(0, 0.22, 0.016);
    leverOff.add(leverCollar);

    if (hasWinchAndSconces) {
        const winchY = L.wallH - L.corniceH - Math.min(0.26, L.headerH * 0.44);
        const winchZ = L.wallD * 0.5 + 0.072;
        const bracketGeo = makeRoundedBox(0.068, 0.16, 0.16, 0.010, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const wBracket = makeMesh(`winch_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
            wBracket.position.set(sgn * 0.44, winchY, L.wallD * 0.5 + 0.045);
            animGroup.add(wBracket);
        }
        bracketGeo.dispose();

        const winchPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', animGroup, [0, winchY, winchZ], {
            role: 'winch_drum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, defaultOpenRatio: openAmount
        }));
        const winchOff = makeOffsetGroup(winchPivot, 'winch_spin_offset', { rot: [openAmount * Math.PI * 1.5, 0, 0] });

        const rDrum = 0.058;
        const drumGeo = new THREE.CylinderGeometry(rDrum, rDrum, 0.84, 12);
        const winchDrum = markNamedPart(makeMesh('winch_wood_drum', drumGeo, matWood));
        winchDrum.rotation.z = Math.PI * 0.5;
        winchOff.add(winchDrum);
        drumGeo.dispose();

        const rCogOuter = 0.125;
        const rCogInner = 0.092;
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rCogOuter, rCogInner, 0.48), 0.032, 0.006, { axis: 'x' }));
        for (const sgn of [-1, 1]) {
            const cog = makeMesh(`winch_cog_${sgn > 0 ? 'l' : 'r'}`, cogGeo, matIron);
            cog.position.set(sgn * 0.38, 0, 0);
            winchOff.add(cog);
        }
        cogGeo.dispose();

        const chainLen = Math.max(0.18, winchY - (L.doorH + 0.02));
        const rChain = 0.014;
        const chainGeo = new THREE.CylinderGeometry(rChain, rChain, chainLen, 6);
        for (const sgn of [-1, 1]) {
            const chain = makeMesh(`winch_chain_${sgn > 0 ? 'l' : 'r'}`, chainGeo, matBrass);
            chain.position.set(sgn * 0.34, winchY - chainLen * 0.5, winchZ - 0.036);
            animGroup.add(chain);
        }
        chainGeo.dispose();

        const sconceY = 1.66;
        const sconceBackGeo = makeRoundedBox(0.088, 0.22, 0.028, 0.008, 1, 2.6);
        const sconceArmGeo = makeRoundedBox(0.036, 0.036, 0.14, 0.008, 1, 2.5);
        const rTorchCup = 0.054;
        const sconceCupGeo = new THREE.CylinderGeometry(rTorchCup, rTorchCup * 0.62, 0.10, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sBack = makeMesh(`sconce_plate_${tag}`, sconceBackGeo, matIron);
            sBack.position.set(sx, sconceY, L.wallD * 0.5 + 0.010);
            const sArm = makeMesh(`sconce_arm_${tag}`, sconceArmGeo, matIron);
            sArm.position.set(sx, sconceY - 0.02, L.wallD * 0.5 + 0.075);
            const sCup = makeMesh(`sconce_cup_${tag}`, sconceCupGeo, matBrass);
            sCup.position.set(sx, sconceY + 0.04, L.wallD * 0.5 + 0.13);
            const sFlame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            sFlame.position.set(sx, sconceY + 0.14, L.wallD * 0.5 + 0.13);
            sFlame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(sBack, sArm, sCup, sFlame);
        }
        sconceBackGeo.dispose();
        sconceArmGeo.dispose();
        sconceCupGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.18, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gateOff, { name: 'col_portcullis_gate', type: 'box', parentNode: gateOff, layer: 'mechanism' });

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