// Asset: modular_gate_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular arched gateway with articulated double oak-and-iron gates,
// 3-tier masonry relief, heraldic keystone decal, and selectable top trims.

export const meta = {
    id: 'modular_gate_arch',
    name: 'Modular Gate Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['modular', 'gate', 'arch', 'wall', 'courtyard', 'fortress', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'citadel_limestone', options: ['citadel_limestone', 'iron_fortress', 'courtyard_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'cornice', 'gabled'] },
        hasLanternSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Citadel Battlement Gate',
            values: { colorway: 'citadel_limestone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasLanternSconces: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Cornice Arch',
            values: { colorway: 'citadel_limestone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'cornice', hasLanternSconces: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Gabled Courtyard',
            values: { colorway: 'courtyard_sandstone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'gabled', hasLanternSconces: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Fortress',
            values: { colorway: 'iron_fortress', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'cornice', hasLanternSconces: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Battlement Open',
            values: { colorway: 'courtyard_sandstone', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'battlement', hasLanternSconces: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_straight_wall', 'modular_corner_pillar', 'modular_window_wall', 'modular_stair_landing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['citadel_limestone', 'iron_fortress', 'courtyard_sandstone'], 'citadel_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'cornice', 'gabled'], 'battlement');
    const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        citadel_limestone: {
            stone: '#9AA1AA', trim: '#6B7380', wood: '#7A502E', iron: '#353C45',
            brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#3A4556'
        },
        iron_fortress: {
            stone: '#5E6673', trim: '#414752', wood: '#573822', iron: '#2C313A',
            brass: '#C49444', flame: '#FF9E2C', crestBg: '#2A303B'
        },
        courtyard_sandstone: {
            stone: '#C8AE86', trim: '#927957', wood: '#6E4726', iron: '#3A3E46',
            brass: '#D8A84E', flame: '#FF9E2C', crestBg: '#5C442B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.citadel_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const topBonusH = topTrimStyle === 'battlement' ? 0.28 : (topTrimStyle === 'gabled' ? 0.42 : 0.0);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        totalH: wallHeight + topBonusH,
        wallD: 0.36,
        dadoH: 0.46,
        corniceH: 0.20,
        archW: 1.16,
        rArch: 0.58,
        springY: 1.48,
        archCrownY: 2.06,
        pierW: 0.42,
        thresholdH: 0.036,
        gateHingeZ: 0.11,
        leafThick: 0.052,
        leafGapCenter: 0.012,
        leafGapJamb: 0.022
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: flameHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.42, metalness: 0.25, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.citadel_limestone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_flame) {
            matByName.mat_gate_flame.color.set(f);
            setDayEmissive(matByName.mat_gate_flame, f, 0.35);
            setNightEmissive(matByName.mat_gate_flame, f, 1.65);
        }
    });

    const bodyTopY = L.wallH - L.corniceH;

    // 1. Structural Piers (flush x = ±1.000 m with flatAxes: ['x'] for seamless 2m tiling)
    const pierGeo = makeRoundedBox(L.pierW, bodyTopY, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.springY - L.thresholdH, L.wallD + 0.048, 0.012, 1, 2.6));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.09, L.wallD + 0.072, 0.012, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, bodyTopY * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`arch_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - (L.pierW - 0.012) * 0.5 - 0.006), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.rArch + 0.055), L.thresholdH + (L.springY - L.thresholdH) * 0.5, 0);
        animGroup.add(jamb);

        const impost = makeMesh(`arch_impost_${tag}`, impostGeo, matTrim);
        impost.position.set(sgn * (L.rArch + 0.07), L.springY + 0.045, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    impostGeo.dispose();

    // 2. Threshold Sill
    const threshold = markNamedPart(makeMesh('arch_threshold', makeRoundedBox(L.archW, L.thresholdH, L.wallD + 0.05, 0.008, 1, 2.5), matTrim));
    threshold.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(threshold);

    // 3. Arched Spandrel Header (inset 0.016m in Z to avoid coplanar Z-fighting with piers)
    const archSegs = 18;
    const spandrelPts = [[-L.rArch, bodyTopY], [L.rArch, bodyTopY], [L.rArch, L.springY]];
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([-L.rArch, L.springY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.018, 0.006, { axis: 'z', bevelSegments: 1 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, 0, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // 4. Sculpted Archivolt Voussoirs & Crown Keystone (visible on both front and back)
    const voussoirCount = 9;
    const rArchIn = L.rArch - 0.012;
    const rArchOut = L.rArch + 0.115;
    for (let i = 0; i < voussoirCount; i++) {
        if (i === 4) continue;
        const a0 = (i / voussoirCount) * Math.PI + 0.018;
        const a1 = ((i + 1) / voussoirCount) * Math.PI - 0.018;
        const vPts = [
            [Math.cos(a0) * rArchIn, L.springY + Math.sin(a0) * rArchIn],
            [Math.cos(a0) * rArchOut, L.springY + Math.sin(a0) * rArchOut],
            [Math.cos(a1) * rArchOut, L.springY + Math.sin(a1) * rArchOut],
            [Math.cos(a1) * rArchIn, L.springY + Math.sin(a1) * rArchIn]
        ];
        const vDepth = L.wallD + 0.048 + (i % 2 === 0 ? 0.012 : 0.0);
        const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, vDepth, 0.008, { axis: 'z', bevelSegments: 1 }));
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, vGeo, matTrim);
        animGroup.add(vMesh);
        vGeo.dispose();
    }

    const keystonePts = [[-0.135, 0.16], [0.135, 0.16], [0.088, -0.14], [-0.088, -0.14]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.092, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archCrownY + 0.055, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const crestPlaque = makeMesh('arch_crest_plaque', makeRoundedBox(0.20, 0.22, 0.022, 0.008, 1, 2.5), matBrass);
    crestPlaque.position.set(0, L.archCrownY + 0.06, L.wallD * 0.5 + 0.052);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('arch_crest_emblem', crestPlaque, matCrestDecal, [0.16, 0.18], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Anti-Tiling Protruding Ashlar Relief Blocks (Front & Back, strictly inboard of |x| <= 0.88 m)
    const ashlarSpecs = [
        [-0.80, 0.86, L.wallD * 0.5 + 0.009, 0.22, 0.13],
        [0.78, 1.24, L.wallD * 0.5 + 0.010, 0.24, 0.14],
        [-0.76, 1.88, L.wallD * 0.5 + 0.009, 0.22, 0.13],
        [0.80, 2.18, L.wallD * 0.5 + 0.009, 0.20, 0.12],
        [-0.78, 1.04, -L.wallD * 0.5 - 0.009, 0.24, 0.14],
        [0.76, 1.72, -L.wallD * 0.5 - 0.010, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ay + ah * 0.5 > bodyTopY - 0.06) continue;
        const aGeo = makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.5);
        const ashlar = makeMesh(`arch_ashlar_${i + 1}`, aGeo, matTrim);
        ashlar.position.set(ax, ay, az);
        ashlar.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(ashlar);
        aGeo.dispose();
    }

    // 6. Cornice & Selectable Top Trim Structure (|x| <= 1.000 m locked)
    const cornice = markNamedPart(makeMesh(
        'arch_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, L.wallD + 0.04, 0.014, 1, 2.5));
        const merlonCapGeo = makeRoundedBox(0.50, 0.048, L.wallD + 0.072, 0.010, 1, 2.5);
        for (const [idx, mx] of [[-0.68, -0.68], [0, 0], [0.68, 0.68]].entries()) {
            const m = makeMesh(`arch_merlon_${idx + 1}`, merlonGeo, matStone);
            m.position.set(mx[0], L.wallH + 0.12, 0);
            const cap = makeMesh(`arch_merlon_cap_${idx + 1}`, merlonCapGeo, matTrim);
            cap.position.set(mx[0], L.wallH + 0.24 + 0.02, 0);
            animGroup.add(m, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const parapetWalk = makeMesh('arch_parapet_ledge', makeRoundedBox(L.wallW - 0.016, 0.07, 0.14, 0.010, 1, 2.5), matTrim);
        parapetWalk.position.set(0, L.wallH - L.corniceH - 0.04, -L.wallD * 0.5 - 0.05);
        animGroup.add(parapetWalk);
    } else if (topTrimStyle === 'cornice') {
        const capSlab = makeMesh('arch_cornice_cap', makeRoundedBox(L.wallW - 0.008, 0.064, L.wallD + 0.12, 0.012, 1, 2.5), matStone);
        capSlab.position.set(0, L.wallH - 0.02, 0);
        animGroup.add(capSlab);

        const dentilGeo = makeRoundedBox(0.11, 0.068, L.wallD + 0.10, 0.008, 1, 2.5);
        for (let i = 0; i < 7; i++) {
            const dx = -0.81 + i * 0.27;
            const d = makeMesh(`arch_dentil_${i + 1}`, dentilGeo, matTrim);
            d.position.set(dx, L.wallH - L.corniceH - 0.034, 0);
            animGroup.add(d);
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'gabled') {
        const gablePts = [[-0.86, 0], [0.86, 0], [0, 0.40]];
        const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, L.wallD + 0.036, 0.012, { axis: 'z', cornerRadius: 0.012 }));
        const gable = markNamedPart(makeMesh('arch_pediment_gable', gableGeo, matStone));
        gable.position.set(0, L.wallH, 0);
        animGroup.add(gable);
        gableGeo.dispose();

        const bossGeo = makeLatheProfile([[0, -0.02], [0.095, -0.02], [0.105, 0.015], [0.06, 0.045], [0, 0.052]], 16);
        bossGeo.rotateX(Math.PI * 0.5);
        const bossF = makeMesh('arch_gable_boss_f', bossGeo, matBrass);
        bossF.position.set(0, L.wallH + 0.15, L.wallD * 0.5 + 0.022);
        const bossB = makeMesh('arch_gable_boss_b', bossGeo, matBrass);
        bossB.position.set(0, L.wallH + 0.15, -L.wallD * 0.5 - 0.022);
        bossB.rotation.y = Math.PI;
        animGroup.add(bossF, bossB);
        bossGeo.dispose();
    }

    // 7. Double Articulated Oak & Wrought-Iron Arch Gates (hinge_mechanism)
    const leafW = L.rArch - L.leafGapJamb - L.leafGapCenter * 0.5;
    const lowerPanelH = 0.96;
    const gateBotY = L.thresholdH + 0.012;
    const doorOffsets = {};

    for (const sgn of [-1, 1]) {
        const isLeft = sgn < 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotX = sgn * (L.rArch - L.leafGapJamb);
        const dirIn = -sgn; // +1 for left leaf extending right, -1 for right leaf extending left
        const pivotName = `door_${tag}_pivot`;

        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, 0, L.gateHingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const openAngle = isLeft ? -openAmount * 1.48 : openAmount * 1.48;
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngle, 0] });
        doorOffsets[tag] = doorOff;

        // Lower solid oak door panel
        const panelMesh = markNamedPart(makeMesh(
            `gate_leaf_panel_${tag}`,
            makeRoundedBox(leafW, lowerPanelH, L.leafThick, 0.009, 1, 2.5),
            matWood
        ));
        panelMesh.position.set(dirIn * leafW * 0.5, gateBotY + lowerPanelH * 0.5, 0);
        doorOff.add(panelMesh);

        // Vertical outer & inner iron frame stiles
        const outerStileH = L.springY - gateBotY;
        const outerStile = makeMesh(`gate_stile_outer_${tag}`, makeRoundedBox(0.044, outerStileH, L.leafThick + 0.014, 0.007, 1, 2.6), matIron);
        outerStile.position.set(dirIn * 0.022, gateBotY + outerStileH * 0.5, 0);
        doorOff.add(outerStile);

        const innerStileH = L.archCrownY - 0.032 - gateBotY;
        const innerStile = makeMesh(`gate_stile_inner_${tag}`, makeRoundedBox(0.042, innerStileH, L.leafThick + 0.014, 0.007, 1, 2.6), matIron);
        innerStile.position.set(dirIn * (leafW - 0.021), gateBotY + innerStileH * 0.5, 0);
        doorOff.add(innerStile);

        // Horizontal iron reinforcement straps on lower oak panel
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.02, 0.062, L.leafThick + 0.022, 0.006, 1, 2.6));
        for (const [si, sy] of [[1, gateBotY + 0.18], [2, gateBotY + lowerPanelH - 0.04]]) {
            const strap = makeMesh(`gate_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(dirIn * leafW * 0.5, sy, 0);
            doorOff.add(strap);
        }
        strapGeo.dispose();

        // Upper curved iron arch rail matching the semicircular stone arch
        const railSegs = 9;
        const railOuterR = L.rArch - 0.024;
        const railInnerR = railOuterR - 0.042;
        const railPts = [];
        for (let i = 0; i <= railSegs; i++) {
            const u = i / railSegs;
            const ang = isLeft ? (Math.PI - u * Math.PI * 0.48) : (u * Math.PI * 0.48);
            const wx = Math.cos(ang) * railOuterR;
            const wy = L.springY + Math.sin(ang) * railOuterR;
            railPts.push([wx - pivotX, wy]);
        }
        for (let i = railSegs; i >= 0; i--) {
            const u = i / railSegs;
            const ang = isLeft ? (Math.PI - u * Math.PI * 0.48) : (u * Math.PI * 0.48);
            const wx = Math.cos(ang) * railInnerR;
            const wy = L.springY + Math.sin(ang) * railInnerR;
            railPts.push([wx - pivotX, wy]);
        }
        const archRailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, L.leafThick + 0.012, 0.005, { axis: 'z', bevelSegments: 1 }));
        const archRail = makeMesh(`gate_arch_rail_${tag}`, archRailGeo, matIron);
        doorOff.add(archRail);
        archRailGeo.dispose();

        // Open wrought-iron upper grille bars (lets light & sightlines through)
        const barCount = 3;
        for (let b = 1; b <= barCount; b++) {
            const localX = dirIn * (leafW * (b / (barCount + 1)));
            const worldX = pivotX + localX;
            const maxBarY = L.springY + Math.sqrt(Math.max(0.01, railInnerR * railInnerR - worldX * worldX)) + 0.015;
            const barBotY = gateBotY + lowerPanelH - 0.02;
            const barH = maxBarY - barBotY;
            const barGeo = makeRoundedBox(0.022, barH, 0.024, 0.005, 1, 2.5);
            const bar = makeMesh(`gate_grille_bar_${tag}_${b}`, barGeo, matIron);
            bar.position.set(localX, barBotY + barH * 0.5, 0);
            doorOff.add(bar);
            barGeo.dispose();
        }

        // Cross transom bar inside upper grille
        const midRail = makeMesh(`gate_mid_rail_${tag}`, makeRoundedBox(leafW - 0.03, 0.028, 0.032, 0.005, 1, 2.5), matIron);
        midRail.position.set(dirIn * leafW * 0.5, L.springY - 0.04, 0);
        doorOff.add(midRail);

        // Front & Back Brass Ring Knockers
        const rRing = 0.048;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 12);
        const bossRingGeo = new THREE.CylinderGeometry(0.026, 0.028, 0.018, 8);
        bossRingGeo.rotateX(Math.PI * 0.5);
        for (const zSgn of [-1, 1]) {
            const faceTag = zSgn > 0 ? 'f' : 'b';
            const hx = dirIn * (leafW - 0.11);
            const hy = gateBotY + lowerPanelH * 0.66;
            const boss = makeMesh(`gate_knocker_boss_${tag}_${faceTag}`, bossRingGeo, matBrass);
            boss.position.set(hx, hy + 0.03, zSgn * (L.leafThick * 0.5 + 0.008));
            const ring = makeMesh(`gate_knocker_ring_${tag}_${faceTag}`, ringGeo, matBrass);
            ring.position.set(hx, hy - 0.01, zSgn * (L.leafThick * 0.5 + 0.018));
            doorOff.add(boss, ring);
        }
        ringGeo.dispose();
        bossRingGeo.dispose();

        // Pintle Hinge Knuckles bridging stone jamb to gate leaf
        const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.075, 8);
        for (const [ki, ky] of [[1, gateBotY + 0.22], [2, L.springY - 0.18]]) {
            const knuckle = makeMesh(`gate_hinge_knuckle_${tag}_${ki}`, knuckleGeo, matIron);
            knuckle.position.set(pivotX - dirIn * 0.018, ky, L.gateHingeZ);
            animGroup.add(knuckle);
        }
        knuckleGeo.dispose();
    }

    // 8. Wall Lantern Sconces (Front) & Rear Banner Rings (Back 3/4 Polish)
    if (hasLanternSconces) {
        const cageGeo = makeRoundedBox(0.11, 0.18, 0.11, 0.012, 1, 2.5);
        const capGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.068, 0.045], [0.016, 0.085], [0, 0.095]], 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const sx = sgn * 0.78;
            const sy = 1.72;
            const sz = L.wallD * 0.5;

            const wallPlate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.08, 0.22, 0.024, 0.008, 1, 2.5), matIron);
            wallPlate.position.set(sx, sy, sz + 0.008);
            const arm = makeMesh(`sconce_arm_${tag}`, makeRoundedBox(0.032, 0.034, 0.15, 0.006, 1, 2.5), matIron);
            arm.position.set(sx, sy + 0.06, sz + 0.075);
            const lanternGlass = makeMesh(`sconce_glass_${tag}`, cageGeo, matGlass, false);
            lanternGlass.position.set(sx, sy - 0.04, sz + 0.13);
            const lanternCap = makeMesh(`sconce_cap_${tag}`, capGeo, matIron);
            lanternCap.position.set(sx, sy + 0.05, sz + 0.13);
            const lanternCore = makeMesh(`sconce_core_${tag}`, flameGeo, matFlame, false);
            lanternCore.position.set(sx, sy - 0.04, sz + 0.13);
            animGroup.add(wallPlate, arm, lanternGlass, lanternCap, lanternCore);
        }
        cageGeo.dispose();
        capGeo.dispose();
        flameGeo.dispose();
    }

    const rearRingGeo = new THREE.TorusGeometry(0.048, 0.010, 6, 12);
    const rearPlateGeo = makeRoundedBox(0.075, 0.075, 0.022, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const rx = sgn * 0.78;
        const rPlate = makeMesh(`rear_tie_plate_${tag}`, rearPlateGeo, matIron);
        rPlate.position.set(rx, 1.38, -L.wallD * 0.5 - 0.008);
        const rRing = makeMesh(`rear_tie_ring_${tag}`, rearRingGeo, matIron);
        rRing.position.set(rx, 1.34, -L.wallD * 0.5 - 0.026);
        animGroup.add(rPlate, rRing);
    }
    rearRingGeo.dispose();
    rearPlateGeo.dispose();

    // 9. Sockets & Pass-Through Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.pierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    const headerColH = L.totalH - L.archCrownY;
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup,
        center: [0, L.archCrownY + headerColH * 0.5, 0],
        halfExtents: [L.archW * 0.5, headerColH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addAutoCollider(doorOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorOffsets.l, layer: 'architecture' });
    addAutoCollider(doorOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorOffsets.r, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}