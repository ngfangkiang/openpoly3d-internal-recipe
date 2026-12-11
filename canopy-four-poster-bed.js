// Asset: canopy_four_poster_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'canopy_four_poster_bed',
    name: 'Canopy Four-Poster Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bed_sleep', 'seat_point', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'canopy', 'four_poster', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_walnut', options: ['royal_walnut', 'ivory_atelier', 'velvet_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        canopyDrapes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Walnut Canopy', values: { colorway: 'royal_walnut', accentColor: '', widthSpan: 1.65, canopyDrapes: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ivory Frame', values: { colorway: 'ivory_atelier', accentColor: '', widthSpan: 1.35, canopyDrapes: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Velvet King', values: { colorway: 'velvet_noir', accentColor: '#D4A24C', widthSpan: 1.95, canopyDrapes: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lantern Night Suite', values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', widthSpan: 1.65, canopyDrapes: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Frame Atelier', values: { colorway: 'ivory_atelier', accentColor: '#00E5FF', widthSpan: 1.80, canopyDrapes: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_bedside_nightstand', 'tufted_bedroom_bench', 'vintage_wardrobe_armoire', 'brass_vanity_mirror_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_walnut', 'ivory_atelier', 'velvet_noir'], 'royal_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.95, 1.65);
    const canopyDrapes = options.canopyDrapes !== undefined ? Boolean(options.canopyDrapes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, canopyDrapes, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_walnut: {
            wood: '#7A4B2A', woodDark: '#5A341B', brass: '#D4A24C',
            sheet: '#F6EFE4', duvet: '#8C2F3E', throwCloth: '#34584C',
            drape: '#EFE5D6', book: '#2F5278', glow: '#FF9E2C'
        },
        ivory_atelier: {
            wood: '#D9C9B2', woodDark: '#B59E82', brass: '#C9A45C',
            sheet: '#FAF7F0', duvet: '#6B8BA4', throwCloth: '#C7946B',
            drape: '#F7F3EA', book: '#8C434B', glow: '#FFE3A0'
        },
        velvet_noir: {
            wood: '#3A322E', woodDark: '#26201D', brass: '#D8AB56',
            sheet: '#EDE6DB', duvet: '#2F435E', throwCloth: '#7D3548',
            drape: '#C9C0B4', book: '#4E6B50', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = widthSpan * S;
    const bedD = 2.12 * S;
    const postHalfW = 0.046 * S;
    const postX = bedW * 0.5 - postHalfW;
    const postZ = bedD * 0.5 - postHalfW;
    const innerSpanW = (postX - postHalfW) * 2;
    const drawerW = Math.min(0.68 * S, (innerSpanW - 0.10 * S) * 0.5);

    const L = strictLayout({
        S, bedW, bedD, postH: 2.18 * S, postX, postZ, postHalfW,
        rPost: 0.042 * S, rSpindle: 0.015 * S, rButton: 0.015 * S,
        rBolster: 0.088 * S, rLantern: 0.048 * S, rBulb: 0.020 * S,
        legFootH: 0.13 * S, baseBotY: 0.13 * S, baseTopY: 0.36 * S,
        mattressBotY: 0.32 * S, mattressH: 0.20 * S, mattressTopY: 0.52 * S,
        duvetTopY: 0.548 * S, headboardTopY: 1.44 * S, footboardTopY: 0.66 * S,
        testerY: 2.02 * S, testerH: 0.078 * S,
        innerSpanW, drawerW, drawerH: 0.145 * S, drawerD: 0.58 * S,
        drawerY: 0.215 * S, drawerStroke: 0.36 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSheet = makeMat('mat_bed_sheet', 'primary_surface', { color: pal.sheet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matDuvet = makeMat('mat_bed_duvet', 'cloth_accent', { color: pal.duvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matThrow = makeMat('mat_bed_throw', 'secondary_trim', { color: pal.throwCloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matDrape = makeMat('mat_bed_drape', 'cloth_accent', { color: pal.drape, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBook = makeMat('mat_bed_book', 'secondary_trim', { color: pal.book, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_bed_glass', 'glass_clear', {
        color: '#D8F0FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_headboard_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2618';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = w * 0.02;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.70, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#F2CE7E';
        ctx.font = `bold ${Math.round(w * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RD', cx, cy + h * 0.02, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_sheet) matByName.mat_bed_sheet.color.set(p.sheet);
        if (matByName.mat_bed_duvet) matByName.mat_bed_duvet.color.set(p.duvet);
        if (matByName.mat_bed_throw) matByName.mat_bed_throw.color.set(p.throwCloth);
        if (matByName.mat_bed_drape) matByName.mat_bed_drape.color.set(p.drape);
        if (matByName.mat_bed_book) matByName.mat_bed_book.color.set(p.book);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.65);
        }
    });

    const bodyMeshes = [];
    const headboardMeshes = [];
    const canopyMeshes = [];

    // 1. Four Turned Corner Posts + Plinth Blocks + Brass Ferrules & Finials
    const postGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.05 * S], [0.044 * S, 0.095 * S], [0.032 * S, 0.13 * S],
        [0.038 * S, 0.38 * S], [0.046 * S, 0.43 * S], [0.036 * S, 0.48 * S],
        [0.038 * S, 0.72 * S], [0.033 * S, 1.25 * S], [0.031 * S, 1.88 * S],
        [0.042 * S, 1.94 * S], [0.036 * S, 1.98 * S], [0.044 * S, 2.08 * S], [0, 2.08 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.039 * S, 0.052 * S], [0.034 * S, 0.060 * S], [0, 0.060 * S]], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.044 * S, 0.022 * S], [0.024 * S, 0.042 * S],
        [0.036 * S, 0.082 * S], [0.018 * S, 0.118 * S], [0.006 * S, 0.138 * S], [0, 0.142 * S]
    ], 12);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.26 * S, 0.106 * S, 0.014 * S, 2, L.smooth));
    const upperBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.11 * S, 0.104 * S, 0.012 * S, 2, L.smooth));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postX;
            const pz = sz * L.postZ;
            const post = markNamedPart(makeMesh(`bed_post_${tag}`, postGeo, matWood));
            post.position.set(px, 0, pz);
            const fer = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(px, 0, pz);
            const plinth = makeMesh(`bed_post_plinth_${tag}`, plinthGeo, matWoodDark);
            plinth.position.set(px, 0.255 * S, pz);
            const upBlock = makeMesh(`bed_post_capblock_${tag}`, upperBlockGeo, matWoodDark);
            upBlock.position.set(px, L.testerY, pz);
            const finial = makeMesh(`bed_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, 2.07 * S, pz);
            animGroup.add(post, fer, plinth, upBlock, finial);
            bodyMeshes.push(plinth);
            canopyMeshes.push(upBlock, finial);
        }
    }
    postGeo.dispose(); ferruleGeo.dispose(); finialGeo.dispose(); plinthGeo.dispose(); upperBlockGeo.dispose();

    // 2. Bed Base Side Rails, Recessed Drawer Housing & Platform Deck
    const sideRailLen = L.postZ * 2 - 0.08 * S;
    const sideRailH = L.baseTopY - L.baseBotY;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, sideRailH, sideRailLen, 0.012 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`bed_side_rail_${tag}`, sideRailGeo, matWood));
        rail.position.set(sx * L.postX, (L.baseBotY + L.baseTopY) * 0.5, 0);
        const trim = makeMesh(`bed_side_trim_${tag}`, makeRoundedBox(0.068 * S, 0.026 * S, sideRailLen - 0.06 * S, 0.006 * S, 1, 2.5), matWoodDark);
        trim.position.set(sx * L.postX, L.baseBotY + 0.016 * S, 0);
        animGroup.add(rail, trim);
        bodyMeshes.push(rail);
    }
    sideRailGeo.dispose();

    const deckMesh = makeMesh('bed_platform_deck', makeRoundedBox(L.innerSpanW + 0.04 * S, 0.048 * S, sideRailLen, 0.010 * S, 1, 2.5), matWoodDark);
    deckMesh.position.set(0, L.baseTopY - 0.046 * S, 0);
    const rearApron = makeMesh('bed_rear_apron', makeRoundedBox(L.innerSpanW + 0.04 * S, sideRailH, 0.052 * S, 0.010 * S, 2, L.smooth), matWood);
    rearApron.position.set(0, (L.baseBotY + L.baseTopY) * 0.5, -L.postZ);
    const frontUpperRail = makeMesh('bed_front_upper_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.04 * S, 0.064 * S, 0.056 * S, 0.010 * S, 2, L.smooth)), matWood);
    frontUpperRail.position.set(0, L.baseTopY - 0.032 * S, L.postZ);
    const drawerBayHousing = makeMesh('bed_drawer_bay_housing', makeRecessedPanel(L.innerSpanW - 0.02 * S, 0.17 * S, 0.62 * S, 0.024 * S, 0.56 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark);
    drawerBayHousing.position.set(0, L.drawerY, L.postZ - 0.34 * S);
    const drawerDivider = makeMesh('bed_drawer_center_divider', makeRoundedBox(0.028 * S, 0.165 * S, 0.58 * S, 0.005 * S, 1, 2.5), matWoodDark);
    drawerDivider.position.set(0, L.drawerY, L.postZ - 0.32 * S);
    animGroup.add(deckMesh, rearApron, frontUpperRail, drawerBayHousing, drawerDivider);
    bodyMeshes.push(deckMesh, frontUpperRail);

    // 3. Two Articulated Prismatic Under-Bed Storage Drawers (+Z Slide)
    let drawerLOff = null;
    let drawerROff = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const dx = sx * (L.drawerW * 0.5 + 0.022 * S);
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, L.drawerY, L.postZ - 0.01 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        const box = markNamedPart(makeMesh(`bed_drawer_box_${tag}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
        box.position.set(0, 0, -L.drawerD * 0.5);
        const front = makeMesh(`bed_drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matWood);
        front.position.set(0, 0, 0.010 * S);
        const pullBar = makeMesh(`bed_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
        pullBar.position.set(0, 0, 0.032 * S);
        for (const pxOff of [-0.048 * S, 0.048 * S]) {
            const peg = makeMesh(`bed_drawer_peg_${tag}_${pxOff > 0 ? 'a' : 'b'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
            peg.position.set(pxOff, 0, 0.020 * S);
            off.add(peg);
        }
        if (sx > 0) {
            const foldedLinen = makeMesh('bed_drawer_folded_linen', makeRoundedBox(L.drawerW * 0.62, 0.052 * S, L.drawerD * 0.48, 0.014 * S, 2, 2.2), matSheet);
            foldedLinen.position.set(0, -0.018 * S, -L.drawerD * 0.45);
            foldedLinen.rotation.y = 0.05;
            off.add(foldedLinen);
            drawerLOff = off;
        } else {
            drawerROff = off;
        }
        off.add(box, front, pullBar);
    }

    // 4. Ornate Arched Headboard (-Z) with Front Tufting & Rear Wainscoting Crest
    const hbW = L.innerSpanW + 0.04 * S;
    const hbBotY = 0.34 * S;
    const hbMidY = 1.24 * S;
    const hbArchPts = [
        [-hbW * 0.5, hbBotY], [hbW * 0.5, hbBotY],
        [hbW * 0.5, hbMidY], [hbW * 0.34, hbMidY + 0.09 * S],
        [hbW * 0.14, L.headboardTopY - 0.02 * S], [0, L.headboardTopY],
        [-hbW * 0.14, L.headboardTopY - 0.02 * S], [-hbW * 0.34, hbMidY + 0.09 * S],
        [-hbW * 0.5, hbMidY]
    ];
    const hbSlab = markNamedPart(makeMesh('bed_headboard_frame', bakeConvexEdgeHighlight(makeBeveledExtrude(hbArchPts, 0.068 * S, 0.014 * S, { cornerRadius: 0.028 * S, bevelSegments: 2 })), matWood));
    hbSlab.position.set(0, 0, -L.postZ);
    const hbCushionW = hbW - 0.16 * S;
    const hbCushionH = 0.78 * S;
    const hbCushionY = 0.84 * S;
    const hbCushion = markNamedPart(makeMesh('bed_headboard_tufted_pad', makeRoundedBox(hbCushionW, hbCushionH, 0.062 * S, 0.030 * S, 3, 2.2), matDuvet));
    hbCushion.position.set(0, hbCushionY, -L.postZ + 0.044 * S);
    animGroup.add(hbSlab, hbCushion);
    headboardMeshes.push(hbSlab, hbCushion);

    const btnGeo = makeLatheProfile([[0, 0], [L.rButton, 0.004 * S], [L.rButton * 0.82, 0.012 * S], [0, 0.014 * S]], 8);
    const tuftCols = [-0.30, 0, 0.30];
    const tuftRows = [-0.18, 0.18];
    for (const [ci, cxFrac] of tuftCols.entries()) {
        for (const [ri, cyFrac] of tuftRows.entries()) {
            const btn = makeMesh(`bed_hb_tuft_${ci}_${ri}`, btnGeo, matBrass);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(cxFrac * hbCushionW, hbCushionY + cyFrac * hbCushionH, -L.postZ + 0.072 * S);
            animGroup.add(btn);
        }
    }
    btnGeo.dispose();

    const hbRearPanel = markNamedPart(makeMesh('bed_headboard_rear_wainscot', makeRecessedPanel(hbW - 0.14 * S, 0.72 * S, 0.026 * S, 0.055 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
    hbRearPanel.position.set(0, 0.82 * S, -L.postZ - 0.044 * S);
    const hbCrestFrame = makeMesh('bed_headboard_rear_medallion', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.016 * S], [0, 0.016 * S]], 16), matBrass);
    hbCrestFrame.rotation.x = -Math.PI * 0.5;
    mountOnBounds(hbCrestFrame, hbRearPanel, '-z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('decal_headboard_crest_face', hbCrestFrame, crestDecalMat, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });
    animGroup.add(hbRearPanel);
    headboardMeshes.push(hbRearPanel);

    // 5. Footboard Top Rail & Turned Spindles (+Z)
    const fbCapRail = markNamedPart(makeMesh('bed_footboard_cap_rail', bakeConvexEdgeHighlight(makeRoundedBox(hbW, 0.056 * S, 0.068 * S, 0.014 * S, 2, L.smooth)), matWood));
    fbCapRail.position.set(0, L.footboardTopY, L.postZ);
    animGroup.add(fbCapRail);
    bodyMeshes.push(fbCapRail);

    const spindleCount = widthSpan >= 1.80 ? 7 : 5;
    const spindleH = L.footboardTopY - L.baseTopY + 0.03 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0], [L.rSpindle, 0], [L.rSpindle * 0.8, spindleH * 0.25],
        [L.rSpindle * 1.25, spindleH * 0.50], [L.rSpindle * 0.8, spindleH * 0.75],
        [L.rSpindle, spindleH], [0, spindleH]
    ], 8);
    for (let i = 0; i < spindleCount; i++) {
        const u = spindleCount > 1 ? i / (spindleCount - 1) - 0.5 : 0;
        const sp = makeMesh(`bed_foot_spindle_${i}`, spindleGeo, matWoodDark);
        sp.position.set(u * (L.innerSpanW - 0.22 * S), L.baseTopY - 0.015 * S, L.postZ);
        animGroup.add(sp);
    }
    spindleGeo.dispose();

    // 6. Plush Mattress, Draped Duvet, Folded Throw, Pillows & Asymmetric Book
    const mattW = L.innerSpanW - 0.02 * S;
    const mattD = L.bedD - 0.24 * S;
    const mattress = markNamedPart(makeMesh('bed_mattress', makeRoundedBox(mattW, L.mattressH, mattD, 0.052 * S, 3, 2.25), matSheet));
    mattress.position.set(0, L.mattressBotY + L.mattressH * 0.5, 0.01 * S);

    const duvetD = mattD * 0.68;
    const duvetZ = 0.24 * S;
    const duvet = markNamedPart(makeMesh('bed_duvet_quilt', makeRoundedBox(mattW + 0.044 * S, 0.115 * S, duvetD, 0.048 * S, 3, 2.2), matDuvet));
    duvet.position.set(0, L.mattressTopY - 0.022 * S, duvetZ);
    const cuffSheet = makeMesh('bed_duvet_fold_cuff', makeRoundedBox(mattW + 0.056 * S, 0.072 * S, 0.24 * S, 0.030 * S, 2, 2.2), matSheet);
    cuffSheet.position.set(0, L.mattressTopY + 0.008 * S, duvetZ - duvetD * 0.5 + 0.11 * S);

    const throwTop = markNamedPart(makeMesh('bed_throw_runner', makeRoundedBox(mattW + 0.068 * S, 0.036 * S, 0.44 * S, 0.016 * S, 2, 2.3), matThrow));
    throwTop.position.set(0, L.duvetTopY + 0.006 * S, L.postZ - 0.36 * S);
    for (const sx of [-1, 1]) {
        const flap = makeMesh(`bed_throw_flap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.24 * S, 0.42 * S, 0.012 * S, 2, 2.3), matThrow);
        flap.position.set(sx * (mattW * 0.5 + 0.026 * S), L.mattressTopY - 0.095 * S, L.postZ - 0.36 * S);
        flap.rotation.z = sx * 0.06;
        animGroup.add(flap);
    }
    animGroup.add(mattress, duvet, cuffSheet, throwTop);
    bodyMeshes.push(mattress, duvet);

    const pillowW = Math.min(0.62 * S, mattW * 0.41);
    const euroGeo = makeRoundedBox(pillowW, 0.34 * S, 0.14 * S, 0.055 * S, 3, 2.15);
    const sleepGeo = makeRoundedBox(pillowW * 0.92, 0.15 * S, 0.34 * S, 0.058 * S, 3, 2.15);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (pillowW * 0.52 + 0.02 * S);
        const euro = markNamedPart(makeMesh(`bed_pillow_euro_${tag}`, euroGeo, matThrow));
        euro.position.set(px, L.mattressTopY + 0.13 * S, -L.postZ + 0.20 * S);
        euro.rotation.set(-0.26, sx * -0.05, 0);
        const sleep = markNamedPart(makeMesh(`bed_pillow_sleep_${tag}`, sleepGeo, matSheet));
        sleep.position.set(px, L.mattressTopY + 0.072 * S, -L.postZ + 0.40 * S);
        sleep.rotation.set(0.22, sx * 0.04, 0);
        animGroup.add(euro, sleep);
    }
    euroGeo.dispose(); sleepGeo.dispose();

    const bolsterLen = Math.min(0.54 * S, mattW * 0.36);
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5], [L.rBolster * 0.72, -bolsterLen * 0.46], [L.rBolster, -bolsterLen * 0.32],
        [L.rBolster * 1.04, 0], [L.rBolster, bolsterLen * 0.32],
        [L.rBolster * 0.72, bolsterLen * 0.46], [0, bolsterLen * 0.5]
    ], 12);
    const bolster = markNamedPart(makeMesh('bed_pillow_bolster', bolsterGeo, matDuvet));
    bolster.rotation.set(0, 0.08, Math.PI * 0.5);
    bolster.position.set(-0.08 * S, L.mattressTopY + 0.085 * S, -L.postZ + 0.62 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // Asymmetric Cozy Bedside Book on Right Foot Corner
    const bookCover = markNamedPart(makeMesh('bed_accent_book', makeRoundedBox(0.18 * S, 0.032 * S, 0.24 * S, 0.006 * S, 1, 2.6), matBook));
    bookCover.position.set(-mattW * 0.28, L.duvetTopY + 0.038 * S, L.postZ - 0.38 * S);
    bookCover.rotation.y = 0.28;
    const bookPages = makeMesh('bed_accent_book_pages', makeRoundedBox(0.162 * S, 0.022 * S, 0.222 * S, 0.003 * S, 1, 2.6), matSheet);
    bookPages.position.set(0.006 * S, 0, 0);
    bookCover.add(bookPages);
    animGroup.add(bookCover);

    // 7. Upper Canopy Tester Frame, Crown Cornice & Corner Scroll Brackets
    const testerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.02 * S, L.testerH, 0.062 * S, 0.012 * S, 2, L.smooth));
    const testerSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.testerH, sideRailLen + 0.02 * S, 0.012 * S, 2, L.smooth));
    const corniceFrontGeo = makeRoundedBox(L.bedW + 0.08 * S, 0.034 * S, 0.086 * S, 0.008 * S, 2, 2.5);
    const corniceSideGeo = makeRoundedBox(0.086 * S, 0.034 * S, L.bedD + 0.08 * S, 0.008 * S, 2, 2.5);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const beam = markNamedPart(makeMesh(`bed_tester_rail_${tag}`, testerFrontGeo, matWood));
        beam.position.set(0, L.testerY, sz * L.postZ);
        const cornice = makeMesh(`bed_cornice_${tag}`, corniceFrontGeo, matWoodDark);
        cornice.position.set(0, L.testerY + L.testerH * 0.5 + 0.016 * S, sz * (L.postZ + 0.014 * S));
        animGroup.add(beam, cornice);
        canopyMeshes.push(beam, cornice);
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`bed_tester_side_${tag}`, testerSideGeo, matWood));
        beam.position.set(sx * L.postX, L.testerY, 0);
        const cornice = makeMesh(`bed_cornice_side_${tag}`, corniceSideGeo, matWoodDark);
        cornice.position.set(sx * (L.postX + 0.014 * S), L.testerY + L.testerH * 0.5 + 0.016 * S, 0);
        animGroup.add(beam, cornice);
        canopyMeshes.push(beam, cornice);
    }
    const centerCrossBeam = makeMesh('bed_tester_cross_beam', makeRoundedBox(L.innerSpanW + 0.02 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.5), matWoodDark);
    centerCrossBeam.position.set(0, L.testerY + 0.008 * S, 0);
    animGroup.add(centerCrossBeam);
    canopyMeshes.push(centerCrossBeam);
    testerFrontGeo.dispose(); testerSideGeo.dispose(); corniceFrontGeo.dispose(); corniceSideGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brkGeo = makeTaperedTube([
                [sx * L.postX, L.testerY - 0.19 * S, sz * L.postZ],
                [sx * (L.postX - 0.06 * S), L.testerY - 0.08 * S, sz * (L.postZ - 0.06 * S)],
                [sx * (L.postX - 0.16 * S), L.testerY - 0.02 * S, sz * (L.postZ - 0.16 * S)]
            ], [0.012 * S, 0.015 * S, 0.011 * S], 8, 6);
            const brk = makeMesh(`bed_corner_bracket_${tag}`, brkGeo, matBrass);
            animGroup.add(brk);
            brkGeo.dispose();
        }
    }

    // 8. Twin Hanging Brass Reading Lanterns on Rear Posts (Warm Localized Night Glow)
    const lanternCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 0.65, 0.036 * S], [0.014 * S, 0.056 * S], [0, 0.060 * S]], 10);
    const lanternBaseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [L.rLantern * 1.02, 0.022 * S], [L.rLantern * 0.96, 0.030 * S], [0, 0.030 * S]], 10);
    const lanternGlassGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.86, 0], [L.rLantern * 0.92, 0.105 * S], [0, 0.105 * S]], 10);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const anchorX = sx * L.postX;
        const anchorY = 1.38 * S;
        const anchorZ = -L.postZ;
        const hangX = anchorX - sx * 0.13 * S;
        const hangZ = anchorZ + 0.14 * S;
        makeStrutBetween(`bed_lantern_arm_${tag}`, [anchorX, anchorY, anchorZ], [hangX, anchorY + 0.04 * S, hangZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`bed_lantern_chain_${tag}`, [hangX, anchorY + 0.04 * S, hangZ], [hangX, anchorY - 0.04 * S, hangZ], 0.006 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

        const cap = markNamedPart(makeMesh(`bed_lantern_cap_${tag}`, lanternCapGeo, matBrass));
        cap.position.set(hangX, anchorY - 0.088 * S, hangZ);
        const glass = makeMesh(`bed_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
        glass.position.set(hangX, anchorY - 0.192 * S, hangZ);
        const lBase = makeMesh(`bed_lantern_base_${tag}`, lanternBaseGeo, matBrass);
        lBase.position.set(hangX, anchorY - 0.218 * S, hangZ);
        const bulb = makeMesh(`bed_lantern_bulb_${tag}`, bulbGeo, matGlow, false);
        bulb.position.set(hangX, anchorY - 0.140 * S, hangZ);
        animGroup.add(cap, glass, lBase, bulb);
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); bulbGeo.dispose();

    // 9. Canopy Drapes, Top Cloth Ceiling & Scalloped Valances (canopyDrapes structure knob)
    if (canopyDrapes) {
        const ceilingGeo = makeSubdividedSheet(L.innerSpanW + 0.04 * S, L.bedD - 0.12 * S, 0.012 * S, {
            segX: 8, segY: 8, curveZ: -0.055 * S, pleatAmp: 0.010 * S, pleatCount: 6, centered: true
        });
        const ceiling = markNamedPart(makeMesh('bed_canopy_ceiling_cloth', ceilingGeo, matDrape, false));
        ceiling.rotation.x = Math.PI * 0.5;
        ceiling.position.set(0, L.testerY + 0.018 * S, 0);
        animGroup.add(ceiling);
        ceilingGeo.dispose();

        const valFrontGeo = makeSubdividedSheet(L.bedW + 0.04 * S, 0.17 * S, 0.010 * S, {
            segX: 12, segY: 3, pleatAmp: 0.016 * S, pleatCount: 10, curveZ: 0.018 * S, centered: false
        });
        const valSideGeo = makeSubdividedSheet(L.bedD + 0.04 * S, 0.17 * S, 0.010 * S, {
            segX: 14, segY: 3, pleatAmp: 0.016 * S, pleatCount: 12, curveZ: 0.018 * S, centered: false
        });
        for (const sz of [-1, 1]) {
            const val = makeMesh(`bed_canopy_valance_${sz > 0 ? 'f' : 'b'}`, valFrontGeo, matDrape, false);
            val.position.set(0, L.testerY + 0.01 * S, sz * (L.postZ + 0.056 * S));
            if (sz < 0) val.rotation.y = Math.PI;
            animGroup.add(val);
        }
        for (const sx of [-1, 1]) {
            const val = makeMesh(`bed_canopy_valance_${sx > 0 ? 'l' : 'r'}`, valSideGeo, matDrape, false);
            val.position.set(sx * (L.postX + 0.056 * S), L.testerY + 0.01 * S, 0);
            val.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(val);
        }
        valFrontGeo.dispose(); valSideGeo.dispose();

        // Sculpted Hourglass Gathered Corner Curtains + Brass Tieback Rings
        const pleatedRing = [];
        const ringN = 12;
        for (let i = 0; i < ringN; i++) {
            const a = (i / ringN) * Math.PI * 2;
            const wave = 1.0 + 0.14 * Math.cos(a * 5);
            pleatedRing.push([Math.cos(a) * wave, Math.sin(a) * wave]);
        }
        const tieGeo = makeLatheProfile([[0.054 * S, 0], [0.068 * S, 0.012 * S], [0.068 * S, 0.030 * S], [0.054 * S, 0.042 * S], [0.050 * S, 0.021 * S], [0.054 * S, 0]], 12);
        const tieY = 0.96 * S;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.postX + 0.024 * S);
                const cz = sz * (L.postZ + 0.024 * S);
                const inX = -sx * 0.065 * S;
                const inZ = -sz * 0.065 * S;
                const curtainGeo = makeLoftSurface([
                    [cx + inX * 1.4, L.testerY - 0.02 * S, cz + inZ * 1.4],
                    [cx + inX * 0.9, 1.54 * S, cz + inZ * 0.9],
                    [cx, tieY, cz],
                    [cx + inX * 0.35, 0.54 * S, cz + inZ * 0.35],
                    [cx + inX * 0.55, 0.15 * S, cz + inZ * 0.55]
                ], [
                    { t: 0.0, profile: pleatedRing, scaleX: 0.125 * S, scaleY: 0.125 * S },
                    { t: 0.28, profile: pleatedRing, scaleX: 0.105 * S, scaleY: 0.105 * S },
                    { t: 0.56, profile: pleatedRing, scaleX: 0.056 * S, scaleY: 0.056 * S },
                    { t: 0.80, profile: pleatedRing, scaleX: 0.095 * S, scaleY: 0.095 * S },
                    { t: 1.0, profile: pleatedRing, scaleX: 0.122 * S, scaleY: 0.122 * S }
                ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0] });
                const curtain = markNamedPart(makeMesh(`bed_corner_drape_${tag}`, curtainGeo, matDrape, false));
                const tie = makeMesh(`bed_drape_tieback_${tag}`, tieGeo, matBrass);
                tie.position.set(cx, tieY - 0.021 * S, cz);
                animGroup.add(curtain, tie);
                curtainGeo.dispose();
            }
        }
        tieGeo.dispose();
    }

    // 10. Hardware Sockets & Low-Poly Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, L.bedD * 0.22], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.duvetTopY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    if (drawerLOff) addSocket('interior_socket', drawerLOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerROff) addSocket('slot_1', drawerROff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(bodyMeshes, { name: 'col_bed_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headboardMeshes, { name: 'col_bed_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(canopyMeshes, { name: 'col_bed_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}