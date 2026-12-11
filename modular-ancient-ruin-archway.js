// Asset: modular_ancient_ruin_archway | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular ancient ruin archway with curved voussoir arch, 3-tier facade, optional wrought-iron braziers, and ruin top styles.

export const meta = {
    id: 'modular_ancient_ruin_archway',
    name: 'Modular Ancient Ruin Archway',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['ancient', 'ruin', 'archway', 'dungeon', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'sunbaked_sandstone', 'obsidian_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'broken_gable', options: ['intact_cornice', 'broken_gable', 'overgrown_ruin'] },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Broken Ruin Arch',
            values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'broken_gable', hasBrazierSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Intact Arch',
            values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'intact_cornice', hasBrazierSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Gate',
            values: { colorway: 'sunbaked_sandstone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'intact_cornice', hasBrazierSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Basalt Night',
            values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'overgrown_ruin', hasBrazierSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Relic Arch',
            values: { colorway: 'sunbaked_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'overgrown_ruin', hasBrazierSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_ancient_ruin_wall', 'modular_ancient_ruin_corner_pillar', 'ancient_stone_brazier_pedestal', 'crumbled_ruin_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'sunbaked_sandstone', 'obsidian_basalt'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['intact_cornice', 'broken_gable', 'overgrown_ruin'], 'broken_gable');
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBrazierSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

    const PALETTES = {
        mossy_limestone: { stone: '#7C8488', trim: '#5B6469', moss: '#4C7C46', iron: '#363C44', brass: '#B68A45', ember: '#FF9E2C' },
        sunbaked_sandstone: { stone: '#C4A67C', trim: '#927653', moss: '#6B7D44', iron: '#3E3B37', brass: '#CFA04C', ember: '#FF8A2B' },
        obsidian_basalt: { stone: '#4C535E', trim: '#343A44', moss: '#3B6353', iron: '#2A3038', brass: '#9E8558', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const emberHex = resolveHex(accentColor, pal.ember);

    const archW = 1.12;
    const rArch = archW * 0.5;
    const springY = 1.46;
    const archTopY = springY + rArch;
    const corniceH = 0.22;
    const bodyTopY = wallHeight - corniceH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH,
        archW,
        rArch,
        springY,
        archTopY,
        sidePierW: (2.0 - archW) * 0.5,
        bodyTopY,
        headerH: bodyTopY - archTopY
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_ruin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_ruin_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14);
        ctx.lineTo(w * 0.78, cy);
        ctx.lineTo(cx, h * 0.86);
        ctx.lineTo(w * 0.22, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, h * 0.26);
        ctx.lineTo(cx, h * 0.74);
        ctx.moveTo(w * 0.36, cy);
        ctx.lineTo(w * 0.64, cy);
        ctx.stroke();

        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.42, metalness: 0.10, alphaTest: 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_brass) matByName.mat_ruin_brass.color.set(p.brass);
        if (matByName.mat_ruin_ember) {
            matByName.mat_ruin_ember.color.set(eHex);
            setDayEmissive(matByName.mat_ruin_ember, eHex, 0.38);
            setNightEmissive(matByName.mat_ruin_ember, eHex, 1.65);
        }
        if (matByName.mat_ruin_rune_decal) {
            matByName.mat_ruin_rune_decal.color.set(eHex);
            setDayEmissive(matByName.mat_ruin_rune_decal, eHex, 0.18);
            setNightEmissive(matByName.mat_ruin_rune_decal, eHex, 1.15);
        }
    });

    // 1. Primary Structural Piers (strictly flush at x = ±1.000m via flatAxes: ['x'])
    const pierGeo = makeRoundedBox(L.sidePierW, L.bodyTopY, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.052, 0.014, 1, smoothVal);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.008, 0.075, L.wallD + 0.072, 0.012, 1, smoothVal));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, L.springY, L.wallD + 0.058, 0.014, 1, smoothVal));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.11, L.wallD + 0.088, 0.014, 1, smoothVal));
    const nicheGeo = makeRecessedPanel(0.20, 0.56, 0.044, 0.036, 0.020, 0.008);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.bodyTopY * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`arch_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierX - sgn * 0.004, L.dadoH + 0.036, 0);
        animGroup.add(dadoCap);

        const pilaster = markNamedPart(makeMesh(`arch_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.rArch + 0.072), L.springY * 0.5, 0);
        animGroup.add(pilaster);

        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, impostGeo, matTrim));
        impost.position.set(sgn * (L.rArch + 0.082), L.springY + 0.045, 0);
        animGroup.add(impost);

        for (const zSgn of [1, -1]) {
            const faceTag = zSgn > 0 ? 'f' : 'b';
            const niche = makeMesh(`pier_niche_${tag}_${faceTag}`, nicheGeo, matTrim);
            niche.position.set(pierX + sgn * 0.04, 1.02, zSgn * (L.wallD * 0.5 + 0.028));
            if (zSgn < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();
    nicheGeo.dispose();

    // 2. Curved Arch Spandrel Header (true semicircular opening via makeBeveledExtrude)
    const archPts = [];
    const arcSegs = 12;
    const spandrelHalfW = L.rArch - 0.002;
    for (let i = 0; i <= arcSegs; i++) {
        const theta = Math.PI - (i / arcSegs) * Math.PI;
        archPts.push([Math.cos(theta) * spandrelHalfW, L.springY + Math.sin(theta) * L.rArch]);
    }
    archPts.push([spandrelHalfW, L.bodyTopY]);
    archPts.push([-spandrelHalfW, L.bodyTopY]);

    const spandrelGeo = makeBeveledExtrude(archPts, L.wallD - 0.010, 0.008, { axis: 'z', bevelSegments: 1 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel_header', spandrelGeo, matStone));
    spandrel.position.set(0, 0, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // 3. Sculpted Arch Voussoirs & Hero Keystone
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.135], [0.085, 0.135], [0.062, -0.095], [-0.062, -0.095]],
        L.wallD + 0.052, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const voussoirAngles = [0.22, 0.52, 0.84, Math.PI - 0.84, Math.PI - 0.52, Math.PI - 0.22];
    for (let i = 0; i < voussoirAngles.length; i++) {
        const ang = voussoirAngles[i];
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, i % 2 === 0 ? matTrim : matStone);
        const rMid = L.rArch + 0.075;
        vMesh.position.set(Math.cos(ang) * rMid, L.springY + Math.sin(ang) * rMid, (rand() - 0.5) * 0.008);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.17], [0.14, 0.17], [0.095, -0.14], [-0.095, -0.14]],
        L.wallD + 0.080, 0.014, { axis: 'z', cornerRadius: 0.014 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archTopY + 0.09, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_rune_f', keystone, matRuneDecal, [0.15, 0.17], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01]
    });
    mountSurfaceDecal('keystone_rune_b', keystone, matRuneDecal, [0.15, 0.17], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01]
    });

    // 4. Weathered Threshold Paving Slabs inside the Opening
    const slabSpecs = [
        [-0.36, 0.34, 0.042, 0.015],
        [0.0, 0.36, 0.048, -0.012],
        [0.36, 0.34, 0.040, 0.018]
    ];
    for (let i = 0; i < slabSpecs.length; i++) {
        const [sx, sw, sh, tilt] = slabSpecs[i];
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, L.wallD + 0.06, 0.010, 1, smoothVal));
        const slab = makeMesh(`arch_threshold_slab_${i + 1}`, slabGeo, i === 1 ? matStone : matTrim);
        slab.position.set(sx, sh * 0.5, (rand() - 0.5) * 0.012);
        slab.rotation.z = tilt;
        animGroup.add(slab);
        slabGeo.dispose();
    }

    // 5. Front & Back Chiseled Ashlar Relief Stones (Anti-Tiling & Back-3/4 Polish)
    const ashlarSpecs = [
        [-0.80, 1.58, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [0.79, 1.92, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [-0.77, 2.26, L.wallD * 0.5 + 0.008, 0.25, 0.15],
        [0.80, 1.44, -(L.wallD * 0.5 + 0.008), 0.24, 0.14],
        [-0.78, 1.88, -(L.wallD * 0.5 + 0.008), 0.23, 0.13],
        [0.76, 2.28, -(L.wallD * 0.5 + 0.008), 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.026, 0.008, 1, smoothVal);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matStone);
        aMesh.position.set(ax, Math.min(ay, L.bodyTopY - 0.14), az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 6. Top Entablature & Ruin Crown Structure Knob (intact_cornice | broken_gable | overgrown_ruin)
    if (topTrimStyle === 'intact_cornice') {
        const cornice = markNamedPart(makeMesh(
            'arch_cornice_full',
            makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);

        const dentilGeo = makeRoundedBox(0.11, 0.07, L.wallD + 0.056, 0.008, 1, smoothVal);
        for (let i = 0; i < 6; i++) {
            const dx = -0.82 + i * 0.328;
            const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
            dentil.position.set(dx, L.bodyTopY - 0.035, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'broken_gable') {
        const leftLen = 0.84;
        const leftCornice = markNamedPart(makeMesh(
            'arch_cornice_broken_l',
            makeRoundedBox(leftLen, L.corniceH, L.wallD + 0.080, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        leftCornice.position.set(-1.0 + leftLen * 0.5, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(leftCornice);

        const rightLen = 0.62;
        const rightCornice = markNamedPart(makeMesh(
            'arch_cornice_broken_r',
            makeRoundedBox(rightLen, L.corniceH * 0.72, L.wallD + 0.072, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        rightCornice.position.set(1.0 - rightLen * 0.5, L.bodyTopY + L.corniceH * 0.36, 0);
        animGroup.add(rightCornice);

        const crownSpecs = [
            [-0.44, L.wallH + 0.06, 0.01, 0.28, 0.16, 0.30, 0.06],
            [0.06, L.bodyTopY + 0.07, -0.01, 0.24, 0.15, 0.28, -0.14],
            [0.58, L.bodyTopY + L.corniceH * 0.72 + 0.05, 0.01, 0.22, 0.14, 0.26, 0.11]
        ];
        for (let i = 0; i < crownSpecs.length; i++) {
            const [cx, cy, cz, cw, ch, cd, rz] = crownSpecs[i];
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cw, ch, cd, 0.014, 1, 2.2)));
            const rMesh = makeMesh(`ruin_crown_block_${i + 1}`, rGeo, i === 1 ? matStone : matTrim);
            rMesh.position.set(cx, cy, cz);
            rMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.14, rz);
            animGroup.add(rMesh);
            rGeo.dispose();
        }

        const rubbleSpecs = [
            [0.74, 0.07, L.wallD * 0.5 + 0.10, 0.18, 0.14, 0.16],
            [-0.78, 0.055, -(L.wallD * 0.5 + 0.09), 0.16, 0.11, 0.14]
        ];
        for (let i = 0; i < rubbleSpecs.length; i++) {
            const [rx, ry, rz, rw, rh, rd] = rubbleSpecs[i];
            const debGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rw, rh, rd, 0.016, 1, 2.2)));
            const deb = makeMesh(`ruin_base_rubble_${i + 1}`, debGeo, matStone);
            deb.position.set(rx, ry, rz);
            deb.rotation.y = 0.35 + i * 0.8;
            animGroup.add(deb);
            debGeo.dispose();
        }
    } else {
        const leftLen = 1.06;
        const leftCornice = markNamedPart(makeMesh(
            'arch_cornice_overgrown_l',
            makeRoundedBox(leftLen, L.corniceH * 0.92, L.wallD + 0.078, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        leftCornice.position.set(-1.0 + leftLen * 0.5, L.bodyTopY + L.corniceH * 0.46, 0);
        animGroup.add(leftCornice);

        const rightLen = 0.72;
        const rightCornice = markNamedPart(makeMesh(
            'arch_cornice_overgrown_r',
            makeRoundedBox(rightLen, L.corniceH * 0.68, L.wallD + 0.070, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matTrim
        ));
        rightCornice.position.set(1.0 - rightLen * 0.5, L.bodyTopY + L.corniceH * 0.34, 0);
        animGroup.add(rightCornice);

        const mossSpecs = [
            [-0.64, L.bodyTopY + L.corniceH * 0.88, 0.04, 0.24, 0.09, 0.18],
            [-0.08, L.bodyTopY + L.corniceH * 0.82, 0.06, 0.20, 0.08, 0.17],
            [0.66, L.bodyTopY + L.corniceH * 0.66, -0.03, 0.22, 0.085, 0.16],
            [-0.64, L.springY + 0.10, 0.09, 0.14, 0.065, 0.12]
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const [mx, my, mz, sx, sy, sz] = mossSpecs[i];
            const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + i * 17 });
            const mMesh = makeMesh(`ruin_moss_clump_${i + 1}`, mGeo, matMoss);
            mMesh.position.set(mx, my, mz);
            animGroup.add(mMesh);
            mGeo.dispose();
        }

        const vineCurves = [
            [[-0.68, L.bodyTopY + 0.14, L.wallD * 0.5 - 0.01], [-0.64, L.bodyTopY - 0.18, L.wallD * 0.5 + 0.045], [-0.59, L.bodyTopY - 0.56, L.wallD * 0.5 + 0.055], [-0.62, L.bodyTopY - 0.92, L.wallD * 0.5 + 0.035]],
            [[0.58, L.bodyTopY + 0.10, L.wallD * 0.5 - 0.01], [0.54, L.bodyTopY - 0.22, L.wallD * 0.5 + 0.048], [0.46, L.bodyTopY - 0.54, L.wallD * 0.5 + 0.052]],
            [[-0.32, L.bodyTopY + 0.12, -(L.wallD * 0.5 - 0.01)], [-0.28, L.bodyTopY - 0.24, -(L.wallD * 0.5 + 0.048)], [-0.22, L.bodyTopY - 0.62, -(L.wallD * 0.5 + 0.042)]]
        ];
        for (let i = 0; i < vineCurves.length; i++) {
            const vGeo = makeTaperedTube(vineCurves[i], [0.026, 0.020, 0.014, 0.008], 10, 6);
            const vine = makeMesh(`ruin_hanging_vine_${i + 1}`, vGeo, matMoss);
            animGroup.add(vine);
            vGeo.dispose();
        }
    }

    // 7. Optional Wrought-Iron Wall Brazier Sconces & Back Anchor Rings
    if (hasBrazierSconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.032, 0.010, 1, smoothVal));
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0], [0.042, 0.0], [0.068, 0.032], [0.102, 0.095],
            [0.112, 0.122], [0.088, 0.122], [0.072, 0.055], [0.0, 0.045]
        ], 12);
        const rimGeo = new THREE.TorusGeometry(0.102, 0.012, 6, 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));
        const backRingGeo = new THREE.TorusGeometry(0.055, 0.012, 6, 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.78;
            const by = 1.62;
            const bz = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, plateGeo, matIron));
            plate.position.set(bx, by, bz + 0.010);
            animGroup.add(plate);

            const armGeo = makeTaperedTube([
                [bx, by - 0.06, bz - 0.015],
                [bx, by - 0.04, bz + 0.08],
                [bx, by + 0.02, bz + 0.155],
                [bx, by + 0.06, bz + 0.165]
            ], [0.016, 0.014, 0.013, 0.014], 8, 6);
            const arm = makeMesh(`brazier_arm_${tag}`, armGeo, matIron);
            animGroup.add(arm);
            armGeo.dispose();

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by + 0.045, bz + 0.165);
            animGroup.add(bowl);

            const rim = makeMesh(`brazier_rim_${tag}`, rimGeo, matBrass);
            rim.position.set(bx, by + 0.152, bz + 0.165);
            rim.rotation.x = Math.PI * 0.5;
            animGroup.add(rim);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.position.set(bx, by + 0.175, bz + 0.165);
            ember.scale.set(0.95, 1.35, 0.95);
            animGroup.add(ember);

            const backPlate = makeMesh(`back_ring_plate_${tag}`, plateGeo, matIron);
            backPlate.position.set(bx, by - 0.08, -(bz + 0.010));
            animGroup.add(backPlate);

            const backRing = makeMesh(`back_anchor_ring_${tag}`, backRingGeo, matBrass);
            backRing.position.set(bx, by - 0.12, -(bz + 0.032));
            animGroup.add(backRing);
        }

        plateGeo.dispose();
        bowlGeo.dispose();
        rimGeo.dispose();
        emberGeo.dispose();
        backRingGeo.dispose();
    }

    // 8. Modular 2.000m Snap Sockets & Walkthrough Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup,
        center: [0, (L.archTopY + L.wallH) * 0.5, 0],
        halfExtents: [L.rArch, (L.wallH - L.archTopY) * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}