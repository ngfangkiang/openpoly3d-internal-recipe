// Asset: modular_dungeon_sliding_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (bi-parting prismatic_slide + lever)
export const meta = {
    id: 'modular_dungeon_sliding_door',
    name: 'Modular Dungeon Sliding Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_door', 'tiling_wall', 'dungeon_gate'],
    sceneTags: ['dungeon', 'sliding_door', 'door', 'modular', 'wall', 'gate', 'fantasy', 'crypt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_vault', 'sandstone_tomb', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement_cornice', options: ['battlement_cornice', 'rune_lintel', 'iron_track_beam'] },
        hasRunicMechanism: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Vault Sliding Door',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement_cornice', hasRunicMechanism: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Iron Track',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'iron_track_beam', hasRunicMechanism: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Obsidian Vault',
            values: { colorway: 'obsidian_vault', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement_cornice', hasRunicMechanism: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Arcane Vault Night',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'rune_lintel', hasRunicMechanism: true, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Tomb Lintel',
            values: { colorway: 'sandstone_tomb', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'rune_lintel', hasRunicMechanism: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_dungeon_wall_straight', 'modular_dungeon_corner_pillar', 'modular_dungeon_floor_grate', 'dungeon_pressure_plate_trigger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_vault', 'sandstone_tomb', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement_cornice', 'rune_lintel', 'iron_track_beam'], 'battlement_cornice');
    const hasRunicMechanism = options.hasRunicMechanism !== undefined ? Boolean(options.hasRunicMechanism) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasRunicMechanism, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4A515E', doorStone: '#58616E', iron: '#343A44', brass: '#CFA049', rune: '#00E5FF' },
        obsidian_vault: { stone: '#3F4450', trim: '#2B303A', doorStone: '#323742', iron: '#252932', brass: '#D4A24C', rune: '#00E5FF' },
        sandstone_tomb: { stone: '#C2A67C', trim: '#8C7352', doorStone: '#A88C64', iron: '#3A3E46', brass: '#D8A84E', rune: '#FF9E2C' },
        mossy_ruin: { stone: '#5F6E64', trim: '#434F47', doorStone: '#4F5D54', iron: '#2E343B', brass: '#BFA054', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        pocketGapZ: 0.11,
        pierShellD: 0.125,
        pierSpineW: 0.036,
        dadoH: 0.42,
        corniceH: 0.22,
        thresholdH: 0.052,
        doorW: 1.04,
        doorH: 1.98,
        leafW: 0.516,
        leafD: 0.070,
        maxSlide: 0.43,
        sidePierW: 0.48,
        pilasterW: 0.135,
        rWheel: 0.034,
        rPulley: 0.068,
        rKnob: 0.032,
        rRivet: 0.015,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_mod_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_mod_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDoorStone = makeMat('mat_door_stone', 'stone_mineral', {
        color: pal.doorStone, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_mod_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mod_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_mod_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_vault_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.44, cy);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.lineTo(cx - rad * 0.44, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8D5A8';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', cx, cy, w * 0.32);
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.15,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_mod_stone) matByName.mat_mod_stone.color.set(p.stone);
        if (matByName.mat_mod_trim) matByName.mat_mod_trim.color.set(p.trim);
        if (matByName.mat_door_stone) matByName.mat_door_stone.color.set(p.doorStone);
        if (matByName.mat_mod_iron) matByName.mat_mod_iron.color.set(p.iron);
        if (matByName.mat_mod_brass) matByName.mat_mod_brass.color.set(p.brass);
        if (matByName.mat_mod_rune) {
            matByName.mat_mod_rune.color.set(rColor);
            setDayEmissive(matByName.mat_mod_rune, rColor, 0.28);
            setNightEmissive(matByName.mat_mod_rune, rColor, 1.55);
        }
        if (matByName.mat_vault_seal_decal) {
            setDayEmissive(matByName.mat_vault_seal_decal, rColor, 0.15);
            setNightEmissive(matByName.mat_vault_seal_decal, rColor, 0.95);
        }
    });

    const pierBodyH = L.wallH - L.corniceH;
    const pierShellGeo = makeRoundedBox(L.sidePierW, pierBodyH, L.pierShellD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierSpineGeo = makeRoundedBox(L.pierSpineW, pierBodyH, L.pocketGapZ, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, 0.032, 0.010, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.doorH + 0.10, 0.036, 0.012, 1, L.smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.028, 0.09, 0.048, 0.010, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const spineX = sgn * (L.wallW * 0.5 - L.pierSpineW * 0.5);
        const pilasterX = sgn * (L.doorW * 0.5 + L.pilasterW * 0.5 + 0.004);
        const shellZ = L.pocketGapZ * 0.5 + L.pierShellD * 0.5;

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const shell = markNamedPart(makeMesh(`wall_pier_${zTag}_${tag}`, pierShellGeo, matStone));
            shell.position.set(pierX, pierBodyH * 0.5, zSgn * shellZ);
            animGroup.add(shell);

            const dado = makeMesh(`wall_dado_${zTag}_${tag}`, dadoGeo, matTrim);
            dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, zSgn * (L.wallD * 0.5 + 0.012));
            animGroup.add(dado);

            const pilaster = makeMesh(`wall_pilaster_${zTag}_${tag}`, pilasterGeo, matTrim);
            pilaster.position.set(pilasterX, (L.doorH + 0.10) * 0.5, zSgn * (L.wallD * 0.5 + 0.014));
            animGroup.add(pilaster);

            const pCap = makeMesh(`wall_pilaster_cap_${zTag}_${tag}`, pilasterCapGeo, matTrim);
            pCap.position.set(pilasterX, L.doorH + 0.12, zSgn * (L.wallD * 0.5 + 0.018));
            animGroup.add(pCap);
        }

        const spine = makeMesh(`wall_pocket_spine_${tag}`, pierSpineGeo, matTrim);
        spine.position.set(spineX, pierBodyH * 0.5, 0);
        animGroup.add(spine);
    }
    pierShellGeo.dispose();
    pierSpineGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const thresholdMesh = markNamedPart(makeMesh(
        'wall_threshold',
        makeRoundedBox(L.doorW, L.thresholdH, L.wallD - 0.018, 0.008, 1, L.smooth),
        matTrim
    ));
    thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);

    const guideRail = makeMesh('floor_guide_rail', makeRoundedBox(L.doorW + 0.84, 0.018, 0.044, 0.004, 1, 2.6), matIron);
    guideRail.position.set(0, L.thresholdH + 0.006, 0);
    animGroup.add(guideRail);

    const trackBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.072, 0.056, 0.008, 1, 2.5));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const trackBeam = markNamedPart(makeMesh(`overhead_track_${zTag}`, trackBeamGeo, matIron));
        trackBeam.position.set(0, L.doorH + 0.036, zSgn * (L.wallD * 0.5 + 0.024));
        animGroup.add(trackBeam);
    }
    trackBeamGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    if (topTrimStyle === 'battlement_cornice') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, L.wallD + 0.02, 0.012, 1, L.smooth));
        for (const [mi, mx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
            const merlon = makeMesh(`cornice_merlon_${mi + 1}`, merlonGeo, matTrim);
            merlon.position.set(mx, L.wallH - 0.01, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
        const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.13], [0.13, 0.13], [0.085, -0.13], [-0.085, -0.13]], L.wallD + 0.085, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const keystone = markNamedPart(makeMesh('wall_arch_keystone', keyGeo, matTrim));
        keystone.position.set(0, L.doorH + 0.07, 0);
        animGroup.add(keystone);
        keyGeo.dispose();
    } else if (topTrimStyle === 'rune_lintel') {
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.76, -0.09], [0.76, -0.09], [0.46, 0.11], [-0.46, 0.11]], L.wallD + 0.075, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const pediment = markNamedPart(makeMesh('wall_rune_pediment', pedGeo, matTrim));
        pediment.position.set(0, L.wallH - L.corniceH - 0.04, 0);
        animGroup.add(pediment);
        pedGeo.dispose();
        const runeGem = makeMesh('lintel_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.068, 0)), matRune, false);
        runeGem.position.set(0, L.doorH + headerH * 0.5, L.wallD * 0.5 + 0.042);
        animGroup.add(runeGem);
    } else {
        const beamCap = markNamedPart(makeMesh('iron_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.15, L.wallD + 0.09, 0.012, 1, 2.5)), matIron));
        beamCap.position.set(0, L.doorH + 0.11, 0);
        animGroup.add(beamCap);
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0, -0.16]], 0.036, 0.006, { axis: 'z', cornerRadius: 0.006 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gusset = makeMesh(`iron_lintel_gusset_${tag}`, gussetGeo, matBrass);
            gusset.position.set(sgn * 0.54, L.doorH + 0.04, L.wallD * 0.5 + 0.032);
            if (sgn < 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);
        }
        gussetGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.78, 0.78, L.wallD * 0.5 + 0.009],
        [0.76, 1.38, L.wallD * 0.5 + 0.009],
        [-0.76, 1.92, L.wallD * 0.5 + 0.009],
        [0.78, 0.86, -(L.wallD * 0.5 + 0.009)],
        [-0.76, 1.48, -(L.wallD * 0.5 + 0.009)],
        [0.74, 2.02, -(L.wallD * 0.5 + 0.009)]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.024, 0.007, 1, L.smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        a.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    const sealSize = Math.min(0.32, headerH * 0.52);
    if (topTrimStyle !== 'rune_lintel' && headerH >= 0.48) {
        mountSurfaceDecal('vault_seal_decal_front', headerMesh, matSealDecal, [sealSize, sealSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04]
        });
        mountSurfaceDecal('vault_seal_decal_back', headerMesh, matSealDecal, [sealSize, sealSize], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04]
        });
    }

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide_left', kind: 'prismatic_slide', axes: ['x'], rotationMode: 'linear',
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, L.maxSlide] }, defaultOpenRatio: openAmount
    }));
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [0, 0, 0], {
        role: 'door_slide_right', kind: 'prismatic_slide', axes: ['x'], rotationMode: 'linear',
        slideAxis: [-1, 0, 0], limitsMeters: { x: [-L.maxSlide, 0] }, defaultOpenRatio: openAmount
    }));

    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, 0], pos: [-openAmount * L.maxSlide, 0, 0] });

    const leafH = L.doorH - L.thresholdH - 0.018;
    const leafCenterY = L.thresholdH + 0.012 + leafH * 0.5;
    const doorSlabGeo = makeRoundedBox(L.leafW, leafH, L.leafD, 0.010, 2, L.smooth);
    const doorBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.012, 0.068, L.leafD + 0.020, 0.007, 1, 2.6));
    const doorAstragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, leafH - 0.02, L.leafD + 0.024, 0.008, 1, 2.5));
    const runeStripGeo = makeRoundedBox(0.036, 0.72, 0.012, 0.004, 1, 2.4);
    const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.11, L.leafD + 0.026, 0.008, 1, 2.6));
    const wheelGeo = new THREE.CylinderGeometry(L.rWheel, L.rWheel, 0.024, 10);
    wheelGeo.rotateX(Math.PI * 0.5);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    const leaves = [
        { sgn: 1, tag: 'l', host: doorLOff },
        { sgn: -1, tag: 'r', host: doorROff }
    ];
    for (const lf of leaves) {
        const cx = lf.sgn * (L.leafW * 0.5 + 0.002);
        const slab = markNamedPart(makeMesh(`door_slab_${lf.tag}`, doorSlabGeo, matDoorStone));
        slab.position.set(cx, leafCenterY, 0);
        lf.host.add(slab);

        for (const [bi, by] of [L.thresholdH + 0.14, L.thresholdH + leafH * 0.5, L.thresholdH + leafH - 0.14].entries()) {
            const band = makeMesh(`door_iron_band_${lf.tag}_${bi + 1}`, doorBandGeo, matIron);
            band.position.set(cx, by, 0);
            lf.host.add(band);
        }

        const astragal = makeMesh(`door_astragal_${lf.tag}`, doorAstragalGeo, matBrass);
        astragal.position.set(lf.sgn * 0.024, leafCenterY, 0);
        lf.host.add(astragal);

        const carriage = makeMesh(`door_roller_carriage_${lf.tag}`, carriageGeo, matIron);
        carriage.position.set(lf.sgn * (L.leafW * 0.52), L.doorH - 0.02, 0);
        lf.host.add(carriage);

        const roller = makeMesh(`door_roller_wheel_${lf.tag}`, wheelGeo, matBrass);
        roller.position.set(lf.sgn * (L.leafW * 0.52), L.doorH + 0.024, 0);
        lf.host.add(roller);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const runeStrip = makeMesh(`door_rune_inlay_${zTag}_${lf.tag}`, runeStripGeo, matRune, false);
            runeStrip.position.set(lf.sgn * 0.16, leafCenterY, zSgn * (L.leafD * 0.5 + 0.004));
            lf.host.add(runeStrip);

            for (const [ri, rx] of [0.11, 0.36].entries()) {
                for (const [ryi, ry] of [L.thresholdH + 0.14, L.thresholdH + leafH - 0.14].entries()) {
                    const rivet = makeMesh(`door_rivet_${zTag}_${lf.tag}_${ri}_${ryi}`, rivetGeo, matBrass);
                    rivet.position.set(lf.sgn * rx, ry, zSgn * (L.leafD * 0.5 + 0.011));
                    lf.host.add(rivet);
                }
            }
        }
    }
    doorSlabGeo.dispose();
    doorBandGeo.dispose();
    doorAstragalGeo.dispose();
    runeStripGeo.dispose();
    carriageGeo.dispose();
    wheelGeo.dispose();
    rivetGeo.dispose();

    if (hasRunicMechanism) {
        const leverX = -0.74;
        const leverY = 1.16;
        const leverZ = L.wallD * 0.5 + 0.028;
        const leverHousing = markNamedPart(makeMesh('mechanism_lever_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.056, 0.010, 1, 2.5)), matIron));
        leverHousing.position.set(leverX, leverY, leverZ);
        animGroup.add(leverHousing);

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ + 0.018], {
            role: 'door_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-45, 45] }, defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [(openAmount - 0.5) * 1.15, 0, 0] });
        const leverArm = makeStrutBetween('lever_arm', [0, 0, 0], [0, 0.18, 0.08], [0.014, 0.012], matBrass, { embedA: 0.015, embedB: 0.012, radialSeg: 8, parent: leverOff });
        const leverKnob = makeMesh('lever_knob', makeFaceted(new THREE.OctahedronGeometry(L.rKnob, 1)), matRune, false);
        leverKnob.position.set(0, 0.18, 0.08);
        leverOff.add(leverKnob);
        void leverArm;

        const pulleyGeo = new THREE.CylinderGeometry(L.rPulley, L.rPulley, 0.036, 12);
        pulleyGeo.rotateX(Math.PI * 0.5);
        const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.072, 0.012, 1, 2.6));
        const sconceBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.16, 0.11, 0.010, 1, 2.5));
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.78;
            const pyTop = L.doorH + 0.06;
            const weightY = 1.56 - openAmount * 0.36;
            const pzBack = -(L.wallD * 0.5 + 0.038);

            const pulley = makeMesh(`counterweight_pulley_${tag}`, pulleyGeo, matBrass);
            pulley.position.set(px, pyTop, pzBack);
            animGroup.add(pulley);

            makeStrutBetween(`counterweight_chain_${tag}`, [px, pyTop, pzBack], [px, weightY + 0.10, pzBack], [0.011, 0.011], matIron, {
                embedA: 0.015, embedB: 0.018, radialSeg: 6, parent: animGroup
            });

            const weight = makeMesh(`counterweight_block_${tag}`, weightGeo, matIron);
            weight.position.set(px, weightY, pzBack);
            animGroup.add(weight);

            const sBracket = makeMesh(`sconce_bracket_${tag}`, sconceBracketGeo, matIron);
            sBracket.position.set(sgn * 0.76, 1.72, L.wallD * 0.5 + 0.048);
            const sCrystal = makeMesh(`sconce_crystal_${tag}`, crystalGeo, matRune, false);
            sCrystal.position.set(sgn * 0.76, 1.85, L.wallD * 0.5 + 0.078);
            animGroup.add(sBracket, sCrystal);
        }
        pulleyGeo.dispose();
        weightGeo.dispose();
        sconceBracketGeo.dispose();
        crystalGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.thresholdH, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + headerH * 0.5, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLPivot, layer: 'mechanism' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorRPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}