// Asset: museum_stone_arch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Neoclassical 2.0m modular museum gallery archway with walk-through colliders, fluted pilasters, radial voussoirs, and configurable crown trim.
// Presets cover limestone gallery, compact flat cornice, grand Carrara marble balustrade, night gallery lighting, and sandstone antiquity variants.

export const meta = {
    id: 'museum_stone_arch',
    name: 'Museum Stone Arch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall', 'night_sconces'],
    sceneTags: ['museum', 'gallery', 'arch', 'stone', 'classical', 'modular', 'royal_curator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_gallery', options: ['limestone_gallery', 'carrara_marble', 'sandstone_antiquity'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        archWidth: { type: 'number', group: 'proportion', default: 1.16, min: 1.00, max: 1.28, step: 0.04 },
        hasGallerySconces: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_pediment', options: ['dentil_pediment', 'balustrade_crest', 'flat_cornice'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Gallery Arch',
            values: { colorway: 'limestone_gallery', accentColor: '', wallHeight: 3.2, archWidth: 1.16, hasGallerySconces: true, topTrimStyle: 'dentil_pediment', nightMode: false }
        },
        compact_min: {
            label: 'Compact Minimal Arch',
            values: { colorway: 'limestone_gallery', accentColor: '', wallHeight: 2.8, archWidth: 1.00, hasGallerySconces: false, topTrimStyle: 'flat_cornice', nightMode: false }
        },
        grand_max: {
            label: 'Grand Marble Archway',
            values: { colorway: 'carrara_marble', accentColor: '', wallHeight: 3.6, archWidth: 1.28, hasGallerySconces: true, topTrimStyle: 'balustrade_crest', nightMode: false }
        },
        night_or_state: {
            label: 'After-Hours Gallery',
            values: { colorway: 'limestone_gallery', accentColor: '#FFAE42', wallHeight: 3.4, archWidth: 1.20, hasGallerySconces: true, topTrimStyle: 'dentil_pediment', nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Balustrade',
            values: { colorway: 'sandstone_antiquity', accentColor: '#E5B85C', wallHeight: 3.2, archWidth: 1.08, hasGallerySconces: false, topTrimStyle: 'balustrade_crest', nightMode: false }
        }
    },
    relatedAssets: ['museum_marble_display_pedestal', 'museum_velvet_stanchion_barrier', 'museum_gallery_wall_panel', 'museum_classical_column_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_gallery', 'carrara_marble', 'sandstone_antiquity'], 'limestone_gallery');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.6, 3.2);
    const archWidth = clamp(options.archWidth, 1.00, 1.28, 1.16);
    const hasGallerySconces = options.hasGallerySconces !== undefined ? Boolean(options.hasGallerySconces) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_pediment', 'balustrade_crest', 'flat_cornice'], 'dentil_pediment');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archWidth, hasGallerySconces, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_gallery: { stone: '#CFC7B8', trim: '#B3AA99', marble: '#6F6A62', brass: '#D4A24C', plaqueBg: '#2B2824', glow: '#FFAE42' },
        carrara_marble: { stone: '#E6E4DF', trim: '#C8C6C2', marble: '#56606B', brass: '#DCAD52', plaqueBg: '#242A32', glow: '#FFD078' },
        sandstone_antiquity: { stone: '#C9B08A', trim: '#A68B64', marble: '#6D543D', brass: '#C9953E', plaqueBg: '#33261B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_gallery;
    const brassHex = resolveHex(accentColor, pal.brass);
    const glowHex = resolveHex(accentColor, pal.glow);

    const sidePierW = (2.0 - archWidth) * 0.5;
    const rArch = archWidth * 0.5;
    const corniceH = 0.20;
    const friezeH = 0.24;
    const springY = 1.62;
    const corniceBotY = wallHeight - corniceH - friezeH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        archW: archWidth,
        rArch,
        sidePierW,
        dadoH: 0.44,
        springY,
        archCrownY: springY + rArch,
        friezeH,
        corniceH,
        corniceBotY,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matMarble = makeMat('mat_arch_marble', 'secondary_trim', {
        color: pal.marble, roughness: 0.42, metalness: 0.05, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: brassHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_gallery;
        const b = rHex(applied.accentColor, p.brass);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_marble) matByName.mat_arch_marble.color.set(p.marble);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(b);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.28);
            setNightEmissive(matByName.mat_arch_glow, g, 1.65);
        }
    });

    // 1. Primary Structural Piers (flush x = ±1.000m for seamless 2m tiling)
    const pierGeo = makeRoundedBox(L.sidePierW, L.springY, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoBaseGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH - 0.06, L.wallD + 0.056, 0.014, 1, L.smooth);
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.012, 0.068, L.wallD + 0.084, 0.012, 1, L.smooth));
    const pilasterW = Math.min(0.14, L.sidePierW * 0.36);
    const pilasterH = L.springY - L.dadoH - 0.08;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, pilasterH, 0.048, 0.010, 1, L.smooth));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.012, 0.088, L.wallD + 0.092, 0.014, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`arch_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.springY * 0.5, 0);
        animGroup.add(pier);

        const dadoBase = makeMesh(`arch_dado_base_${tag}`, dadoBaseGeo, matMarble);
        dadoBase.position.set(pierX, (L.dadoH - 0.06) * 0.5, 0);
        animGroup.add(dadoBase);

        const dadoCap = makeMesh(`arch_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierX, L.dadoH - 0.026, 0);
        animGroup.add(dadoCap);

        const impost = markNamedPart(makeMesh(`arch_impost_capital_${tag}`, impostGeo, matTrim));
        impost.position.set(pierX, L.springY - 0.044, 0);
        animGroup.add(impost);

        const innerPilasterX = sgn * (L.rArch + pilasterW * 0.5 + 0.018);
        for (const zSgn of [1, -1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            const pilaster = makeMesh(`arch_pilaster_${tag}_${fTag}`, pilasterGeo, matTrim);
            pilaster.position.set(innerPilasterX, L.dadoH + pilasterH * 0.5, zSgn * (L.wallD * 0.5 + 0.014));
            animGroup.add(pilaster);
        }

        const panelW = Math.max(0.14, L.sidePierW - pilasterW - 0.09);
        if (panelW >= 0.14) {
            const panelGeo = makeRecessedPanel(panelW, pilasterH * 0.78, 0.042, 0.028, 0.018, 0.006);
            const panelX = sgn * (L.wallW * 0.5 - panelW * 0.5 - 0.045);
            for (const zSgn of [1, -1]) {
                const fTag = zSgn > 0 ? 'f' : 'b';
                const panel = makeMesh(`arch_pier_niche_${tag}_${fTag}`, panelGeo, matTrim);
                panel.position.set(panelX, L.dadoH + pilasterH * 0.5, zSgn * (L.wallD * 0.5 + 0.016));
                if (zSgn < 0) panel.rotation.y = Math.PI;
                animGroup.add(panel);
            }
            panelGeo.dispose();
        }
    }
    pierGeo.dispose();
    dadoBaseGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();

    // 2. True Semicircular Arch Spandrel Header (exact x = ±1.000m flat mating faces)
    const spandrelPts = [[-1.0, L.corniceBotY], [1.0, L.corniceBotY], [1.0, L.springY]];
    const archSegs = 16;
    for (let i = 0; i <= archSegs; i++) {
        const theta = (i / archSegs) * Math.PI;
        const ax = Math.cos(theta) * L.rArch;
        const ay = L.springY + Math.sin(theta) * L.rArch;
        spandrelPts.push([ax, ay]);
    }
    spandrelPts.push([-1.0, L.springY]);
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD, 0.0, { axis: 'z', bevelSegments: 1 });
    const spandrel = markNamedPart(makeMesh('arch_spandrel_header', spandrelGeo, matStone));
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // 3. Radial Stone Voussoirs, Hero Keystone & Inner Soffit Ribs
    const voussoirCount = 9;
    const rVoussoir = L.rArch + 0.056;
    const vArcW = (Math.PI * rVoussoir) / voussoirCount * 0.88;
    const voussoirBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(vArcW, 0.125, L.wallD + 0.044, 0.010, 1, L.smooth));
    const voussoirProudGeo = bakeConvexEdgeHighlight(makeRoundedBox(vArcW * 0.96, 0.135, L.wallD + 0.058, 0.010, 1, L.smooth));

    for (let i = 0; i < voussoirCount; i++) {
        if (i === 4) continue;
        const theta = ((i + 0.5) / voussoirCount) * Math.PI;
        const isProud = i % 2 === 1;
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, isProud ? voussoirProudGeo : voussoirBaseGeo, matTrim);
        vMesh.position.set(Math.cos(theta) * rVoussoir, L.springY + Math.sin(theta) * rVoussoir, 0);
        vMesh.rotation.z = theta - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirBaseGeo.dispose();
    voussoirProudGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude([[-0.115, 0.125], [0.115, 0.125], [0.075, -0.105], [-0.075, -0.105]], L.wallD + 0.088, 0.012, { axis: 'z', cornerRadius: 0.012 })
    );
    const keystone = markNamedPart(makeMesh('arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archCrownY + 0.072, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rosetteGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.054, 0.012], [0.036, 0.024], [0, 0.028]], 12);
    for (const zSgn of [1, -1]) {
        const ros = makeMesh(`arch_keystone_rosette_${zSgn > 0 ? 'f' : 'b'}`, rosetteGeo, matBrass);
        ros.position.set(0, L.archCrownY + 0.078, zSgn * (L.wallD * 0.5 + 0.042));
        ros.rotation.x = zSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(ros);
    }
    rosetteGeo.dispose();

    const soffitGeo = makeRoundedBox(0.055, 0.022, L.wallD - 0.06, 0.005, 1, L.smooth);
    for (let s = 1; s <= 3; s++) {
        const theta = (s / 4) * Math.PI;
        const rib = makeMesh(`arch_soffit_rib_${s}`, soffitGeo, matMarble);
        rib.position.set(Math.cos(theta) * (L.rArch - 0.002), L.springY + Math.sin(theta) * (L.rArch - 0.002), 0);
        rib.rotation.z = theta - Math.PI * 0.5;
        animGroup.add(rib);
    }
    soffitGeo.dispose();

    // 4. Entablature Frieze, Main Cornice & Dual-Sided Museum Plaques
    const frieze = markNamedPart(makeMesh(
        'arch_frieze_band',
        makeRoundedBox(L.wallW, L.friezeH, L.wallD + 0.042, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matMarble
    ));
    frieze.position.set(0, L.corniceBotY + L.friezeH * 0.5, 0);
    animGroup.add(frieze);

    const cornice = markNamedPart(makeMesh(
        'arch_cornice_main',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.12, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.155, 0.028, 0.008, 1, L.smooth));
    const plaqueFront = markNamedPart(makeMesh('museum_plaque_front', plaqueFrameGeo, matBrass));
    plaqueFront.position.set(0, L.corniceBotY + L.friezeH * 0.5, L.wallD * 0.5 + 0.032);
    animGroup.add(plaqueFront);

    const plaqueBack = makeMesh('museum_plaque_back', plaqueFrameGeo, matBrass);
    plaqueBack.position.set(0, L.corniceBotY + L.friezeH * 0.5, -(L.wallD * 0.5 + 0.032));
    animGroup.add(plaqueBack);
    plaqueFrameGeo.dispose();

    const makeGalleryPlaqueMat = (name, titleText, subText) => makeCanvasDecal(name, (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = brassHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F6E6C2';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(titleText, w * 0.5, h * 0.40, w - 48);
        ctx2d.fillStyle = brassHex;
        ctx2d.font = '600 24px Georgia, serif';
        ctx2d.fillText(subText, w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.24 });

    const frontPlaqueMat = makeGalleryPlaqueMat('mat_plaque_front', 'GALLERY IV · ANTIQUITIES', 'CLASSICAL WING');
    const backPlaqueMat = makeGalleryPlaqueMat('mat_plaque_back', 'WEST ROTUNDA', 'EXHIBITION HALL');
    mountSurfaceDecal('museum_plaque_decal_f', plaqueFront, frontPlaqueMat, [0.84, 0.125], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });
    mountSurfaceDecal('museum_plaque_decal_b', plaqueBack, backPlaqueMat, [0.84, 0.125], { face: '-z', surfaceOffset: 0.0045, parent: animGroup });

    // 5. Configurable Top Trim Architecture (strictly inset within |x| <= 0.96m)
    if (topTrimStyle === 'dentil_pediment') {
        const dentilGeo = makeRoundedBox(0.088, 0.056, 0.044, 0.006, 1, L.smooth);
        for (const zSgn of [1, -1]) {
            const fTag = zSgn > 0 ? 'f' : 'b';
            for (let d = 0; d < 9; d++) {
                const dx = -0.84 + d * 0.21;
                const dentil = makeMesh(`arch_dentil_${fTag}_${d + 1}`, dentilGeo, matStone);
                dentil.position.set(dx, L.wallH - L.corniceH - 0.022, zSgn * (L.wallD * 0.5 + 0.044));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();

        const pedH = 0.28;
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.88, 0], [0.88, 0], [0, pedH]], L.wallD + 0.04, 0.012, { axis: 'z', cornerRadius: 0.014 }));
        const pediment = markNamedPart(makeMesh('arch_pediment_crown', pedGeo, matTrim));
        pediment.position.set(0, L.wallH - 0.01, 0);
        animGroup.add(pediment);
        pedGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.042, 0.04], [0.058, 0.08], [0.024, 0.13], [0, 0.15]], 10);
        const finial = markNamedPart(makeMesh('arch_pediment_finial', finialGeo, matBrass));
        finial.position.set(0, L.wallH + pedH - 0.012, 0);
        animGroup.add(finial);
        finialGeo.dispose();
    } else if (topTrimStyle === 'balustrade_crest') {
        const balH = 0.26;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, balH + 0.04, L.wallD + 0.02, 0.012, 1, L.smooth));
        for (const sgn of [-1, 1]) {
            const post = makeMesh(`arch_balustrade_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matTrim);
            post.position.set(sgn * 0.84, L.wallH + (balH + 0.04) * 0.5 - 0.01, 0);
            animGroup.add(post);
        }
        postGeo.dispose();

        const balGeo = makeLatheProfile([
            [0, 0], [0.044, 0], [0.044, 0.03], [0.024, 0.06], [0.048, 0.13],
            [0.022, 0.20], [0.040, 0.23], [0.040, balH], [0, balH]
        ], 10);
        for (let b = 0; b < 5; b++) {
            const bx = -0.56 + b * 0.28;
            const bal = makeMesh(`arch_baluster_${b + 1}`, balGeo, matStone);
            bal.position.set(bx, L.wallH - 0.01, 0);
            animGroup.add(bal);
        }
        balGeo.dispose();

        const coping = markNamedPart(makeMesh('arch_balustrade_coping', bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.068, L.wallD + 0.06, 0.012, 1, L.smooth)), matTrim));
        coping.position.set(0, L.wallH + balH + 0.018, 0);
        animGroup.add(coping);
    } else {
        const flatCap = markNamedPart(makeMesh('arch_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.072, L.wallD + 0.06, 0.014, 1, L.smooth)), matStone));
        flatCap.position.set(0, L.wallH + 0.026, 0);
        animGroup.add(flatCap);
    }

    // 6. Subtle Ashlar Relief Stones & Asymmetric Curator Guide Badge
    const ashlarGeo = makeRoundedBox(0.18, 0.10, 0.020, 0.006, 1, L.smooth);
    const ashlarCoords = [
        [-0.78, L.springY + 0.34, L.wallD * 0.5 + 0.004],
        [0.76, L.springY + 0.42, L.wallD * 0.5 + 0.004],
        [-0.75, L.springY + 0.38, -(L.wallD * 0.5 + 0.004)],
        [0.78, L.springY + 0.28, -(L.wallD * 0.5 + 0.004)]
    ];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const ash = makeMesh(`arch_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        ash.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        ash.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(ash);
    }
    ashlarGeo.dispose();

    const guideX = -(L.wallW * 0.5 - L.sidePierW * 0.5);
    const guideBadge = markNamedPart(makeMesh('curator_guide_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.022, 0.006, 1, L.smooth)), matBrass));
    guideBadge.position.set(guideX, 1.32, L.wallD * 0.5 + 0.024);
    animGroup.add(guideBadge);

    // 7. Optional Twin Brass Gallery Sconces
    if (hasGallerySconces) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.18, 0.026, 0.008, 1, L.smooth));
        const armGeo = makeRoundedBox(0.032, 0.032, 0.11, 0.006, 1, L.smooth);
        const capGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.044, 0.032], [0.016, 0.062], [0, 0.072]], 10);
        const globeGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.048, 0.045], [0.044, 0.11], [0.030, 0.13], [0, 0.13]], 12);
        const bulbGeo = new THREE.OctahedronGeometry(0.024, 1);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
            const sy = 1.82;
            const sz = L.wallD * 0.5 + 0.012;

            const plate = markNamedPart(makeMesh(`sconce_backplate_${tag}`, plateGeo, matBrass));
            plate.position.set(sx, sy, sz);
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
            arm.position.set(sx, sy - 0.02, sz + 0.055);
            const globe = makeMesh(`sconce_globe_${tag}`, globeGeo, matGlass, false);
            globe.position.set(sx, sy - 0.01, sz + 0.10);
            const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matBrass);
            cap.position.set(sx, sy + 0.115, sz + 0.10);
            const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(sx, sy + 0.055, sz + 0.10);
            animGroup.add(plate, arm, globe, cap, bulb);
        }
        plateGeo.dispose();
        armGeo.dispose();
        capGeo.dispose();
        globeGeo.dispose();
        bulbGeo.dispose();
    }

    // 8. Modular Snap Sockets & Walk-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 - L.sidePierW * 0.5, 1.32, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small'] });

    const pierColX = L.wallW * 0.5 - L.sidePierW * 0.5;
    addCollider({ name: 'col_pier_l', type: 'box', parentNode: animGroup, center: [pierColX, L.springY * 0.5, 0], halfExtents: [L.sidePierW * 0.5, L.springY * 0.5, L.wallD * 0.52], layer: 'architecture' });
    addCollider({ name: 'col_pier_r', type: 'box', parentNode: animGroup, center: [-pierColX, L.springY * 0.5, 0], halfExtents: [L.sidePierW * 0.5, L.springY * 0.5, L.wallD * 0.52], layer: 'architecture' });
    const headerColH = L.wallH - L.archCrownY + 0.04;
    addCollider({ name: 'col_arch_header', type: 'box', parentNode: animGroup, center: [0, L.archCrownY - 0.02 + headerColH * 0.5, 0], halfExtents: [L.wallW * 0.5, headerColH * 0.5, L.wallD * 0.56], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}