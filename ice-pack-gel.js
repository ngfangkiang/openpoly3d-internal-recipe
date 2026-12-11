// Asset: ice_pack_gel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Standing reusable cryo-gel ice pack with quilted cells, frosty translucent pouch, medical decals, thermal strip & compression wrap.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ice_pack_gel',
    name: 'Ice Pack Gel',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical'],
    sceneTags: ['medical', 'first_aid', 'ice_pack', 'gel', 'cryo', 'recovery', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cryo_blue', options: ['cryo_blue', 'mint_relief', 'thermal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        packHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.02 },
        cellRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasWrapStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cryo Blue Gel Pack', values: { colorway: 'cryo_blue', accentColor: '', packHeight: 0.34, cellRows: 3, hasWrapStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mint Pack', values: { colorway: 'mint_relief', accentColor: '', packHeight: 0.26, cellRows: 2, hasWrapStrap: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'XL Rehab Cryo Pack', values: { colorway: 'cryo_blue', accentColor: '', packHeight: 0.42, cellRows: 4, hasWrapStrap: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Cryo Pack', values: { colorway: 'cryo_blue', accentColor: '#00E5FF', packHeight: 0.36, cellRows: 3, hasWrapStrap: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Warm Thermal Pack', values: { colorway: 'thermal_amber', accentColor: '#FF9E2C', packHeight: 0.30, cellRows: 2, hasWrapStrap: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['first_aid_medkit', 'elastic_sports_bandage', 'cryo_spray_canister', 'insulated_cooler_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cryo_blue', 'mint_relief', 'thermal_amber'], 'cryo_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const packHeight = clamp(options.packHeight, 0.26, 0.42, 0.34);
    const cellRows = clampInt(options.cellRows, 2, 4, 3);
    const hasWrapStrap = options.hasWrapStrap !== undefined ? Boolean(options.hasWrapStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, packHeight, cellRows, hasWrapStrap, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cryo_blue: {
            gel: '#1E88E5', bead: '#64D8FF', pouch: '#D8F3FF', flange: '#E8F6FC',
            strap: '#2C3E55', velcro: '#1F2A38', pull: '#2F6FD6', glow: '#00E5FF', metal: '#B8C4D0'
        },
        mint_relief: {
            gel: '#26A69A', bead: '#7FFFD4', pouch: '#DCF9F4', flange: '#EBFBF8',
            strap: '#2B4C48', velcro: '#1D3330', pull: '#3B8C5A', glow: '#38F2C6', metal: '#B8C4D0'
        },
        thermal_amber: {
            gel: '#E66A2C', bead: '#FFC168', pouch: '#FFF0DF', flange: '#FFF6EB',
            strap: '#4D342E', velcro: '#33221E', pull: '#C93B4B', glow: '#FF9E2C', metal: '#D4A24C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cryo_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyH = packHeight * S;
    const bodyW = 0.22 * S;
    const baseH = 0.026 * S;
    const headerH = 0.044 * S;
    const totalH = baseH + bodyH + headerH;

    const L = strictLayout({
        S,
        bodyH,
        bodyW,
        baseH,
        headerH,
        totalH,
        flangeW: bodyW + 0.036 * S,
        flangeH: bodyH + 0.024 * S,
        flangeD: 0.012 * S,
        pouchW: bodyW,
        pouchD: 0.072 * S,
        cellCols: 2,
        cellRows,
        cellGapX: 0.012 * S,
        cellGapY: 0.011 * S,
        cellMarginX: 0.016 * S,
        cellMarginY: 0.016 * S,
        cellD: 0.056 * S,
        labelW: bodyW * 0.66,
        labelH: Math.min(bodyH * 0.28, 0.095 * S),
        labelY: baseH + bodyH * 0.68,
        plateD: 0.008 * S,
        strapY: baseH + bodyH * 0.24,
        strapH: Math.min(bodyH * 0.24, 0.074 * S),
        strapClear: 0.008 * S,
        rGrommetIn: 0.011 * S,
        rGrommetOut: 0.019 * S,
        rBead: 0.009 * S,
        rDrop: 0.0065 * S
    });

    const matPouch = makeMat('mat_pack_pouch', 'glass_clear', {
        color: pal.pouch, roughness: 0.20, metalness: 0.08,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matFlange = makeMat('mat_pack_flange', 'primary_surface', {
        color: pal.flange, roughness: 0.44, metalness: 0.04, aoMode: 'cool'
    });
    const matGel = makeMat('mat_pack_gel', 'primary_surface', {
        color: pal.gel, roughness: 0.14, metalness: 0.06, aoMode: 'cool'
    });
    const matBead = makeMat('mat_pack_bead', 'secondary_trim', {
        color: pal.bead, roughness: 0.12, metalness: 0.08, aoMode: 'cool'
    });
    const matLabelPlate = makeMat('mat_pack_label_plate', 'secondary_trim', {
        color: '#F4F8FB', roughness: 0.72, metalness: 0.02
    });
    const matStrap = makeMat('mat_pack_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matVelcro = makeMat('mat_pack_velcro', 'secondary_trim', {
        color: pal.velcro, roughness: 0.90, metalness: 0.0, microKind: 'knurled_grip'
    });
    const matPull = makeMat('mat_pack_pull', 'cloth_accent', {
        color: pal.pull, roughness: 0.66, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matThermal = makeMat('mat_pack_thermal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDrop = makeMat('mat_pack_frost_drop', 'glass_clear', {
        color: '#EEF9FF', roughness: 0.08, metalness: 0.12
    });

    const frontDecalMat = makeCanvasDecal('mat_pack_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E88E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#E53935';
        ctx.fillRect(46, 54, 28, 86);
        ctx.fillRect(17, 83, 86, 28);

        ctx.strokeStyle = '#00ACC1';
        ctx.lineWidth = 7;
        const cx = 148, cy = 97, r = 28;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r);
            ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            ctx.stroke();
        }

        ctx.fillStyle = '#1C2B3A';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CRYO-GEL', 194, 96, 290);

        ctx.fillStyle = '#4A6572';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('COLD / HOT THERAPY', 194, 136, 290);

        ctx.fillStyle = '#1E88E5';
        ctx.fillRect(28, 174, w - 56, 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('FREEZE 2 HRS  |  REUSABLE', w * 0.5, 207, w - 72);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.02, transparent: false });

    const backDecalMat = makeCanvasDecal('mat_pack_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#52657A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#1C2B3A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CARE & SAFETY GUIDE', w * 0.5, 62, w - 60);

        ctx.fillStyle = '#3A4E63';
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('1. Chill flat at -18 C for 2 hours', 38, 114, w - 76);
        ctx.fillText('2. Apply with cloth wrap (20 min)', 38, 154, w - 76);
        ctx.fillText('3. Non-toxic medical polymer gel', 38, 194, w - 76);

        ctx.fillStyle = '#7A8B9C';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LOT #OP3D-402   DO NOT PUNCTURE', w * 0.5, 232, w - 60);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cryo_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pack_gel) matByName.mat_pack_gel.color.set(p.gel);
        if (matByName.mat_pack_bead) matByName.mat_pack_bead.color.set(p.bead);
        if (matByName.mat_pack_pouch) matByName.mat_pack_pouch.color.set(p.pouch);
        if (matByName.mat_pack_flange) matByName.mat_pack_flange.color.set(p.flange);
        if (matByName.mat_pack_strap) matByName.mat_pack_strap.color.set(p.strap);
        if (matByName.mat_pack_velcro) matByName.mat_pack_velcro.color.set(p.velcro);
        if (matByName.mat_pack_pull) matByName.mat_pack_pull.color.set(p.pull);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_thermal_glow) {
            matByName.mat_pack_thermal_glow.color.set(g);
            setDayEmissive(matByName.mat_pack_thermal_glow, g, 0.28);
            setNightEmissive(matByName.mat_pack_thermal_glow, g, 1.45);
        }
    });

    // 1. Standing base gusset & heat-sealed perimeter flange
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.baseH, L.pouchD * 1.06, 0.008 * S, 2, 2.35, 0.92));
    const baseMesh = markNamedPart(makeMesh('pack_base_gusset', baseGeo, matFlange));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.012 * S, 2, 2.5));
    const flangeMesh = markNamedPart(makeMesh('pack_perimeter_flange', flangeGeo, matFlange));
    flangeMesh.position.set(0, L.baseH + L.bodyH * 0.5, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW * 0.96, L.headerH, L.flangeD * 1.45, 0.008 * S, 2, 2.4));
    const headerMesh = markNamedPart(makeMesh('pack_header_bar', headerGeo, matFlange));
    headerMesh.position.set(0, L.baseH + L.bodyH + L.headerH * 0.42, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    // Top hanging grommet ring centered in header
    const grommetHalfT = L.flangeD * 0.88;
    const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGrommetIn, -grommetHalfT],
        [L.rGrommetOut, -grommetHalfT],
        [L.rGrommetOut, grommetHalfT],
        [L.rGrommetIn, grommetHalfT],
        [L.rGrommetIn, -grommetHalfT]
    ], 16));
    const grommetMesh = markNamedPart(makeMesh('pack_hang_grommet', grommetGeo, matMetal));
    grommetMesh.rotation.x = Math.PI * 0.5;
    grommetMesh.position.set(0, L.baseH + L.bodyH + L.headerH * 0.50, 0);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    // Corner heat-seal crimp studs
    const crimpGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.flangeD * 1.42, 0.003 * S, 1, 2.3);
    const crimpX = L.flangeW * 0.5 - 0.014 * S;
    const crimpBotY = L.baseH + 0.018 * S;
    const crimpTopY = L.baseH + L.bodyH - 0.012 * S;
    for (const [ci, cx, cy] of [
        [1, -crimpX, crimpBotY], [2, crimpX, crimpBotY],
        [3, -crimpX, crimpTopY], [4, crimpX, crimpTopY]
    ]) {
        const crimp = makeMesh(`pack_crimp_corner_${ci}`, crimpGeo, matMetal);
        crimp.position.set(cx, cy, 0);
        animGroup.add(crimp);
    }
    crimpGeo.dispose();

    // 2. Quilted opaque glossy inner gel chambers + cryo beads
    const usableW = L.pouchW - L.cellMarginX * 2 - L.cellGapX * (L.cellCols - 1);
    const usableH = L.bodyH - L.cellMarginY * 2 - L.cellGapY * (L.cellRows - 1);
    const cellW = usableW / L.cellCols;
    const cellH = usableH / L.cellRows;
    const cellGeo = makeRoundedBox(cellW, cellH, L.cellD, Math.min(cellW, cellH) * 0.24, 2, 2.35);

    let cellIdx = 0;
    for (let r = 0; r < L.cellRows; r++) {
        const cy = L.baseH + L.cellMarginY + cellH * 0.5 + r * (cellH + L.cellGapY);
        for (let c = 0; c < L.cellCols; c++) {
            cellIdx += 1;
            const cx = -L.pouchW * 0.5 + L.cellMarginX + cellW * 0.5 + c * (cellW + L.cellGapX);
            const cellMesh = makeMesh(`pack_gel_cell_${cellIdx}`, cellGeo, matGel);
            cellMesh.position.set(cx, cy, 0);
            if (cellIdx === 1) markNamedPart(cellMesh);
            animGroup.add(cellMesh);
        }
    }
    cellGeo.dispose();

    // Embedded cryo micro-beads inside gel chambers
    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (let i = 0; i < 6; i++) {
        const col = i % 2;
        const row = Math.min(L.cellRows - 1, Math.floor(i / 2));
        const bx = (col === 0 ? -1 : 1) * (L.pouchW * 0.22 + (rand() - 0.5) * 0.025 * S);
        const by = L.baseH + L.cellMarginY + (row + 0.5) * (cellH + L.cellGapY) + (rand() - 0.5) * 0.015 * S;
        const bz = (i % 2 === 0 ? 1 : -1) * (L.cellD * 0.34);
        const bead = makeMesh(`pack_gel_bead_${i + 1}`, beadGeo, matBead);
        bead.position.set(bx, Math.min(L.baseH + L.bodyH - 0.025 * S, by), bz);
        bead.scale.setScalar(0.82 + rand() * 0.36);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 3. Outer translucent frosty vinyl pouch shell (FrontSide, depthWrite: false)
    const pouchGeo = makeRoundedBox(L.pouchW, L.bodyH, L.pouchD, 0.022 * S, 2, 2.35);
    const pouchMesh = markNamedPart(makeMesh('pack_outer_pouch', pouchGeo, matPouch, false));
    pouchMesh.position.set(0, L.baseH + L.bodyH * 0.5, 0);
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    // Quilted heat-weld seam ribs on front and back
    const vSeamGeo = makeTaperedTube([
        [0, L.baseH + 0.014 * S, 0],
        [0, L.baseH + L.bodyH - 0.014 * S, 0]
    ], 0.0042 * S, 6, 6, { profile: 'd_trim' });
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const vSeam = makeMesh(`pack_seam_v_${tag}`, vSeamGeo, matFlange);
        vSeam.position.set(0, 0, sgn * (L.pouchD * 0.5 + 0.001 * S));
        animGroup.add(vSeam);
    }
    vSeamGeo.dispose();

    const hSeamGeo = makeTaperedTube([
        [-L.pouchW * 0.44, 0, 0],
        [L.pouchW * 0.44, 0, 0]
    ], 0.0040 * S, 6, 6, { profile: 'd_trim' });
    for (let r = 1; r < L.cellRows; r++) {
        const sy = L.baseH + L.cellMarginY + r * cellH + (r - 0.5) * L.cellGapY;
        for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
            const hSeam = makeMesh(`pack_seam_h_${r}_${tag}`, hSeamGeo, matFlange);
            hSeam.position.set(0, sy, sgn * (L.pouchD * 0.5 + 0.001 * S));
            animGroup.add(hSeam);
        }
    }
    hSeamGeo.dispose();

    // 4. Front & back vinyl label plates + high-res canvas decals (upper zone, clear of strap)
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.labelW, L.labelH, L.plateD, 0.004 * S, 1, 2.3));
    const frontPlate = markNamedPart(makeMesh('pack_label_plate_front', plateGeo, matLabelPlate));
    frontPlate.position.set(0, L.labelY, L.pouchD * 0.5 + L.plateD * 0.5 - 0.002 * S);
    animGroup.add(frontPlate);

    const backPlate = markNamedPart(makeMesh('pack_label_plate_back', plateGeo, matLabelPlate));
    backPlate.position.set(0, L.labelY, -(L.pouchD * 0.5 + L.plateD * 0.5 - 0.002 * S));
    animGroup.add(backPlate);
    plateGeo.dispose();

    mountSurfaceDecal('pack_label_decal_front', frontPlate, frontDecalMat, [L.labelW * 0.90, L.labelH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('pack_label_decal_back', backPlate, backDecalMat, [L.labelW * 0.90, L.labelH * 0.88], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Thermal cold-indicator bar on upper-right header (<= 10% emissive accent)
    const bezelW = 0.056 * S;
    const bezelH = 0.016 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, 0.010 * S, 0.004 * S, 1, 2.3));
    const bezelMesh = markNamedPart(makeMesh('pack_thermal_bezel', bezelGeo, matVelcro));
    bezelMesh.position.set(L.flangeW * 0.28, L.baseH + L.bodyH + L.headerH * 0.48, L.flangeD * 0.72);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const stripGeo = makeRoundedBox(bezelW * 0.78, bezelH * 0.52, 0.006 * S, 0.002 * S, 1, 2.2);
    const stripMesh = markNamedPart(makeMesh('pack_thermal_strip', stripGeo, matThermal, false));
    stripMesh.position.set(L.flangeW * 0.28, L.baseH + L.bodyH + L.headerH * 0.48, L.flangeD * 0.72 + 0.004 * S);
    animGroup.add(stripMesh);
    stripGeo.dispose();

    // 6. Condensation frost droplets on outer pouch
    const dropGeo = new THREE.SphereGeometry(L.rDrop, 8, 6);
    const dropCoords = [
        [L.pouchW * 0.36, L.baseH + L.bodyH * 0.84, L.pouchD * 0.5 - 0.001 * S, 1.05],
        [-L.pouchW * 0.38, L.baseH + L.bodyH * 0.76, L.pouchD * 0.5 - 0.001 * S, 0.85],
        [L.pouchW * 0.40, L.baseH + L.bodyH * 0.48, L.pouchD * 0.5 - 0.001 * S, 0.90],
        [-L.pouchW * 0.35, L.baseH + L.bodyH * 0.88, -(L.pouchD * 0.5 - 0.001 * S), 0.95],
        [L.pouchW * 0.34, L.baseH + L.bodyH * 0.52, -(L.pouchD * 0.5 - 0.001 * S), 0.80],
        [-L.pouchW * 0.46, L.baseH + L.bodyH * 0.62, 0.012 * S, 0.88]
    ];
    for (let i = 0; i < dropCoords.length; i++) {
        const [dx, dy, dz, ds] = dropCoords[i];
        const drop = makeMesh(`pack_frost_drop_${i + 1}`, dropGeo, matDrop, false);
        drop.position.set(dx, dy, dz);
        drop.scale.set(ds, ds * 1.25, ds * 0.65);
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // 7. Optional neoprene compression wrap strap, D-ring buckle & asymmetric Velcro tab
    if (hasWrapStrap) {
        const strapW = L.flangeW + L.strapClear * 2;
        const strapD = L.pouchD + L.strapClear * 2.2;
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, L.strapH, strapD, 0.014 * S, 2, 2.35));
        const strapMesh = markNamedPart(makeMesh('pack_wrap_strap', strapGeo, matStrap));
        strapMesh.position.set(0, L.strapY, 0);
        animGroup.add(strapMesh);
        strapGeo.dispose();

        // Asymmetric Velcro fold-over flap on front-left (+X)
        const flapW = strapW * 0.42;
        const flapGeo = makeRoundedBox(flapW, L.strapH * 0.78, 0.010 * S, 0.004 * S, 1, 2.3);
        const flapMesh = markNamedPart(makeMesh('pack_velcro_flap', flapGeo, matVelcro));
        flapMesh.position.set(strapW * 0.14, L.strapY, strapD * 0.5 + 0.003 * S);
        animGroup.add(flapMesh);
        flapGeo.dispose();

        // Contrasting rubber pull tab at end of Velcro flap
        const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.strapH * 0.64, 0.012 * S, 0.004 * S, 1, 2.4));
        const pullMesh = markNamedPart(makeMesh('pack_velcro_pull_tab', pullGeo, matPull));
        pullMesh.position.set(strapW * 0.14 + flapW * 0.5 - 0.002 * S, L.strapY, strapD * 0.5 + 0.006 * S);
        animGroup.add(pullMesh);
        pullGeo.dispose();

        // Chunky metallic D-ring cinch buckle on right edge (-X)
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.strapH * 0.86, strapD * 0.42, 0.005 * S, 2, 2.3));
        const buckleMesh = markNamedPart(makeMesh('pack_strap_buckle', buckleGeo, matMetal));
        buckleMesh.position.set(-strapW * 0.5 - 0.004 * S, L.strapY, 0);
        animGroup.add(buckleMesh);
        buckleGeo.dispose();

        // Back stitched retainer loop for back_34 richness
        const backLoopGeo = makeRoundedBox(0.024 * S, L.strapH * 1.08, 0.010 * S, 0.004 * S, 1, 2.3);
        const backLoop = makeMesh('pack_strap_back_loop', backLoopGeo, matVelcro);
        backLoop.position.set(-strapW * 0.18, L.strapY, -(strapD * 0.5 + 0.003 * S));
        animGroup.add(backLoop);
        backLoopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ice_pack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}