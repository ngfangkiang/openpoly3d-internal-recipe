// Asset: stone_archway_keystone | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m modular stone archway with monumental carved keystone, radial voussoirs, and iron sconces.
// Grid-locked 2.000m seamless mating faces (flatAxes: ['x']), shared aoYRange, walkable 3-box colliders.

export const meta = {
    id: 'stone_archway_keystone',
    name: 'Stone Archway Keystone',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_archway', 'tiling_wall'],
    sceneTags: ['dungeon', 'archway', 'keystone', 'stone', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_keep', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        hasIronSconces: { type: 'boolean', group: 'structure', default: true },
        hasCrestBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Castle Keystone Arch',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, archSpan: 1.16, hasIronSconces: true, hasCrestBanner: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Arch',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, archSpan: 0.96, hasIronSconces: false, hasCrestBanner: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Keep Portal',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, archSpan: 1.28, hasIronSconces: true, hasCrestBanner: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Archway',
            values: { colorway: 'mossy_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.16, hasIronSconces: true, hasCrestBanner: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Narrow Gate',
            values: { colorway: 'mossy_crypt', accentColor: '#00E5FF', wallHeight: 3.2, archSpan: 1.04, hasIronSconces: false, hasCrestBanner: true, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_wall_2m', 'iron_portcullis_gate', 'dungeon_torch_sconce', 'carved_stone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_keep', 'mossy_crypt'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 0.96, 1.28, 1.16);
    const hasIronSconces = options.hasIronSconces !== undefined ? Boolean(options.hasIronSconces) : true;
    const hasCrestBanner = options.hasCrestBanner !== undefined ? Boolean(options.hasCrestBanner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasIronSconces, hasCrestBanner, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_granite: { stone: '#737B87', trim: '#535A66', keystone: '#9AA3B0', iron: '#353B44', brass: '#D4A24C', glow: '#FF9E2C' },
        sandstone_keep: { stone: '#C6AA82', trim: '#927958', keystone: '#DEC59E', iron: '#3A3E46', brass: '#D8A84E', glow: '#FF9E2C' },
        mossy_crypt: { stone: '#606F66', trim: '#445149', keystone: '#839489', iron: '#2F353C', brass: '#C29A4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = 2.0;
    const wallD = 0.36;
    const corniceH = 0.22;
    const spandrelTopY = wallHeight - corniceH;
    const rArch = archSpan * 0.5;
    const springY = spandrelTopY - rArch - 0.26;
    const pierW = (wallW - archSpan) * 0.5;
    const dadoH = 0.38;
    const dadoCapH = 0.07;
    const impostH = 0.11;
    const keystoneY = springY + rArch + 0.11;

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD,
        corniceH,
        spandrelTopY,
        archSpan,
        rArch,
        springY,
        pierW,
        dadoH,
        dadoCapH,
        impostH,
        keystoneY,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5)
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matKeystone = makeMat('mat_arch_keystone', 'stone_mineral', {
        color: pal.keystone, roughness: 0.80, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_keystone_sigil', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex, transparentBg: true
        });
    }, {
        size: 256, roughness: 0.52, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_keystone) matByName.mat_arch_keystone.color.set(p.keystone);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.25);
            setNightEmissive(matByName.mat_arch_glow, g, 1.45);
        }
        if (matByName.mat_keystone_sigil) {
            setDayEmissive(matByName.mat_keystone_sigil, g, 0.06);
            setNightEmissive(matByName.mat_keystone_sigil, g, 0.38);
        }
    });

    const pierGeo = makeRoundedBox(L.pierW, L.springY, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.016, L.dadoH, L.wallD + 0.056, 0.012, 2, L.smoothness);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, L.dadoCapH, L.wallD + 0.072, 0.010, 1, L.smoothness));
    const jambH = L.springY - (L.dadoH + L.dadoCapH) - L.impostH;
    const jambGeo = makeRoundedBox(0.11, jambH, L.wallD + 0.036, 0.010, 1, L.smoothness);
    const impostNeckGeo = makeRoundedBox(L.pierW - 0.018, 0.045, L.wallD + 0.054, 0.008, 1, L.smoothness);
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, L.impostH, L.wallD + 0.082, 0.012, 2, L.smoothness));

    const pierMeshes = {};
    const dadoMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.springY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;

        const dado = markNamedPart(makeMesh(`pier_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);
        dadoMeshes[tag] = dado;

        const dadoCap = makeMesh(`pier_dado_cap_${tag}`, dadoCapGeo, matKeystone);
        dadoCap.position.set(pierX, L.dadoH + L.dadoCapH * 0.5, 0);
        animGroup.add(dadoCap);

        const jamb = makeMesh(`arch_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.rArch + 0.055), L.dadoH + L.dadoCapH + jambH * 0.5, 0);
        animGroup.add(jamb);

        const impostNeck = makeMesh(`arch_impost_neck_${tag}`, impostNeckGeo, matTrim);
        impostNeck.position.set(pierX, L.springY - L.impostH - 0.0225, 0);
        animGroup.add(impostNeck);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matKeystone));
        impost.position.set(pierX, L.springY - L.impostH * 0.5, 0);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    jambGeo.dispose();
    impostNeckGeo.dispose();
    impostGeo.dispose();

    const spandrelPts = [[-1.0, L.springY], [-L.rArch, L.springY]];
    const archSteps = 16;
    for (let i = 1; i < archSteps; i++) {
        const ang = Math.PI - (i / archSteps) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([L.rArch, L.springY], [1.0, L.springY], [1.0, L.spandrelTopY], [-1.0, L.spandrelTopY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0, { axis: 'z', bevelDepth: 0 });
    const spandrel = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const copingY = L.wallH + 0.022;
    const copingF = makeMesh('cornice_coping_f', makeRoundedBox(1.94, 0.044, 0.072, 0.010, 1, L.smoothness), matKeystone);
    copingF.position.set(0, copingY, L.wallD * 0.5 + 0.012);
    const copingB = makeMesh('cornice_coping_b', makeRoundedBox(1.94, 0.044, 0.072, 0.010, 1, L.smoothness), matKeystone);
    copingB.position.set(0, copingY, -(L.wallD * 0.5 + 0.012));
    const copingMid = makeMesh('cornice_capstone_c', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.056, L.wallD + 0.02, 0.012, 1, L.smoothness)), matKeystone);
    copingMid.position.set(0, L.wallH + 0.028, 0);
    animGroup.add(copingF, copingB, copingMid);

    const rInnerV = L.rArch - 0.008;
    const rOuterV = L.rArch + 0.175;
    const keystoneHalfAng = 0.21;
    const sideVCount = 4;
    const sideArcSpan = (Math.PI * 0.5 - keystoneHalfAng) / sideVCount;
    let vIdx = 0;
    for (const sgn of [-1, 1]) {
        for (let i = 0; i < sideVCount; i++) {
            vIdx++;
            const a0 = sgn > 0
                ? (i * sideArcSpan + 0.014)
                : (Math.PI - (i + 1) * sideArcSpan + 0.014);
            const a1 = sgn > 0
                ? ((i + 1) * sideArcSpan - 0.014)
                : (Math.PI - i * sideArcSpan - 0.014);
            const rJitter = (rand() - 0.5) * 0.014;
            const dJitter = (rand() - 0.5) * 0.014;
            const vPts = [
                [Math.cos(a0) * rInnerV, L.springY + Math.sin(a0) * rInnerV],
                [Math.cos(a1) * rInnerV, L.springY + Math.sin(a1) * rInnerV],
                [Math.cos(a1) * (rOuterV + rJitter), L.springY + Math.sin(a1) * (rOuterV + rJitter)],
                [Math.cos(a0) * (rOuterV + rJitter), L.springY + Math.sin(a0) * (rOuterV + rJitter)]
            ];
            const vGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vPts, L.wallD + 0.056 + dJitter, 0.009, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
            const vMesh = makeMesh(`arch_voussoir_${vIdx}`, vGeo, i % 2 === 0 ? matKeystone : matTrim);
            animGroup.add(vMesh);
            vGeo.dispose();
        }
    }

    const ksBotY = L.springY + rInnerV - 0.032;
    const ksTopY = L.spandrelTopY - 0.012;
    const ksHalfBot = Math.sin(keystoneHalfAng) * rInnerV + 0.012;
    const ksHalfTop = Math.sin(keystoneHalfAng) * (rOuterV + 0.09) + 0.058;
    const ksGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-ksHalfBot, ksBotY],
        [ksHalfBot, ksBotY],
        [ksHalfTop, ksTopY],
        [-ksHalfTop, ksTopY]
    ], L.wallD + 0.104, 0.012, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));
    const keystoneCore = markNamedPart(makeMesh('arch_keystone_core', ksGeo, matKeystone));
    animGroup.add(keystoneCore);
    ksGeo.dispose();

    const ksCrownH = 0.072;
    const keystoneCrown = markNamedPart(makeMesh(
        'arch_keystone_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(ksHalfTop * 2.18, ksCrownH, L.wallD + 0.132, 0.012, 2, L.smoothness)),
        matTrim
    ));
    keystoneCrown.position.set(0, ksTopY - ksCrownH * 0.28, 0);
    animGroup.add(keystoneCrown);

    const bossY = (ksBotY + ksTopY) * 0.485;
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.21, 0.028, 0.009, 2, L.smoothness));
    const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    for (const sgn of [1, -1]) {
        const fTag = sgn > 0 ? 'f' : 'b';
        const boss = markNamedPart(makeMesh(`arch_keystone_boss_${fTag}`, bossGeo, matTrim));
        boss.position.set(0, bossY, sgn * (L.wallD * 0.5 + 0.062));
        animGroup.add(boss);

        mountSurfaceDecal(`keystone_sigil_${fTag}`, boss, matSigil, [0.145, 0.165], {
            face: sgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const rune = markNamedPart(makeMesh(`keystone_rune_${fTag}`, runeGeo, matGlow, false));
        rune.scale.set(0.82, 1.35, 0.55);
        rune.position.set(0, ksTopY - ksCrownH * 0.28, sgn * (L.wallD * 0.5 + 0.074));
        animGroup.add(rune);
    }
    bossGeo.dispose();
    runeGeo.dispose();

    const ashlarSpecs = [
        [-0.82, L.dadoH + 0.34, 1, 0.22, 0.13],
        [0.80, L.dadoH + 0.62, 1, 0.24, 0.12],
        [-0.78, L.springY - 0.36, 1, 0.20, 0.14],
        [0.82, L.spandrelTopY - 0.18, 1, 0.24, 0.11],
        [-0.81, L.spandrelTopY - 0.22, -1, 0.22, 0.12],
        [0.79, L.dadoH + 0.44, -1, 0.24, 0.13],
        [-0.79, L.dadoH + 0.86, -1, 0.21, 0.12],
        [0.81, L.springY - 0.34, -1, 0.20, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn, aw, ah] = ashlarSpecs[i];
        const aDepth = 0.022 + rand() * 0.008;
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, aDepth, 0.007, 1, L.smoothness), i % 2 === 0 ? matTrim : matKeystone);
        ashlar.position.set(ax, ay, azSgn * (L.wallD * 0.5 + aDepth * 0.38));
        ashlar.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(ashlar);
    }

    if (hasCrestBanner) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(ksHalfTop * 2.26, 0.036, L.wallD + 0.144, 0.008, 1, 2.6));
        const claspTop = markNamedPart(makeMesh('keystone_iron_clasp_top', claspGeo, matIron));
        claspTop.position.set(0, ksTopY - ksCrownH * 0.62, 0);
        animGroup.add(claspTop);
        claspGeo.dispose();

        const botClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(ksHalfBot * 2.24, 0.032, L.wallD + 0.122, 0.007, 1, 2.6));
        const claspBot = makeMesh('keystone_iron_clasp_bot', botClaspGeo, matIron);
        claspBot.position.set(0, ksBotY + 0.045, 0);
        animGroup.add(claspBot);
        botClaspGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.018, 8);
        studGeo.rotateX(Math.PI * 0.5);
        let studIdx = 0;
        for (const zSgn of [1, -1]) {
            for (const xSgn of [-1, 1]) {
                studIdx++;
                const stud = makeMesh(`keystone_brass_stud_${studIdx}`, studGeo, matBrass);
                stud.position.set(xSgn * (ksHalfTop * 0.82), ksTopY - ksCrownH * 0.62, zSgn * (L.wallD * 0.5 + 0.075));
                animGroup.add(stud);
            }
        }
        studGeo.dispose();

        const dentilGeo = makeRoundedBox(0.11, 0.075, 0.064, 0.008, 1, L.smoothness);
        const dentilXs = [-0.82, -0.52, 0.52, 0.82];
        let dIdx = 0;
        for (const zSgn of [1, -1]) {
            for (const dx of dentilXs) {
                dIdx++;
                const dentil = makeMesh(`cornice_dentil_${dIdx}`, dentilGeo, matKeystone);
                dentil.position.set(dx, L.spandrelTopY - 0.036, zSgn * (L.wallD * 0.5 + 0.024));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    }

    if (hasIronSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.22, 0.028, 0.009, 1, 2.6));
        const armGeo = makeRoundedBox(0.038, 0.038, 0.14, 0.008, 1, 2.6);
        const bowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, 0.11, 0.012, 1, 2.5));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        const sconceX = Math.min(0.84, L.rArch + L.pierW * 0.54);
        const sconceY = Math.max(L.dadoH + 0.68, L.springY - 0.34);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceX;
            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sconceY, L.wallD * 0.5 + 0.012);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sconceY - 0.02, L.wallD * 0.5 + 0.075);

            const bowl = makeMesh(`sconce_bowl_${tag}`, bowlGeo, matBrass);
            bowl.position.set(sx, sconceY + 0.022, L.wallD * 0.5 + 0.13);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matGlow, false));
            flame.scale.set(0.85, 1.38, 0.85);
            flame.position.set(sx, sconceY + 0.105, L.wallD * 0.5 + 0.13);

            animGroup.add(plate, arm, bowl, flame);
        }
        plateGeo.dispose();
        armGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([pierMeshes.l, dadoMeshes.l], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierMeshes.r, dadoMeshes.r], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrel, cornice, keystoneCore], { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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