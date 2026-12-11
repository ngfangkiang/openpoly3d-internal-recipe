// Asset: glass_bakery_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Panoramic refrigerated bakery showcase with wainscoted oak/cream base, slanted front glass vitrine,
// tiered LED-lit glass shelves, sculpted artisan pastries, outward-swinging rear service doors, and rear utility drawer.

export const meta = {
    id: 'glass_bakery_case',
    name: 'Glass Bakery Case',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'pastry', 'display_case', 'retail', 'cafe', 'glass', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_oak', options: ['artisan_oak', 'parisian_cream', 'espresso_brass'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPastries: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Oak Patisserie',
            values: { colorway: 'artisan_oak', widthSpan: 1.50, shelfTiers: 2, hasPastries: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Counter Case',
            values: { colorway: 'parisian_cream', widthSpan: 1.15, shelfTiers: 1, hasPastries: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand 3-Tier Showcase',
            values: { colorway: 'espresso_brass', widthSpan: 1.85, shelfTiers: 3, hasPastries: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Bakery Glow',
            values: { colorway: 'artisan_oak', widthSpan: 1.60, shelfTiers: 2, hasPastries: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Parisian Empty Display',
            values: { colorway: 'parisian_cream', widthSpan: 1.40, shelfTiers: 3, hasPastries: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['espresso_bar_counter', 'bakery_menu_chalkboard', 'artisan_bread_rack', 'cafe_bistro_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_oak', 'parisian_cream', 'espresso_brass'], 'artisan_oak');
    const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasPastries = options.hasPastries !== undefined ? Boolean(options.hasPastries) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasPastries, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const bevSeg = clampInt(roleProfile.bevelSegments, 2, 3, 2);

    const PALETTES = {
        artisan_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', plinth: '#343A42', marble: '#F6F1E7',
            trim: '#D4A24C', steel: '#BCC8D4', glow: '#FFD480', signBg: '#2B231D', signText: '#FFF3D6',
            tray: '#C99B6B', icingA: '#F59BB0', icingB: '#FFF5E1'
        },
        parisian_cream: {
            wood: '#EFE5D5', woodDark: '#C8B8A2', plinth: '#4A525C', marble: '#FAF7F2',
            trim: '#CFA052', steel: '#C2CDD8', glow: '#FFE5A3', signBg: '#2E433B', signText: '#F8EEDB',
            tray: '#B8875A', icingA: '#A6D8C5', icingB: '#F6B2C2'
        },
        espresso_brass: {
            wood: '#4B3426', woodDark: '#312118', plinth: '#22262C', marble: '#EAE3D6',
            trim: '#DFAD52', steel: '#AEB9C4', glow: '#FFB85C', signBg: '#1D1815', signText: '#F5D38C',
            tray: '#966A42', icingA: '#E8859A', icingB: '#F4D49C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_oak;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const caseW = widthSpan * S;
    const caseD = 0.78 * S;
    const plinthH = 0.08 * S;
    const baseH = 0.62 * S;
    const deckH = 0.05 * S;
    const vitrineH = 0.57 * S;
    const deckTopY = plinthH + baseH + deckH;
    const caseH = deckTopY + vitrineH;
    const zFrontBot = caseD * 0.44;
    const zFrontTop = caseD * 0.21;
    const zRear = -caseD * 0.44;
    const doorW = (caseW - 0.14 * S) * 0.5;
    const doorH = vitrineH - 0.05 * S;
    const drawerW = caseW * 0.36;
    const drawerH = 0.15 * S;
    const drawerD = 0.34 * S;

    const L = strictLayout({
        S, caseW, caseD, plinthH, baseH, deckH, vitrineH, deckTopY, caseH,
        zFrontBot, zFrontTop, zRear, doorW, doorH,
        doorHingeX: caseW * 0.5 - 0.065 * S,
        doorZ: zRear - 0.008 * S,
        vitrineMidY: deckTopY + vitrineH * 0.5,
        drawerW, drawerH, drawerD,
        drawerStroke: 0.24 * S,
        friezeH: 0.12 * S,
        shelfTiers,
        hasPastries
    });

    const matWood = makeMat('mat_case_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_case_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03
    });
    const matPlinth = makeMat('mat_case_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04
    });
    const matMarble = makeMat('mat_case_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.34, metalness: 0.04, clearcoat: 0.20, clearcoatRoughness: 0.28
    });
    const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_case_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_case_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide, renderOrder: 12
    });
    const matLed = makeMat('mat_case_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTray = makeMat('mat_pastry_tray', 'wood_natural', {
        color: pal.tray, roughness: 0.68, metalness: 0.02
    });
    const matCrust = makeMat('mat_pastry_crust', 'primary_surface', {
        color: '#D69548', roughness: 0.78, metalness: 0.01
    });
    const matCrustDark = makeMat('mat_pastry_crust_dark', 'primary_surface', {
        color: '#A8672B', roughness: 0.80, metalness: 0.01
    });
    const matIcingA = makeMat('mat_pastry_icing_a', 'secondary_trim', {
        color: pal.icingA, roughness: 0.30, metalness: 0.04
    });
    const matIcingB = makeMat('mat_pastry_icing_b', 'secondary_trim', {
        color: pal.icingB, roughness: 0.34, metalness: 0.04
    });
    const matBerry = makeMat('mat_pastry_berry', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.20, metalness: 0.06
    });

    const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.signText;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 48);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ARTISAN PASTRIES · FRESH DAILY', w * 0.5, h * 0.74, w - 56);
    }, {
        width: 512, height: 128, roughness: 0.36, metalness: 0.08, transparent: false,
        dayEmissive: pal.signText, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matTempDecal = makeCanvasDecal('mat_bakery_temp_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334656';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#5CE6A0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('4.0°C', w * 0.5, h * 0.44, w - 32);
        ctx.fillStyle = '#8FB6CC';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CHILLED · OK', w * 0.5, h * 0.78, w - 32);
    }, {
        width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
        dayEmissive: '#5CE6A0', dayEmissiveIntensity: 0.45,
        nightEmissive: '#5CE6A0', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
        if (matByName.mat_case_wood_dark) matByName.mat_case_wood_dark.color.set(p.woodDark);
        if (matByName.mat_case_plinth) matByName.mat_case_plinth.color.set(p.plinth);
        if (matByName.mat_case_marble) matByName.mat_case_marble.color.set(p.marble);
        if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.trim);
        if (matByName.mat_case_steel) matByName.mat_case_steel.color.set(p.steel);
        if (matByName.mat_pastry_tray) matByName.mat_pastry_tray.color.set(p.tray);
        if (matByName.mat_pastry_icing_a) matByName.mat_pastry_icing_a.color.set(p.icingA);
        if (matByName.mat_pastry_icing_b) matByName.mat_pastry_icing_b.color.set(p.icingB);
        if (matByName.mat_case_led) {
            matByName.mat_case_led.color.set(g);
            setDayEmissive(matByName.mat_case_led, g, 0.22);
            setNightEmissive(matByName.mat_case_led, g, 1.55);
        }
        if (matByName.mat_bakery_sign_decal) {
            setDayEmissive(matByName.mat_bakery_sign_decal, p.signText, 0.05);
            setNightEmissive(matByName.mat_bakery_sign_decal, g, 0.55);
        }
    });

    // 1. Plinth & Leveling Feet
    const plinth = markNamedPart(makeMesh('case_plinth', makeRoundedBox(L.caseW - 0.06 * S, L.plinthH, L.caseD - 0.08 * S, 0.012 * S, bevSeg, smooth), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.012 * S, 0);
    animGroup.add(plinth);

    const rFoot = 0.024 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, 0.016 * S], [rFoot * 0.72, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.caseW * 0.5 - 0.10 * S), 0, sz * (L.caseD * 0.5 - 0.10 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Main Lower Cabinet Base & Wainscoting
    const baseY = L.plinthH + L.baseH * 0.5;
    const baseCore = markNamedPart(makeMesh('case_base_core', makeRoundedBox(L.caseW - 0.02 * S, L.baseH, L.caseD - 0.02 * S, 0.014 * S, bevSeg, smooth), matWood));
    baseCore.position.set(0, baseY, 0);
    animGroup.add(baseCore);

    const bayCount = L.caseW > 1.52 * S ? 3 : 2;
    const bayGap = 0.035 * S;
    const bayAreaW = L.caseW - 0.14 * S;
    const bayW = (bayAreaW - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.baseH - L.friezeH - 0.10 * S;
    const bayY = L.plinthH + 0.05 * S + bayH * 0.5;
    for (let i = 0; i < bayCount; i++) {
        const bx = -bayAreaW * 0.5 + bayW * 0.5 + i * (bayW + bayGap);
        const panel = makeMesh(`case_front_wainscot_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark);
        panel.position.set(bx, bayY, L.caseD * 0.5 - 0.004 * S);
        animGroup.add(panel);
    }

    const frieze = markNamedPart(makeMesh('case_front_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.06 * S, L.friezeH, 0.024 * S, 0.007 * S, 2, smooth)), matWoodDark));
    frieze.position.set(0, L.plinthH + L.baseH - L.friezeH * 0.5 - 0.012 * S, L.caseD * 0.5 - 0.002 * S);
    animGroup.add(frieze);

    const plaqueW = Math.min(0.62 * S, L.caseW * 0.48);
    const plaqueH = L.friezeH * 0.84;
    const plaqueFrame = markNamedPart(makeMesh('case_sign_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, smooth)), matBrass));
    mountOnBounds(plaqueFrame, frieze, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('case_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`case_side_wainscot_${tag}`, makeRecessedPanel(0.026 * S, L.baseH - 0.12 * S, L.caseD - 0.16 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sidePanel.position.set(sgn * (L.caseW * 0.5 - 0.004 * S), baseY, 0);
        animGroup.add(sidePanel);

        for (const sz of [-1, 1]) {
            const cornerTrim = makeMesh(`case_corner_brass_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.022 * S, L.baseH + 0.01 * S, 0.022 * S, 0.006 * S, 1, smooth), matBrass);
            cornerTrim.position.set(sgn * (L.caseW * 0.5 - 0.008 * S), baseY, sz * (L.caseD * 0.5 - 0.008 * S));
            animGroup.add(cornerTrim);
        }
    }

    // 3. Rear Service Face (-Z): Compressor Louver Bay, Digital Temp Display & Prismatic Utility Drawer
    const louverW = L.caseW * 0.44;
    const louverH = L.baseH * 0.56;
    const louverX = L.caseW * 0.22;
    const louverY = L.plinthH + 0.08 * S + louverH * 0.5;
    const louverBay = markNamedPart(makeMesh('case_rear_louver_bay', makeRecessedPanel(louverW, louverH, 0.045 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matPlinth));
    louverBay.position.set(louverX, louverY, -L.caseD * 0.5 + 0.012 * S);
    animGroup.add(louverBay);

    for (let s = 0; s < 4; s++) {
        const slatY = louverY - louverH * 0.30 + s * (louverH * 0.20);
        const slat = makeMesh(`case_rear_louver_slat_${s + 1}`, makeRoundedBox(louverW - 0.06 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, smooth), matSteel);
        slat.position.set(louverX, slatY, -L.caseD * 0.5 - 0.004 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    const tempW = 0.16 * S;
    const tempH = 0.08 * S;
    const tempBox = markNamedPart(makeMesh('case_rear_temp_panel', makeRoundedBox(tempW, tempH, 0.022 * S, 0.005 * S, 1, smooth), matPlinth));
    tempBox.position.set(louverX, L.plinthH + L.baseH - 0.085 * S, -L.caseD * 0.5 - 0.004 * S);
    animGroup.add(tempBox);
    mountSurfaceDecal('case_rear_temp_decal', tempBox, matTempDecal, [tempW * 0.86, tempH * 0.78], { face: '-z', surfaceOffset: 0.0045 });

    const drawerX = -L.caseW * 0.24;
    const drawerY = L.plinthH + L.baseH - L.drawerH * 0.5 - 0.07 * S;
    const drawerHousing = makeMesh('case_rear_drawer_housing', makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.04 * S, 0.05 * S, 0.02 * S, 0.032 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark);
    drawerHousing.position.set(drawerX, drawerY, -L.caseD * 0.5 + 0.012 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_service_pivot', animGroup, [drawerX, drawerY, -L.caseD * 0.5 + 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_service_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('case_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('case_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.006 * S, 2, smooth)), matWoodDark);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('case_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, smooth)), matBrass);
    drawerPull.position.set(0, 0, -0.025 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 4. Marble Countertop Deck & Display Well
    const deckMesh = markNamedPart(makeMesh('case_marble_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.024 * S, L.deckH, L.caseD + 0.024 * S, 0.014 * S, bevSeg, smooth)), matMarble));
    deckMesh.position.set(0, L.plinthH + L.baseH + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const deckLiner = makeMesh('case_deck_steel_liner', makeRoundedBox(L.caseW - 0.14 * S, 0.012 * S, L.caseD - 0.16 * S, 0.004 * S, 1, smooth), matSteel);
    deckLiner.position.set(0, L.deckTopY + 0.002 * S, 0);
    animGroup.add(deckLiner);

    // 5. Upper Panoramic Glass Vitrine Frame & Panels
    const sideProfilePts = [
        [L.zRear, L.deckTopY - 0.006 * S],
        [L.zFrontBot, L.deckTopY - 0.006 * S],
        [L.zFrontTop, L.caseH],
        [L.zRear, L.caseH]
    ];
    const sideHolePts = [
        [L.zRear + 0.036 * S, L.deckTopY + 0.026 * S],
        [L.zFrontBot - 0.040 * S, L.deckTopY + 0.026 * S],
        [L.zFrontTop - 0.032 * S, L.caseH - 0.032 * S],
        [L.zRear + 0.036 * S, L.caseH - 0.032 * S]
    ];
    const sideFrameGeo = makeBeveledExtrude(sideProfilePts, 0.032 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [sideHolePts]
    });
    const sideGlassGeo = makeBeveledExtrude(sideHolePts, 0.010 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.caseW * 0.5 - 0.034 * S);
        const sFrame = markNamedPart(makeMesh(`case_vitrine_frame_${tag}`, sideFrameGeo, matBrass));
        sFrame.position.set(sx, 0, 0);
        const sGlass = makeMesh(`case_glass_side_${tag}`, sideGlassGeo, matGlass, false);
        sGlass.position.set(sx, 0, 0);
        animGroup.add(sFrame, sGlass);

        // Interior vertical chrome shelf-standard post
        const stdPost = makeMesh(`case_shelf_post_${tag}`, makeRoundedBox(0.020 * S, L.vitrineH - 0.04 * S, 0.024 * S, 0.005 * S, 1, smooth), matSteel);
        stdPost.position.set(sgn * (L.caseW * 0.5 - 0.075 * S), L.vitrineMidY, L.zRear + 0.065 * S);
        animGroup.add(stdPost);
    }
    sideFrameGeo.dispose();
    sideGlassGeo.dispose();

    // Top horizontal frame beams + top glass canopy + brass serving gallery rail
    const topD = L.zFrontTop - L.zRear;
    const topCenterZ = (L.zFrontTop + L.zRear) * 0.5;
    const topFrontBeam = makeMesh('case_top_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.04 * S, 0.028 * S, 0.032 * S, 0.007 * S, 2, smooth)), matBrass);
    topFrontBeam.position.set(0, L.caseH - 0.010 * S, L.zFrontTop - 0.012 * S);
    const topRearBeam = makeMesh('case_top_beam_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.04 * S, 0.028 * S, 0.032 * S, 0.007 * S, 2, smooth)), matBrass);
    topRearBeam.position.set(0, L.caseH - 0.010 * S, L.zRear + 0.012 * S);
    const topGlass = markNamedPart(makeMesh('case_glass_top', makeRoundedBox(L.caseW - 0.09 * S, 0.010 * S, topD - 0.03 * S, 0.003 * S, 1, smooth), matGlass, false));
    topGlass.position.set(0, L.caseH - 0.008 * S, topCenterZ);
    animGroup.add(topFrontBeam, topRearBeam, topGlass);

    // Top warm LED canopy light bar (under top front beam)
    const topLed = makeMesh('case_top_led_bar', makeRoundedBox(L.caseW - 0.14 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, smooth), matLed, false);
    topLed.position.set(0, L.caseH - 0.028 * S, L.zFrontTop - 0.030 * S);
    animGroup.add(topLed);

    // Top brass serving gallery rail (front & sides)
    const railH = 0.042 * S;
    for (const sgn of [-1, 1]) {
        const rx = sgn * (L.caseW * 0.5 - 0.09 * S);
        makeStrutBetween(`case_top_rail_post_${sgn > 0 ? 'l' : 'r'}_f`, [rx, L.caseH - 0.008 * S, L.zFrontTop - 0.024 * S], [rx, L.caseH + railH, L.zFrontTop - 0.024 * S], 0.007 * S, matBrass, { parent: animGroup });
        makeStrutBetween(`case_top_rail_post_${sgn > 0 ? 'l' : 'r'}_b`, [rx, L.caseH - 0.008 * S, L.zRear + 0.028 * S], [rx, L.caseH + railH, L.zRear + 0.028 * S], 0.007 * S, matBrass, { parent: animGroup });
        makeStrutBetween(`case_top_rail_side_${sgn > 0 ? 'l' : 'r'}`, [rx, L.caseH + railH, L.zRear + 0.028 * S], [rx, L.caseH + railH, L.zFrontTop - 0.024 * S], 0.007 * S, matBrass, { parent: animGroup });
    }
    makeStrutBetween('case_top_rail_front', [-(L.caseW * 0.5 - 0.09 * S), L.caseH + railH, L.zFrontTop - 0.024 * S], [L.caseW * 0.5 - 0.09 * S, L.caseH + railH, L.zFrontTop - 0.024 * S], 0.007 * S, matBrass, { parent: animGroup });

    // Slanted panoramic front glass pane + bottom trim bar
    const slantDz = L.zFrontBot - L.zFrontTop;
    const slantLen = Math.hypot(slantDz, L.vitrineH);
    const slantPitch = Math.atan2(slantDz, L.vitrineH);
    const frontGlass = markNamedPart(makeMesh('case_glass_front', makeRoundedBox(L.caseW - 0.08 * S, slantLen - 0.03 * S, 0.010 * S, 0.003 * S, 1, smooth), matGlass, false));
    frontGlass.position.set(0, L.vitrineMidY, (L.zFrontBot + L.zFrontTop) * 0.5);
    frontGlass.rotation.x = -slantPitch;
    const frontBotTrim = makeMesh('case_front_glass_rail', makeRoundedBox(L.caseW - 0.06 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, smooth), matBrass);
    frontBotTrim.position.set(0, L.deckTopY + 0.010 * S, L.zFrontBot - 0.006 * S);
    animGroup.add(frontGlass, frontBotTrim);

    // 6. Outward-Swinging Rear Glass Service Doors (-Z Face, Zero Shelf Clipping)
    const maxDoorRad = (102 * Math.PI) / 180;
    const doorConfigs = [
        { tag: 'l', hingeX: L.doorHingeX, leafDir: -1, limits: [-105, 0], openRad: -openAmount * maxDoorRad },
        { tag: 'r', hingeX: -L.doorHingeX, leafDir: 1, limits: [0, 105], openRad: openAmount * maxDoorRad }
    ];
    for (const cfg of doorConfigs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${cfg.tag}_pivot`, animGroup, [cfg.hingeX, L.vitrineMidY, L.doorZ], {
            role: 'service_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: cfg.limits }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${cfg.tag}_offset`, { rot: [0, cfg.openRad, 0] });
        const leafCx = cfg.leafDir * (L.doorW * 0.5 - 0.004 * S);
        const frameThick = 0.024 * S;
        const dFrameH = L.doorH;
        const dFrameW = L.doorW - 0.010 * S;

        // 4 perimeter stile/rail bars around clear glass leaf
        const topRail = makeMesh(`case_door_top_${cfg.tag}`, makeRoundedBox(dFrameW, frameThick, 0.020 * S, 0.005 * S, 1, smooth), matBrass);
        topRail.position.set(leafCx, dFrameH * 0.5 - frameThick * 0.5, 0);
        const botRail = makeMesh(`case_door_bot_${cfg.tag}`, makeRoundedBox(dFrameW, frameThick, 0.020 * S, 0.005 * S, 1, smooth), matBrass);
        botRail.position.set(leafCx, -dFrameH * 0.5 + frameThick * 0.5, 0);
        const outerStile = makeMesh(`case_door_stile_out_${cfg.tag}`, makeRoundedBox(frameThick, dFrameH - frameThick * 1.6, 0.020 * S, 0.005 * S, 1, smooth), matBrass);
        outerStile.position.set(cfg.leafDir * (frameThick * 0.5), 0, 0);
        const innerStile = makeMesh(`case_door_stile_in_${cfg.tag}`, makeRoundedBox(frameThick, dFrameH - frameThick * 1.6, 0.020 * S, 0.005 * S, 1, smooth), matBrass);
        innerStile.position.set(cfg.leafDir * (dFrameW - frameThick * 0.5), 0, 0);

        const dGlass = makeMesh(`case_door_glass_${cfg.tag}`, makeRoundedBox(dFrameW - frameThick * 1.8, dFrameH - frameThick * 1.8, 0.008 * S, 0.002 * S, 1, smooth), matGlass, false);
        dGlass.position.set(leafCx, 0, 0);

        const dHandle = makeMesh(`case_door_handle_${cfg.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, smooth)), matSteel);
        dHandle.position.set(cfg.leafDir * (dFrameW - 0.042 * S), 0, -0.020 * S);
        dOff.add(topRail, botRail, outerStile, innerStile, dGlass, dHandle);
    }

    // 7. Interior Glass Shelves, Brackets, LED Strips & Sculpted Artisan Pastries
    const shelfInnerW = L.caseW - 0.16 * S;
    const pastryLevels = [{ y: L.deckTopY + 0.008 * S, zMin: L.zRear + 0.10 * S, zMax: L.zFrontBot - 0.09 * S }];

    for (let t = 0; t < L.shelfTiers; t++) {
        const frac = (t + 1) / (L.shelfTiers + 1);
        const shelfY = L.deckTopY + L.vitrineH * frac;
        const frontGlassZAtY = L.zFrontBot + (L.zFrontTop - L.zFrontBot) * frac;
        const shelfZFront = frontGlassZAtY - 0.045 * S;
        const shelfZBack = L.zRear + 0.075 * S;
        const shelfD = Math.max(0.22 * S, shelfZFront - shelfZBack);
        const shelfCz = (shelfZFront + shelfZBack) * 0.5;

        const shelfGlass = markNamedPart(makeMesh(`case_shelf_glass_${t + 1}`, makeRoundedBox(shelfInnerW, 0.010 * S, shelfD, 0.003 * S, 1, smooth), matGlass, false));
        shelfGlass.position.set(0, shelfY, shelfCz);
        const shelfTrim = makeMesh(`case_shelf_trim_${t + 1}`, makeRoundedBox(shelfInnerW, 0.014 * S, 0.016 * S, 0.004 * S, 1, smooth), matSteel);
        shelfTrim.position.set(0, shelfY, shelfZFront);
        const shelfLed = makeMesh(`case_shelf_led_${t + 1}`, makeRoundedBox(shelfInnerW - 0.06 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, smooth), matLed, false);
        shelfLed.position.set(0, shelfY - 0.010 * S, shelfZFront - 0.016 * S);
        animGroup.add(shelfGlass, shelfTrim, shelfLed);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (L.caseW * 0.5 - 0.080 * S);
            makeStrutBetween(`case_shelf_bracket_${t + 1}_${sgn > 0 ? 'l' : 'r'}`, [bx, shelfY - 0.045 * S, shelfZBack - 0.01 * S], [bx, shelfY - 0.006 * S, shelfZFront - 0.02 * S], 0.008 * S, matSteel, { parent: animGroup });
        }

        pastryLevels.push({ y: shelfY + 0.005 * S, zMin: shelfZBack + 0.03 * S, zMax: shelfZFront - 0.03 * S });
        addSocket(`slot_${t + 1}`, animGroup, [0, shelfY + 0.006 * S, shelfCz], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    if (L.hasPastries) {
        const trayCols = L.caseW > 1.55 * S ? 3 : 2;
        const trayGap = 0.05 * S;
        const trayW = (shelfInnerW - 0.08 * S - trayGap * (trayCols - 1)) / trayCols;
        const rCup = 0.028 * S;
        const cupGeo = makeLatheProfile([[0, 0], [rCup * 0.78, 0], [rCup, 0.036 * S], [rCup * 0.92, 0.038 * S], [0, 0.038 * S]], 10);
        const icingGeo = makeLatheProfile([[0, 0], [rCup * 1.02, 0.004 * S], [rCup * 0.88, 0.022 * S], [rCup * 0.42, 0.038 * S], [0, 0.044 * S]], 10);
        const rBerry = 0.010 * S;
        const berryGeo = new THREE.SphereGeometry(rBerry, 8, 6);
        const croissantGeo = makeTaperedTube(
            [[-0.046 * S, 0.014 * S, 0.014 * S], [-0.022 * S, 0.022 * S, -0.006 * S], [0, 0.026 * S, -0.012 * S], [0.022 * S, 0.022 * S, -0.006 * S], [0.046 * S, 0.014 * S, 0.014 * S]],
            [0.010 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.010 * S],
            8, 6, { capEnds: true }
        );
        const bouleGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.0, seed: 17 });

        for (let lv = 0; lv < pastryLevels.length; lv++) {
            const lvl = pastryLevels[lv];
            const trayD = Math.min(0.32 * S, Math.max(0.18 * S, (lvl.zMax - lvl.zMin) * 0.86));
            const trayZ = (lvl.zMin + lvl.zMax) * 0.5;

            for (let c = 0; c < trayCols; c++) {
                const tx = -(shelfInnerW - 0.08 * S) * 0.5 + trayW * 0.5 + c * (trayW + trayGap);
                const tray = makeMesh(`pastry_tray_${lv}_${c}`, makeRoundedBox(trayW, 0.014 * S, trayD, 0.005 * S, 1, smooth), matTray);
                tray.position.set(tx, lvl.y + 0.007 * S, trayZ);
                animGroup.add(tray);

                // Brass mini price tag holder on front of tray
                const tagCard = makeMesh(`pastry_tag_${lv}_${c}`, makeRoundedBox(0.048 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, smooth), matBrass);
                tagCard.position.set(tx + trayW * 0.28, lvl.y + 0.022 * S, trayZ + trayD * 0.44);
                tagCard.rotation.x = -0.35;
                animGroup.add(tagCard);

                const pastryType = (lv + c) % 3;
                const itemY = lvl.y + 0.014 * S;
                if (pastryType === 0) {
                    // Golden croissants
                    for (let k = -1; k <= 1; k += 2) {
                        const cr = makeMesh(`pastry_croissant_${lv}_${c}_${k > 0 ? 'a' : 'b'}`, croissantGeo, matCrust);
                        cr.position.set(tx + k * trayW * 0.22, itemY, trayZ + (rand() - 0.5) * 0.03 * S);
                        cr.rotation.y = (rand() - 0.5) * 0.35;
                        animGroup.add(cr);
                    }
                } else if (pastryType === 1) {
                    // Frosted cupcakes with berry toppers
                    for (let k = -1; k <= 1; k++) {
                        const cx = tx + k * trayW * 0.26;
                        const cz = trayZ + (k === 0 ? -0.02 * S : 0.015 * S);
                        const cup = makeMesh(`pastry_cupcake_base_${lv}_${c}_${k + 1}`, cupGeo, matCrustDark);
                        cup.position.set(cx, itemY, cz);
                        const ice = makeMesh(`pastry_cupcake_icing_${lv}_${c}_${k + 1}`, icingGeo, (k + lv) % 2 === 0 ? matIcingA : matIcingB);
                        ice.position.set(cx, itemY + 0.034 * S, cz);
                        const ber = makeMesh(`pastry_cupcake_berry_${lv}_${c}_${k + 1}`, berryGeo, matBerry);
                        ber.position.set(cx, itemY + 0.078 * S, cz);
                        animGroup.add(cup, ice, ber);
                    }
                } else {
                    // Artisan sourdough boules / glazed tarts
                    for (let k = -1; k <= 1; k += 2) {
                        const bl = makeMesh(`pastry_boule_${lv}_${c}_${k > 0 ? 'a' : 'b'}`, bouleGeo, k > 0 ? matCrust : matCrustDark);
                        bl.position.set(tx + k * trayW * 0.22, itemY + 0.026 * S, trayZ);
                        bl.rotation.y = (rand() - 0.5) * 0.40;
                        animGroup.add(bl);
                    }
                }
            }
        }
        cupGeo.dispose();
        icingGeo.dispose();
        berryGeo.dispose();
        croissantGeo.dispose();
        bouleGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.caseH, topCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.caseH, topCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([plinth, baseCore, deckMesh], { name: 'col_bakery_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frontGlass, topGlass], { name: 'col_bakery_vitrine', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}