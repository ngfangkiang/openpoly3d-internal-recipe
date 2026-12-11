// Asset: modular_stone_wall_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism
// Features: 3-tier stone doorway, recessed vestibule, hinged iron-bound timber door, optional lantern sconces & battlements

export const meta = {
    id: 'modular_stone_wall_door',
    name: 'Modular Stone Wall Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'wall', 'door', 'modular', 'arch', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_keep', options: ['slate_keep', 'warm_limestone', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'battlement', 'plain'] },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Slate Keep Door',
            values: { colorway: 'slate_keep', accentColor: '', wallHeight: 3.0, topTrimStyle: 'cornice', hasLanternSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Plain Passage',
            values: { colorway: 'slate_keep', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plain', hasLanternSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Battlement Gate',
            values: { colorway: 'warm_limestone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement', hasLanternSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Watch',
            values: { colorway: 'slate_keep', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement', hasLanternSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Crypt Entry',
            values: { colorway: 'mossy_crypt', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'plain', hasLanternSconces: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_stone_wall_plain', 'modular_stone_wall_corner', 'modular_stone_floor_tile', 'iron_dungeon_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_keep', 'warm_limestone', 'mossy_crypt'], 'slate_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'battlement', 'plain'], 'cornice');
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_keep: { stone: '#6E7784', trim: '#4F5764', wood: '#6B4628', iron: '#343A44', brass: '#CFA049', glow: '#FF9E2C' },
        warm_limestone: { stone: '#C2A882', trim: '#8F7656', wood: '#7A502E', iron: '#3B3F47', brass: '#D4A24C', glow: '#FF9E2C' },
        mossy_crypt: { stone: '#5F6E65', trim: '#424E47', wood: '#523B29', iron: '#2F353C', brass: '#B89348', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topBandH = topTrimStyle === 'plain' ? 0.14 : 0.22;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        topBandH,
        doorW: 1.06,
        doorH: 2.0,
        sidePierW: (2.0 - 1.06) * 0.5,
        headerH: wallHeight - topBandH - 2.0,
        leafW: 1.06 - 0.11,
        leafH: 2.0 - 0.07,
        leafD: 0.072,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_door_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#3B424D', primaryColor: '#CFA049', accentColor: '#EAE0CC', transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_door_wood) matByName.mat_door_wood.color.set(p.wood);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.32);
            setNightEmissive(matByName.mat_lantern_core, g, 1.6);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.topBandH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.08, L.wallD + 0.056, 0.014, 2, L.smooth));
    const pierMeshes = {};
    const dadoMeshes = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, (L.wallH - L.topBandH) * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);
        dadoMeshes[tag] = dado;

        const pilaster = markNamedPart(makeMesh(`wall_jamb_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matStone));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.15, L.wallD + 0.068, 0.014, 2, L.smooth));
    const lintelMesh = markNamedPart(makeMesh('wall_door_lintel', lintelGeo, matTrim));
    lintelMesh.position.set(0, L.doorH + 0.075, 0);
    animGroup.add(lintelMesh);
    lintelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.125, 0.145], [0.125, 0.145], [0.085, -0.135], [-0.085, -0.135]],
        L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }
    ));
    const keystoneMesh = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystoneMesh.position.set(0, L.doorH + 0.085, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_crest_decal', keystoneMesh, matCrestDecal, [0.16, 0.18], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.10], [0.08, 0.10], [0.065, -0.10], [-0.065, -0.10]],
        L.wallD + 0.082, 0.010, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vMesh = makeMesh(`wall_voussoir_${tag}`, voussoirGeo, matTrim);
        vMesh.position.set(sgn * 0.34, L.doorH + 0.08, 0);
        vMesh.rotation.z = -sgn * 0.08;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.18, 0.056, L.wallD + 0.074, 0.010, 1, L.smooth));
    const sillMesh = markNamedPart(makeMesh('door_threshold_sill', sillGeo, matTrim));
    sillMesh.position.set(0, 0.028, 0);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    let topBandMesh = null;
    if (topTrimStyle === 'cornice') {
        const cornGeo = makeRoundedBox(L.wallW, L.topBandH, L.wallD + 0.076, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        topBandMesh = markNamedPart(makeMesh('wall_cornice_main', cornGeo, matTrim));
        topBandMesh.position.set(0, L.wallH - L.topBandH * 0.5, 0);
        animGroup.add(topBandMesh);
        cornGeo.dispose();

        const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.075, L.wallD + 0.116, 0.012, 1, L.smooth));
        const lipMesh = makeMesh('wall_cornice_lip', lipGeo, matTrim);
        lipMesh.position.set(0, L.wallH - 0.0375, 0);
        animGroup.add(lipMesh);
        lipGeo.dispose();
    } else if (topTrimStyle === 'battlement') {
        const ledgeGeo = makeRoundedBox(L.wallW, 0.11, L.wallD + 0.064, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        topBandMesh = markNamedPart(makeMesh('wall_battlement_ledge', ledgeGeo, matTrim));
        topBandMesh.position.set(0, L.wallH - L.topBandH + 0.055, 0);
        animGroup.add(topBandMesh);
        ledgeGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.125, L.wallD + 0.032, 0.014, 2, L.smooth));
        for (const [mi, mx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
            const merlon = makeMesh(`wall_merlon_${mi}`, merlonGeo, matStone);
            merlon.position.set(mx, L.wallH - 0.0625, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else {
        const capGeo = makeRoundedBox(L.wallW, L.topBandH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        topBandMesh = markNamedPart(makeMesh('wall_plain_coping', capGeo, matTrim));
        topBandMesh.position.set(0, L.wallH - L.topBandH * 0.5, 0);
        animGroup.add(topBandMesh);
        capGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.006],
        [0.77, 1.38, L.wallD * 0.5 + 0.006],
        [-0.75, 2.04, L.wallD * 0.5 + 0.006],
        [0.76, 0.86, -(L.wallD * 0.5 + 0.006)],
        [-0.77, 1.54, -(L.wallD * 0.5 + 0.006)],
        [0.28, L.doorH + 0.28, -(L.wallD * 0.5 + 0.006)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, L.smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(sp[0], sp[1], sp[2]);
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const vestibuleGeo = makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.052, 0.24, 0.055, 0.20, 0.010);
    const vestibule = markNamedPart(makeMesh('door_vestibule', vestibuleGeo, matTrim));
    vestibule.position.set(0, 0.056 + (L.doorH - 0.052) * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);
    vestibuleGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.055, 0.056, L.wallD * 0.5 - 0.045], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.012, 2, L.smooth);
    const doorLeaf = markNamedPart(makeMesh('door_timber_leaf', leafGeo, matWood));
    doorLeaf.position.set(L.leafW * 0.5, L.leafH * 0.5, 0);
    doorOff.add(doorLeaf);
    leafGeo.dispose();

    const stileGeo = makeRoundedBox(0.085, L.leafH - 0.04, L.leafD + 0.016, 0.010, 1, L.smooth);
    for (const [si, sx] of [[1, 0.055], [2, L.leafW - 0.055]]) {
        const stile = makeMesh(`door_wood_stile_${si}`, stileGeo, matWood);
        stile.position.set(sx, L.leafH * 0.5, 0);
        doorOff.add(stile);
    }
    stileGeo.dispose();

    const grilleFrameGeo = makeRecessedPanel(0.28, 0.30, L.leafD + 0.022, 0.036, 0.032, 0.008);
    const grilleFrame = markNamedPart(makeMesh('door_peep_grille_frame', grilleFrameGeo, matIron));
    grilleFrame.position.set(L.leafW * 0.5, L.leafH * 0.74, 0.004);
    doorOff.add(grilleFrame);
    grilleFrameGeo.dispose();

    const barGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.25, 8);
    for (const [bi, bx] of [[1, -0.055], [2, 0.055]]) {
        const bar = makeMesh(`door_grille_bar_${bi}`, barGeo, matIron);
        bar.position.set(L.leafW * 0.5 + bx, L.leafH * 0.74, 0.028);
        doorOff.add(bar);
    }
    barGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.86, 0.078, L.leafD + 0.022, 0.008, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.11, 8);
    const rivetGeo = new THREE.SphereGeometry(0.014, 6, 5);
    for (const [si, sy] of [[1, 0.38], [2, 1.48]]) {
        const strap = makeMesh(`door_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(L.leafW * 0.45, sy, 0);
        doorOff.add(strap);

        const knuckle = makeMesh(`door_hinge_knuckle_${si}`, knuckleGeo, matIron);
        knuckle.position.set(0.0, sy, 0.024);
        doorOff.add(knuckle);

        for (const [ri, rx] of [[1, 0.22], [2, 0.68]]) {
            const riv = makeMesh(`door_strap_rivet_${si}_${ri}`, rivetGeo, matBrass);
            riv.position.set(rx, sy, (L.leafD + 0.022) * 0.5 + 0.004);
            doorOff.add(riv);
        }
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.19, L.leafD + 0.024, 0.012, 1, L.smooth));
    const escutcheon = markNamedPart(makeMesh('door_lock_escutcheon', escutcheonGeo, matBrass));
    escutcheon.position.set(L.leafW * 0.82, 0.94, 0);
    doorOff.add(escutcheon);
    escutcheonGeo.dispose();

    const rRing = 0.056;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012, 8, 14);
    for (const [hi, hz] of [['front', (L.leafD + 0.024) * 0.5 + 0.016], ['back', -((L.leafD + 0.024) * 0.5 + 0.016)]]) {
        const ring = makeMesh(`door_handle_ring_${hi}`, ringGeo, matIron);
        ring.position.set(L.leafW * 0.82, 0.91, hz);
        doorOff.add(ring);
    }
    ringGeo.dispose();

    if (hasLanternSconces) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.20, 0.026, 0.010, 1, L.smooth));
        const capGeo = makeLatheProfile([[0, 0.0], [0.072, 0.0], [0.056, 0.055], [0.022, 0.085], [0, 0.095]], 10);
        const cupGeo = makeLatheProfile([[0, 0.0], [0.032, 0.012], [0.062, 0.042], [0, 0.042]], 10);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.77;
            const sy = 1.66;
            const sz = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`lantern_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(sx, sy, sz + 0.008);
            animGroup.add(plate);

            makeStrutBetween(`lantern_arm_${tag}`, [sx, sy + 0.04, sz - 0.01], [sx, sy + 0.10, sz + 0.155], [0.014, 0.012], matIron, {
                embed: 0.015, radialSeg: 8, parent: animGroup
            });

            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matIron);
            cap.position.set(sx, sy + 0.035, sz + 0.155);
            animGroup.add(cap);

            const cup = makeMesh(`lantern_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy - 0.105, sz + 0.155);
            animGroup.add(cup);

            const core = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matLanternCore, false));
            core.position.set(sx, sy - 0.015, sz + 0.155);
            animGroup.add(core);
        }
        backplateGeo.dispose();
        capGeo.dispose();
        cupGeo.dispose();
        coreGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, 0.06, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([pierMeshes.l, dadoMeshes.l], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshes.r, dadoMeshes.r], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, topBandMesh], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([doorLeaf], { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}