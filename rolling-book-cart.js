// Asset: rolling_book_cart | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (sliding supply drawer + 4 rolling casters)
// Vinyl Chibi / Cozy Artisan Library Book Truck with 2-3 shelves, tilted book clusters, clip lamp & decals

export const meta = {
    id: 'rolling_book_cart',
    name: 'Rolling Book Cart',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['library_book_cart', 'openable_drawer', 'rolling_casters', 'surface_placement'],
    sceneTags: ['book_cart', 'library', 'school', 'campus', 'furniture', 'books', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'library_sage', 'crimson_steel'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.16, step: 0.06 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasTopDisplay: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Oak Library Cart',
            values: { colorway: 'heritage_oak', widthSpan: 0.96, shelfTiers: 3, hasTopDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Tier Book Truck',
            values: { colorway: 'library_sage', widthSpan: 0.78, shelfTiers: 2, hasTopDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Crimson Archive Cart',
            values: { colorway: 'crimson_steel', widthSpan: 1.16, shelfTiers: 3, hasTopDisplay: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Shelving Shift',
            values: { colorway: 'heritage_oak', widthSpan: 1.02, shelfTiers: 3, hasTopDisplay: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sage Display 2-Tier Cart',
            values: { colorway: 'library_sage', widthSpan: 0.96, shelfTiers: 2, hasTopDisplay: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_reading_table', 'wooden_study_chair', 'card_catalog_cabinet', 'campus_book_return_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'library_sage', 'crimson_steel'], 'heritage_oak');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.16, 0.96);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
    const hasTopDisplay = options.hasTopDisplay !== undefined ? Boolean(options.hasTopDisplay) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasTopDisplay, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_oak: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            frame: '#3B424D',
            metal: '#D4A24C',
            rubber: '#2A2E35',
            bookA: '#C93B4B',
            bookB: '#2F6FD6',
            bookC: '#3B8C5A',
            bookD: '#D49A3A',
            signBg: '#273545',
            glow: '#FF9E2C'
        },
        library_sage: {
            wood: '#C8A97E',
            woodDark: '#8B6C47',
            frame: '#4B6B5C',
            metal: '#C4CDD6',
            rubber: '#2E333B',
            bookA: '#C45A45',
            bookB: '#355E8C',
            bookC: '#8E6242',
            bookD: '#D8A84E',
            signBg: '#2F463C',
            glow: '#FFF2A6'
        },
        crimson_steel: {
            wood: '#5E4029',
            woodDark: '#3E291A',
            frame: '#9E323C',
            metal: '#D0D8E0',
            rubber: '#252930',
            bookA: '#2E4C7D',
            bookB: '#3B7A57',
            bookC: '#C88A32',
            bookD: '#6E4C7A',
            signBg: '#3A1E24',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;

    const L = strictLayout({
        S,
        cartW: widthSpan * S,
        cartD: 0.48 * S,
        topShelfY: 0.80 * S,
        baseY: 0.13 * S,
        midShelfY: 0.44 * S,
        handleTopY: 0.98 * S,
        topThick: 0.036 * S,
        shelfThick: 0.032 * S,
        shelfRimH: 0.022 * S,
        rWheel: 0.046 * S,
        wheelW: 0.026 * S,
        rTube: 0.015 * S,
        rGrip: 0.021 * S,
        drawerW: Math.min(0.42, widthSpan * 0.48) * S,
        drawerH: 0.095 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        shelfTiers,
        hasTopDisplay: hasTopDisplay ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.35
    });

    const innerW = L.cartW - 0.08 * S;
    const innerD = L.cartD - 0.06 * S;
    const halfW = L.cartW * 0.5;
    const halfD = L.cartD * 0.5;
    const casterX = halfW - 0.075 * S;
    const casterZ = halfD - 0.075 * S;

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFrame = makeMat('mat_cart_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48 });
    const matMetal = makeMat('mat_cart_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#F5EBD6', roughness: 0.90, metalness: 0.0 });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookD = makeMat('mat_book_d', 'cloth_accent', { color: pal.bookD, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matGlow = makeMat('mat_cart_lamp_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.05,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.55
    });

    const matDecalDrawer = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B241D';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RETURNS & TOOLS', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.55, metalness: 0.05 });

    const matDecalSign = makeCanvasDecal('decal_library_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(64, h * 0.68);
        ctx.quadraticCurveTo(96, h * 0.58, 124, h * 0.68);
        ctx.lineTo(124, h * 0.34);
        ctx.quadraticCurveTo(96, h * 0.26, 64, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(128, h * 0.68);
        ctx.quadraticCurveTo(156, h * 0.58, 188, h * 0.68);
        ctx.lineTo(188, h * 0.34);
        ctx.quadraticCurveTo(156, h * 0.26, 128, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOK RETURN', 210, h * 0.40, w - 236);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DEWEY 000 - 999', 210, h * 0.68, w - 236);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08 });

    const matDecalRear = makeCanvasDecal('decal_rear_tag', (ctx, w, h) => {
        ctx.fillStyle = '#F7EFE0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B424D';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2A2E35';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMPUS LIBRARY', w * 0.5, 34, w - 28);
        for (let i = 0; i < 18; i++) {
            const bw = (i % 3 === 0) ? 6 : 3;
            ctx.fillRect(36 + i * 10, 56, bw, 46);
        }
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CART-04 • STACKS', w * 0.5, 126, w - 28);
    }, { width: 256, height: 160, roughness: 0.60, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
        if (matByName.mat_cart_metal) matByName.mat_cart_metal.color.set(p.metal);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_book_d) matByName.mat_book_d.color.set(p.bookD);
        if (matByName.mat_cart_lamp_glow) {
            matByName.mat_cart_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_cart_lamp_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_cart_lamp_glow, p.glow, 1.55);
        }
    });

    // 1. Caster Wheel Assemblies (4 rolling casters + forks + corner bumpers)
    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.78, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34],
        [L.rWheel * 0.78, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], 14);
    tireGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56],
        [L.rWheel * 0.52, -L.wheelW * 0.56],
        [L.rWheel * 0.56, -L.wheelW * 0.38],
        [L.rWheel * 0.56, L.wheelW * 0.38],
        [L.rWheel * 0.52, L.wheelW * 0.56],
        [0, L.wheelW * 0.56]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const casterCoords = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];
    for (const c of casterCoords) {
        const cx = c.sx * casterX;
        const cz = c.sz * casterZ;
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${c.tag}_pivot`, animGroup, [cx, L.rWheel, cz], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const tire = makeMesh(`caster_tire_${c.tag}`, tireGeo, matRubber);
        const hub = makeMesh(`caster_hub_${c.tag}`, hubGeo, matMetal);
        wheelPivot.add(tire, hub);

        const forkPlate = makeMesh(`caster_plate_${c.tag}`, makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.5), matMetal);
        forkPlate.position.set(cx, L.baseY - 0.004 * S, cz);
        const forkCrown = makeMesh(`caster_crown_${c.tag}`, makeRoundedBox(L.wheelW + 0.022 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.4), matMetal);
        forkCrown.position.set(cx, L.baseY - 0.024 * S, cz);
        animGroup.add(forkPlate, forkCrown);

        for (const fs of [-1, 1]) {
            makeStrutBetween(
                `caster_fork_${c.tag}_${fs > 0 ? 'l' : 'r'}`,
                [cx + fs * (L.wheelW * 0.5 + 0.008 * S), L.baseY - 0.024 * S, cz],
                [cx + fs * (L.wheelW * 0.5 + 0.008 * S), L.rWheel, cz],
                0.007 * S,
                matMetal,
                { parent: animGroup, embed: 0.008 * S }
            );
        }

        const bumper = makeMesh(`cart_bumper_${c.tag}`, makeRoundedBox(0.056 * S, 0.030 * S, 0.056 * S, 0.012 * S, 2, 2.2), matRubber);
        bumper.position.set(c.sx * (halfW - 0.016 * S), L.baseY + 0.008 * S, c.sz * (halfD - 0.016 * S));
        animGroup.add(bumper);
    }
    tireGeo.dispose();
    hubGeo.dispose();

    // 2. Tubular Push Frame & Ergonomic Side Handles + End Panels
    const handleOutX = halfW + 0.042 * S;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (halfW - 0.022 * S);
        const handlePts = [
            [px, L.baseY + 0.01 * S, halfD - 0.032 * S],
            [px, L.topShelfY + 0.02 * S, halfD - 0.032 * S],
            [sgn * handleOutX, L.handleTopY - 0.04 * S, halfD - 0.036 * S],
            [sgn * handleOutX, L.handleTopY, halfD - 0.09 * S],
            [sgn * handleOutX, L.handleTopY, -(halfD - 0.09 * S)],
            [sgn * handleOutX, L.handleTopY - 0.04 * S, -(halfD - 0.036 * S)],
            [px, L.topShelfY + 0.02 * S, -(halfD - 0.032 * S)],
            [px, L.baseY + 0.01 * S, -(halfD - 0.032 * S)]
        ];
        const frameTube = markNamedPart(makeMesh(
            `cart_handle_frame_${sideTag}`,
            bakeConvexEdgeHighlight(makeTaperedTube(handlePts, L.rTube, 28, 10, { capEnds: true })),
            matFrame
        ));
        animGroup.add(frameTube);

        const gripPts = [
            [sgn * handleOutX, L.handleTopY, halfD - 0.11 * S],
            [sgn * handleOutX, L.handleTopY, -(halfD - 0.11 * S)]
        ];
        const grip = makeMesh(`cart_handle_grip_${sideTag}`, makeTaperedTube(gripPts, L.rGrip, 8, 10, { capEnds: true }), matRubber);
        animGroup.add(grip);

        const endPanelH = L.topShelfY - L.baseY - 0.02 * S;
        const endPanelY = (L.baseY + L.topShelfY) * 0.5;
        const endPanel = markNamedPart(makeMesh(
            `cart_end_panel_${sideTag}`,
            makeRecessedPanel(0.028 * S, endPanelH, L.cartD - 0.09 * S, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        endPanel.position.set(px - sgn * 0.008 * S, endPanelY, 0);
        animGroup.add(endPanel);

        // Decorative brass corner rivets on end frames
        for (const rz of [-1, 1]) {
            const collar = makeMesh(`cart_frame_collar_${sideTag}_${rz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5), matMetal);
            collar.position.set(px, L.topShelfY - 0.012 * S, rz * (halfD - 0.032 * S));
            animGroup.add(collar);
        }
    }

    // 3. Rear Modesty / Backstop Panel (-Z) + Rear Return Pocket & Library Tag Decal
    const rearPanelH = L.topShelfY - L.baseY - 0.03 * S;
    const rearPanelY = (L.baseY + L.topShelfY) * 0.5;
    const rearPanel = markNamedPart(makeMesh(
        'cart_rear_panel',
        makeRecessedPanel(L.cartW - 0.09 * S, rearPanelH, 0.026 * S, 0.034 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, rearPanelY, -halfD + 0.036 * S);
    animGroup.add(rearPanel);

    for (const braceY of [L.baseY + 0.14 * S, L.topShelfY - 0.16 * S]) {
        makeStrutBetween(
            `cart_rear_brace_${Math.round(braceY * 100)}`,
            [-halfW + 0.03 * S, braceY, -halfD + 0.022 * S],
            [halfW - 0.03 * S, braceY, -halfD + 0.022 * S],
            0.008 * S,
            matFrame,
            { parent: animGroup, embed: 0.012 * S }
        );
    }

    // Rear metal clipboard/return-slip pocket on -Z
    const rearPocket = makeMesh(
        'cart_rear_slip_pocket',
        makeRecessedPanel(0.24 * S, 0.18 * S, 0.044 * S, 0.012 * S, 0.15 * S, 0.004 * S, { upAxis: '+y' }),
        matFrame
    );
    rearPocket.position.set(-L.cartW * 0.24, L.topShelfY - 0.22 * S, -halfD + 0.002 * S);
    const rearSlip = makeMesh('cart_rear_slip_paper', makeRoundedBox(0.18 * S, 0.16 * S, 0.010 * S, 0.002 * S, 1, 2.5), matPages);
    rearSlip.position.set(-L.cartW * 0.24, L.topShelfY - 0.18 * S, -halfD + 0.002 * S);
    rearSlip.rotation.z = 0.06;
    animGroup.add(rearPocket, rearSlip);

    // Rear barcode/asset tag plaque on -Z
    const rearTagPlate = makeMesh('cart_rear_tag_plate', makeRoundedBox(0.22 * S, 0.135 * S, 0.012 * S, 0.004 * S, 1, 2.5), matMetal);
    mountOnBounds(rearTagPlate, rearPanel, '-z', 0.002 * S, [L.cartW * 0.22, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('decal_rear_tag_mesh', rearTagPlate, matDecalRear, [0.195 * S, 0.118 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 4. Shelves (Bottom + Optional Middle + Top Tabletop)
    const botShelf = markNamedPart(makeMesh(
        'cart_shelf_bottom',
        makeRecessedPanel(L.cartW - 0.05 * S, L.shelfThick + L.shelfRimH, L.cartD - 0.04 * S, 0.022 * S, L.shelfRimH, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    botShelf.position.set(0, L.baseY + (L.shelfThick + L.shelfRimH) * 0.5, 0);
    animGroup.add(botShelf);
    const botFloorY = L.baseY + L.shelfThick;

    let midFloorY = 0;
    if (L.shelfTiers >= 3) {
        const midShelf = markNamedPart(makeMesh(
            'cart_shelf_middle',
            makeRecessedPanel(L.cartW - 0.06 * S, L.shelfThick + L.shelfRimH, L.cartD - 0.05 * S, 0.020 * S, L.shelfRimH, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        midShelf.position.set(0, L.midShelfY + (L.shelfThick + L.shelfRimH) * 0.5, 0.006 * S);
        animGroup.add(midShelf);
        midFloorY = L.midShelfY + L.shelfThick;
    }

    const topDeck = markNamedPart(makeMesh(
        'cart_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.02 * S, L.topThick, L.cartD, 0.012 * S, 2, L.smoothness)),
        matWood
    ));
    topDeck.position.set(0, L.topShelfY - L.topThick * 0.5, 0);
    animGroup.add(topDeck);

    // Top 3-sided brass gallery rail (rear + left/right)
    const railY = L.topShelfY + 0.062 * S;
    const railRearZ = -halfD + 0.030 * S;
    const railHalfX = halfW - 0.055 * S;
    makeStrutBetween('cart_rail_rear', [-railHalfX, railY, railRearZ], [railHalfX, railY, railRearZ], 0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`cart_rail_side_${tag}`, [sgn * railHalfX, railY, railRearZ], [sgn * railHalfX, railY, halfD - 0.07 * S], 0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
        for (const pz of [railRearZ, halfD - 0.07 * S]) {
            makeStrutBetween(`cart_rail_post_${tag}_${pz > 0 ? 'f' : 'b'}`, [sgn * railHalfX, L.topShelfY - 0.006 * S, pz], [sgn * railHalfX, railY + 0.004 * S, pz], 0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
        }
    }

    // 5. Recessed Under-Top Utility Drawer (prismatic_slide) + Interior Props
    const drawerCenterY = L.topShelfY - L.topThick - L.drawerH * 0.5 - 0.008 * S;
    const drawerBayX = 0;

    // Recessed under-top drawer housing cheeks & bottom runner so drawer opens cleanly from a real bay
    const housingSideGeo = makeRoundedBox(0.020 * S, L.drawerH + 0.018 * S, L.drawerD + 0.02 * S, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`drawer_bay_side_${sgn > 0 ? 'l' : 'r'}`, housingSideGeo, matWoodDark);
        cheek.position.set(drawerBayX + sgn * (L.drawerW * 0.5 + 0.016 * S), drawerCenterY, halfD - L.drawerD * 0.5 - 0.032 * S);
        animGroup.add(cheek);
    }
    housingSideGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [drawerBayX, drawerCenterY, halfD - 0.030 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'cart_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'cart_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'cart_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    drawerPull.position.set(0, -0.018 * S, 0.026 * S);

    const labelHolder = makeMesh('cart_drawer_label_frame', makeRoundedBox(0.13 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5), matMetal);
    mountOnBounds(labelHolder, drawerFront, '+z', 0.002 * S, [0, 0.018 * S, 0], drawerOff);
    mountSurfaceDecal('decal_drawer_label_mesh', labelHolder, matDecalDrawer, [0.114 * S, 0.026 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Storytelling props inside the sliding drawer: date stamp + index cards + barcode scanner
    const drawerInnerY = -L.drawerH * 0.5 + L.drawerH * 0.24;
    const cardStack = makeMesh('drawer_index_cards', makeRoundedBox(0.12 * S, 0.026 * S, 0.08 * S, 0.003 * S, 1, 2.5), matPages);
    cardStack.position.set(-L.drawerW * 0.24, drawerInnerY + 0.013 * S, -L.drawerD * 0.34);
    cardStack.rotation.y = 0.08;

    const stampBase = makeMesh('drawer_date_stamp', makeRoundedBox(0.055 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.4), matWoodDark);
    stampBase.position.set(L.drawerW * 0.20, drawerInnerY + 0.011 * S, -L.drawerD * 0.28);
    const stampKnob = makeMesh('drawer_stamp_knob', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.024 * S], [0.015 * S, 0.042 * S], [0, 0.046 * S]], 10), matMetal);
    stampKnob.position.set(L.drawerW * 0.20, drawerInnerY + 0.020 * S, -L.drawerD * 0.28);

    const scannerBody = makeMesh('drawer_scanner_prop', makeRoundedBox(0.042 * S, 0.028 * S, 0.13 * S, 0.009 * S, 1, 2.3), matFrame);
    scannerBody.position.set(0.02 * S, drawerInnerY + 0.014 * S, -L.drawerD * 0.58);
    scannerBody.rotation.y = -0.22;

    drawerOff.add(drawerBox, drawerFront, drawerPull, cardStack, stampBase, stampKnob, scannerBody);

    // 6. Sculpted Book Clusters & L-Shaped Metal Bookends (Bottom + Middle + Top Shelves)
    const bookMats = [matBookA, matBookB, matBookC, matBookD];
    const bookendShape = makeBeveledExtrude([[0, 0], [0.09 * S, 0], [0.09 * S, 0.010 * S], [0.012 * S, 0.010 * S], [0.012 * S, 0.13 * S], [0, 0.13 * S]], 0.085 * S, 0.003 * S, { axis: 'z' });

    const populateBookRow = (prefix, floorY, startX, count, minH, maxH, depthBase, zCenter) => {
        let curX = startX;
        for (let i = 0; i < count; i++) {
            const bThick = (0.034 + rand() * 0.022) * S;
            const bH = (minH + rand() * (maxH - minH)) * S;
            const bD = (depthBase - rand() * 0.03) * S;
            const bMat = bookMats[(i + Math.floor(rand() * 3)) % bookMats.length];
            const bCenterX = curX + bThick * 0.5;
            const tiltZ = (rand() - 0.5) * 0.045;
            const bCover = makeMesh(`${prefix}_book_${i}`, makeRoundedBox(bThick, bH, bD, 0.005 * S, 1, 2.4), bMat);
            bCover.position.set(bCenterX, floorY + bH * 0.5 - 0.002 * S, zCenter + (rand() - 0.5) * 0.018 * S);
            bCover.rotation.z = tiltZ;
            const bPages = makeMesh(`${prefix}_pages_${i}`, makeRoundedBox(bThick * 0.72, bH * 0.90, bD * 0.92, 0.002 * S, 1, 2.5), matPages);
            bPages.position.set(0, 0.006 * S, 0.006 * S);
            bCover.add(bPages);
            animGroup.add(bCover);
            curX += bThick + 0.005 * S;
        }
        return curX;
    };

    // Bottom shelf: heavy reference encyclopedias + metal bookend + horizontal stack
    const botBookCount = Math.max(5, Math.floor((innerW * 0.54) / (0.050 * S)));
    const botEndX = populateBookRow('bot', botFloorY, -innerW * 0.45, botBookCount, 0.21, 0.27, 0.22, -0.02 * S);

    const botBookend = makeMesh('cart_bookend_bottom', bookendShape, matMetal);
    botBookend.position.set(botEndX + 0.008 * S, botFloorY - 0.001 * S, -0.02 * S);
    animGroup.add(botBookend);

    // Horizontal folio stack on right side of bottom shelf
    for (let s = 0; s < 3; s++) {
        const fw = (0.20 - s * 0.015) * S;
        const fh = 0.036 * S;
        const fd = (0.26 - s * 0.012) * S;
        const folio = makeMesh(`bot_folio_${s}`, makeRoundedBox(fw, fh, fd, 0.005 * S, 1, 2.4), bookMats[(s + 1) % bookMats.length]);
        folio.position.set(innerW * 0.28, botFloorY + fh * (s + 0.5) - 0.001 * S, 0.01 * S);
        folio.rotation.y = (s - 1) * 0.07;
        animGroup.add(folio);
    }

    // Middle shelf books (when 3 tiers active)
    if (L.shelfTiers >= 3) {
        const midBookCount = Math.max(6, Math.floor((innerW * 0.62) / (0.044 * S)));
        const midEndX = populateBookRow('mid', midFloorY, -innerW * 0.44, midBookCount, 0.17, 0.22, 0.19, -0.01 * S);
        const midBookend = makeMesh('cart_bookend_middle', bookendShape, matMetal);
        midBookend.position.set(midEndX + 0.008 * S, midFloorY - 0.001 * S, -0.01 * S);
        animGroup.add(midBookend);

        // Leaning book against the right end-panel on middle shelf
        const leanBook = makeMesh('mid_leaning_book', makeRoundedBox(0.038 * S, 0.21 * S, 0.18 * S, 0.005 * S, 1, 2.4), matBookA);
        leanBook.position.set(innerW * 0.36, midFloorY + 0.10 * S, 0.01 * S);
        leanBook.rotation.z = -0.28;
        animGroup.add(leanBook);
    }
    bookendShape.dispose();

    // Top shelf: always has a neat ledger + 2 stacked books on the left side
    const topBook1 = makeMesh('top_stack_book_0', makeRoundedBox(0.22 * S, 0.034 * S, 0.17 * S, 0.005 * S, 1, 2.4), matBookB);
    topBook1.position.set(-L.cartW * 0.26, L.topShelfY + 0.017 * S, 0.02 * S);
    topBook1.rotation.y = 0.09;
    const topBook2 = makeMesh('top_stack_book_1', makeRoundedBox(0.18 * S, 0.028 * S, 0.14 * S, 0.005 * S, 1, 2.4), matBookD);
    topBook2.position.set(-L.cartW * 0.25, L.topShelfY + 0.047 * S, 0.015 * S);
    topBook2.rotation.y = -0.14;
    animGroup.add(topBook1, topBook2);

    // 7. Optional Top Display: Library Return Signboard + Clip-On Reading Lamp + Featured Book Easel
    if (hasTopDisplay) {
        const signW = Math.min(0.42, L.cartW * 0.44) * S;
        const signH = 0.16 * S;
        const signX = -L.cartW * 0.14;
        const signZ = railRearZ;
        const signY = railY + signH * 0.5 + 0.036 * S;

        for (const ps of [-1, 1]) {
            makeStrutBetween(
                `sign_post_${ps > 0 ? 'l' : 'r'}`,
                [signX + ps * signW * 0.34, L.topShelfY - 0.004 * S, signZ],
                [signX + ps * signW * 0.34, signY - signH * 0.35, signZ],
                0.008 * S,
                matMetal,
                { parent: animGroup, embed: 0.008 * S }
            );
        }
        const signBoard = markNamedPart(makeMesh(
            'cart_top_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022 * S, 0.006 * S, 2, 2.4)),
            matWoodDark
        ));
        signBoard.position.set(signX, signY, signZ);
        animGroup.add(signBoard);
        mountSurfaceDecal('decal_library_sign_mesh', signBoard, matDecalSign, [signW * 0.90, signH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

        // Featured hardcover on angled brass display easel (top-right)
        const easelX = L.cartW * 0.24;
        const easelZ = 0.02 * S;
        const easelBase = makeMesh('top_easel_base', makeRoundedBox(0.14 * S, 0.014 * S, 0.12 * S, 0.004 * S, 1, 2.5), matMetal);
        easelBase.position.set(easelX, L.topShelfY + 0.007 * S, easelZ);
        const featBook = makeMesh('top_featured_book', makeRoundedBox(0.15 * S, 0.21 * S, 0.030 * S, 0.006 * S, 1, 2.4), matBookA);
        featBook.position.set(easelX, L.topShelfY + 0.108 * S, easelZ - 0.008 * S);
        featBook.rotation.set(-0.24, -0.18, 0);
        const featBand = makeMesh('top_featured_band', makeRoundedBox(0.154 * S, 0.042 * S, 0.033 * S, 0.003 * S, 1, 2.5), matMetal);
        featBand.position.set(0, 0.02 * S, 0);
        featBook.add(featBand);
        animGroup.add(easelBase, featBook);

        // Clip-on gooseneck reading task lamp clamped to rear-right rail
        const lampX = railHalfX - 0.04 * S;
        const lampZ = railRearZ;
        const lampClamp = makeMesh('cart_lamp_clamp', makeRoundedBox(0.052 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.4), matFrame);
        lampClamp.position.set(lampX, railY, lampZ);
        animGroup.add(lampClamp);

        const neckPts = [
            [lampX, railY + 0.01 * S, lampZ],
            [lampX + 0.02 * S, railY + 0.16 * S, lampZ - 0.02 * S],
            [lampX - 0.01 * S, railY + 0.27 * S, lampZ + 0.04 * S],
            [lampX - 0.04 * S, railY + 0.25 * S, lampZ + 0.11 * S]
        ];
        const lampNeck = makeMesh('cart_lamp_neck', makeTaperedTube(neckPts, 0.007 * S, 16, 8, { capEnds: true }), matMetal);
        animGroup.add(lampNeck);

        const shadeGeo = makeLatheProfile([
            [0, 0.088 * S],
            [0.028 * S, 0.088 * S],
            [0.072 * S, 0],
            [0.062 * S, 0],
            [0.022 * S, 0.078 * S],
            [0, 0.078 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('cart_lamp_shade', shadeGeo, matFrame));
        lampShade.position.set(lampX - 0.048 * S, railY + 0.185 * S, lampZ + 0.125 * S);
        lampShade.rotation.set(0.38, 0, 0.22);
        const rLampBulb = 0.024 * S;
        const lampBulb = makeMesh('cart_lamp_bulb', new THREE.SphereGeometry(rLampBulb, 8, 6), matGlow, false);
        lampBulb.position.set(lampX - 0.044 * S, railY + 0.208 * S, lampZ + 0.122 * S);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.topShelfY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, botFloorY, 0.02 * S], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.cartW * 0.24, L.topShelfY, 0.08 * S], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rolling_book_cart', type: 'box', parentNode: animGroup, layer: 'prop' });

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