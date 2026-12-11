// Asset: dungeon_portcullis | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m modular dungeon stone archway with sliding forged-iron spiked portcullis, ratchet winch & torch sconces.
// Strictly grid-locked to 2.000m width (x in [-1.0, +1.0]) with zeroed prismatic_slide + rigid_pivot hierarchy.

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
    affordances: ['modular_2m_snap', 'sliding_portcullis', 'tiling_wall'],
    sceneTags: ['dungeon', 'portcullis', 'gate', 'modular', 'arch', 'iron', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_keep', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasWinchAndSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Portcullis', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, barCount: 5, hasWinchAndSconces: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Gate', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, barCount: 4, hasWinchAndSconces: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Raised Keep Gate', values: { colorway: 'obsidian_keep', accentColor: '', wallHeight: 3.4, barCount: 6, hasWinchAndSconces: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Watch', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 6, hasWinchAndSconces: true, openAmount: 0.25, nightMode: true } },
        alt_silhouette: { label: 'Mossy Catacomb Gate', values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, barCount: 5, hasWinchAndSconces: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['dungeon_stone_wall', 'dungeon_torch_corridor', 'dungeon_iron_cell_door', 'dungeon_spike_trap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_keep', 'mossy_catacomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 6, 5);
    const hasWinchAndSconces = options.hasWinchAndSconces !== undefined ? Boolean(options.hasWinchAndSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasWinchAndSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4A515E', iron: '#343B45', brass: '#C89B46', wood: '#664328', flame: '#FF9E2C' },
        obsidian_keep: { stone: '#4B505C', trim: '#323640', iron: '#2A2F38', brass: '#D4A24C', wood: '#583822', flame: '#FF6B35' },
        mossy_catacomb: { stone: '#5F6E64', trim: '#424E46', iron: '#30373E', brass: '#B8954A', wood: '#4E3A28', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const archH = 1.86;
    const corniceH = 0.24;
    const gateH = archH - 0.04;
    const maxRaise = Math.max(0.48, wallHeight - corniceH - gateH);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH,
        archW: 1.12,
        archH,
        sidePierW: (2.0 - 1.12) * 0.5,
        headerH: wallHeight - corniceH - archH,
        gateW: 1.12 - 0.08,
        gateH,
        maxRaise,
        barCount,
        hasWinchAndSconces,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_portcullis_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_portcullis_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_portcullis_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_portcullis_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_portcullis_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matFlame = makeMat('mat_portcullis_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCrest = makeCanvasDecal('mat_portcullis_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#2A2F38', primaryColor: pal.brass, accentColor: '#E8D5B0', transparentBg: false
        });
    }, { size: 256, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_portcullis_stone) matByName.mat_portcullis_stone.color.set(p.stone);
        if (matByName.mat_portcullis_trim) matByName.mat_portcullis_trim.color.set(p.trim);
        if (matByName.mat_portcullis_iron) matByName.mat_portcullis_iron.color.set(p.iron);
        if (matByName.mat_portcullis_brass) matByName.mat_portcullis_brass.color.set(p.brass);
        if (matByName.mat_portcullis_wood) matByName.mat_portcullis_wood.color.set(p.wood);
        if (matByName.mat_portcullis_flame) {
            matByName.mat_portcullis_flame.color.set(f);
            setDayEmissive(matByName.mat_portcullis_flame, f, 0.35);
            setNightEmissive(matByName.mat_portcullis_flame, f, 1.65);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoW = L.sidePierW - 0.016;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.07, 0.014, 1, L.smooth);
    const pilasterH = L.archH - L.dadoH - 0.08;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, pilasterH, L.wallD + 0.048, 0.012, 1, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.08, L.wallD + 0.082, 0.012, 1, L.smooth));
    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.archH - 0.04, 0.095, 0.008, 1, 2.6));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - 0.008 - dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilX = sgn * (L.archW * 0.5 + 0.072);
        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(pilX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(pilX, L.archH - 0.04, 0);
        animGroup.add(cap);

        const guide = makeMesh(`portcullis_guide_rail_${tag}`, guideGeo, matIron);
        guide.position.set(sgn * (L.archW * 0.5 - 0.022), L.archH * 0.5, 0);
        animGroup.add(guide);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();
    guideGeo.dispose();

    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.archW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.archH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const chaseH = Math.max(0.28, L.headerH - 0.12);
    const chaseMesh = markNamedPart(makeMesh('portcullis_chase_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.archW + 0.14, chaseH, L.wallD + 0.06, 0.014, 1, L.smooth)), matTrim));
    chaseMesh.position.set(0, L.archH + 0.08 + chaseH * 0.5, 0);
    animGroup.add(chaseMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.06, 0.09], [0.06, 0.09], [0.04, -0.09], [-0.04, -0.09]], L.wallD + 0.11, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    for (const [ci, cx] of [[-0.84], [-0.42], [0.42], [0.84]].map((v, idx) => [idx + 1, v[0]])) {
        const corbel = makeMesh(`wall_cornice_corbel_${ci}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.wallH - L.corniceH - 0.075, 0);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const threshold = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.archW + 0.04, 0.044, L.wallD + 0.05, 0.010, 1, L.smooth), matTrim));
    threshold.position.set(0, 0.022, 0);
    animGroup.add(threshold);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.14], [0.13, 0.14], [0.09, -0.13], [-0.09, -0.13]], L.wallD + 0.105, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archH + 0.07, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.15, L.wallD + 0.088, 0.012, 1, L.smooth));
    for (const [vi, vx, vy, vr] of [[1, -0.44, L.archH + 0.01, 0.18], [2, -0.22, L.archH + 0.055, 0.08], [3, 0.22, L.archH + 0.055, -0.08], [4, 0.44, L.archH + 0.01, -0.18]]) {
        const vMesh = makeMesh(`wall_voussoir_${vi}`, voussoirGeo, matTrim);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = vr;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const plaque = makeMesh('header_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.28, 0.036, 0.008, 1, 2.5)), matIron);
    plaque.position.set(0, L.archH + 0.08 + chaseH * 0.5, (L.wallD + 0.06) * 0.5 + 0.014);
    animGroup.add(plaque);
    mountSurfaceDecal('header_crest_decal', plaque, matCrest, [0.20, 0.22], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const ashlarSpecs = [
        [-0.80, 0.86, L.wallD * 0.5 + 0.010], [0.79, 1.38, L.wallD * 0.5 + 0.010],
        [-0.78, 2.08, L.wallD * 0.5 + 0.010], [0.80, 2.24, -L.wallD * 0.5 - 0.010],
        [-0.79, 1.44, -L.wallD * 0.5 - 0.010], [0.78, 0.88, -L.wallD * 0.5 - 0.010]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.024, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const rearRingGeo = new THREE.TorusGeometry(0.056, 0.012, 6, 12);
    const rearMountGeo = makeRoundedBox(0.08, 0.08, 0.036, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rMount = makeMesh(`rear_chain_plate_${tag}`, rearMountGeo, matIron);
        rMount.position.set(sgn * 0.78, 1.62, -L.wallD * 0.5 - 0.014);
        const rRing = makeMesh(`rear_chain_ring_${tag}`, rearRingGeo, matBrass);
        rRing.position.set(sgn * 0.78, 1.56, -L.wallD * 0.5 - 0.036);
        animGroup.add(rMount, rRing);
    }
    rearRingGeo.dispose();
    rearMountGeo.dispose();

    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, 0, 0], {
        role: 'gate_slide', kind: 'prismatic_slide', axes: ['y'], slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.maxRaise] }, defaultOpenRatio: openAmount
    }));
    const portcullisOff = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.maxRaise, 0] });

    const topBeam = markNamedPart(makeMesh('portcullis_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, 0.088, 0.074, 0.010, 1, 2.6)), matIron));
    topBeam.position.set(0, L.gateH - 0.044, 0);
    portcullisOff.add(topBeam);

    const railYList = [0.24, 0.80, 1.34];
    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW, 0.054, 0.056, 0.008, 1, 2.6));
    for (let ri = 0; ri < railYList.length; ri++) {
        const rail = makeMesh(`portcullis_crossbar_${ri + 1}`, hRailGeo, matIron);
        rail.position.set(0, railYList[ri], 0);
        portcullisOff.add(rail);
    }
    hRailGeo.dispose();

    const barH = L.gateH - 0.16;
    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, barH, 0.042, 0.007, 1, 2.6));
    const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.028, 0.15, 4));
    spikeGeo.rotateX(Math.PI);
    const rivetGeo = makeRoundedBox(0.024, 0.024, 0.072, 0.005, 1, 2.4);

    const barSpan = L.gateW - 0.16;
    for (let bi = 0; bi < L.barCount; bi++) {
        const u = L.barCount > 1 ? bi / (L.barCount - 1) - 0.5 : 0;
        const bx = u * barSpan;
        const vBar = makeMesh(`portcullis_bar_${bi + 1}`, vBarGeo, matIron);
        vBar.position.set(bx, 0.14 + barH * 0.5, 0);
        portcullisOff.add(vBar);

        const spike = makeMesh(`portcullis_spike_${bi + 1}`, spikeGeo, matBrass);
        spike.position.set(bx, 0.095, 0);
        portcullisOff.add(spike);

        for (let ri = 0; ri < railYList.length; ri++) {
            const rivet = makeMesh(`portcullis_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(bx, railYList[ri], 0);
            portcullisOff.add(rivet);
        }
    }
    vBarGeo.dispose();
    spikeGeo.dispose();
    rivetGeo.dispose();

    const hoistRingGeo = new THREE.TorusGeometry(0.042, 0.011, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * 0.34;
        const hRing = makeMesh(`portcullis_hoist_ring_${tag}`, hoistRingGeo, matBrass);
        hRing.position.set(hx, L.gateH + 0.028, 0);
        portcullisOff.add(hRing);

        makeStrutBetween(`portcullis_hoist_chain_${tag}`, [hx, L.gateH + 0.04, 0], [hx, L.wallH - L.corniceH - 0.06, 0], [0.016, 0.016], matIron, { parent: portcullisOff, radialSeg: 6, embed: 0.02 });
    }
    hoistRingGeo.dispose();

    if (L.hasWinchAndSconces) {
        const winchX = -0.78;
        const winchY = 1.14;
        const winchZ = L.wallD * 0.5 + 0.085;
        const winchBackplate = markNamedPart(makeMesh('winch_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.26, 0.036, 0.008, 1, 2.5)), matIron));
        winchBackplate.position.set(winchX, winchY, L.wallD * 0.5 + 0.014);
        animGroup.add(winchBackplate);

        const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [winchX, winchY, winchZ], {
            role: 'winch_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, defaultOpenRatio: openAmount
        }));
        const winchOff = makeOffsetGroup(winchPivot, 'winch_turn_offset', { rot: [0, 0, -openAmount * Math.PI * 2.0] });

        const drumGeo = makeLatheProfile([[0, -0.06], [0.052, -0.06], [0.044, -0.04], [0.044, 0.04], [0.052, 0.06], [0, 0.06]], 12);
        drumGeo.rotateX(Math.PI * 0.5);
        const winchDrum = makeMesh('winch_drum', drumGeo, matWood);
        winchOff.add(winchDrum);
        drumGeo.dispose();

        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.082, 0.058, 0.45), 0.024, 0.004, { axis: 'z', cornerRadius: 0.003 }));
        const winchCog = makeMesh('winch_ratchet_cog', cogGeo, matBrass);
        winchCog.position.set(0, 0, -0.045);
        winchOff.add(winchCog);
        cogGeo.dispose();

        makeStrutBetween('winch_crank_arm', [0, 0, 0.052], [0.11, 0.08, 0.052], [0.014, 0.012], matIron, { parent: winchOff, radialSeg: 6, embed: 0.012 });
        const handleGeo = makeLatheProfile([[0, 0], [0.018, 0.008], [0.022, 0.045], [0.016, 0.095], [0, 0.105]], 10);
        handleGeo.rotateX(Math.PI * 0.5);
        const winchHandle = makeMesh('winch_crank_handle', handleGeo, matWood);
        winchHandle.position.set(0.11, 0.08, 0.052);
        winchOff.add(winchHandle);
        handleGeo.dispose();

        const cupGeo = makeLatheProfile([[0, 0], [0.028, 0.01], [0.062, 0.065], [0.072, 0.10], [0.056, 0.105], [0.046, 0.06], [0, 0.045]], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        const plateGeo = makeRoundedBox(0.085, 0.18, 0.032, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = 1.76;
            const sz = L.wallD * 0.5;
            const sPlate = makeMesh(`sconce_plate_${tag}`, plateGeo, matIron);
            sPlate.position.set(sx, sy, sz + 0.012);
            animGroup.add(sPlate);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sy - 0.04, sz + 0.01], [sx, sy + 0.05, sz + 0.13], [0.015, 0.013], matIron, { parent: animGroup, radialSeg: 6, embed: 0.015 });

            const cup = makeMesh(`sconce_brazier_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy + 0.04, sz + 0.13);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sx, sy + 0.165, sz + 0.13);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(cup, flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();
        plateGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(portcullisOff, { name: 'col_portcullis_gate', type: 'box', parentNode: portcullisOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}