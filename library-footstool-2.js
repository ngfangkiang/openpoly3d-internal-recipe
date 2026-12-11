// Asset: library_footstool | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan library storage footstool with turned cabriole legs, hinged tufted leather lid,
// recessed cedar storage bay, brass carrying handles, and optional slatted lower book shelf.

export const meta = {
    id: 'library_footstool',
    name: 'Library Footstool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_footrest', 'openable_storage', 'surface_placement'],
    sceneTags: ['footstool', 'ottoman', 'library', 'furniture', 'interior', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_emerald', options: ['mahogany_emerald', 'walnut_cognac', 'oak_burgundy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Reading Stool', values: { colorway: 'mahogany_emerald', accentColor: '', widthSpan: 0.56, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cognac Stool', values: { colorway: 'walnut_cognac', accentColor: '', widthSpan: 0.44, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Oak Ottoman', values: { colorway: 'oak_burgundy', accentColor: '', widthSpan: 0.72, hasLowerShelf: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Night Library', values: { colorway: 'mahogany_emerald', accentColor: '#FF9E2C', widthSpan: 0.60, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Frame Study Stool', values: { colorway: 'walnut_cognac', accentColor: '#00E5FF', widthSpan: 0.64, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['library_reading_armchair', 'wooden_library_ladder', 'vintage_bookcase_cabinet', 'brass_bankers_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_emerald', 'walnut_cognac', 'oak_burgundy'], 'mahogany_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.44, 0.72, 0.56);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_emerald: { wood: '#6E3B26', leather: '#245842', velvet: '#8B2635', brass: '#D4A24C', paper: '#F3E8D2', glow: '#FF9E2C' },
        walnut_cognac: { wood: '#7A4F2B', leather: '#9E542B', velvet: '#2F4858', brass: '#CFA052', paper: '#F6EEDF', glow: '#FFB347' },
        oak_burgundy: { wood: '#9C6B3F', leather: '#7B2432', velvet: '#2C514C', brass: '#DFB35B', paper: '#F5EAD6', glow: '#FFA73B' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.35;
    const stoolW = widthSpan * S;
    const stoolD = 0.42 * S;
    const legH = 0.165 * S;
    const plinthH = 0.028 * S;
    const boxH = 0.140 * S;
    const boxW = stoolW - 0.024 * S;
    const boxD = stoolD - 0.024 * S;
    const wallT = 0.028 * S;
    const recessD = boxH * 0.80;
    const plinthTopY = legH - 0.010 * S + plinthH;
    const boxBotY = plinthTopY;
    const boxTopY = boxBotY + boxH;
    const cavityFloorY = boxTopY - recessD;
    const lidBaseH = 0.024 * S;
    const cushH = 0.091 * S;
    const totalH = boxTopY + lidBaseH - 0.008 * S + cushH;

    const L = strictLayout({
        S, smoothVal, hasLowerShelf,
        stoolW, stoolD, totalH,
        legH, plinthH, plinthTopY,
        boxW, boxH, boxD, wallT, recessD, boxBotY, boxTopY, cavityFloorY,
        innerW: boxW - wallT * 2, innerD: boxD - wallT * 2,
        lidBaseH, cushH,
        cushW: stoolW - 0.014 * S, cushD: stoolD - 0.014 * S,
        lidHingeY: boxTopY, lidHingeZ: -boxD * 0.5,
        lidCenterZ: boxD * 0.5,
        maxOpenRad: (78 * Math.PI) / 180,
        legInsetX: boxW * 0.5 - 0.042 * S,
        legInsetZ: boxD * 0.5 - 0.042 * S,
        stretcherY: 0.068 * S
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLeather = makeMat('mat_stool_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matVelvet = makeMat('mat_stool_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPaper = makeMat('mat_stool_paper', 'secondary_trim', {
        color: pal.paper, roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_stool_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C3C12';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F2D28B';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3B240A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.40, w - 52);
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('ARCHIVE · IV', w * 0.5, h * 0.70, w - 56);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_velvet) matByName.mat_stool_velvet.color.set(p.velvet);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_paper) matByName.mat_stool_paper.color.set(p.paper);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.18);
            setNightEmissive(matByName.mat_stool_glow, g, 1.55);
        }
    });

    // Primary Carcass: Plinth Base + Concave Recessed Storage Box
    const plinthMesh = markNamedPart(makeMesh(
        'stool_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.018 * S, L.plinthH, L.boxD + 0.018 * S, 0.009 * S, 2, L.smoothVal)),
        matWood
    ));
    plinthMesh.position.set(0, L.plinthTopY - L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const carcassMesh = markNamedPart(makeMesh(
        'stool_carcass',
        makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessD, 0.008 * S, { upAxis: '+y' }),
        matWood
    ));
    carcassMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
    animGroup.add(carcassMesh);

    // Rear Recessed Wainscoting Panel (-Z detail so back_34 is richly detailed)
    const rearWainscot = markNamedPart(makeMesh(
        'stool_rear_wainscot',
        makeRecessedPanel(L.boxW * 0.72, L.boxH * 0.62, 0.014 * S, 0.016 * S, 0.007 * S, 0.003 * S),
        matWood
    ));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, L.boxBotY + L.boxH * 0.5, -L.boxD * 0.5 - 0.003 * S);
    animGroup.add(rearWainscot);

    // Front Recessed Panel + Mounted Brass Ex Libris Plaque + Keyhole Clasp
    const frontPanel = markNamedPart(makeMesh(
        'stool_front_panel',
        makeRecessedPanel(L.boxW * 0.72, L.boxH * 0.62, 0.014 * S, 0.016 * S, 0.007 * S, 0.003 * S),
        matWood
    ));
    frontPanel.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxD * 0.5 + 0.003 * S);
    animGroup.add(frontPanel);

    const plaqueFrame = markNamedPart(makeMesh(
        'stool_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
    mountSurfaceDecal('stool_front_plaque_decal', plaqueFrame, plaqueDecalMat, [0.102 * S, 0.046 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Recessed Brass Floor-Guide Nightlight on Front Plinth (localized <= 4% emissive accent)
    const nightBezel = markNamedPart(makeMesh(
        'stool_night_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    nightBezel.position.set(0, L.plinthTopY - L.plinthH * 0.5, (L.boxD + 0.018 * S) * 0.5 + 0.003 * S);
    const nightLens = markNamedPart(makeMesh(
        'stool_night_lens',
        makeRoundedBox(0.064 * S, 0.009 * S, 0.006 * S, 0.002 * S, 1, 2.4),
        matGlow,
        false
    ));
    nightLens.position.set(0, L.plinthTopY - L.plinthH * 0.5, (L.boxD + 0.018 * S) * 0.5 + 0.008 * S);
    animGroup.add(nightBezel, nightLens);

    // Turned Cabriole / Baluster Legs + Brass Ferrules + Structural Side Stretchers
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.018 * S, 0.022 * S],
        [0.014 * S, 0.044 * S],
        [0.029 * S, 0.088 * S],
        [0.031 * S, 0.118 * S],
        [0.023 * S, 0.145 * S],
        [0.028 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0175 * S, 0],
        [0.0195 * S, 0.028 * S],
        [0.016 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const legMesh = markNamedPart(makeMesh(`stool_leg_${tag}`, legGeo, matWood));
            legMesh.position.set(lx, 0, lz);
            const ferMesh = makeMesh(`stool_ferrule_${tag}`, ferruleGeo, matBrass);
            ferMesh.position.set(lx, 0, lz);
            animGroup.add(legMesh, ferMesh);
        }
        makeStrutBetween(
            `stool_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.stretcherY, -L.legInsetZ],
            [sx * L.legInsetX, L.stretcherY, L.legInsetZ],
            0.012 * S,
            matWood,
            { parent: animGroup, embed: 0.014 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Sculpted Side Brass Carrying Handles (+X / -X)
    const rHandle = 0.007 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plateX = sx * (L.boxW * 0.5 + 0.004 * S);
        const plateY = L.boxBotY + L.boxH * 0.56;
        const plate = markNamedPart(makeMesh(
            `stool_handle_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.042 * S, 0.118 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        plate.position.set(plateX, plateY, 0);
        const bailGeo = makeTaperedTube([
            [plateX, plateY + 0.004 * S, -0.042 * S],
            [plateX + sx * 0.024 * S, plateY - 0.016 * S, -0.036 * S],
            [plateX + sx * 0.028 * S, plateY - 0.024 * S, 0],
            [plateX + sx * 0.024 * S, plateY - 0.016 * S, 0.036 * S],
            [plateX, plateY + 0.004 * S, 0.042 * S]
        ], rHandle, 14, 8, { profile: 'round' });
        const bail = markNamedPart(makeMesh(`stool_handle_bail_${tag}`, bailGeo, matBrass));
        animGroup.add(plate, bail);
    }

    // Interior Velvet Liner & Vintage Leather Reading Tome (revealed when openAmount > 0)
    const linerMesh = makeMesh(
        'stool_interior_liner',
        makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.4),
        matVelvet
    );
    linerMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
    animGroup.add(linerMesh);

    const tomeW = Math.min(L.innerW * 0.46, 0.16 * S);
    const tomeD = Math.min(L.innerD * 0.62, 0.20 * S);
    const tomeH = 0.034 * S;
    const tomeX = -L.innerW * 0.18;
    const tomeY = L.cavityFloorY + 0.008 * S + tomeH * 0.5;
    const tomeCover = markNamedPart(makeMesh(
        'stool_interior_tome',
        makeRoundedBox(tomeW, tomeH, tomeD, 0.005 * S, 1, 2.4),
        matVelvet
    ));
    tomeCover.position.set(tomeX, tomeY, 0.01 * S);
    tomeCover.rotation.y = 0.14;
    const tomePages = makeMesh(
        'stool_interior_tome_pages',
        makeRoundedBox(tomeW * 0.88, tomeH * 0.72, tomeD * 0.90, 0.002 * S, 1, 2.4),
        matPaper
    );
    tomePages.position.set(tomeX + 0.008 * S, tomeY, 0.012 * S);
    tomePages.rotation.y = 0.14;
    animGroup.add(tomeCover, tomePages);

    // Optional Slatted Lower Book Shelf + Tilted Vintage Library Books (Structure Knob)
    if (L.hasLowerShelf) {
        const railZ = L.legInsetZ - 0.016 * S;
        const railSpan = L.legInsetX * 2;
        for (const sz of [-1, 1]) {
            const rail = makeMesh(
                `stool_shelf_rail_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(railSpan, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5),
                matWood
            );
            rail.position.set(0, L.stretcherY, sz * railZ);
            animGroup.add(rail);
        }
        const slatCount = 4;
        const slatSpanX = railSpan - 0.048 * S;
        for (let i = 0; i < slatCount; i++) {
            const t = slatCount > 1 ? i / (slatCount - 1) : 0.5;
            const slatX = -slatSpanX * 0.42 + t * slatSpanX * 0.84;
            const slat = makeMesh(
                `stool_shelf_slat_${i}`,
                makeRoundedBox(0.036 * S, 0.012 * S, railZ * 2 - 0.010 * S, 0.004 * S, 1, 2.5),
                matWood
            );
            slat.position.set(slatX, L.stretcherY + 0.012 * S, 0);
            animGroup.add(slat);
        }

        // Stacked vintage library books resting on lower shelf with subtle artisan micro-tilts
        const shelfTopY = L.stretcherY + 0.018 * S;
        const bookSpecs = [
            { w: 0.15 * S, h: 0.028 * S, d: 0.20 * S, x: -0.05 * S, y: shelfTopY + 0.014 * S, z: 0.01 * S, ry: 0.06 + (rand() - 0.5) * 0.06, mat: matLeather },
            { w: 0.13 * S, h: 0.024 * S, d: 0.18 * S, x: -0.04 * S, y: shelfTopY + 0.040 * S, z: 0.005 * S, ry: -0.10 + (rand() - 0.5) * 0.06, mat: matVelvet }
        ];
        bookSpecs.forEach((bk, idx) => {
            const bCover = markNamedPart(makeMesh(
                `stool_shelf_book_${idx}`,
                makeRoundedBox(bk.w, bk.h, bk.d, 0.004 * S, 1, 2.4),
                bk.mat
            ));
            bCover.position.set(bk.x, bk.y, bk.z);
            bCover.rotation.y = bk.ry;
            const bPages = makeMesh(
                `stool_shelf_book_pages_${idx}`,
                makeRoundedBox(bk.w * 0.88, bk.h * 0.70, bk.d * 0.90, 0.002 * S, 1, 2.4),
                matPaper
            );
            bPages.position.set(bk.x + 0.006 * S, bk.y, bk.z + 0.002 * S);
            bPages.rotation.y = bk.ry;
            animGroup.add(bCover, bPages);
        });
    }

    // Rear Brass Strap Hinges (Base Leaves on Carcass)
    const hingeSpanX = L.boxW * 0.30;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * hingeSpanX;
        const baseLeaf = markNamedPart(makeMesh(
            `stool_hinge_base_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        ));
        baseLeaf.position.set(hx, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.004 * S);
        const knuckle = makeMesh(
            `stool_hinge_knuckle_${tag}`,
            new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.040 * S, 8),
            matBrass
        );
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
        animGroup.add(baseLeaf, knuckle);
    }

    // Hinged Tufted Cushion Lid (Zeroed lid_pivot -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-78, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

    const lidFrame = markNamedPart(makeMesh(
        'stool_lid_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stoolW, L.lidBaseH, L.stoolD, 0.009 * S, 2, L.smoothVal)),
        matWood
    ));
    lidFrame.position.set(0, L.lidBaseH * 0.5, L.lidCenterZ);
    lidOpenOff.add(lidFrame);

    // Upper Brass Hinge Leaves on Lid
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const topLeaf = makeMesh(
            `stool_hinge_lid_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        topLeaf.position.set(sx * hingeSpanX, L.lidBaseH * 0.55, -0.012 * S);
        lidOpenOff.add(topLeaf);
    }

    // Plump Tufted Leather Cushion + Piping + Brass Nailhead Studs
    const cushCenterY = L.lidBaseH - 0.008 * S + L.cushH * 0.5;
    const cushionMesh = markNamedPart(makeMesh(
        'stool_cushion_main',
        makeRoundedBox(L.cushW, L.cushH, L.cushD, 0.044 * S, 3, 2.2),
        matLeather
    ));
    cushionMesh.position.set(0, cushCenterY, L.lidCenterZ);
    lidOpenOff.add(cushionMesh);

    const pipingMesh = makeMesh(
        'stool_cushion_piping',
        makeRoundedBox(L.cushW + 0.008 * S, 0.014 * S, L.cushD + 0.008 * S, 0.006 * S, 2, 2.4),
        matVelvet
    );
    pipingMesh.position.set(0, L.lidBaseH + 0.002 * S, L.lidCenterZ);
    lidOpenOff.add(pipingMesh);

    // 6x Tufted Brass Buttons on Cushion Top
    const rBtn = 0.011 * S;
    const btnGeo = makeLatheProfile([
        [0, 0],
        [rBtn, 0],
        [rBtn * 0.92, 0.005 * S],
        [0, 0.007 * S]
    ], 10);
    const cushTopY = L.lidBaseH - 0.008 * S + L.cushH - 0.004 * S;
    const tuftCols = [-L.cushW * 0.28, 0, L.cushW * 0.28];
    const tuftRows = [-L.cushD * 0.20, L.cushD * 0.20];
    let btnIdx = 0;
    for (const tx of tuftCols) {
        for (const tz of tuftRows) {
            const btn = makeMesh(`stool_tuft_btn_${btnIdx++}`, btnGeo, matBrass);
            btn.position.set(tx, cushTopY, L.lidCenterZ + tz);
            lidOpenOff.add(btn);
        }
    }
    btnGeo.dispose();

    // Chunky Brass Nailhead Studs along Front & Back Lid Trim
    const rStud = 0.0065 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 6, 5);
    const studCount = 4;
    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < studCount; i++) {
            const t = studCount > 1 ? i / (studCount - 1) : 0.5;
            const sxPos = (-0.38 + t * 0.76) * L.stoolW;
            const stud = makeMesh(`stool_stud_${faceTag}_${i}`, studGeo, matBrass);
            stud.position.set(sxPos, L.lidBaseH * 0.5, L.lidCenterZ + sz * (L.stoolD * 0.5 + 0.002 * S));
            lidOpenOff.add(stud);
        }
    }
    studGeo.dispose();

    // Sockets & Analytical Collider
    const seatLocalY = L.lidBaseH - 0.008 * S + L.cushH;
    addSocket('seat_point', lidOpenOff, [0, seatLocalY, L.lidCenterZ], [0, 0, 0], {
        accepts: ['character_foot_ik', 'prop_small', 'pickup']
    });
    addSocket('top_stack', lidOpenOff, [0, seatLocalY, L.lidCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.008 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}