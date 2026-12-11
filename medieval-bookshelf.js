// Asset: medieval_bookshelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (double doors + scroll drawer)
// Style: vinyl_chibi medieval scriptorium oak bookcase with forged iron hardware

export const meta = {
    id: 'medieval_bookshelf',
    name: 'Medieval Bookshelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.80, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookshelf', 'medieval', 'library', 'furniture', 'interior', 'oak', 'books', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'royal_mahogany', 'abbey_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 0.96, max: 1.52, step: 0.14 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLanternAndProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Scriptorium',
            values: { colorway: 'oak_iron', widthSpan: 1.24, shelfTiers: 3, hasLanternAndProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Case',
            values: { colorway: 'abbey_walnut', widthSpan: 0.96, shelfTiers: 2, hasLanternAndProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Royal Archive',
            values: { colorway: 'royal_mahogany', widthSpan: 1.52, shelfTiers: 4, hasLanternAndProps: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Scriptorium',
            values: { colorway: 'oak_iron', widthSpan: 1.24, shelfTiers: 3, hasLanternAndProps: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Mahogany Shelf',
            values: { colorway: 'royal_mahogany', widthSpan: 1.38, shelfTiers: 3, hasLanternAndProps: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_reading_desk', 'medieval_scroll_cabinet', 'medieval_wooden_chair', 'medieval_candelabra_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'royal_mahogany', 'abbey_walnut'], 'oak_iron');
    const widthSpan = clamp(options.widthSpan, 0.96, 1.52, 1.24);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasLanternAndProps = options.hasLanternAndProps !== undefined ? Boolean(options.hasLanternAndProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasLanternAndProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: {
            wood: '#8A5C34', darkWood: '#5A391E', iron: '#383F48', brass: '#D4A24C',
            bookA: '#A8323E', bookB: '#2D5986', bookC: '#346848', parchment: '#EFE3C8',
            wax: '#B82936', glow: '#FF9E2C', crestBg: '#3E2514'
        },
        royal_mahogany: {
            wood: '#6B2F24', darkWood: '#461C15', iron: '#2F353E', brass: '#E2B454',
            bookA: '#2A4E80', bookB: '#8E283B', bookC: '#496E3B', parchment: '#F3E8D0',
            wax: '#C93B4B', glow: '#FFB142', crestBg: '#331511'
        },
        abbey_walnut: {
            wood: '#6E4C30', darkWood: '#4A311D', iron: '#434B54', brass: '#C69748',
            bookA: '#7A3A2B', bookB: '#36586B', bookC: '#4C643C', parchment: '#E8DAC0',
            wax: '#9E2B34', glow: '#FF9826', crestBg: '#2F2014'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;

    const cabW = widthSpan * S;
    const cabD = 0.44 * S;
    const upperD = 0.37 * S;
    const footH = 0.075 * S;
    const plinthH = 0.062 * S;
    const lowerCabH = 0.54 * S;
    const drawerBandH = 0.165 * S;
    const waistLedgeH = 0.044 * S;
    const tierH = 0.335 * S;
    const upperShelfAreaH = shelfTiers * tierH;
    const crownH = 0.125 * S;
    const sideWallT = 0.056 * S;
    const backWallT = 0.038 * S;
    const shelfBoardT = 0.032 * S;

    const plinthBotY = footH - 0.012 * S;
    const lowerCabBotY = plinthBotY + plinthH;
    const drawerBandBotY = lowerCabBotY + lowerCabH;
    const waistBotY = drawerBandBotY + drawerBandH;
    const waistTopY = waistBotY + waistLedgeH;
    const upperTopY = waistTopY + upperShelfAreaH;
    const totalH = upperTopY + crownH;

    const innerW = cabW - sideWallT * 2;
    const upperZCenter = -(cabD - upperD) * 0.5;
    const doorGap = 0.008 * S;
    const doorW = (innerW - doorGap * 3) * 0.5;
    const doorH = lowerCabH - 0.028 * S;
    const doorThick = 0.028 * S;
    const doorHingeX = innerW * 0.5 - doorGap * 0.5;
    const doorFrontZ = cabD * 0.5 - 0.012 * S;

    const drawerW = Math.min(innerW * 0.62, 0.58 * S);
    const drawerH = drawerBandH - 0.036 * S;
    const drawerD = cabD - 0.075 * S;
    const drawerStroke = 0.26 * S;

    const L = strictLayout({
        S, cabW, cabD, upperD, footH, plinthH, lowerCabH, drawerBandH, waistLedgeH,
        tierH, upperShelfAreaH, crownH, sideWallT, backWallT, shelfBoardT,
        plinthBotY, lowerCabBotY, drawerBandBotY, waistBotY, waistTopY, upperTopY, totalH,
        innerW, upperZCenter, doorGap, doorW, doorH, doorThick, doorHingeX, doorFrontZ,
        drawerW, drawerH, drawerD, drawerStroke, shelfTiers, hasLanternAndProps,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_shelf_dark', 'secondary_trim', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_iron_forge', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBookA = makeMat('mat_book_red', 'cloth_accent', { color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_book_blue', 'cloth_accent', { color: pal.bookB, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matBookC = makeMat('mat_book_green', 'cloth_accent', { color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matParchment = makeMat('mat_parchment', 'primary_surface', { color: pal.parchment, roughness: 0.86, metalness: 0.0 });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', { color: pal.wax, roughness: 0.36, metalness: 0.02 });
    const matGlass = makeMat('mat_glass_lantern', 'glass_clear', {
        color: '#CFE8F6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_flame_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30, nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.crestBg;
        ctx.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: pal.bookA, transparentBg: true
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.parchment;
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCRIPTORIUM', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_dark) matByName.mat_shelf_dark.color.set(p.darkWood);
        if (matByName.mat_iron_forge) matByName.mat_iron_forge.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_book_red) matByName.mat_book_red.color.set(p.bookA);
        if (matByName.mat_book_blue) matByName.mat_book_blue.color.set(p.bookB);
        if (matByName.mat_book_green) matByName.mat_book_green.color.set(p.bookC);
        if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.parchment);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_flame_glow) {
            matByName.mat_flame_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_flame_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_flame_glow, p.glow, 1.65);
        }
    });

    // ---- 1. Turned Bun Feet & Stepped Oak Plinth ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.052 * S, 0.022 * S], [0.055 * S, 0.044 * S],
        [0.038 * S, 0.062 * S], [0.042 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`shelf_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(sx * (L.cabW * 0.5 - 0.095 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('shelf_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.045 * S, L.plinthH, L.cabD + 0.036 * S, 0.012 * S, 2, L.smooth)), matDarkWood));
    plinthBase.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    // ---- 2. Lower Recessed Cabinet Body (True Hollow Cavity for Openable Doors) ----
    const lowerCarcass = markNamedPart(makeMesh('shelf_lower_carcass',
        makeRecessedPanel(L.cabW, L.lowerCabH, L.cabD, L.sideWallT, L.cabD - L.backWallT, 0.008 * S, { face: '+z' }), matWood));
    lowerCarcass.position.set(0, L.lowerCabBotY + L.lowerCabH * 0.5, 0);
    animGroup.add(lowerCarcass);

    const lowerMidShelf = makeMesh('shelf_lower_interior_board',
        makeRoundedBox(L.innerW - 0.008 * S, 0.026 * S, L.cabD - L.backWallT - 0.055 * S, 0.006 * S, 1, L.smooth), matDarkWood);
    lowerMidShelf.position.set(0, L.lowerCabBotY + L.lowerCabH * 0.48, -0.014 * S);
    animGroup.add(lowerMidShelf);

    // Interior cabinet props (visible when doors open)
    const intBookGeo = makeRoundedBox(0.20 * S, 0.044 * S, 0.15 * S, 0.006 * S, 1, 2.5);
    const intBook1 = makeMesh('cabinet_tome_1', intBookGeo, matBookA);
    intBook1.position.set(-L.innerW * 0.22, L.lowerCabBotY + L.lowerCabH * 0.48 + 0.035 * S, -0.02 * S);
    intBook1.rotation.y = 0.14;
    const intBook2 = makeMesh('cabinet_tome_2', intBookGeo, matBookB);
    intBook2.position.set(-L.innerW * 0.21, L.lowerCabBotY + L.lowerCabH * 0.48 + 0.079 * S, -0.02 * S);
    intBook2.rotation.y = -0.18;
    animGroup.add(intBook1, intBook2);
    intBookGeo.dispose();

    const scrollGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.02 * S], [0.022 * S, 0.20 * S], [0.024 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const sc = makeMesh(`cabinet_scroll_${i + 1}`, scrollGeo, matParchment);
        sc.rotation.set(0, 0.15 * (i === 0 ? 1 : -1), Math.PI * 0.5);
        sc.position.set(L.innerW * 0.28, L.lowerCabBotY + 0.056 * S + i * 0.036 * S, -0.02 * S + i * 0.03 * S);
        animGroup.add(sc);
    }

    // ---- 3. Double Hinged Cabinet Doors (Zeroed Pivots + Offset Groups) ----
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const openRotY = sgn > 0 ? openAmount * 1.55 : -openAmount * 1.55;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup,
            [sgn * L.doorHingeX, L.lowerCabBotY + L.lowerCabH * 0.5, L.doorFrontZ], {
                role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
                limitsDeg: sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] }, defaultOpenRatio: openAmount
            }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRotY, 0] });

        const panelX = -sgn * (L.doorW * 0.5 + 0.004 * S);
        const doorPanel = markNamedPart(makeMesh(`shelf_door_${tag}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.038 * S, 0.012 * S, 0.006 * S, { face: '+z' }), matWood));
        doorPanel.position.set(panelX, 0, L.doorThick * 0.5);
        doorOff.add(doorPanel);

        // Forged iron strap hinges
        for (const hy of [-L.doorH * 0.30, L.doorH * 0.30]) {
            const strap = makeMesh(`door_${tag}_strap_${hy > 0 ? 't' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.62, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matIron);
            strap.position.set(-sgn * (L.doorW * 0.31 + 0.004 * S), hy, L.doorThick + 0.005 * S);
            doorOff.add(strap);
            const knuckle = makeMesh(`door_${tag}_knuckle_${hy > 0 ? 't' : 'b'}`,
                new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 8), matIron);
            knuckle.position.set(0, hy, L.doorThick * 0.5);
            doorOff.add(knuckle);
            for (const rx of [0.18, 0.48]) {
                const riv = makeMesh(`door_${tag}_riv_${hy > 0 ? 't' : 'b'}_${rx > 0.3 ? '2' : '1'}`, rivetGeo, matBrass);
                riv.position.set(-sgn * (L.doorW * rx + 0.004 * S), hy, L.doorThick + 0.011 * S);
                doorOff.add(riv);
            }
        }

        // Brass ring pull near center stile
        const pullX = -sgn * (L.doorW - 0.048 * S);
        const escutcheon = makeMesh(`door_${tag}_escutcheon`,
            makeRoundedBox(0.034 * S, 0.056 * S, 0.010 * S, 0.005 * S, 1, 2.4), matBrass);
        escutcheon.position.set(pullX, 0.02 * S, L.doorThick + 0.005 * S);
        const pullRing = makeMesh(`door_${tag}_ring`, ringGeo, matBrass);
        pullRing.position.set(pullX, 0.006 * S, L.doorThick + 0.018 * S);
        pullRing.rotation.x = 0.25;
        doorOff.add(escutcheon, pullRing);
    }

    // ---- 4. Waist Drawer Band & Sliding Scroll Drawer (Prismatic Slide) ----
    const drawerBandY = L.drawerBandBotY + L.drawerBandH * 0.5;
    const drawerHousing = markNamedPart(makeMesh('shelf_drawer_housing',
        makeRecessedPanel(L.cabW, L.drawerBandH, L.cabD, (L.cabW - L.drawerW - 0.022 * S) * 0.5, L.cabD - L.backWallT, 0.008 * S, { face: '+z' }), matDarkWood));
    drawerHousing.position.set(0, drawerBandY, 0);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup,
        [0, drawerBandY, L.cabD * 0.5 - 0.014 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('shelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('shelf_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, L.smooth)), matWood);
    drawerFace.position.set(0, 0, 0.008 * S);
    const drawerPullPlate = makeMesh('shelf_drawer_pull_plate',
        makeRoundedBox(0.11 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.5), matIron);
    drawerPullPlate.position.set(0, 0, 0.023 * S);
    const drawerRing = makeMesh('shelf_drawer_ring', ringGeo, matBrass);
    drawerRing.position.set(0, -0.006 * S, 0.034 * S);
    drawerRing.rotation.x = 0.35;
    drawerOff.add(drawerBox, drawerFace, drawerPullPlate, drawerRing);

    // Rolled scrolls + wax seal inside the drawer
    for (let i = 0; i < 2; i++) {
        const dScroll = makeMesh(`drawer_scroll_${i + 1}`, scrollGeo, matParchment);
        dScroll.rotation.z = Math.PI * 0.5;
        dScroll.position.set(0.11 * S, -0.016 * S, -0.11 * S - i * 0.075 * S);
        const waxSeal = makeMesh(`drawer_wax_${i + 1}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.008 * S, 8), matWax);
        waxSeal.position.set(0, 0.008 * S, -0.11 * S - i * 0.075 * S);
        drawerOff.add(dScroll, waxSeal);
    }

    // ---- 5. Waist Counter Ledge ----
    const waistLedge = markNamedPart(makeMesh('shelf_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.waistLedgeH, L.cabD + 0.042 * S, 0.012 * S, 2, L.smooth)), matWood));
    waistLedge.position.set(0, L.waistBotY + L.waistLedgeH * 0.5, 0.008 * S);
    animGroup.add(waistLedge);

    // ---- 6. Upper Bookshelf Carcass, Rear Wainscoting & Shelves ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`shelf_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT, L.upperShelfAreaH + 0.016 * S, L.upperD, 0.010 * S, 2, L.smooth)), matWood));
        pilaster.position.set(sgn * (L.cabW * 0.5 - L.sideWallT * 0.5), L.waistTopY + L.upperShelfAreaH * 0.5, L.upperZCenter);
        animGroup.add(pilaster);

        // Front Gothic chamfered trim bead on each pilaster
        const bead = makeMesh(`shelf_pilaster_trim_${tag}`,
            makeRoundedBox(L.sideWallT * 0.44, L.upperShelfAreaH - 0.04 * S, 0.018 * S, 0.006 * S, 1, 2.5), matDarkWood);
        bead.position.set(sgn * (L.cabW * 0.5 - L.sideWallT * 0.5), L.waistTopY + L.upperShelfAreaH * 0.5, L.upperZCenter + L.upperD * 0.5 + 0.007 * S);
        animGroup.add(bead);

        // Forged iron corner L-brackets (bottom & top of upper carcass)
        for (const by of [L.waistTopY + 0.055 * S, L.upperTopY - 0.055 * S]) {
            const brk = makeMesh(`shelf_bracket_${tag}_${by > L.waistTopY + 0.2 * S ? 't' : 'b'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT + 0.014 * S, 0.046 * S, 0.068 * S, 0.005 * S, 1, 2.5)), matIron);
            brk.position.set(sgn * (L.cabW * 0.5 - L.sideWallT * 0.5), by, L.upperZCenter + L.upperD * 0.5 - 0.022 * S);
            animGroup.add(brk);
        }
    }

    // Rear timber back panel with recessed `-Z` paneling & forged iron cross-straps (BACK 3/4 polish)
    const upperBack = markNamedPart(makeMesh('shelf_upper_back',
        makeRecessedPanel(L.innerW + 0.02 * S, L.upperShelfAreaH + 0.016 * S, L.backWallT, 0.048 * S, 0.014 * S, 0.006 * S, { face: '-z' }), matDarkWood));
    upperBack.position.set(0, L.waistTopY + L.upperShelfAreaH * 0.5, L.upperZCenter - L.upperD * 0.5 + L.backWallT * 0.5);
    animGroup.add(upperBack);

    const rearZ = L.upperZCenter - L.upperD * 0.5;
    for (let i = 0; i < 2; i++) {
        const strapY = L.waistTopY + L.upperShelfAreaH * (i === 0 ? 0.28 : 0.74);
        const rearStrap = makeMesh(`shelf_rear_strap_${i + 1}`,
            makeRoundedBox(L.cabW - 0.06 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
        rearStrap.position.set(0, strapY, rearZ - 0.006 * S);
        animGroup.add(rearStrap);
        for (const sx of [-1, 1]) {
            const anchorRing = makeMesh(`shelf_rear_ring_${i + 1}_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
            anchorRing.position.set(sx * (L.cabW * 0.36), strapY, rearZ - 0.018 * S);
            animGroup.add(anchorRing);
        }
    }

    // Horizontal shelf boards + richly populated medieval book rows & curios
    const bookMats = [matBookA, matBookB, matBookC];
    const usableW = L.innerW - 0.06 * S;
    const shelfBookZ = L.upperZCenter + 0.028 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfTopY = L.waistTopY + t * L.tierH;
        if (t > 0) {
            const board = markNamedPart(makeMesh(`shelf_board_${t}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, L.shelfBoardT, L.upperD - L.backWallT - 0.012 * S, 0.007 * S, 1, L.smooth)), matWood));
            board.position.set(0, shelfTopY - L.shelfBoardT * 0.5, L.upperZCenter + L.backWallT * 0.5);
            animGroup.add(board);
        }

        // Populate books across each shelf tier with varied heights, colors, leaning end book & horizontal stack
        let cursorX = -usableW * 0.5;
        const maxX = usableW * 0.5;
        let idx = 0;
        const stackZoneStart = t % 2 === 0 ? maxX - 0.26 * S : -usableW * 0.5;
        const stackZoneEnd = t % 2 === 0 ? maxX : -usableW * 0.5 + 0.26 * S;

        if (t % 2 === 1) {
            // Horizontal stack of 3 tomes on the left side
            const stackX = (stackZoneStart + stackZoneEnd) * 0.5;
            for (let sIdx = 0; sIdx < 3; sIdx++) {
                const bw = (0.19 - sIdx * 0.016) * S;
                const bh = 0.038 * S;
                const bd = (0.155 - sIdx * 0.01) * S;
                const hBook = makeMesh(`book_t${t}_h${sIdx}`, makeRoundedBox(bw, bh, bd, 0.006 * S, 1, 2.5), bookMats[(t + sIdx) % 3]);
                hBook.position.set(stackX, shelfTopY + bh * 0.5 + sIdx * bh - 0.002 * S, shelfBookZ);
                hBook.rotation.y = (rand() - 0.5) * 0.24;
                animGroup.add(hBook);
            }
            cursorX = stackZoneEnd + 0.03 * S;
        }

        const rowLimitX = t % 2 === 0 ? stackZoneStart - 0.04 * S : maxX - 0.02 * S;
        while (cursorX + 0.048 * S < rowLimitX) {
            const bThick = (0.036 + rand() * 0.022) * S;
            const bHeight = (0.19 + rand() * 0.075) * S;
            const bDepth = (0.16 + rand() * 0.04) * S;
            const bMat = bookMats[(t * 5 + idx) % 3];
            const book = makeMesh(`book_t${t}_v${idx}`, makeRoundedBox(bThick, bHeight, bDepth, 0.005 * S, 1, 2.5), bMat);
            const tiltZ = (rand() - 0.5) * 0.06;
            book.position.set(cursorX + bThick * 0.5, shelfTopY + bHeight * 0.5 - 0.002 * S, shelfBookZ + (rand() - 0.5) * 0.018 * S);
            book.rotation.z = tiltZ;
            animGroup.add(book);

            // Gilded brass spine band on every 2nd book
            if (idx % 2 === 0) {
                const band = makeMesh(`book_t${t}_band_${idx}`, makeRoundedBox(bThick + 0.004 * S, 0.016 * S, 0.012 * S, 0.002 * S, 1, 2.4), matBrass);
                band.position.set(book.position.x, shelfTopY + bHeight * 0.72, book.position.z + bDepth * 0.5 + 0.002 * S);
                band.rotation.z = tiltZ;
                animGroup.add(band);
            }
            cursorX += bThick + 0.006 * S;
            idx++;
        }

        // Add one leaning tome or parchment scroll cluster on the opposite side of even tiers
        if (t % 2 === 0) {
            const leanBook = makeMesh(`book_t${t}_lean`, makeRoundedBox(0.042 * S, 0.21 * S, 0.16 * S, 0.005 * S, 1, 2.5), bookMats[(t + 2) % 3]);
            leanBook.position.set(cursorX + 0.045 * S, shelfTopY + 0.102 * S, shelfBookZ);
            leanBook.rotation.z = 0.24;
            animGroup.add(leanBook);

            const sClusterX = stackZoneStart + 0.13 * S;
            const scMesh = makeMesh(`shelf_t${t}_scroll`, scrollGeo, matParchment);
            scMesh.rotation.set(0, 0.12, Math.PI * 0.5);
            scMesh.position.set(sClusterX + 0.09 * S, shelfTopY + 0.022 * S, shelfBookZ + 0.01 * S);
            animGroup.add(scMesh);
        }
    }
    scrollGeo.dispose();

    // ---- 7. Stepped Gothic Cornice Crown, Dentils & Heraldic Crest Plaque ----
    const crownFriezeH = L.crownH * 0.56;
    const crownCapH = L.crownH * 0.44;
    const crownFrieze = markNamedPart(makeMesh('shelf_crown_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, crownFriezeH, L.upperD + 0.030 * S, 0.010 * S, 2, L.smooth)), matDarkWood));
    crownFrieze.position.set(0, L.upperTopY + crownFriezeH * 0.5, L.upperZCenter + 0.006 * S);
    animGroup.add(crownFrieze);

    const crownCap = markNamedPart(makeMesh('shelf_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.092 * S, crownCapH, L.upperD + 0.078 * S, 0.012 * S, 2, L.smooth)), matWood));
    crownCap.position.set(0, L.upperTopY + crownFriezeH + crownCapH * 0.5, L.upperZCenter + 0.014 * S);
    animGroup.add(crownCap);

    // Top-down detail: chamfered dust-board inset & forged iron corner brackets
    const topDustBoard = makeMesh('shelf_top_dustboard',
        makeRoundedBox(L.cabW - 0.04 * S, 0.014 * S, L.upperD - 0.04 * S, 0.005 * S, 1, 2.5), matDarkWood);
    topDustBoard.position.set(0, L.totalH + 0.003 * S, L.upperZCenter + 0.014 * S);
    animGroup.add(topDustBoard);

    // Dentil blocks along front cornice frieze
    const dentilCount = Math.max(5, Math.floor(L.cabW / (0.14 * S)));
    const dentilSpan = L.cabW - 0.14 * S;
    for (let d = 0; d < dentilCount; d++) {
        const dx = -dentilSpan * 0.5 + (d / (dentilCount - 1)) * dentilSpan;
        if (Math.abs(dx) < 0.18 * S) continue;
        const dentil = makeMesh(`shelf_dentil_${d}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.004 * S, 1, 2.4), matWood);
        dentil.position.set(dx, L.upperTopY + crownFriezeH * 0.72, L.upperZCenter + L.upperD * 0.5 + 0.024 * S);
        animGroup.add(dentil);
    }

    // Heraldic Scriptorium Crest Plaque mounted proudly on front cornice frieze
    const crestPlaque = markNamedPart(makeMesh('shelf_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.105 * S, 0.022 * S, 0.006 * S, 2, 2.4)), matBrass));
    mountOnBounds(crestPlaque, crownFrieze, '+z', 0.003 * S, [0, 0.012 * S, 0], animGroup);
    mountSurfaceDecal('shelf_crest_decal', crestPlaque, matCrestDecal, [0.285 * S, 0.082 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    // ---- 8. Optional Asymmetric Hero Props: Forged Iron Candle Lantern + Brass Hourglass ----
    if (L.hasLanternAndProps) {
        const lanX = L.cabW * 0.34;
        const lanZ = L.upperZCenter + 0.04 * S;
        const lanBaseY = L.totalH + 0.006 * S;

        const lanBase = markNamedPart(makeMesh('lantern_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.4)), matIron));
        lanBase.position.set(lanX, lanBaseY + 0.012 * S, lanZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh('lantern_glass',
            makeRoundedBox(0.105 * S, 0.15 * S, 0.105 * S, 0.008 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanBaseY + 0.098 * S, lanZ);
        animGroup.add(lanGlass);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.056 * S, lanBaseY + 0.02 * S, lanZ + sz * 0.056 * S],
                    [lanX + sx * 0.056 * S, lanBaseY + 0.175 * S, lanZ + sz * 0.056 * S],
                    0.007 * S, matIron, { parent: animGroup, embed: 0.008 * S });
            }
        }

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.068 * S, 0.042 * S], [0.024 * S, 0.072 * S], [0, 0.082 * S]
        ], 8);
        const lanCap = makeMesh('lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(lanX, lanBaseY + 0.172 * S, lanZ);
        const lanRing = makeMesh('lantern_ring', ringGeo, matBrass);
        lanRing.position.set(lanX, lanBaseY + 0.268 * S, lanZ);
        animGroup.add(lanCap, lanRing);
        lanCapGeo.dispose();

        const candleBody = makeMesh('lantern_candle', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.065 * S, 8), matParchment);
        candleBody.position.set(lanX, lanBaseY + 0.056 * S, lanZ);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0.010 * S], [0.010 * S, 0.024 * S], [0, 0.040 * S]
        ], 8);
        const candleFlame = markNamedPart(makeMesh('lantern_flame', flameGeo, matFlame, false));
        candleFlame.position.set(lanX, lanBaseY + 0.090 * S, lanZ);
        animGroup.add(candleBody, candleFlame);
        flameGeo.dispose();

        // Counterbalance brass hourglass on top-left crown
        const hgX = -L.cabW * 0.32;
        const hgBaseY = L.totalH + 0.006 * S;
        const hgDiscGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.014 * S], [0, 0.014 * S]], 12);
        const hgBot = markNamedPart(makeMesh('hourglass_base', hgDiscGeo, matBrass));
        hgBot.position.set(hgX, hgBaseY, lanZ);
        const hgTop = makeMesh('hourglass_top', hgDiscGeo, matBrass);
        hgTop.position.set(hgX, hgBaseY + 0.155 * S, lanZ);
        animGroup.add(hgBot, hgTop);
        hgDiscGeo.dispose();

        const bulbGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.012 * S], [0.034 * S, 0.045 * S], [0.007 * S, 0.072 * S],
            [0.034 * S, 0.098 * S], [0.036 * S, 0.132 * S], [0, 0.144 * S]
        ], 12);
        const hgBulb = makeMesh('hourglass_glass', bulbGeo, matGlass, false);
        hgBulb.position.set(hgX, hgBaseY + 0.012 * S, lanZ);
        animGroup.add(hgBulb);
        bulbGeo.dispose();

        for (let p = 0; p < 3; p++) {
            const ang = (p / 3) * Math.PI * 2 + 0.5;
            const px = hgX + Math.cos(ang) * 0.044 * S;
            const pz = lanZ + Math.sin(ang) * 0.044 * S;
            makeStrutBetween(`hourglass_rod_${p + 1}`, [px, hgBaseY + 0.01 * S, pz], [px, hgBaseY + 0.16 * S, pz],
                0.005 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
        }
    }

    rivetGeo.dispose();
    ringGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.waistTopY, L.cabD * 0.5 - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.totalH, L.upperZCenter], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [0, L.lowerCabBotY + L.lowerCabH * 0.50, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_bookshelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}