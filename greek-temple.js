// Asset: greek_temple | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical Doric-Ionic Greek temple on a stepped marble krepidoma with peristyle colonnade, pediment reliefs, and ceremonial braziers.

export const meta = {
    id: 'greek_temple',
    name: 'Classical Greek Temple',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['building', 'temple', 'greek', 'greco_roman', 'classical', 'marble', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'aegean_terracotta', 'delphi_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        colonnadeSpan: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pentelic Marble Sanctuary', values: { colorway: 'pentelic_marble', accentColor: '', colonnadeSpan: 5.2, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Delphi Shrine', values: { colorway: 'delphi_sandstone', accentColor: '', colonnadeSpan: 4.4, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Acropolis Temple', values: { colorway: 'pentelic_marble', accentColor: '', colonnadeSpan: 6.0, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Aegean Temple', values: { colorway: 'aegean_terracotta', accentColor: '#FF9E2C', colonnadeSpan: 5.2, hasBraziersAndBanner: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Unadorned Peristyle', values: { colorway: 'aegean_terracotta', accentColor: '#D4A24C', colonnadeSpan: 5.6, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['roman_marble_column_arch', 'classical_amphora_vessel', 'greco_roman_statue_plinth', 'mediterranean_olive_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'aegean_terracotta', 'delphi_sandstone'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const colonnadeSpan = clamp(options.colonnadeSpan, 4.4, 6.0, 5.2);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, colonnadeSpan, hasBraziersAndBanner, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_marble: {
            marble: '#F2ECE1', plinth: '#C9C0B0', frieze: '#355A8A',
            roof: '#B8523A', bronze: '#D4A24C', wood: '#6E4726',
            banner: '#A8323B', foliage: '#5D8C4E', glow: '#FF9E2C'
        },
        aegean_terracotta: {
            marble: '#EFE7DA', plinth: '#B6B0A4', frieze: '#2B5E8E',
            roof: '#C95A36', bronze: '#DCA84E', wood: '#5E3D22',
            banner: '#2F6FD6', foliage: '#55874A', glow: '#FFAD33'
        },
        delphi_sandstone: {
            marble: '#E5CFA8', plinth: '#B29B76', frieze: '#8A442E',
            roof: '#9A4B34', bronze: '#C99544', wood: '#684528',
            banner: '#9A3832', foliage: '#6B8A4A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stylobateW = colonnadeSpan * S;
    const stylobateD = colonnadeSpan * 1.18 * S;
    const plinthH = 0.24 * S;
    const step1H = 0.20 * S;
    const step2H = 0.20 * S;
    const stylobateH = 0.22 * S;
    const stylobateTopY = plinthH + step1H + step2H + stylobateH - 0.06 * S;
    const colH = 2.65 * S;
    const entabBaseY = stylobateTopY + colH;
    const architraveH = 0.34 * S;
    const friezeH = 0.36 * S;
    const corniceH = 0.18 * S;
    const roofBaseY = entabBaseY + architraveH + friezeH + corniceH - 0.06 * S;
    const architraveW = stylobateW - 0.12 * S;
    const architraveD = stylobateD - 0.12 * S;
    const corniceW = architraveW + 0.26 * S;
    const corniceD = architraveD + 0.26 * S;

    const L = strictLayout({
        S,
        plinthW: stylobateW + 1.56 * S, plinthH, plinthD: stylobateD + 1.86 * S,
        step1W: stylobateW + 0.76 * S, step1H, step1D: stylobateD + 0.76 * S,
        step2W: stylobateW + 0.38 * S, step2H, step2D: stylobateD + 0.38 * S,
        stylobateW, stylobateH, stylobateD, stylobateTopY,
        colH, rColBase: 0.22 * S, rColTop: 0.17 * S,
        cellaW: stylobateW - 1.72 * S, cellaH: colH + 0.04 * S, cellaD: stylobateD - 2.08 * S,
        entabBaseY,
        architraveW, architraveH, architraveD,
        friezeW: architraveW - 0.10 * S, friezeH, friezeD: architraveD - 0.10 * S,
        corniceW, corniceH, corniceD,
        roofBaseY, roofW: corniceW + 0.44 * S, roofD: corniceD + 0.48 * S,
        pitchH: 1.24 * S, roofThick: 0.16 * S, roofSag: 0.04 * S
    });

    const matMarble = makeMat('mat_temple_marble', 'stone_mineral', { color: pal.marble, roughness: 0.84, metalness: 0.02 });
    const matPlinth = makeMat('mat_temple_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matFrieze = makeMat('mat_temple_frieze', 'secondary_trim', { color: pal.frieze, roughness: 0.76, metalness: 0.04 });
    const matRoof = makeMat('mat_temple_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matBronze = makeMat('mat_temple_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_temple_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matBanner = makeMat('mat_temple_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_temple_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_temple_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_temple_marble) matByName.mat_temple_marble.color.set(p.marble);
        if (matByName.mat_temple_plinth) matByName.mat_temple_plinth.color.set(p.plinth);
        if (matByName.mat_temple_frieze) matByName.mat_temple_frieze.color.set(p.frieze);
        if (matByName.mat_temple_roof) matByName.mat_temple_roof.color.set(p.roof);
        if (matByName.mat_temple_bronze) matByName.mat_temple_bronze.color.set(p.bronze);
        if (matByName.mat_temple_banner) matByName.mat_temple_banner.color.set(p.banner);
        if (matByName.mat_temple_glow) {
            matByName.mat_temple_glow.color.set(g);
            setDayEmissive(matByName.mat_temple_glow, g, 0.24);
            setNightEmissive(matByName.mat_temple_glow, g, 1.55);
        }
    });

    // 1. Stepped Krepidoma Plinth & Front Ceremonial Approach
    const plinth = markNamedPart(makeMesh('temple_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const step1Y = L.plinthH - 0.02 * S;
    const step1 = markNamedPart(makeMesh('temple_krepidoma_tier1', makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.05 * S, 2, 2.5), matMarble));
    step1.position.set(0, step1Y + L.step1H * 0.5, 0);
    animGroup.add(step1);

    const step2Y = step1Y + L.step1H - 0.02 * S;
    const step2 = markNamedPart(makeMesh('temple_krepidoma_tier2', makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.05 * S, 2, 2.5), matMarble));
    step2.position.set(0, step2Y + L.step2H * 0.5, 0);
    animGroup.add(step2);

    const styloY = step2Y + L.step2H - 0.02 * S;
    const stylobate = markNamedPart(makeMesh('temple_stylobate', makeRoundedBox(L.stylobateW, L.stylobateH, L.stylobateD, 0.05 * S, 2, 2.5), matMarble));
    stylobate.position.set(0, styloY + L.stylobateH * 0.5, 0);
    animGroup.add(stylobate);

    const stairW = 1.68 * S;
    for (let si = 0; si < 3; si++) {
        const treadD = (0.72 - si * 0.20) * S;
        const treadH = 0.18 * S;
        const tread = makeMesh(`temple_front_step_${si + 1}`, makeRoundedBox(stairW - si * 0.04 * S, treadH, treadD, 0.03 * S, 1, 2.5), matMarble);
        tread.position.set(0, L.plinthH + si * 0.17 * S + treadH * 0.5 - 0.02 * S, L.stylobateD * 0.5 + 0.34 * S + (0.28 - si * 0.14) * S);
        animGroup.add(tread);
    }

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.56 * S, 0.86 * S, 0.05 * S, 2, 2.5));
    const cheekCapGeo = makeRoundedBox(0.38 * S, 0.09 * S, 0.92 * S, 0.025 * S, 1, 2.5);
    const cheekPedestals = [];
    for (const sx of [-1, 1]) {
        const cx = sx * (stairW * 0.5 + 0.16 * S);
        const cz = L.stylobateD * 0.5 + 0.42 * S;
        const cheek = makeMesh(`temple_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matPlinth);
        cheek.position.set(cx, L.plinthH + 0.26 * S, cz);
        const cap = makeMesh(`temple_stair_cheek_cap_${sx > 0 ? 'l' : 'r'}`, cheekCapGeo, matMarble);
        cap.position.set(cx, L.plinthH + 0.55 * S, cz);
        animGroup.add(cheek, cap);
        cheekPedestals.push({ x: cx, y: L.plinthH + 0.59 * S, z: cz, sx });
    }
    cheekGeo.dispose(); cheekCapGeo.dispose();

    // 2. Peristyle Colonnade (12 Sculpted Entasis Columns)
    const shaftH = L.colH - 0.16 * S;
    const colLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rColBase * 1.24, 0],
        [L.rColBase * 1.24, 0.09 * S],
        [L.rColBase * 1.12, 0.16 * S],
        [L.rColBase * 1.02, 0.22 * S],
        [L.rColBase * 0.96, shaftH * 0.35],
        [L.rColTop * 1.04, shaftH * 0.72],
        [L.rColTop * 0.94, shaftH - 0.18 * S],
        [L.rColTop * 1.04, shaftH - 0.12 * S],
        [L.rColTop * 1.38, shaftH - 0.02 * S],
        [L.rColTop * 1.38, shaftH],
        [0, shaftH]
    ], lodSeg(12, 8), null, 34);
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rColTop * 2.95, 0.17 * S, L.rColTop * 2.95, 0.03 * S, 1, 2.5));
    const colHalfX = L.stylobateW * 0.5 - 0.38 * S;
    const colHalfZ = L.stylobateD * 0.5 - 0.38 * S;
    const colCoords = [];
    for (const xf of [-1, -0.34, 0.34, 1]) {
        colCoords.push([xf * colHalfX, colHalfZ]);
        colCoords.push([xf * colHalfX, -colHalfZ]);
    }
    for (const zf of [-0.34, 0.34]) {
        colCoords.push([-colHalfX, zf * colHalfZ]);
        colCoords.push([colHalfX, zf * colHalfZ]);
    }
    colCoords.forEach(([cx, cz], idx) => {
        const col = makeMesh(`temple_column_${idx + 1}`, colLatheGeo, matMarble);
        col.position.set(cx, L.stylobateTopY - 0.02 * S, cz);
        const abacus = makeMesh(`temple_abacus_${idx + 1}`, abacusGeo, matMarble);
        abacus.position.set(cx, L.stylobateTopY + shaftH + 0.06 * S, cz);
        animGroup.add(col, abacus);
    });
    colLatheGeo.dispose(); abacusGeo.dispose();

    // 3. Inner Cella Sanctuary, Deep Portico Door & Rear Opisthodomos
    const cella = markNamedPart(makeMesh('temple_cella_sanctuary', makeRoundedBox(L.cellaW, L.cellaH, L.cellaD, 0.06 * S, 2, 2.5, 0.94), matMarble));
    cella.position.set(0, L.stylobateTopY + L.cellaH * 0.5 - 0.02 * S, 0);
    animGroup.add(cella);

    const cellaDado = makeMesh('temple_cella_dado', makeRoundedBox(L.cellaW + 0.10 * S, 0.42 * S, L.cellaD + 0.10 * S, 0.04 * S, 1, 2.5), matPlinth);
    cellaDado.position.set(0, L.stylobateTopY + 0.19 * S, 0);
    animGroup.add(cellaDado);

    const doorFrame = markNamedPart(makeMesh('temple_front_door_frame', makeRecessedPanel(1.26 * S, 2.02 * S, 0.28 * S, 0.14 * S, 0.20 * S, 0.025 * S), matBronze));
    doorFrame.position.set(0, L.stylobateTopY + 1.00 * S, L.cellaD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorLeaves = makeMesh('temple_sanctuary_doors', makeRoundedBox(0.92 * S, 1.72 * S, 0.06 * S, 0.015 * S, 1, 2.5), matWood);
    doorLeaves.position.set(0, L.stylobateTopY + 0.98 * S, L.cellaD * 0.5 + 0.02 * S);
    const doorGlow = makeMesh('temple_sanctuary_hearth_glow', makeRoundedBox(0.14 * S, 1.56 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlow.position.set(0, L.stylobateTopY + 0.98 * S, L.cellaD * 0.5 + 0.055 * S);
    const doorLintel = makeMesh('temple_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.18 * S, 0.34 * S, 0.03 * S, 1, 2.5)), matMarble);
    doorLintel.position.set(0, L.stylobateTopY + 2.06 * S, L.cellaD * 0.5 + 0.07 * S);
    animGroup.add(doorLeaves, doorGlow, doorLintel);

    const rearAlcove = markNamedPart(makeMesh('temple_rear_opisthodomos', makeRecessedPanel(1.06 * S, 1.62 * S, 0.24 * S, 0.12 * S, 0.16 * S, 0.02 * S, { upAxis: '-z' }), matPlinth));
    rearAlcove.position.set(0, L.stylobateTopY + 0.86 * S, -(L.cellaD * 0.5 + 0.04 * S));
    animGroup.add(rearAlcove);

    const pilGeo = makeRoundedBox(0.18 * S, L.cellaH - 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-0.30, 0.30]) {
            const pil = makeMesh(`temple_cella_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matPlinth);
            pil.position.set(sx * (L.cellaW * 0.49), L.stylobateTopY + L.cellaH * 0.5, sz * L.cellaD);
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // 4. Entablature: Architrave, Triglyph Frieze & Cornice
    const architrave = markNamedPart(makeMesh('temple_architrave', bakeConvexEdgeHighlight(makeRoundedBox(L.architraveW, L.architraveH, L.architraveD, 0.04 * S, 2, 2.5)), matMarble));
    architrave.position.set(0, L.entabBaseY + L.architraveH * 0.5 - 0.02 * S, 0);
    animGroup.add(architrave);

    const friezeY = L.entabBaseY + L.architraveH - 0.04 * S;
    const frieze = markNamedPart(makeMesh('temple_frieze_band', makeRoundedBox(L.friezeW, L.friezeH, L.friezeD, 0.03 * S, 2, 2.5), matFrieze));
    frieze.position.set(0, friezeY + L.friezeH * 0.5, 0);
    animGroup.add(frieze);

    const trigGeo = makeRoundedBox(0.16 * S, L.friezeH * 0.84, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (let ti = -3; ti <= 3; ti++) {
            const tx = ti * (L.friezeW * 0.132);
            const trig = makeMesh(`temple_triglyph_${sz > 0 ? 'f' : 'b'}_${ti + 4}`, trigGeo, matMarble);
            trig.position.set(tx, friezeY + L.friezeH * 0.5, sz * (L.friezeD * 0.5 + 0.03 * S));
            animGroup.add(trig);
        }
    }
    const sideTrigGeo = makeRoundedBox(0.08 * S, L.friezeH * 0.84, 0.16 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let ti = -3; ti <= 3; ti++) {
            const tz = ti * (L.friezeD * 0.132);
            const trig = makeMesh(`temple_triglyph_side_${sx > 0 ? 'l' : 'r'}_${ti + 4}`, sideTrigGeo, matMarble);
            trig.position.set(sx * (L.friezeW * 0.5 + 0.03 * S), friezeY + L.friezeH * 0.5, tz);
            animGroup.add(trig);
        }
    }
    trigGeo.dispose(); sideTrigGeo.dispose();

    const corniceY = friezeY + L.friezeH - 0.02 * S;
    const cornice = markNamedPart(makeMesh('temple_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.04 * S, 2, 2.5)), matMarble));
    cornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // 5. Classical Pitched Roof (Z-axis ridge), Front/Back Pediments, Acroteria & 512px Relief Decals
    const roofMesh = markNamedPart(makeMesh('temple_terracotta_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('temple_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, L.roofD + 0.10 * S, 0.04 * S, 2, 2.5)), matMarble);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const pedHalfW = L.corniceW * 0.47;
    const pedPts = [[-pedHalfW, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const px = -pedHalfW + (k / 8) * pedHalfW * 2;
        const py = evalFlaredRoofY(px, 0, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.03 * S;
        pedPts.push([px, py]);
    }
    pedPts.push([pedHalfW, -0.02 * S]);
    const pedGeo = makeBeveledExtrude(pedPts, 0.22 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const frontPediment = markNamedPart(makeMesh('temple_pediment_front', pedGeo, matMarble));
    frontPediment.position.set(0, L.roofBaseY, L.corniceD * 0.45);
    const rearPediment = markNamedPart(makeMesh('temple_pediment_rear', pedGeo, matMarble));
    rearPediment.position.set(0, L.roofBaseY, -L.corniceD * 0.45);
    animGroup.add(frontPediment, rearPediment);
    pedGeo.dispose();

    const acroApexGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.12 * S, 0.14 * S], [0.22 * S, 0.30 * S],
        [0.14 * S, 0.46 * S], [0.05 * S, 0.56 * S], [0, 0.60 * S]
    ], lodSeg(10, 8), [1.15, 1, 0.55], 36);
    for (const sz of [-1, 1]) {
        const acro = makeMesh(`temple_acroterion_apex_${sz > 0 ? 'f' : 'b'}`, acroApexGeo, matBronze);
        acro.position.set(0, L.roofBaseY + L.pitchH + 0.10 * S, sz * (L.roofD * 0.48));
        animGroup.add(acro);
    }
    const cornerAcroGeo = makeRoundedBox(0.18 * S, 0.30 * S, 0.18 * S, 0.04 * S, 1, 2.5, 0.68);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ca = makeMesh(`temple_acroterion_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerAcroGeo, matBronze);
            ca.position.set(sx * (L.roofW * 0.47), L.roofBaseY + 0.18 * S, sz * (L.roofD * 0.47));
            animGroup.add(ca);
        }
    }
    acroApexGeo.dispose(); cornerAcroGeo.dispose();

    const matPedimentRelief = makeCanvasDecal('mat_temple_pediment_relief', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.56;
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.fillStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, h * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let r = 0; r < 12; r++) {
            const a = (r / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * h * 0.27, cy + Math.sin(a) * h * 0.27);
            ctx2d.lineTo(cx + Math.cos(a) * h * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        for (const s of [-1, 1]) {
            for (let b = 0; b < 4; b++) {
                const bx = cx + s * (w * 0.16 + b * w * 0.075);
                const by = cy + h * 0.12 - b * h * 0.03;
                ctx2d.beginPath();
                ctx2d.ellipse(bx, by, 18, 9, s * -0.45, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.48 });
    mountSurfaceDecal('temple_pediment_relief_front', frontPediment, matPedimentRelief, [L.corniceW * 0.52, L.pitchH * 0.52], {
        face: '+z', offsetUV: [0, -0.14 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });
    mountSurfaceDecal('temple_pediment_relief_rear', rearPediment, matPedimentRelief, [L.corniceW * 0.46, L.pitchH * 0.46], {
        face: '-z', offsetUV: [0, -0.14 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 6. Permanent Hero Asymmetric Accents: Sacred Olive Tree & Terracotta Amphora
    const treeX = L.stylobateW * 0.5 + 0.44 * S;
    const treeZ = -L.stylobateD * 0.36;
    const trunkGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.15 * S, 0.24 * S], [0.11 * S, 0.82 * S], [0.13 * S, 1.24 * S], [0, 1.24 * S]
    ], lodSeg(10, 8), null, 38);
    const oliveTrunk = markNamedPart(makeMesh('temple_olive_trunk', trunkGeo, matWood));
    oliveTrunk.position.set(treeX, L.plinthH - 0.02 * S, treeZ);
    oliveTrunk.rotation.z = -0.08;
    animGroup.add(oliveTrunk);
    trunkGeo.dispose();

    const puffGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.84, scaleZ: 1.08, seed: 17 });
    for (const [pi, dx, dy, dz, sc] of [
        [1, 0.04 * S, 1.38 * S, 0, 1.0],
        [2, -0.26 * S, 1.18 * S, 0.16 * S, 0.78],
        [3, 0.24 * S, 1.22 * S, -0.18 * S, 0.74]
    ]) {
        const puff = makeMesh(`temple_olive_canopy_${pi}`, puffGeo, matFoliage);
        puff.position.set(treeX + dx, L.plinthH + dy, treeZ + dz);
        puff.scale.setScalar(sc);
        animGroup.add(puff);
    }
    puffGeo.dispose();

    const amphoraGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.18 * S, 0.22 * S], [0.19 * S, 0.38 * S],
        [0.09 * S, 0.52 * S], [0.12 * S, 0.58 * S], [0.09 * S, 0.60 * S], [0, 0.60 * S]
    ], lodSeg(10, 8), null, 36);
    const amphora = markNamedPart(makeMesh('temple_votive_amphora', amphoraGeo, matRoof));
    amphora.position.set(-L.stylobateW * 0.5 - 0.42 * S, L.plinthH - 0.02 * S, -L.stylobateD * 0.32);
    animGroup.add(amphora);
    amphoraGeo.dispose();

    // 7. Structure Knob: Ceremonial Bronze Braziers & Asymmetric Votive Banner
    if (hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0.07 * S, 0.32 * S],
            [0.24 * S, 0.44 * S], [0.22 * S, 0.52 * S], [0.16 * S, 0.48 * S], [0, 0.46 * S]
        ], lodSeg(12, 8), null, 36);
        const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 31 });
        cheekPedestals.forEach((ped, bi) => {
            const brazier = markNamedPart(makeMesh(`temple_brazier_${bi + 1}`, bowlGeo, matBronze));
            brazier.position.set(ped.x, ped.y - 0.02 * S, ped.z);
            const flame = makeMesh(`temple_brazier_flame_${bi + 1}`, emberGeo, matGlow, false);
            flame.position.set(ped.x, ped.y + 0.50 * S, ped.z);
            animGroup.add(brazier, flame);
        });
        bowlGeo.dispose(); emberGeo.dispose();

        const bx = -L.stylobateW * 0.5 - 0.44 * S;
        const bz = L.stylobateD * 0.36;
        const poleTopY = L.plinthH + 2.38 * S;
        const bannerBase = makeMesh('temple_banner_plinth', makeRoundedBox(0.36 * S, 0.22 * S, 0.36 * S, 0.04 * S, 1, 2.5), matMarble);
        bannerBase.position.set(bx, L.plinthH + 0.09 * S, bz);
        animGroup.add(bannerBase);
        makeStrutBetween('temple_banner_pole', [bx, L.plinthH + 0.16 * S, bz], [bx, poleTopY, bz], 0.036 * S, matBronze, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('temple_banner_crossbar', [bx - 0.34 * S, poleTopY - 0.16 * S, bz], [bx + 0.34 * S, poleTopY - 0.16 * S, bz], 0.026 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        const finial = makeMesh('temple_banner_finial', new THREE.SphereGeometry(0.08 * S, 8, 6), matBronze);
        finial.position.set(bx, poleTopY + 0.06 * S, bz);
        animGroup.add(finial);

        const clothGeo = makeSubdividedSheet(0.56 * S, 1.32 * S, 0.024 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.05 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('temple_votive_banner', clothGeo, matBanner));
        bannerCloth.position.set(bx, poleTopY - 0.16 * S, bz + 0.02 * S);
        animGroup.add(bannerCloth);
        clothGeo.dispose();
    }

    // 8. Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.stylobateTopY, L.stylobateD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('altar_mount', animGroup, [0, L.stylobateTopY, L.cellaD * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, stylobate, cella, architrave], { name: 'col_temple_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, frontPediment, rearPediment], { name: 'col_temple_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}