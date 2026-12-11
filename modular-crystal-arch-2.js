// Asset: modular_crystal_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2m grid-locked arcane crystal archway with 3-tier masonry, faceted quartz clusters & spinning keystone core.

export const meta = {
    id: 'modular_crystal_arch',
    name: 'Modular Crystal Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall', 'arcane_light'],
    sceneTags: ['dungeon', 'crystal', 'arch', 'modular', 'arcane', 'fantasy', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_crypt', options: ['amethyst_crypt', 'aether_citadel', 'emerald_cavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.28, step: 0.08 },
        crystalClusters: { type: 'select', group: 'structure', default: 'balanced', options: ['minimal', 'balanced', 'overgrown'] },
        hasCrystalSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Crystal Arch',
            values: { colorway: 'amethyst_crypt', accentColor: '', wallHeight: 3.0, archWidth: 1.16, crystalClusters: 'balanced', hasCrystalSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Arch',
            values: { colorway: 'amethyst_crypt', accentColor: '', wallHeight: 2.6, archWidth: 0.96, crystalClusters: 'minimal', hasCrystalSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Aether Gate',
            values: { colorway: 'aether_citadel', accentColor: '', wallHeight: 3.4, archWidth: 1.28, crystalClusters: 'overgrown', hasCrystalSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Night Glow',
            values: { colorway: 'amethyst_crypt', accentColor: '#00E5FF', wallHeight: 3.0, archWidth: 1.16, crystalClusters: 'overgrown', hasCrystalSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Emerald Cavern Arch',
            values: { colorway: 'emerald_cavern', accentColor: '#3FB950', wallHeight: 3.2, archWidth: 1.04, crystalClusters: 'balanced', hasCrystalSconces: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_crystal_wall', 'modular_crystal_pillar', 'arcane_crystal_brazier', 'dungeon_rune_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_crypt', 'aether_citadel', 'emerald_cavern'], 'amethyst_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archWidth = clamp(options.archWidth, 0.96, 1.28, 1.16);
    const crystalClusters = pick(options.crystalClusters, ['minimal', 'balanced', 'overgrown'], 'balanced');
    const hasCrystalSconces = options.hasCrystalSconces !== undefined ? Boolean(options.hasCrystalSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archWidth, crystalClusters, hasCrystalSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_crypt: { stone: '#646C7C', trim: '#464D5C', brass: '#D4A24C', iron: '#353C47', crystal: '#9D5CFF', core: '#D47AFF' },
        aether_citadel: { stone: '#C4C8D4', trim: '#8A93A6', brass: '#DFB15B', iron: '#4B5566', crystal: '#38B6FF', core: '#00E5FF' },
        emerald_cavern: { stone: '#57645F', trim: '#3D4945', brass: '#C89B4B', iron: '#2F3836', crystal: '#2ECC71', core: '#52FFA8' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_crypt;
    const coreHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const wallW = 2.0;
    const wallD = 0.34;
    const corniceH = 0.22;
    const dadoH = 0.42;
    const sidePierW = (wallW - archWidth) * 0.5;
    const archHalfW = archWidth * 0.5;
    const archSpringY = wallHeight * 0.56;
    const spandrelH = wallHeight - corniceH - archSpringY;
    const archRise = Math.min(archHalfW * 0.84, spandrelH - 0.24);
    const archPeakY = archSpringY + archRise;

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD,
        corniceH,
        dadoH,
        archW: archWidth,
        archHalfW,
        sidePierW,
        archSpringY,
        spandrelH,
        archRise,
        archPeakY,
        pilasterW: Math.min(0.14, sidePierW - 0.04),
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matCrystal = makeMat('mat_crystal_shard', 'glass_clear', {
        color: crystalHex, roughness: 0.14, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.26 : 0.06,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.06,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.26, nightUseAccent: true
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('decal_arcane_keystone', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: coreHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_crypt;
        const cHex = rHex(applied.accentColor, p.core);
        const sHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_crystal_shard) {
            matByName.mat_crystal_shard.color.set(sHex);
            setDayEmissive(matByName.mat_crystal_shard, sHex, 0.06);
            setNightEmissive(matByName.mat_crystal_shard, sHex, 0.26);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.35);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.50);
        }
        if (matByName.decal_arcane_keystone) {
            setDayEmissive(matByName.decal_arcane_keystone, cHex, 0.12);
            setNightEmissive(matByName.decal_arcane_keystone, cHex, 0.85);
        }
    });

    const makeCrystalSpireGeo = (rCrystal, hCrystal) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rCrystal * 0.90, 0.012],
            [rCrystal, hCrystal * 0.66],
            [rCrystal * 0.45, hCrystal * 0.86],
            [0, hCrystal]
        ], 6);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.14);
    };

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.052, 0.014, 2, L.smoothness);
    const pilasterH = L.archSpringY - L.dadoH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.068, 0.014, 2, L.smoothness));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.045, 0.10, L.wallD + 0.095, 0.012, 2, L.smoothness));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.022, 0.044, L.wallD + 0.082, 0.008, 1, 2.6));

    const leftColNodes = [];
    const rightColNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5 - 0.004), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilasterX = sgn * (L.archHalfW + L.pilasterW * 0.5);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilasterX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(pilasterX, L.archSpringY + 0.04, 0);
        animGroup.add(cap);

        for (const [ci, cy] of [[1, L.dadoH + 0.12], [2, L.archSpringY - 0.12]]) {
            const collar = makeMesh(`pilaster_collar_${tag}_${ci}`, collarGeo, matBrass);
            collar.position.set(pilasterX, cy, 0);
            animGroup.add(collar);
        }

        if (sgn > 0) leftColNodes.push(pier, dado);
        else rightColNodes.push(pier, dado);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();
    collarGeo.dispose();

    const archPts2D = [[-L.archHalfW, L.spandrelH], [-L.archHalfW, 0]];
    const archCurve3DFront = [];
    const archCurve3DBack = [];
    const archSteps = 14;
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const ang = Math.PI * (1 - t);
        const ax = Math.cos(ang) * L.archHalfW;
        const sinA = Math.sin(ang);
        const gothicPeak = Math.pow(sinA, 1.35) * 0.055;
        const ay = sinA * (L.archRise - 0.055) + gothicPeak;
        if (i > 0 && i < archSteps) archPts2D.push([ax, ay]);
        archCurve3DFront.push([ax, L.archSpringY + ay, L.wallD * 0.5 + 0.016]);
        archCurve3DBack.push([ax, L.archSpringY + ay, -(L.wallD * 0.5 + 0.016)]);
    }
    archPts2D.push([L.archHalfW, 0], [L.archHalfW, L.spandrelH]);

    const spandrelGeo = makeBeveledExtrude(archPts2D, L.wallD - 0.016, 0.008, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 });
    const spandrel = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, L.archSpringY, 0);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const ribFrontGeo = bakeConvexEdgeHighlight(makeTaperedTube(archCurve3DFront, 0.042, 18, 8, { profile: 'rect', aspect: 1.2, normalHint: [0, 0, 1] }));
    const ribBackGeo = bakeConvexEdgeHighlight(makeTaperedTube(archCurve3DBack, 0.042, 18, 8, { profile: 'rect', aspect: 1.2, normalHint: [0, 0, -1] }));
    const archRibFront = markNamedPart(makeMesh('arch_rib_front', ribFrontGeo, matTrim));
    const archRibBack = markNamedPart(makeMesh('arch_rib_back', ribBackGeo, matTrim));
    animGroup.add(archRibFront, archRibBack);
    ribFrontGeo.dispose();
    ribBackGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceCap = makeMesh('wall_cornice_cap', makeRoundedBox(L.wallW - 0.016, 0.048, L.wallD + 0.112, 0.012, 2, L.smoothness), matStone);
    corniceCap.position.set(0, L.wallH - 0.024, 0);
    animGroup.add(corniceCap);

    const topInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.14, 0.018, 0.055, 0.005, 1, 2.4));
    const topInlay = makeMesh('cornice_top_brass_inlay', topInlayGeo, matBrass);
    topInlay.position.set(0, L.wallH + 0.005, 0);
    animGroup.add(topInlay);
    topInlayGeo.dispose();

    const keystoneH = Math.min(0.28, L.wallH - L.corniceH - L.archPeakY + 0.08);
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14, keystoneH * 0.5], [0.14, keystoneH * 0.5], [0.095, -keystoneH * 0.5], [-0.095, -keystoneH * 0.5]
    ], L.wallD + 0.10, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const keystone = markNamedPart(makeMesh('arch_keystone_housing', keystoneGeo, matTrim));
    keystone.position.set(0, L.archPeakY + 0.075, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('keystone_rune_front', keystone, matRuneDecal, [0.14, 0.14], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('keystone_rune_back', keystone, matRuneDecal, [0.14, 0.14], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.archPeakY - 0.14, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.7 }
    }));
    const rCore = 0.068;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.13], [rCore, -0.02], [rCore * 0.92, 0.03], [0, 0.13]
    ], 6), true), 0.16);
    const coreGem = markNamedPart(makeMesh('crystal_core_gem', coreGeo, matCore, false));
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    coreGeo.dispose();

    const rRing = 0.105;
    const coreRingGeo = new THREE.TorusGeometry(rRing, 0.011, 8, 20);
    const coreRingA = makeMesh('core_brass_ring_a', coreRingGeo, matBrass);
    coreRingA.rotation.x = Math.PI * 0.35;
    const coreRingB = makeMesh('core_brass_ring_b', coreRingGeo, matBrass);
    coreRingB.rotation.set(-Math.PI * 0.35, Math.PI * 0.25, 0);
    corePivot.add(coreRingA, coreRingB);
    coreRingGeo.dispose();

    const ashlarSpecs = [
        [-L.wallW * 0.5 + L.sidePierW * 0.45, L.dadoH + 0.36, L.wallD * 0.5 + 0.008],
        [L.wallW * 0.5 - L.sidePierW * 0.45, L.dadoH + 0.72, L.wallD * 0.5 + 0.008],
        [-L.wallW * 0.5 + L.sidePierW * 0.42, L.dadoH + 0.62, -(L.wallD * 0.5 + 0.008)],
        [L.wallW * 0.5 - L.sidePierW * 0.42, L.dadoH + 0.34, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(Math.min(0.18, L.sidePierW * 0.55), 0.12, 0.022, 0.006, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    const clusterDefs = [
        { x: L.archHalfW + 0.08, y: L.archSpringY + 0.07, z: L.wallD * 0.5 + 0.02, rx: 0.24, rz: -0.28, r: 0.048, h: 0.34, tier: 1 },
        { x: L.archHalfW + 0.14, y: L.archSpringY + 0.05, z: L.wallD * 0.5 + 0.03, rx: 0.36, rz: -0.52, r: 0.034, h: 0.22, tier: 1 },
        { x: -(L.archHalfW + 0.08), y: L.archSpringY + 0.07, z: L.wallD * 0.5 + 0.02, rx: 0.22, rz: 0.30, r: 0.046, h: 0.32, tier: 1 },
        { x: -(L.archHalfW + 0.14), y: L.archSpringY + 0.05, z: -(L.wallD * 0.5 + 0.02), rx: -0.28, rz: 0.42, r: 0.042, h: 0.28, tier: 1 },
        { x: L.archHalfW + 0.10, y: L.archSpringY + 0.06, z: -(L.wallD * 0.5 + 0.02), rx: -0.26, rz: -0.34, r: 0.044, h: 0.30, tier: 1 },
        { x: -0.18, y: L.archPeakY + 0.05, z: L.wallD * 0.5 + 0.03, rx: 0.30, rz: 0.48, r: 0.036, h: 0.24, tier: 1 },

        { x: 0.18, y: L.archPeakY + 0.05, z: L.wallD * 0.5 + 0.03, rx: 0.28, rz: -0.44, r: 0.038, h: 0.26, tier: 2 },
        { x: L.archHalfW + 0.06, y: L.dadoH - 0.02, z: L.wallD * 0.5 + 0.02, rx: 0.26, rz: -0.24, r: 0.044, h: 0.28, tier: 2 },
        { x: L.archHalfW + 0.12, y: L.dadoH - 0.03, z: L.wallD * 0.5 + 0.02, rx: 0.40, rz: -0.46, r: 0.030, h: 0.19, tier: 2 },
        { x: -(L.archHalfW + 0.07), y: L.dadoH - 0.02, z: L.wallD * 0.5 + 0.02, rx: 0.28, rz: 0.28, r: 0.040, h: 0.25, tier: 2 },
        { x: 0.22, y: L.archPeakY + 0.04, z: -(L.wallD * 0.5 + 0.02), rx: -0.30, rz: -0.46, r: 0.036, h: 0.24, tier: 2 },
        { x: -0.20, y: L.archPeakY + 0.04, z: -(L.wallD * 0.5 + 0.02), rx: -0.26, rz: 0.42, r: 0.034, h: 0.22, tier: 2 },

        { x: L.archHalfW + 0.18, y: L.wallH - L.corniceH - 0.10, z: L.wallD * 0.5 + 0.02, rx: 0.34, rz: -0.38, r: 0.042, h: 0.28, tier: 3 },
        { x: -(L.archHalfW + 0.18), y: L.wallH - L.corniceH - 0.10, z: L.wallD * 0.5 + 0.02, rx: 0.32, rz: 0.36, r: 0.040, h: 0.26, tier: 3 },
        { x: -(L.archHalfW + 0.08), y: L.dadoH - 0.02, z: -(L.wallD * 0.5 + 0.02), rx: -0.28, rz: 0.32, r: 0.042, h: 0.26, tier: 3 },
        { x: L.archHalfW + 0.08, y: L.dadoH - 0.02, z: -(L.wallD * 0.5 + 0.02), rx: -0.26, rz: -0.30, r: 0.038, h: 0.24, tier: 3 },
        { x: 0.08, y: L.wallH - 0.02, z: 0.04, rx: 0.14, rz: -0.22, r: 0.038, h: 0.26, tier: 3 },
        { x: -0.06, y: L.wallH - 0.02, z: -0.04, rx: -0.16, rz: 0.18, r: 0.032, h: 0.20, tier: 3 }
    ];

    const maxTier = crystalClusters === 'overgrown' ? 3 : crystalClusters === 'balanced' ? 2 : 1;
    for (let i = 0; i < clusterDefs.length; i++) {
        const c = clusterDefs[i];
        if (c.tier > maxTier) continue;
        const clampedX = Math.max(-0.92, Math.min(0.92, c.x));
        const spireGeo = makeCrystalSpireGeo(c.r, c.h);
        const spire = makeMesh(`crystal_spire_${i + 1}`, spireGeo, matCrystal);
        spire.position.set(clampedX, c.y, c.z);
        spire.rotation.set(c.rx + (rand() - 0.5) * 0.06, rand() * Math.PI, c.rz + (rand() - 0.5) * 0.06);
        animGroup.add(spire);
        spireGeo.dispose();
    }

    if (hasCrystalSconces) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.16, 0.11, 0.008, 1, 2.5));
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.022, 0.01], [0.052, 0.065], [0.038, 0.072], [0, 0.04]], 8));
        const sconceCrystalGeo = makeCrystalSpireGeo(0.036, 0.14);
        const sconceX = Math.min(0.84, L.archHalfW + L.pilasterW + 0.08);
        const sconceY = L.dadoH + pilasterH * 0.58;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bracket = makeMesh(`sconce_bracket_${tag}`, bracketGeo, matIron);
            bracket.position.set(sgn * sconceX, sconceY, L.wallD * 0.5 + 0.042);
            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sgn * sconceX, sconceY + 0.05, L.wallD * 0.5 + 0.085);
            const shard = makeMesh(`sconce_crystal_${tag}`, sconceCrystalGeo, matCore, false);
            shard.position.set(sgn * sconceX, sconceY + 0.10, L.wallD * 0.5 + 0.085);
            animGroup.add(bracket, cup, shard);
        }
        bracketGeo.dispose();
        cupGeo.dispose();
        sconceCrystalGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(leftColNodes, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightColNodes, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrel, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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