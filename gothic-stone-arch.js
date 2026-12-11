// Asset: gothic_stone_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m seamless modular Gothic pointed lancet stone arch with clustered shafts, raised portcullis & sconces.

export const meta = {
    id: 'gothic_stone_arch',
    name: 'Gothic Stone Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['gothic', 'stone', 'arch', 'dungeon', 'modular', 'medieval', 'cathedral'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 1.04, max: 1.28, step: 0.06 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'spire_finials', 'flat_cornice'] },
        hasIronPortcullis: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Lancet Arch',
            values: { colorway: 'cathedral_slate', accentColor: '', wallHeight: 3.0, archSpan: 1.16, topTrimStyle: 'crenellated', hasIronPortcullis: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Passage',
            values: { colorway: 'cathedral_slate', accentColor: '', wallHeight: 2.6, archSpan: 1.04, topTrimStyle: 'flat_cornice', hasIronPortcullis: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Spire Portal',
            values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.4, archSpan: 1.28, topTrimStyle: 'spire_finials', hasIronPortcullis: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Crypt',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.22, topTrimStyle: 'spire_finials', hasIronPortcullis: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Limestone Battlement',
            values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', wallHeight: 3.2, archSpan: 1.10, topTrimStyle: 'crenellated', hasIronPortcullis: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_stone_wall', 'gothic_iron_gate', 'dungeon_brazier_stand', 'cathedral_rose_window'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 1.04, 1.28, 1.16);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'spire_finials', 'flat_cornice'], 'crenellated');
    const hasIronPortcullis = options.hasIronPortcullis !== undefined ? Boolean(options.hasIronPortcullis) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, topTrimStyle, hasIronPortcullis, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_slate: { stone: '#737B88', trim: '#535B68', dark: '#3F4652', iron: '#2F353F', brass: '#C49A48', flame: '#FF9E2C' },
        obsidian_crypt: { stone: '#4B505C', trim: '#353944', dark: '#262A33', iron: '#242830', brass: '#B68942', flame: '#FF9E2C' },
        weathered_limestone: { stone: '#BFB29B', trim: '#8F826C', dark: '#6C6252', iron: '#353A42', brass: '#CFA350', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const halfW = 1.0;
    const halfArch = archSpan * 0.5;
    const sidePierW = halfW - halfArch;
    const corniceH = 0.20;
    const bodyTopY = wallHeight - corniceH;
    const springY = clamp(wallHeight * 0.48, 1.24, 1.62, 1.44);
    const archRise = Math.min(bodyTopY - springY - 0.24, halfArch * 1.18);
    const apexY = springY + archRise;

    const L = strictLayout({
        wallW: 2.0,
        halfW,
        wallH: wallHeight,
        wallD: 0.36,
        corniceH,
        bodyTopY,
        dadoH: 0.44,
        archW: archSpan,
        halfArch,
        sidePierW,
        springY,
        archRise,
        apexY,
        hasIronPortcullis: hasIronPortcullis ? 1 : 0
    });

    const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_gothic_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C8E6F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matRosette = makeCanvasDecal('mat_gothic_rosette', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.dark;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.stone;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * r * 0.36, cy + Math.sin(ang) * r * 0.36, r * 0.30, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
        if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
        if (matByName.mat_gothic_dark) matByName.mat_gothic_dark.color.set(p.dark);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_sconce_flame) {
            matByName.mat_sconce_flame.color.set(f);
            setDayEmissive(matByName.mat_sconce_flame, f, 0.35);
            setNightEmissive(matByName.mat_sconce_flame, f, 1.65);
        }
    });

    const evalPointedArch = (u, rScale = 1.0) => {
        const t = Math.abs(u);
        const sgn = u < 0 ? -1 : 1;
        const x = sgn * L.halfArch * rScale * Math.pow(t, 0.88);
        const y = L.springY + L.archRise * rScale * (1.0 - Math.pow(t, 1.72));
        return [x, y];
    };

    // 1. Lower Piers (Flush at x = ±1.000m, y = 0..springY)
    const pierGeo = makeRoundedBox(L.sidePierW, L.springY, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.halfW - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.springY * 0.5, 0);
        animGroup.add(pier);

        const dadoW = L.sidePierW - 0.016;
        const dado = makeMesh(`arch_dado_${tag}`, makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.056, 0.012, 1, 2.5), matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, makeRoundedBox(dadoW - 0.014, 0.055, L.wallD + 0.082, 0.010, 1, 2.5), matDark);
        dadoCap.position.set(pierX - sgn * 0.004, L.dadoH + 0.0275, 0);
        animGroup.add(dadoCap);
    }
    pierGeo.dispose();

    // 2. Upper Gothic Pointed-Arch Spandrel (Flush at x = ±1.000m, y = springY..bodyTopY)
    const spandrelPts = [[-L.halfW, L.springY], [-L.halfW, L.bodyTopY], [L.halfW, L.bodyTopY], [L.halfW, L.springY]];
    const archSteps = 10;
    for (let i = archSteps; i >= -archSteps; i--) {
        const u = i / archSteps;
        spandrelPts.push(evalPointedArch(u, 1.0));
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.0, { axis: 'z', bevelSegments: 1 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel_wall', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // 3. Engaged Clustered Gothic Jamb Columns & Capitals (Front +Z and Back -Z)
    const colH = L.springY - L.dadoH - 0.055;
    const rShaft = 0.046;
    const shaftGeo = makeLatheProfile([
        [0, 0], [rShaft * 1.38, 0], [rShaft * 1.42, 0.05], [rShaft * 1.08, 0.11],
        [rShaft, 0.15], [rShaft, colH * 0.48], [rShaft * 1.24, colH * 0.51], [rShaft, colH * 0.54],
        [rShaft, colH - 0.16], [rShaft * 1.32, colH - 0.09], [rShaft * 1.56, colH - 0.03],
        [rShaft * 1.62, colH], [0, colH]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colX = sgn * (L.halfArch + 0.058);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const col = makeMesh(`jamb_column_${tag}_${zTag}`, shaftGeo, matTrim);
            col.position.set(colX, L.dadoH + 0.055, zSgn * (L.wallD * 0.5 + 0.012));
            animGroup.add(col);
        }
        const impost = markNamedPart(makeMesh(`arch_impost_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.085, L.wallD + 0.088, 0.010, 1, 2.5)), matDark));
        impost.position.set(sgn * (L.halfArch + 0.08), L.springY + 0.025, 0);
        animGroup.add(impost);

        const buttressX = sgn * Math.min(0.89, L.halfW - 0.09);
        const buttressH = L.bodyTopY - L.dadoH - 0.16;
        const buttress = makeMesh(`outer_buttress_${tag}`, makeRoundedBox(0.11, buttressH, L.wallD + 0.044, 0.010, 1, 2.6), matTrim);
        buttress.position.set(buttressX, L.dadoH + 0.055 + buttressH * 0.5, 0);
        animGroup.add(buttress);
    }
    shaftGeo.dispose();

    // 4. Sculpted Gothic Archivolt Molding, Voussoirs & Pointed Keystone
    const outerArchPts = [];
    const innerArchPts = [];
    for (let i = -archSteps; i <= archSteps; i++) {
        const u = i / archSteps;
        const pIn = evalPointedArch(u, 1.0);
        const pOut = evalPointedArch(u, 1.15);
        innerArchPts.push(pIn);
        outerArchPts.push([clamp(pOut[0], -0.94, 0.94, pOut[0]), Math.min(pOut[1], L.bodyTopY - 0.04)]);
    }
    const archivoltPts = [...outerArchPts, ...innerArchPts.reverse()];
    const archivoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archivoltPts, L.wallD + 0.056, 0.008, { axis: 'z', bevelSegments: 2 }));
    const archivolt = markNamedPart(makeMesh('arch_archivolt_molding', archivoltGeo, matTrim));
    animGroup.add(archivolt);
    archivoltGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.135, L.wallD + 0.082, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let vi = 1; vi <= 3; vi++) {
            const u = sgn * (vi / 4.2);
            const pA = evalPointedArch(u, 1.08);
            const pB = evalPointedArch(u + sgn * 0.04, 1.08);
            const vMesh = makeMesh(`arch_voussoir_${tag}_${vi}`, voussoirGeo, vi % 2 === 0 ? matDark : matTrim);
            vMesh.position.set(pA[0], pA[1], 0);
            vMesh.rotation.z = Math.atan2(pB[1] - pA[1], pB[0] - pA[0]);
            animGroup.add(vMesh);
        }
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.095, 0.16], [0.095, 0.16], [0.062, -0.11], [0, -0.155], [-0.062, -0.11]
    ], L.wallD + 0.105, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('arch_gothic_keystone', keystoneGeo, matDark));
    keystone.position.set(0, L.apexY + 0.065, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 5. Spandrel Medallion Rosettes (Front +Z and Back -Z with Circle Decals)
    const rMed = 0.115;
    const medGeo = makeLatheProfile([
        [0, -0.018], [rMed, -0.018], [rMed, 0.012], [rMed * 0.88, 0.022], [0, 0.022]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medY = Math.min(L.bodyTopY - 0.18, L.apexY - 0.06);
    const medX = Math.min(0.76, L.halfArch + 0.14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const med = makeMesh(`spandrel_medallion_${tag}_${zTag}`, medGeo, matTrim);
            med.position.set(sgn * medX, medY, zSgn * (L.wallD * 0.5 + 0.010));
            if (zSgn < 0) med.rotation.y = Math.PI;
            animGroup.add(med);
            mountSurfaceDecal(`decal_rosette_${tag}_${zTag}`, med, matRosette, [rMed * 1.56, rMed * 1.56], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }
    medGeo.dispose();

    // 6. Deterministic Chiseled Ashlar Relief Blocks (Front & Back Anti-Tiling Rhythm)
    const ashlarSpecs = [
        [-0.78, 0.88, 1], [0.76, 1.18, 1], [-0.74, L.springY + 0.28, 1],
        [0.77, 0.78, -1], [-0.76, 1.24, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.20, 0.125, 0.020, 0.006, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        const block = makeMesh(`ashlar_relief_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matDark);
        block.position.set(clamp(ax, -0.84, 0.84, ax), Math.min(ay, L.bodyTopY - 0.14), azSgn * (L.wallD * 0.5 + 0.006));
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 7. Continuous 2.000m Cornice, Under-Corbels & Configurable Top Trim
    const cornice = markNamedPart(makeMesh(
        'arch_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.078, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelGeo = makeBeveledExtrude([[-0.038, 0.07], [0.038, 0.07], [0.026, -0.055], [-0.026, -0.055]], 0.075, 0.006, { axis: 'z' });
    const corbelXs = [-0.76, -0.38, 0, 0.38, 0.76];
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let ci = 0; ci < corbelXs.length; ci++) {
            const cMesh = makeMesh(`cornice_corbel_${zTag}_${ci + 1}`, corbelGeo, matDark);
            cMesh.position.set(corbelXs[ci], L.bodyTopY - 0.045, zSgn * (L.wallD * 0.5 + 0.028));
            animGroup.add(cMesh);
        }
    }
    corbelGeo.dispose();

    if (topTrimStyle === 'crenellated') {
        const merlonXs = [-0.66, 0.0, 0.66];
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.24, L.wallD + 0.032, 0.012, 1, 2.5));
        const capGeo = makeRoundedBox(0.41, 0.045, L.wallD + 0.052, 0.008, 1, 2.5);
        for (let mi = 0; mi < merlonXs.length; mi++) {
            const merlon = makeMesh(`battlement_merlon_${mi + 1}`, merlonGeo, matStone);
            merlon.position.set(merlonXs[mi], L.wallH + 0.12, 0);
            const cap = makeMesh(`battlement_cap_${mi + 1}`, capGeo, matDark);
            cap.position.set(merlonXs[mi], L.wallH + 0.255, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else if (topTrimStyle === 'spire_finials') {
        const spireGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.095, 0.08], [0.072, 0.12],
            [0.058, 0.28], [0.032, 0.44], [0.010, 0.56], [0, 0.58]
        ], 8);
        const crocketGeo = makeLatheProfile([
            [0, 0], [0.018, 0], [0.028, 0.04], [0.012, 0.09], [0, 0.11]
        ], 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const plinth = makeMesh(`spire_plinth_${tag}`, makeRoundedBox(0.22, 0.14, 0.22, 0.010, 1, 2.5), matDark);
            plinth.position.set(sx, L.wallH + 0.07, 0);
            const spire = markNamedPart(makeMesh(`gothic_spire_${tag}`, spireGeo, matTrim));
            spire.position.set(sx, L.wallH + 0.13, 0);
            const finial = makeMesh(`spire_finial_${tag}`, crocketGeo, matIron);
            finial.position.set(sx, L.wallH + 0.70, 0);
            animGroup.add(plinth, spire, finial);
        }
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.36, 0], [0.36, 0], [0.22, 0.14], [0, 0.26], [-0.22, 0.14]
        ], L.wallD - 0.04, 0.010, { axis: 'z' }));
        const crest = makeMesh('gothic_center_gable', crestGeo, matStone);
        crest.position.set(0, L.wallH - 0.008, 0);
        animGroup.add(crest);
        spireGeo.dispose();
        crocketGeo.dispose();
        crestGeo.dispose();
    } else {
        const coping = makeMesh('flat_parapet_coping', makeRoundedBox(L.wallW - 0.024, 0.055, L.wallD + 0.042, 0.008, 1, 2.6), matDark);
        coping.position.set(0, L.wallH + 0.0275, 0);
        animGroup.add(coping);
    }

    // 8. Optional Raised Wrought-Iron Portcullis Grille & Gothic Lantern Sconces
    if (hasIronPortcullis) {
        const grateBotY = L.springY + 0.14;
        const barXs = [-0.36, -0.18, 0.0, 0.18, 0.36];
        const tipGeo = makeFaceted(new THREE.ConeGeometry(0.022, 0.095, 6));
        tipGeo.rotateX(Math.PI);

        for (let bi = 0; bi < barXs.length; bi++) {
            const bx = barXs[bi];
            const u = clamp(bx / L.halfArch, -0.96, 0.96, 0);
            const [, topArchY] = evalPointedArch(u, 1.0);
            const barH = Math.max(0.18, topArchY - grateBotY + 0.04);
            const bar = makeMesh(`portcullis_bar_${bi + 1}`, makeRoundedBox(0.024, barH, 0.024, 0.005, 1, 2.5), matIron);
            bar.position.set(bx, grateBotY + barH * 0.5, 0);
            const tip = makeMesh(`portcullis_spike_${bi + 1}`, tipGeo, matIron);
            tip.position.set(bx, grateBotY - 0.038, 0);
            animGroup.add(bar, tip);
        }
        tipGeo.dispose();

        const railYs = [grateBotY + 0.06, grateBotY + 0.26];
        for (let ri = 0; ri < railYs.length; ri++) {
            const ry = railYs[ri];
            if (ry >= L.apexY - 0.08) continue;
            const tFrac = Math.pow(clamp(1.0 - (ry - L.springY) / L.archRise, 0.05, 1.0, 0.5), 1 / 1.72);
            const railW = Math.max(0.28, L.archW * Math.pow(tFrac, 0.88) + 0.04);
            const rail = markNamedPart(makeMesh(`portcullis_rail_${ri + 1}`, makeRoundedBox(railW, 0.028, 0.018, 0.004, 1, 2.5), matIron));
            rail.position.set(0, ry, 0.018);
            animGroup.add(rail);
        }

        // Twin Forged Iron Lantern Sconces (Front Pier Faces)
        const sconceY = Math.min(L.springY + 0.16, 1.66);
        const sconceX = clamp(L.halfArch + L.sidePierW * 0.5, 0.72, 0.84, 0.78);
        const cageGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.058, 0.03], [0.052, 0.045], [0, 0.045]
        ], 6);
        const roofGeo = makeLatheProfile([
            [0, 0], [0.066, 0], [0.045, 0.045], [0.012, 0.09], [0, 0.10]
        ], 6);
        const glassGeo = new THREE.CylinderGeometry(0.046, 0.040, 0.115, 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.030, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * sconceX;
            const zFace = L.wallD * 0.5;
            const backplate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.065, 0.18, 0.022, 0.006, 1, 2.6), matIron);
            backplate.position.set(sx, sconceY, zFace + 0.008);
            const armGeo = makeTaperedTube([
                [sx, sconceY - 0.04, zFace + 0.005],
                [sx, sconceY - 0.02, zFace + 0.075],
                [sx, sconceY + 0.03, zFace + 0.125]
            ], [0.014, 0.012, 0.011], 8, 6);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            armGeo.dispose();

            const lBase = makeMesh(`lantern_base_${tag}`, cageGeo, matIron);
            lBase.position.set(sx, sconceY + 0.02, zFace + 0.125);
            const lGlass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
            lGlass.position.set(sx, sconceY + 0.115, zFace + 0.125);
            const lRoof = makeMesh(`lantern_roof_${tag}`, roofGeo, matIron);
            lRoof.position.set(sx, sconceY + 0.172, zFace + 0.125);
            const lFlame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
            lFlame.position.set(sx, sconceY + 0.112, zFace + 0.125);
            animGroup.add(backplate, arm, lBase, lGlass, lRoof, lFlame);
        }
        cageGeo.dispose();
        roofGeo.dispose();
        glassGeo.dispose();
        flameGeo.dispose();
    }

    // 9. Hero Asymmetric Detail: Forged Brass/Iron Wall Shackle Ring on Left Inner Jamb
    const rRing = 0.048;
    const shackleMount = makeMesh('jamb_shackle_mount', makeRoundedBox(0.026, 0.072, 0.072, 0.006, 1, 2.5), matBrass);
    shackleMount.position.set(-L.halfArch + 0.008, 1.12, 0.04);
    const shackleRingGeo = new THREE.TorusGeometry(rRing, 0.010, 6, 12);
    const shackleRing = makeMesh('jamb_shackle_ring', shackleRingGeo, matIron);
    shackleRing.position.set(-L.halfArch + 0.024, 1.07, 0.04);
    shackleRing.rotation.y = Math.PI * 0.5;
    shackleRing.rotation.x = 0.22;
    animGroup.add(shackleMount, shackleRing);
    shackleRingGeo.dispose();

    // 10. Modular 2m Snap Sockets & Walkthrough Archway Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small'] });

    const pierColCenter = L.halfW - L.sidePierW * 0.5;
    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [pierColCenter, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-pierColCenter, L.wallH * 0.5, 0],
        halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    const headerColBot = L.apexY - 0.06;
    const headerColH = Math.max(0.24, L.wallH - headerColBot);
    addCollider({
        name: 'col_arch_header', type: 'box', parentNode: animGroup,
        center: [0, headerColBot + headerColH * 0.5, 0],
        halfExtents: [L.halfArch, headerColH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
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