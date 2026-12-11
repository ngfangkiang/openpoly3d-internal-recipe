// Asset: dungeon_iron_portcullis | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (prismatic portcullis + winch lever)
// 3-tier dressed stone arch with wrought-iron spiked portcullis, side ratchet winch, sconce braziers & crest decal.

export const meta = {
    id: 'dungeon_iron_portcullis',
    name: 'Dungeon Iron Portcullis',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'prismatic_portcullis', 'tiling_wall', 'wall_sconces'],
    sceneTags: ['dungeon', 'portcullis', 'iron', 'gate', 'modular', 'arch', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crypt', options: ['obsidian_crypt', 'weathered_keep', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasWinchAndSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sealed Crypt Portcullis',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 3.0, barCount: 5, hasWinchAndSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Grate',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 2.6, barCount: 4, hasWinchAndSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Raised Keep Gate',
            values: { colorway: 'weathered_keep', accentColor: '', wallHeight: 3.4, barCount: 6, hasWinchAndSconces: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Watch',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.2, barCount: 5, hasWinchAndSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Arch',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, barCount: 4, hasWinchAndSconces: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_torch_brazier', 'dungeon_stone_wall', 'dungeon_iron_lever', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crypt', 'weathered_keep', 'mossy_catacomb'], 'obsidian_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 4, 6, 5);
    const hasWinchAndSconces = options.hasWinchAndSconces !== undefined ? Boolean(options.hasWinchAndSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasWinchAndSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_crypt: { stone: '#68717E', trim: '#4A515E', iron: '#343B45', brass: '#D4A24C', wood: '#6A4528', flame: '#FF9E2C' },
        weathered_keep: { stone: '#B9A382', trim: '#867155', iron: '#3A3E46', brass: '#D8AB56', wood: '#7B5230', flame: '#FF9E2C' },
        mossy_catacomb: { stone: '#5F6E64', trim: '#434F47', iron: '#2E353C', brass: '#C49A4B', wood: '#543C29', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);

    const wallW = 2.0;
    const gateW = 1.16;
    const gateH = 1.98;
    const corniceH = 0.22;
    const liftTravel = Math.max(0.58, wallHeight - gateH - 0.04);

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH,
        gateW,
        gateH,
        sidePierW: (wallW - gateW) * 0.5,
        headerH: wallHeight - corniceH - gateH,
        sillH: 0.045,
        grateW: gateW - 0.07,
        grateH: gateH - 0.09,
        liftTravel,
        barCount
    });

    const matStone = makeMat('mat_portcullis_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_portcullis_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_portcullis_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_portcullis_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_portcullis_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matFlame = makeMat('mat_portcullis_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_portcullis_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#2A3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        for (const dx of [-36, 0, 36]) {
            ctx.beginPath();
            ctx.moveTo(cx + dx, cy - 52);
            ctx.lineTo(cx + dx, cy + 44);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx + dx - 8, cy + 40);
            ctx.lineTo(cx + dx, cy + 62);
            ctx.lineTo(cx + dx + 8, cy + 40);
            ctx.closePath();
            ctx.fillStyle = '#B8C4D0';
            ctx.fill();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 9;
        for (const dy of [-22, 16]) {
            ctx.beginPath();
            ctx.moveTo(cx - 56, cy + dy);
            ctx.lineTo(cx + 56, cy + dy);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KEEP', cx, cy - 64, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_portcullis_stone) matByName.mat_portcullis_stone.color.set(p.stone);
        if (matByName.mat_portcullis_trim) matByName.mat_portcullis_trim.color.set(p.trim);
        if (matByName.mat_portcullis_iron) matByName.mat_portcullis_iron.color.set(p.iron);
        if (matByName.mat_portcullis_brass) matByName.mat_portcullis_brass.color.set(p.brass);
        if (matByName.mat_portcullis_wood) matByName.mat_portcullis_wood.color.set(p.wood);
        if (matByName.mat_portcullis_flame) {
            matByName.mat_portcullis_flame.color.set(f);
            setDayEmissive(matByName.mat_portcullis_flame, f, 0.38);
            setNightEmissive(matByName.mat_portcullis_flame, f, 1.65);
        }
    });

    // --- 1. Primary Masonry Archway (Locked 2.000m Grid, Flush X Mating) ---
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.008, L.dadoH, L.wallD + 0.05, 0.014, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.gateH + 0.06, L.wallD + 0.065, 0.014, 1, 2.5));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.08, L.wallD + 0.095, 0.012, 1, 2.5));
    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.gateH - L.sillH, 0.092, 0.006, 1, 2.6));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.gateW * 0.5 + 0.055);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, (L.gateH + 0.06) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        cap.position.set(pilasterX, L.gateH + 0.05, 0);
        animGroup.add(cap);

        const track = makeMesh(`portcullis_track_${tag}`, trackGeo, matIron);
        track.position.set(sgn * (L.gateW * 0.5 - 0.022), L.sillH + (L.gateH - L.sillH) * 0.5, 0);
        animGroup.add(track);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    trackGeo.dispose();

    const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.gateW, L.sillH, L.wallD + 0.04, 0.008, 1, 2.5), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.gateW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.gateH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const slotHood = makeMesh('portcullis_slot_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.06, 0.11, 0.15, 0.010, 1, 2.5)), matIron);
    slotHood.position.set(0, L.gateH - 0.01, 0);
    animGroup.add(slotHood);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.085, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topSlot = makeMesh('top_portcullis_slot', makeRoundedBox(L.gateW - 0.04, 0.032, 0.11, 0.006, 1, 2.6), matIron);
    topSlot.position.set(0, L.wallH - 0.006, 0);
    animGroup.add(topSlot);

    const corbelGeo = makeRoundedBox(0.12, 0.09, 0.06, 0.008, 1, 2.5);
    const corbelXs = [-0.82, -0.44, 0, 0.44, 0.82];
    for (let i = 0; i < corbelXs.length; i++) {
        for (const zSgn of [-1, 1]) {
            const c = makeMesh(`cornice_corbel_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, corbelGeo, matTrim);
            c.position.set(corbelXs[i], L.wallH - L.corniceH - 0.038, zSgn * (L.wallD * 0.5 + 0.022));
            animGroup.add(c);
        }
    }
    corbelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.13], [-0.085, -0.13]],
        L.wallD + 0.09, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.gateH + 0.065, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.08, -0.09], [-0.08, -0.09]],
        L.wallD + 0.07, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const [idx, vx, vy, vzRot] of [[1, -0.26, L.gateH + 0.04, 0.12], [2, 0.26, L.gateH + 0.04, -0.12], [3, -0.46, L.gateH - 0.01, 0.24], [4, 0.46, L.gateH - 0.01, -0.24]]) {
        const v = makeMesh(`arch_voussoir_${idx}`, voussoirGeo, matTrim);
        v.position.set(vx, vy, 0);
        v.rotation.z = vzRot;
        animGroup.add(v);
    }
    voussoirGeo.dispose();

    const ashlarSpecs = [
        [-0.79, 0.92, 1], [0.80, 1.38, 1], [-0.77, 2.28, 1],
        [0.78, 0.88, -1], [-0.80, 1.54, -1], [0.76, 2.18, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, Math.min(ay, L.wallH - L.corniceH - 0.16), azSgn * (L.wallD * 0.5 + 0.008));
        block.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // Front heraldic crest medallion + Back-face chain inspection plate (4-view polish)
    const crestY = Math.min(L.gateH + 0.36, L.wallH - L.corniceH - 0.17);
    const crestPlate = markNamedPart(makeMesh('gate_crest_plate', makeLatheProfile([[0, -0.016], [0.135, -0.016], [0.145, 0], [0.132, 0.018], [0, 0.018]], 18), matBrass));
    crestPlate.rotation.x = Math.PI * 0.5;
    crestPlate.position.set(0, crestY, L.wallD * 0.5 + 0.012);
    animGroup.add(crestPlate);
    mountSurfaceDecal('gate_crest_decal', crestPlate, matCrestDecal, [0.23, 0.23], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backPlate = makeMesh('back_chain_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.24, 0.048, 0.008, 1, 2.6)), matIron);
    backPlate.position.set(0, crestY, -(L.wallD * 0.5 + 0.018));
    animGroup.add(backPlate);

    const shackleRing = makeMesh('back_shackle_ring', new THREE.TorusGeometry(0.052, 0.011, 6, 12), matIron);
    shackleRing.position.set(0.79, 1.18, -(L.wallD * 0.5 + 0.036));
    animGroup.add(shackleRing);

    // --- 2. Articulated Prismatic Sliding Iron Portcullis ---
    const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.sillH, 0], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.liftTravel] },
        defaultOpenRatio: openAmount
    }));
    const portcullisOff = makeOffsetGroup(portcullisPivot, 'portcullis_open_offset', {
        rot: [0, 0, 0],
        pos: [0, openAmount * L.liftTravel, 0]
    });

    const topBeam = markNamedPart(makeMesh('portcullis_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.075, 0.054, 0.008, 1, 2.6)), matIron));
    topBeam.position.set(0, L.grateH - 0.0375, 0);
    portcullisOff.add(topBeam);

    const botBeamY = 0.14;
    const botBeam = markNamedPart(makeMesh('portcullis_bot_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.068, 0.052, 0.008, 1, 2.6)), matIron));
    botBeam.position.set(0, botBeamY, 0);
    portcullisOff.add(botBeam);

    const midBarYs = [0.64, 1.16, 1.62];
    const midBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.044, 0.046, 0.006, 1, 2.6));
    for (let i = 0; i < midBarYs.length; i++) {
        const mb = makeMesh(`portcullis_mid_bar_${i + 1}`, midBarGeo, matIron);
        mb.position.set(0, midBarYs[i], 0);
        portcullisOff.add(mb);
    }
    midBarGeo.dispose();

    const vBarH = L.grateH - botBeamY - 0.02;
    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, vBarH, 0.032, 0.006, 1, 2.6));
    const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.024, 0.135, 4));
    const rivetGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.062, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    const barSpan = L.grateW - 0.14;
    for (let i = 0; i < L.barCount; i++) {
        const u = L.barCount > 1 ? i / (L.barCount - 1) : 0.5;
        const bx = (u - 0.5) * barSpan;

        const vBar = makeMesh(`portcullis_bar_${i + 1}`, vBarGeo, matIron);
        vBar.position.set(bx, botBeamY + vBarH * 0.5, 0);
        portcullisOff.add(vBar);

        const spike = makeMesh(`portcullis_spike_${i + 1}`, spikeGeo, matIron);
        spike.rotation.x = Math.PI;
        spike.position.set(bx, botBeamY - 0.068, 0);
        portcullisOff.add(spike);

        for (let ri = 0; ri < midBarYs.length; ri++) {
            const riv = makeMesh(`portcullis_rivet_${i + 1}_${ri + 1}`, rivetGeo, matBrass);
            riv.position.set(bx, midBarYs[ri], 0);
            portcullisOff.add(riv);
        }
    }
    vBarGeo.dispose();
    spikeGeo.dispose();
    rivetGeo.dispose();

    const liftRingGeo = new THREE.TorusGeometry(0.036, 0.009, 6, 12);
    const chainGeo = makeRoundedBox(0.022, 0.24, 0.022, 0.004, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = makeMesh(`portcullis_lift_ring_${tag}`, liftRingGeo, matBrass);
        ring.position.set(sgn * (L.grateW * 0.34), L.grateH + 0.018, 0);
        portcullisOff.add(ring);

        const chain = makeMesh(`portcullis_lift_chain_${tag}`, chainGeo, matIron);
        chain.position.set(sgn * (L.grateW * 0.34), L.grateH + 0.14, 0);
        portcullisOff.add(chain);
    }
    liftRingGeo.dispose();
    chainGeo.dispose();

    // --- 3. Optional Side Winch Lever & Twin Torch Sconces ---
    if (hasWinchAndSconces) {
        const winchX = -0.78;
        const winchY = 1.06;
        const winchZ = L.wallD * 0.5 + 0.055;

        const winchFrame = markNamedPart(makeMesh('winch_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.22, 0.12, 0.012, 1, 2.5)), matIron));
        winchFrame.position.set(winchX, winchY, winchZ);
        animGroup.add(winchFrame);

        const drumGeo = makeLatheProfile([[0, -0.055], [0.052, -0.055], [0.042, -0.038], [0.042, 0.038], [0.052, 0.055], [0, 0.055]], 14);
        const winchDrum = makeMesh('winch_drum', drumGeo, matWood);
        winchDrum.rotation.z = Math.PI * 0.5;
        winchDrum.position.set(winchX, winchY, winchZ + 0.045);
        animGroup.add(winchDrum);
        drumGeo.dispose();

        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.068, 0.050, 0.45), 0.022, 0.004, { axis: 'x', cornerRadius: 0.003 }));
        const winchCog = markNamedPart(makeMesh('winch_ratchet_cog', cogGeo, matBrass));
        winchCog.position.set(winchX + 0.065, winchY, winchZ + 0.045);
        animGroup.add(winchCog);
        cogGeo.dispose();

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [winchX - 0.065, winchY, winchZ + 0.045], {
            role: 'winch_lever',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-55, 35] },
            defaultOpenRatio: openAmount
        }));
        const leverRad = (25 - openAmount * 75) * (Math.PI / 180);
        const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [leverRad, 0, 0] });

        const leverShaft = makeMesh('winch_lever_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.30, 0.024, 0.005, 1, 2.5)), matIron);
        leverShaft.position.set(0, 0.14, 0);
        leverOff.add(leverShaft);

        const gripGeo = makeLatheProfile([[0, 0], [0.022, 0.005], [0.026, 0.045], [0.018, 0.095], [0, 0.105]], 10);
        const leverGrip = makeMesh('winch_lever_grip', gripGeo, matWood);
        leverGrip.position.set(0, 0.275, 0);
        leverOff.add(leverGrip);
        gripGeo.dispose();

        const pommel = makeMesh('winch_lever_pommel', makeFaceted(new THREE.OctahedronGeometry(0.024, 0)), matBrass);
        pommel.position.set(0, 0.382, 0);
        leverOff.add(pommel);

        const sconceCupGeo = makeLatheProfile([[0, 0], [0.024, 0.01], [0.058, 0.075], [0.066, 0.105], [0.048, 0.105], [0, 0.065]], 12);
        const torchShaftGeo = makeLatheProfile([[0, 0], [0.016, 0.005], [0.024, 0.17], [0, 0.18]], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = 1.66;
            const sz = L.wallD * 0.5 + 0.065;

            const bracket = makeMesh(`sconce_bracket_${tag}`, makeRoundedBox(0.056, 0.16, 0.11, 0.009, 1, 2.5), matIron);
            bracket.position.set(sx, sy, sz - 0.02);
            const cup = makeMesh(`sconce_cup_${tag}`, sconceCupGeo, matBrass);
            cup.position.set(sx, sy + 0.055, sz + 0.032);
            const shaft = makeMesh(`sconce_torch_${tag}`, torchShaftGeo, matWood);
            shaft.position.set(sx, sy - 0.05, sz + 0.032);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.scale.set(0.85, 1.32, 0.85);
            flame.position.set(sx, sy + 0.20, sz + 0.032);
            animGroup.add(bracket, cup, shaft, flame);
        }
        sconceCupGeo.dispose();
        torchShaftGeo.dispose();
        flameGeo.dispose();
    }

    // --- 4. Standard Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.14, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(portcullisOff, { name: 'col_portcullis', type: 'box', parentNode: portcullisOff, layer: 'mechanism' });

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