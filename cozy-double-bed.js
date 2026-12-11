// Asset: cozy_double_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cozy_double_bed',
    name: 'Cozy Double Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bed_sleep', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'double_bed', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_linen', options: ['walnut_linen', 'nordic_oak', 'midnight_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 1.60, min: 1.40, max: 1.80, step: 0.05 },
        hasReadingLights: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Linen Double', values: { colorway: 'walnut_linen', accentColor: '', bedWidth: 1.60, hasReadingLights: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Full', values: { colorway: 'nordic_oak', accentColor: '', bedWidth: 1.40, hasReadingLights: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Velvet Open', values: { colorway: 'midnight_velvet', accentColor: '', bedWidth: 1.80, hasReadingLights: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Bedtime Reading Glow', values: { colorway: 'walnut_linen', accentColor: '#FF9E2C', bedWidth: 1.65, hasReadingLights: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Oak Frame', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', bedWidth: 1.50, hasReadingLights: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'bedroom_wardrobe', 'vanity_dressing_table', 'plush_bedroom_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_linen', 'nordic_oak', 'midnight_velvet'], 'walnut_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 1.40, 1.80, 1.60);
    const hasReadingLights = options.hasReadingLights !== undefined ? Boolean(options.hasReadingLights) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasReadingLights, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothHero = roleProfile.smoothness || 2.35;

    const PALETTES = {
        walnut_linen: {
            wood: '#855632', woodDark: '#5E3B20', brass: '#D4A24C',
            sheet: '#FFF6E5', duvet: '#4B7763', accentCloth: '#C96A4B',
            tuft: '#E8DEC8', ceramic: '#F4EDE1', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA97E', woodDark: '#A67F54', brass: '#B8C4D0',
            sheet: '#F8F9FB', duvet: '#5C7FA3', accentCloth: '#E2B45A',
            tuft: '#E5E9EF', ceramic: '#E8EEF4', glow: '#FFE79A'
        },
        midnight_velvet: {
            wood: '#4B362A', woodDark: '#2E211B', brass: '#D8AE56',
            sheet: '#F5EFE6', duvet: '#2C3E58', accentCloth: '#B54252',
            tuft: '#3C4E6B', ceramic: '#E8DFD3', glow: '#FFB14A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_linen;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = bedWidth * S;
    const bedL = 2.08 * S;
    const legH = 0.16 * S;
    const frameBotY = 0.14 * S;
    const frameH = 0.22 * S;
    const frameTopY = frameBotY + frameH;
    const mattressH = 0.20 * S;
    const mattressTopY = frameTopY - 0.04 * S + mattressH;
    const duvetH = 0.08 * S;
    const duvetTopY = mattressTopY + duvetH * 0.65;
    const headboardH = 1.14 * S;
    const footboardH = 0.56 * S;
    const postSize = 0.075 * S;
    const drawerL = 0.86 * S;
    const drawerH = 0.155 * S;
    const drawerD = 0.44 * S;
    const drawerStroke = 0.34 * S;

    const L = strictLayout({
        S, bedW, bedL, legH, frameBotY, frameH, frameTopY,
        mattressH, mattressTopY, duvetH, duvetTopY,
        headboardH, footboardH, postSize,
        drawerL, drawerH, drawerD, drawerStroke,
        halfW: bedW * 0.5, halfL: bedL * 0.5,
        headZ: -bedL * 0.5 + postSize * 0.5,
        footZ: bedL * 0.5 - postSize * 0.5
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSheet = makeMat('mat_bed_sheet', 'primary_surface', { color: pal.sheet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matDuvet = makeMat('mat_bed_duvet', 'cloth_accent', { color: pal.duvet, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matAccentCloth = makeMat('mat_bed_accent_cloth', 'cloth_accent', { color: pal.accentCloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTuft = makeMat('mat_bed_tuft', 'secondary_trim', { color: pal.tuft, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_bed_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.14, metalness: 0.06 });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBookDecal = makeCanvasDecal('mat_bed_book_cover', (ctx, w, h) => {
        ctx.fillStyle = '#3B4F6B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STARLIGHT', w * 0.5, h * 0.44, w - 56);
        ctx.fillText('TALES', w * 0.5, h * 0.62, w - 56);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_linen;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_sheet) matByName.mat_bed_sheet.color.set(p.sheet);
        if (matByName.mat_bed_duvet) matByName.mat_bed_duvet.color.set(p.duvet);
        if (matByName.mat_bed_accent_cloth) matByName.mat_bed_accent_cloth.color.set(p.accentCloth);
        if (matByName.mat_bed_tuft) matByName.mat_bed_tuft.color.set(p.tuft);
        if (matByName.mat_bed_ceramic) matByName.mat_bed_ceramic.color.set(p.ceramic);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    // 1. Turned Corner Legs + Center Support Stretcher Beam
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.045 * S],
        [0.036 * S, L.legH + 0.025 * S], [0, L.legH + 0.025 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0235 * S, 0], [0.0275 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const postX = L.halfW - L.postSize * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * postX;
            const lz = sz > 0 ? L.footZ : L.headZ;
            const leg = markNamedPart(makeMesh(`bed_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    const centerBeam = makeMesh('bed_center_beam', makeRoundedBox(0.08 * S, 0.07 * S, L.bedL - 0.14 * S, 0.012 * S, 1, 2.5), matWoodDark);
    centerBeam.position.set(0, L.frameBotY + 0.04 * S, 0);
    animGroup.add(centerBeam);
    for (const sz of [-0.42, 0.42]) {
        const cLeg = makeMesh(`bed_center_leg_${sz > 0 ? 'f' : 'b'}`, legGeo, matWoodDark);
        cLeg.position.set(0, 0, sz * S);
        animGroup.add(cLeg);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Main Bed Platform Base & Side Aprons (Framing True Side Drawer Cavities)
    const platformDeck = markNamedPart(makeMesh('bed_platform_deck', makeRoundedBox(L.bedW - 0.09 * S, 0.06 * S, L.bedL - 0.12 * S, 0.012 * S, 1, 2.5), matWoodDark));
    platformDeck.position.set(0, L.frameTopY - 0.04 * S, 0);
    animGroup.add(platformDeck);

    const drawerCenterZ = 0.08 * S;
    const bayHalfL = L.drawerL * 0.5 + 0.012 * S;
    const sideRailY = L.frameBotY + L.frameH * 0.5;
    const sideX = L.halfW - 0.024 * S;

    const cavityBack = makeMesh('bed_drawer_cavity_core', makeRoundedBox(L.bedW - 0.22 * S, L.frameH - 0.05 * S, L.drawerL + 0.04 * S, 0.008 * S, 1, 2.5), matWoodDark);
    cavityBack.position.set(0, sideRailY - 0.01 * S, drawerCenterZ);
    animGroup.add(cavityBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const topRail = makeMesh(`bed_side_top_rail_${tag}`, makeRoundedBox(0.048 * S, 0.046 * S, L.bedL - L.postSize * 1.4, 0.010 * S, 2, smoothHero), matWood);
        topRail.position.set(sgn * sideX, L.frameTopY - 0.020 * S, 0);
        const botRail = makeMesh(`bed_side_bot_rail_${tag}`, makeRoundedBox(0.044 * S, 0.032 * S, L.bedL - L.postSize * 1.4, 0.008 * S, 1, smoothHero), matWood);
        botRail.position.set(sgn * sideX, L.frameBotY + 0.016 * S, 0);

        const rearSpan = (drawerCenterZ - bayHalfL) - (L.headZ + L.postSize * 0.4);
        const frontSpan = (L.footZ - L.postSize * 0.4) - (drawerCenterZ + bayHalfL);
        const rearCheek = makeMesh(`bed_side_cheek_rear_${tag}`, makeRoundedBox(0.044 * S, L.frameH - 0.04 * S, Math.max(0.12 * S, rearSpan), 0.008 * S, 1, smoothHero), matWood);
        rearCheek.position.set(sgn * sideX, sideRailY, L.headZ + L.postSize * 0.4 + rearSpan * 0.5);
        const frontCheek = makeMesh(`bed_side_cheek_front_${tag}`, makeRoundedBox(0.044 * S, L.frameH - 0.04 * S, Math.max(0.12 * S, frontSpan), 0.008 * S, 1, smoothHero), matWood);
        frontCheek.position.set(sgn * sideX, sideRailY, L.footZ - L.postSize * 0.4 - frontSpan * 0.5);
        animGroup.add(topRail, botRail, rearCheek, frontCheek);
    }

    // 3. Sculpted Headboard (-Z) with Front Tufted Cushion & Detailed Rear Wainscoting
    const hbMidY = (L.frameBotY + L.headboardH) * 0.5;
    const hbBodyH = L.headboardH - L.frameBotY;
    const finialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.030 * S, 0.014 * S],
        [0.018 * S, 0.028 * S], [0.032 * S, 0.056 * S], [0.014 * S, 0.076 * S], [0, 0.082 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hbPost = markNamedPart(makeMesh(`bed_headboard_post_${tag}`, makeRoundedBox(L.postSize, hbBodyH, L.postSize, 0.016 * S, 2, smoothHero), matWood));
        hbPost.position.set(sgn * postX, hbMidY, L.headZ);
        const finial = makeMesh(`bed_headboard_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sgn * postX, L.headboardH - 0.006 * S, L.headZ);
        animGroup.add(hbPost, finial);
    }

    const hbCrown = markNamedPart(makeMesh('bed_headboard_crown', makeRoundedBox(L.bedW + 0.04 * S, 0.068 * S, L.postSize + 0.024 * S, 0.020 * S, 2, 2.25), matWood));
    hbCrown.position.set(0, L.headboardH - 0.026 * S, L.headZ);
    const hbPanelW = L.bedW - L.postSize * 1.6;
    const hbFrontPanel = markNamedPart(makeMesh('bed_headboard_panel', makeRecessedPanel(hbPanelW, hbBodyH - 0.06 * S, 0.048 * S, 0.055 * S, 0.018 * S, 0.008 * S, { face: '+z' }), matWood));
    hbFrontPanel.position.set(0, hbMidY - 0.01 * S, L.headZ + 0.006 * S);

    // Rear wainscoting & cable channel for BACK 3/4 view polish
    const hbBackPanel = makeMesh('bed_headboard_back_wainscot', makeRecessedPanel(hbPanelW - 0.02 * S, hbBodyH - 0.12 * S, 0.032 * S, 0.065 * S, 0.016 * S, 0.007 * S, { face: '-z' }), matWoodDark);
    hbBackPanel.position.set(0, hbMidY - 0.02 * S, L.headZ - 0.024 * S);
    const hbBackStile = makeMesh('bed_headboard_back_stile', makeRoundedBox(0.065 * S, hbBodyH - 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWood);
    hbBackStile.position.set(0, hbMidY - 0.02 * S, L.headZ - 0.032 * S);
    const hbCableChannel = makeMesh('bed_headboard_cable_channel', makeRoundedBox(hbPanelW * 0.56, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    hbCableChannel.position.set(0, L.frameTopY + 0.06 * S, L.headZ - 0.038 * S);
    animGroup.add(hbCrown, hbFrontPanel, hbBackPanel, hbBackStile, hbCableChannel);

    // Twin Upholstered Headboard Backrest Cushions + Brass Studs
    const padW = (hbPanelW - 0.16 * S) * 0.48;
    const padH = 0.46 * S;
    const padY = L.headboardH - 0.09 * S - padH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const padX = sgn * (padW * 0.5 + 0.014 * S);
        const cushion = markNamedPart(makeMesh(`bed_headboard_cushion_${tag}`, makeRoundedBox(padW, padH, 0.064 * S, 0.028 * S, 3, 2.15), matTuft));
        cushion.position.set(padX, padY, L.headZ + 0.036 * S);
        const studL = makeMesh(`bed_headboard_stud_${tag}_1`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
        studL.position.set(padX - padW * 0.22, padY, L.headZ + 0.068 * S);
        const studR = makeMesh(`bed_headboard_stud_${tag}_2`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
        studR.position.set(padX + padW * 0.22, padY, L.headZ + 0.068 * S);
        animGroup.add(cushion, studL, studR);
    }

    // 4. Sculpted Footboard (+Z)
    const fbMidY = (L.frameBotY + L.footboardH) * 0.5;
    const fbBodyH = L.footboardH - L.frameBotY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fbPost = markNamedPart(makeMesh(`bed_footboard_post_${tag}`, makeRoundedBox(L.postSize, fbBodyH, L.postSize, 0.016 * S, 2, smoothHero), matWood));
        fbPost.position.set(sgn * postX, fbMidY, L.footZ);
        const fbFinial = makeMesh(`bed_footboard_finial_${tag}`, finialGeo, matBrass);
        fbFinial.position.set(sgn * postX, L.footboardH - 0.008 * S, L.footZ);
        animGroup.add(fbPost, fbFinial);
    }
    finialGeo.dispose();

    const fbCrown = markNamedPart(makeMesh('bed_footboard_crown', makeRoundedBox(L.bedW + 0.03 * S, 0.056 * S, L.postSize + 0.018 * S, 0.018 * S, 2, 2.3), matWood));
    fbCrown.position.set(0, L.footboardH - 0.022 * S, L.footZ);
    const fbPanel = markNamedPart(makeMesh('bed_footboard_panel', makeRecessedPanel(hbPanelW, fbBodyH - 0.05 * S, 0.044 * S, 0.045 * S, 0.016 * S, 0.007 * S, { face: '+z' }), matWood));
    fbPanel.position.set(0, fbMidY - 0.008 * S, L.footZ);
    animGroup.add(fbCrown, fbPanel);

    // 5. Plump Mattress, Piping Welt, Cozy Duvet, Fold-Over Cuff & Asymmetric Throw Blanket
    const matW = L.bedW - 0.11 * S;
    const matL = L.bedL - 0.16 * S;
    const mattress = markNamedPart(makeMesh('bed_mattress', makeRoundedBox(matW, L.mattressH, matL, 0.062 * S, 3, 2.15), matSheet));
    mattress.position.set(0, L.mattressTopY - L.mattressH * 0.5, 0.01 * S);
    animGroup.add(mattress);

    const duvetL = matL * 0.72;
    const duvetZ = L.footZ - L.postSize * 0.55 - duvetL * 0.5;
    const duvet = markNamedPart(makeMesh('bed_duvet', makeRoundedBox(matW + 0.055 * S, L.mattressH * 0.88 + L.duvetH * 0.55, duvetL, 0.078 * S, 3, 2.12), matDuvet));
    duvet.position.set(0, L.mattressTopY - L.mattressH * 0.36 + L.duvetH * 0.42, duvetZ);
    animGroup.add(duvet);

    const cuffW = matW + 0.065 * S;
    const duvetCuff = markNamedPart(makeMesh('bed_duvet_fold_cuff', makeRoundedBox(cuffW, 0.075 * S, 0.24 * S, 0.036 * S, 3, 2.15), matSheet));
    duvetCuff.position.set(0, L.duvetTopY - 0.012 * S, duvetZ - duvetL * 0.5 + 0.11 * S);
    duvetCuff.rotation.x = 0.06;
    animGroup.add(duvetCuff);

    // Asymmetric knitted throw blanket draped over lower-left foot corner
    const throwTop = markNamedPart(makeMesh('bed_throw_blanket_top', makeRoundedBox(matW * 0.62, 0.038 * S, 0.42 * S, 0.018 * S, 2, 2.15), matAccentCloth));
    throwTop.position.set(matW * 0.20, L.duvetTopY + 0.016 * S, duvetZ + duvetL * 0.24);
    throwTop.rotation.y = -0.08;
    const throwDrapeGeo = makeSubdividedSheet(0.40 * S, 0.30 * S, 0.022 * S, {
        segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 1.08,
        curveZ: 0.025 * S, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const throwDrape = makeMesh('bed_throw_blanket_drape', throwDrapeGeo, matAccentCloth);
    throwDrape.position.set(matW * 0.5 + 0.032 * S, L.duvetTopY + 0.012 * S, duvetZ + duvetL * 0.24);
    throwDrape.rotation.set(0, Math.PI * 0.5, 0.06);
    animGroup.add(throwTop, throwDrape);

    // 6. Layered Sleeping Pillows, Accent Pillows & Off-Center Bolster
    const pillowW = matW * 0.42;
    const pillowZ = L.headZ + 0.24 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (matW * 0.24);
        const sleepPillow = markNamedPart(makeMesh(`bed_pillow_main_${tag}`, makeRoundedBox(pillowW, 0.14 * S, 0.36 * S, 0.066 * S, 3, 2.10), matSheet));
        sleepPillow.position.set(px, L.mattressTopY + 0.11 * S, pillowZ);
        sleepPillow.rotation.set(-0.46 + (rand() - 0.5) * 0.06, -sgn * 0.06 + (rand() - 0.5) * 0.05, sgn * 0.03);

        const accentPillow = markNamedPart(makeMesh(`bed_pillow_accent_${tag}`, makeRoundedBox(pillowW * 0.72, 0.12 * S, 0.28 * S, 0.056 * S, 3, 2.12), matAccentCloth));
        accentPillow.position.set(px * 0.92, L.mattressTopY + 0.10 * S, pillowZ + 0.16 * S);
        accentPillow.rotation.set(-0.62 + (rand() - 0.5) * 0.06, -sgn * 0.14, sgn * 0.04);
        animGroup.add(sleepPillow, accentPillow);
    }

    const rBolster = 0.072 * S;
    const bolsterHalfL = 0.22 * S;
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterHalfL], [rBolster * 0.65, -bolsterHalfL + 0.018 * S], [rBolster, -bolsterHalfL + 0.055 * S],
        [rBolster * 1.04, 0], [rBolster, bolsterHalfL - 0.055 * S], [rBolster * 0.65, bolsterHalfL - 0.018 * S], [0, bolsterHalfL]
    ], 14);
    const bolster = markNamedPart(makeMesh('bed_pillow_bolster', bolsterGeo, matDuvet));
    bolster.rotation.set(0, 0.14, Math.PI * 0.5);
    bolster.position.set(-0.06 * S, L.mattressTopY + rBolster * 0.88, pillowZ + 0.28 * S);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // 7. Articulated Under-Bed Side Storage Drawers (prismatic_slide on +X / -X)
    let drawerOffL = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotX = sgn * (L.halfW - 0.025 * S);
        const limitsX = sgn > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0];
        const drawerPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [pivotX, sideRailY - 0.008 * S, drawerCenterZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            slideAxis: [sgn, 0, 0], limitsMeters: { x: limitsX }, defaultOpenRatio: openAmount
        }));
        const drawerOff = makeOffsetGroup(drawerPivot, `drawer_${tag}_slide_offset`, { pos: [sgn * openAmount * L.drawerStroke, 0, 0] });
        if (sgn > 0) drawerOffL = drawerOff;

        const drawerBox = markNamedPart(makeMesh(`bed_drawer_box_${tag}`, makeRecessedPanel(L.drawerD, L.drawerH, L.drawerL, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodDark));
        drawerBox.position.set(-sgn * (L.drawerD * 0.5), 0, 0);

        const drawerFront = makeMesh(`bed_drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.drawerH + 0.016 * S, L.drawerL + 0.018 * S, 0.008 * S, 2, 2.45)), matWood);
        drawerFront.position.set(sgn * 0.006 * S, 0, 0);

        const drawerPull = makeMesh(`bed_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.6)), matBrass);
        drawerPull.position.set(sgn * 0.028 * S, 0.01 * S, 0);
        drawerOff.add(drawerBox, drawerFront, drawerPull);

        if (sgn > 0) {
            const foldedLinen = makeMesh('bed_drawer_linen_stack', makeRoundedBox(L.drawerD * 0.62, 0.055 * S, L.drawerL * 0.42, 0.018 * S, 2, 2.2), matSheet);
            foldedLinen.position.set(-L.drawerD * 0.5, -0.022 * S, 0.10 * S);
            foldedLinen.rotation.y = 0.05;
            drawerOff.add(foldedLinen);
        }
    }

    // 8. Structure Knob: Dual Brass Reading Sconces + Mini Bedside Ledges + Cozy Props
    if (hasReadingLights) {
        const ledgeW = 0.24 * S;
        const ledgeD = 0.22 * S;
        const ledgeY = L.mattressTopY + 0.04 * S;
        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.026 * S, 0.095 * S], [0.064 * S, 0],
            [0.056 * S, 0], [0.020 * S, 0.085 * S], [0, 0.085 * S]
        ], 12);
        const roseGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.034 * S, 0.018 * S], [0, 0.020 * S]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ledgeX = sgn * (L.halfW + ledgeW * 0.5 - 0.012 * S);
            const ledge = markNamedPart(makeMesh(`bed_side_ledge_${tag}`, makeRoundedBox(ledgeW, 0.030 * S, ledgeD, 0.009 * S, 2, smoothHero), matWood));
            ledge.position.set(ledgeX, ledgeY, L.headZ + ledgeD * 0.42);
            animGroup.add(ledge);
            makeStrutBetween(
                `bed_ledge_brace_${tag}`,
                [sgn * (L.halfW - 0.01 * S), ledgeY - 0.10 * S, L.headZ + 0.03 * S],
                [sgn * (L.halfW + ledgeW * 0.65), ledgeY - 0.01 * S, L.headZ + 0.06 * S],
                0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
            );

            const sconceX = sgn * (L.halfW - 0.20 * S);
            const sconceY = L.headboardH - 0.20 * S;
            const sconceZ = L.headZ + 0.034 * S;
            const rose = makeMesh(`bed_sconce_rose_${tag}`, roseGeo, matBrass);
            rose.rotation.x = Math.PI * 0.5;
            rose.position.set(sconceX, sconceY, sconceZ);
            animGroup.add(rose);

            makeStrutBetween(
                `bed_sconce_arm_${tag}`,
                [sconceX, sconceY, sconceZ + 0.008 * S],
                [sconceX, sconceY + 0.03 * S, sconceZ + 0.12 * S],
                0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
            );
            const shade = markNamedPart(makeMesh(`bed_sconce_shade_${tag}`, shadeGeo, matBrass));
            shade.position.set(sconceX, sconceY - 0.045 * S, sconceZ + 0.135 * S);
            shade.rotation.set(0.28, 0, -sgn * 0.12);
            const bulb = makeMesh(`bed_sconce_bulb_${tag}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
            bulb.position.set(sconceX, sconceY - 0.025 * S, sconceZ + 0.145 * S);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
        roseGeo.dispose();

        // Cozy Bedside Book (+X ledge) with Canvas Decal Cover
        const bookX = L.halfW + ledgeW * 0.46;
        const bookZ = L.headZ + ledgeD * 0.44;
        const book = makeMesh('bed_side_book', makeRoundedBox(0.13 * S, 0.026 * S, 0.17 * S, 0.005 * S, 1, 2.5), matWoodDark);
        book.position.set(bookX, ledgeY + 0.028 * S, bookZ);
        book.rotation.y = -0.18;
        animGroup.add(book);
        mountSurfaceDecal('bed_book_cover_decal', book, matBookDecal, [0.115 * S, 0.152 * S], { face: '+y', surfaceOffset: 0.003 * S });

        // Cozy Ceramic Mug (-X ledge)
        const mugX = -(L.halfW + ledgeW * 0.46);
        const mugZ = L.headZ + ledgeD * 0.46;
        const mugGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.082 * S],
            [0.032 * S, 0.082 * S], [0.029 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const mug = makeMesh('bed_side_mug', mugGeo, matCeramic);
        mug.position.set(mugX, ledgeY + 0.014 * S, mugZ);
        const handleGeo = makeTaperedTube([
            [0.032 * S, 0.066 * S, 0], [0.056 * S, 0.056 * S, 0],
            [0.056 * S, 0.028 * S, 0], [0.032 * S, 0.020 * S, 0]
        ], 0.0065 * S, 8, 6);
        const mugHandle = makeMesh('bed_side_mug_handle', handleGeo, matCeramic);
        mugHandle.position.set(mugX, ledgeY + 0.014 * S, mugZ);
        animGroup.add(mug, mugHandle);
        mugGeo.dispose();
        handleGeo.dispose();
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const medallion = makeMesh(`bed_post_medallion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.016 * S, 0.007 * S, 1, 2.5)), matBrass);
            medallion.position.set(sgn * postX, L.headboardH - 0.18 * S, L.headZ + L.postSize * 0.5 + 0.004 * S);
            animGroup.add(medallion);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.duvetTopY + 0.01 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerOffL) {
        addSocket('interior_socket', drawerOffL, [-L.drawerD * 0.5, -0.01 * S, -0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([platformDeck, mattress, duvet], { name: 'col_bed_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([hbCrown, hbFrontPanel], { name: 'col_bed_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}