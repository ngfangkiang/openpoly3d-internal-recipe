// Asset: tall_wood_bookcase | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Recessed upper book bays, twin lower hinged doors, prismatic mid drawer, brass crown sconce & rear paneling.

export const meta = {
    id: 'tall_wood_bookcase',
    name: 'Tall Wood Bookcase',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookcase', 'bookshelf', 'library', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'honey_oak', 'ebony_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Library', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.05, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Honey Oak', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 0.85, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Archive', values: { colorway: 'ebony_mahogany', accentColor: '', widthSpan: 1.30, shelfTiers: 5, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Glow', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 1.05, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Low Credenza', values: { colorway: 'honey_oak', accentColor: '#FFF2A6', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_reading_armchair', 'wooden_study_desk', 'brass_floor_lamp', 'vintage_rolling_ladder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'honey_oak', 'ebony_mahogany'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.85, 1.30, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.35;
    const bevSeg = roleProfile.bevelSegments || 2;

    const PALETTES = {
        warm_walnut: { wood: '#8B5A32', darkWood: '#5C391E', brass: '#D4A24C', vase: '#4A8E8C', glow: '#FF9E2C', plaqueBg: '#3D2614' },
        honey_oak: { wood: '#C5935A', darkWood: '#8A6032', brass: '#C89B45', vase: '#D66B4F', glow: '#FFF2A6', plaqueBg: '#4C331A' },
        ebony_mahogany: { wood: '#5A342B', darkWood: '#381E1A', brass: '#E0B25A', vase: '#C9A96E', glow: '#FFB84D', plaqueBg: '#261412' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const caseW = widthSpan * S;
    const caseD = 0.40 * S;
    const footH = 0.065 * S;
    const plinthH = 0.075 * S;
    const cabH = 0.48 * S;
    const drawerBayH = 0.165 * S;
    const tierH = 0.255 * S;
    const upperH = shelfTiers * tierH;
    const crownLowerH = 0.048 * S;
    const crownTopH = 0.036 * S;
    const wallThick = 0.036 * S;
    const backThick = 0.026 * S;
    const plinthTopY = footH + plinthH;
    const cabTopY = plinthTopY + cabH;
    const drawerTopY = cabTopY + drawerBayH;
    const upperTopY = drawerTopY + upperH;
    const caseH = upperTopY + crownLowerH + crownTopH;

    const L = strictLayout({
        S, shelfTiers, caseW, caseD, caseH,
        footH, plinthH, cabH, drawerBayH, tierH, upperH,
        crownLowerH, crownTopH, wallThick, backThick,
        plinthTopY, cabTopY, drawerTopY, upperTopY,
        innerW: caseW - wallThick * 2,
        innerD: caseD - backThick,
        drawerW: caseW - wallThick * 2 - 0.014 * S,
        drawerH: drawerBayH - 0.028 * S,
        drawerD: caseD - backThick - 0.025 * S,
        drawerStroke: 0.24 * S,
        doorW: (caseW - wallThick * 2 - 0.012 * S) * 0.5,
        doorH: cabH - 0.034 * S,
        doorThick: 0.024 * S
    });

    const matWood = makeMat('mat_case_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_case_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_case_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBookRed = makeMat('mat_book_red', 'cloth_accent', { color: '#B83A46', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookBlue = makeMat('mat_book_blue', 'primary_surface', { color: '#2F5E9E', roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matBookGreen = makeMat('mat_book_green', 'cloth_accent', { color: '#356E4C', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookCream = makeMat('mat_book_cream', 'secondary_trim', { color: '#E8DEC8', roughness: 0.84, metalness: 0.01, microKind: 'cloth' });
    const matBookLeather = makeMat('mat_book_leather', 'secondary_trim', { color: '#6E4125', roughness: 0.70, metalness: 0.03, microKind: 'leather' });
    const matVase = makeMat('mat_decor_vase', 'primary_surface', { color: pal.vase, roughness: 0.14, metalness: 0.08, surfaceFinish: 'glossy' });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_exlibris_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
        if (matByName.mat_case_dark_wood) matByName.mat_case_dark_wood.color.set(p.darkWood);
        if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
        if (matByName.mat_decor_vase) matByName.mat_decor_vase.color.set(p.vase);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.20);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Turned Bun Feet & Continuous Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.034 * S, L.footH * 0.42],
        [0.028 * S, L.footH * 0.78], [0.036 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], lodSeg(12, 8));
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.027 * S, L.footH * 0.28], [0, L.footH * 0.28]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.caseW * 0.5 - 0.075 * S);
            const fz = sz * (L.caseD * 0.5 - 0.068 * S);
            const foot = markNamedPart(makeMesh(`bookcase_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(fx, 0, fz);
            const ferrule = makeMesh(`bookcase_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(fx, 0, fz);
            animGroup.add(foot, ferrule);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinth = markNamedPart(makeMesh('bookcase_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.plinthH, L.caseD + 0.032 * S, 0.012 * S, bevSeg, smooth)), matDarkWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Enclosed Cabinet Bay (True Recessed Cavity + Inner Shelf + Twin Hinged Doors)
    const cabBody = markNamedPart(makeMesh('bookcase_lower_bay', makeRecessedPanel(L.caseW, L.cabH, L.caseD, L.wallThick, L.innerD, 0.008 * S, { upAxis: '+z' }), matWood));
    cabBody.position.set(0, L.plinthTopY + L.cabH * 0.5, 0);
    const cabInnerShelf = makeMesh('bookcase_lower_inner_shelf', makeRoundedBox(L.innerW - 0.006 * S, 0.020 * S, L.innerD - 0.035 * S, 0.004 * S, 1, smooth), matDarkWood);
    cabInnerShelf.position.set(0, L.plinthTopY + L.cabH * 0.5, -L.backThick * 0.5 - 0.010 * S);
    animGroup.add(cabBody, cabInnerShelf);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.006 * S, 0.012 * S],
        [0.014 * S, 0.020 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(10, 8));
    knobGeo.rotateX(Math.PI * 0.5);

    const hingeGeo = makeLatheProfile([
        [0, -0.016 * S], [0.007 * S, -0.016 * S], [0.007 * S, 0.016 * S], [0, 0.016 * S]
    ], 8);

    const doorMaxRad = 1.45;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.innerW * 0.5 - 0.002 * S);
        const hingeY = L.plinthTopY + L.cabH * 0.5;
        const hingeZ = L.caseD * 0.5 - 0.006 * S;
        const doorLimits = sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] };
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: doorLimits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * doorMaxRad, 0] });
        const panelX = -sgn * (L.doorW * 0.5);
        const doorPanel = makeMesh(`bookcase_door_${tag}`, makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }), matWood);
        doorPanel.position.set(panelX, 0, L.doorThick * 0.5);

        const escutcheon = makeMesh(`door_escutcheon_${tag}`, makeRoundedBox(0.022 * S, 0.052 * S, 0.006 * S, 0.003 * S, 1, smooth), matBrass);
        escutcheon.position.set(-sgn * (L.doorW - 0.038 * S), 0.02 * S, L.doorThick + 0.003 * S);
        const doorKnob = makeMesh(`door_knob_${tag}`, knobGeo, matBrass);
        doorKnob.position.set(-sgn * (L.doorW - 0.038 * S), 0.02 * S, L.doorThick + 0.005 * S);
        doorOff.add(doorPanel, escutcheon, doorKnob);

        for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
            const barrel = makeMesh(`door_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
            barrel.position.set(0, hy, 0.006 * S);
            doorOff.add(barrel);
        }
    }
    hingeGeo.dispose();

    // 3. Middle Prismatic Drawer Bay (True Recessed Housing + Sliding Drawer Box)
    const drawerBay = markNamedPart(makeMesh('bookcase_drawer_bay', makeRecessedPanel(L.caseW, L.drawerBayH, L.caseD, L.wallThick, L.innerD, 0.007 * S, { upAxis: '+z' }), matDarkWood));
    drawerBay.position.set(0, L.cabTopY + L.drawerBayH * 0.5, 0);
    animGroup.add(drawerBay);

    const drawerCenterY = L.cabTopY + L.drawerBayH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup, [0, drawerCenterY, L.caseD * 0.5 - 0.010 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_mid_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bookcase_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bookcase_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.006 * S, bevSeg, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sx of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.020 * S, 0.006 * S, 1, smooth)), matBrass);
        pull.position.set(sx * (L.drawerW * 0.26), 0, 0.025 * S);
        drawerOff.add(pull);
    }

    const drawerLedger = makeMesh('drawer_inner_ledger', makeRoundedBox(0.18 * S, 0.026 * S, 0.13 * S, 0.004 * S, 1, smooth), matBookLeather);
    drawerLedger.position.set(-L.drawerW * 0.16, -L.drawerH * 0.26, -L.drawerD * 0.44);
    drawerLedger.rotation.y = 0.08;
    const drawerPages = makeMesh('drawer_inner_pages', makeRoundedBox(0.172 * S, 0.018 * S, 0.124 * S, 0.002 * S, 1, smooth), matBookCream);
    drawerPages.position.set(-L.drawerW * 0.156, -L.drawerH * 0.26, -L.drawerD * 0.438);
    drawerPages.rotation.y = 0.08;
    drawerOff.add(drawerLedger, drawerPages);
    knobGeo.dispose();

    // 4. Upper Open Bookcase Body + Fluted Pilasters + Adjustable Shelves
    const upperBody = markNamedPart(makeMesh('bookcase_upper_body', makeRecessedPanel(L.caseW, L.upperH, L.caseD, L.wallThick, L.innerD, 0.008 * S, { upAxis: '+z' }), matWood));
    upperBody.position.set(0, L.drawerTopY + L.upperH * 0.5, 0);
    animGroup.add(upperBody);

    const waistRail = makeMesh('bookcase_waist_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.024 * S, 0.024 * S, L.caseD + 0.020 * S, 0.006 * S, bevSeg, smooth)), matDarkWood);
    waistRail.position.set(0, L.drawerTopY, 0);
    animGroup.add(waistRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = makeMesh(`bookcase_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.upperH - 0.02 * S, 0.016 * S, 0.004 * S, 1, smooth)), matDarkWood);
        pilaster.position.set(sgn * (L.caseW * 0.5 - L.wallThick * 0.5), L.drawerTopY + L.upperH * 0.5, L.caseD * 0.5 + 0.006 * S);
        animGroup.add(pilaster);
    }

    const pinGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.014 * S], [0, 0.014 * S]], 6);
    pinGeo.rotateZ(Math.PI * 0.5);

    const shelfSurfaceYs = [L.drawerTopY + 0.018 * S];
    for (let t = 1; t < L.shelfTiers; t++) {
        const sy = L.drawerTopY + t * L.tierH;
        const shelfThick = 0.024 * S;
        const shelf = markNamedPart(makeMesh(`bookcase_shelf_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, shelfThick, L.innerD - 0.012 * S, 0.005 * S, 1, smooth)), matWood));
        shelf.position.set(0, sy, -L.backThick * 0.5 + 0.004 * S);
        animGroup.add(shelf);
        shelfSurfaceYs.push(sy + shelfThick * 0.5);

        for (const sx of [-1, 1]) {
            const pin = makeMesh(`shelf_pin_${t}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            pin.position.set(sx * (L.innerW * 0.5 - 0.004 * S), sy - shelfThick * 0.5 - 0.005 * S, L.caseD * 0.34);
            animGroup.add(pin);
        }
    }
    pinGeo.dispose();

    // 5. Curated Books, Brass Bookends & Sculpted Ceramic Vase
    const bookMats = [matBookRed, matBookBlue, matBookGreen, matBookLeather, matBookCream];
    const bookZBase = -L.backThick * 0.5 + 0.03 * S;

    for (let tierIdx = 0; tierIdx < shelfSurfaceYs.length; tierIdx++) {
        const floorY = shelfSurfaceYs[tierIdx];
        const maxBookH = L.tierH - 0.055 * S;
        const isVaseTier = tierIdx === shelfSurfaceYs.length - 1;
        const isStackTier = tierIdx === 1;

        let cursorX = -L.innerW * 0.5 + 0.038 * S;
        const rightLimit = isVaseTier ? L.innerW * 0.14 : (isStackTier ? L.innerW * 0.08 : L.innerW * 0.5 - 0.045 * S);
        let bIdx = 0;

        while (cursorX + 0.042 * S < rightLimit && bIdx < 11) {
            const bw = (0.028 + rand() * 0.018) * S;
            const bh = maxBookH * (0.72 + rand() * 0.24);
            const bd = (0.19 + rand() * 0.045) * S;
            const bMat = bookMats[(tierIdx * 3 + bIdx) % bookMats.length];
            const book = makeMesh(`book_t${tierIdx}_${bIdx}`, makeRoundedBox(bw, bh, bd, 0.004 * S, 1, 2.4), bMat);
            const microTilt = (rand() - 0.5) * 0.055;
            book.position.set(cursorX + bw * 0.5, floorY + bh * 0.5 - 0.002 * S, bookZBase + (rand() - 0.5) * 0.018 * S);
            book.rotation.z = microTilt;
            animGroup.add(book);

            if (bIdx % 3 === 0) {
                const band = makeMesh(`book_band_t${tierIdx}_${bIdx}`, makeRoundedBox(bw + 0.003 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.5), matBrass);
                band.position.set(book.position.x, floorY + bh * 0.72, book.position.z + bd * 0.5 + 0.002 * S);
                band.rotation.z = microTilt;
                animGroup.add(band);
            }

            cursorX += bw + 0.005 * S;
            bIdx++;
        }

        const bookendX = cursorX + 0.012 * S;
        if (bookendX < L.innerW * 0.5 - 0.035 * S) {
            const endPlate = makeMesh(`bookend_t${tierIdx}`, makeRoundedBox(0.014 * S, 0.12 * S, 0.11 * S, 0.004 * S, 1, smooth), matBrass);
            endPlate.position.set(bookendX, floorY + 0.058 * S, bookZBase + 0.02 * S);
            animGroup.add(endPlate);
        }

        if (isStackTier) {
            const sx = L.innerW * 0.28;
            for (let k = 0; k < 3; k++) {
                const sw = (0.19 - k * 0.016) * S;
                const sh = 0.030 * S;
                const sd = (0.145 - k * 0.008) * S;
                const flatBook = makeMesh(`book_stack_${k}`, makeRoundedBox(sw, sh, sd, 0.004 * S, 1, 2.4), bookMats[(k + 1) % bookMats.length]);
                flatBook.position.set(sx, floorY + sh * 0.5 + k * sh - 0.002 * S, bookZBase + 0.02 * S);
                flatBook.rotation.y = (k - 1) * 0.09;
                animGroup.add(flatBook);
            }
            const brassOrb = makeMesh('shelf_brass_orb', new THREE.SphereGeometry(0.034 * S, 10, 8), matBrass);
            brassOrb.position.set(sx, floorY + 0.090 * S + 0.032 * S, bookZBase + 0.02 * S);
            animGroup.add(brassOrb);
        }

        if (isVaseTier) {
            const vaseGeo = makeLatheProfile([
                [0, 0], [0.036 * S, 0], [0.056 * S, 0.055 * S], [0.050 * S, 0.115 * S],
                [0.024 * S, 0.150 * S], [0.032 * S, 0.180 * S], [0.024 * S, 0.180 * S], [0, 0.145 * S]
            ], lodSeg(14, 10));
            const vase = markNamedPart(makeMesh('shelf_ceramic_vase', vaseGeo, matVase));
            vase.position.set(L.innerW * 0.30, floorY - 0.002 * S, bookZBase + 0.025 * S);
            animGroup.add(vase);
            vaseGeo.dispose();
        }
    }

    // 6. Stepped Crown Cornice Molding, Brass Plaque & Library Picture-Light
    const crownLower = markNamedPart(makeMesh('bookcase_crown_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.044 * S, L.crownLowerH, L.caseD + 0.038 * S, 0.010 * S, bevSeg, smooth)), matDarkWood));
    crownLower.position.set(0, L.upperTopY + L.crownLowerH * 0.5, 0);
    const crownTop = markNamedPart(makeMesh('bookcase_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.088 * S, L.crownTopH, L.caseD + 0.078 * S, 0.012 * S, bevSeg, smooth)), matWood));
    crownTop.position.set(0, L.upperTopY + L.crownLowerH + L.crownTopH * 0.5, 0);
    animGroup.add(crownLower, crownTop);

    const plaqueFrame = makeMesh('bookcase_plaque_frame', makeRoundedBox(0.16 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, smooth), matBrass);
    mountOnBounds(plaqueFrame, crownLower, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bookcase_plaque_face', plaqueFrame, matPlaqueDecal, [0.146 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.004 * S });

    const lampBase = makeMesh('crown_lamp_base', makeRoundedBox(0.11 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, smooth), matBrass);
    lampBase.position.set(0, L.caseH + 0.009 * S, L.caseD * 0.32);
    animGroup.add(lampBase);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`crown_lamp_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.036 * S, L.caseH + 0.015 * S, L.caseD * 0.32], [sx * 0.065 * S, L.caseH + 0.045 * S, L.caseD * 0.5 + 0.11 * S], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }
    const lampHood = markNamedPart(makeMesh('crown_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.028 * S, 0.046 * S, 0.010 * S, 2, smooth)), matBrass));
    lampHood.position.set(0, L.caseH + 0.042 * S, L.caseD * 0.5 + 0.125 * S);
    lampHood.rotation.x = 0.28;
    const lampBulb = makeMesh('crown_lamp_bulb', makeRoundedBox(0.24 * S, 0.012 * S, 0.022 * S, 0.005 * S, 1, 2.4), matLampGlow, false);
    lampBulb.position.set(0, L.caseH + 0.028 * S, L.caseD * 0.5 + 0.122 * S);
    lampBulb.rotation.x = 0.28;
    animGroup.add(lampHood, lampBulb);

    // 7. Rear (-Z) Architectural Detailing (Paneled Wainscot + Anti-Tip Brass Brackets)
    const rearPanelH = L.caseH - L.plinthTopY - L.crownTopH - 0.08 * S;
    const rearPanel = markNamedPart(makeMesh('bookcase_rear_panel', makeRecessedPanel(L.caseW - 0.09 * S, rearPanelH, 0.020 * S, 0.036 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }), matDarkWood));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthTopY + rearPanelH * 0.5 + 0.02 * S, -L.caseD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    const rearCrossbar = makeMesh('bookcase_rear_crossbar', makeRoundedBox(L.caseW - 0.14 * S, 0.034 * S, 0.014 * S, 0.003 * S, 1, smooth), matWood);
    rearCrossbar.position.set(0, L.drawerTopY, -L.caseD * 0.5 - 0.012 * S);
    animGroup.add(rearCrossbar);

    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`rear_antitip_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.046 * S, 0.018 * S, 0.004 * S, 1, smooth), matBrass);
        bracket.position.set(sx * (L.caseW * 0.36), L.upperTopY - 0.04 * S, -L.caseD * 0.5 - 0.014 * S);
        animGroup.add(bracket);
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('top_stack', animGroup, [0, L.caseH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    for (let i = 0; i < Math.min(3, shelfSurfaceYs.length); i++) {
        addSocket(`shelf_slot_${i + 1}`, animGroup, [0, shelfSurfaceYs[i], 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    }
    addAutoCollider(animGroup, { name: 'col_bookcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}