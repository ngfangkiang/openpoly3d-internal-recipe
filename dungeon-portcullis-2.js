// Asset: dungeon_portcullis | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m modular dungeon archway with vertically sliding iron portcullis, gear winch & wall sconces.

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
    sceneTags: ['dungeon', 'portcullis', 'gate', 'modular', 'arch', 'iron', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_fortress', 'mossy_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasWinchAndSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Portcullis', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, barCount: 5, hasWinchAndSconces: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Gate', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, barCount: 4, hasWinchAndSconces: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Obsidian Raised Gate', values: { colorway: 'obsidian_fortress', accentColor: '#FF5E3A', wallHeight: 3.4, barCount: 7, hasWinchAndSconces: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Night', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 6, hasWinchAndSconces: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Mossy Keep Gate', values: { colorway: 'mossy_keep', accentColor: '#3FB950', wallHeight: 3.2, barCount: 5, hasWinchAndSconces: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_torch_wall', 'dungeon_stone_corridor', 'dungeon_floor_grate', 'dungeon_lever_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_fortress', 'mossy_keep'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 7, 5);
    const hasWinchAndSconces = options.hasWinchAndSconces !== undefined ? Boolean(options.hasWinchAndSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasWinchAndSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4B5360', iron: '#343B45', brass: '#C99B49', wood: '#634128', flame: '#FF9E2C' },
        obsidian_fortress: { stone: '#454A54', trim: '#2E323A', iron: '#2A2F38', brass: '#D48A3B', wood: '#4D3222', flame: '#FF5E3A' },
        mossy_keep: { stone: '#5F6E64', trim: '#445248', iron: '#323A3E', brass: '#BFA054', wood: '#573F2B', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const corniceH = 0.22;
    const gateClearH = Number((wallHeight - corniceH - 0.78).toFixed(3));
    const gateH = Number((gateClearH - 0.02).toFixed(3));
    const maxLift = Number(Math.min(0.84, wallHeight - gateH - 0.10).toFixed(3));

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH,
        gateW: 1.16,
        gateClearH,
        gateH,
        headerH: Number((wallHeight - corniceH - gateClearH).toFixed(3)),
        sidePierW: 0.42,
        maxLift,
        liftY: Number((openAmount * maxLift).toFixed(4)),
        barCount,
        rBar: 0.021,
        rSpike: 0.024,
        spikeH: 0.14
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matStone = makeMat('mat_port_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_port_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_port_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_port_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_port_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microKind: 'wood'
    });
    const matFlame = makeMat('mat_port_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_port_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.08);
        ctx.lineTo(w * 0.86, h * 0.22);
        ctx.lineTo(w * 0.80, h * 0.66);
        ctx.lineTo(cx, h * 0.92);
        ctx.lineTo(w * 0.20, h * 0.66);
        ctx.lineTo(w * 0.14, h * 0.22);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();

        ctx.strokeStyle = '#C99B49';
        ctx.lineWidth = w * 0.038;
        for (const ox of [-0.18, 0, 0.18]) {
            ctx.beginPath();
            ctx.moveTo(cx + w * ox, h * 0.24);
            ctx.lineTo(cx + w * ox, h * 0.72);
            ctx.stroke();
        }
        for (const oy of [0.36, 0.54]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.26, h * oy);
            ctx.lineTo(w * 0.74, h * oy);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_port_stone) matByName.mat_port_stone.color.set(p.stone);
        if (matByName.mat_port_trim) matByName.mat_port_trim.color.set(p.trim);
        if (matByName.mat_port_iron) matByName.mat_port_iron.color.set(p.iron);
        if (matByName.mat_port_brass) matByName.mat_port_brass.color.set(p.brass);
        if (matByName.mat_port_wood) matByName.mat_port_wood.color.set(p.wood);
        if (matByName.mat_port_flame) {
            matByName.mat_port_flame.color.set(f);
            setDayEmissive(matByName.mat_port_flame, f, 0.35);
            setNightEmissive(matByName.mat_port_flame, f, 1.6);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Architecture (Flat X Mating Faces)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.048, 0.014, 1, smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.gateClearH + 0.08, L.wallD + 0.056, 0.014, 1, smooth));
    const capGeo = makeRoundedBox(0.17, 0.11, L.wallD + 0.084, 0.014, 1, smooth);
    const trackGeo = makeRoundedBox(0.052, L.gateClearH + 0.04, 0.11, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.005, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.gateW * 0.5 + 0.065), (L.gateClearH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const capital = makeMesh(`arch_capital_${tag}`, capGeo, matTrim);
        capital.position.set(sgn * (L.gateW * 0.5 + 0.065), L.gateClearH + 0.04, 0);
        animGroup.add(capital);

        const guideTrack = makeMesh(`portcullis_guide_track_${tag}`, trackGeo, matIron);
        guideTrack.position.set(sgn * (L.gateW * 0.5 - 0.016), L.gateClearH * 0.5, 0);
        animGroup.add(guideTrack);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();
    trackGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.gateW, L.headerH, L.wallD - 0.008, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.gateClearH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh(
        'arch_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.10, 0.16, L.wallD + 0.068, 0.014, 1, smooth)),
        matTrim
    ));
    lintelBeam.position.set(0, L.gateClearH + 0.08, 0);
    animGroup.add(lintelBeam);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.17], [0.13, 0.17], [0.085, -0.15], [-0.085, -0.15]],
        L.wallD + 0.11, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.gateClearH + 0.11, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.12], [0.08, 0.12], [0.065, -0.11], [-0.065, -0.11]],
        L.wallD + 0.09, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const [idx, vx] of [[-0.26, -0.26], [-0.46, -0.46], [0.26, 0.26], [0.46, 0.46]].entries()) {
        const vMesh = makeMesh(`arch_voussoir_${idx + 1}`, voussoirGeo, matTrim);
        vMesh.position.set(vx[0], L.gateClearH + 0.09, 0);
        vMesh.rotation.z = -vx[0] * 0.28;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down detail: iron portcullis housing plate & stone coping blocks strictly inboard of |x| <= 0.88
    const topSlotCap = makeMesh('cornice_slot_plate', makeRoundedBox(L.gateW + 0.06, 0.024, 0.15, 0.006, 1, 2.5), matIron);
    topSlotCap.position.set(0, L.wallH + 0.006, 0);
    animGroup.add(topSlotCap);

    // Anti-tiling chiseled ashlar masonry relief on both +Z front and -Z back faces
    const ashlarSpecs = [
        [-0.78, 0.88, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.78, 1.56, L.wallD * 0.5 + 0.008, 0.20, 0.14],
        [-0.76, 2.08, L.wallD * 0.5 + 0.008, 0.23, 0.12],
        [0.36, L.gateClearH + 0.44, L.wallD * 0.5 + 0.006, 0.26, 0.13],
        [-0.38, L.gateClearH + 0.48, -L.wallD * 0.5 - 0.006, 0.24, 0.13],
        [0.77, 1.12, -L.wallD * 0.5 - 0.008, 0.22, 0.14],
        [-0.78, 1.72, -L.wallD * 0.5 - 0.008, 0.21, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.4), matTrim);
        aMesh.position.set(ax, ay, az);
        animGroup.add(aMesh);
    }

    // Back-face detail: forged iron hitch ring & twin stone corbel blocks
    const backRing = makeMesh('back_hitch_ring', new THREE.TorusGeometry(0.055, 0.012, 6, 12), matIron);
    backRing.position.set(-0.78, 1.15, -L.wallD * 0.5 - 0.036);
    const backPlate = makeMesh('back_hitch_plate', makeRoundedBox(0.11, 0.11, 0.024, 0.008, 1, 2.5), matIron);
    backPlate.position.set(-0.78, 1.20, -L.wallD * 0.5 - 0.008);
    animGroup.add(backRing, backPlate);

    // 2. Articulated Prismatic-Slide Iron Portcullis Gate
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, 0, 0], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.maxLift] },
        defaultOpenRatio: openAmount
    }));
    const portcullisOff = makeOffsetGroup(portcullisPivot, 'portcullis_lift_offset', {
        rot: [0, 0, 0],
        pos: [0, L.liftY, 0]
    });

    const grateInnerW = L.gateW - 0.06;
    const barTopY = L.gateH - 0.04;
    const barBotY = L.spikeH;
    const barSpanH = barTopY - barBotY;

    // Side stiles (embedded cleanly inside the iron guide tracks)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, barSpanH + 0.06, 0.054, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = makeMesh(`portcullis_stile_${tag}`, stileGeo, matIron);
        stile.position.set(sgn * (grateInnerW * 0.5 - 0.022), barBotY + barSpanH * 0.5, 0);
        portcullisOff.add(stile);
    }
    stileGeo.dispose();

    // Horizontal forged crossbars (thicker Z than vertical bars -> zero coplanar Z-fighting!)
    const crossLevels = [barBotY + 0.04, barBotY + barSpanH * 0.36, barBotY + barSpanH * 0.68, barTopY - 0.02];
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateInnerW, 0.056, 0.064, 0.009, 1, 2.6));
    let midCrossbarMesh = null;
    for (let ci = 0; ci < crossLevels.length; ci++) {
        const cb = markNamedPart(makeMesh(`portcullis_crossbar_${ci + 1}`, crossGeo, matIron));
        cb.position.set(0, crossLevels[ci], 0);
        portcullisOff.add(cb);
        if (ci === 2) midCrossbarMesh = cb;
    }
    crossGeo.dispose();

    // Vertical iron bars + bottom floor spikes + chunky brass/iron intersection studs
    const barGeo = makeLatheProfile([
        [0, 0], [L.rBar, 0], [L.rBar, barSpanH], [0, barSpanH]
    ], 8);
    const spikeGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rSpike * 0.22, L.spikeH * 0.18], [L.rSpike, L.spikeH * 0.85], [L.rBar, L.spikeH], [0, L.spikeH]
    ], 6));
    const studGeo = makeRoundedBox(0.036, 0.036, 0.078, 0.006, 1, 2.4);

    const barMargin = 0.11;
    const barUsableW = grateInnerW - barMargin * 2;
    for (let bi = 0; bi < L.barCount; bi++) {
        const u = L.barCount === 1 ? 0.5 : bi / (L.barCount - 1);
        const bx = -barUsableW * 0.5 + u * barUsableW;

        const bar = makeMesh(`portcullis_bar_${bi + 1}`, barGeo, matIron);
        bar.position.set(bx, barBotY, 0);
        portcullisOff.add(bar);

        const spike = makeMesh(`portcullis_spike_${bi + 1}`, spikeGeo, matIron);
        spike.position.set(bx, 0.002, 0);
        portcullisOff.add(spike);

        for (let ci = 0; ci < crossLevels.length; ci++) {
            const stud = makeMesh(`portcullis_stud_${bi + 1}_${ci + 1}`, studGeo, ci === 2 ? matBrass : matIron);
            stud.position.set(bx, crossLevels[ci], 0);
            portcullisOff.add(stud);
        }
    }
    barGeo.dispose();
    spikeGeo.dispose();
    studGeo.dispose();

    // Heraldic iron crest plaque on central upper crossbar
    const crestPlaque = markNamedPart(makeMesh(
        'portcullis_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.28, 0.082, 0.012, 1, 2.5)),
        matIron
    ));
    crestPlaque.position.set(0, crossLevels[2], 0);
    portcullisOff.add(crestPlaque);
    mountSurfaceDecal('portcullis_crest_decal_front', crestPlaque, crestDecalMat, [0.19, 0.23], {
        face: '+z', surfaceOffset: 0.0045, parent: portcullisOff
    });
    mountSurfaceDecal('portcullis_crest_decal_back', crestPlaque, crestDecalMat, [0.19, 0.23], {
        face: '-z', surfaceOffset: 0.0045, parent: portcullisOff
    });

    // 3. Optional Winch Mechanism, Lifting Chains & Twin Torch Sconces
    if (hasWinchAndSconces) {
        // Overhead chain pulley brackets + vertical lifting chains anchored to portcullis top bar
        const pulleyY = L.wallH - L.corniceH - 0.12;
        const chainTopY = pulleyY;
        const chainBotY = Math.min(chainTopY - 0.06, L.liftY + barTopY);

        const pulleyGeo = makeLatheProfile([
            [0, -0.028], [0.072, -0.028], [0.056, -0.012], [0.056, 0.012], [0.072, 0.028], [0, 0.028]
        ], 12);
        pulleyGeo.rotateZ(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.36;

            const pBracket = makeMesh(`winch_pulley_bracket_${tag}`, makeRoundedBox(0.08, 0.14, 0.10, 0.01, 1, 2.5), matIron);
            pBracket.position.set(px, pulleyY, L.wallD * 0.5 + 0.036);
            animGroup.add(pBracket);

            const pulley = makeMesh(`winch_pulley_${tag}`, pulleyGeo, matBrass);
            pulley.position.set(px, pulleyY, L.wallD * 0.5 + 0.056);
            animGroup.add(pulley);

            if (chainTopY - chainBotY > 0.05) {
                makeStrutBetween(`winch_chain_${tag}`, [px, chainBotY, 0], [px, chainTopY, L.wallD * 0.5 + 0.056], 0.016, matIron, {
                    embed: 0.02, radialSeg: 8, parent: animGroup
                });
            }
        }
        pulleyGeo.dispose();

        // Wall-mounted iron ratchet winch & articulated crank lever on right pier (-X)
        const winchX = -0.78;
        const winchY = 1.24;
        const winchZ = L.wallD * 0.5 + 0.04;

        const winchHousing = markNamedPart(makeMesh(
            'winch_gear_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.24, 0.09, 0.014, 1, 2.5)),
            matIron
        ));
        winchHousing.position.set(winchX, winchY, winchZ);
        animGroup.add(winchHousing);

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [winchX, winchY, winchZ + 0.055], {
            role: 'winch_crank',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_turn_offset', {
            rot: [0, 0, -openAmount * Math.PI * 1.5],
            pos: [0, 0, 0]
        });

        const gearPts = makeCogPoints(10, 0.11, 0.082, 0.45);
        const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.036, 0.006, { axis: 'z', cornerRadius: 0.004 }));
        const gearWheel = makeMesh('winch_ratchet_gear', gearGeo, matBrass);
        gearWheel.position.set(0, 0, 0);
        leverOff.add(gearWheel);
        gearGeo.dispose();

        const crankArm = makeMesh('winch_crank_arm', makeRoundedBox(0.036, 0.22, 0.028, 0.006, 1, 2.5), matIron);
        crankArm.position.set(0, 0.09, 0.028);
        leverOff.add(crankArm);

        const crankHandle = makeMesh('winch_crank_handle', makeLatheProfile([
            [0, 0], [0.020, 0], [0.024, 0.04], [0.022, 0.11], [0.018, 0.13], [0, 0.13]
        ], 10), matWood);
        crankHandle.rotation.x = Math.PI * 0.5;
        crankHandle.position.set(0, 0.18, 0.032);
        leverOff.add(crankHandle);

        // Twin wall-mounted iron torch sconces on piers
        const sconceY = Math.min(1.88, L.gateClearH - 0.08);
        const torchShaftGeo = makeLatheProfile([
            [0, 0], [0.016, 0], [0.024, 0.26], [0.032, 0.30], [0, 0.30]
        ], 8);
        const basketGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.062, 0.09], [0.056, 0.10], [0, 0.02]
        ], 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sz = L.wallD * 0.5;

            const sPlate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.09, 0.22, 0.028, 0.008, 1, 2.5), matIron);
            sPlate.position.set(sx, sconceY, sz + 0.01);
            animGroup.add(sPlate);

            makeStrutBetween(`sconce_arm_${tag}`, [sx, sconceY - 0.03, sz + 0.01], [sx, sconceY + 0.04, sz + 0.14], 0.015, matIron, {
                embed: 0.012, radialSeg: 8, parent: animGroup
            });

            const torch = makeMesh(`sconce_torch_${tag}`, torchShaftGeo, matWood);
            torch.position.set(sx, sconceY - 0.12, sz + 0.13);
            torch.rotation.x = 0.18;
            animGroup.add(torch);

            const basket = makeMesh(`sconce_basket_${tag}`, basketGeo, matIron);
            basket.position.set(sx, sconceY + 0.14, sz + 0.175);
            animGroup.add(basket);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sconceY + 0.27, sz + 0.18);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);
        }
        torchShaftGeo.dispose();
        basketGeo.dispose();
        flameGeo.dispose();
    }

    // 4. Modular 2.0m Sockets & Walk-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.02, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.gateClearH + (L.wallH - L.gateClearH) * 0.5, 0],
        halfExtents: [L.gateW * 0.5, (L.wallH - L.gateClearH) * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portcullis_gate', type: 'box', parentNode: portcullisOff,
        center: [0, L.gateH * 0.5, 0],
        halfExtents: [grateInnerW * 0.5, L.gateH * 0.5, 0.045],
        layer: 'mechanism'
    });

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