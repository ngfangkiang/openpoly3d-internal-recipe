// Asset: modular_ruin_wall_broken | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Broken Modular Ruin Wall with Asymmetric Breach, Iron Grate & Overgrowth
// Rig: static_diorama | Alignment: locked | 3-Box Open-Breach Physics Colliders

export const meta = {
    id: 'modular_ruin_wall_broken',
    name: 'Broken Modular Ruin Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'breached_cover', 'tiling_wall'],
    sceneTags: ['dungeon', 'ruin', 'wall', 'broken', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'crypt_slate', 'sandstone_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        breachWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.56, max: 0.96, step: 0.1 },
        hasOvergrowthAndRubble: { type: 'boolean', group: 'structure', default: true },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Breached Ruin',
            values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, breachWidth: 0.78, hasOvergrowthAndRubble: true, hasIronGrate: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crypt Breach',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, breachWidth: 0.56, hasOvergrowthAndRubble: false, hasIronGrate: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Ruin',
            values: { colorway: 'sandstone_ruin', accentColor: '', wallHeight: 3.4, breachWidth: 0.96, hasOvergrowthAndRubble: true, hasIronGrate: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Crypt Ruin',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, breachWidth: 0.76, hasOvergrowthAndRubble: true, hasIronGrate: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Barred Sandstone Breach',
            values: { colorway: 'sandstone_ruin', accentColor: '#FF9E2C', wallHeight: 3.2, breachWidth: 0.86, hasOvergrowthAndRubble: false, hasIronGrate: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_ruin_corner_pillar', 'modular_ruin_arch_gate', 'modular_ruin_floor_cracked', 'dungeon_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, makeFaceted,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'crypt_slate', 'sandstone_ruin'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const breachWidth = clamp(options.breachWidth, 0.56, 0.96, 0.78);
    const hasOvergrowthAndRubble = options.hasOvergrowthAndRubble !== undefined ? Boolean(options.hasOvergrowthAndRubble) : true;
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, breachWidth, hasOvergrowthAndRubble, hasIronGrate, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_ruin: {
            stone: '#6B746E', trim: '#4F5953', core: '#434A45',
            moss: '#487A45', vine: '#3B5E34', iron: '#343B43', ember: '#FF9E2C', decalBg: '#464F49'
        },
        crypt_slate: {
            stone: '#68717E', trim: '#4A515E', core: '#3B414C',
            moss: '#3D6257', vine: '#354D46', iron: '#2F3640', ember: '#00E5FF', decalBg: '#414854'
        },
        sandstone_ruin: {
            stone: '#C4A87E', trim: '#947956', core: '#7C6447',
            moss: '#5C7B3E', vine: '#5A4A30', iron: '#3D3B38', ember: '#FF9E2C', decalBg: '#856B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const emberHex = resolveHex(accentColor, pal.ember);

    const breachCenterX = 0.08;
    const leftEdgeX = clamp(breachCenterX - breachWidth * 0.5, -0.44, -0.18, -0.31);
    const rightEdgeX = clamp(breachCenterX + breachWidth * 0.5, 0.28, 0.62, 0.47);
    const pierLW = leftEdgeX - (-1.0);
    const pierRW = 1.0 - rightEdgeX;
    const corniceH = 0.22;
    const dadoH = 0.46;
    const rightPierH = wallHeight * 0.66;
    const rightUpperW = Math.max(0.24, pierRW * 0.58);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        breachCenterX,
        leftEdgeX,
        rightEdgeX,
        pierLW,
        pierRW,
        pierLCenterX: -1.0 + pierLW * 0.5,
        pierRCenterX: rightEdgeX + pierRW * 0.5,
        rightPierH,
        rightUpperW,
        rightUpperCenterX: 1.0 - rightUpperW * 0.5,
        sillTopY: dadoH + 0.14,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matCore = makeMat('mat_ruin_core', 'stone_mineral', {
        color: pal.core, roughness: 0.92, metalness: 0.0, aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(22, 26, 30, 0.72)';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 44);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.lineTo(w * 0.5, h - 44);
        ctx.lineTo(w * 0.24, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(235, 224, 196, 0.42)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 68);
        ctx.lineTo(w * 0.5, h - 68);
        ctx.stroke();
    }, { size: 256, roughness: 0.86, metalness: 0.02, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_core) matByName.mat_ruin_core.color.set(p.core);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(eHex);
            setDayEmissive(matByName.mat_ruin_ember, eHex, 0.25);
            setNightEmissive(matByName.mat_ruin_ember, eHex, 1.55);
        }
    });

    // 1. Continuous 2.000m Base Plinth & Inset Dado Moldings (Flat X Mating Faces)
    const baseCoreGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const baseCore = markNamedPart(makeMesh('wall_base_core', baseCoreGeo, matStone));
    baseCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(baseCore);
    baseCoreGeo.dispose();

    const dadoTrimGeo = makeRoundedBox(L.wallW - 0.016, L.dadoH - 0.10, 0.032, 0.008, 1, L.smoothness);
    for (const [sgn, tag] of [[1, 'front'], [-1, 'back']]) {
        const dadoTrim = makeMesh(`wall_dado_trim_${tag}`, dadoTrimGeo, matTrim);
        dadoTrim.position.set(0, 0.04 + (L.dadoH - 0.10) * 0.5, sgn * (L.wallD * 0.5 + 0.012));
        animGroup.add(dadoTrim);
    }
    dadoTrimGeo.dispose();

    // 2. Intact Left Pier + Broken Cornice Stub + Pilaster + Recessed Alcove (Flat -X Mating)
    const pierLH = L.wallH - L.corniceH - L.dadoH;
    const pierLGeo = makeRoundedBox(L.pierLW, pierLH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const pierL = markNamedPart(makeMesh('wall_pier_l', pierLGeo, matStone));
    pierL.position.set(L.pierLCenterX, L.dadoH + pierLH * 0.5, 0);
    animGroup.add(pierL);
    pierLGeo.dispose();

    const corniceLW = Math.max(0.28, L.pierLW - 0.04);
    const corniceLGeo = makeRoundedBox(corniceLW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const corniceL = markNamedPart(makeMesh('wall_cornice_l', corniceLGeo, matTrim));
    corniceL.position.set(-1.0 + corniceLW * 0.5, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceL);
    corniceLGeo.dispose();

    const pilasterL = markNamedPart(makeMesh(
        'wall_pilaster_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15, pierLH - 0.06, L.wallD + 0.048, 0.012, 1, L.smoothness)),
        matTrim
    ));
    pilasterL.position.set(-0.88, L.dadoH + pierLH * 0.5, 0);
    animGroup.add(pilasterL);

    const alcoveW = Math.min(0.32, L.pierLW * 0.48);
    const alcoveH = 0.56;
    const alcoveX = clamp(L.pierLCenterX + 0.08, -0.76, L.leftEdgeX - alcoveW * 0.5 - 0.06, -0.58);
    const alcoveY = Math.min(L.wallH - 0.92, 1.38);
    const alcoveMesh = markNamedPart(makeMesh(
        'wall_alcove_l',
        makeRecessedPanel(alcoveW, alcoveH, 0.072, 0.042, 0.040, 0.008, { upAxis: '+z' }),
        matTrim
    ));
    alcoveMesh.position.set(alcoveX, alcoveY, L.wallD * 0.5 + 0.016);
    animGroup.add(alcoveMesh);

    const tabletMesh = makeMesh(
        'wall_alcove_tablet',
        makeRoundedBox(alcoveW - 0.095, alcoveH - 0.095, 0.020, 0.004, 1, L.smoothness),
        matCore
    );
    tabletMesh.position.set(alcoveX, alcoveY, L.wallD * 0.5 + 0.020);
    animGroup.add(tabletMesh);

    mountSurfaceDecal('wall_rune_crest_decal', tabletMesh, matRuneDecal, [alcoveW - 0.11, alcoveH - 0.11], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Asymmetric Stepped Right Pier + Upper Stub + Back Buttress (Flat +X Mating)
    const pierRMainH = L.rightPierH - L.dadoH;
    const pierRMainGeo = makeRoundedBox(L.pierRW, pierRMainH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const pierRMain = markNamedPart(makeMesh('wall_pier_r_main', pierRMainGeo, matStone));
    pierRMain.position.set(L.pierRCenterX, L.dadoH + pierRMainH * 0.5, 0);
    animGroup.add(pierRMain);
    pierRMainGeo.dispose();

    const pierRUpperH = L.wallH - L.corniceH - L.rightPierH;
    const pierRUpperGeo = makeRoundedBox(L.rightUpperW, pierRUpperH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const pierRUpper = markNamedPart(makeMesh('wall_pier_r_upper', pierRUpperGeo, matStone));
    pierRUpper.position.set(L.rightUpperCenterX, L.rightPierH + pierRUpperH * 0.5, 0);
    animGroup.add(pierRUpper);
    pierRUpperGeo.dispose();

    const corniceRW = Math.max(0.20, L.rightUpperW - 0.03);
    const corniceRGeo = makeRoundedBox(corniceRW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const corniceR = markNamedPart(makeMesh('wall_cornice_r', corniceRGeo, matTrim));
    corniceR.position.set(1.0 - corniceRW * 0.5, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceR);
    corniceRGeo.dispose();

    const backButtress = markNamedPart(makeMesh(
        'wall_back_buttress_r',
        bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.16, 0], [0.06, pierRMainH * 0.86], [0, pierRMainH * 0.86]], 0.16, 0.010, { axis: 'x', cornerRadius: 0.010 })),
        matTrim
    ));
    backButtress.rotation.y = Math.PI;
    backButtress.position.set(0.84, L.dadoH, -L.wallD * 0.5 + 0.02);
    animGroup.add(backButtress);

    // 4. Jagged Fractured Ashlar Blocks Along Breach Edges & Broken Sill Core
    const fracBlockGeo = makeFaceted(makeBeveledExtrude([[-0.10, -0.07], [0.11, -0.08], [0.08, 0.08], [-0.09, 0.07]], L.wallD - 0.03, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const leftFractureYs = [0.74, 1.18, 1.66, 2.14, L.wallH - 0.34];
    for (let i = 0; i < leftFractureYs.length; i++) {
        const fy = leftFractureYs[i];
        if (fy > L.wallH - 0.24) continue;
        const protrude = 0.03 + (i % 2) * 0.045;
        const blk = makeMesh(`wall_fracture_l_${i + 1}`, fracBlockGeo, i % 2 === 0 ? matStone : matTrim);
        blk.position.set(L.leftEdgeX + protrude, fy, (rand() - 0.5) * 0.016);
        blk.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10);
        blk.scale.set(0.88 + (i % 3) * 0.14, 0.92 + ((i + 1) % 2) * 0.16, 0.94);
        animGroup.add(blk);
    }

    const rightFractureSpecs = [
        [L.rightEdgeX - 0.04, 0.72, 0.95],
        [L.rightEdgeX - 0.02, 1.16, 1.05],
        [L.rightEdgeX - 0.05, Math.min(L.rightPierH - 0.12, 1.64), 0.92],
        [1.0 - L.rightUpperW - 0.03, L.rightPierH + 0.24, 0.88]
    ];
    for (let i = 0; i < rightFractureSpecs.length; i++) {
        const [fx, fy, sc] = rightFractureSpecs[i];
        const blk = makeMesh(`wall_fracture_r_${i + 1}`, fracBlockGeo, i % 2 === 0 ? matTrim : matStone);
        blk.position.set(fx, fy, (rand() - 0.5) * 0.016);
        blk.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10);
        blk.scale.set(sc, 0.96, 0.92);
        animGroup.add(blk);
    }
    fracBlockGeo.dispose();

    const sillCoreGeo = makeFaceted(makeRoundedBox(0.24, 0.16, L.wallD - 0.07, 0.014, 1, 2.4));
    for (let i = 0; i < 3; i++) {
        const u = (i - 1) * (breachWidth * 0.28);
        const cx = clamp(L.breachCenterX + u, L.leftEdgeX + 0.06, L.rightEdgeX - 0.06, L.breachCenterX);
        const hOff = i === 1 ? 0.03 : 0.07;
        const sillCore = makeMesh(`wall_breach_core_${i + 1}`, sillCoreGeo, matCore);
        sillCore.position.set(cx, L.dadoH + hOff, (rand() - 0.5) * 0.024);
        sillCore.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.14);
        animGroup.add(sillCore);
    }
    sillCoreGeo.dispose();

    // 5. Anti-Tiling Protruding Ashlar Relief Stones (Front & Back, Inboard of |x| <= 0.90)
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, L.smoothness);
    const ashlarSpecs = [
        [-0.78, 0.88, L.wallD * 0.5 + 0.008],
        [-0.56, 2.18, L.wallD * 0.5 + 0.008],
        [0.74, 1.04, L.wallD * 0.5 + 0.008],
        [-0.64, 1.48, -(L.wallD * 0.5 + 0.008)],
        [0.68, 1.38, -(L.wallD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az] = ashlarSpecs[i];
        if (ay > L.wallH - L.corniceH - 0.14) continue;
        const stone = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        stone.position.set(ax, ay, az);
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    // 6. Wall Lantern Sconce on Left Pier (Localized Night Accent <= 10%)
    const sconceX = -0.84;
    const sconceY = Math.min(L.wallH - 0.86, 1.88);
    const sconceZ = L.wallD * 0.5 + 0.02;
    const sconcePlate = markNamedPart(makeMesh('sconce_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.18, 0.03, 0.008, 1, 2.6)), matIron));
    sconcePlate.position.set(sconceX, sconceY, sconceZ);
    const sconceArm = makeStrutBetween('sconce_arm', [sconceX, sconceY, sconceZ], [sconceX, sconceY + 0.06, sconceZ + 0.13], [0.016, 0.014], matIron, { embed: 0.016, parent: animGroup });
    const lanternCage = makeMesh('sconce_lantern_cage', makeRoundedBox(0.11, 0.15, 0.11, 0.010, 1, 2.5), matIron);
    lanternCage.position.set(sconceX, sconceY + 0.14, sconceZ + 0.13);
    const lanternCap = makeMesh('sconce_lantern_cap', makeFaceted(new THREE.ConeGeometry(0.088, 0.075, 4)), matIron);
    lanternCap.rotation.y = Math.PI * 0.25;
    lanternCap.position.set(sconceX, sconceY + 0.245, sconceZ + 0.13);
    const lanternEmber = markNamedPart(makeMesh('sconce_ember_core', makeFaceted(new THREE.OctahedronGeometry(0.044, 0)), matEmber, false));
    lanternEmber.position.set(sconceX, sconceY + 0.14, sconceZ + 0.13);
    animGroup.add(sconcePlate, sconceArm, lanternCage, lanternCap, lanternEmber);

    // 7. Structural Option A: Bent Wrought-Iron Grate & Snapped Tie-Rods
    if (hasIronGrate) {
        const rBar = 0.015;
        const barCount = 3;
        for (let i = 0; i < barCount; i++) {
            const frac = (i + 1) / (barCount + 1);
            const bx = L.leftEdgeX + breachWidth * frac;
            const barH = 0.62 + (i === 1 ? 0.34 : 0.18);
            const bendX = (i - 1) * 0.075;
            const bendZ = (i % 2 === 0 ? 1 : -1) * 0.065;
            const barGeo = makeTaperedTube([
                [bx, L.dadoH - 0.04, 0],
                [bx + bendX * 0.3, L.dadoH + barH * 0.55, bendZ * 0.35],
                [bx + bendX, L.dadoH + barH, bendZ]
            ], [rBar, rBar * 0.92, rBar * 0.68], 8, 6, { capEnds: true });
            const barMesh = markNamedPart(makeMesh(`breach_iron_bar_${i + 1}`, barGeo, matIron));
            animGroup.add(barMesh);
            barGeo.dispose();
        }

        const crossY = L.dadoH + 0.44;
        makeStrutBetween('breach_iron_crossbar', [L.leftEdgeX - 0.04, crossY, 0.01], [L.rightEdgeX + 0.04, crossY - 0.05, -0.01], 0.016, matIron, { embed: 0.03, parent: animGroup });

        const upperRodY = Math.min(L.rightPierH - 0.22, 1.72);
        const snapRodGeo = makeTaperedTube([
            [L.leftEdgeX - 0.05, upperRodY, 0.02],
            [L.leftEdgeX + breachWidth * 0.26, upperRodY - 0.04, 0.04],
            [L.leftEdgeX + breachWidth * 0.42, upperRodY - 0.16, 0.07]
        ], [0.018, 0.016, 0.011], 8, 6, { capEnds: true });
        const snapRod = markNamedPart(makeMesh('breach_snapped_lintel_rod', snapRodGeo, matIron));
        animGroup.add(snapRod);
        snapRodGeo.dispose();

        const ironCollar = makeMesh('breach_iron_anchor_l', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.14, 0.12, 0.008, 1, 2.6)), matIron);
        ironCollar.position.set(L.leftEdgeX - 0.02, upperRodY, 0.02);
        animGroup.add(ironCollar);
    }

    // 8. Structural Option B: Fallen Rubble Chunks, Creeping Vines & Moss Overgrowth
    if (hasOvergrowthAndRubble) {
        const rubbleSpecs = [
            [-0.18, 0.08, 0.28, 0.24, 0.16, 0.18, 0.15, matStone],
            [0.14, 0.07, 0.32, 0.19, 0.14, 0.16, -0.35, matTrim],
            [0.36, 0.09, 0.26, 0.22, 0.18, 0.18, 0.42, matStone],
            [-0.04, 0.06, -0.29, 0.23, 0.13, 0.17, -0.22, matCore],
            [0.28, 0.08, -0.27, 0.20, 0.16, 0.17, 0.28, matStone],
            [-0.44, 0.06, 0.26, 0.16, 0.12, 0.15, -0.18, matTrim]
        ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const [rx, ry, rz, rw, rh, rd, rotY, rMat] = rubbleSpecs[i];
            const rGeo = makeFaceted(makeRoundedBox(rw, rh, rd, 0.018, 1, 2.2));
            const chunk = makeMesh(`ruin_rubble_${i + 1}`, rGeo, rMat);
            chunk.position.set(rx, ry, rz);
            chunk.rotation.set((rand() - 0.5) * 0.18, rotY, (rand() - 0.5) * 0.16);
            animGroup.add(chunk);
            rGeo.dispose();
        }

        const rVine = 0.024;
        const vineMainGeo = makeTaperedTube([
            [-0.68, 0.0, L.wallD * 0.5 + 0.02],
            [-0.58, 0.54, L.wallD * 0.5 + 0.015],
            [L.leftEdgeX - 0.08, 1.16, L.wallD * 0.5 + 0.01],
            [L.leftEdgeX + 0.03, 1.62, 0.08],
            [L.leftEdgeX - 0.06, 2.18, -0.06]
        ], [rVine, rVine * 0.88, rVine * 0.78, rVine * 0.65, rVine * 0.42], 14, 6, { capEnds: true });
        const vineMain = markNamedPart(makeMesh('ruin_vine_stem_l', vineMainGeo, matVine));
        animGroup.add(vineMain);
        vineMainGeo.dispose();

        const vineSillGeo = makeTaperedTube([
            [L.rightEdgeX + 0.12, L.rightPierH - 0.02, 0.05],
            [L.rightEdgeX + 0.02, L.rightPierH - 0.34, L.wallD * 0.5 + 0.01],
            [L.rightEdgeX - 0.04, L.dadoH + 0.16, L.wallD * 0.5 + 0.015],
            [L.breachCenterX + 0.06, L.dadoH + 0.05, 0.04]
        ], [0.020, 0.017, 0.014, 0.010], 12, 6, { capEnds: true });
        const vineSill = makeMesh('ruin_vine_stem_r', vineSillGeo, matVine);
        animGroup.add(vineSill);
        vineSillGeo.dispose();

        const mossSpecs = [
            [L.leftEdgeX - 0.04, L.dadoH + 0.08, L.wallD * 0.5 - 0.02, 0.11, 1.4, 0.55, 0.9],
            [L.rightEdgeX + 0.14, L.rightPierH + 0.01, 0.02, 0.12, 1.3, 0.48, 1.1],
            [-0.74, L.wallH - L.corniceH + 0.02, L.wallD * 0.5 - 0.03, 0.10, 1.5, 0.45, 0.8],
            [L.breachCenterX - 0.06, L.dadoH + 0.12, -0.04, 0.10, 1.2, 0.52, 0.95]
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const [mx, my, mz, rM, sx, sy, sz] = mossSpecs[i];
            const mGeo = makeSmoothBlob(rM, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 13 });
            const moss = makeMesh(`ruin_moss_patch_${i + 1}`, mGeo, matMoss);
            moss.position.set(mx, my, mz);
            animGroup.add(moss);
            mGeo.dispose();
        }

        const clumpF = makeGroundFoliageClump('ruin_fern_clump_f', matMoss, { blades: 6, width: 0.07, height: 0.24, tiltDeg: 28 });
        clumpF.position.set(-0.34, 0, 0.24);
        const clumpB = makeGroundFoliageClump('ruin_fern_clump_b', matMoss, { blades: 5, width: 0.065, height: 0.22, tiltDeg: 26 });
        clumpB.position.set(0.46, 0, -0.24);
        animGroup.add(clumpF, clumpB);
    }

    // 9. Modular 2m Snap Sockets & Open-Breach Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [alcoveX, alcoveY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([baseCore], { name: 'col_base_sill', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierL, corniceL], { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierRMain, pierRUpper, corniceR], { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}