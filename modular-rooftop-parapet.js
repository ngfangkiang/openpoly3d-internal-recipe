// Asset: modular_rooftop_parapet | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Rooftop Parapet

export const meta = {
    id: 'modular_rooftop_parapet',
    name: 'Modular Rooftop Parapet',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'rooftop_edge', 'tiling_wall'],
    sceneTags: ['rooftop', 'parapet', 'modular', 'building', 'urban', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_concrete', options: ['urban_concrete', 'red_brick', 'slate_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.9, max: 1.5, step: 0.15 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'coping_rail', options: ['coping_stone', 'coping_rail', 'crenellated'] },
        hasDrainAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Urban Rail Parapet', values: { colorway: 'urban_concrete', accentColor: '', wallHeight: 1.2, topTrimStyle: 'coping_rail', hasDrainAndBeacon: true, nightMode: false } },
        compact_min: { label: 'Low Stone Curb', values: { colorway: 'urban_concrete', accentColor: '', wallHeight: 0.9, topTrimStyle: 'coping_stone', hasDrainAndBeacon: false, nightMode: false } },
        grand_max: { label: 'Tall Brick Guardrail', values: { colorway: 'red_brick', accentColor: '', wallHeight: 1.5, topTrimStyle: 'coping_rail', hasDrainAndBeacon: true, nightMode: false } },
        night_or_state: { label: 'Slate Beacon Night', values: { colorway: 'slate_modern', accentColor: '#FF5A36', wallHeight: 1.2, topTrimStyle: 'coping_stone', hasDrainAndBeacon: true, nightMode: true } },
        alt_silhouette: { label: 'Brick Battlement Edge', values: { colorway: 'red_brick', accentColor: '#FF9E2C', wallHeight: 1.35, topTrimStyle: 'crenellated', hasDrainAndBeacon: false, nightMode: false } }
    },
    relatedAssets: ['modular_rooftop_corner_parapet', 'modular_rooftop_hvac_unit', 'modular_rooftop_access_hatch', 'modular_building_facade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_concrete', 'red_brick', 'slate_modern'], 'urban_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 0.9, 1.5, 1.2);
    const topTrimStyle = pick(options.topTrimStyle, ['coping_stone', 'coping_rail', 'crenellated'], 'coping_rail');
    const hasDrainAndBeacon = options.hasDrainAndBeacon !== undefined ? Boolean(options.hasDrainAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasDrainAndBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_concrete: { wall: '#8B929B', trim: '#666E78', metal: '#A8B4C0', iron: '#383F48', beacon: '#FF5A36', stencil: '#E6B422' },
        red_brick: { wall: '#9A5140', trim: '#B8AD9E', metal: '#8F9AA6', iron: '#353A42', beacon: '#FF9E2C', stencil: '#F2E5C6' },
        slate_modern: { wall: '#4B5360', trim: '#343B46', metal: '#BAC6D2', iron: '#2A3038', beacon: '#FF5A36', stencil: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const copingH = 0.12;
    const plinthH = 0.20;
    const railH = topTrimStyle === 'coping_rail' ? 0.36 : 0;
    const merlonH = topTrimStyle === 'crenellated' ? 0.30 : 0;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        plinthH,
        copingH,
        bodyH: wallHeight - plinthH - copingH,
        railH,
        merlonH,
        rPost: 0.022,
        rRail: 0.017,
        rPipe: 0.016,
        rBeacon: 0.048,
        topMountY: wallHeight + (topTrimStyle === 'coping_rail' ? 0.01 : topTrimStyle === 'crenellated' ? 0.04 : 0.055)
    });

    const matWall = makeMat('mat_parapet_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_parapet_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matMetal = makeMat('mat_parapet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matIron = makeMat('mat_parapet_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBeacon = makeMat('mat_parapet_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('decal_roof_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.stencil;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(26 + i * 76, 26);
            ctx.lineTo(54 + i * 76, 26);
            ctx.lineTo(38 + i * 76, 48);
            ctx.lineTo(10 + i * 76, 48);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOF EDGE · A2', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 192, roughness: 0.68, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_concrete;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_parapet_wall) matByName.mat_parapet_wall.color.set(p.wall);
        if (matByName.mat_parapet_trim) matByName.mat_parapet_trim.color.set(p.trim);
        if (matByName.mat_parapet_metal) matByName.mat_parapet_metal.color.set(p.metal);
        if (matByName.mat_parapet_iron) matByName.mat_parapet_iron.color.set(p.iron);
        if (matByName.mat_parapet_beacon) {
            matByName.mat_parapet_beacon.color.set(b);
            setDayEmissive(matByName.mat_parapet_beacon, b, 0.28);
            setNightEmissive(matByName.mat_parapet_beacon, b, 1.65);
        }
    });

    // Primary 2.000m Grid-Locked Structural Tiers (flatAxes: ['x'] for zero V-groove seams)
    const plinth = markNamedPart(makeMesh('parapet_plinth', makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallCore = markNamedPart(makeMesh('parapet_wall_core', makeRoundedBox(L.wallW, L.bodyH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matWall));
    wallCore.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
    animGroup.add(wallCore);

    const copingBase = markNamedPart(makeMesh('parapet_coping_base', makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    copingBase.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(copingBase);

    // Secondary Exterior Facade (+Z): Pilasters, Recessed Relief Panel, Drip Edge, Corbels
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.bodyH - 0.012, 0.06, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`ext_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * 0.80, L.plinthH + L.bodyH * 0.5, L.wallD * 0.5 + 0.015);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    const panelH = Math.max(0.32, L.bodyH - 0.16);
    const extPanel = markNamedPart(makeMesh('ext_recess_panel', makeRecessedPanel(1.26, panelH, 0.056, 0.058, 0.030, 0.008), matTrim));
    extPanel.position.set(0, L.plinthH + L.bodyH * 0.5, L.wallD * 0.5 + 0.018);
    animGroup.add(extPanel);

    const dripEdge = markNamedPart(makeMesh('ext_drip_edge', bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.028, 0.032, 0.006, 1, 2.6)), matMetal));
    dripEdge.position.set(0, L.wallH - L.copingH - 0.018, L.wallD * 0.5 + 0.032);
    animGroup.add(dripEdge);

    const corbelGeo = makeRoundedBox(0.09, 0.07, 0.05, 0.008, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const cx = -0.60 + i * 0.40;
        const corbel = makeMesh(`ext_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.wallH - L.copingH - 0.042, L.wallD * 0.5 + 0.014);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Secondary Rooftop Interior (-Z): Counter-Flashing, Gusset Buttresses, Anchor Plates, Conduit
    const intFlashing = markNamedPart(makeMesh('int_flashing_base', bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.13, 0.042, 0.008, 1, 2.6)), matMetal));
    intFlashing.position.set(0, L.plinthH + 0.055, -L.wallD * 0.5 - 0.012);
    animGroup.add(intFlashing);

    const buttressH = Math.min(0.46, L.bodyH * 0.62);
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0.02, buttressH], [0, buttressH]], 0.07, 0.008, { axis: 'x', cornerRadius: 0.010 }));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.024, 0.006, 1, 2.6));
    const buttressXs = [-0.74, 0.0, 0.74];
    for (let i = 0; i < buttressXs.length; i++) {
        const bx = buttressXs[i];
        const buttress = makeMesh(`int_buttress_${i + 1}`, buttressGeo, matTrim);
        buttress.rotation.y = Math.PI;
        buttress.position.set(bx, L.plinthH - 0.008, -L.wallD * 0.5 + 0.012);
        animGroup.add(buttress);

        const plate = makeMesh(`int_tie_plate_${i + 1}`, plateGeo, matIron);
        plate.position.set(bx, L.wallH - L.copingH - 0.12, -L.wallD * 0.5 - 0.008);
        animGroup.add(plate);
    }
    buttressGeo.dispose();
    plateGeo.dispose();

    const conduitY = L.wallH - L.copingH - 0.24;
    const conduitGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, 1.988, 10);
    conduitGeo.rotateZ(Math.PI * 0.5);
    const conduit = markNamedPart(makeMesh('int_conduit_run', conduitGeo, matMetal));
    conduit.position.set(0, conduitY, -L.wallD * 0.5 - 0.026);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const clampGeo = makeRoundedBox(0.045, 0.056, 0.048, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cClamp = makeMesh(`int_conduit_clamp_${tag}`, clampGeo, matIron);
        cClamp.position.set(sgn * 0.52, conduitY, -L.wallD * 0.5 - 0.018);
        animGroup.add(cClamp);
    }
    clampGeo.dispose();

    // Tertiary Top-Down Detail: Expansion-Joint Saddle Clips & Chunky Anchor Bolts
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.024, L.wallD + 0.098, 0.006, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
    let boltIdx = 1;
    for (const sx of [-0.64, 0.64]) {
        const tag = sx < 0 ? 'r' : 'l';
        const saddle = makeMesh(`coping_saddle_${tag}`, saddleGeo, matMetal);
        saddle.position.set(sx, L.wallH + 0.006, 0);
        animGroup.add(saddle);
        for (const sz of [-0.11, 0.11]) {
            const bolt = makeMesh(`coping_bolt_${boltIdx++}`, boltGeo, matIron);
            bolt.position.set(sx, L.wallH + 0.022, sz);
            animGroup.add(bolt);
        }
    }
    saddleGeo.dispose();
    boltGeo.dispose();

    // Interior Safety Stencil Decal (mounted unobstructed in bay between center and left buttress)
    mountSurfaceDecal('decal_roof_zone', wallCore, matStencil, [0.46, 0.17], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0.36, 0.02]
    });

    // Structure Knob 1: Top Trim Style ('coping_stone' | 'coping_rail' | 'crenellated')
    if (topTrimStyle === 'coping_stone') {
        const ridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.18, 0], [0.18, 0], [0.12, 0.055], [-0.12, 0.055]], 1.988, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const ridge = markNamedPart(makeMesh('coping_capstone_ridge', ridgeGeo, matTrim));
        ridge.position.set(0, L.wallH - 0.006, 0);
        animGroup.add(ridge);
        ridgeGeo.dispose();

        const capStripGeo = makeRoundedBox(0.04, 0.036, L.wallD + 0.072, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const strip = makeMesh(`coping_weather_${sgn > 0 ? 'l' : 'r'}`, capStripGeo, matMetal);
            strip.position.set(sgn * 0.94, L.wallH + 0.012, 0);
            animGroup.add(strip);
        }
        capStripGeo.dispose();
    } else if (topTrimStyle === 'coping_rail') {
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.11, 0.005, 1, 2.5));
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, L.railH, 10);
        const capGeo = new THREE.CylinderGeometry(L.rPost * 1.25, L.rPost * 1.25, 0.022, 10);
        const postXs = [-0.78, 0.0, 0.78];
        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const bPlate = makeMesh(`rail_base_${i + 1}`, baseGeo, matIron);
            bPlate.position.set(px, L.wallH + 0.008, -0.02);
            const post = markNamedPart(makeMesh(`rail_post_${i + 1}`, postGeo, matMetal));
            post.position.set(px, L.wallH + L.railH * 0.5, -0.02);
            const cap = makeMesh(`rail_cap_${i + 1}`, capGeo, matIron);
            cap.position.set(px, L.wallH + L.railH + 0.006, -0.02);
            animGroup.add(bPlate, post, cap);
        }
        baseGeo.dispose();
        postGeo.dispose();
        capGeo.dispose();

        const barGeo = new THREE.CylinderGeometry(L.rRail, L.rRail, 1.988, 10);
        barGeo.rotateZ(Math.PI * 0.5);
        const topBar = markNamedPart(makeMesh('rail_bar_top', barGeo, matMetal));
        topBar.position.set(0, L.wallH + L.railH - 0.025, -0.02);
        const midBar = makeMesh('rail_bar_mid', barGeo, matMetal);
        midBar.position.set(0, L.wallH + L.railH * 0.52, -0.02);
        animGroup.add(topBar, midBar);
        barGeo.dispose();
    } else if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, L.merlonH - 0.05, L.wallD + 0.02, 0.012, 1, 2.5));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.06, L.wallD + 0.07, 0.010, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${tag}`, merlonGeo, matWall));
            merlon.position.set(sgn * 0.52, L.wallH + (L.merlonH - 0.05) * 0.5 - 0.01, 0);
            const mCap = makeMesh(`parapet_merlon_cap_${tag}`, merlonCapGeo, matTrim);
            mCap.position.set(sgn * 0.52, L.wallH + L.merlonH - 0.03, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const sill = makeMesh('parapet_embrasure_sill', makeRoundedBox(0.38, 0.04, L.wallD + 0.05, 0.008, 1, 2.5), matTrim);
        sill.position.set(0, L.wallH + 0.014, 0);
        animGroup.add(sill);
    }

    // Structure Knob 2: Asymmetric Rainwater Scupper Drain (+Z) & Obstruction Beacon (+Y/-Z)
    if (hasDrainAndBeacon) {
        const scupperX = -0.46;
        const scupperY = L.plinthH + 0.09;
        const scupperBox = markNamedPart(makeMesh('scupper_drain_box', makeRecessedPanel(0.20, 0.14, 0.09, 0.024, 0.055, 0.006), matIron));
        scupperBox.position.set(scupperX, scupperY, L.wallD * 0.5 + 0.036);
        animGroup.add(scupperBox);

        const spout = makeMesh('scupper_spout_lip', makeRoundedBox(0.18, 0.022, 0.12, 0.005, 1, 2.4), matMetal);
        spout.rotation.x = 0.22;
        spout.position.set(scupperX, scupperY - 0.052, L.wallD * 0.5 + 0.072);
        animGroup.add(spout);

        const grateGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.095, 6);
        for (const gx of [-0.032, 0.032]) {
            const bar = makeMesh(`scupper_grate_${gx < 0 ? 'r' : 'l'}`, grateGeo, matMetal);
            bar.position.set(scupperX + gx, scupperY, L.wallD * 0.5 + 0.052);
            animGroup.add(bar);
        }
        grateGeo.dispose();

        const beaconX = 0.42;
        const beaconBaseY = topTrimStyle === 'crenellated' ? L.wallH + L.merlonH : topTrimStyle === 'coping_stone' ? L.wallH + 0.048 : L.wallH;
        const jBox = markNamedPart(makeMesh('beacon_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.07, 0.008, 1, 2.5)), matIron));
        jBox.position.set(beaconX, conduitY, -L.wallD * 0.5 - 0.036);
        animGroup.add(jBox);

        const riserPts = [
            [beaconX, conduitY + 0.05, -L.wallD * 0.5 - 0.036],
            [beaconX, beaconBaseY - 0.03, -L.wallD * 0.5 - 0.036],
            [beaconX, beaconBaseY + 0.02, -0.04],
            [beaconX, beaconBaseY + 0.04, 0.05]
        ];
        const riser = makeMesh('beacon_riser_pipe', makeTaperedTube(riserPts, 0.014, 10, 8), matMetal);
        animGroup.add(riser);

        const beaconHousing = markNamedPart(makeMesh('beacon_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, 0.11, 0.010, 1, 2.5)), matIron));
        beaconHousing.position.set(beaconX, beaconBaseY + 0.022, 0.06);
        animGroup.add(beaconHousing);

        const domeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 1.02, 0.045], [L.rBeacon * 0.78, 0.095], [L.rBeacon * 0.35, 0.118], [0, 0.122]], 14);
        const beaconDome = markNamedPart(makeMesh('beacon_lens_core', domeGeo, matBeacon, false));
        beaconDome.position.set(beaconX, beaconBaseY + 0.042, 0.06);
        animGroup.add(beaconDome);
        domeGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(L.rBeacon * 1.18, 0.006, 6, 14, Math.PI);
        for (const [hi, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
            const hoop = makeMesh(`beacon_cage_${hi}`, hoopGeo, matMetal);
            hoop.rotation.y = rotY;
            hoop.position.set(beaconX, beaconBaseY + 0.062, 0.06);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_parapet_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}