// Asset: dwarven_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular Dwarven octagonal stone archway with bronze inlays,
// stepped dado plinths, rune frieze decals, selectable crown silhouette, and forged wall braziers.

export const meta = {
    id: 'dwarven_arch',
    name: 'Dwarven Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['dwarven', 'arch', 'dungeon', 'modular', 'stone', 'bronze', 'fantasy', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhill_basalt', options: ['ironhill_basalt', 'khazad_granite', 'deep_forge_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.16, min: 1.04, max: 1.28, step: 0.06 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        crownStyle: { type: 'select', group: 'structure', default: 'stepped_battlement', options: ['stepped_battlement', 'rune_pediment', 'flat_lintel'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ironhill Bastion Arch',
            values: { colorway: 'ironhill_basalt', accentColor: '', wallHeight: 3.0, archSpan: 1.16, hasBraziers: true, crownStyle: 'stepped_battlement', nightMode: false }
        },
        compact_min: {
            label: 'Low Tunnel Lintel',
            values: { colorway: 'ironhill_basalt', accentColor: '', wallHeight: 2.6, archSpan: 1.04, hasBraziers: false, crownStyle: 'flat_lintel', nightMode: false }
        },
        grand_max: {
            label: 'Grand Khazad Hall Arch',
            values: { colorway: 'khazad_granite', accentColor: '', wallHeight: 3.4, archSpan: 1.28, hasBraziers: true, crownStyle: 'rune_pediment', nightMode: false }
        },
        night_or_state: {
            label: 'Deep Forge Night Watch',
            values: { colorway: 'deep_forge_obsidian', accentColor: '#FF9E2C', wallHeight: 3.0, archSpan: 1.22, hasBraziers: true, crownStyle: 'stepped_battlement', nightMode: true }
        },
        alt_silhouette: {
            label: 'Runic Granite Pediment',
            values: { colorway: 'khazad_granite', accentColor: '#00E5FF', wallHeight: 3.2, archSpan: 1.10, hasBraziers: false, crownStyle: 'rune_pediment', nightMode: false }
        }
    },
    relatedAssets: ['dwarven_forge_anvil', 'dwarven_rune_pillar', 'dwarven_iron_gate', 'dwarven_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhill_basalt', 'khazad_granite', 'deep_forge_obsidian'], 'ironhill_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 1.04, 1.28, 1.16);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const crownStyle = pick(options.crownStyle, ['stepped_battlement', 'rune_pediment', 'flat_lintel'], 'stepped_battlement');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasBraziers, crownStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ironhill_basalt: { stone: '#646C77', trim: '#474E59', bronze: '#D4A24C', iron: '#353B44', ember: '#FF9E2C', plaqueBg: '#3A404A' },
        khazad_granite: { stone: '#8E8A82', trim: '#635F57', bronze: '#C9963F', iron: '#3E4248', ember: '#FF8A2B', plaqueBg: '#4C4942' },
        deep_forge_obsidian: { stone: '#494E58', trim: '#323740', bronze: '#D8A852', iron: '#282D34', ember: '#FF6B2B', plaqueBg: '#262A32' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironhill_basalt;
    const emberHex = resolveHex(accentColor, pal.ember);

    const wallW = 2.0;
    const corniceH = 0.24;
    const archPeakY = Math.min(wallHeight - corniceH - 0.36, 2.18);
    const archSpringY = Math.min(archPeakY - 0.42, 1.52);

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH,
        archW: archSpan,
        sidePierW: (wallW - archSpan) * 0.5,
        pierH: wallHeight - corniceH,
        archSpringY,
        archPeakY,
        headerH: wallHeight - corniceH - archPeakY,
        chamferW: 0.26,
        chamferH: archPeakY - archSpringY,
        smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4))
    });

    const matStone = makeMat('mat_dwarf_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matTrim = makeMat('mat_dwarf_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matBronze = makeMat('mat_dwarf_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_dwarf_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: emberHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRunePlaque = makeCanvasDecal('mat_dwarf_rune_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(8, 8, w - 16, h - 16);

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.strokeStyle = emberHex;
        ctx.lineWidth = 5;
        ctx.lineJoin = 'miter';

        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 36);
        ctx.lineTo(cx + 34, cy);
        ctx.lineTo(cx, cy + 36);
        ctx.lineTo(cx - 34, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy - 22);
        ctx.lineTo(cx, cy + 22);
        ctx.moveTo(cx - 16, cy - 10);
        ctx.lineTo(cx, cy - 24);
        ctx.lineTo(cx + 16, cy - 10);
        ctx.stroke();

        for (const sgn of [-1, 1]) {
            const bx = cx + sgn * 96;
            ctx.strokeStyle = pal.bronze;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(bx - sgn * 42, cy - 28);
            ctx.lineTo(bx + sgn * 10, cy - 28);
            ctx.lineTo(bx + sgn * 28, cy);
            ctx.lineTo(bx + sgn * 10, cy + 28);
            ctx.lineTo(bx - sgn * 42, cy + 28);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(bx - sgn * 24, cy - 14);
            ctx.lineTo(bx - sgn * 4, cy);
            ctx.lineTo(bx - sgn * 24, cy + 14);
            ctx.stroke();

            const rx = cx + sgn * 168;
            ctx.beginPath();
            ctx.moveTo(rx, cy - 26);
            ctx.lineTo(rx, cy + 26);
            ctx.moveTo(rx - sgn * 14, cy - 12);
            ctx.lineTo(rx, cy - 26);
            ctx.lineTo(rx + sgn * 14, cy - 12);
            ctx.moveTo(rx - sgn * 14, cy + 12);
            ctx.lineTo(rx, cy + 26);
            ctx.lineTo(rx + sgn * 14, cy + 12);
            ctx.stroke();
        }
    }, {
        width: 512,
        height: 160,
        roughness: 0.42,
        metalness: 0.35,
        transparent: true,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhill_basalt;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_dwarf_stone) matByName.mat_dwarf_stone.color.set(p.stone);
        if (matByName.mat_dwarf_trim) matByName.mat_dwarf_trim.color.set(p.trim);
        if (matByName.mat_dwarf_bronze) matByName.mat_dwarf_bronze.color.set(p.bronze);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(eHex);
            setDayEmissive(matByName.mat_dwarf_rune, eHex, 0.32);
            setNightEmissive(matByName.mat_dwarf_rune, eHex, 1.55);
        }
        if (matByName.mat_dwarf_rune_plaque) {
            setDayEmissive(matByName.mat_dwarf_rune_plaque, eHex, 0.14);
            setNightEmissive(matByName.mat_dwarf_rune_plaque, eHex, 0.65);
        }
    });

    const pierGeo = makeRoundedBox(L.sidePierW, L.pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoW = L.sidePierW - 0.012;
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.06, 0.014, 1, L.smoothness));
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(dadoW - 0.012, 0.048, L.wallD + 0.082, 0.010, 1, L.smoothness));
    const pilasterH = L.archSpringY - L.dadoH + 0.04;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, pilasterH, L.wallD + 0.056, 0.012, 1, L.smoothness));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175, 0.095, L.wallD + 0.088, 0.012, 1, L.smoothness));
    const pilasterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155, 0.042, L.wallD + 0.076, 0.008, 1, L.smoothness));

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dadoX = sgn * (L.wallW * 0.5 - dadoW * 0.5 - 0.006);
        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim));
        dado.position.set(dadoX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`dado_bronze_cap_${tag}`, dadoCapGeo, matBronze);
        dadoCap.position.set(dadoX, L.dadoH + 0.016, 0);
        animGroup.add(dadoCap);

        const pilX = sgn * (L.archW * 0.5 + 0.085);
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(pilX, L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const pilCap = makeMesh(`pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        pilCap.position.set(pilX, L.archSpringY + 0.04, 0);
        animGroup.add(pilCap);

        const pilBand = makeMesh(`pilaster_bronze_band_${tag}`, pilasterBandGeo, matBronze);
        pilBand.position.set(pilX, L.dadoH + pilasterH * 0.52, 0);
        animGroup.add(pilBand);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    pilasterBandGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.archW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    headerMesh.position.set(0, L.archPeakY + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const haunchPtsL = [
        [0, 0],
        [L.chamferW, L.chamferH],
        [0, L.chamferH]
    ];
    const haunchGeoL = makeBeveledExtrude(haunchPtsL, L.wallD - 0.016, 0.010, { axis: 'z', cornerRadius: 0.008 });
    const haunchPtsR = [
        [0, 0],
        [0, L.chamferH],
        [-L.chamferW, L.chamferH]
    ];
    const haunchGeoR = makeBeveledExtrude(haunchPtsR, L.wallD - 0.016, 0.010, { axis: 'z', cornerRadius: 0.008 });

    const haunchL = markNamedPart(makeMesh('arch_haunch_l', haunchGeoL, matTrim));
    haunchL.position.set(-L.archW * 0.5 - 0.008, L.archSpringY, 0);
    const haunchR = markNamedPart(makeMesh('arch_haunch_r', haunchGeoR, matTrim));
    haunchR.position.set(L.archW * 0.5 + 0.008, L.archSpringY, 0);
    animGroup.add(haunchL, haunchR);
    haunchGeoL.dispose();
    haunchGeoR.dispose();

    const ribD = L.wallD + 0.064;
    const slopeLen = Math.hypot(L.chamferW, L.chamferH) + 0.08;
    const slopeAng = Math.atan2(L.chamferH, L.chamferW);
    const slopeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.095, ribD, 0.012, 1, L.smoothness));
    const slopeInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen * 0.78, 0.028, ribD + 0.018, 0.006, 1, L.smoothness));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const midX = sgn * (L.archW * 0.5 - L.chamferW * 0.5 + 0.025);
        const midY = L.archSpringY + L.chamferH * 0.5 + 0.02;
        const rib = markNamedPart(makeMesh(`arch_voussoir_slope_${tag}`, slopeRibGeo, matTrim));
        rib.position.set(midX, midY, 0);
        rib.rotation.z = sgn * -slopeAng;
        animGroup.add(rib);

        const inlay = makeMesh(`arch_bronze_inlay_${tag}`, slopeInlayGeo, matBronze);
        inlay.position.set(midX, midY, 0);
        inlay.rotation.z = sgn * -slopeAng;
        animGroup.add(inlay);
    }
    slopeRibGeo.dispose();
    slopeInlayGeo.dispose();

    const topSpanW = L.archW - L.chamferW * 2 + 0.14;
    const topLintel = markNamedPart(makeMesh(
        'arch_voussoir_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(topSpanW, 0.105, ribD, 0.012, 1, L.smoothness)),
        matTrim
    ));
    topLintel.position.set(0, L.archPeakY + 0.025, 0);
    animGroup.add(topLintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.145, 0.16], [0.145, 0.16], [0.092, -0.135], [-0.092, -0.135]],
        L.wallD + 0.108,
        0.014,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archPeakY + 0.055, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const keyPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.088, 0.098], [0.088, 0.098], [0.056, -0.082], [-0.056, -0.082]],
        L.wallD + 0.126,
        0.008,
        { axis: 'z', cornerRadius: 0.006 }
    ));
    const keyPlate = makeMesh('keystone_bronze_inlay', keyPlateGeo, matBronze);
    keyPlate.position.set(0, L.archPeakY + 0.055, 0);
    animGroup.add(keyPlate);
    keyPlateGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    for (const zSgn of [1, -1]) {
        const gem = makeMesh(`keystone_rune_gem_${zSgn > 0 ? 'f' : 'b'}`, gemGeo, matRune, false);
        gem.scale.set(0.82, 1.35, 0.55);
        gem.position.set(0, L.archPeakY + 0.055, zSgn * (L.wallD * 0.5 + 0.068));
        animGroup.add(gem);
    }
    gemGeo.dispose();

    const friezeW = L.wallW - 0.04;
    const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(friezeW, 0.038, 0.026, 0.006, 1, L.smoothness));
    for (const zSgn of [1, -1]) {
        const fBar = makeMesh(`frieze_bronze_bar_${zSgn > 0 ? 'f' : 'b'}`, friezeGeo, matBronze);
        fBar.position.set(0, L.wallH - L.corniceH - 0.022, zSgn * (L.wallD * 0.5 + 0.008));
        animGroup.add(fBar);
    }
    friezeGeo.dispose();

    const plaqueW = Math.min(L.archW - 0.14, 0.84);
    const plaqueH = Math.min(L.headerH - 0.18, 0.24);
    if (plaqueH >= 0.12) {
        const plaqueOffsetY = (L.archPeakY + L.headerH * 0.5) - (L.archPeakY + 0.22);
        const decalYOffset = Math.max(0.02, -plaqueOffsetY + 0.04);
        mountSurfaceDecal('rune_plaque_front', headerMesh, matRunePlaque, [plaqueW, plaqueH], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, decalYOffset],
            conformToSurface: 'auto'
        });
        mountSurfaceDecal('rune_plaque_back', headerMesh, matRunePlaque, [plaqueW, plaqueH], {
            face: '-z',
            surfaceOffset: 0.0045,
            offsetUV: [0, decalYOffset],
            conformToSurface: 'auto'
        });
    }

    const ashlarSpecs = [
        [-0.82, 0.88, 1, 0.20, 0.13],
        [0.81, 1.24, 1, 0.22, 0.14],
        [-0.80, 1.98, 1, 0.22, 0.13],
        [0.82, 2.18, 1, 0.18, 0.12],
        [-0.81, 1.12, -1, 0.22, 0.14],
        [0.80, 1.86, -1, 0.20, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        if (ay + ah * 0.5 < L.pierH - 0.08 && Math.abs(ax) + aw * 0.5 <= 0.96) {
            const aMesh = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.028, 0.007, 1, L.smoothness), matTrim);
            aMesh.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.006));
            animGroup.add(aMesh);
        }
    }

    const rRivet = 0.015;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.024, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetPositions = [
        [-0.84, L.dadoH + 0.016, 1],
        [0.84, L.dadoH + 0.016, 1],
        [-0.84, L.wallH - L.corniceH - 0.022, 1],
        [0.84, L.wallH - L.corniceH - 0.022, 1],
        [-0.84, L.dadoH + 0.016, -1],
        [0.84, L.dadoH + 0.016, -1],
        [-0.84, L.wallH - L.corniceH - 0.022, -1],
        [0.84, L.wallH - L.corniceH - 0.022, -1]
    ];
    for (let i = 0; i < rivetPositions.length; i++) {
        const [rx, ry, zSgn] = rivetPositions[i];
        const rMesh = makeMesh(`bronze_rivet_${i + 1}`, rivetGeo, matIron);
        rMesh.position.set(rx, ry, zSgn * (L.wallD * 0.5 + 0.022));
        animGroup.add(rMesh);
    }
    rivetGeo.dispose();

    const crownTopY = L.wallH;
    if (crownStyle === 'stepped_battlement') {
        const merlonPositions = [-0.66, 0.0, 0.66];
        const merlonW = 0.42;
        const merlonH = 0.24;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, L.wallD + 0.04, 0.012, 1, L.smoothness));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW - 0.06, 0.045, L.wallD + 0.064, 0.008, 1, L.smoothness));
        for (let i = 0; i < merlonPositions.length; i++) {
            const mx = merlonPositions[i];
            const merlon = markNamedPart(makeMesh(`crown_merlon_${i + 1}`, merlonGeo, matTrim));
            merlon.position.set(mx, crownTopY + merlonH * 0.5 - 0.015, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`crown_merlon_cap_${i + 1}`, merlonCapGeo, matBronze);
            mCap.position.set(mx, crownTopY + merlonH - 0.002, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (crownStyle === 'rune_pediment') {
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.84, 0], [0.84, 0], [0.52, 0.26], [0, 0.38], [-0.52, 0.26]],
            L.wallD + 0.048,
            0.014,
            { axis: 'z', cornerRadius: 0.010 }
        ));
        const pediment = markNamedPart(makeMesh('crown_rune_pediment', pedGeo, matTrim));
        pediment.position.set(0, crownTopY - 0.018, 0);
        animGroup.add(pediment);
        pedGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.18, 0], [0.18, 0], [0, 0.19]],
            L.wallD + 0.072,
            0.008,
            { axis: 'z', cornerRadius: 0.006 }
        ));
        const crest = makeMesh('crown_pediment_crest', crestGeo, matBronze);
        crest.position.set(0, crownTopY + 0.22, 0);
        animGroup.add(crest);
        crestGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.14, L.wallD + 0.02, 0.010, 1, L.smoothness));
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`crown_pediment_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBronze);
            fin.position.set(sgn * 0.82, crownTopY + 0.055, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    } else {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.068, 0.055, 0.008, 1, L.smoothness));
        const dentilXs = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75];
        for (let i = 0; i < dentilXs.length; i++) {
            const dentilF = makeMesh(`crown_dentil_f_${i + 1}`, dentilGeo, matBronze);
            dentilF.position.set(dentilXs[i], L.wallH - L.corniceH - 0.025, L.wallD * 0.5 + 0.022);
            animGroup.add(dentilF);
        }
        dentilGeo.dispose();
    }

    if (hasBraziers) {
        const rBowl = 0.092;
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.036, 0.0],
            [0.056, 0.032],
            [rBowl, 0.095],
            [rBowl * 0.94, 0.118],
            [rBowl * 0.72, 0.118],
            [rBowl * 0.56, 0.058],
            [0.0, 0.058]
        ], 8);
        const bowlRimGeo = makeLatheProfile([
            [0.0, 0.0],
            [rBowl + 0.012, 0.0],
            [rBowl + 0.012, 0.024],
            [rBowl - 0.014, 0.024],
            [0.0, 0.024]
        ], 8);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.24, 0.036, 0.008, 1, L.smoothness));
        const rEmber = 0.052;
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(rEmber, 0));
        const ringGeo = new THREE.TorusGeometry(0.044, 0.010, 6, 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * Math.min(0.84, L.archW * 0.5 + L.sidePierW * 0.54);
            const by = 1.62;
            const faceZ = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, plateGeo, matIron));
            plate.position.set(bx, by, faceZ + 0.008);
            animGroup.add(plate);

            makeStrutBetween(
                `brazier_arm_${tag}`,
                [bx, by - 0.06, faceZ + 0.012],
                [bx, by + 0.03, faceZ + 0.155],
                [0.018, 0.015],
                matIron,
                { embed: 0.018, radialSeg: 6, parent: animGroup }
            );

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by + 0.02, faceZ + 0.165);
            animGroup.add(bowl);

            const rim = makeMesh(`brazier_rim_${tag}`, bowlRimGeo, matBronze);
            rim.position.set(bx, by + 0.118, faceZ + 0.165);
            animGroup.add(rim);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matRune, false));
            ember.scale.set(0.95, 1.38, 0.95);
            ember.position.set(bx, by + 0.155, faceZ + 0.165);
            animGroup.add(ember);

            const backPlate = makeMesh(`back_bracket_plate_${tag}`, plateGeo, matIron);
            backPlate.scale.set(0.82, 0.65, 1.0);
            backPlate.position.set(bx, by - 0.08, -faceZ - 0.008);
            animGroup.add(backPlate);

            const backRing = makeMesh(`back_bracket_ring_${tag}`, ringGeo, matBronze);
            backRing.position.set(bx, by - 0.11, -faceZ - 0.036);
            animGroup.add(backRing);
        }
        bowlGeo.dispose();
        bowlRimGeo.dispose();
        plateGeo.dispose();
        emberGeo.dispose();
        ringGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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