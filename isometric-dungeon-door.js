// Asset: isometric_dungeon_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Isometric Dungeon Doorway with Double-Leaf Hinged Oak Doors, Recessed Vestibule & Top Trim Variants

export const meta = {
    id: 'isometric_dungeon_door',
    name: 'Isometric Dungeon Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'isometric_doorway'],
    sceneTags: ['isometric', 'dungeon', 'door', 'gate', 'arch', 'modular', 'fantasy', 'crypt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crypt', options: ['obsidian_crypt', 'limestone_vault', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'gabled_cornice', 'flat_lintel'] },
        hasWallBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Crypt Gate',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasWallBraziers: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Lintel',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_lintel', hasWallBraziers: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Vault',
            values: { colorway: 'limestone_vault', accentColor: '', wallHeight: 3.4, topTrimStyle: 'gabled_cornice', hasWallBraziers: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Night Watch',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'crenellated', hasWallBraziers: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Arch',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 2.8, topTrimStyle: 'gabled_cornice', hasWallBraziers: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'isometric_dungeon_wall_straight',
        'isometric_dungeon_corner_pillar',
        'stylized_treasure_chest',
        'dungeon_floor_grate_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crypt', 'limestone_vault', 'mossy_catacomb'], 'obsidian_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'gabled_cornice', 'flat_lintel'], 'crenellated');
    const hasWallBraziers = options.hasWallBraziers !== undefined ? Boolean(options.hasWallBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallBraziers, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_crypt: { stone: '#68717E', trim: '#4A515E', wood: '#6E4726', iron: '#363D47', brass: '#D4A24C', flame: '#FF9E2C' },
        limestone_vault: { stone: '#C4A87E', trim: '#8F7655', wood: '#7D512C', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_catacomb: { stone: '#5F6E64', trim: '#434F47', wood: '#573B26', iron: '#2F363E', brass: '#C49A48', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.16,
        doorH: 1.98,
        sillH: 0.08,
        leafThick: 0.072,
        rBowl: 0.082,
        rRing: 0.052,
        rRivet: 0.015,
        rGem: 0.054
    });

    const matStone = makeMat('mat_mod_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_mod_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_mod_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_mod_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mod_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_mod_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_mod_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = '#9BA5B4';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h - 42);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', w * 0.5, h * 0.52, w * 0.45);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.12 });

    const matBackRune = makeCanvasDecal('mat_mod_back_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#8F99A8';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.moveTo(w * 0.26, h * 0.38);
        ctx.lineTo(w * 0.74, h * 0.38);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_mod_stone) matByName.mat_mod_stone.color.set(p.stone);
        if (matByName.mat_mod_trim) matByName.mat_mod_trim.color.set(p.trim);
        if (matByName.mat_mod_wood) matByName.mat_mod_wood.color.set(p.wood);
        if (matByName.mat_mod_iron) matByName.mat_mod_iron.color.set(p.iron);
        if (matByName.mat_mod_brass) matByName.mat_mod_brass.color.set(p.brass);
        if (matByName.mat_mod_flame) {
            matByName.mat_mod_flame.color.set(f);
            setDayEmissive(matByName.mat_mod_flame, f, 0.35);
            setNightEmissive(matByName.mat_mod_flame, f, 1.55);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Masonry Shell ----
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const shaftH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 2, smoothVal);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.doorH + 0.08, L.wallD + 0.064, 0.014, 2, smoothVal));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.08, L.wallD + 0.088, 0.012, 2, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, shaftH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5 - 0.002), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilX = sgn * (L.doorW * 0.5 + 0.07);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matTrim);
        pilCap.position.set(pilX, L.doorH + 0.12, 0);
        animGroup.add(pilCap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    const headerH = shaftH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 2, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // ---- 2. Arch Surround, Keystone, Threshold & Recessed Vestibule ----
    const lintelBeam = markNamedPart(makeMesh(
        'wall_arch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.28, 0.16, L.wallD + 0.072, 0.016, 2, smoothVal)),
        matTrim
    ));
    lintelBeam.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(lintelBeam);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.15], [-0.085, -0.15]],
        L.wallD + 0.104, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.09, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const keystoneGem = markNamedPart(makeMesh('arch_rune_gem', gemGeo, matFlame, false));
    keystoneGem.scale.set(0.78, 1.25, 0.55);
    keystoneGem.position.set(0, L.doorH + 0.09, (L.wallD + 0.104) * 0.5 + 0.008);
    animGroup.add(keystoneGem);
    gemGeo.dispose();

    const threshold = markNamedPart(makeMesh(
        'door_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008, L.sillH, L.wallD + 0.056, 0.012, 2, smoothVal)),
        matTrim
    ));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);

    const vestH = L.doorH - L.sillH - 0.008;
    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.doorW - 0.016, vestH, 0.24, 0.068, 0.20, 0.010),
        matTrim
    ));
    vestibule.position.set(0, L.sillH + vestH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // ---- 3. Surface Decals & Deterministic Ashlar Relief ----
    if (headerH >= 0.42) {
        mountSurfaceDecal('header_crest_decal', headerMesh, matCrestDecal, [0.30, 0.30], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.04], parent: animGroup
        });
        mountSurfaceDecal('header_back_rune', headerMesh, matBackRune, [0.28, 0.28], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.03], parent: animGroup
        });
    }

    const ashlarSpecs = [
        [-0.80, 0.88, L.wallD * 0.5 + 0.004],
        [0.79, 1.32, L.wallD * 0.5 + 0.004],
        [-0.78, 2.18, L.wallD * 0.5 + 0.004],
        [0.80, 0.96, -L.wallD * 0.5 - 0.004],
        [-0.79, 1.72, -L.wallD * 0.5 - 0.004]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(s[0], s[1], s[2]);
        block.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // Asymmetric wall iron shackle ring on back-left pier
    const shacklePlate = makeMesh('pier_chain_plate', makeRoundedBox(0.09, 0.09, 0.024, 0.008, 1, 2.5), matIron);
    shacklePlate.position.set(-0.79, 1.18, -L.wallD * 0.5 - 0.01);
    const shackleRing = makeMesh('pier_chain_ring', new THREE.TorusGeometry(0.044, 0.010, 6, 12), matIron);
    shackleRing.position.set(-0.79, 1.13, -L.wallD * 0.5 - 0.026);
    animGroup.add(shacklePlate, shackleRing);

    // ---- 4. Top Trim Structure Variants (Strictly Inside |x| <= 0.98m) ----
    if (topTrimStyle === 'crenellated') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.20, L.wallD + 0.04, 0.014, 2, smoothVal));
        for (const [mi, mx] of [[1, -0.70], [2, 0.0], [3, 0.70]]) {
            const merlon = makeMesh(`top_merlon_${mi}`, merlonGeo, matTrim);
            merlon.position.set(mx, L.wallH + 0.09, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else if (topTrimStyle === 'gabled_cornice') {
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.68, 0], [0.68, 0], [0, 0.34]],
            L.wallD + 0.04, 0.014, { axis: 'z', cornerRadius: 0.012 }
        ));
        const gable = markNamedPart(makeMesh('top_gable_pediment', gableGeo, matTrim));
        gable.position.set(0, L.wallH - 0.01, 0);
        animGroup.add(gable);
        gableGeo.dispose();

        const finial = makeMesh('top_gable_finial', makeLatheProfile(
            [[0, 0], [0.055, 0.02], [0.045, 0.08], [0.062, 0.13], [0.02, 0.19], [0, 0.22]],
            10
        ), matBrass);
        finial.position.set(0, L.wallH + 0.31, 0);
        animGroup.add(finial);
    } else {
        const capSlab = makeMesh('top_flat_cap', makeRoundedBox(1.94, 0.07, L.wallD + 0.03, 0.012, 2, smoothVal), matStone);
        capSlab.position.set(0, L.wallH + 0.03, 0);
        animGroup.add(capSlab);
        const tieGeo = makeRoundedBox(0.11, 0.11, 0.032, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tie = makeMesh(`top_tie_plate_${tag}`, tieGeo, matIron);
            tie.position.set(sgn * 0.76, L.wallH - L.corniceH * 0.5, (L.wallD + 0.08) * 0.5 + 0.01);
            tie.rotation.z = Math.PI * 0.25;
            animGroup.add(tie);
        }
        tieGeo.dispose();
    }

    // ---- 5. Double-Leaf Hinged Oak Doors (door_l_pivot & door_r_pivot) ----
    const leafW = L.doorW * 0.5 - 0.044;
    const leafH = L.doorH - L.sillH - 0.024;
    const leafGeo = makeRoundedBox(leafW, leafH, L.leafThick, 0.012, 2, 2.4);
    const battenGeo = makeRoundedBox(0.032, leafH * 0.90, L.leafThick + 0.012, 0.006, 1, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.90, 0.078, L.leafThick + 0.022, 0.008, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.11, 8);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.14, 0.020, 0.008, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013, 6, 12);
    const grateFrameGeo = makeRecessedPanel(0.18, 0.22, L.leafThick + 0.018, 0.032, 0.028, 0.006);
    const latchBarGeo = makeRoundedBox(leafW * 0.72, 0.056, 0.034, 0.008, 1, 2.5);

    const doorSides = [
        { tag: 'l', pivotX: -L.doorW * 0.5 + 0.038, dirX: 1, limitsY: [-110, 0], openRotY: -openAmount * 1.55 },
        { tag: 'r', pivotX: L.doorW * 0.5 - 0.038, dirX: -1, limitsY: [0, 110], openRotY: openAmount * 1.55 }
    ];

    for (const d of doorSides) {
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${d.tag}_pivot`, animGroup, [d.pivotX, L.sillH, L.wallD * 0.5 - 0.048], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: d.limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${d.tag}_open_offset`, { rot: [0, d.openRotY, 0] });

        const leafCenterX = d.dirX * (leafW * 0.5);
        const leaf = markNamedPart(makeMesh(`gate_door_leaf_${d.tag}`, leafGeo, matWood));
        leaf.position.set(leafCenterX, leafH * 0.5, 0);
        doorOff.add(leaf);

        const batten = makeMesh(`door_batten_${d.tag}`, battenGeo, matWood);
        batten.position.set(leafCenterX, leafH * 0.5, 0);
        doorOff.add(batten);

        for (const [si, sy] of [[1, 0.34], [2, leafH - 0.34]]) {
            const strap = makeMesh(`door_strap_${d.tag}_${si}`, strapGeo, matIron);
            strap.position.set(leafCenterX, sy, 0);
            doorOff.add(strap);

            const knuckle = makeMesh(`door_knuckle_${d.tag}_${si}`, knuckleGeo, matIron);
            knuckle.position.set(d.dirX * 0.012, sy, L.leafThick * 0.5 + 0.006);
            doorOff.add(knuckle);

            for (const [ri, rxFrac] of [[1, 0.24], [2, 0.76]]) {
                const rivet = makeMesh(`door_rivet_${d.tag}_${si}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(d.dirX * (leafW * rxFrac), sy, L.leafThick * 0.5 + 0.012);
                doorOff.add(rivet);
            }
        }

        const grate = makeMesh(`door_peek_grate_${d.tag}`, grateFrameGeo, matIron);
        grate.position.set(leafCenterX, leafH * 0.72, 0);
        doorOff.add(grate);

        const handleX = d.dirX * (leafW * 0.78);
        const escutcheon = makeMesh(`door_escutcheon_${d.tag}`, escutcheonGeo, matBrass);
        escutcheon.position.set(handleX, leafH * 0.46, L.leafThick * 0.5 + 0.008);
        doorOff.add(escutcheon);

        const knocker = makeMesh(`door_knocker_${d.tag}`, ringGeo, matBrass);
        knocker.position.set(handleX, leafH * 0.43, L.leafThick * 0.5 + 0.026);
        doorOff.add(knocker);

        const latchBar = makeMesh(`door_back_latch_${d.tag}`, latchBarGeo, matIron);
        latchBar.position.set(leafCenterX, leafH * 0.48, -L.leafThick * 0.5 - 0.014);
        doorOff.add(latchBar);
    }
    leafGeo.dispose();
    battenGeo.dispose();
    strapGeo.dispose();
    knuckleGeo.dispose();
    rivetGeo.dispose();
    escutcheonGeo.dispose();
    ringGeo.dispose();
    grateFrameGeo.dispose();
    latchBarGeo.dispose();

    // ---- 6. Optional Twin Wall Braziers (hasWallBraziers) ----
    if (hasWallBraziers) {
        const bracketGeo = makeRoundedBox(0.056, 0.22, 0.14, 0.010, 1, 2.5);
        const bowlGeo = makeLatheProfile(
            [[0, 0], [0.028, 0.01], [0.052, 0.05], [L.rBowl, 0.11], [L.rBowl - 0.012, 0.12], [0.036, 0.07], [0, 0.06]],
            10
        );
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const brazierY = 1.66;
        const brazierZ = L.wallD * 0.5 + 0.09;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.79;
            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matIron));
            bracket.position.set(bx, brazierY - 0.08, L.wallD * 0.5 + 0.045);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, brazierY, brazierZ);

            const flame = makeMesh(`brazier_flame_${tag}`, flameGeo, matFlame, false);
            flame.scale.set(0.85, 1.38, 0.85);
            flame.position.set(bx, brazierY + 0.15, brazierZ);

            animGroup.add(bracket, bowl, flame);
        }
        bracketGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 7. Modular Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.sillH, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_dungeon_door_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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