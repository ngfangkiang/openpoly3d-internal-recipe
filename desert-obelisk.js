// Asset: desert_obelisk | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi sandstone obelisk on stepped diorama plinth with hieroglyph tablets, gilded pyramidion & optional braziers/banner.
export const meta = {
    id: 'desert_obelisk',
    name: 'Desert Obelisk',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_runes', 'equippable_sockets'],
    sceneTags: ['desert', 'obelisk', 'monument', 'sandstone', 'ruin', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_sandstone', options: ['sun_sandstone', 'obsidian_gold', 'weathered_alabaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        obeliskHeight: { type: 'number', group: 'proportion', default: 6.2, min: 4.8, max: 7.6, step: 0.4 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun Sandstone Obelisk', values: { colorway: 'sun_sandstone', accentColor: '', obeliskHeight: 6.2, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Weathered Waystone', values: { colorway: 'sun_sandstone', accentColor: '', obeliskHeight: 4.8, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Pharaoh Spire', values: { colorway: 'obsidian_gold', accentColor: '', obeliskHeight: 7.6, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlit Rune Obelisk', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', obeliskHeight: 6.4, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alabaster Monolith', values: { colorway: 'weathered_alabaster', accentColor: '#FF9E2C', obeliskHeight: 6.8, hasBraziersAndBanner: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_sandstone_arch', 'arid_oasis_palm', 'ancient_brazier_pedestal', 'desert_nomad_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        inferWorldTerrainRoleProfile, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_sandstone', 'obsidian_gold', 'weathered_alabaster'], 'sun_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const obeliskHeight = clamp(options.obeliskHeight, 4.8, 7.6, 6.2);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, obeliskHeight, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_sandstone: { stone: '#D8B178', trim: '#B38450', sand: '#E2C285', cloth: '#C93B4B', terracotta: '#B85D3B', brass: '#D4A24C', iron: '#4A3F38', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#3E424D', trim: '#565C6B', sand: '#C9A875', cloth: '#2F6FD6', terracotta: '#7E5438', brass: '#E2B44E', iron: '#2A2E36', glow: '#00E5FF' },
        weathered_alabaster: { stone: '#E8DEC8', trim: '#C3B295', sand: '#DFC79A', cloth: '#3B8C5A', terracotta: '#C0734A', brass: '#CFA052', iron: '#524B42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const step1H = 0.26 * S;
    const step2H = 0.30 * S;
    const collarH = 0.18 * S;
    const baseStackH = plinthH + step1H + step2H + collarH - 0.06 * S;
    const pyrH = 0.92 * S;
    const shaftH = Math.max(2.6 * S, obeliskHeight * S - baseStackH - pyrH);

    const L = strictLayout({
        S,
        plinthW: 3.84 * S, plinthH, plinthD: 3.84 * S,
        step1W: 2.86 * S, step1H, step1D: 2.86 * S,
        step2W: 2.12 * S, step2H, step2D: 2.12 * S,
        collarW: 1.56 * S, collarH, collarD: 1.56 * S,
        shaftBotW: 1.24 * S, shaftH, shaftTaper: 0.62,
        pyrH,
        step1Y: plinthH - 0.02 * S,
        step2Y: plinthH + step1H - 0.04 * S,
        collarY: plinthH + step1H + step2H - 0.06 * S,
        shaftBaseY: baseStackH - 0.02 * S,
        pyrBaseY: baseStackH + shaftH - 0.04 * S,
        smooth: roleProfile.smoothness || 2.42,
        hasBraziersAndBanner
    });

    const shaftWidthAt = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return L.shaftBotW * (1 - (1 - L.shaftTaper) * t);
    };
    const shaftSlope = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    const matStone = makeMat('mat_obelisk_sandstone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matTrim = makeMat('mat_obelisk_trim_stone', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle' });
    const matSand = makeMat('mat_obelisk_sand', 'primary_surface', { color: pal.sand, roughness: 0.92, metalness: 0.0, microKind: 'stone' });
    const matCloth = makeMat('mat_obelisk_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matTerracotta = makeMat('mat_obelisk_terracotta', 'primary_surface', { color: pal.terracotta, roughness: 0.62, metalness: 0.03 });
    const matBrass = makeMat('mat_obelisk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_obelisk_dark_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const hieroDecalMat = makeCanvasDecal('mat_obelisk_hieroglyphs', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.16 });

    const sunburstDecalMat = makeCanvasDecal('mat_obelisk_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.cloth, primaryColor: pal.brass, accentColor: '#FFF6E5' });
    }, { width: 512, height: 512, roughness: 0.64, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_sandstone) matByName.mat_obelisk_sandstone.color.set(p.stone);
        if (matByName.mat_obelisk_trim_stone) matByName.mat_obelisk_trim_stone.color.set(p.trim);
        if (matByName.mat_obelisk_sand) matByName.mat_obelisk_sand.color.set(p.sand);
        if (matByName.mat_obelisk_cloth) matByName.mat_obelisk_cloth.color.set(p.cloth);
        if (matByName.mat_obelisk_terracotta) matByName.mat_obelisk_terracotta.color.set(p.terracotta);
        if (matByName.mat_obelisk_brass) matByName.mat_obelisk_brass.color.set(p.brass);
        if (matByName.mat_obelisk_dark_iron) matByName.mat_obelisk_dark_iron.color.set(p.iron);
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.25);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.55);
        }
    });

    // 1. Stepped Diorama Plinth & Ceremonial Approach
    const plinthGroup = [];
    const sandPlinth = markNamedPart(makeMesh('obelisk_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, L.smooth), matSand));
    sandPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(sandPlinth);
    plinthGroup.push(sandPlinth);

    const step1 = markNamedPart(makeMesh('obelisk_step_lower', makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.06 * S, 2, L.smooth, 0.94), matTrim));
    step1.position.set(0, L.step1Y + L.step1H * 0.5, 0);
    animGroup.add(step1);
    plinthGroup.push(step1);

    const step2 = markNamedPart(makeMesh('obelisk_step_upper', makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.055 * S, 2, L.smooth, 0.92), matStone));
    step2.position.set(0, L.step2Y + L.step2H * 0.5, 0);
    animGroup.add(step2);
    plinthGroup.push(step2);

    const collar = markNamedPart(makeMesh('obelisk_pedestal_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.04 * S, 2, 2.5, 0.92)), matTrim));
    collar.position.set(0, L.collarY + L.collarH * 0.5, 0);
    animGroup.add(collar);
    plinthGroup.push(collar);

    const collarBrass = makeMesh('obelisk_collar_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW + 0.05 * S, 0.05 * S, L.collarD + 0.05 * S, 0.015 * S, 1, 2.6)), matBrass);
    collarBrass.position.set(0, L.collarY + L.collarH * 0.55, 0);
    animGroup.add(collarBrass);

    const frontStep1 = makeMesh('obelisk_front_step_1', makeRoundedBox(1.18 * S, 0.18 * S, 0.44 * S, 0.03 * S, 2, 2.45), matStone);
    frontStep1.position.set(0, L.step1Y + 0.09 * S, L.step1D * 0.5 + 0.14 * S);
    const frontStep2 = makeMesh('obelisk_front_step_2', makeRoundedBox(1.02 * S, 0.22 * S, 0.42 * S, 0.03 * S, 2, 2.45), matTrim);
    frontStep2.position.set(0, L.step2Y + 0.06 * S, L.step2D * 0.5 + 0.18 * S);
    animGroup.add(frontStep1, frontStep2);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.step2H + 0.06 * S, 0.26 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`pedestal_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matTrim);
            q.position.set(sx * (L.step2W * 0.47), L.step2Y + L.step2H * 0.52, sz * (L.step2D * 0.47));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    // 2. Primary Tapered Monolith Shaft & Relief Bands
    const shaftGroup = [];
    const shaft = markNamedPart(makeMesh('obelisk_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.07 * S, 2, 2.48, L.shaftTaper)), matStone));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);
    shaftGroup.push(shaft);

    const bandFracs = [0.14, 0.54, 0.90];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const by = L.shaftBaseY + L.shaftH * bandFracs[bi];
        const bw = shaftWidthAt(by) + 0.08 * S;
        const band = makeMesh(`obelisk_relief_band_${bi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.16 * S, bw, 0.025 * S, 2, 2.55)), matTrim);
        band.position.set(0, by, 0);
        const inlay = makeMesh(`obelisk_brass_inlay_${bi + 1}`, makeRoundedBox(bw + 0.03 * S, 0.045 * S, bw + 0.03 * S, 0.01 * S, 1, 2.6), matBrass);
        inlay.position.set(0, by, 0);
        animGroup.add(band, inlay);
    }

    // 3. Four-Sided Recessed Hieroglyph Cartouches & Glowing Rune Channels
    const panelH = L.shaftH * 0.34;
    const panelY = L.shaftBaseY + L.shaftH * 0.34;
    const panelBotY = panelY - panelH * 0.5;
    const wAtPanelMid = shaftWidthAt(panelY);
    const wAtPanelBot = shaftWidthAt(panelBotY);
    const panelW = wAtPanelMid * 0.58;
    const panelD = 0.11 * S;
    const recessDepth = 0.045 * S;
    const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.06 * S, recessDepth, 0.015 * S);
    const runeBarGeo = makeRoundedBox(0.065 * S, L.shaftH * 0.24, 0.04 * S, 0.012 * S, 1, 2.6);
    const upperRuneY = L.shaftBaseY + L.shaftH * 0.72;
    const wAtUpperRune = shaftWidthAt(upperRuneY);

    const faceDirs = [
        { tag: 'f', ry: 0, dx: 0, dz: 1, hasDecal: true },
        { tag: 'b', ry: Math.PI, dx: 0, dz: -1, hasDecal: true },
        { tag: 'l', ry: Math.PI * 0.5, dx: 1, dz: 0, hasDecal: false },
        { tag: 'r', ry: -Math.PI * 0.5, dx: -1, dz: 0, hasDecal: false }
    ];
    for (const f of faceDirs) {
        const panelCenterOffset = wAtPanelBot * 0.5 + 0.018 * S;
        const pMesh = markNamedPart(makeMesh(`obelisk_glyph_panel_${f.tag}`, panelGeo, matTrim));
        pMesh.position.set(f.dx * panelCenterOffset, panelY, f.dz * panelCenterOffset);
        pMesh.rotation.set(0, f.ry, 0);
        pMesh.rotateX(-shaftSlope);
        animGroup.add(pMesh);

        if (f.hasDecal) {
            mountSurfaceDecal(`obelisk_hiero_decal_${f.tag}`, pMesh, hieroDecalMat, [panelW * 0.76, panelH * 0.80], {
                face: '+z', insideRecess: true, recessDepth, surfaceOffset: 0.008 * S, parent: pMesh
            });
        } else {
            const sideCore = makeMesh(`obelisk_side_rune_${f.tag}`, makeRoundedBox(panelW * 0.28, panelH * 0.72, 0.035 * S, 0.01 * S, 1, 2.6), matGlow, false);
            sideCore.position.set(0, 0, panelD * 0.5 - recessDepth + 0.016 * S);
            pMesh.add(sideCore);
        }

        const runeOffset = wAtUpperRune * 0.5 + 0.016 * S;
        const runeStrip = makeMesh(`obelisk_upper_rune_${f.tag}`, runeBarGeo, matGlow, false);
        runeStrip.position.set(f.dx * runeOffset, upperRuneY, f.dz * runeOffset);
        runeStrip.rotation.set(0, f.ry, 0);
        runeStrip.rotateX(-shaftSlope);
        animGroup.add(runeStrip);
    }
    panelGeo.dispose();
    runeBarGeo.dispose();

    // 4. Pyramidion Apex & Gilded Sun-Disc Finial
    const topShaftW = shaftWidthAt(L.shaftBaseY + L.shaftH);
    const rPyrBase = topShaftW * 0.76;
    const pyrProfile = [
        [0, 0],
        [rPyrBase, 0],
        [rPyrBase * 0.96, 0.08 * S],
        [rPyrBase * 0.42, L.pyrH * 0.58],
        [rPyrBase * 0.10, L.pyrH * 0.94],
        [0, L.pyrH]
    ];
    const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pyrProfile, 4)));
    const pyramidion = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matBrass));
    pyramidion.position.set(0, L.pyrBaseY, 0);
    pyramidion.rotation.y = Math.PI * 0.25;
    animGroup.add(pyramidion);
    shaftGroup.push(pyramidion);

    const apexY = L.pyrBaseY + L.pyrH;
    const finialPin = makeMesh('obelisk_finial_pin', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.05 * S, 0.16 * S], [0.08 * S, 0.22 * S], [0, 0.24 * S]], 10), matBrass);
    finialPin.position.set(0, apexY - 0.05 * S, 0);
    animGroup.add(finialPin);

    const cradleRing = makeMesh('obelisk_sun_cradle', new THREE.TorusGeometry(0.24 * S, 0.036 * S, 8, 20), matBrass);
    cradleRing.position.set(0, apexY + 0.36 * S, 0);
    animGroup.add(cradleRing);

    const beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [0, apexY + 0.36 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.7 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, -0.16 * S], [0.13 * S, 0], [0, 0.16 * S]], 6)));
    const apexGem = markNamedPart(makeMesh('obelisk_apex_sun_gem', gemGeo, matGlow, false));
    beaconPivot.add(apexGem);

    // 5. Rear Pedestal Offering Niche & Asymmetric Wind-Carved Sand/Rubble
    const rearNiche = markNamedPart(makeMesh('obelisk_rear_niche', makeRecessedPanel(0.76 * S, 0.56 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S), matTrim));
    rearNiche.position.set(0, L.step2Y + L.step2H * 0.45, -(L.step2D * 0.5 + 0.01 * S));
    rearNiche.rotation.y = Math.PI;
    animGroup.add(rearNiche);
    mountSurfaceDecal('obelisk_rear_sun_plaque', rearNiche, sunburstDecalMat, [0.48 * S, 0.36 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.008 * S, parent: rearNiche
    });

    const driftGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.15 });
    const drift1 = makeMesh('obelisk_sand_drift_l', driftGeo, matSand);
    drift1.position.set(1.18 * S, L.plinthH + 0.08 * S, -0.92 * S);
    drift1.rotation.y = 0.42;
    const drift2 = makeMesh('obelisk_sand_drift_r', driftGeo, matSand);
    drift2.position.set(-1.12 * S, L.plinthH + 0.07 * S, 0.96 * S);
    drift2.rotation.y = -0.68;
    animGroup.add(drift1, drift2);
    driftGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0 })));
    for (const [ri, rx, rz, rs] of [
        [1, 1.38 * S, -1.24 * S, 1.0],
        [2, 1.16 * S, -1.42 * S, 0.68],
        [3, -1.32 * S, 1.22 * S, 0.85]
    ]) {
        const rock = makeMesh(`obelisk_rubble_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.08 * S * rs, rz);
        rock.scale.setScalar(rs);
        rock.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 6. Optional Structure Assembly: Flanking Braziers, Asymmetric Banner & Amphorae
    if (L.hasBraziersAndBanner) {
        const brazierX = Math.min(L.plinthW * 0.5 - 0.42 * S, 1.34 * S);
        const brazierZ = Math.min(L.plinthD * 0.5 - 0.42 * S, 1.24 * S);
        const bowlProfile = [
            [0, 0], [0.16 * S, 0], [0.22 * S, 0.08 * S], [0.30 * S, 0.24 * S],
            [0.24 * S, 0.26 * S], [0.18 * S, 0.12 * S], [0, 0.10 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 14);
        const emberGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * brazierX;
            const bPed = markNamedPart(makeMesh(`brazier_pedestal_${tag}`, makeRoundedBox(0.54 * S, 0.66 * S, 0.54 * S, 0.04 * S, 2, 2.45, 0.84), matTrim));
            bPed.position.set(bx, L.plinthH + 0.31 * S, brazierZ);
            const bCap = makeMesh(`brazier_cap_${tag}`, makeRoundedBox(0.62 * S, 0.10 * S, 0.62 * S, 0.025 * S, 1, 2.5), matStone);
            bCap.position.set(bx, L.plinthH + 0.65 * S, brazierZ);
            const bBowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron);
            bBowl.position.set(bx, L.plinthH + 0.68 * S, brazierZ);
            const bBand = makeMesh(`brazier_brass_ring_${tag}`, new THREE.TorusGeometry(0.26 * S, 0.024 * S, 8, 16), matBrass);
            bBand.position.set(bx, L.plinthH + 0.87 * S, brazierZ);
            bBand.rotation.x = Math.PI * 0.5;
            const bEmber = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
            bEmber.position.set(bx, L.plinthH + 0.86 * S, brazierZ);
            animGroup.add(bPed, bCap, bBowl, bBand, bEmber);
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        // Hero Asymmetric Desert Banner Standard (Right-Rear Plinth Corner)
        const poleX = -1.32 * S;
        const poleZ = -0.82 * S;
        const poleH = 2.68 * S;
        const poleBase = makeMesh('desert_banner_base', makeRoundedBox(0.42 * S, 0.22 * S, 0.42 * S, 0.03 * S, 1, 2.5, 0.88), matTrim);
        poleBase.position.set(poleX, L.plinthH + 0.09 * S, poleZ);
        animGroup.add(poleBase);

        makeStrutBetween('desert_banner_pole', [poleX, L.plinthH + 0.16 * S, poleZ], [poleX, L.plinthH + poleH, poleZ], [0.042 * S, 0.032 * S], matIron, { parent: animGroup, embed: 0.04 * S });
        const crossY = L.plinthH + poleH - 0.18 * S;
        makeStrutBetween('desert_banner_crossbar', [poleX - 0.36 * S, crossY, poleZ], [poleX + 0.36 * S, crossY, poleZ], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const poleFinial = makeMesh('desert_banner_finial', makeLatheProfile([[0, 0], [0.06 * S, 0.06 * S], [0.04 * S, 0.18 * S], [0, 0.26 * S]], 8), matBrass);
        poleFinial.position.set(poleX, L.plinthH + poleH - 0.02 * S, poleZ);
        animGroup.add(poleFinial);

        const bannerGeo = makeSubdividedSheet(0.58 * S, 1.38 * S, 0.028 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.10 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('desert_banner_cloth', bannerGeo, matCloth));
        bannerCloth.position.set(poleX, crossY - 0.02 * S, poleZ + 0.02 * S);
        animGroup.add(bannerCloth);
        mountSurfaceDecal('desert_banner_motif', bannerCloth, sunburstDecalMat, [0.42 * S, 0.42 * S], {
            face: '+z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.012 * S, parent: bannerCloth
        });

        // Asymmetric Terracotta Amphorae Cluster (Left-Front Step Corner)
        const jarProfile = [
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.18 * S], [0.16 * S, 0.34 * S],
            [0.08 * S, 0.44 * S], [0.10 * S, 0.50 * S], [0.06 * S, 0.50 * S], [0, 0.46 * S]
        ];
        const jarGeo = makeLatheProfile(jarProfile, 14);
        const jar1 = makeMesh('desert_amphora_1', jarGeo, matTerracotta);
        jar1.position.set(1.24 * S, L.plinthH - 0.01 * S, 0.52 * S);
        jar1.rotation.z = 0.06;
        const jar2 = makeMesh('desert_amphora_2', jarGeo, matTerracotta);
        jar2.position.set(1.48 * S, L.plinthH - 0.01 * S, 0.26 * S);
        jar2.scale.setScalar(0.76);
        jar2.rotation.z = -0.08;
        animGroup.add(jar1, jar2);
        jarGeo.dispose();
    }

    // 7. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.64 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftGroup, { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}