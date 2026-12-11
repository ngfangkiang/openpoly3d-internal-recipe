// Asset: candy_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Style: vinyl_chibi
// Glazed frosting tabletop, wafer apron, peppermint-swirl turned legs, sliding bonbon drawer, and optional candy display.

export const meta = {
    id: 'candy_table',
    name: 'Candy Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['candy', 'table', 'furniture', 'interior', 'sweet', 'pastel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'blueberry_macaron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.32, min: 1.08, max: 1.56, step: 0.12 },
        hasCandyDisplay: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cream Parlor',
            values: { colorway: 'strawberry_cream', accentColor: '', widthSpan: 1.32, hasCandyDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Cafe',
            values: { colorway: 'mint_choco', accentColor: '', widthSpan: 1.08, hasCandyDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Macaron Banquet',
            values: { colorway: 'blueberry_macaron', accentColor: '', widthSpan: 1.56, hasCandyDisplay: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Sugar Glow',
            values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', widthSpan: 1.20, hasCandyDisplay: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Mint Bistro',
            values: { colorway: 'mint_choco', accentColor: '#00E5FF', widthSpan: 1.44, hasCandyDisplay: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['candy_macaron_stool', 'candy_shop_counter', 'pastel_cupcake_lamp', 'gingerbread_display_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeBeveledExtrude, makeStrutBetween, wrapRibbonOnSurface, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'blueberry_macaron'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.08, 1.56, 1.32);
    const hasCandyDisplay = options.hasCandyDisplay !== undefined ? Boolean(options.hasCandyDisplay) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCandyDisplay, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            frosting: '#FFF3E8', wafer: '#C78B56', candyA: '#F47CA0', candyB: '#FFD166',
            metal: '#D4A24C', glass: '#AEE4FA', glow: '#FF9E2C', badgeBg: '#E65B84'
        },
        mint_choco: {
            frosting: '#D7F5EA', wafer: '#6E472B', candyA: '#4CC9A6', candyB: '#FF9EAA',
            metal: '#D8B46C', glass: '#B8EEF8', glow: '#00E5FF', badgeBg: '#2D8A72'
        },
        blueberry_macaron: {
            frosting: '#EDE7FF', wafer: '#B07D56', candyA: '#7F86E8', candyB: '#FF8FB1',
            metal: '#C9B37E', glass: '#B5DCFA', glow: '#FF5FA2', badgeBg: '#5C64C4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.75 * S,
        tableD: 0.76 * S,
        waferThick: 0.042 * S,
        frostThick: 0.036 * S,
        apronH: 0.145 * S,
        legH: 0.682 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.095 * S,
        shelfY: 0.21 * S,
        shelfThick: 0.028 * S,
        drawerW: 0.44 * S,
        drawerH: 0.115 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        smoothness: Math.min(2.60, Math.max(2.20, roleProfile.smoothness || 2.35))
    });

    const matFrosting = makeMat('mat_candy_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.42, metalness: 0.03,
        aoMode: 'warm', weathering: 'none'
    });
    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'woven_basket', normalScale: 0.45,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matCandyA = makeMat('mat_candy_accent_a', 'cloth_accent', {
        color: pal.candyA, roughness: 0.36, metalness: 0.04,
        aoMode: 'warm', weathering: 'none'
    });
    const matCandyB = makeMat('mat_candy_accent_b', 'secondary_trim', {
        color: pal.candyB, roughness: 0.40, metalness: 0.03,
        aoMode: 'warm', weathering: 'none'
    });
    const matMetal = makeMat('mat_candy_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'none'
    });
    const matGlass = makeMat('mat_candy_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_candy_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.candyB;
        ctx.lineWidth = w * 0.02;
        ctx.setLineDash([w * 0.05, w * 0.035]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('SWEET', cx, cy - h * 0.10, w * 0.62);
        ctx.font = `700 ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillStyle = pal.candyB;
        ctx.fillText('TABLE', cx, cy + h * 0.11, w * 0.60);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_accent_a) matByName.mat_candy_accent_a.color.set(p.candyA);
        if (matByName.mat_candy_accent_b) matByName.mat_candy_accent_b.color.set(p.candyB);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.metal);
        if (matByName.mat_candy_glass) matByName.mat_candy_glass.color.set(p.glass);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.25);
            setNightEmissive(matByName.mat_candy_glow, g, 1.50);
        }
    });

    // ---- 1. Tabletop: Wafer Biscuit Core + Glazed Frosting Cap + Drip Scallops + Sprinkles ----
    const waferTopY = L.tableH - L.frostThick;
    const waferSlab = markNamedPart(makeMesh(
        'table_wafer_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.018 * S, L.waferThick, L.tableD - 0.018 * S, 0.014 * S, 2, L.smoothness)),
        matWafer
    ));
    waferSlab.position.set(0, waferTopY - L.waferThick * 0.5 + 0.004 * S, 0);
    animGroup.add(waferSlab);

    const frostCap = markNamedPart(makeMesh(
        'table_frosting_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.frostThick, L.tableD, 0.016 * S, 2, 2.25)),
        matFrosting
    ));
    frostCap.position.set(0, L.tableH - L.frostThick * 0.5, 0);
    animGroup.add(frostCap);

    // Subtle pastel doily runner offset slightly on top
    const runnerMat = makeMesh(
        'table_pastel_runner',
        makeRoundedBox(L.tableW * 0.42, 0.007 * S, L.tableD * 0.64, 0.003 * S, 1, 2.5),
        matCandyA
    );
    runnerMat.position.set(0.06 * S, L.tableH + 0.003 * S, 0.02 * S);
    animGroup.add(runnerMat);

    // Sculpted frosting drips along front (+Z), back (-Z), left (+X), right (-X) rims
    const dripGeo = makeLatheProfile([
        [0, -0.042 * S], [0.016 * S, -0.036 * S], [0.024 * S, -0.020 * S],
        [0.022 * S, 0.004 * S], [0.026 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const dripLongCount = Math.max(5, Math.round(widthSpan * 4.5));
    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < dripLongCount; i++) {
            const u = (i + 0.5) / dripLongCount - 0.5;
            const dx = u * (L.tableW - 0.14 * S);
            const dropScale = 0.72 + ((i * 37 + (sz > 0 ? 11 : 23)) % 10) * 0.055;
            const drip = makeMesh(`frost_drip_${faceTag}_${i}`, dripGeo, matFrosting);
            drip.scale.set(1.0 + (i % 2) * 0.15, dropScale, 0.85);
            drip.position.set(dx, waferTopY + 0.004 * S, sz * (L.tableD * 0.5 - 0.010 * S));
            animGroup.add(drip);
        }
    }
    const dripSideCount = 4;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (let i = 0; i < dripSideCount; i++) {
            const u = (i + 0.5) / dripSideCount - 0.5;
            const dz = u * (L.tableD - 0.14 * S);
            const dropScale = 0.75 + ((i * 29 + (sx > 0 ? 7 : 19)) % 8) * 0.06;
            const drip = makeMesh(`frost_drip_${sideTag}_${i}`, dripGeo, matFrosting);
            drip.scale.set(0.85, dropScale, 1.0 + (i % 2) * 0.14);
            drip.position.set(sx * (L.tableW * 0.5 - 0.010 * S), waferTopY + 0.004 * S, dz);
            animGroup.add(drip);
        }
    }
    dripGeo.dispose();

    // Rim candy sprinkles along perimeter (leaving center open for tabletop_center socket)
    const sprinkleGeo = makeRoundedBox(0.034 * S, 0.011 * S, 0.013 * S, 0.005 * S, 1, 2.2);
    const sprinkleCoords = [
        [-0.42, 0.34], [-0.18, 0.36], [0.22, 0.35], [0.43, 0.32],
        [-0.44, -0.34], [-0.08, -0.36], [0.16, -0.35], [0.42, -0.33],
        [-0.45, 0.04], [0.45, -0.05]
    ];
    for (let i = 0; i < sprinkleCoords.length; i++) {
        const [ux, uz] = sprinkleCoords[i];
        const sp = makeMesh(`top_sprinkle_${i}`, sprinkleGeo, i % 2 === 0 ? matCandyA : matCandyB);
        sp.position.set(ux * L.tableW, L.tableH + 0.003 * S, uz * L.tableD);
        sp.rotation.y = (rand() - 0.5) * 2.4;
        animGroup.add(sp);
    }
    sprinkleGeo.dispose();

    // ---- 2. Apron Frame, Recessed Rear Wainscoting + Medallion, Recessed Drawer Pocket ----
    const apronY = waferTopY - L.waferThick - L.apronH * 0.5 + 0.010 * S;
    const apronBackW = L.tableW - L.legInsetX * 2 - 0.02 * S;
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronBackW, L.apronH, 0.042 * S, 0.026 * S, 0.018 * S, 0.005 * S),
        matWafer
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    // Rear brass-rimmed sweet parlor medallion mounted cleanly outside rear wainscoting
    const rBadge = 0.056 * S;
    const badgeBaseGeo = makeLatheProfile([
        [0, 0], [rBadge, 0], [rBadge, 0.012 * S], [rBadge * 0.90, 0.016 * S], [0, 0.016 * S]
    ], 16);
    badgeBaseGeo.rotateX(-Math.PI * 0.5);
    const rearBadge = markNamedPart(makeMesh('table_rear_badge', badgeBaseGeo, matMetal));
    mountOnBounds(rearBadge, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_rear_badge_decal', rearBadge, matBadgeDecal, [rBadge * 1.72, rBadge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });
    badgeBaseGeo.dispose();

    // Side aprons with candy-trim beadings
    const sideApronD = L.tableD - L.legInsetZ * 2 - 0.02 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRoundedBox(0.038 * S, L.apronH, sideApronD, 0.008 * S, 1, 2.5),
            matWafer
        ));
        sideApron.position.set(sx * (L.tableW * 0.5 - L.legInsetX), apronY, 0);
        const sideTrim = makeMesh(
            `table_apron_trim_${tag}`,
            makeRoundedBox(0.014 * S, 0.022 * S, sideApronD - 0.06 * S, 0.005 * S, 1, 2.4),
            matCandyA
        );
        sideTrim.position.set(sx * (L.tableW * 0.5 - L.legInsetX + 0.020 * S), apronY - L.apronH * 0.28, 0);
        animGroup.add(sideApron, sideTrim);
    }

    // Front flanking apron rails (left & right of centered drawer opening)
    const frontZ = L.tableD * 0.5 - L.legInsetZ;
    const flankOuterX = L.tableW * 0.5 - L.legInsetX;
    const drawerGapHalfW = L.drawerW * 0.5 + 0.012 * S;
    const flankW = Math.max(0.08 * S, flankOuterX - drawerGapHalfW);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const flank = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(flankW, L.apronH, 0.038 * S, 0.008 * S, 1, 2.5),
            matWafer
        );
        flank.position.set(sx * (drawerGapHalfW + flankW * 0.5), apronY, frontZ);
        const cornerRosette = makeMesh(
            `table_front_rosette_${tag}`,
            makeSmoothBlob(0.020 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55, amp: 0.05 }),
            matMetal
        );
        cornerRosette.position.set(sx * (drawerGapHalfW + flankW * 0.5), apronY, frontZ + 0.020 * S);
        animGroup.add(flank, cornerRosette);
    }

    // Recessed drawer housing pocket behind front opening so opening drawer reveals true interior
    const pocketMesh = makeMesh(
        'table_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.04 * S, L.apronH - 0.008 * S, L.drawerD + 0.04 * S, 0.018 * S, L.drawerD + 0.01 * S, 0.004 * S, { upAxis: '+z' }),
        matWafer
    );
    pocketMesh.position.set(0, apronY, frontZ - (L.drawerD + 0.04 * S) * 0.5 + 0.012 * S);
    animGroup.add(pocketMesh);

    // Subtle under-apron warm night light strip (localized accent <= 10%)
    const nightStrip = makeMesh(
        'table_under_glow_strip',
        makeRoundedBox(L.tableW * 0.34, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    nightStrip.position.set(0, apronY - L.apronH * 0.5 - 0.002 * S, frontZ - 0.025 * S);
    animGroup.add(nightStrip);

    // ---- 3. Four Peppermint-Swirl Turned Legs, Brass Ferrules, Stretchers & Lower Shelf ----
    const evalLegRadius = (y) => {
        const u = Math.max(0, Math.min(1, y / L.legH));
        const base = 0.024 + 0.012 * u;
        const bulgeA = 0.014 * Math.exp(-Math.pow((u - 0.38) / 0.14, 2));
        const bulgeB = 0.010 * Math.exp(-Math.pow((u - 0.80) / 0.12, 2));
        return (base + bulgeA + bulgeB) * S;
    };
    const legProfile = [[0, 0]];
    const legSteps = 14;
    for (let i = 0; i <= legSteps; i++) {
        const y = (i / legSteps) * L.legH;
        legProfile.push([evalLegRadius(y), y]);
    }
    legProfile.push([0, L.legH]);
    const legGeo = makeLatheProfile(legProfile, 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.015 * S], [0.031 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const stripeGeo = wrapRibbonOnSurface(
        (y) => evalLegRadius(y),
        0.075 * S, L.legH - 0.08 * S,
        { turns: 2.5, samples: 28, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
    );

    const legXAbs = L.tableW * 0.5 - L.legInsetX;
    const legZAbs = L.tableD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legXAbs;
            const lz = sz * legZAbs;
            const leg = markNamedPart(makeMesh(`candy_leg_${tag}`, legGeo, matFrosting));
            leg.position.set(lx, 0, lz);
            const stripe = makeMesh(`candy_leg_stripe_${tag}`, stripeGeo, matCandyA);
            stripe.position.set(lx, 0, lz);
            const fer = makeMesh(`candy_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, stripe, fer);
        }
        makeStrutBetween(
            `table_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legXAbs, L.shelfY, -legZAbs],
            [sx * legXAbs, L.shelfY, legZAbs],
            0.018 * S, matWafer, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    stripeGeo.dispose();

    // Lower display shelf tying all four legs together + stacked macaron gift boxes
    const shelfW = legXAbs * 2 - 0.012 * S;
    const shelfD = legZAbs * 2 - 0.06 * S;
    const lowerShelf = markNamedPart(makeMesh(
        'table_lower_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, shelfD, 0.009 * S, 2, 2.5)),
        matWafer
    ));
    lowerShelf.position.set(0, L.shelfY, 0);
    animGroup.add(lowerShelf);

    const boxBottomY = L.shelfY + L.shelfThick * 0.5;
    const giftBox1 = makeMesh('shelf_gift_box_low', makeRoundedBox(0.24 * S, 0.085 * S, 0.20 * S, 0.012 * S, 2, 2.3), matCandyA);
    giftBox1.position.set(-L.tableW * 0.18, boxBottomY + 0.042 * S, 0.02 * S);
    giftBox1.rotation.y = 0.06;
    const giftLid1 = makeMesh('shelf_gift_lid_low', makeRoundedBox(0.256 * S, 0.024 * S, 0.216 * S, 0.008 * S, 1, 2.4), matFrosting);
    giftLid1.position.set(-L.tableW * 0.18, boxBottomY + 0.082 * S, 0.02 * S);
    giftLid1.rotation.y = 0.06;
    const giftBox2 = makeMesh('shelf_gift_box_top', makeRoundedBox(0.17 * S, 0.065 * S, 0.16 * S, 0.010 * S, 2, 2.3), matCandyB);
    giftBox2.position.set(-L.tableW * 0.17, boxBottomY + 0.125 * S, 0.01 * S);
    giftBox2.rotation.y = -0.14;
    animGroup.add(giftBox1, giftLid1, giftBox2);

    // ---- 4. Articulated Sliding Bonbon Drawer (`prismatic_slide`) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, frontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'candy_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWafer
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'candy_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.009 * S, 2, 2.3)),
        matFrosting
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const knobBackplate = makeMesh(
        'candy_drawer_backplate',
        makeRoundedBox(0.088 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.5),
        matMetal
    );
    knobBackplate.position.set(0, 0, 0.024 * S);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.011 * S, 0.018 * S], [0.026 * S, 0.026 * S],
        [0.026 * S, 0.040 * S], [0.016 * S, 0.046 * S], [0, 0.046 * S]
    ], 12);
    knobGeo.rotateX(Math.PI * 0.5);
    const drawerKnob = markNamedPart(makeMesh('candy_drawer_knob', knobGeo, matCandyA));
    drawerKnob.position.set(0, 0, 0.022 * S);
    knobGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, knobBackplate, drawerKnob);

    // Wrapped bonbons nestled inside the drawer cavity
    const bonbonOffsets = [[-0.11, -0.14], [0.02, -0.18], [0.12, -0.12], [-0.06, -0.32], [0.08, -0.30]];
    for (let i = 0; i < bonbonOffsets.length; i++) {
        const [bx, bz] = bonbonOffsets[i];
        const bonbon = makeMesh(
            `drawer_bonbon_${i}`,
            makeSmoothBlob(0.026 * S, { scaleX: 1.25, scaleY: 0.78, scaleZ: 0.95, amp: 0.06, seed: 10 + i }),
            i % 2 === 0 ? matCandyA : matCandyB
        );
        bonbon.position.set(bx * S, -L.drawerH * 0.22, bz * S);
        bonbon.rotation.y = (rand() - 0.5) * 1.6;
        drawerOff.add(bonbon);
    }

    // ---- 5. Optional Tabletop Candy Display (Glass Apothecary Jar + Lollipop Cup + Sugar-Star Lantern) ----
    if (hasCandyDisplay) {
        // 5A. Apothecary Glass Candy Jar (left-rear)
        const jarX = -L.tableW * 0.28;
        const jarZ = -L.tableD * 0.14;
        const rJar = 0.095 * S;
        const jarFootGeo = makeLatheProfile([
            [0, 0], [rJar * 0.78, 0], [rJar * 0.74, 0.016 * S], [rJar * 0.44, 0.034 * S],
            [rJar * 0.68, 0.052 * S], [0, 0.052 * S]
        ], 14);
        const jarFoot = markNamedPart(makeMesh('candy_jar_foot', jarFootGeo, matMetal));
        jarFoot.position.set(jarX, L.tableH - 0.004 * S, jarZ);

        const jarGlassGeo = makeLatheProfile([
            [0, 0.048 * S], [rJar * 0.68, 0.048 * S], [rJar, 0.095 * S], [rJar, 0.205 * S],
            [rJar * 0.76, 0.245 * S], [rJar * 0.80, 0.260 * S], [0, 0.260 * S]
        ], 16);
        const jarGlass = markNamedPart(makeMesh('candy_jar_glass', jarGlassGeo, matGlass, false));
        jarGlass.position.set(jarX, L.tableH - 0.004 * S, jarZ);

        const jarLidGeo = makeLatheProfile([
            [0, 0], [rJar * 0.82, 0], [rJar * 0.82, 0.016 * S], [rJar * 0.45, 0.034 * S],
            [rJar * 0.22, 0.046 * S], [rJar * 0.30, 0.064 * S], [0.008 * S, 0.076 * S], [0, 0.076 * S]
        ], 14);
        const jarLid = makeMesh('candy_jar_lid', jarLidGeo, matMetal);
        jarLid.position.set(jarX, L.tableH + 0.252 * S, jarZ);
        animGroup.add(jarFoot, jarGlass, jarLid);
        jarFootGeo.dispose();
        jarGlassGeo.dispose();
        jarLidGeo.dispose();

        // Gumballs inside jar
        const rGumball = 0.026 * S;
        const gumballPos = [
            [-0.032, 0.085, 0.020], [0.032, 0.085, 0.018], [0.000, 0.086, -0.032],
            [-0.024, 0.130, -0.012], [0.028, 0.132, -0.008], [0.002, 0.168, 0.012]
        ];
        for (let i = 0; i < gumballPos.length; i++) {
            const [gx, gy, gz] = gumballPos[i];
            const gb = makeMesh(
                `jar_gumball_${i}`,
                makeSmoothBlob(rGumball, { amp: 0.03, seed: 40 + i }),
                i % 3 === 0 ? matCandyA : (i % 3 === 1 ? matCandyB : matFrosting)
            );
            gb.position.set(jarX + gx * S, L.tableH + gy * S, jarZ + gz * S);
            animGroup.add(gb);
        }

        // 5B. Swirl Lollipop Holder Cup (right-rear)
        const cupX = L.tableW * 0.31;
        const cupZ = -L.tableD * 0.16;
        const cupGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.056 * S, 0.045 * S], [0.062 * S, 0.115 * S],
            [0.052 * S, 0.115 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const lolliCup = markNamedPart(makeMesh('lollipop_cup', cupGeo, matFrosting));
        lolliCup.position.set(cupX, L.tableH - 0.004 * S, cupZ);
        animGroup.add(lolliCup);
        cupGeo.dispose();

        const rLolli = 0.054 * S;
        const lolliDiscGeo = makeLatheProfile([
            [0, -0.014 * S], [rLolli * 0.85, -0.014 * S], [rLolli, -0.004 * S],
            [rLolli, 0.004 * S], [rLolli * 0.85, 0.014 * S], [0, 0.014 * S]
        ], 16);
        lolliDiscGeo.rotateX(Math.PI * 0.5);
        const lolliSpecs = [
            { dx: -0.018, dz: 0.008, topDx: -0.048, topDy: 0.24, topDz: 0.018, mat: matCandyA },
            { dx: 0.016, dz: -0.010, topDx: 0.042, topDy: 0.21, topDz: -0.016, mat: matCandyB }
        ];
        for (let i = 0; i < lolliSpecs.length; i++) {
            const ls = lolliSpecs[i];
            const pA = [cupX + ls.dx * S, L.tableH + 0.02 * S, cupZ + ls.dz * S];
            const pB = [cupX + ls.topDx * S, L.tableH + ls.topDy * S, cupZ + ls.topDz * S];
            makeStrutBetween(`lollipop_stick_${i}`, pA, pB, 0.006 * S, matFrosting, { parent: animGroup, embed: 0.008 * S });
            const disc = makeMesh(`lollipop_head_${i}`, lolliDiscGeo, ls.mat);
            disc.position.set(pB[0], pB[1], pB[2]);
            disc.rotation.set(0.08, (i === 0 ? 0.35 : -0.40), i === 0 ? 0.12 : -0.10);
            animGroup.add(disc);
        }
        lolliDiscGeo.dispose();

        // 5C. Sugar-Star Glow Lantern (front-left corner)
        const starX = -L.tableW * 0.34;
        const starZ = L.tableD * 0.20;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.064 * S, 0.018 * S], [0.046 * S, 0.022 * S], [0, 0.016 * S]
        ], 12);
        const starDish = makeMesh('sugar_star_dish', dishGeo, matMetal);
        starDish.position.set(starX, L.tableH - 0.004 * S, starZ);
        dishGeo.dispose();

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
            const r = (i % 2 === 0 ? 0.058 : 0.028) * S;
            starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(starPts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 })));
        const sugarStar = markNamedPart(makeMesh('sugar_star_lantern', starGeo, matGlow, false));
        sugarStar.position.set(starX, L.tableH + 0.062 * S, starZ);
        sugarStar.rotation.y = 0.28;
        animGroup.add(starDish, sugarStar);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.16, L.shelfY + L.shelfThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_candy_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_candy_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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