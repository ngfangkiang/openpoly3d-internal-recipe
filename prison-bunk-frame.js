// Asset: prison_bunk_frame | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy bolted steel prison bunk frame with recessed trays, ladder, bedding & sliding under-bunk footlocker
// Rig: hinge_mechanism (prismatic_slide under-bunk locker) | Ergonomic Furniture (#10)

export const meta = {
    id: 'prison_bunk_frame',
    name: 'Prison Bunk Frame',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bed_bunk', 'openable_drawer', 'surface_placement', 'seating'],
    sceneTags: ['prison', 'bunk', 'bed', 'furniture', 'steel', 'institutional', 'cell', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cellblock_slate', options: ['cellblock_slate', 'olive_barracks', 'rust_maximum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        hasUpperBunk: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cellblock Double Bunk', values: { colorway: 'cellblock_slate', accentColor: '', bunkLength: 1.96, hasUpperBunk: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Cot', values: { colorway: 'olive_barracks', accentColor: '', bunkLength: 1.76, hasUpperBunk: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Max-Security Open Bunk', values: { colorway: 'rust_maximum', accentColor: '', bunkLength: 2.16, hasUpperBunk: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lights-Out Cell Bunk', values: { colorway: 'cellblock_slate', accentColor: '#FF9E2C', bunkLength: 1.96, hasUpperBunk: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Barracks Low Cot', values: { colorway: 'olive_barracks', accentColor: '#00E5FF', bunkLength: 2.06, hasUpperBunk: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_cell_door', 'prison_metal_toilet_sink', 'prison_wall_shelving', 'prison_footlocker_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cellblock_slate', 'olive_barracks', 'rust_maximum'], 'cellblock_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkLength = clamp(options.bunkLength, 1.76, 2.16, 1.96);
    const hasUpperBunk = options.hasUpperBunk !== undefined ? Boolean(options.hasUpperBunk) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkLength, hasUpperBunk, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cellblock_slate: {
            steel: '#4B5768',
            dark: '#2A3039',
            hardware: '#B8C4D0',
            mattress: '#C7C1B2',
            blanket: '#C45A32',
            glow: '#FF9E2C'
        },
        olive_barracks: {
            steel: '#4D5A4B',
            dark: '#2D342C',
            hardware: '#C4B388',
            mattress: '#C5C7BA',
            blanket: '#384D6B',
            glow: '#FFE08A'
        },
        rust_maximum: {
            steel: '#564B46',
            dark: '#312A27',
            hardware: '#A8B0B8',
            mattress: '#BDB6A4',
            blanket: '#7B4636',
            glow: '#FF7A2F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cellblock_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frameW = bunkLength * S;
    const frameD = 0.88 * S;
    const postSize = 0.058 * S;
    const postHalfX = frameW * 0.5 - postSize * 0.5;
    const postHalfZ = frameD * 0.5 - postSize * 0.5;
    const lowerDeckY = 0.39 * S;
    const upperDeckY = 1.37 * S;
    const deckH = 0.068 * S;
    const mattH = 0.105 * S;

    const L = strictLayout({
        S,
        frameW,
        frameD,
        postSize,
        postHalfX,
        postHalfZ,
        postH: (hasUpperBunk ? 1.88 : 0.96) * S,
        lowerDeckY,
        upperDeckY,
        deckW: frameW - postSize * 1.6,
        deckD: frameD - postSize * 1.4,
        deckH,
        mattW: frameW - postSize * 2.4,
        mattD: frameD - postSize * 2.2,
        mattH,
        lowerSeatY: lowerDeckY + deckH * 0.15 + mattH,
        upperSeatY: upperDeckY + deckH * 0.15 + mattH,
        drawerW: Math.min(0.76 * S, frameW * 0.40),
        drawerH: 0.23 * S,
        drawerD: frameD - 0.18 * S,
        drawerStroke: 0.44 * S,
        drawerX: -frameW * 0.15,
        drawerY: 0.145 * S,
        ladderX: frameW * 0.27,
        ladderW: 0.36 * S,
        hasUpperBunk: hasUpperBunk ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matSteel = makeMat('mat_bunk_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.44,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matDark = makeMat('mat_bunk_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.52,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'rubber',
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bunk_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matMattress = makeMat('mat_bunk_mattress', 'cloth_accent', {
        color: pal.mattress,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bunk_blanket', 'cloth_accent', {
        color: pal.blanket,
        roughness: 0.90,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCellPlaque = makeCanvasDecal('mat_bunk_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C8A24A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#C8A24A';
        ctx.fillRect(14, 14, 22, h - 28);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL B-04', w * 0.55, h * 0.38, w * 0.72);
        ctx.fillStyle = '#AAB4C0';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('UNIT 01-A', w * 0.55, h * 0.72, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cellblock_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunk_steel) matByName.mat_bunk_steel.color.set(p.steel);
        if (matByName.mat_bunk_dark) matByName.mat_bunk_dark.color.set(p.dark);
        if (matByName.mat_bunk_hardware) matByName.mat_bunk_hardware.color.set(p.hardware);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket) matByName.mat_bunk_blanket.color.set(p.blanket);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(g);
            setDayEmissive(matByName.mat_bunk_glow, g, 0.20);
            setNightEmissive(matByName.mat_bunk_glow, g, 1.55);
        }
    });

    // 1. Corner Posts, Watertight Caps & Bolted Floor Anchor Plates
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.014 * S, 2, L.smooth));
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.postSize * 0.56, 0],
        [L.postSize * 0.58, 0.014 * S],
        [L.postSize * 0.44, 0.028 * S],
        [0, 0.032 * S]
    ], 10);
    const anchorGeo = makeRoundedBox(0.125 * S, 0.022 * S, 0.125 * S, 0.006 * S, 1, 2.5);
    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postHalfX;
            const pz = sz * L.postHalfZ;
            const post = markNamedPart(makeMesh(`bunk_post_${tag}`, postGeo, matSteel));
            post.position.set(px, L.postH * 0.5, pz);
            const cap = makeMesh(`bunk_post_cap_${tag}`, capGeo, matDark);
            cap.position.set(px, L.postH - 0.004 * S, pz);
            const plate = makeMesh(`bunk_floor_plate_${tag}`, anchorGeo, matDark);
            plate.position.set(px, 0.011 * S, pz);
            animGroup.add(post, cap, plate);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`bunk_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matHardware);
                bolt.position.set(px + bx * 0.038 * S, 0.026 * S, pz + sz * 0.038 * S);
                animGroup.add(bolt);
            }
        }
    }
    postGeo.dispose();
    capGeo.dispose();
    anchorGeo.dispose();
    boltGeo.dispose();

    // 2. Headboard & Footboard End Frames (Rails + Recessed Modesty Panels + Bars)
    const endRailGeo = makeRoundedBox(0.038 * S, 0.044 * S, L.frameD - L.postSize * 1.4, 0.009 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx < 0 ? 'head' : 'foot';
        const ex = sx * L.postHalfX;
        const railHeights = hasUpperBunk
            ? [0.16 * S, L.lowerDeckY + 0.36 * S, L.upperDeckY + 0.42 * S]
            : [0.16 * S, L.lowerDeckY + 0.46 * S];

        for (let i = 0; i < railHeights.length; i++) {
            const rail = makeMesh(`bunk_end_rail_${sideTag}_${i}`, endRailGeo, matSteel);
            rail.position.set(ex, railHeights[i], 0);
            animGroup.add(rail);
        }

        const panelH = 0.28 * S;
        const panelY = L.lowerDeckY + 0.21 * S;
        const endPanel = markNamedPart(makeMesh(
            `bunk_end_panel_${sideTag}`,
            makeRecessedPanel(0.034 * S, panelH, L.frameD - L.postSize * 2.2, 0.030 * S, 0.014 * S, 0.006 * S, { upAxis: sx < 0 ? '-x' : '+x' }),
            matSteel
        ));
        endPanel.position.set(ex, panelY, 0);
        animGroup.add(endPanel);

        const barTopY = hasUpperBunk ? L.upperDeckY + 0.42 * S : L.lowerDeckY + 0.46 * S;
        const barBotY = hasUpperBunk ? L.upperDeckY + 0.02 * S : L.lowerDeckY + 0.34 * S;
        for (let b = -1; b <= 1; b++) {
            const bz = b * 0.21 * S;
            makeStrutBetween(
                `bunk_end_bar_${sideTag}_${b + 1}`,
                [ex, barBotY, bz],
                [ex, barTopY, bz],
                0.013 * S,
                matDark,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }
    }
    endRailGeo.dispose();

    // 3. Bunk Deck + Bedding Helper (inlined inside buildAsset)
    const buildBunkTier = (tierName, deckY, addFrontPlaque) => {
        const tray = markNamedPart(makeMesh(
            `bunk_tray_${tierName}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.044 * S, L.deckH * 0.62, 0.008 * S, { upAxis: '+y' })),
            matSteel
        ));
        tray.position.set(0, deckY, 0);
        animGroup.add(tray);

        const slatGeo = makeRoundedBox(0.042 * S, 0.022 * S, L.deckD - 0.06 * S, 0.005 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const sxPos = -L.deckW * 0.36 + i * (L.deckW * 0.24);
            const slat = makeMesh(`bunk_slat_${tierName}_${i}`, slatGeo, matDark);
            slat.position.set(sxPos, deckY - L.deckH * 0.5 - 0.006 * S, 0);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        // Corner gusset braces under each tier
        for (const sx of [-1, 1]) {
            const gx = sx * L.postHalfX;
            const innerX = sx * (L.postHalfX - 0.16 * S);
            makeStrutBetween(
                `bunk_gusset_${tierName}_${sx > 0 ? 'r' : 'l'}`,
                [gx, deckY - 0.15 * S, -L.postHalfZ],
                [innerX, deckY - 0.02 * S, -L.postHalfZ],
                0.012 * S,
                matDark,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        // Plump institutional mattress seated inside the recessed tray
        const mattY = deckY + L.deckH * 0.15 + L.mattH * 0.5;
        const mattress = markNamedPart(makeMesh(
            `bunk_mattress_${tierName}`,
            makeRoundedBox(L.mattW, L.mattH, L.mattD, 0.034 * S, 3, 2.2),
            matMattress
        ));
        mattress.position.set(0, mattY, 0);
        animGroup.add(mattress);

        // Tilted institutional pillow at -X head end
        const pillow = makeMesh(
            `bunk_pillow_${tierName}`,
            makeRoundedBox(0.32 * S, 0.095 * S, L.mattD * 0.68, 0.036 * S, 3, 2.15),
            matMattress
        );
        pillow.position.set(-L.mattW * 0.37, mattY + L.mattH * 0.5 + 0.036 * S, 0.02 * S);
        pillow.rotation.set(0.03, tierName === 'lower' ? 0.06 : -0.05, -0.08);
        animGroup.add(pillow);

        // Folded wool prison blanket draped neatly over the +X foot half
        const blanketW = L.mattW * 0.36;
        const blanket = markNamedPart(makeMesh(
            `bunk_blanket_${tierName}`,
            makeRoundedBox(blanketW, 0.036 * S, L.mattD + 0.018 * S, 0.014 * S, 2, 2.25),
            matBlanket
        ));
        blanket.position.set(L.mattW * 0.28, mattY + L.mattH * 0.5 + 0.010 * S, 0);
        animGroup.add(blanket);

        const blanketFold = makeMesh(
            `bunk_blanket_drape_${tierName}`,
            makeRoundedBox(blanketW - 0.016 * S, L.mattH * 0.72, 0.026 * S, 0.010 * S, 2, 2.3),
            matBlanket
        );
        blanketFold.position.set(L.mattW * 0.28, mattY + 0.012 * S, L.mattD * 0.5 + 0.010 * S);
        animGroup.add(blanketFold);

        if (addFrontPlaque) {
            const plaqueFrame = markNamedPart(makeMesh(
                'bunk_cell_plaque_frame',
                bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.082 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
                matDark
            ));
            plaqueFrame.position.set(L.frameW * 0.22, deckY, L.deckD * 0.5 + 0.008 * S);
            animGroup.add(plaqueFrame);
            mountSurfaceDecal('bunk_cell_plaque_decal', plaqueFrame, matCellPlaque, [0.22 * S, 0.068 * S], {
                face: '+z',
                surfaceOffset: 0.0045
            });
        }
    };

    buildBunkTier('lower', L.lowerDeckY, true);

    // 4. Rear (-Z) Wall-Anchor Cleat & Louvered Back Rail (Back 3/4 Polish)
    const rearCleat = markNamedPart(makeMesh(
        'bunk_rear_wall_cleat',
        makeRecessedPanel(L.deckW * 0.92, 0.095 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matDark
    ));
    rearCleat.position.set(0, L.lowerDeckY - 0.09 * S, -L.postHalfZ - 0.008 * S);
    animGroup.add(rearCleat);

    const rearBrkGeo = makeRoundedBox(0.052 * S, 0.13 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    for (const bx of [-0.34, 0, 0.34]) {
        const brk = makeMesh(`bunk_rear_bracket_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'c'}`, rearBrkGeo, matHardware);
        brk.position.set(bx * L.deckW, L.lowerDeckY - 0.09 * S, -L.postHalfZ - 0.022 * S);
        animGroup.add(brk);
    }
    rearBrkGeo.dispose();

    // 5. Under-Bunk Fixed Shoe Shelf (+X side) & Sliding Steel Footlocker (-X side)
    const shelfW = L.frameW * 0.30;
    const shoeShelf = makeMesh(
        'bunk_under_shoe_shelf',
        makeRecessedPanel(shelfW, 0.032 * S, L.frameD * 0.66, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
        matDark
    );
    shoeShelf.position.set(L.frameW * 0.28, 0.12 * S, 0);
    animGroup.add(shoeShelf);
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `bunk_shelf_hanger_${sz > 0 ? 'f' : 'b'}`,
            [L.frameW * 0.28, 0.12 * S, sz * L.frameD * 0.30],
            [L.frameW * 0.28, L.lowerDeckY - 0.02 * S, sz * L.frameD * 0.30],
            0.011 * S,
            matDark,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
        );
    }

    // Drawer slide rails under the lower deck
    const railGeo = makeRoundedBox(0.026 * S, 0.032 * S, L.drawerD + 0.04 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sRail = makeMesh(`bunk_locker_rail_${sgn > 0 ? 'r' : 'l'}`, railGeo, matDark);
        sRail.position.set(L.drawerX + sgn * (L.drawerW * 0.5 + 0.016 * S), L.drawerY + L.drawerH * 0.5 + 0.016 * S, 0);
        animGroup.add(sRail);
    }
    railGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_locker_pivot', animGroup, [L.drawerX, L.drawerY, L.deckD * 0.5 - 0.02 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_locker_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const lockerBox = markNamedPart(makeMesh(
        'bunk_locker_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matSteel
    ));
    lockerBox.position.set(0, 0, -L.drawerD * 0.5);

    const lockerFront = makeMesh(
        'bunk_locker_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matSteel
    );
    lockerFront.position.set(0, 0, 0.008 * S);

    const handleGeo = makeTaperedTube([
        [-0.085 * S, 0.02 * S, 0.016 * S],
        [-0.085 * S, 0.02 * S, 0.048 * S],
        [0.085 * S, 0.02 * S, 0.048 * S],
        [0.085 * S, 0.02 * S, 0.016 * S]
    ], 0.010 * S, 12, 8);
    const lockerHandle = makeMesh('bunk_locker_handle', handleGeo, matHardware);

    const haspPlate = makeMesh('bunk_locker_hasp', makeRoundedBox(0.036 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.5), matDark);
    haspPlate.position.set(L.drawerW * 0.34, 0.03 * S, 0.024 * S);
    const padlockBody = makeMesh('bunk_locker_padlock', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.040 * S, 0.018 * S, 0.005 * S, 1, 2.4)), matHardware);
    padlockBody.position.set(L.drawerW * 0.34, -0.012 * S, 0.030 * S);

    // Interior locker props (visible when drawer slides open)
    const bookProp = makeMesh('bunk_locker_journal', makeRoundedBox(0.16 * S, 0.032 * S, 0.22 * S, 0.005 * S, 1, 2.4), matBlanket);
    bookProp.position.set(-0.14 * S, -L.drawerH * 0.34, -L.drawerD * 0.44);
    bookProp.rotation.y = 0.14;

    const mugGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.038 * S, 0.085 * S],
        [0.032 * S, 0.085 * S],
        [0.030 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 10);
    const mugProp = makeMesh('bunk_locker_tin_mug', mugGeo, matHardware);
    mugProp.position.set(0.14 * S, -L.drawerH * 0.40, -L.drawerD * 0.36);

    drawerOff.add(lockerBox, lockerFront, lockerHandle, haspPlate, padlockBody, bookProp, mugProp);
    handleGeo.dispose();
    mugGeo.dispose();

    // 6. Upper Bunk, Safety Guardrails & Integrated Climbing Ladder
    if (hasUpperBunk) {
        buildBunkTier('upper', L.upperDeckY, false);

        // Front (+Z) safety guardrail (left/center 62%, open climb gap at +X ladder)
        const railStartX = -L.postHalfX;
        const railEndX = L.ladderX - L.ladderW * 0.5 - 0.06 * S;
        const railLen = railEndX - railStartX;
        const railMidX = (railStartX + railEndX) * 0.5;
        const guardTopY = L.upperDeckY + 0.34 * S;

        const frontGuardTop = markNamedPart(makeMesh(
            'bunk_guardrail_front_top',
            makeRoundedBox(railLen, 0.034 * S, 0.034 * S, 0.009 * S, 2, 2.45),
            matSteel
        ));
        frontGuardTop.position.set(railMidX, guardTopY, L.postHalfZ);
        const frontGuardMid = makeMesh(
            'bunk_guardrail_front_mid',
            makeRoundedBox(railLen, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matDark
        );
        frontGuardMid.position.set(railMidX, L.upperDeckY + 0.18 * S, L.postHalfZ);
        animGroup.add(frontGuardTop, frontGuardMid);

        for (let p = 0; p < 3; p++) {
            const gx = railStartX + (p + 1) * (railLen / 3);
            makeStrutBetween(
                `bunk_guard_post_f_${p}`,
                [gx, L.upperDeckY, L.postHalfZ],
                [gx, guardTopY, L.postHalfZ],
                0.013 * S,
                matSteel,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }

        // Rear (-Z) full-span safety guardrail
        const rearGuardTop = makeMesh(
            'bunk_guardrail_rear_top',
            makeRoundedBox(L.deckW + 0.04 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5),
            matSteel
        );
        rearGuardTop.position.set(0, guardTopY, -L.postHalfZ);
        animGroup.add(rearGuardTop);

        for (let p = -1; p <= 1; p++) {
            makeStrutBetween(
                `bunk_guard_post_b_${p + 1}`,
                [p * L.deckW * 0.28, L.upperDeckY, -L.postHalfZ],
                [p * L.deckW * 0.28, guardTopY, -L.postHalfZ],
                0.012 * S,
                matDark,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        // Welded steel climbing ladder on +Z front-right
        const ladZ = L.postHalfZ + 0.055 * S;
        const ladBotY = 0.02 * S;
        const ladTopY = L.upperDeckY + 0.08 * S;
        for (const sgn of [-1, 1]) {
            const lx = L.ladderX + sgn * L.ladderW * 0.5;
            const sideName = sgn > 0 ? 'r' : 'l';
            makeStrutBetween(
                `bunk_ladder_stile_${sideName}`,
                [lx, ladBotY, ladZ],
                [lx, ladTopY, ladZ],
                0.018 * S,
                matSteel,
                { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
            );
            // Horizontal standoffs into lower & upper bunk trays
            makeStrutBetween(
                `bunk_ladder_tie_low_${sideName}`,
                [lx, L.lowerDeckY, ladZ],
                [lx, L.lowerDeckY, L.postHalfZ - 0.02 * S],
                0.013 * S,
                matDark,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
            makeStrutBetween(
                `bunk_ladder_tie_up_${sideName}`,
                [lx, L.upperDeckY, ladZ],
                [lx, L.upperDeckY, L.postHalfZ - 0.02 * S],
                0.013 * S,
                matDark,
                { parent: animGroup, embed: 0.012 * S, radialSeg: 6 }
            );
        }

        const rungGeo = makeRoundedBox(L.ladderW, 0.026 * S, 0.036 * S, 0.007 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const ry = 0.28 * S + r * 0.31 * S;
            const rung = makeMesh(`bunk_ladder_rung_${r}`, rungGeo, matDark);
            rung.position.set(L.ladderX, ry, ladZ);
            animGroup.add(rung);
        }
        rungGeo.dispose();
    }

    // 7. Localized Caged Institutional Reading Lamp (Night Focal Accent <= 10%)
    const lampY = hasUpperBunk ? L.upperDeckY + 0.34 * S : L.lowerDeckY + 0.38 * S;
    const lampX = -L.postHalfX + 0.044 * S;
    const lampZ = -L.postHalfZ + 0.14 * S;
    const lampBase = markNamedPart(makeMesh('bunk_lamp_housing', makeRoundedBox(0.058 * S, 0.13 * S, 0.088 * S, 0.012 * S, 2, 2.45), matDark));
    lampBase.position.set(lampX, lampY, lampZ);
    const lampLens = makeMesh('bunk_lamp_lens', makeRoundedBox(0.024 * S, 0.086 * S, 0.056 * S, 0.008 * S, 1, 2.5), matGlow, false);
    lampLens.position.set(lampX + 0.024 * S, lampY, lampZ);
    const lampCage = makeMesh('bunk_lamp_cage', makeRoundedBox(0.032 * S, 0.104 * S, 0.072 * S, 0.006 * S, 1, 2.5), matHardware);
    lampCage.position.set(lampX + 0.012 * S, lampY, lampZ);
    animGroup.add(lampBase, lampCage, lampLens);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.lowerSeatY, 0.14 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [L.mattW * 0.24, L.lowerSeatY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasUpperBunk) {
        addSocket('top_stack', animGroup, [0, L.upperSeatY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_bunk_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bunk_locker', type: 'box', parentNode: drawerOff, layer: 'prop' });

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