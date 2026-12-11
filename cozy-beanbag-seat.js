// Asset: cozy_beanbag_seat | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi teardrop lounge beanbag with corded piping, rear refill zipper, breather grommets, side book pocket, optional throw pillow & matching pouf ottoman.

export const meta = {
    id: 'cozy_beanbag_seat',
    name: 'Cozy Beanbag Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'cozy_decor', 'surface_placement'],
    sceneTags: ['beanbag', 'seat', 'lounge', 'chair', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_linen', options: ['terracotta_linen', 'sage_corduroy', 'indigo_velvet', 'mustard_boucle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.80, max: 1.12, step: 0.08 },
        hasOttoman: { type: 'boolean', group: 'structure', default: true },
        hasThrowPillow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Lounge Set', values: { colorway: 'terracotta_linen', accentColor: '', seatWidth: 0.94, hasOttoman: true, hasThrowPillow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Solo', values: { colorway: 'sage_corduroy', accentColor: '', seatWidth: 0.80, hasOttoman: false, hasThrowPillow: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Indigo Lounger', values: { colorway: 'indigo_velvet', accentColor: '', seatWidth: 1.12, hasOttoman: true, hasThrowPillow: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Late Night Reading Nook', values: { colorway: 'indigo_velvet', accentColor: '#FF9E2C', seatWidth: 0.94, hasOttoman: true, hasThrowPillow: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mustard Reading Chair', values: { colorway: 'mustard_boucle', accentColor: '#00E5FF', seatWidth: 1.04, hasOttoman: false, hasThrowPillow: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_floor_lamp', 'nordic_coffee_table', 'woven_storage_basket', 'plush_reading_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeImplicitBlob, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_linen', 'sage_corduroy', 'indigo_velvet', 'mustard_boucle'], 'terracotta_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.80, 1.12, 0.94);
    const hasOttoman = options.hasOttoman !== undefined ? Boolean(options.hasOttoman) : true;
    const hasThrowPillow = options.hasThrowPillow !== undefined ? Boolean(options.hasThrowPillow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasOttoman, hasThrowPillow, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_linen: { fabric: '#C46347', trim: '#6B4631', accent: '#F2E5D0', wood: '#8D5F38', brass: '#D4A24C', dark: '#363C45', book: '#3B6E5C', glow: '#FF9E2C' },
        sage_corduroy: { fabric: '#5E856B', trim: '#594230', accent: '#EFE7D4', wood: '#9C6B3F', brass: '#D6AA56', dark: '#323940', book: '#C45A47', glow: '#FFE08A' },
        indigo_velvet: { fabric: '#36527E', trim: '#4F3728', accent: '#E8B85C', wood: '#734A2B', brass: '#DCAD52', dark: '#272C36', book: '#B84452', glow: '#FF9E2C' },
        mustard_boucle: { fabric: '#CFA03B', trim: '#5E3D26', accent: '#FAF0DC', wood: '#7D5130', brass: '#C8A054', dark: '#343A42', book: '#2F638F', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: (seatWidth * 1.06) * S,
        halfW: (seatWidth * 0.5) * S,
        halfD: (seatWidth * 0.53) * S,
        baseH: 0.042 * S,
        crownY: 0.94 * S,
        crownZ: -(seatWidth * 0.53) * 0.58 * S,
        seatPointY: 0.42 * S,
        seatPointZ: 0.14 * S,
        rOttoman: 0.23 * S,
        ottomanH: 0.28 * S,
        ottomanX: 0.16 * S,
        ottomanZ: ((seatWidth * 0.53) + 0.32) * S,
        rGrommet: 0.022 * S,
        rButton: 0.028 * S,
        hasOttoman: hasOttoman ? 1 : 0,
        hasThrowPillow: hasThrowPillow ? 1 : 0
    });

    const matFabric = makeMat('mat_beanbag_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_beanbag_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.03,
        microKind: 'leather', weathering: 'subtle'
    });
    const matAccent = makeMat('mat_beanbag_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_beanbag_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matBrass = makeMat('mat_beanbag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_beanbag_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBook = makeMat('mat_beanbag_book', 'cloth_accent', {
        color: pal.book, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_beanbag_pages', 'secondary_trim', {
        color: '#F6EEDB', roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_beanbag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const brandDecalMat = makeCanvasDecal('mat_beanbag_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#5C3A23';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#F7E7C6';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.fillText('COZY·LOFT', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = `${Math.round(h * 0.19)}px sans-serif`;
        ctx.fillStyle = '#DFBA74';
        ctx.fillText('HANDCRAFTED', w * 0.5, h * 0.72, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beanbag_fabric) matByName.mat_beanbag_fabric.color.set(p.fabric);
        if (matByName.mat_beanbag_trim) matByName.mat_beanbag_trim.color.set(p.trim);
        if (matByName.mat_beanbag_accent) matByName.mat_beanbag_accent.color.set(p.accent);
        if (matByName.mat_beanbag_wood) matByName.mat_beanbag_wood.color.set(p.wood);
        if (matByName.mat_beanbag_brass) matByName.mat_beanbag_brass.color.set(p.brass);
        if (matByName.mat_beanbag_book) matByName.mat_beanbag_book.color.set(p.book);
        if (matByName.mat_beanbag_glow) {
            matByName.mat_beanbag_glow.color.set(g);
            setDayEmissive(matByName.mat_beanbag_glow, g, 0.18);
            setNightEmissive(matByName.mat_beanbag_glow, g, 1.45);
        }
    });

    const beanbagGroup = makeGroup('beanbag_main_group');
    animGroup.add(beanbagGroup);

    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.halfW * 0.80, 0],
        [L.halfW * 0.85, 0.014 * S],
        [L.halfW * 0.84, L.baseH],
        [0, L.baseH]
    ], 20, [1, 1, L.halfD / L.halfW]);
    const basePlinth = markNamedPart(makeMesh('beanbag_base_plinth', baseGeo, matTrim));
    beanbagGroup.add(basePlinth);
    baseGeo.dispose();

    const bodyGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.24 * S, 0.02 * S], rx: L.halfW * 0.96, ry: 0.23 * S, rz: L.halfD * 0.94 },
        { op: 'add', pos: [0, 0.56 * S, -L.halfD * 0.44], rx: L.halfW * 0.76, ry: 0.30 * S, rz: L.halfD * 0.55 },
        { op: 'add', pos: [0, 0.81 * S, L.crownZ], rx: L.halfW * 0.34, ry: 0.15 * S, rz: L.halfD * 0.31 },
        { op: 'add', pos: [L.halfW * 0.54, 0.36 * S, -0.04 * S], rx: L.halfW * 0.40, ry: 0.21 * S, rz: L.halfD * 0.56 },
        { op: 'add', pos: [-L.halfW * 0.54, 0.36 * S, -0.04 * S], rx: L.halfW * 0.40, ry: 0.21 * S, rz: L.halfD * 0.56 },
        { op: 'sub', pos: [0, 0.62 * S, 0.20 * S], rx: L.halfW * 0.52, ry: 0.23 * S, rz: L.halfD * 0.54, blend: 0.11 * S }
    ], { resolution: 24, blend: 0.14 * S, noiseAmp: 0.010 * S, noiseFreq: 3.1, creaseAO: 0.26, seed: 107 });
    const bodyMesh = markNamedPart(makeMesh('beanbag_body_shell', bodyGeo, matFabric));
    beanbagGroup.add(bodyMesh);

    const botRingPts = [];
    const ringSegs = 20;
    for (let i = 0; i < ringSegs; i++) {
        const ang = (i / ringSegs) * Math.PI * 2;
        botRingPts.push([Math.cos(ang) * L.halfW * 0.83, L.baseH + 0.004 * S, Math.sin(ang) * L.halfD * 0.83]);
    }
    const botPiping = markNamedPart(makeMesh('beanbag_bottom_piping', makeTaperedTube(botRingPts, 0.013 * S, 24, 8, { closed: true }), matTrim));
    beanbagGroup.add(botPiping);

    const seamSpecs = [
        { name: 'beanbag_seam_piping_fl', ax: 0.62, az: 0.68, mx: 0.72, my: 0.38, mz: 0.24 },
        { name: 'beanbag_seam_piping_fr', ax: -0.62, az: 0.68, mx: -0.72, my: 0.38, mz: 0.24 },
        { name: 'beanbag_seam_piping_bl', ax: 0.66, az: -0.62, mx: 0.56, my: 0.52, mz: -0.64 },
        { name: 'beanbag_seam_piping_br', ax: -0.66, az: -0.62, mx: -0.56, my: 0.52, mz: -0.64 }
    ];
    for (const sp of seamSpecs) {
        const pts = [
            [sp.ax * L.halfW * 0.82, L.baseH + 0.005 * S, sp.az * L.halfD * 0.82],
            [sp.mx * L.halfW, sp.my * S, sp.mz * L.halfD],
            [sp.ax * L.halfW * 0.28, 0.74 * S, L.crownZ + sp.az * 0.06 * S],
            [sp.ax * 0.025 * S, L.crownY - 0.015 * S, L.crownZ]
        ];
        const seamMesh = makeMesh(sp.name, makeTaperedTube(pts, [0.010 * S, 0.011 * S, 0.009 * S, 0.008 * S], 14, 7), matTrim);
        beanbagGroup.add(seamMesh);
    }

    const crownGroup = makeGroup('beanbag_crown_group');
    crownGroup.position.set(0, L.crownY - 0.018 * S, L.crownZ);
    crownGroup.rotation.x = 0.22;
    beanbagGroup.add(crownGroup);

    const crownCapGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.064 * S, 0.026 * S], [0.032 * S, 0.038 * S], [0, 0.040 * S]
    ], 14);
    const crownCap = markNamedPart(makeMesh('beanbag_crown_gathering', crownCapGeo, matFabric));
    const crownBtnGeo = makeLatheProfile([
        [0, 0.030 * S], [L.rButton, 0.032 * S], [L.rButton * 0.92, 0.052 * S], [0, 0.056 * S]
    ], 12);
    const crownBtn = makeMesh('beanbag_crown_button', crownBtnGeo, matWood);
    crownGroup.add(crownCap, crownBtn);
    crownCapGeo.dispose();
    crownBtnGeo.dispose();

    const handlePts = [
        [-0.052 * S, 0.012 * S, -0.022 * S],
        [-0.058 * S, 0.082 * S, -0.058 * S],
        [0, 0.112 * S, -0.074 * S],
        [0.058 * S, 0.082 * S, -0.058 * S],
        [0.052 * S, 0.012 * S, -0.022 * S]
    ];
    const carryHandle = markNamedPart(makeMesh('beanbag_carry_handle', makeTaperedTube(handlePts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.55 }), matTrim));
    crownGroup.add(carryHandle);

    const rivetGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.009 * S, 0.008 * S], [0, 0.010 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const anchorPad = makeMesh(`beanbag_handle_anchor_${tag}`, makeRoundedBox(0.032 * S, 0.016 * S, 0.038 * S, 0.006 * S, 1, 2.5), matTrim);
        anchorPad.position.set(sgn * 0.052 * S, 0.016 * S, -0.024 * S);
        const rivet = makeMesh(`beanbag_handle_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(sgn * 0.052 * S, 0.022 * S, -0.024 * S);
        crownGroup.add(anchorPad, rivet);
    }

    const grommetRingGeo = makeLatheProfile([
        [0, 0], [L.rGrommet, 0], [L.rGrommet, 0.016 * S], [L.rGrommet * 0.72, 0.020 * S], [0, 0.018 * S]
    ], 12);
    const grommetMeshGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rGrommet * 0.64, 0.014 * S], [L.rGrommet * 0.64, 0.021 * S], [0, 0.021 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gGrp = makeGroup(`beanbag_vent_grp_${tag}`);
        gGrp.position.set(sgn * L.halfW * 0.56, 0.21 * S, -L.halfD * 0.64);
        gGrp.rotation.set(-Math.PI * 0.45, 0, -sgn * 0.68);
        const ring = makeMesh(`beanbag_vent_grommet_${tag}`, grommetRingGeo, matBrass);
        const inner = makeMesh(`beanbag_vent_mesh_${tag}`, grommetMeshGeo, matDark);
        gGrp.add(ring, inner);
        beanbagGroup.add(gGrp);
    }
    grommetRingGeo.dispose();
    grommetMeshGeo.dispose();

    const zipGroup = makeGroup('beanbag_rear_zipper_group');
    zipGroup.position.set(0, 0.145 * S, -L.halfD * 0.84);
    zipGroup.rotation.set(0.24, Math.PI, 0);
    beanbagGroup.add(zipGroup);

    const zipFlap = markNamedPart(makeMesh('beanbag_rear_zipper_flap', makeRoundedBox(0.32 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.4), matTrim));
    const zipTrack = makeMesh('beanbag_rear_zipper_track', makeRoundedBox(0.26 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6), matDark);
    zipTrack.position.set(0, -0.002 * S, 0.014 * S);
    const zipSlider = makeMesh('beanbag_rear_zipper_slider', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
    zipSlider.position.set(0.08 * S, -0.002 * S, 0.020 * S);
    const zipPull = makeMesh('beanbag_rear_zipper_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.008 * S, 0.004 * S, 1, 2.5)), matBrass);
    zipPull.position.set(0.08 * S, -0.024 * S, 0.024 * S);
    zipPull.rotation.x = -0.18;
    zipGroup.add(zipFlap, zipTrack, zipSlider, zipPull);

    const patchMesh = markNamedPart(makeMesh('beanbag_brand_patch', makeRoundedBox(0.095 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.5), matTrim));
    patchMesh.position.set(-L.halfW * 0.62, 0.155 * S, L.halfD * 0.61);
    patchMesh.rotation.set(-0.14, -0.78, 0.04);
    beanbagGroup.add(patchMesh);
    mountSurfaceDecal('beanbag_brand_decal', patchMesh, brandDecalMat, [0.080 * S, 0.040 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const pocketGroup = makeGroup('beanbag_side_pocket_group');
    pocketGroup.position.set(L.halfW * 0.85, 0.255 * S, 0.02 * S);
    pocketGroup.rotation.set(-0.14, Math.PI * 0.5, 0.08);
    beanbagGroup.add(pocketGroup);

    const pocketBody = markNamedPart(makeMesh('beanbag_side_pocket_body', makeRecessedPanel(0.20 * S, 0.155 * S, 0.058 * S, 0.013 * S, 0.125 * S, 0.008 * S, { upAxis: '+y' }), matTrim));
    const pocketTrim = makeMesh('beanbag_side_pocket_trim', makeRoundedBox(0.208 * S, 0.020 * S, 0.064 * S, 0.006 * S, 1, 2.5), matAccent);
    pocketTrim.position.set(0, 0.072 * S, 0);
    pocketGroup.add(pocketBody, pocketTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pRiv = makeMesh(`beanbag_pocket_rivet_${tag}`, rivetGeo, matBrass);
        pRiv.position.set(sgn * 0.084 * S, 0.058 * S, 0.029 * S);
        pRiv.rotation.x = Math.PI * 0.5;
        pocketGroup.add(pRiv);
    }

    const bookGroup = makeGroup('beanbag_pocket_book_group');
    bookGroup.position.set(-0.022 * S, 0.082 * S, 0.004 * S);
    bookGroup.rotation.set(0.05, 0.06, 0.14 + (rand() - 0.5) * 0.04);
    const bookCover = makeMesh('beanbag_pocket_book_cover', makeRoundedBox(0.115 * S, 0.135 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBook);
    const bookPages = makeMesh('beanbag_pocket_book_pages', makeRoundedBox(0.106 * S, 0.126 * S, 0.018 * S, 0.003 * S, 1, 2.6), matPages);
    bookPages.position.set(0.005 * S, 0.004 * S, 0);
    bookGroup.add(bookCover, bookPages);
    pocketGroup.add(bookGroup);

    const lampNeckPts = [
        [0.068 * S, 0.070 * S, 0.020 * S],
        [0.078 * S, 0.135 * S, 0.036 * S],
        [0.064 * S, 0.175 * S, 0.054 * S]
    ];
    const lampNeck = makeMesh('beanbag_clip_lamp_neck', makeTaperedTube(lampNeckPts, [0.008 * S, 0.006 * S, 0.006 * S], 10, 7), matBrass);
    const lampHead = markNamedPart(makeMesh('beanbag_clip_lamp_head', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.4)), matDark));
    lampHead.position.set(0.060 * S, 0.180 * S, 0.060 * S);
    lampHead.rotation.set(0.45, -0.35, 0);
    const lampLens = makeMesh('beanbag_clip_lamp_lens', makeRoundedBox(0.034 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false);
    lampLens.position.set(0.060 * S, 0.170 * S, 0.064 * S);
    lampLens.rotation.set(0.45, -0.35, 0);
    pocketGroup.add(lampNeck, lampHead, lampLens);

    if (hasThrowPillow) {
        const pillowGroup = makeGroup('beanbag_throw_pillow_group');
        pillowGroup.position.set(0.01 * S, 0.455 * S, -0.09 * S);
        pillowGroup.rotation.set(-0.46, 0.08, -0.05);
        beanbagGroup.add(pillowGroup);

        const pillowMesh = markNamedPart(makeMesh('beanbag_throw_pillow', makeRoundedBox(0.36 * S, 0.24 * S, 0.125 * S, 0.056 * S, 3, 2.15), matAccent));
        const pillowBand = makeMesh('beanbag_pillow_band', makeRoundedBox(0.068 * S, 0.246 * S, 0.130 * S, 0.028 * S, 2, 2.3), matTrim);
        pillowGroup.add(pillowMesh, pillowBand);

        const tasselGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.003 * S, freq: 3.0, seed: 42 });
        let tIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const tas = makeMesh(`beanbag_pillow_tassel_${tIdx++}`, tasselGeo, matFabric);
                tas.position.set(sx * 0.168 * S, sy * 0.106 * S, 0);
                pillowGroup.add(tas);
            }
        }
        tasselGeo.dispose();
    }

    let ottomanGroup = null;
    if (hasOttoman) {
        ottomanGroup = makeGroup('beanbag_ottoman_group');
        ottomanGroup.position.set(L.ottomanX, 0, L.ottomanZ);
        ottomanGroup.rotation.y = -0.35;
        animGroup.add(ottomanGroup);

        const ottBaseGeo = makeLatheProfile([
            [0, 0], [L.rOttoman * 0.84, 0], [L.rOttoman * 0.89, 0.012 * S], [L.rOttoman * 0.87, 0.034 * S], [0, 0.034 * S]
        ], 18);
        const ottBase = makeMesh('ottoman_base_plinth', ottBaseGeo, matTrim);

        const ottBodyGeo = makeLatheProfile([
            [0, 0.020 * S],
            [L.rOttoman * 0.88, 0.026 * S],
            [L.rOttoman * 1.02, 0.125 * S],
            [L.rOttoman * 0.99, 0.215 * S],
            [L.rOttoman * 0.84, 0.268 * S],
            [L.rOttoman * 0.45, L.ottomanH],
            [0, L.ottomanH - 0.008 * S]
        ], 20);
        const ottBody = markNamedPart(makeMesh('ottoman_body_cushion', ottBodyGeo, matFabric));

        const ottBtnGeo = makeLatheProfile([
            [0, L.ottomanH - 0.016 * S], [L.rButton * 0.9, L.ottomanH - 0.012 * S], [L.rButton * 0.82, L.ottomanH + 0.008 * S], [0, L.ottomanH + 0.012 * S]
        ], 12);
        const ottBtn = makeMesh('ottoman_center_tuft_button', ottBtnGeo, matWood);

        const ottTopPts = [];
        const ottBotPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            ottTopPts.push([Math.cos(ang) * L.rOttoman * 0.84, 0.265 * S, Math.sin(ang) * L.rOttoman * 0.84]);
            ottBotPts.push([Math.cos(ang) * L.rOttoman * 0.88, 0.036 * S, Math.sin(ang) * L.rOttoman * 0.88]);
        }
        const ottTopPipe = makeMesh('ottoman_top_piping', makeTaperedTube(ottTopPts, 0.010 * S, 20, 7, { closed: true }), matTrim);
        const ottBotPipe = makeMesh('ottoman_bot_piping', makeTaperedTube(ottBotPts, 0.010 * S, 20, 7, { closed: true }), matTrim);

        const strapPts = [
            [L.rOttoman * 0.96, 0.18 * S, -0.055 * S],
            [L.rOttoman * 1.12, 0.16 * S, 0],
            [L.rOttoman * 0.96, 0.18 * S, 0.055 * S]
        ];
        const ottStrap = makeMesh('ottoman_carry_strap', makeTaperedTube(strapPts, 0.011 * S, 10, 7, { profile: 'strap', aspect: 0.5 }), matTrim);
        const ottRivL = makeMesh('ottoman_strap_rivet_l', rivetGeo, matBrass);
        ottRivL.position.set(L.rOttoman * 0.99, 0.18 * S, 0.052 * S);
        ottRivL.rotation.z = -Math.PI * 0.5;
        const ottRivR = makeMesh('ottoman_strap_rivet_r', rivetGeo, matBrass);
        ottRivR.position.set(L.rOttoman * 0.99, 0.18 * S, -0.052 * S);
        ottRivR.rotation.z = -Math.PI * 0.5;

        const ottZip = makeMesh('ottoman_zipper_pull', makeRoundedBox(0.014 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        ottZip.position.set(0, 0.052 * S, -L.rOttoman * 0.93);

        ottomanGroup.add(ottBase, ottBody, ottBtn, ottTopPipe, ottBotPipe, ottStrap, ottRivL, ottRivR, ottZip);
        ottBaseGeo.dispose();
        ottBodyGeo.dispose();
        ottBtnGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatPointY, L.seatPointZ], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    if (ottomanGroup) {
        addSocket('tabletop_center', ottomanGroup, [0, L.ottomanH, 0], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(beanbagGroup, { name: 'col_beanbag_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (ottomanGroup) {
        addAutoCollider(ottomanGroup, { name: 'col_ottoman_pouf', type: 'box', parentNode: ottomanGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}