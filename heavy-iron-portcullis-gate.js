// Asset: heavy_iron_portcullis_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked fortress portcullis archway with prismatic sliding iron grate, winch drum, and release lever.
// Rig: hinge_mechanism (gate_grate_pivot prismatic_slide + lever_pivot + winch_drum_pivot).

export const meta = {
    id: 'heavy_iron_portcullis_gate',
    name: 'Heavy Iron Portcullis Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'castle', 'portcullis', 'gate', 'iron', 'modular', 'arch', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_crypt', options: ['forged_crypt', 'citadel_granite', 'rusted_oubliette'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasWinchAndBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Forged Crypt Portcullis', values: { colorway: 'forged_crypt', accentColor: '', wallHeight: 3.0, barCount: 5, hasWinchAndBraziers: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Iron Grate', values: { colorway: 'forged_crypt', accentColor: '', wallHeight: 2.6, barCount: 3, hasWinchAndBraziers: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Raised Citadel Gate', values: { colorway: 'citadel_granite', accentColor: '', wallHeight: 3.4, barCount: 7, hasWinchAndBraziers: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Watch Torchlit Gate', values: { colorway: 'forged_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 7, hasWinchAndBraziers: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Rusted Oubliette Passage', values: { colorway: 'rusted_oubliette', accentColor: '#00E5FF', wallHeight: 3.2, barCount: 5, hasWinchAndBraziers: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_stone_corridor_wall', 'dungeon_floor_grate_tile', 'iron_wall_chain_shackles', 'castle_drawbridge_winch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_crypt', 'citadel_granite', 'rusted_oubliette'], 'forged_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCountRaw = clampInt(options.barCount, 3, 7, 5);
    const barCount = barCountRaw % 2 === 0 ? barCountRaw + 1 : barCountRaw;
    const hasWinchAndBraziers = options.hasWinchAndBraziers !== undefined ? Boolean(options.hasWinchAndBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasWinchAndBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        forged_crypt: { stone: '#68717E', trim: '#4B525E', iron: '#353C46', steel: '#8B96A4', wood: '#6A4628', brass: '#C99846', ember: '#FF9E2C' },
        citadel_granite: { stone: '#8B919A', trim: '#636A75', iron: '#3A414A', steel: '#A8B3C0', wood: '#7D5432', brass: '#D4A24C', ember: '#FFB347' },
        rusted_oubliette: { stone: '#5B625C', trim: '#414742', iron: '#4B3A33', steel: '#7A675D', wood: '#533722', brass: '#B68240', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_crypt;
    const emberHex = resolveHex(accentColor, pal.ember);

    const gateHCalc = Math.min(2.08, wallHeight - 0.66);
    const grateHCalc = gateHCalc - 0.24;
    const corniceHCalc = 0.20;
    const maxSlideCalc = Math.max(0.45, Math.min(0.86, wallHeight - corniceHCalc - 0.10 - grateHCalc));

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.44,
        corniceH: corniceHCalc,
        gateW: 1.14,
        gateH: gateHCalc,
        grateH: grateHCalc,
        maxSlideY: maxSlideCalc,
        sidePierW: (2.0 - 1.14) * 0.5,
        barCount,
        hasWinchAndBraziers: hasWinchAndBraziers ? 1 : 0,
        rBar: 0.019,
        rDrum: 0.068,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_portcullis_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_portcullis_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_portcullis_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_portcullis_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_portcullis_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matBrass = makeMat('mat_portcullis_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_portcullis_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_portcullis_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#2B3038',
            primaryColor: pal.brass,
            accentColor: pal.steel,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD IV', w * 0.5, h * 0.82, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_crypt;
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_portcullis_stone) matByName.mat_portcullis_stone.color.set(p.stone);
        if (matByName.mat_portcullis_trim) matByName.mat_portcullis_trim.color.set(p.trim);
        if (matByName.mat_portcullis_iron) matByName.mat_portcullis_iron.color.set(p.iron);
        if (matByName.mat_portcullis_steel) matByName.mat_portcullis_steel.color.set(p.steel);
        if (matByName.mat_portcullis_wood) matByName.mat_portcullis_wood.color.set(p.wood);
        if (matByName.mat_portcullis_brass) matByName.mat_portcullis_brass.color.set(p.brass);
        if (matByName.mat_portcullis_ember) {
            matByName.mat_portcullis_ember.color.set(e);
            setDayEmissive(matByName.mat_portcullis_ember, e, 0.35);
            setNightEmissive(matByName.mat_portcullis_ember, e, 1.65);
        }
    });

    // ---- 1. Masonry Piers, Dados, Pilasters, Guide Channels & Threshold ----
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.036, 0.012, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, L.gateH + 0.06, L.wallD + 0.048, 0.012, 1, L.smooth));
    const channelGeo = makeRoundedBox(0.036, L.gateH, 0.092, 0.006, 1, 2.6);

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier;
        else pierR = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.gateW * 0.5 + 0.06), (L.gateH + 0.06) * 0.5, 0);
        animGroup.add(pilaster);

        // Twin inner iron guide cheeks creating a physical vertical slot for the portcullis
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const cheek = makeMesh(`guide_rail_${tag}_${zTag}`, channelGeo, matIron);
            cheek.position.set(sgn * (L.gateW * 0.5 - 0.012), L.gateH * 0.5, zSgn * 0.064);
            animGroup.add(cheek);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    channelGeo.dispose();

    // Stone threshold curb with recessed spike channel
    const curbGeo = makeRoundedBox(L.gateW - 0.016, 0.042, 0.13, 0.008, 1, 2.5);
    for (const zSgn of [-1, 1]) {
        const curb = makeMesh(`threshold_curb_${zSgn > 0 ? 'f' : 'b'}`, curbGeo, matTrim);
        curb.position.set(0, 0.021, zSgn * 0.115);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // ---- 2. Upper Header, Cornice, Arch Voussoirs, Back Detail & Top Slot ----
    const headerH = L.wallH - L.corniceH - L.gateH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.gateW, headerH, L.wallD - 0.012, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.gateH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Top-down mechanical portcullis slot plate & cornice dentils (strictly inset |x| <= 0.96)
    const topSlotFrame = makeMesh('top_slot_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.08, 0.036, 0.14, 0.008, 1, 2.6)), matIron);
    topSlotFrame.position.set(0, L.wallH + 0.004, 0);
    animGroup.add(topSlotFrame);

    const dentilGeo = makeRoundedBox(0.14, 0.072, L.wallD + 0.092, 0.008, 1, 2.5);
    for (const dx of [-0.78, -0.44, 0.0, 0.44, 0.78]) {
        const dentil = makeMesh(`cornice_dentil_${Math.round((dx + 1) * 100)}`, dentilGeo, matStone);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.032, 0);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    // Beveled arch keystone + flanking voussoirs spanning front & back faces
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.15], [0.12, 0.15], [0.08, -0.14], [-0.08, -0.14]],
        L.wallD + 0.076, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.gateH + 0.04, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.09], [0.14, 0.09], [0.11, -0.09], [-0.11, -0.09]],
        L.wallD + 0.056, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const sgn of [-1, 1]) {
        const v1 = makeMesh(`arch_voussoir_inner_${sgn > 0 ? 'l' : 'r'}`, voussoirGeo, matTrim);
        v1.position.set(sgn * 0.25, L.gateH + 0.02, 0);
        v1.rotation.z = sgn * 0.14;
        const v2 = makeMesh(`arch_voussoir_outer_${sgn > 0 ? 'l' : 'r'}`, voussoirGeo, matTrim);
        v2.position.set(sgn * 0.47, L.gateH - 0.03, 0);
        v2.rotation.z = sgn * 0.30;
        animGroup.add(v1, v2);
    }
    voussoirGeo.dispose();

    // Protruding ashlar relief stones on front (+Z) and back (-Z) piers for anti-tiling richness
    const ashlarSpecs = [
        [-0.78, 0.86, 1], [0.76, 1.32, 1], [-0.74, 1.84, 1], [0.79, 2.24, 1],
        [0.77, 0.92, -1], [-0.76, 1.44, -1], [0.75, 1.98, -1], [-0.78, 2.28, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn] = ashlarSpecs[i];
        if (ay < pierH - 0.14) {
            const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
            block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.006));
            animGroup.add(block);
        }
    }
    ashlarGeo.dispose();

    // Front heraldic iron ward plaque + canvas decal (centered above keystone)
    const plaqueY = Math.min(L.wallH - L.corniceH - 0.16, L.gateH + 0.31);
    const plaqueMesh = markNamedPart(makeMesh(
        'header_ward_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.22, 0.034, 0.008, 1, 2.6)),
        matIron
    ));
    plaqueMesh.position.set(0, plaqueY, L.wallD * 0.5 + 0.012);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('header_ward_decal', plaqueMesh, matCrestDecal, [0.21, 0.18], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear iron reinforcement cross-beam on -Z header for strong back_34 visual detail
    const rearBeam = makeMesh('rear_header_strap', bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.24, 0.09, 0.044, 0.008, 1, 2.6)), matIron);
    rearBeam.position.set(0, L.gateH + 0.22, -(L.wallD * 0.5 + 0.016));
    animGroup.add(rearBeam);

    // ---- 3. Prismatic Sliding Portcullis Iron Grate ----
    const gatePivot = markNamedPart(mountPivotAtLocal('gate_grate_pivot', animGroup, [0, 0, 0], {
        role: 'portcullis_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.maxSlideY] },
        defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, 'gate_grate_offset', { pos: [0, openAmount * L.maxSlideY, 0] });

    const grateInnerW = L.gateW - 0.06;
    const grateBotY = 0.14;
    const grateTopY = grateBotY + L.grateH;

    // Outer heavy iron side stiles riding inside the stone guide slots
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, L.grateH + 0.04, 0.056, 0.008, 1, 2.7));
    for (const sgn of [-1, 1]) {
        const stile = makeMesh(`grate_stile_${sgn > 0 ? 'l' : 'r'}`, stileGeo, matIron);
        stile.position.set(sgn * (grateInnerW * 0.5 - 0.02), grateBotY + L.grateH * 0.5, 0);
        gateOff.add(stile);
    }
    stileGeo.dispose();

    // Vertical forged iron bars (0.036m Z-thick) + downward faceted bottom spikes
    const vBarGeo = makeRoundedBox(L.rBar * 2, L.grateH, 0.036, 0.006, 1, 2.6);
    const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.026, 0.135, 4));
    spikeGeo.rotateX(Math.PI);
    spikeGeo.rotateY(Math.PI * 0.25);

    const barSpanW = grateInnerW - 0.14;
    const barXs = [];
    for (let i = 0; i < L.barCount; i++) {
        const frac = L.barCount === 1 ? 0.5 : i / (L.barCount - 1);
        const bx = -barSpanW * 0.5 + frac * barSpanW;
        barXs.push(bx);

        const bar = makeMesh(`grate_vbar_${i + 1}`, vBarGeo, matIron);
        bar.position.set(bx, grateBotY + L.grateH * 0.5, 0);
        gateOff.add(bar);

        const spike = makeMesh(`grate_spike_${i + 1}`, spikeGeo, matSteel);
        spike.position.set(bx, grateBotY - 0.052, 0);
        gateOff.add(spike);
    }
    vBarGeo.dispose();
    spikeGeo.dispose();

    // 4 horizontal crossbars (0.052m Z-thick > 0.036m vertical bars -> zero coplanar Z-fighting!)
    const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateInnerW - 0.02, 0.056, 0.052, 0.008, 1, 2.6));
    const rivetCollarGeo = makeRoundedBox(0.054, 0.068, 0.066, 0.006, 1, 2.7);
    const railFracs = [0.06, 0.36, 0.68, 0.96];
    for (let rIdx = 0; rIdx < railFracs.length; rIdx++) {
        const ry = grateBotY + railFracs[rIdx] * L.grateH;
        const rail = markNamedPart(makeMesh(`grate_hrail_${rIdx + 1}`, hRailGeo, matIron));
        rail.position.set(0, ry, 0);
        gateOff.add(rail);

        for (let bIdx = 0; bIdx < barXs.length; bIdx++) {
            const collar = makeMesh(`grate_rivet_${rIdx + 1}_${bIdx + 1}`, rivetCollarGeo, rIdx === 0 || rIdx === 3 ? matSteel : matBrass);
            collar.position.set(barXs[bIdx], ry, 0);
            gateOff.add(collar);
        }
    }
    hRailGeo.dispose();
    rivetCollarGeo.dispose();

    // Top hoist lugs on the portcullis upper rail
    const lugGeo = new THREE.TorusGeometry(0.036, 0.010, 6, lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`grate_hoist_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.34, grateTopY + 0.022, 0);
        gateOff.add(lug);
    }
    lugGeo.dispose();

    // ---- 4. Mechanical Release Lever Pivot (Always Present on Right Pier) ----
    const leverBase = makeMesh('lever_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.24, 0.042, 0.008, 1, 2.6)), matIron);
    leverBase.position.set(-0.78, 1.18, L.wallD * 0.5 + 0.018);
    animGroup.add(leverBase);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.78, 1.18, L.wallD * 0.5 + 0.044], {
        role: 'release_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 48] },
        defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-0.55 + openAmount * 1.10, 0, 0] });
    const leverHub = makeMesh('lever_hub', makeLatheProfile([[0, -0.024], [0.032, -0.024], [0.032, 0.024], [0, 0.024]], lodSeg(12, 8)), matBrass);
    leverHub.rotation.z = Math.PI * 0.5;
    const leverArm = makeMesh('lever_arm', makeRoundedBox(0.026, 0.26, 0.026, 0.006, 1, 2.6), matSteel);
    leverArm.position.set(0, 0.12, 0.032);
    leverArm.rotation.x = 0.22;
    const leverGrip = makeMesh('lever_grip', makeLatheProfile([[0, 0], [0.024, 0.008], [0.028, 0.055], [0.022, 0.10], [0, 0.108]], lodSeg(12, 8)), matWood);
    leverGrip.position.set(0, 0.24, 0.062);
    leverGrip.rotation.x = 0.22;
    leverOff.add(leverHub, leverArm, leverGrip);

    // ---- 5. Optional Overhead Hoist Winch Drum, Chains & Twin Fire Braziers ----
    if (hasWinchAndBraziers) {
        const winchY = L.wallH - L.corniceH - 0.14;
        const winchZ = L.wallD * 0.5 + 0.095;

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.18, 0.16, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const br = makeMesh(`winch_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
            br.position.set(sgn * 0.42, winchY, L.wallD * 0.5 + 0.055);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const winchPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', animGroup, [0, winchY, winchZ], {
            role: 'winch_rotary',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            defaultOpenRatio: openAmount
        }));
        const winchOff = makeOffsetGroup(winchPivot, 'winch_turn_offset', { rot: [openAmount * Math.PI * 1.5, 0, 0] });

        const drumGeo = makeLatheProfile([
            [0, -0.39], [L.rDrum * 1.28, -0.39], [L.rDrum * 1.28, -0.35],
            [L.rDrum, -0.34], [L.rDrum, 0.34],
            [L.rDrum * 1.28, 0.35], [L.rDrum * 1.28, 0.39], [0, 0.39]
        ], lodSeg(16, 10));
        const drumMesh = markNamedPart(makeMesh('winch_drum_barrel', drumGeo, matWood));
        drumMesh.rotation.z = Math.PI * 0.5;
        winchOff.add(drumMesh);

        const ratchetGeo = makeLatheProfile([[0, -0.018], [L.rDrum * 1.48, -0.018], [L.rDrum * 1.48, 0.018], [0, 0.018]], lodSeg(12, 8));
        const ratchet = makeMesh('winch_ratchet_gear', ratchetGeo, matBrass);
        ratchet.rotation.z = Math.PI * 0.5;
        ratchet.position.set(-0.46, 0, 0);
        winchOff.add(ratchet);

        // Twin hoist chains connecting winch drum sheaves down to the sliding portcullis lugs
        const lugTopY = grateTopY + openAmount * L.maxSlideY + 0.022;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `hoist_chain_${tag}`,
                [sgn * 0.34, winchY - 0.02, winchZ - 0.04],
                [sgn * 0.34, Math.min(winchY - 0.08, lugTopY), 0.02],
                [0.014, 0.014],
                matSteel,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        // Twin wall-mounted iron fire braziers on front piers
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.055, 0.012], [0.095, 0.065], [0.105, 0.11], [0.088, 0.115], [0.072, 0.06], [0, 0.045]
        ], lodSeg(12, 8));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 1));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.78;
            const by = 1.66;
            const bz = L.wallD * 0.5 + 0.12;

            const wallPlate = makeMesh(`brazier_plate_${tag}`, makeRoundedBox(0.08, 0.22, 0.032, 0.008, 1, 2.6), matIron);
            wallPlate.position.set(bx, by - 0.04, L.wallD * 0.5 + 0.012);
            const arm = makeMesh(`brazier_arm_${tag}`, makeRoundedBox(0.036, 0.036, 0.14, 0.006, 1, 2.6), matIron);
            arm.position.set(bx, by - 0.02, L.wallD * 0.5 + 0.07);
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by - 0.01, bz);
            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.position.set(bx, by + 0.115, bz);
            ember.scale.set(0.95, 1.25, 0.95);
            animGroup.add(wallPlate, arm, bowl, ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Pass-Through Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, plaqueY, L.wallD * 0.5 + 0.032], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    if (pierL) addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierR) addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(gateOff, { name: 'col_portcullis_grate', type: 'box', parentNode: gateOff, layer: 'mechanism' });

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