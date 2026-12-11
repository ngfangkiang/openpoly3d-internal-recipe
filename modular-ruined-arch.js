// Asset: modular_ruined_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.0m Grid-Locked Ruined Stone Archway

export const meta = {
    id: 'modular_ruined_arch',
    name: 'Modular Ruined Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['dungeon', 'ruin', 'arch', 'modular', 'stone', 'moss', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'crypt_slate', 'sandstone_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ruinState: { type: 'select', group: 'structure', default: 'weathered', options: ['weathered', 'breached', 'overgrown'] },
        hasIronBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Weathered Ruin Arch', values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, ruinState: 'weathered', hasIronBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Breached Crypt', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, ruinState: 'breached', hasIronBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Arch', values: { colorway: 'sandstone_ruin', accentColor: '', wallHeight: 3.4, ruinState: 'weathered', hasIronBrazier: true, nightMode: false } },
        night_or_state: { label: 'Overgrown Night Shrine', values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, ruinState: 'overgrown', hasIronBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Breached Torch Arch', values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', wallHeight: 3.2, ruinState: 'breached', hasIronBrazier: true, nightMode: false } }
    },
    relatedAssets: ['modular_ruined_wall', 'modular_broken_pillar', 'dungeon_stone_rubble', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'crypt_slate', 'sandstone_ruin'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ruinState = pick(options.ruinState, ['weathered', 'breached', 'overgrown'], 'weathered');
    const hasIronBrazier = options.hasIronBrazier !== undefined ? Boolean(options.hasIronBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ruinState, hasIronBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_ruin: { stone: '#6A756E', trim: '#4C5650', dark: '#3B443E', moss: '#4A7C44', wood: '#6E4C2E', iron: '#343B44', ember: '#FF9E2C' },
        crypt_slate: { stone: '#68717E', trim: '#4B5260', dark: '#373D47', moss: '#3B6352', wood: '#583B26', iron: '#2F353E', ember: '#00E5FF' },
        sandstone_ruin: { stone: '#C2A67C', trim: '#947B58', dark: '#6E5A40', moss: '#657D44', wood: '#78502C', iron: '#3C3A36', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        archSpan: 1.12,
        rArch: 0.56,
        pierW: 0.44,
        springY: 1.54,
        crownY: 2.10,
        topWallY: wallHeight - 0.22,
        breachRightY: Math.min(wallHeight - 0.54, 2.08),
        trimMaxX: 0.994
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_ruin_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_ruin_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('decal_keystone_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: '#1E242B', accentColor: emberHex, transparentBg: true
        });
        ctx2d.strokeStyle = emberHex;
        ctx2d.lineWidth = Math.max(4, w * 0.032);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.72, metalness: 0.08,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_dark) matByName.mat_ruin_dark.color.set(p.dark);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_wood) matByName.mat_ruin_wood.color.set(p.wood);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(eHex);
            setDayEmissive(matByName.mat_ruin_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_ruin_ember, eHex, 1.55);
        }
        if (matByName.decal_keystone_rune) {
            setDayEmissive(matByName.decal_keystone_rune, eHex, 0.15);
            setNightEmissive(matByName.decal_keystone_rune, eHex, 1.25);
        }
    });

    // Primary mating piers: flat at x = ±1.000 m for seamless 2.0m grid tiling
    const leftPierH = L.topWallY;
    const rightPierH = ruinState === 'breached' ? L.breachRightY : L.topWallY;
    const pierCenterX = L.wallW * 0.5 - L.pierW * 0.5;

    const pierL = markNamedPart(makeMesh('arch_pier_l',
        makeRoundedBox(L.pierW, leftPierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    pierL.position.set(-pierCenterX, leftPierH * 0.5, 0);
    animGroup.add(pierL);

    const pierR = markNamedPart(makeMesh('arch_pier_r',
        makeRoundedBox(L.pierW, rightPierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    pierR.position.set(pierCenterX, rightPierH * 0.5, 0);
    animGroup.add(pierR);

    // Stepped dado plinths & inner pilasters (inset within |x| <= 0.994 m)
    const dadoW = L.pierW - 0.010;
    const dadoCenterX = L.trimMaxX - dadoW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dado = markNamedPart(makeMesh(`arch_dado_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.056, 0.014, 2, 2.5)), matTrim));
        dado.position.set(sgn * dadoCenterX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterH = L.springY - L.dadoH;
        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13, pilasterH, L.wallD + 0.044, 0.012, 1, 2.5)), matTrim));
        pilaster.position.set(sgn * (L.rArch + 0.068), L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const impostW = L.pierW - 0.014;
        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(impostW, 0.12, L.wallD + 0.088, 0.014, 2, 2.4)), matTrim));
        impost.position.set(sgn * (L.trimMaxX - impostW * 0.5), L.springY + 0.04, 0);
        animGroup.add(impost);
    }

    // Extruded arch spandrels between piers (recessed 16mm in Z for crisp architectural reveal)
    const arcSteps = 10;
    const spandrelD = L.wallD - 0.016;
    const leftSpandrelPts = [[-L.rArch, L.topWallY], [0.0, L.topWallY]];
    for (let i = 0; i <= arcSteps; i++) {
        const a = Math.PI * 0.5 + (i / arcSteps) * (Math.PI * 0.5);
        leftSpandrelPts.push([Math.cos(a) * L.rArch, L.springY + Math.sin(a) * L.rArch]);
    }
    const spandrelLGeo = makeBeveledExtrude(leftSpandrelPts, spandrelD, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrelL = markNamedPart(makeMesh('arch_spandrel_l', spandrelLGeo, matStone));
    animGroup.add(spandrelL);
    spandrelLGeo.dispose();

    if (ruinState !== 'breached') {
        const rightSpandrelPts = [[0.0, L.topWallY], [L.rArch, L.topWallY]];
        for (let i = 0; i <= arcSteps; i++) {
            const a = (i / arcSteps) * (Math.PI * 0.5);
            rightSpandrelPts.push([Math.cos(a) * L.rArch, L.springY + Math.sin(a) * L.rArch]);
        }
        const spandrelRGeo = makeBeveledExtrude(rightSpandrelPts, spandrelD, 0.008, { axis: 'z', bevelSegments: 1 });
        const spandrelR = markNamedPart(makeMesh('arch_spandrel_r', spandrelRGeo, matStone));
        animGroup.add(spandrelR);
        spandrelRGeo.dispose();
    } else {
        // Jagged fractured right shoulder stub in breached state
        const stubPts = [[L.rArch, L.breachRightY], [L.rArch * 0.42, L.breachRightY - 0.14], [L.rArch * 0.54, L.springY + L.rArch * 0.84]];
        for (let i = 4; i >= 0; i--) {
            const a = (i / arcSteps) * (Math.PI * 0.5);
            stubPts.push([Math.cos(a) * L.rArch, L.springY + Math.sin(a) * L.rArch]);
        }
        const stubGeo = makeBeveledExtrude(stubPts, spandrelD, 0.008, { axis: 'z', bevelSegments: 1 });
        const stubR = markNamedPart(makeMesh('arch_spandrel_breach_r', stubGeo, matStone));
        animGroup.add(stubR);
        stubGeo.dispose();
    }

    // Sculpted stone voussoirs framing the semicircular arch
    const voussoirCount = 9;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.21, L.wallD + 0.048, 0.012, 1, 2.4));
    for (let i = 0; i < voussoirCount; i++) {
        if (i === 4) continue; // Center reserved for hero keystone
        if (ruinState === 'breached' && (i === 5 || i === 6)) continue;
        const t = (i + 0.5) / voussoirCount;
        const ang = Math.PI * (1.0 - t);
        const rMid = L.rArch + 0.075;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matTrim : matStone);
        vMesh.position.set(Math.cos(ang) * rMid, L.springY + Math.sin(ang) * rMid, (rand() - 0.5) * 0.008);
        vMesh.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03, ang - Math.PI * 0.5);
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    // Hero keystone with carved rune decal
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.16], [0.12, 0.16], [0.082, -0.15], [-0.082, -0.15]],
        L.wallD + 0.092, 0.014, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.crownY + 0.04, 0);
    if (ruinState === 'breached') keystone.rotation.z = 0.06;
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_rune_decal', keystone, matRuneDecal, [0.15, 0.20], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Weathered top cornice blocks & coping stones (inset within |x| <= 0.994 m)
    const corniceL = markNamedPart(makeMesh('arch_cornice_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, L.corniceH, L.wallD + 0.076, 0.016, 2, 2.5)), matTrim));
    corniceL.position.set(-0.534, L.topWallY + L.corniceH * 0.5, 0);
    animGroup.add(corniceL);

    const copingL = makeMesh('arch_coping_top_l',
        makeRoundedBox(0.56, 0.07, L.wallD + 0.02, 0.010, 1, 2.4), matDarkStone);
    copingL.position.set(-0.68, L.wallH + 0.022, 0);
    copingL.rotation.z = 0.018;
    animGroup.add(copingL);

    if (ruinState !== 'breached') {
        const corniceR = markNamedPart(makeMesh('arch_cornice_r',
            bakeConvexEdgeHighlight(makeRoundedBox(0.96, L.corniceH, L.wallD + 0.076, 0.016, 2, 2.5)), matTrim));
        corniceR.position.set(0.514, L.topWallY + L.corniceH * 0.5, 0);
        corniceR.rotation.z = -0.015;
        animGroup.add(corniceR);

        const copingR = makeMesh('arch_coping_top_r',
            makeRoundedBox(0.48, 0.068, L.wallD + 0.018, 0.010, 1, 2.4), matDarkStone);
        copingR.position.set(0.62, L.wallH + 0.02, 0);
        copingR.rotation.z = -0.025;
        animGroup.add(copingR);
    } else {
        // Broken jagged cap stones on the right breached pier
        const capR = markNamedPart(makeMesh('arch_breach_cap_r',
            makeFaceted(makeRoundedBox(0.38, 0.14, L.wallD + 0.024, 0.014, 1, 2.2)), matDarkStone));
        capR.position.set(0.79, L.breachRightY + 0.055, 0);
        capR.rotation.set(0.03, 0.04, -0.09);
        animGroup.add(capR);
    }

    // Protruding ashlar masonry relief on front (+Z) and back (-Z) faces
    const ashlarSpecs = [
        [-0.78, 0.88, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.76, 1.98, L.wallD * 0.5 + 0.008, 0.26, 0.15],
        [0.78, 1.06, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.78, 1.12, -L.wallD * 0.5 - 0.008, 0.25, 0.14],
        [0.76, 0.84, -L.wallD * 0.5 - 0.008, 0.24, 0.14],
        [0.77, 1.82, -L.wallD * 0.5 - 0.008, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        if (ruinState === 'breached' && ax > 0 && ay > L.breachRightY - 0.15) continue;
        const ashlar = makeMesh(`arch_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4), i % 2 === 0 ? matTrim : matDarkStone);
        ashlar.position.set(ax, ay, az);
        ashlar.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(ashlar);
    }

    // Back-3/4 architectural detail: recessed wall niche on back-left pier + iron tie ring on back-right
    const backNiche = markNamedPart(makeMesh('back_relic_niche',
        makeRecessedPanel(0.24, 0.34, 0.09, 0.035, 0.06, 0.008, { face: '-z' }), matDarkStone));
    backNiche.position.set(-0.78, 1.24, -L.wallD * 0.5 - 0.015);
    animGroup.add(backNiche);

    const backPlate = makeMesh('back_iron_plate_r', makeRoundedBox(0.11, 0.11, 0.024, 0.008, 1, 2.6), matIron);
    backPlate.position.set(0.78, 1.26, -L.wallD * 0.5 - 0.008);
    const rRingGeo = new THREE.TorusGeometry(0.056, 0.012, 6, 12);
    const backRing = makeMesh('back_iron_ring_r', rRingGeo, matIron);
    backRing.position.set(0.78, 1.20, -L.wallD * 0.5 - 0.032);
    backRing.rotation.x = 0.25;
    animGroup.add(backPlate, backRing);
    rRingGeo.dispose();

    // Structure knob: ruinState variations (weathered timber brace / breached rubble / overgrown moss & vines)
    if (ruinState === 'weathered') {
        const brace = markNamedPart(makeMesh('ruin_timber_brace',
            makeRoundedBox(0.54, 0.09, 0.09, 0.012, 1, 2.5), matWood));
        brace.position.set(-0.38, L.springY - 0.12, 0);
        brace.rotation.z = 0.78;
        animGroup.add(brace);

        const clampGeo = makeRoundedBox(0.06, 0.11, 0.11, 0.008, 1, 2.6);
        const clampA = makeMesh('brace_iron_clamp_a', clampGeo, matIron);
        clampA.position.set(-0.50, L.springY - 0.24, 0);
        clampA.rotation.z = 0.78;
        const clampB = makeMesh('brace_iron_clamp_b', clampGeo, matIron);
        clampB.position.set(-0.26, L.springY + 0.00, 0);
        clampB.rotation.z = 0.78;
        animGroup.add(clampA, clampB);
        clampGeo.dispose();

        const mossTuftL = makeMesh('weathered_moss_l',
            makeSmoothBlob(0.11, { scaleX: 1.5, scaleY: 0.45, scaleZ: 1.1, amp: 0.18, seed: 11 }), matMoss);
        mossTuftL.position.set(-0.74, L.springY + 0.10, 0.06);
        const mossTuftR = makeMesh('weathered_moss_r',
            makeSmoothBlob(0.10, { scaleX: 1.4, scaleY: 0.42, scaleZ: 1.0, amp: 0.18, seed: 23 }), matMoss);
        mossTuftR.position.set(0.74, L.dadoH + 0.02, 0.12);
        animGroup.add(mossTuftL, mossTuftR);
    } else if (ruinState === 'breached') {
        const rubbleSpecs = [
            [0.64, 0.095, 0.24, 0.24, 0.19, 0.20, 0.22],
            [0.44, 0.065, 0.28, 0.18, 0.13, 0.15, -0.38],
            [0.74, 0.075, -0.25, 0.20, 0.15, 0.17, 0.45],
            [0.54, 0.050, -0.22, 0.14, 0.10, 0.13, -0.18]
        ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const [rx, ry, rz, rw, rh, rd, rotY] = rubbleSpecs[i];
            const block = markNamedPart(makeMesh(`rubble_block_${i + 1}`,
                makeFaceted(makeRoundedBox(rw, rh, rd, 0.016, 1, 2.1)), i % 2 === 0 ? matStone : matTrim));
            block.position.set(rx, ry, rz);
            block.rotation.set((rand() - 0.5) * 0.12, rotY, (rand() - 0.5) * 0.12);
            animGroup.add(block);
        }
    } else if (ruinState === 'overgrown') {
        const mossPads = [
            [-0.66, L.wallH + 0.04, 0.04, 0.16, 1.8, 0.45, 1.2],
            [0.54, L.wallH + 0.04, -0.02, 0.15, 1.6, 0.42, 1.1],
            [-0.74, L.springY + 0.10, 0.08, 0.12, 1.5, 0.48, 1.2],
            [0.74, L.springY + 0.10, -0.06, 0.12, 1.4, 0.45, 1.1],
            [-0.66, L.dadoH + 0.02, 0.14, 0.11, 1.3, 0.40, 0.9]
        ];
        for (let i = 0; i < mossPads.length; i++) {
            const [mx, my, mz, mr, sx, sy, sz] = mossPads[i];
            const pad = makeMesh(`overgrown_moss_${i + 1}`,
                makeSmoothBlob(mr, { scaleX: sx, scaleY: sy, scaleZ: sz, amp: 0.22, seed: 30 + i * 7 }), matMoss);
            pad.position.set(mx, my, mz);
            animGroup.add(pad);
        }

        const vinePaths = [
            [[-0.58, L.wallH - 0.02, 0.18], [-0.52, L.wallH - 0.42, 0.21], [-0.46, L.crownY - 0.06, 0.19], [-0.42, L.springY + 0.22, 0.16]],
            [[0.46, L.wallH - 0.02, 0.18], [0.42, L.crownY + 0.18, 0.21], [0.36, L.crownY - 0.22, 0.18]],
            [[-0.64, L.wallH - 0.04, -0.18], [-0.60, L.crownY + 0.10, -0.21], [-0.66, L.springY + 0.15, -0.20]]
        ];
        for (let i = 0; i < vinePaths.length; i++) {
            const vineGeo = makeTaperedTube(vinePaths[i], [0.028, 0.020, 0.012], 12, 6);
            const vine = markNamedPart(makeMesh(`overgrown_vine_${i + 1}`, vineGeo, matMoss));
            animGroup.add(vine);
            vineGeo.dispose();
        }
    }

    // Structure knob: wall-mounted wrought-iron brazier sconce (hero asymmetric focal accent)
    if (hasIronBrazier) {
        const bx = -0.76;
        const by = 1.72;
        const bz = L.wallD * 0.5;

        const mountPlate = markNamedPart(makeMesh('brazier_mount_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.010, 1, 2.6)), matIron));
        mountPlate.position.set(bx, by, bz + 0.010);

        const arm = makeMesh('brazier_arm', makeRoundedBox(0.042, 0.042, 0.16, 0.008, 1, 2.6), matIron);
        arm.position.set(bx, by - 0.03, bz + 0.085);

        const bowlGeo = makeLatheProfile([
            [0, -0.06], [0.042, -0.05], [0.085, 0.0], [0.105, 0.06], [0.088, 0.065], [0.062, 0.01], [0, 0.005]
        ], 10);
        const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        bowl.position.set(bx, by + 0.04, bz + 0.15);
        bowlGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        const ember = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        ember.position.set(bx, by + 0.11, bz + 0.15);
        ember.scale.set(0.95, 1.35, 0.95);
        emberGeo.dispose();

        // Asymmetric matching iron anchor ring on front-right pier
        const anchorPlateR = makeMesh('front_iron_anchor_r',
            makeRoundedBox(0.10, 0.10, 0.024, 0.008, 1, 2.6), matIron);
        anchorPlateR.position.set(0.76, 1.34, bz + 0.008);
        const ringGeoR = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
        const anchorRingR = makeMesh('front_iron_ring_r', ringGeoR, matIron);
        anchorRingR.position.set(0.76, 1.28, bz + 0.032);
        anchorRingR.rotation.x = -0.22;
        ringGeoR.dispose();

        animGroup.add(mountPlate, arm, bowl, ember, anchorPlateR, anchorRingR);
    }

    // Standard modular sockets & walkthrough analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-pierCenterX, L.wallH * 0.5, 0], halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5]
    });
    addCollider({
        name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [pierCenterX, rightPierH * 0.5, 0], halfExtents: [L.pierW * 0.5, rightPierH * 0.5, L.wallD * 0.5]
    });
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (L.crownY + L.wallH) * 0.5, 0], halfExtents: [L.rArch, (L.wallH - L.crownY) * 0.5, L.wallD * 0.5]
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