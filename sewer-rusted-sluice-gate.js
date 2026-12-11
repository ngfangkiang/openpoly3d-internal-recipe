// Asset: sewer_rusted_sluice_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m arched sewer culvert wall with lifting rusted iron sluice gate, overhead worm-gear handwheel, and optional overflow pipe & warning lantern.
// Rig: hinge_mechanism (prismatic_slide sluice_gate_pivot + revolute handwheel_pivot), locked 2.0m grid snap.

export const meta = {
    id: 'sewer_rusted_sluice_gate',
    name: 'Sewer Rusted Sluice Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_sluice_gate', 'handwheel_hoist', 'tiling_wall'],
    sceneTags: ['sewer', 'dungeon', 'sluice', 'gate', 'rusted', 'industrial', 'modular', 'water'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rusted_iron', options: ['rusted_iron', 'mossy_culvert', 'toxic_drain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'integer', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasDrainPipeAndLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Rusted Sluice Gate', values: { colorway: 'rusted_iron', accentColor: '', wallHeight: 3.0, barCount: 5, hasDrainPipeAndLantern: true, openAmount: 0.25, nightMode: false } },
        compact_min: { label: 'Low Sealed Culvert', values: { colorway: 'rusted_iron', accentColor: '', wallHeight: 2.6, barCount: 4, hasDrainPipeAndLantern: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Floodgate', values: { colorway: 'mossy_culvert', accentColor: '', wallHeight: 3.4, barCount: 7, hasDrainPipeAndLantern: true, openAmount: 0.85, nightMode: false } },
        night_or_state: { label: 'Toxic Night Drain', values: { colorway: 'toxic_drain', accentColor: '#3FB950', wallHeight: 3.0, barCount: 6, hasDrainPipeAndLantern: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Mossy Raised Grate', values: { colorway: 'mossy_culvert', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 5, hasDrainPipeAndLantern: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['sewer_brick_tunnel_wall', 'sewer_drainage_floor_grate', 'sewer_iron_valve_pipe', 'dungeon_hanging_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rusted_iron', 'mossy_culvert', 'toxic_drain'], 'rusted_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 7, 5);
    const hasDrainPipeAndLantern = options.hasDrainPipeAndLantern !== undefined ? Boolean(options.hasDrainPipeAndLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasDrainPipeAndLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rusted_iron: {
            stone: '#6B7278', trim: '#4C5258', damp: '#3D4446',
            rust: '#7A4630', ironDark: '#3A3B3E', steel: '#8B949E', brass: '#B68942',
            water: '#3C6E63', glow: '#FF9E2C'
        },
        mossy_culvert: {
            stone: '#5E6B62', trim: '#434F47', damp: '#2F3D34',
            rust: '#6F442E', ironDark: '#333A39', steel: '#838F8B', brass: '#A98241',
            water: '#2F6E56', glow: '#FF9E2C'
        },
        toxic_drain: {
            stone: '#5A6068', trim: '#3D434C', damp: '#2E3938',
            rust: '#6B3E2B', ironDark: '#2F343B', steel: '#7D8994', brass: '#9C803F',
            water: '#2E7D4A', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rusted_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallD = 0.38;
    const corniceH = 0.22;
    const sillH = 0.08;
    const gateW = 1.12;
    const gateH = Math.min(1.82, wallHeight - corniceH - 0.56);
    const maxLift = Math.max(0.55, Math.min(0.92, wallHeight - corniceH - gateH + 0.16));

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        dadoH: 0.48,
        corniceH,
        sillH,
        gateW,
        gateH,
        maxLift,
        sidePierW: (2.0 - gateW) * 0.5,
        headerH: wallHeight - corniceH - gateH,
        rWheel: 0.22,
        rScrew: 0.024,
        rBar: 0.022,
        rPipe: 0.11,
        rRivet: 0.015,
        barCount,
        hasDrainPipeAndLantern
    });

    const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_sewer_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matDamp = makeMat('mat_sewer_damp', 'stone_mineral', {
        color: pal.damp, roughness: 0.72, metalness: 0.05,
        aoYRange: [0, L.wallH]
    });
    const matRust = makeMat('mat_sluice_rust', 'metal_hardware', {
        color: pal.rust, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.64,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matIronDark = makeMat('mat_sluice_iron', 'metal_hardware', {
        color: pal.ironDark, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.80,
        microTexture: true, microKind: 'metal'
    });
    const matSteel = makeMat('mat_sluice_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_sluice_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 41,
        colorRamp: [pal.damp, pal.water, '#74A89B', '#B8E0D2']
    });
    const matWater = makeMat('mat_sewer_water', 'glass_clear', {
        color: pal.water, map: waterTex, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.80, depthWrite: false,
        emissive: colorway === 'toxic_drain' ? glowHex : '#142622',
        emissiveIntensity: colorway === 'toxic_drain' ? (nightMode ? 0.55 : 0.22) : 0.05,
        dayEmissive: colorway === 'toxic_drain' ? glowHex : '#142622',
        dayEmissiveIntensity: colorway === 'toxic_drain' ? 0.22 : 0.05,
        nightEmissive: colorway === 'toxic_drain' ? glowHex : '#1D3B34',
        nightEmissiveIntensity: colorway === 'toxic_drain' ? 0.55 : 0.12
    });
    registerMaterialEffect(matWater, { scrollUV: [0, 0.18] });

    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C8DCE4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_sluice_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3B281E';
        ctx2d.fillRect(6, 6, w - 12, h - 12);
        ctx2d.strokeStyle = '#C89236';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#C89236';
        for (let i = 0; i < 6; i++) {
            const x0 = 18 + i * 38;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 38);
            ctx2d.lineTo(x0 + 18, h - 38);
            ctx2d.lineTo(x0 + 8, h - 18);
            ctx2d.lineTo(x0 - 10, h - 18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8D6B5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SLUICE-04', w * 0.5, h * 0.42, w - 40);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rusted_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
        if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
        if (matByName.mat_sewer_damp) matByName.mat_sewer_damp.color.set(p.damp);
        if (matByName.mat_sluice_rust) matByName.mat_sluice_rust.color.set(p.rust);
        if (matByName.mat_sluice_iron) matByName.mat_sluice_iron.color.set(p.ironDark);
        if (matByName.mat_sewer_water) {
            matByName.mat_sewer_water.color.set(p.water);
            const isToxic = applied.colorway === 'toxic_drain';
            setDayEmissive(matByName.mat_sewer_water, isToxic ? g : '#142622', isToxic ? 0.22 : 0.05);
            setNightEmissive(matByName.mat_sewer_water, isToxic ? g : '#1D3B34', isToxic ? 0.55 : 0.12);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Locked Masonry Wall Piers, Dado, Header & Cornice
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.gateH + 0.10, L.wallD + 0.056, 0.010, 1, 2.6));
    const pierNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matDamp);
        dado.position.set(pierX - sgn * 0.006, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const guide = markNamedPart(makeMesh(`sluice_guide_${tag}`, guideGeo, matIronDark));
        guide.position.set(sgn * (L.gateW * 0.5 + 0.044), (L.gateH + 0.10) * 0.5, 0);
        animGroup.add(guide);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    guideGeo.dispose();

    const wallHeader = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.gateW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    wallHeader.position.set(0, L.gateH + L.headerH * 0.5, 0);
    animGroup.add(wallHeader);

    const wallCornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Top-down inspection walkway coping plate on cornice
    const topCap = makeMesh('cornice_inspection_cap', makeRoundedBox(1.56, 0.026, L.wallD - 0.04, 0.008, 1, 2.5), matDamp);
    topCap.position.set(0, L.wallH + 0.006, 0);
    animGroup.add(topCap);

    // Sculpted Arch Lintels & Keystone (visible both Front +Z and Back -Z)
    const lintelBeam = markNamedPart(makeMesh('culvert_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.24, 0.15, L.wallD + 0.07, 0.012, 1, 2.6)), matTrim));
    lintelBeam.position.set(0, L.gateH + 0.06, 0);
    animGroup.add(lintelBeam);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.15], [0.13, 0.15], [0.09, -0.15], [-0.09, -0.15]], L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('culvert_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.gateH + 0.08, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Subtle protruding ashlar stones (front & back, strictly inboard of |x| <= 0.86)
    const ashlarSpecs = [
        [-0.78, 0.96, L.wallD * 0.5 + 0.008],
        [0.77, 1.54, L.wallD * 0.5 + 0.008],
        [-0.75, 2.18, L.wallD * 0.5 + 0.008],
        [0.76, 0.88, -L.wallD * 0.5 - 0.008],
        [-0.77, 1.66, -L.wallD * 0.5 - 0.008],
        [0.42, L.gateH + 0.36, -L.wallD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.026, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matDamp);
        stone.position.set(s[0], s[1], s[2]);
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    // 2. Hollow Culvert Sill & Flowing Sewer Water Channel
    const culvertSill = markNamedPart(makeMesh('culvert_sill', makeRoundedBox(L.gateW + 0.02, L.sillH, L.wallD + 0.14, 0.010, 1, 2.5), matDamp));
    culvertSill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(culvertSill);

    const waterStrip = markNamedPart(makeMesh('culvert_water_flow', makeRoundedBox(L.gateW - 0.02, 0.022, L.wallD + 0.22, 0.006, 1, 2.2), matWater, false));
    waterStrip.position.set(0, L.sillH + 0.012, 0);
    animGroup.add(waterStrip);

    // 3. Articulated Sliding Sluice Gate (prismatic_slide along +Y)
    const gatePivot = markNamedPart(mountPivotAtLocal('sluice_gate_pivot', animGroup, [0, L.sillH, 0], {
        role: 'sluice_gate_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.maxLift] }, defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, 'sluice_gate_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.maxLift, 0] });

    const leafW = L.gateW - 0.04;
    const leafH = L.gateH - L.sillH - 0.02;
    const frameThick = 0.072;
    const splashH = 0.56;

    // Gate outer stiles, top beam & bottom chamfered seal shoe
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, leafH, frameThick, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(`gate_stile_${tag}`, stileGeo, matRust);
        stile.position.set(sgn * (leafW * 0.5 - 0.039), leafH * 0.5, 0);
        gateOff.add(stile);
    }
    stileGeo.dispose();

    const gateTopBeam = markNamedPart(makeMesh('gate_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(leafW, 0.11, frameThick + 0.018, 0.012, 1, 2.6)), matRust));
    gateTopBeam.position.set(0, leafH - 0.055, 0);
    gateOff.add(gateTopBeam);

    const gateBotShoe = makeMesh('gate_bottom_shoe', bakeConvexEdgeHighlight(makeRoundedBox(leafW, 0.085, frameThick + 0.014, 0.010, 1, 2.6)), matIronDark);
    gateBotShoe.position.set(0, 0.042, 0);
    gateOff.add(gateBotShoe);

    const splashPlate = markNamedPart(makeMesh('gate_splash_plate', bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.12, splashH, frameThick - 0.014, 0.010, 2, 2.5)), matRust));
    splashPlate.position.set(0, 0.08 + splashH * 0.5, 0);
    gateOff.add(splashPlate);

    const midCrossBar = makeMesh('gate_mid_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.06, 0.078, frameThick + 0.012, 0.008, 1, 2.6)), matIronDark);
    midCrossBar.position.set(0, 0.08 + splashH + 0.035, 0);
    gateOff.add(midCrossBar);

    // Stenciled hazard decal on front of splash plate
    mountSurfaceDecal('sluice_stencil_decal', splashPlate, matStencilDecal, [0.54, 0.27], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.02], parent: gateOff
    });

    // Parametric Vertical Grate Bars (barCount = 4..7)
    const barSpanY0 = 0.08 + splashH + 0.04;
    const barSpanY1 = leafH - 0.08;
    const innerBarSpanX = leafW - 0.24;
    for (let i = 0; i < L.barCount; i++) {
        const u = L.barCount > 1 ? i / (L.barCount - 1) - 0.5 : 0;
        const bx = u * innerBarSpanX;
        const bar = makeStrutBetween(`gate_bar_${i + 1}`, [bx, barSpanY0, 0], [bx, barSpanY1, 0], L.rBar, matIronDark, {
            embed: 0.02, radialSeg: lodSeg(10, 6), parent: gateOff
        });
        bar.castShadow = true;
    }

    // Back-side diagonal structural brace (adds rich back_34 silhouette)
    makeStrutBetween('gate_rear_brace', [-leafW * 0.40, 0.14, -frameThick * 0.42], [leafW * 0.40, 0.08 + splashH, -frameThick * 0.42], 0.020, matIronDark, {
        embed: 0.015, radialSeg: 8, parent: gateOff
    });

    // Chunky 1.5x Rivets on gate top beam and splash plate (front & back)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const zSgn of [-1, 1]) {
        const zR = zSgn * (frameThick * 0.5 + 0.008);
        for (const rx of [-0.42, -0.22, 0.22, 0.42]) {
            const rv = makeMesh(`gate_rivet_${zSgn > 0 ? 'f' : 'b'}_${Math.round((rx + 0.5) * 10)}`, rivetGeo, matBrass, false);
            rv.position.set(rx, leafH - 0.055, zR);
            gateOff.add(rv);
        }
    }
    rivetGeo.dispose();

    // Vertical Threaded Screw Rod rising from gate top beam into the overhead gearbox
    const screwLen = L.headerH + 0.34;
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew * 1.45, 0], [L.rScrew * 1.45, 0.06], [L.rScrew, 0.08],
        [L.rScrew, screwLen], [0, screwLen]
    ], lodSeg(12, 8));
    const screwRod = markNamedPart(makeMesh('sluice_screw_rod', screwGeo, matSteel));
    screwRod.position.set(0, leafH - 0.02, 0.04);
    gateOff.add(screwRod);
    screwGeo.dispose();

    // 4. Overhead Hoist Gearbox & Rotating Handwheel (handwheel_pivot)
    const gearY = L.gateH + Math.min(0.38, L.headerH * 0.52);
    const gearbox = markNamedPart(makeMesh('hoist_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.26, 0.24, 0.018, 2, 2.4)), matIronDark));
    gearbox.position.set(0, gearY, L.wallD * 0.5 + 0.05);
    animGroup.add(gearbox);

    // Side anchor brackets bolting gearbox into wall header
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brk = makeMesh(`gearbox_bracket_${tag}`, makeRoundedBox(0.08, 0.20, 0.14, 0.010, 1, 2.5), matRust);
        brk.position.set(sgn * 0.18, gearY, L.wallD * 0.5 - 0.01);
        animGroup.add(brk);
    }

    const capGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.075, 0.05], [0.055, 0.08], [0, 0.08]], lodSeg(12, 8));
    const gearCap = makeMesh('gearbox_brass_cap', capGeo, matBrass);
    gearCap.position.set(0, gearY + 0.125, L.wallD * 0.5 + 0.05);
    animGroup.add(gearCap);
    capGeo.dispose();

    // Rear inspection counterweight plate on -Z header
    const rearBracket = makeMesh('hoist_rear_plate', makeRoundedBox(0.38, 0.24, 0.056, 0.012, 1, 2.5), matRust);
    rearBracket.position.set(0, gearY, -L.wallD * 0.5 - 0.02);
    animGroup.add(rearBracket);

    // Handwheel Pivot (Zeroed Rest Pose; preview spin sunk into offset group)
    const wheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [0, gearY, L.wallD * 0.5 + 0.22], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-720, 720] }, defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'handwheel_spin_offset', { rot: [0, 0, -openAmount * Math.PI * 3.0] });

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, lodSeg(10, 6), lodSeg(24, 14));
    const wheelRim = markNamedPart(makeMesh('handwheel_rim', wheelRimGeo, matRust));
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.07], [0.052, -0.07], [0.052, 0.03], [0.036, 0.045], [0, 0.045]], lodSeg(12, 8));
    const wheelHub = makeMesh('handwheel_hub', hubGeo, matSteel);
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelOff.add(wheelHub);
    hubGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = (s * Math.PI) * 0.5 + Math.PI * 0.25;
        makeStrutBetween(`handwheel_spoke_${s + 1}`, [0, 0, 0], [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0], 0.015, matIronDark, {
            embed: 0.015, radialSeg: 8, parent: wheelOff
        });
    }

    const crankPin = makeStrutBetween('handwheel_crank', [L.rWheel * 0.92, 0, 0], [L.rWheel * 0.92, 0, 0.11], 0.016, matBrass, {
        embed: 0.012, radialSeg: 8, parent: wheelOff
    });
    crankPin.castShadow = true;

    // 5. Optional Side Overflow Drain Pipe & Caged Warning Lantern
    if (L.hasDrainPipeAndLantern) {
        // Right pier overflow culvert pipe + bolted flange (strictly inside |x| <= 0.96)
        const pipeX = 0.78;
        const pipeY = 1.24;
        const flangeGeo = makeLatheProfile([[0, 0], [L.rPipe * 1.38, 0], [L.rPipe * 1.38, 0.04], [L.rPipe, 0.045], [L.rPipe, 0.20], [L.rPipe * 0.82, 0.20], [L.rPipe * 0.82, 0.05], [0, 0.05]], lodSeg(16, 10));
        const pipeMesh = markNamedPart(makeMesh('overflow_drain_pipe', flangeGeo, matRust));
        pipeMesh.rotation.x = Math.PI * 0.5;
        pipeMesh.position.set(pipeX, pipeY, L.wallD * 0.5 - 0.01);
        animGroup.add(pipeMesh);
        flangeGeo.dispose();

        // Left pier caged industrial warning lantern (asymmetric focal accent)
        const lanX = -0.78;
        const lanY = Math.min(1.92, L.wallH - 0.62);
        const lanZ = L.wallD * 0.5 + 0.15;
        const wallPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.11, 0.18, 0.036, 0.010, 1, 2.5), matIronDark);
        wallPlate.position.set(lanX, lanY + 0.08, L.wallD * 0.5 + 0.01);
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_arm', [lanX, lanY + 0.11, L.wallD * 0.5 + 0.01], [lanX, lanY + 0.11, lanZ], 0.016, matIronDark, {
            embed: 0.015, radialSeg: 8, parent: animGroup
        });

        const hoodGeo = makeLatheProfile([[0, 0.06], [0.04, 0.06], [0.095, 0.01], [0.095, -0.01], [0, -0.01]], lodSeg(14, 8));
        const lanHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matRust));
        lanHood.position.set(lanX, lanY + 0.07, lanZ);
        animGroup.add(lanHood);
        hoodGeo.dispose();

        const globeGeo = makeLatheProfile([[0, -0.10], [0.055, -0.09], [0.068, 0.0], [0.058, 0.065], [0, 0.07]], lodSeg(14, 8));
        const lanGlass = makeMesh('lantern_globe', globeGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.01, lanZ);
        animGroup.add(lanGlass);
        globeGeo.dispose();

        const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 1));
        const lanBulb = markNamedPart(makeMesh('lantern_core', bulbGeo, matLanternGlow, false));
        lanBulb.position.set(lanX, lanY - 0.01, lanZ);
        animGroup.add(lanBulb);
        bulbGeo.dispose();

        const botCap = makeMesh('lantern_base_cap', makeRoundedBox(0.09, 0.032, 0.09, 0.010, 1, 2.4), matIronDark);
        botCap.position.set(lanX, lanY - 0.12, lanZ);
        animGroup.add(botCap);

        for (let r = 0; r < 4; r++) {
            const a = r * Math.PI * 0.5 + Math.PI * 0.25;
            const cx = lanX + Math.cos(a) * 0.076;
            const cz = lanZ + Math.sin(a) * 0.076;
            makeStrutBetween(`lantern_cage_${r + 1}`, [cx, lanY - 0.11, cz], [cx, lanY + 0.06, cz], 0.007, matBrass, {
                embed: 0.008, radialSeg: 6, parent: animGroup
            });
        }

        addSocket('pipe_port', animGroup, [pipeX, pipeY, L.wallD * 0.5 + 0.19], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierNodes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallHeader, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gateOff, { name: 'col_sluice_gate', type: 'box', parentNode: gateOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}