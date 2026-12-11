// Asset: apothecary_herb_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted apothecary herb cabinet with sliding herb drawers, recessed glass-door hutch, botanical decals, and glowing spirit lamp.

export const meta = {
    id: 'apothecary_herb_cabinet',
    name: 'Apothecary Herb Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['apothecary', 'herb', 'cabinet', 'furniture', 'interior', 'alchemy', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_apothecary', options: ['walnut_apothecary', 'sage_herbalist', 'ebony_alchemist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.42, step: 0.10 },
        hasUpperHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Apothecary Cabinet', values: { colorway: 'walnut_apothecary', accentColor: '', widthSpan: 1.18, hasUpperHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Herb Chest', values: { colorway: 'sage_herbalist', accentColor: '', widthSpan: 0.96, hasUpperHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Alchemist Hutch', values: { colorway: 'ebony_alchemist', accentColor: '', widthSpan: 1.42, hasUpperHutch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Apothecary', values: { colorway: 'walnut_apothecary', accentColor: '#FF9E2C', widthSpan: 1.18, hasUpperHutch: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Countertop Apothecary', values: { colorway: 'sage_herbalist', accentColor: '#00E5FF', widthSpan: 1.30, hasUpperHutch: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['apothecary_mortar_pestle', 'herb_drying_rack', 'alchemist_brewing_table', 'stained_glass_potion_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_apothecary', 'sage_herbalist', 'ebony_alchemist'], 'walnut_apothecary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.42, 1.18);
    const hasUpperHutch = options.hasUpperHutch !== undefined ? Boolean(options.hasUpperHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasUpperHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_apothecary: {
            wood: '#7A4E2D', trim: '#56341C', brass: '#D4A24C', glass: '#9ED8E8',
            ceramic: '#E8DEC8', herb: '#4F7A46', potion: '#2E9B72', glow: '#FF9E2C'
        },
        sage_herbalist: {
            wood: '#5E7863', trim: '#425847', brass: '#CFA052', glass: '#B2E4E8',
            ceramic: '#F0E6D2', herb: '#7A5692', potion: '#C96A3B', glow: '#FFD166'
        },
        ebony_alchemist: {
            wood: '#3A353D', trim: '#252128', brass: '#D8A84E', glass: '#8CC8E8',
            ceramic: '#C8C2B8', herb: '#3B8C5A', potion: '#8A3BC9', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_apothecary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cabW: widthSpan * S,
        cabD: 0.54 * S,
        legH: 0.11 * S,
        plinthH: 0.065 * S,
        carcassH: 0.655 * S,
        topThick: 0.05 * S,
        baseH: 0.88 * S,
        wallThick: 0.036 * S,
        drawerCols: 3,
        drawerRows: 3,
        drawerStroke: 0.28 * S,
        hutchW: (widthSpan - 0.06) * S,
        hutchH: 0.90 * S,
        hutchD: 0.34 * S,
        crownH: 0.095 * S,
        hasUpperHutch
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matWood = makeMat('mat_cab_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matCeramic = makeMat('mat_cab_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.44, metalness: 0.04
    });
    const matHerb = makeMat('mat_cab_herb', 'cloth_accent', {
        color: pal.herb, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matPotion = makeMat('mat_cab_potion', 'primary_surface', {
        color: pal.potion, roughness: 0.14, metalness: 0.08
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cab_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1B10';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F5E4BE';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HERBARIUM APOTHECARY', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.15, transparent: false });

    const matLabelDecal = makeCanvasDecal('mat_cab_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EFE2C6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B2412';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLORA', w * 0.5, h * 0.42, w - 36);
        ctx.strokeStyle = '#4F7A46';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.72);
        ctx.quadraticCurveTo(w * 0.5, h * 0.58, w * 0.76, h * 0.72);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0, transparent: false });

    const matBackSeal = makeCanvasDecal('mat_cab_back_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD', w * 0.5, h * 0.42, w * 0.62);
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText('NO. 14', w * 0.5, h * 0.62, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.2, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_apothecary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_glass) matByName.mat_cab_glass.color.set(p.glass);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_herb) matByName.mat_cab_herb.color.set(p.herb);
        if (matByName.mat_cab_potion) matByName.mat_cab_potion.color.set(p.potion);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.22);
            setNightEmissive(matByName.mat_cab_glow, g, 1.55);
        }
    });

    // ---- 1. LOWER CABINET BASE, TURNED FEET & CARCASS ----
    const baseGroup = makeGroup('cabinet_base_group');
    animGroup.add(baseGroup);

    const rFootBot = 0.024 * S;
    const rFootMid = 0.044 * S;
    const rFootTop = 0.036 * S;
    const footGeo = makeLatheProfile([
        [0, 0], [rFootBot, 0], [rFootBot * 1.1, 0.016 * S],
        [rFootMid, L.legH * 0.48], [rFootTop * 0.85, L.legH * 0.84],
        [rFootTop, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], lodSeg(12, 8));
    const footShoeGeo = makeLatheProfile([
        [0, 0], [rFootBot * 1.06, 0], [rFootBot * 1.15, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(10, 8));

    const footOffsetX = L.cabW * 0.5 - 0.085 * S;
    const footOffsetZ = L.cabD * 0.5 - 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`cab_foot_${tag}`, footGeo, matTrim));
            foot.position.set(sx * footOffsetX, 0, sz * footOffsetZ);
            const shoe = makeMesh(`cab_foot_shoe_${tag}`, footShoeGeo, matBrass);
            shoe.position.set(sx * footOffsetX, 0, sz * footOffsetZ);
            baseGroup.add(foot, shoe);
        }
    }
    footGeo.dispose();
    footShoeGeo.dispose();

    const plinthY = L.legH + L.plinthH * 0.5;
    const plinthMesh = markNamedPart(makeMesh('cab_plinth_base', makeRoundedBox(L.cabW - 0.016 * S, L.plinthH, L.cabD - 0.016 * S, 0.012 * S, 2, smoothVal), matTrim));
    plinthMesh.position.set(0, plinthY, 0);
    baseGroup.add(plinthMesh);

    const carcassBotY = L.legH + L.plinthH;
    const carcassCenterY = carcassBotY + L.carcassH * 0.5;
    const carcassW = L.cabW - 0.036 * S;
    const carcassD = L.cabD - 0.036 * S;

    const sideWainscotGeoL = makeRecessedPanel(L.wallThick, L.carcassH, carcassD, 0.055 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
    const sideWainscotGeoR = makeRecessedPanel(L.wallThick, L.carcassH, carcassD, 0.055 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
    const sidePanelL = markNamedPart(makeMesh('cab_side_panel_l', sideWainscotGeoL, matWood));
    sidePanelL.position.set(carcassW * 0.5 - L.wallThick * 0.5, carcassCenterY, 0);
    const sidePanelR = markNamedPart(makeMesh('cab_side_panel_r', sideWainscotGeoR, matWood));
    sidePanelR.position.set(-carcassW * 0.5 + L.wallThick * 0.5, carcassCenterY, 0);
    baseGroup.add(sidePanelL, sidePanelR);

    const backPanel = markNamedPart(makeMesh('cab_back_panel', makeRecessedPanel(carcassW - L.wallThick * 1.4, L.carcassH, L.wallThick, 0.06 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matTrim));
    backPanel.position.set(0, carcassCenterY, -carcassD * 0.5 + L.wallThick * 0.5);
    baseGroup.add(backPanel);
    mountSurfaceDecal('cab_back_guild_seal', backPanel, matBackSeal, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.014 * S
    });

    // Brass corner protection brackets on lower cabinet
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const brk = makeMesh(`cab_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
            brk.position.set(sx * (carcassW * 0.5 - 0.012 * S), carcassBotY + 0.022 * S, sz * (carcassD * 0.5 - 0.012 * S));
            baseGroup.add(brk);
        }
    }
    bracketGeo.dispose();

    // Inner divider lattice separating the 3x3 drawer bays
    const innerW = carcassW - L.wallThick * 2;
    const innerD = carcassD - L.wallThick;
    const colW = innerW / L.drawerCols;
    const rowH = L.carcassH / L.drawerRows;
    const frontZ = carcassD * 0.5;

    for (let c = 1; c < L.drawerCols; c++) {
        const divX = -innerW * 0.5 + colW * c;
        const vDiv = makeMesh(`cab_v_divider_${c}`, makeRoundedBox(0.018 * S, L.carcassH - 0.01 * S, innerD - 0.01 * S, 0.004 * S, 1, 2.5), matTrim);
        vDiv.position.set(divX, carcassCenterY, -0.005 * S);
        baseGroup.add(vDiv);
    }
    for (let r = 1; r < L.drawerRows; r++) {
        const divY = carcassBotY + rowH * r;
        const hDiv = makeMesh(`cab_h_divider_${r}`, makeRoundedBox(innerW - 0.008 * S, 0.018 * S, innerD - 0.01 * S, 0.004 * S, 1, 2.5), matTrim);
        hDiv.position.set(0, divY, -0.005 * S);
        baseGroup.add(hDiv);
    }

    // Countertop slab
    const counterMesh = markNamedPart(makeMesh('cab_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.topThick, L.cabD + 0.024 * S, 0.014 * S, 2, smoothVal)), matWood));
    counterMesh.position.set(0, L.baseH - L.topThick * 0.5, 0);
    baseGroup.add(counterMesh);

    // ---- 2. 3x3 APOTHECARY HERB DRAWERS (2 SLIDING PRISMATIC + 7 STATIC FRONTS) ----
    const dBoxW = colW - 0.024 * S;
    const dBoxH = rowH - 0.024 * S;
    const dBoxD = innerD - 0.03 * S;
    const pullPts = [
        [-0.038 * S, 0, 0],
        [-0.028 * S, -0.008 * S, 0.024 * S],
        [0, -0.012 * S, 0.030 * S],
        [0.028 * S, -0.008 * S, 0.024 * S],
        [0.038 * S, 0, 0]
    ];
    const pullGeo = makeTaperedTube(pullPts, 0.006 * S, 8, 6);
    const labelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.5));

    let drawerMainOff = null;

    for (let r = 0; r < L.drawerRows; r++) {
        for (let c = 0; c < L.drawerCols; c++) {
            const dx = -innerW * 0.5 + colW * (c + 0.5);
            const dy = carcassBotY + rowH * (r + 0.5);
            const isHeroSlide = (r === 2 && c === 1);
            const isAltSlide = (r === 1 && c === 0);

            if (isHeroSlide || isAltSlide) {
                const slideStroke = isHeroSlide ? L.drawerStroke : L.drawerStroke * 0.78;
                const slideRatio = isHeroSlide ? openAmount : openAmount * 0.55;
                const pivName = isHeroSlide ? 'drawer_main_pivot' : 'drawer_herb_l_pivot';
                const dPivot = markNamedPart(mountPivotAtLocal(pivName, animGroup, [dx, dy, frontZ], {
                    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                    limitsMeters: { z: [0, slideStroke] }, defaultOpenRatio: slideRatio
                }));
                const dOff = makeOffsetGroup(dPivot, `${pivName}_offset`, { pos: [0, 0, slideRatio * slideStroke] });
                if (isHeroSlide) drawerMainOff = dOff;

                const dBox = markNamedPart(makeMesh(`cab_drawer_box_${r}_${c}`, makeRecessedPanel(dBoxW, dBoxH, dBoxD, 0.016 * S, dBoxH * 0.76, 0.004 * S, { upAxis: '+y' }), matTrim));
                dBox.position.set(0, 0, -dBoxD * 0.5);
                const dFront = makeMesh(`cab_drawer_front_${r}_${c}`, bakeConvexEdgeHighlight(makeRoundedBox(dBoxW + 0.012 * S, dBoxH + 0.010 * S, 0.022 * S, 0.006 * S, 2, smoothVal)), matWood);
                dFront.position.set(0, 0, 0.006 * S);
                const dFrame = makeMesh(`cab_drawer_lbl_frame_${r}_${c}`, labelFrameGeo, matBrass);
                dFrame.position.set(0, dBoxH * 0.16, 0.020 * S);
                const dPull = makeMesh(`cab_drawer_pull_${r}_${c}`, pullGeo, matBrass);
                dPull.position.set(0, -dBoxH * 0.18, 0.015 * S);
                dOff.add(dBox, dFront, dFrame, dPull);

                mountSurfaceDecal(`cab_drawer_lbl_${r}_${c}`, dFrame, matLabelDecal, [0.072 * S, 0.032 * S], {
                    face: '+z', surfaceOffset: 0.0045 * S
                });

                // Dried herb bed + miniature corked herb vial inside sliding drawer
                const herbMound = makeMesh(`cab_drawer_herbs_${r}_${c}`, makeSmoothBlob(0.055 * S, {
                    wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.0, scaleX: (dBoxW * 0.36) / (0.055 * S), scaleY: 0.55, scaleZ: (dBoxD * 0.34) / (0.055 * S), seed: r * 7 + c + 3
                }), matHerb);
                herbMound.position.set(-dBoxW * 0.14, -dBoxH * 0.12, -dBoxD * 0.45);
                const miniVialGeo = makeLatheProfile([
                    [0, 0], [0.018 * S, 0], [0.020 * S, 0.045 * S], [0.010 * S, 0.062 * S],
                    [0.012 * S, 0.074 * S], [0, 0.074 * S]
                ], 8);
                const miniVial = makeMesh(`cab_drawer_vial_${r}_${c}`, miniVialGeo, isHeroSlide ? matGlow : matPotion);
                miniVial.position.set(dBoxW * 0.22, -dBoxH * 0.26, -dBoxD * 0.32);
                miniVial.rotation.set(0.25, 0.3, -0.35);
                dOff.add(herbMound, miniVial);
                miniVialGeo.dispose();
            } else {
                const dFront = makeMesh(`cab_drawer_front_${r}_${c}`, bakeConvexEdgeHighlight(makeRoundedBox(dBoxW + 0.010 * S, dBoxH + 0.008 * S, 0.024 * S, 0.006 * S, 2, smoothVal)), matWood);
                dFront.position.set(dx, dy, frontZ + 0.004 * S);
                const dFrame = makeMesh(`cab_drawer_lbl_frame_${r}_${c}`, labelFrameGeo, matBrass);
                dFrame.position.set(dx, dy + dBoxH * 0.16, frontZ + 0.019 * S);
                const dPull = makeMesh(`cab_drawer_pull_${r}_${c}`, pullGeo, matBrass);
                dPull.position.set(dx, dy - dBoxH * 0.18, frontZ + 0.014 * S);
                baseGroup.add(dFront, dFrame, dPull);

                mountSurfaceDecal(`cab_drawer_lbl_${r}_${c}`, dFrame, matLabelDecal, [0.072 * S, 0.032 * S], {
                    face: '+z', surfaceOffset: 0.0045 * S
                });
            }
        }
    }
    pullGeo.dispose();
    labelFrameGeo.dispose();

    // ---- 3. COUNTERTOP APOTHECARY PROPS (MORTAR, PESTLE & HERB BUNDLE) ----
    const counterTopY = L.baseH;
    const mortarX = -L.cabW * 0.28;
    const mortarZ = L.hasUpperHutch ? L.cabD * 0.34 : 0.04 * S;
    const rMortar = 0.068 * S;
    const mortarGeo = makeLatheProfile([
        [0, 0], [rMortar * 0.65, 0], [rMortar * 0.86, 0.028 * S],
        [rMortar, 0.075 * S], [rMortar * 1.05, 0.092 * S],
        [rMortar * 0.84, 0.092 * S], [rMortar * 0.72, 0.030 * S], [0, 0.022 * S]
    ], lodSeg(12, 8));
    const mortarMesh = markNamedPart(makeMesh('cab_mortar_bowl', mortarGeo, matCeramic));
    mortarMesh.position.set(mortarX, counterTopY - 0.003 * S, mortarZ);
    const pestleGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.065 * S],
        [0.015 * S, 0.135 * S], [0, 0.145 * S]
    ], 8);
    const pestleMesh = makeMesh('cab_mortar_pestle', pestleGeo, matCeramic);
    pestleMesh.position.set(mortarX + 0.012 * S, counterTopY + 0.025 * S, mortarZ - 0.008 * S);
    pestleMesh.rotation.set(0.18, 0.4, -0.46);
    baseGroup.add(mortarMesh, pestleMesh);
    mortarGeo.dispose();
    pestleGeo.dispose();

    // Dried herb bundle resting on right countertop ledge
    const bundleX = L.cabW * 0.28;
    const bundleZ = L.hasUpperHutch ? L.cabD * 0.35 : -0.02 * S;
    const herbBundle = makeMesh('cab_counter_herb_bundle', makeSmoothBlob(0.052 * S, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.4, scaleX: 1.65, scaleY: 0.62, scaleZ: 0.85, seed: 42
    }), matHerb);
    herbBundle.position.set(bundleX, counterTopY + 0.028 * S, bundleZ);
    herbBundle.rotation.y = (rand() - 0.5) * 0.3;
    const bundleTie = makeMesh('cab_herb_tie', makeRoundedBox(0.022 * S, 0.056 * S, 0.088 * S, 0.008 * S, 1, 2.4), matBrass);
    bundleTie.position.set(bundleX, counterTopY + 0.030 * S, bundleZ);
    baseGroup.add(herbBundle, bundleTie);

    // ---- 4. UPPER DISPLAY HUTCH WITH RECESSED CAVITY, GLASS DOORS & POTIONS ----
    let hutchGroup = null;
    if (L.hasUpperHutch) {
        hutchGroup = makeGroup('cabinet_hutch_group');
        animGroup.add(hutchGroup);

        const hutchZ = -L.cabD * 0.5 + L.hutchD * 0.5 + 0.018 * S;
        const hutchBotY = L.baseH - 0.006 * S;
        const hutchCenterY = hutchBotY + L.hutchH * 0.5;

        // True recessed cabinet carcass (+Z opening) so doors never sit over a blind wall
        const hutchBody = markNamedPart(makeMesh('cab_hutch_carcass', makeRecessedPanel(
            L.hutchW, L.hutchH, L.hutchD, 0.042 * S, L.hutchD - 0.048 * S, 0.008 * S, { upAxis: '+z' }
        ), matWood));
        hutchBody.position.set(0, hutchCenterY, hutchZ);
        hutchGroup.add(hutchBody);

        // Rear wainscoting accent on upper hutch -Z face
        const hutchBackTrim = makeMesh('cab_hutch_back_trim', makeRecessedPanel(
            L.hutchW - 0.08 * S, L.hutchH - 0.08 * S, 0.024 * S, 0.045 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }
        ), matTrim);
        hutchBackTrim.position.set(0, hutchCenterY, hutchZ - L.hutchD * 0.5 - 0.006 * S);
        hutchGroup.add(hutchBackTrim);

        // Interior display shelves
        const shelfW = L.hutchW - 0.088 * S;
        const shelfD = L.hutchD - 0.068 * S;
        const shelfY1 = hutchBotY + L.hutchH * 0.35;
        const shelfY2 = hutchBotY + L.hutchH * 0.68;
        const shelfGeo = makeRoundedBox(shelfW, 0.024 * S, shelfD, 0.005 * S, 1, 2.5);
        const shelf1 = markNamedPart(makeMesh('cab_hutch_shelf_low', shelfGeo, matTrim));
        shelf1.position.set(0, shelfY1, hutchZ + 0.012 * S);
        const shelf2 = markNamedPart(makeMesh('cab_hutch_shelf_high', shelfGeo, matTrim));
        shelf2.position.set(0, shelfY2, hutchZ + 0.012 * S);
        hutchGroup.add(shelf1, shelf2);
        shelfGeo.dispose();

        // Stepped crown cornice & botanical header plaque
        const crownY = hutchBotY + L.hutchH + L.crownH * 0.35;
        const crownTier1 = markNamedPart(makeMesh('cab_crown_frieze', makeRoundedBox(L.hutchW + 0.04 * S, L.crownH * 0.68, L.hutchD + 0.04 * S, 0.012 * S, 2, smoothVal), matTrim));
        crownTier1.position.set(0, crownY, hutchZ + 0.010 * S);
        const crownTier2 = makeMesh('cab_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW + 0.10 * S, L.crownH * 0.42, L.hutchD + 0.10 * S, 0.014 * S, 2, smoothVal)), matWood);
        crownTier2.position.set(0, crownY + L.crownH * 0.52, hutchZ + 0.018 * S);
        hutchGroup.add(crownTier1, crownTier2);

        const plaqueFrame = markNamedPart(makeMesh('cab_header_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW * 0.64, L.crownH * 0.58, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, crownTier1, '+z', 0.002 * S, [0, 0, 0], hutchGroup);
        mountSurfaceDecal('cab_header_plaque_text', plaqueFrame, matPlaqueDecal, [L.hutchW * 0.58, L.crownH * 0.44], {
            face: '+z', surfaceOffset: 0.0045 * S
        });

        // Interior apothecary bottles, stoneware crocks & glowing spirit lamp
        const rBottle = 0.036 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [rBottle * 0.85, 0], [rBottle, 0.03 * S], [rBottle * 0.96, 0.10 * S],
            [rBottle * 0.36, 0.135 * S], [rBottle * 0.44, 0.165 * S], [0, 0.165 * S]
        ], lodSeg(10, 8));
        const liquidGeo = makeLatheProfile([
            [0, 0.01 * S], [rBottle * 0.78, 0.012 * S], [rBottle * 0.82, 0.082 * S], [0, 0.085 * S]
        ], 8);
        const crockGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.052 * S, 0.04 * S], [0.048 * S, 0.115 * S],
            [0.038 * S, 0.132 * S], [0.046 * S, 0.148 * S], [0, 0.148 * S]
        ], lodSeg(10, 8));

        const shelfItems = [
            { x: -shelfW * 0.34, y: hutchBotY + 0.040 * S, kind: 'crock' },
            { x: -shelfW * 0.10, y: hutchBotY + 0.040 * S, kind: 'bottle' },
            { x: shelfW * 0.14, y: hutchBotY + 0.040 * S, kind: 'bottle' },
            { x: shelfW * 0.35, y: hutchBotY + 0.040 * S, kind: 'crock' },
            { x: -shelfW * 0.32, y: shelfY1 + 0.012 * S, kind: 'bottle' },
            { x: 0, y: shelfY1 + 0.012 * S, kind: 'lamp' },
            { x: shelfW * 0.32, y: shelfY1 + 0.012 * S, kind: 'crock' },
            { x: -shelfW * 0.24, y: shelfY2 + 0.012 * S, kind: 'crock' },
            { x: shelfW * 0.22, y: shelfY2 + 0.012 * S, kind: 'bottle' }
        ];

        shelfItems.forEach((it, idx) => {
            const jz = hutchZ + 0.015 * S + (rand() - 0.5) * 0.03 * S;
            if (it.kind === 'crock') {
                const crock = makeMesh(`cab_herb_crock_${idx}`, crockGeo, matCeramic);
                crock.position.set(it.x, it.y, jz);
                hutchGroup.add(crock);
            } else if (it.kind === 'bottle') {
                const liq = makeMesh(`cab_potion_liq_${idx}`, liquidGeo, matPotion);
                liq.position.set(it.x, it.y, jz);
                const glass = makeMesh(`cab_potion_jar_${idx}`, bottleGeo, matGlass, false);
                glass.position.set(it.x, it.y, jz);
                hutchGroup.add(liq, glass);
            } else {
                const lampBase = makeMesh('cab_spirit_lamp_base', makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.5), matBrass);
                lampBase.position.set(it.x, it.y + 0.011 * S, jz);
                const lampCore = markNamedPart(makeMesh('cab_spirit_lamp_core', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false));
                lampCore.position.set(it.x, it.y + 0.068 * S, jz);
                const lampGlobe = makeMesh('cab_spirit_lamp_globe', new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.095 * S, 10), matGlass, false);
                lampGlobe.position.set(it.x, it.y + 0.070 * S, jz);
                const lampCap = makeMesh('cab_spirit_lamp_cap', makeRoundedBox(0.078 * S, 0.018 * S, 0.078 * S, 0.006 * S, 1, 2.5), matBrass);
                lampCap.position.set(it.x, it.y + 0.125 * S, jz);
                hutchGroup.add(lampBase, lampCore, lampGlobe, lampCap);
            }
        });
        bottleGeo.dispose();
        liquidGeo.dispose();
        crockGeo.dispose();

        // Twin outward-swinging glass doors (door_l_pivot at +X swings +Y outward; door_r_pivot at -X swings -Y outward)
        const doorW = (L.hutchW - 0.092 * S) * 0.5;
        const doorH = L.hutchH - 0.088 * S;
        const doorThick = 0.024 * S;
        const stileW = 0.036 * S;
        const doorFrontZ = hutchZ + L.hutchD * 0.5 + 0.004 * S;
        const openRad = openAmount * 1.48;

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.hutchW * 0.5 - 0.044 * S);
            const limitsY = sgn > 0 ? [0, 115] : [-115, 0];
            const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, hutchCenterY, doorFrontZ], {
                role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
            }));
            const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openRad, 0] });
            const dirIn = -sgn;
            const cx = dirIn * doorW * 0.5;

            const stileOuter = makeMesh(`cab_door_${tag}_stile_out`, makeRoundedBox(stileW, doorH, doorThick, 0.005 * S, 1, 2.5), matWood);
            stileOuter.position.set(dirIn * stileW * 0.5, 0, 0);
            const stileInner = makeMesh(`cab_door_${tag}_stile_in`, makeRoundedBox(stileW, doorH, doorThick, 0.005 * S, 1, 2.5), matWood);
            stileInner.position.set(dirIn * (doorW - stileW * 0.5), 0, 0);

            const railW = doorW - stileW * 2 + 0.004 * S;
            const railTop = makeMesh(`cab_door_${tag}_rail_top`, makeRoundedBox(railW, stileW, doorThick, 0.005 * S, 1, 2.5), matWood);
            railTop.position.set(cx, doorH * 0.5 - stileW * 0.5, 0);
            const railBot = makeMesh(`cab_door_${tag}_rail_bot`, makeRoundedBox(railW, stileW, doorThick, 0.005 * S, 1, 2.5), matWood);
            railBot.position.set(cx, -doorH * 0.5 + stileW * 0.5, 0);

            const mullionH = makeMesh(`cab_door_${tag}_mullion_h`, makeRoundedBox(railW, 0.016 * S, doorThick * 0.72, 0.003 * S, 1, 2.5), matTrim);
            mullionH.position.set(cx, 0, 0.004 * S);
            const mullionV = makeMesh(`cab_door_${tag}_mullion_v`, makeRoundedBox(0.016 * S, doorH - stileW * 2, doorThick * 0.72, 0.003 * S, 1, 2.5), matTrim);
            mullionV.position.set(cx, 0, -0.004 * S);

            const paneMesh = markNamedPart(makeMesh(`cab_door_${tag}_glass`, makeRoundedBox(railW - 0.006 * S, doorH - stileW * 2 - 0.006 * S, 0.006 * S, 0.001 * S, 1, 2.5), matGlass, false));
            paneMesh.position.set(cx, 0, 0);

            const knobMesh = makeMesh(`cab_door_${tag}_knob`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
            knobMesh.position.set(dirIn * (doorW - stileW * 0.5), -0.04 * S, doorThick * 0.5 + 0.014 * S);

            for (const hy of [-doorH * 0.34, doorH * 0.34]) {
                const hingeStrap = makeMesh(`cab_door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.046 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBrass);
                hingeStrap.position.set(dirIn * 0.018 * S, hy, doorThick * 0.5 + 0.004 * S);
                dOff.add(hingeStrap);
            }

            dOff.add(stileOuter, stileInner, railTop, railBot, mullionH, mullionV, paneMesh, knobMesh);
        }
    } else {
        // Standalone glowing apothecary lantern on countertop when upper hutch is omitted
        const lx = 0, lz = -0.08 * S;
        const lampBase = makeMesh('cab_counter_lamp_base', makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5), matBrass);
        lampBase.position.set(lx, counterTopY + 0.012 * S, lz);
        const lampCore = markNamedPart(makeMesh('cab_counter_lamp_core', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false));
        lampCore.position.set(lx, counterTopY + 0.075 * S, lz);
        const lampGlobe = makeMesh('cab_counter_lamp_globe', new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.105 * S, 10), matGlass, false);
        lampGlobe.position.set(lx, counterTopY + 0.076 * S, lz);
        const lampCap = makeMesh('cab_counter_lamp_cap', makeRoundedBox(0.092 * S, 0.020 * S, 0.092 * S, 0.006 * S, 1, 2.5), matBrass);
        lampCap.position.set(lx, counterTopY + 0.136 * S, lz);
        baseGroup.add(lampBase, lampCore, lampGlobe, lampCap);
    }

    // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, L.baseH, L.hasUpperHutch ? L.cabD * 0.32 : 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    if (drawerMainOff) {
        addSocket('interior_socket', drawerMainOff, [0, -0.01 * S, -dBoxD * 0.45], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'vfx_status']
        });
    }
    if (L.hasUpperHutch) {
        const hutchZ = -L.cabD * 0.5 + L.hutchD * 0.5 + 0.018 * S;
        addSocket('slot_1', animGroup, [-L.hutchW * 0.18, L.baseH + L.hutchH * 0.35 + 0.012 * S, hutchZ + 0.02 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'vfx_status']
        });
        addSocket('slot_2', animGroup, [L.hutchW * 0.18, L.baseH + L.hutchH * 0.68 + 0.012 * S, hutchZ + 0.02 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'vfx_status']
        });
        addSocket('top_stack', animGroup, [0, L.baseH + L.hutchH + L.crownH * 0.90, hutchZ + 0.015 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    } else {
        addSocket('top_stack', animGroup, [0, L.baseH, 0], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(baseGroup, { name: 'col_cabinet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hutchGroup) {
        addAutoCollider(hutchGroup, { name: 'col_cabinet_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}