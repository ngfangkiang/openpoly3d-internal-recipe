// Asset: cozy_lounge_bean_bag | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Vinyl-Chibi teardrop lounge bean bag with piping seams, rear zipper, side pocket e-reader, optional pouf & throw pillow

export const meta = {
    id: 'cozy_lounge_bean_bag',
    name: 'Cozy Lounge Bean Bag',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'cozy_decor', 'surface_placement'],
    sceneTags: ['bean_bag', 'chair', 'seating', 'lounge', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_corduroy', options: ['terracotta_corduroy', 'sage_boucle', 'cobalt_velvet', 'mustard_canvas'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasOttoman: { type: 'boolean', group: 'structure', default: true },
        hasThrowPillow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Lounge Set', values: { colorway: 'terracotta_corduroy', accentColor: '', plumpness: 1.0, hasOttoman: true, hasThrowPillow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Bean Bag', values: { colorway: 'sage_boucle', accentColor: '', plumpness: 0.85, hasOttoman: false, hasThrowPillow: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cobalt Lounger', values: { colorway: 'cobalt_velvet', accentColor: '', plumpness: 1.20, hasOttoman: true, hasThrowPillow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Reading Nook', values: { colorway: 'mustard_canvas', accentColor: '#FF9E2C', plumpness: 1.05, hasOttoman: true, hasThrowPillow: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cozy Boucle Solo', values: { colorway: 'sage_boucle', accentColor: '#00E5FF', plumpness: 0.95, hasOttoman: false, hasThrowPillow: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['floor_reading_lamp', 'woven_jute_rug', 'round_coffee_table', 'floating_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeImplicitBlob, makeLatheProfile,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_corduroy', 'sage_boucle', 'cobalt_velvet', 'mustard_canvas'], 'terracotta_corduroy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.85, 1.20, 1.0);
    const hasOttoman = options.hasOttoman !== undefined ? Boolean(options.hasOttoman) : true;
    const hasThrowPillow = options.hasThrowPillow !== undefined ? Boolean(options.hasThrowPillow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plumpness, hasOttoman, hasThrowPillow, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_corduroy: { fabric: '#C86446', trim: '#8F3E28', suede: '#5A3A22', knit: '#F2E5D2', pillow: '#E2A65B', brass: '#D4A24C', gadget: '#343B46', glow: '#FF9E2C' },
        sage_boucle: { fabric: '#7B9B7E', trim: '#4F6C53', suede: '#5C4A38', knit: '#F6F0E4', pillow: '#D48C6A', brass: '#D4A24C', gadget: '#3A424D', glow: '#FFE08A' },
        cobalt_velvet: { fabric: '#345DA8', trim: '#213B70', suede: '#2F3642', knit: '#E8EEF5', pillow: '#E07A5F', brass: '#C8D2DC', gadget: '#282E38', glow: '#64D2FF' },
        mustard_canvas: { fabric: '#D8A236', trim: '#9B6F1C', suede: '#563922', knit: '#F4EDE0', pillow: '#4B7B6B', brass: '#D4A24C', gadget: '#303640', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_corduroy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = plumpness * S;
    const D = plumpness * S;
    const H = S;

    const L = strictLayout({
        S, W, D, H,
        seatY: 0.45 * S,
        rBase: 0.41 * W,
        baseH: 0.055 * H,
        crownY: 0.90 * H,
        crownZ: -0.26 * D,
        rPiping: 0.011 * S,
        rRivet: 0.010 * S,
        rGrommet: 0.022 * S,
        rPouf: 0.24 * W,
        poufH: 0.30 * H,
        poufX: -0.34 * W,
        poufZ: 0.68 * D,
        smooth: roleProfile.smoothness || 2.35
    });

    const matFabric = makeMat('mat_beanbag_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.65,
        aoMode: 'warm', weathering: 'none'
    });
    const matTrim = makeMat('mat_beanbag_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
        aoMode: 'warm', weathering: 'none'
    });
    const matSuede = makeMat('mat_beanbag_suede', 'cloth_accent', {
        color: pal.suede, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'leather', normalScale: 0.50,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matKnit = makeMat('mat_beanbag_knit', 'cloth_accent', {
        color: pal.knit, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
        aoMode: 'warm'
    });
    const matPillow = makeMat('mat_beanbag_pillow', 'secondary_trim', {
        color: pal.pillow, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.50,
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_beanbag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matGadget = makeMat('mat_beanbag_gadget', 'metal_hardware', {
        color: pal.gadget, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.65
    });
    const matGlow = makeMat('mat_beanbag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCareLabel = makeCanvasDecal('mat_beanbag_care_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F0E2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8F6A4A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3E2D20';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('COZY LOUNGE', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#7A5B42';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('100% SOFT BEADS', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.82, transparent: false });

    const matReaderScreen = makeCanvasDecal('mat_ereader_screen', (ctx, w, h) => {
        ctx.fillStyle = '#FBF5E6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F3640';
        ctx.fillRect(20, 22, w - 40, 16);
        ctx.fillStyle = '#6C7684';
        for (let i = 0; i < 6; i++) {
            const lw = i === 5 ? (w - 90) : (w - 44);
            ctx.fillRect(22, 56 + i * 24, lw, 10);
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w - 38, h - 30, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3E4652';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CH. 04', 22, h - 24, w - 80);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: '#FBF5E6', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matPillowPattern = makeCanvasDecal('mat_pillow_pattern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        for (let r = 0; r < 3; r++) {
            const y = 56 + r * 72;
            ctx.beginPath();
            for (let x = 24; x <= w - 24; x += 36) {
                const dy = ((x - 24) / 36) % 2 === 0 ? -16 : 16;
                if (x === 24) ctx.moveTo(x, y + dy);
                else ctx.lineTo(x, y + dy);
            }
            ctx.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.86, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_corduroy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beanbag_fabric) matByName.mat_beanbag_fabric.color.set(p.fabric);
        if (matByName.mat_beanbag_trim) matByName.mat_beanbag_trim.color.set(p.trim);
        if (matByName.mat_beanbag_suede) matByName.mat_beanbag_suede.color.set(p.suede);
        if (matByName.mat_beanbag_knit) matByName.mat_beanbag_knit.color.set(p.knit);
        if (matByName.mat_beanbag_pillow) matByName.mat_beanbag_pillow.color.set(p.pillow);
        if (matByName.mat_beanbag_brass) matByName.mat_beanbag_brass.color.set(p.brass);
        if (matByName.mat_beanbag_gadget) matByName.mat_beanbag_gadget.color.set(p.gadget);
        if (matByName.mat_beanbag_glow) {
            matByName.mat_beanbag_glow.color.set(g);
            setDayEmissive(matByName.mat_beanbag_glow, g, 0.18);
            setNightEmissive(matByName.mat_beanbag_glow, g, 1.55);
        }
        if (matByName.mat_ereader_screen) {
            setDayEmissive(matByName.mat_ereader_screen, '#FBF5E6', 0.08);
            setNightEmissive(matByName.mat_ereader_screen, g, 0.85);
        }
    });

    const mainBagGroup = makeGroup('beanbag_main_group');
    animGroup.add(mainBagGroup);

    // Primary teardrop lounge bean bag body with sculpted ergonomic seat cradle
    const bodyGeo = makeImplicitBlob([
        { pos: [0, 0.24 * H, 0.04 * D], rx: 0.44 * W, ry: 0.23 * H, rz: 0.46 * D },
        { pos: [0, 0.23 * H, 0.27 * D], rx: 0.35 * W, ry: 0.18 * H, rz: 0.23 * D },
        { pos: [0.22 * W, 0.30 * H, 0.02 * D], rx: 0.24 * W, ry: 0.22 * H, rz: 0.30 * D },
        { pos: [-0.22 * W, 0.30 * H, 0.02 * D], rx: 0.24 * W, ry: 0.22 * H, rz: 0.30 * D },
        { pos: [0, 0.50 * H, -0.18 * D], rx: 0.36 * W, ry: 0.28 * H, rz: 0.28 * D },
        { pos: [0, 0.74 * H, -0.24 * D], rx: 0.22 * W, ry: 0.22 * H, rz: 0.20 * D },
        { pos: [0, 0.87 * H, -0.26 * D], rx: 0.11 * W, ry: 0.10 * H, rz: 0.11 * D },
        { op: 'sub', pos: [0, 0.56 * H, 0.22 * D], rx: 0.27 * W, ry: 0.15 * H, rz: 0.25 * D, k: 0.10 * S }
    ], { resolution: 24, blend: 0.14 * S, noiseAmp: 0.010 * S, noiseFreq: 3.4, creaseAO: 0.16, seed: 42 });
    const bodyMesh = markNamedPart(makeMesh('beanbag_main_body', bodyGeo, matFabric));
    mainBagGroup.add(bodyMesh);

    // Watertight suede anti-slip base plinth
    const baseGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.90, 0], [L.rBase, 0.022 * H], [L.rBase * 0.98, L.baseH], [0, L.baseH]
    ], 24);
    const baseMesh = markNamedPart(makeMesh('beanbag_suede_base', baseGeo, matSuede));
    mainBagGroup.add(baseMesh);
    baseGeo.dispose();

    // Base perimeter piping welt
    const baseRingPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        baseRingPts.push([Math.cos(a) * L.rBase * 0.99, L.baseH, Math.sin(a) * L.rBase * 0.99 + 0.02 * D]);
    }
    const basePiping = markNamedPart(makeMesh('beanbag_base_piping', makeTaperedTube(baseRingPts, L.rPiping, 24, 6, { closed: true }), matTrim));
    mainBagGroup.add(basePiping);

    // 6 radial tailored panel piping seams converging into the teardrop crown
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const isFront = cz > 0.2;
        const rMid = isFront ? 0.43 * W : 0.42 * W;
        const yMid = isFront ? 0.34 * H : 0.42 * H;
        const zShift = isFront ? 0.06 * D : -0.02 * D;
        const seamPts = [
            [cx * L.rBase * 0.96, L.baseH * 0.9, cz * L.rBase * 0.96 + 0.02 * D],
            [cx * rMid, yMid * 0.72, cz * rMid + zShift],
            [cx * rMid * 0.74, isFront ? 0.48 * H : 0.64 * H, cz * rMid * 0.55 - 0.14 * D],
            [cx * 0.08 * W, L.crownY - 0.04 * H, L.crownZ + cz * 0.08 * D],
            [0, L.crownY, L.crownZ]
        ];
        const seam = makeMesh(`beanbag_seam_piping_${i}`, makeTaperedTube(seamPts, L.rPiping * 0.92, 14, 6), matTrim);
        mainBagGroup.add(seam);
    }

    // Crown pinch cap & stitched carry handle loop
    const crownCapGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.016 * S], [0.042 * S, 0.030 * S], [0, 0.032 * S]
    ], 14);
    const crownCap = markNamedPart(makeMesh('beanbag_crown_cap', crownCapGeo, matTrim));
    crownCap.position.set(0, L.crownY - 0.008 * H, L.crownZ);
    crownCap.rotation.x = 0.16;
    mainBagGroup.add(crownCap);
    crownCapGeo.dispose();

    const handlePts = [
        [0, L.crownY - 0.02 * H, L.crownZ - 0.01 * D],
        [0, L.crownY + 0.08 * H, L.crownZ - 0.07 * D],
        [0, L.crownY - 0.01 * H, L.crownZ - 0.12 * D],
        [0, L.crownY - 0.12 * H, L.crownZ - 0.09 * D]
    ];
    const carryHandle = markNamedPart(makeMesh('beanbag_carry_handle', makeTaperedTube(handlePts, 0.013 * S, 14, 6, { profile: 'strap', aspect: 2.5, normalHint: [1, 0, 0] }), matSuede));
    mainBagGroup.add(carryHandle);

    const rivetGeo = makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.006 * S], [0.005 * S, 0.010 * S], [0, 0.011 * S]], 8);
    const handleRivetTop = makeMesh('beanbag_handle_rivet_top', rivetGeo, matBrass);
    handleRivetTop.position.set(0, L.crownY + 0.004 * H, L.crownZ - 0.018 * D);
    const handleRivetBot = makeMesh('beanbag_handle_rivet_bot', rivetGeo, matBrass);
    handleRivetBot.position.set(0, L.crownY - 0.105 * H, L.crownZ - 0.095 * D);
    handleRivetBot.rotation.x = -Math.PI * 0.45;
    mainBagGroup.add(handleRivetTop, handleRivetBot);

    // Back-3/4 Polish: Heavy rear zipper welt, brass teeth, slider, pull tab, air vents & woven care tag
    const rearZipGroup = makeGroup('beanbag_rear_zipper_group');
    rearZipGroup.position.set(0, 0.25 * H, -0.41 * D);
    rearZipGroup.rotation.x = -0.22;
    mainBagGroup.add(rearZipGroup);

    const zipWelt = markNamedPart(makeMesh('beanbag_rear_zipper_welt', makeRoundedBox(0.056 * S, 0.26 * H, 0.032 * S, 0.010 * S, 2, 2.4), matSuede));
    const zipTrack = makeMesh('beanbag_rear_zipper_track', makeRoundedBox(0.018 * S, 0.22 * H, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
    zipTrack.position.set(0, 0, -0.014 * S);
    const zipSlider = makeMesh('beanbag_rear_zipper_slider', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matBrass);
    zipSlider.position.set(0, 0.075 * H, -0.020 * S);
    const zipPull = makeMesh('beanbag_rear_zipper_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.008 * S, 0.004 * S, 1, 2.6)), matBrass);
    zipPull.position.set(0, 0.045 * H, -0.028 * S);
    zipPull.rotation.x = 0.22;
    rearZipGroup.add(zipWelt, zipTrack, zipSlider, zipPull);

    const grommetGeo = makeLatheProfile([
        [0, 0], [L.rGrommet * 0.62, 0], [L.rGrommet * 0.62, 0.014 * S],
        [L.rGrommet, 0.014 * S], [L.rGrommet, 0.024 * S], [L.rGrommet * 0.45, 0.024 * S],
        [L.rGrommet * 0.45, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`beanbag_vent_grommet_${tag}`, grommetGeo, matBrass);
        vent.position.set(sgn * 0.24 * W, 0.18 * H, -0.34 * D);
        vent.rotation.set(-Math.PI * 0.56, 0, sgn * 0.55);
        mainBagGroup.add(vent);
    }
    grommetGeo.dispose();

    const careLabel = markNamedPart(makeMesh('beanbag_care_label', makeRoundedBox(0.095 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.6), matKnit));
    careLabel.position.set(-0.14 * W, 0.13 * H, -0.395 * D);
    careLabel.rotation.set(-0.14, 0.34, 0.05);
    mainBagGroup.add(careLabel);
    mountSurfaceDecal('beanbag_care_label_decal', careLabel, matCareLabel, [0.084 * S, 0.040 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Left-side (+X) stitched utility pocket + docked e-reader & clip-on night reading light
    const pocketGroup = makeGroup('beanbag_side_pocket_group');
    pocketGroup.position.set(0.415 * W, 0.25 * H, 0.05 * D);
    pocketGroup.rotation.set(0, 0.12, -0.16);
    mainBagGroup.add(pocketGroup);

    const pocketBody = markNamedPart(makeMesh('beanbag_side_pocket', makeRecessedPanel(0.068 * S, 0.20 * H, 0.22 * D, 0.014 * S, 0.16 * H, 0.008 * S, { upAxis: '+y' }), matTrim));
    pocketGroup.add(pocketBody);

    for (const sz of [-1, 1]) {
        const pRivet = makeMesh(`beanbag_pocket_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        pRivet.position.set(0.034 * S, 0.075 * H, sz * 0.088 * D);
        pRivet.rotation.z = -Math.PI * 0.5;
        pocketGroup.add(pRivet);
    }

    const readerBody = markNamedPart(makeMesh('beanbag_ereader_body', makeRoundedBox(0.018 * S, 0.175 * S, 0.132 * S, 0.006 * S, 2, 2.5), matGadget));
    readerBody.position.set(0.004 * S, 0.072 * H, -0.012 * D);
    readerBody.rotation.x = -0.08;
    pocketGroup.add(readerBody);
    mountSurfaceDecal('beanbag_ereader_screen', readerBody, matReaderScreen, [0.106 * S, 0.142 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const lightClip = makeMesh('beanbag_reading_light_clip', makeRoundedBox(0.024 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    lightClip.position.set(0.026 * S, 0.095 * H, 0.072 * D);
    const lightNeck = makeMesh('beanbag_reading_light_neck', makeTaperedTube([
        [0.028 * S, 0.105 * H, 0.072 * D],
        [0.044 * S, 0.155 * H, 0.078 * D],
        [0.016 * S, 0.178 * H, 0.062 * D]
    ], 0.006 * S, 10, 6), matBrass);
    const lightHood = makeMesh('beanbag_reading_light_hood', makeRoundedBox(0.028 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.5), matGadget);
    lightHood.position.set(0.012 * S, 0.176 * H, 0.056 * D);
    lightHood.rotation.z = 0.35;
    const lightLens = makeMesh('beanbag_reading_light_lens', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    lightLens.position.set(0.008 * S, 0.168 * H, 0.056 * D);
    pocketGroup.add(lightClip, lightNeck, lightHood, lightLens);

    // Right-side (-X) brass D-ring anchor loop & leather tag
    const dRingGroup = makeGroup('beanbag_dring_group');
    dRingGroup.position.set(-0.41 * W, 0.28 * H, 0.06 * D);
    dRingGroup.rotation.set(0, -0.14, 0.18);
    mainBagGroup.add(dRingGroup);

    const dRingTab = makeMesh('beanbag_dring_tab', makeRoundedBox(0.042 * S, 0.038 * S, 0.044 * S, 0.008 * S, 1, 2.5), matSuede);
    const dRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        dRingPts.push([-0.028 * S + Math.cos(a) * 0.018 * S, -0.016 * S + Math.sin(a) * 0.022 * S, 0]);
    }
    const dRingLoop = markNamedPart(makeMesh('beanbag_dring_loop', makeTaperedTube(dRingPts, 0.0055 * S, 14, 6, { closed: true }), matBrass));
    const dRingRivet = makeMesh('beanbag_dring_rivet', rivetGeo, matBrass);
    dRingRivet.position.set(-0.020 * S, 0, 0);
    dRingRivet.rotation.z = Math.PI * 0.5;
    dRingGroup.add(dRingTab, dRingLoop, dRingRivet);

    // Optional matching round bean bag footstool ottoman pouf
    let poufGroup = null;
    if (hasOttoman) {
        poufGroup = makeGroup('beanbag_ottoman_group');
        poufGroup.position.set(L.poufX, 0, L.poufZ);
        animGroup.add(poufGroup);

        const poufBaseGeo = makeLatheProfile([
            [0, 0], [L.rPouf * 0.86, 0], [L.rPouf * 0.94, 0.024 * H], [L.rPouf * 0.90, 0.042 * H], [0, 0.042 * H]
        ], 20);
        const poufBase = makeMesh('beanbag_pouf_base', poufBaseGeo, matSuede);
        poufBaseGeo.dispose();

        const poufBodyGeo = makeLatheProfile([
            [0, 0.02 * H], [L.rPouf * 0.92, 0.03 * H], [L.rPouf * 1.04, 0.11 * H],
            [L.rPouf * 1.02, 0.21 * H], [L.rPouf * 0.84, 0.285 * H],
            [L.rPouf * 0.35, L.poufH], [0, L.poufH - 0.024 * H]
        ], 22);
        const poufBody = markNamedPart(makeMesh('beanbag_pouf_body', poufBodyGeo, matFabric));
        poufBodyGeo.dispose();

        const poufBtnGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.032 * S, 0.012 * S], [0.020 * S, 0.020 * S], [0, 0.021 * S]
        ], 12);
        const poufBtn = makeMesh('beanbag_pouf_button', poufBtnGeo, matTrim);
        poufBtn.position.set(0, L.poufH - 0.024 * H, 0);
        poufBtnGeo.dispose();

        const poufTopPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            poufTopPts.push([Math.cos(a) * L.rPouf * 0.86, 0.278 * H, Math.sin(a) * L.rPouf * 0.86]);
        }
        const poufTopPipe = makeMesh('beanbag_pouf_top_piping', makeTaperedTube(poufTopPts, L.rPiping * 0.85, 18, 6, { closed: true }), matTrim);
        poufGroup.add(poufBase, poufBody, poufBtn, poufTopPipe);

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const c = Math.cos(a), s = Math.sin(a);
            const pSeam = makeMesh(`beanbag_pouf_seam_${i}`, makeTaperedTube([
                [c * L.rPouf * 0.90, 0.04 * H, s * L.rPouf * 0.90],
                [c * L.rPouf * 1.04, 0.15 * H, s * L.rPouf * 1.04],
                [c * L.rPouf * 0.86, 0.278 * H, s * L.rPouf * 0.86]
            ], L.rPiping * 0.78, 10, 6), matTrim);
            poufGroup.add(pSeam);
        }

        const poufTab = makeMesh('beanbag_pouf_handle_tab', makeRoundedBox(0.032 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5), matSuede);
        poufTab.position.set(-L.rPouf * 0.98, 0.15 * H, 0);
        const poufTabRivet = makeMesh('beanbag_pouf_handle_rivet', rivetGeo, matBrass);
        poufTabRivet.position.set(-L.rPouf * 1.04, 0.15 * H, 0);
        poufTabRivet.rotation.z = Math.PI * 0.5;
        poufGroup.add(poufTab, poufTabRivet);
    }

    // Optional tucked lumbar throw pillow & draped knit throw blanket
    if (hasThrowPillow) {
        const pillowGroup = makeGroup('beanbag_throw_pillow_group');
        pillowGroup.position.set(0.04 * W, 0.50 * H, -0.02 * D);
        pillowGroup.rotation.set(-0.36, 0.14, -0.06);
        mainBagGroup.add(pillowGroup);

        const pW = 0.34 * W, pH = 0.24 * H, pD = 0.12 * S;
        const pillowBody = markNamedPart(makeMesh('beanbag_throw_pillow', makeRoundedBox(pW, pH, pD, 0.046 * S, 3, 2.15), matPillow));
        pillowGroup.add(pillowBody);
        mountSurfaceDecal('beanbag_pillow_pattern_decal', pillowBody, matPillowPattern, [pW * 0.72, pH * 0.68], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const tasselGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.012 * S, 0.034 * S], [0, 0.038 * S]], 8);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const tas = makeMesh(`beanbag_pillow_tassel_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, tasselGeo, matKnit);
                tas.position.set(sx * (pW * 0.46), sy * (pH * 0.44), 0);
                tas.rotation.z = sx * (sy > 0 ? -0.75 : -2.35);
                pillowGroup.add(tas);
            }
        }
        tasselGeo.dispose();

        const blanketPts = [
            [-0.16 * W, 0.68 * H, -0.22 * D],
            [-0.31 * W, 0.56 * H, -0.14 * D],
            [-0.39 * W, 0.41 * H, -0.02 * D],
            [-0.43 * W, 0.25 * H, 0.08 * D],
            [-0.41 * W, 0.11 * H, 0.14 * D]
        ];
        const blanketMesh = markNamedPart(makeMesh('beanbag_knit_throw', makeTaperedTube(blanketPts, [0.018 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.018 * S], 16, 8, {
            profile: 'strap', aspect: 6.2, normalHint: [0.4, 0.2, 0.9]
        }), matKnit));
        mainBagGroup.add(blanketMesh);
    }

    rivetGeo.dispose();

    // Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.12 * D], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', pocketGroup, [0, 0.06 * H, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (poufGroup) {
        addSocket('top_stack', poufGroup, [0, L.poufH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(mainBagGroup, { name: 'col_beanbag_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (poufGroup) {
        addAutoCollider(poufGroup, { name: 'col_beanbag_pouf', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}