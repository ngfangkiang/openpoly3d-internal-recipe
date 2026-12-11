// Asset: modular_crystal_palace_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Crystal Palace Wall Module (3-Tier Marble Dado-Shaft-Cornice + Faceted Crystal Bay)
// Archetype: modular_2m_kit | Rig: static_diorama | Align: locked

export const meta = {
    id: 'modular_crystal_palace_wall',
    name: 'Modular Crystal Palace Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'crystal_window_alcove'],
    sceneTags: ['palace', 'crystal', 'wall', 'modular', 'royal', 'architecture', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alabaster_gold', options: ['alabaster_gold', 'amethyst_royal', 'frost_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        windowStyle: { type: 'select', group: 'structure', default: 'lancet_arch', options: ['lancet_arch', 'faceted_rose', 'solid_relief'] },
        hasCrystalSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alabaster Lancet Palace', values: { colorway: 'alabaster_gold', accentColor: '', wallHeight: 3.0, windowStyle: 'lancet_arch', hasCrystalSconces: true, nightMode: false } },
        compact_min: { label: 'Compact Relief Wall', values: { colorway: 'alabaster_gold', accentColor: '', wallHeight: 2.6, windowStyle: 'solid_relief', hasCrystalSconces: false, nightMode: false } },
        grand_max: { label: 'Grand Amethyst Hall', values: { colorway: 'amethyst_royal', accentColor: '', wallHeight: 3.4, windowStyle: 'lancet_arch', hasCrystalSconces: true, nightMode: false } },
        night_or_state: { label: 'Sapphire Rose Night', values: { colorway: 'frost_sapphire', accentColor: '#00E5FF', wallHeight: 3.0, windowStyle: 'faceted_rose', hasCrystalSconces: true, nightMode: true } },
        alt_silhouette: { label: 'Amethyst Rose Gallery', values: { colorway: 'amethyst_royal', accentColor: '#FF6BD6', wallHeight: 3.2, windowStyle: 'faceted_rose', hasCrystalSconces: false, nightMode: false } }
    },
    relatedAssets: ['modular_crystal_palace_arch_gate', 'modular_crystal_palace_corner_pillar', 'crystal_palace_chandelier', 'crystal_palace_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alabaster_gold', 'amethyst_royal', 'frost_sapphire'], 'alabaster_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const windowStyle = pick(options.windowStyle, ['lancet_arch', 'faceted_rose', 'solid_relief'], 'lancet_arch');
    const hasCrystalSconces = options.hasCrystalSconces !== undefined ? Boolean(options.hasCrystalSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, windowStyle, hasCrystalSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alabaster_gold: { marble: '#EAE6DF', trim: '#CFC7BA', gold: '#D8A94A', glass: '#8FD9F8', crystal: '#38E0FF', motifBg: '#DDD5C7' },
        amethyst_royal: { marble: '#DFD8E8', trim: '#B3A4C4', gold: '#DFB158', glass: '#C8A2FF', crystal: '#E056FD', motifBg: '#C6B8D6' },
        frost_sapphire: { marble: '#DCE7F2', trim: '#A9BDD1', gold: '#C5D2DF', glass: '#7CC6FE', crystal: '#00E5FF', motifBg: '#BCCEE0' }
    };
    const pal = PALETTES[colorway] || PALETTES.alabaster_gold;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const plinthH = 0.14;
    const dadoBandH = 0.38;
    const dadoCapH = 0.10;
    const alcoveBotY = plinthH + dadoBandH + dadoCapH;
    const corniceFriezeH = 0.11;
    const corniceCrownH = 0.13;
    const corniceH = corniceFriezeH + corniceCrownH;
    const headerH = 0.22;
    const shaftH = wallHeight - corniceH - alcoveBotY;
    const alcoveH = shaftH - headerH;
    const alcoveW = 1.00;
    const sidePierW = (2.0 - alcoveW) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        plinthH,
        dadoBandH,
        dadoCapH,
        dadoTopY: plinthH + dadoBandH,
        alcoveBotY,
        corniceFriezeH,
        corniceCrownH,
        corniceH,
        shaftH,
        headerH,
        alcoveW,
        alcoveH,
        alcoveTopY: alcoveBotY + alcoveH,
        sidePierW,
        pierCenterX: 1.0 - sidePierW * 0.5
    });

    const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matMarble = makeMat('mat_palace_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.85, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_palace_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.88, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matGold = makeMat('mat_palace_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_palace_crystal_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matCrystal = makeMat('mat_palace_crystal_core', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.22,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMotifDecal = makeCanvasDecal('mat_palace_filigree_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.motifBg,
            primaryColor: pal.gold,
            accentColor: crystalHex,
            transparentBg: true
        });
    }, {
        width: 256, height: 256, roughness: 0.36, metalness: 0.42,
        transparent: true, alphaTest: 0.35, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alabaster_gold;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_palace_marble) matByName.mat_palace_marble.color.set(p.marble);
        if (matByName.mat_palace_trim) matByName.mat_palace_trim.color.set(p.trim);
        if (matByName.mat_palace_gold) matByName.mat_palace_gold.color.set(p.gold);
        if (matByName.mat_palace_crystal_glass) matByName.mat_palace_crystal_glass.color.set(p.glass);
        if (matByName.mat_palace_crystal_core) {
            matByName.mat_palace_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_palace_crystal_core, cHex, 0.28);
            setNightEmissive(matByName.mat_palace_crystal_core, cHex, 1.45);
        }
    });

    // 1. Tier 1: Plinth & Dado Base (strictly flat at x = ±1.000m, zero vertical overlap)
    const plinth = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dadoBand = markNamedPart(makeMesh(
        'wall_dado_band',
        makeRoundedBox(L.wallW, L.dadoBandH, L.wallD + 0.024, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matMarble
    ));
    dadoBand.position.set(0, L.plinthH + L.dadoBandH * 0.5, 0);
    animGroup.add(dadoBand);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        makeRoundedBox(L.wallW, L.dadoCapH, L.wallD + 0.052, 0.014, { segments: 2, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    dadoCap.position.set(0, L.dadoTopY + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    // Recessed gilded dado wainscoting inlays on both front (+Z) and rear (-Z)
    const dadoFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.68, 0.24, 0.024, 0.036, 0.014, 0.006));
    for (const zSgn of [1, -1]) {
        const faceTag = zSgn > 0 ? 'front' : 'back';
        for (const xSgn of [-1, 1]) {
            const sideTag = xSgn > 0 ? 'l' : 'r';
            const inlay = makeMesh(`dado_inlay_${faceTag}_${sideTag}`, dadoFrameGeo, matGold);
            inlay.position.set(xSgn * 0.52, L.plinthH + L.dadoBandH * 0.5, zSgn * (L.wallD * 0.5 + 0.018));
            if (zSgn < 0) inlay.rotation.y = Math.PI;
            animGroup.add(inlay);
        }
    }
    dadoFrameGeo.dispose();

    // Filigree crest decals mounted on front and back dado center
    mountSurfaceDecal('dado_crest_front', dadoBand, matMotifDecal, [0.26, 0.26], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('dado_crest_back', dadoBand, matMotifDecal, [0.26, 0.26], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Tier 2: Structural Side Piers & Header Spandrel (flush butt at x = ±0.50m, flat at x = ±1.000m)
    const pierGeo = makeRoundedBox(L.sidePierW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matMarble));
        pier.position.set(sgn * L.pierCenterX, L.alcoveBotY + L.shaftH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'wall_header_spandrel',
        makeRoundedBox(L.alcoveW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matMarble
    ));
    headerMesh.position.set(0, L.alcoveTopY + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    // Carved marble ashlar relief blocks inboard of x = ±0.88m for anti-tiling rhythm
    const reliefGeo = makeRoundedBox(0.22, 0.12, 0.022, 0.006, 1, sm);
    const reliefCoords = [
        [-0.78, L.alcoveBotY + L.shaftH * 0.28, L.wallD * 0.5 + 0.008],
        [0.78, L.alcoveBotY + L.shaftH * 0.68, L.wallD * 0.5 + 0.008],
        [-0.78, L.alcoveBotY + L.shaftH * 0.62, -(L.wallD * 0.5 + 0.008)],
        [0.78, L.alcoveBotY + L.shaftH * 0.30, -(L.wallD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < reliefCoords.length; i++) {
        const rBlock = makeMesh(`wall_marble_relief_${i + 1}`, reliefGeo, matTrim);
        rBlock.position.set(reliefCoords[i][0], reliefCoords[i][1], reliefCoords[i][2]);
        animGroup.add(rBlock);
    }
    reliefGeo.dispose();

    // Fluted/beveled pilasters flanking the central bay (strictly inside |x| <= 0.66m)
    const pilasterH = L.shaftH - 0.16;
    const pilasterShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, pilasterH, 0.055, 0.012, 2, sm));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.08, 0.082, 0.010, 1, sm));
    const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.08, 0.076, 0.010, 1, sm));
    for (const zSgn of [1, -1]) {
        const fTag = zSgn > 0 ? 'f' : 'b';
        for (const xSgn of [-1, 1]) {
            const sTag = xSgn > 0 ? 'l' : 'r';
            const px = xSgn * (L.alcoveW * 0.5 + 0.075);
            const pz = zSgn * (L.wallD * 0.5 + 0.022);
            const shaft = markNamedPart(makeMesh(`pilaster_shaft_${fTag}_${sTag}`, pilasterShaftGeo, matTrim));
            shaft.position.set(px, L.alcoveBotY + 0.08 + pilasterH * 0.5, pz);
            const base = makeMesh(`pilaster_base_${fTag}_${sTag}`, pilasterBaseGeo, matGold);
            base.position.set(px, L.alcoveBotY + 0.04, pz + zSgn * 0.006);
            const cap = makeMesh(`pilaster_cap_${fTag}_${sTag}`, pilasterCapGeo, matGold);
            cap.position.set(px, L.wallH - L.corniceH - 0.04, pz + zSgn * 0.008);
            animGroup.add(shaft, base, cap);
        }
    }
    pilasterShaftGeo.dispose();
    pilasterCapGeo.dispose();
    pilasterBaseGeo.dispose();

    // 3. Central Crystal Bay (Recessed double-sided frame + windowStyle structure)
    const bayCenterY = L.alcoveBotY + L.alcoveH * 0.5;
    const frameDepth = 0.14;
    const recessFrameGeo = makeRecessedPanel(L.alcoveW - 0.02, L.alcoveH - 0.01, frameDepth, 0.08, 0.12, 0.010, {
        omitBack: windowStyle !== 'solid_relief'
    });
    for (const zSgn of [1, -1]) {
        const fTag = zSgn > 0 ? 'front' : 'back';
        const frame = markNamedPart(makeMesh(`crystal_bay_frame_${fTag}`, recessFrameGeo, matTrim));
        frame.position.set(0, bayCenterY, zSgn * (L.wallD * 0.5 - frameDepth * 0.5 - 0.012));
        if (zSgn < 0) frame.rotation.y = Math.PI;
        animGroup.add(frame);
    }
    recessFrameGeo.dispose();

    // Window sill ledge on front & back
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.04, 0.055, 0.068, 0.010, 1, sm));
    for (const zSgn of [1, -1]) {
        const sill = makeMesh(`bay_sill_${zSgn > 0 ? 'front' : 'back'}`, sillGeo, matGold);
        sill.position.set(0, L.alcoveBotY + 0.028, zSgn * (L.wallD * 0.5 + 0.022));
        animGroup.add(sill);
    }
    sillGeo.dispose();

    if (windowStyle === 'lancet_arch') {
        const glassPane = markNamedPart(makeMesh(
            'crystal_lancet_glass',
            makeRoundedBox(L.alcoveW - 0.16, L.alcoveH - 0.14, 0.026, 0.004, 1, 2.2),
            matGlass,
            false
        ));
        glassPane.position.set(0, bayCenterY, 0);
        animGroup.add(glassPane);

        // Pointed lancet arch spandrel tracery on front & back
        const archHalfW = (L.alcoveW - 0.16) * 0.5;
        const archH = 0.42;
        const archPts = [
            [-archHalfW, 0], [-archHalfW, archH], [archHalfW, archH], [archHalfW, 0],
            [archHalfW - 0.07, 0], [archHalfW - 0.14, archH * 0.48], [0, archH - 0.08],
            [-(archHalfW - 0.14), archH * 0.48], [-(archHalfW - 0.07), 0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.042, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const archTracery = markNamedPart(makeMesh('lancet_arch_tracery', archGeo, matGold));
        archTracery.position.set(0, L.alcoveTopY - archH - 0.07, 0);
        animGroup.add(archTracery);
        archGeo.dispose();

        // Central vertical mullion & two stepped horizontal transoms (offset in Z to prevent coplanar intersection)
        const vMullion = makeMesh('lancet_mullion_v', bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.alcoveH - 0.18, 0.056, 0.008, 1, sm)), matGold);
        vMullion.position.set(0, bayCenterY, 0);
        animGroup.add(vMullion);

        const hTransomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW - 0.18, 0.042, 0.042, 0.008, 1, sm));
        for (const [idx, frac] of [0.34, 0.64].entries()) {
            const transom = makeMesh(`lancet_transom_${idx + 1}`, hTransomGeo, matGold);
            transom.position.set(0, L.alcoveBotY + L.alcoveH * frac, 0);
            animGroup.add(transom);
        }
        hTransomGeo.dispose();

        // Faceted crystal prism medallion at upper mullion apex
        const apexCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11, 0)));
        apexCrystalGeo.scale(0.75, 1.45, 0.48);
        const apexCrystal = markNamedPart(makeMesh('lancet_apex_crystal', apexCrystalGeo, matCrystal, false));
        apexCrystal.position.set(0, L.alcoveBotY + L.alcoveH * 0.64, 0);
        animGroup.add(apexCrystal);
    } else if (windowStyle === 'faceted_rose') {
        const glassPane = markNamedPart(makeMesh(
            'crystal_rose_glass',
            makeRoundedBox(L.alcoveW - 0.16, L.alcoveH - 0.14, 0.026, 0.004, 1, 2.2),
            matGlass,
            false
        ));
        glassPane.position.set(0, bayCenterY, 0);
        animGroup.add(glassPane);

        // Octagonal gilded rose wheel
        const rRoseOuter = 0.36;
        const rRoseInner = 0.28;
        const rosePts = [];
        const roseHole = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            rosePts.push([Math.cos(a) * rRoseOuter, Math.sin(a) * rRoseOuter]);
            roseHole.push([Math.cos(a) * rRoseInner, Math.sin(a) * rRoseInner]);
        }
        const roseRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rosePts, 0.054, 0.008, { axis: 'z', holes: [roseHole] }));
        const roseRing = markNamedPart(makeMesh('crystal_rose_ring', roseRingGeo, matGold));
        roseRing.position.set(0, bayCenterY, 0);
        animGroup.add(roseRing);
        roseRingGeo.dispose();

        // 4 radial rose spokes (alternating Z thickness by 8mm so crossings never Z-fight)
        const spokeGeoA = bakeConvexEdgeHighlight(makeRoundedBox(rRoseOuter * 1.92, 0.036, 0.048, 0.006, 1, sm));
        const spokeGeoB = bakeConvexEdgeHighlight(makeRoundedBox(rRoseOuter * 1.92, 0.036, 0.038, 0.006, 1, sm));
        for (let i = 0; i < 4; i++) {
            const spoke = makeMesh(`crystal_rose_spoke_${i + 1}`, i % 2 === 0 ? spokeGeoA : spokeGeoB, matGold);
            spoke.position.set(0, bayCenterY, 0);
            spoke.rotation.z = (i * Math.PI) / 4;
            animGroup.add(spoke);
        }
        spokeGeoA.dispose();
        spokeGeoB.dispose();

        // Central glowing crystal rose core
        const roseGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12, 0)));
        roseGemGeo.scale(1.0, 1.0, 0.58);
        const roseGem = markNamedPart(makeMesh('crystal_rose_core', roseGemGeo, matCrystal, false));
        roseGem.position.set(0, bayCenterY, 0);
        animGroup.add(roseGem);
    } else {
        // Solid carved palace marble relief panel + diamond crystal bosses front & back
        const reliefCore = markNamedPart(makeMesh(
            'palace_relief_core_slab',
            makeRoundedBox(L.alcoveW - 0.14, L.alcoveH - 0.12, 0.10, 0.010, 1, sm),
            matMarble
        ));
        reliefCore.position.set(0, bayCenterY, 0);
        animGroup.add(reliefCore);

        const diamondPts = [[0, 0.38], [0.24, 0], [0, -0.38], [-0.24, 0]];
        const diamondHole = [[0, 0.27], [0.16, 0], [0, -0.27], [-0.16, 0]];
        const diamondGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, 0.036, 0.008, { axis: 'z', holes: [diamondHole] }));
        const bossGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095, 0)));
        bossGemGeo.scale(0.85, 1.35, 0.55);

        for (const zSgn of [1, -1]) {
            const fTag = zSgn > 0 ? 'front' : 'back';
            const dFrame = markNamedPart(makeMesh(`relief_diamond_frame_${fTag}`, diamondGeo, matGold));
            dFrame.position.set(0, bayCenterY, zSgn * 0.068);
            const dGem = makeMesh(`relief_crystal_boss_${fTag}`, bossGemGeo, matCrystal, false);
            dGem.position.set(0, bayCenterY, zSgn * 0.082);
            animGroup.add(dFrame, dGem);
        }
        diamondGeo.dispose();
        bossGemGeo.dispose();
    }

    // Gilded keystone crest above central bay (front & back)
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.11], [0.11, 0.11], [0.07, -0.10], [-0.07, -0.10]],
        0.048, 0.008, { axis: 'z', cornerRadius: 0.010 }
    ));
    for (const zSgn of [1, -1]) {
        const ks = markNamedPart(makeMesh(`bay_keystone_${zSgn > 0 ? 'front' : 'back'}`, keystoneGeo, matGold));
        ks.position.set(0, L.alcoveTopY + 0.055, zSgn * (L.wallD * 0.5 + 0.018));
        animGroup.add(ks);
    }
    keystoneGeo.dispose();

    // 4. Tier 3: Two-Step Crown Cornice & Gilded Dentil Rhythm (flat at x = ±1.000m)
    const corniceFrieze = markNamedPart(makeMesh(
        'wall_cornice_frieze',
        makeRoundedBox(L.wallW, L.corniceFriezeH, L.wallD + 0.042, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    corniceFrieze.position.set(0, L.wallH - L.corniceCrownH - L.corniceFriezeH * 0.5, 0);
    animGroup.add(corniceFrieze);

    const corniceCrown = markNamedPart(makeMesh(
        'wall_cornice_crown',
        makeRoundedBox(L.wallW, L.corniceCrownH, L.wallD + 0.092, 0.016, { segments: 2, smoothness: sm, flatAxes: ['x'] }),
        matMarble
    ));
    corniceCrown.position.set(0, L.wallH - L.corniceCrownH * 0.5, 0);
    animGroup.add(corniceCrown);

    // Dentil gold blocks inboard of |x| <= 0.86m on both front and back
    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.068, 0.036, 0.006, 1, sm));
    const dentilXs = [-0.80, -0.40, 0.0, 0.40, 0.80];
    for (const zSgn of [1, -1]) {
        const fTag = zSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < dentilXs.length; i++) {
            const dentil = makeMesh(`cornice_dentil_${fTag}_${i + 1}`, dentilGeo, matGold);
            dentil.position.set(dentilXs[i], L.wallH - L.corniceCrownH - L.corniceFriezeH * 0.5, zSgn * (L.wallD * 0.5 + 0.032));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // 5. Optional Crystal Wall Sconces (Structure Toggle)
    if (hasCrystalSconces) {
        const sconceY = L.alcoveBotY + Math.min(L.shaftH * 0.56, 1.24);
        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.13], [0.068, 0.04], [0.052, -0.11], [0, -0.15], [-0.052, -0.11], [-0.068, 0.04]],
            0.026, 0.006, { axis: 'z', cornerRadius: 0.008 }
        ));
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.036, 0.12, 0.006, 1, sm));
        const cupGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.056, 0.032, 0.062, 6)));
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
        shardGeo.scale(0.68, 1.75, 0.68);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.77;
            const plate = markNamedPart(makeMesh(`crystal_sconce_plate_${tag}`, plateGeo, matGold));
            plate.position.set(sx, sconceY, L.wallD * 0.5 + 0.010);

            const arm = makeMesh(`crystal_sconce_arm_${tag}`, armGeo, matGold);
            arm.position.set(sx, sconceY - 0.02, L.wallD * 0.5 + 0.068);

            const cup = makeMesh(`crystal_sconce_cup_${tag}`, cupGeo, matGold);
            cup.position.set(sx, sconceY + 0.018, L.wallD * 0.5 + 0.115);

            const shard = markNamedPart(makeMesh(`crystal_sconce_shard_${tag}`, shardGeo, matCrystal, false));
            shard.position.set(sx, sconceY + 0.135, L.wallD * 0.5 + 0.115);
            shard.rotation.y = sgn * 0.35;

            animGroup.add(plate, arm, cup, shard);
        }
        plateGeo.dispose();
        armGeo.dispose();
        cupGeo.dispose();
        shardGeo.dispose();
    }

    // 6. Seamless 2.000m Grid Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.plinthH + L.dadoBandH * 0.5, L.wallD * 0.5 + 0.024], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_crystal_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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