// Asset: library_magazine_stand | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Tiered wooden library periodical display stand with brass retainer bars, gallery reading lamp, and sliding archive drawer.
// Rig: hinge_mechanism (prismatic_slide lower archive drawer) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'library_magazine_stand',
    name: 'Library Magazine Stand',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['magazine_display', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'magazine_stand', 'periodical_rack', 'furniture', 'school_campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_library', options: ['oak_library', 'walnut_heritage', 'birch_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Oak Periodical Stand', values: { colorway: 'oak_library', accentColor: '', widthSpan: 1.05, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reading Corner Rack', values: { colorway: 'birch_modern', accentColor: '', widthSpan: 0.85, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Heritage Archive Stand', values: { colorway: 'walnut_heritage', accentColor: '', widthSpan: 1.30, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Reading Bar', values: { colorway: 'oak_library', accentColor: '#FF9E2C', widthSpan: 1.05, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Low Birch Display', values: { colorway: 'birch_modern', accentColor: '#00E5FF', widthSpan: 1.20, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_table', 'library_book_return_cart', 'campus_wooden_bookshelf', 'classic_bankers_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_library', 'walnut_heritage', 'birch_modern'], 'oak_library');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.85, 1.30, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_library: {
            wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', iron: '#3A414A',
            felt: '#2E6F40', glow: '#FF9E2C', signBg: '#233B2E',
            mags: ['#C93B4B', '#2F6FD6', '#D9822B', '#3B8C5A']
        },
        walnut_heritage: {
            wood: '#6E4726', darkWood: '#462B16', brass: '#D9AE59', iron: '#2C3138',
            felt: '#7A2835', glow: '#FFB347', signBg: '#3D1E24',
            mags: ['#2F6FD6', '#C93B4B', '#3B8C5A', '#C87D28']
        },
        birch_modern: {
            wood: '#D6B88D', darkWood: '#9E7B52', brass: '#B8C4D0', iron: '#454E5A',
            felt: '#365673', glow: '#FFF2A6', signBg: '#27384A',
            mags: ['#2F6FD6', '#E05A47', '#3B8C5A', '#D49A2A']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_library;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const standW = widthSpan * S;
    const standD = 0.50 * S;
    const legH = 0.10 * S;
    const cabH = 0.38 * S;
    const baseTopY = legH + cabH;
    const tierStepH = 0.27 * S;
    const upperH = shelfTiers * tierStepH + 0.16 * S;
    const totalH = baseTopY + upperH;
    const sideThick = 0.042 * S;
    const innerW = standW - sideThick * 2;
    const topD = 0.24 * S;

    const L = strictLayout({
        S, standW, standD, legH, cabH, baseTopY, tierStepH, upperH, totalH,
        sideThick, innerW, topD, shelfTiers,
        plinthH: 0.044 * S,
        ledgeThick: 0.036 * S,
        crownH: 0.11 * S,
        drawerW: innerW - 0.038 * S,
        drawerH: 0.23 * S,
        drawerD: standD - 0.10 * S,
        drawerStroke: 0.28 * S,
        backZ: -standD * 0.5 + 0.028 * S,
        frontZ: standD * 0.5,
        rLegTop: 0.028 * S,
        rLegBot: 0.018 * S,
        rBar: 0.0085 * S
    });

    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_stand_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matFelt = makeMat('mat_stand_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_mag_paper', 'primary_surface', {
        color: '#F5EEDB', roughness: 0.84, metalness: 0.0
    });
    const magMats = pal.mags.map((hex, idx) => makeMat(`mat_mag_cover_${idx}`, 'primary_surface', {
        color: hex, roughness: 0.38, metalness: 0.04
    }));
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_header_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, Math.round(h * 0.08));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.38)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIODICALS', w * 0.5, h * 0.43, w - 44);
        ctx.fillStyle = pal.brass;
        ctx.font = `600 ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('LIBRARY READING COLLECTION', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.08, transparent: false });

    const magTitles = [
        { mast: 'SCIENCE', sub: 'ISSUE 42', bg: pal.mags[0], band: '#FFF6E5' },
        { mast: 'ATLAS', sub: 'WORLD VOL.9', bg: pal.mags[1], band: '#FFD166' },
        { mast: 'DESIGN', sub: 'QUARTERLY', bg: pal.mags[2], band: '#EEF5FB' }
    ];
    const magDecalMats = magTitles.map((info, idx) => makeCanvasDecal(`mat_mag_decal_${idx}`, (ctx, w, h) => {
        ctx.fillStyle = info.bg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = info.band;
        ctx.fillRect(16, 18, w - 32, h * 0.18);
        ctx.fillStyle = '#1E242B';
        ctx.font = `bold ${Math.round(h * 0.11)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(info.mast, w * 0.5, 18 + h * 0.09, w - 44);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(22, h * 0.28, w - 44, h * 0.44);
        ctx.fillStyle = info.band;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.50, Math.min(w, h) * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `600 ${Math.round(h * 0.07)}px sans-serif`;
        ctx.fillText(info.sub, w * 0.5, h * 0.84, w - 40);
    }, { width: 256, height: 320, roughness: 0.34, metalness: 0.04, transparent: false }));

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_library;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_dark_wood) matByName.mat_stand_dark_wood.color.set(p.darkWood);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
        if (matByName.mat_stand_felt) matByName.mat_stand_felt.color.set(p.felt);
        p.mags.forEach((hex, idx) => {
            const m = matByName[`mat_mag_cover_${idx}`];
            if (m) m.color.set(hex);
        });
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Turned wooden legs with brass ferrules + rear floor stretcher
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.03 * S],
        [L.rLegTop, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.06, 0], [L.rLegBot * 1.24, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const legX = L.standW * 0.5 - 0.075 * S;
    const legZ = L.standD * 0.5 - 0.072 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`stand_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `stand_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.055 * S, -legZ], [sx * legX, 0.055 * S, legZ],
            0.011 * S, matIron, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween('stand_rear_stretcher', [-legX, 0.055 * S, -legZ], [legX, 0.055 * S, -legZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Plinth + Sculpted Side Cheeks (Beveled Extrude along X: u -> +Z, v -> +Y)
    const plinth = markNamedPart(makeMesh('stand_base_plinth', makeRoundedBox(L.standW + 0.016 * S, L.plinthH, L.standD + 0.016 * S, 0.012 * S, 2, sm), matDarkWood));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const zRear = -L.standD * 0.5;
    const zFrontBot = L.standD * 0.5;
    const zFrontTop = zRear + L.topD;
    const cheekProfile = [
        [zRear, L.legH + 0.02 * S],
        [zFrontBot, L.legH + 0.02 * S],
        [zFrontBot, L.baseTopY + 0.02 * S],
        [zFrontBot - 0.04 * S, L.baseTopY + 0.08 * S],
        [zFrontTop + 0.02 * S, L.totalH - L.crownH * 0.6],
        [zFrontTop, L.totalH],
        [zRear, L.totalH]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.sideThick, 0.008 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`stand_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sx * (L.standW * 0.5 - L.sideThick * 0.5), 0, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 3. Recessed Lower Archive Cabinet Cavity + Counter Ledge
    const cabCenterY = L.legH + L.plinthH + (L.cabH - L.plinthH) * 0.5;
    const cabInnerH = L.cabH - L.plinthH + 0.012 * S;
    const cabRecess = markNamedPart(makeMesh(
        'stand_cabinet_housing',
        makeRecessedPanel(L.innerW + 0.014 * S, cabInnerH, L.standD - 0.03 * S, 0.028 * S, L.standD - 0.085 * S, 0.006 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    cabRecess.position.set(0, cabCenterY, 0.004 * S);
    animGroup.add(cabRecess);

    const midLedge = markNamedPart(makeMesh('stand_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.026 * S, L.ledgeThick, L.standD + 0.024 * S, 0.010 * S, 2, sm)), matWood));
    midLedge.position.set(0, L.baseTopY + L.ledgeThick * 0.5 - 0.004 * S, 0.008 * S);
    animGroup.add(midLedge);

    // 4. Articulated Lower Archive Drawer (prismatic_slide via makeOffsetGroup)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, cabCenterY, L.frontZ - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'archive_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFelt = makeMesh('archive_drawer_liner', makeRoundedBox(L.drawerW - 0.044 * S, 0.008 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.5), matFelt);
    drawerFelt.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    const drawerFront = makeMesh('archive_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, sm)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const labelHolder = makeMesh('archive_label_holder', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
    labelHolder.position.set(0, 0.012 * S, 0.024 * S);
    const labelCard = makeMesh('archive_label_card', makeRoundedBox(0.088 * S, 0.030 * S, 0.004 * S, 0.002 * S, 1, 2.5), matPaper);
    labelCard.position.set(0, 0.012 * S, 0.028 * S);
    drawerOff.add(drawerBox, drawerFelt, drawerFront, labelHolder, labelCard);

    for (const sx of [-1, 1]) {
        const pullX = sx * Math.min(L.drawerW * 0.32, 0.24 * S);
        const pull = makeMesh(`archive_drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matBrass);
        pull.position.set(pullX, 0.006 * S, 0.028 * S);
        drawerOff.add(pull);
    }

    // Archived back-issue stacks inside drawer cavity
    for (let sIdx = 0; sIdx < 2; sIdx++) {
        const sx = (sIdx === 0 ? -1 : 1) * (L.drawerW * 0.23);
        const stackBase = makeMesh(`archive_stack_pages_${sIdx}`, makeRoundedBox(0.20 * S, 0.068 * S, 0.24 * S, 0.006 * S, 1, 2.5), matPaper);
        stackBase.position.set(sx, -L.drawerH * 0.16, -L.drawerD * 0.50);
        stackBase.rotation.y = (sIdx === 0 ? 0.04 : -0.05);
        const stackCover = makeMesh(`archive_stack_cover_${sIdx}`, makeRoundedBox(0.206 * S, 0.010 * S, 0.246 * S, 0.004 * S, 1, 2.5), magMats[sIdx % magMats.length]);
        stackCover.position.set(sx, -L.drawerH * 0.16 + 0.038 * S, -L.drawerD * 0.50);
        stackCover.rotation.y = stackBase.rotation.y;
        drawerOff.add(stackBase, stackCover);
    }

    // 5. Rear Wainscoting Panel + Louvered Vent Grille (Back 3/4 Polish)
    const rearPanelH = L.totalH - L.legH - L.plinthH - 0.04 * S;
    const rearPanel = markNamedPart(makeMesh(
        'stand_rear_wainscoting',
        makeRecessedPanel(L.innerW + 0.016 * S, rearPanelH, 0.036 * S, 0.042 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.legH + L.plinthH + rearPanelH * 0.5, L.backZ);
    animGroup.add(rearPanel);

    const ventW = Math.min(L.innerW * 0.52, 0.44 * S);
    const ventH = 0.14 * S;
    const ventFrame = makeMesh('stand_rear_vent_frame', makeRecessedPanel(ventW, ventH, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }), matIron);
    ventFrame.rotation.y = Math.PI;
    ventFrame.position.set(0, cabCenterY, zRear + 0.006 * S);
    animGroup.add(ventFrame);
    for (let v = 0; v < 4; v++) {
        const vy = cabCenterY - ventH * 0.30 + v * (ventH * 0.20);
        const slat = makeMesh(`stand_rear_louver_${v}`, makeRoundedBox(ventW - 0.036 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matIron);
        slat.position.set(0, vy, zRear + 0.002 * S);
        slat.rotation.x = 0.38;
        animGroup.add(slat);
    }
    const assetPlate = makeMesh('stand_rear_brass_plate', makeRoundedBox(0.12 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    assetPlate.position.set(0, L.baseTopY + 0.16 * S, zRear + 0.004 * S);
    animGroup.add(assetPlate);

    // 6. Tiered Sloped Periodical Shelves + Brass Retainer Bars + Displayed Magazines
    const tierTilt = -0.22;
    const magCols = clampInt(Math.floor(L.innerW / (0.25 * S)), 2, 4, 3);
    const colSpacing = (L.innerW - 0.07 * S) / magCols;
    const magW = Math.min(0.205 * S, colSpacing * 0.84);
    const magH = 0.245 * S;
    const magThick = 0.014 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const u = L.shelfTiers > 1 ? t / (L.shelfTiers - 1) : 0;
        const tierBaseY = L.baseTopY + L.ledgeThick + 0.032 * S + t * L.tierStepH;
        const tierFrontZ = (L.frontZ - 0.055 * S) - u * (L.standD - L.topD - 0.06 * S);
        const shelfBackH = 0.22 * S;
        const shelfLipD = 0.068 * S;

        const backBoard = markNamedPart(makeMesh(`tier_${t + 1}_backboard`, makeRoundedBox(L.innerW + 0.018 * S, shelfBackH, 0.022 * S, 0.006 * S, 1, sm), matDarkWood));
        backBoard.position.set(0, tierBaseY + shelfBackH * 0.46, tierFrontZ - 0.044 * S);
        backBoard.rotation.x = tierTilt;
        animGroup.add(backBoard);

        const lipLedge = makeMesh(`tier_${t + 1}_ledge`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.018 * S, 0.022 * S, shelfLipD, 0.006 * S, 2, sm)), matWood);
        lipLedge.position.set(0, tierBaseY, tierFrontZ);
        lipLedge.rotation.x = tierTilt;
        animGroup.add(lipLedge);

        const barY = tierBaseY + 0.076 * S;
        const barZ = tierFrontZ + 0.024 * S;
        makeStrutBetween(
            `tier_${t + 1}_brass_bar`,
            [-L.innerW * 0.5 - 0.006 * S, barY, barZ],
            [L.innerW * 0.5 + 0.006 * S, barY, barZ],
            L.rBar, matBrass, { parent: animGroup, embed: 0.012 * S }
        );
        for (const sx of [-1, 1]) {
            const bracket = makeMesh(`tier_${t + 1}_bar_collar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5), matBrass);
            bracket.position.set(sx * (L.innerW * 0.5 - 0.006 * S), barY, barZ);
            animGroup.add(bracket);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, tierBaseY + 0.016 * S, tierFrontZ], [tierTilt, 0, 0], {
            accepts: ['tome', 'prop_small', 'pickup']
        });

        for (let c = 0; c < magCols; c++) {
            const mx = -L.innerW * 0.5 + 0.035 * S + (c + 0.5) * colSpacing;
            const microTiltZ = (rand() - 0.5) * 0.055;
            const matIdx = (t * 2 + c) % magMats.length;
            const magY = tierBaseY + magH * 0.48 + 0.008 * S;
            const magZ = tierFrontZ - 0.016 * S;

            const magCover = makeMesh(`mag_t${t + 1}_c${c + 1}_cover`, makeRoundedBox(magW, magH, magThick, 0.004 * S, 1, 2.5), magMats[matIdx]);
            magCover.position.set(mx, magY, magZ);
            magCover.rotation.set(tierTilt, 0, microTiltZ);
            animGroup.add(magCover);

            const magPages = makeMesh(`mag_t${t + 1}_c${c + 1}_pages`, makeRoundedBox(magW - 0.010 * S, magH - 0.010 * S, magThick * 0.84, 0.003 * S, 1, 2.5), matPaper);
            magPages.position.set(mx + 0.003 * S, magY + 0.002 * S, magZ - 0.004 * S);
            magPages.rotation.set(tierTilt, 0, microTiltZ);
            animGroup.add(magPages);

            if ((t + c) % 2 === 0) {
                const decalMat = magDecalMats[(t + c) % magDecalMats.length];
                mountSurfaceDecal(`mag_t${t + 1}_c${c + 1}_art`, magCover, decalMat, [magW * 0.88, magH * 0.88], {
                    face: '+z', surfaceOffset: 0.003 * S
                });
            }
        }
    }

    // 7. Crown Cornice + Signboard Plaque + Brass Library Gallery Reading Lamp
    const crownCenterZ = zRear + L.topD * 0.5;
    const crownBeam = markNamedPart(makeMesh('stand_crown_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.022 * S, L.crownH, L.topD - 0.016 * S, 0.010 * S, 2, sm)), matWood));
    crownBeam.position.set(0, L.totalH - L.crownH * 0.5, crownCenterZ);
    const crownCap = markNamedPart(makeMesh('stand_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.036 * S, 0.034 * S, L.topD + 0.034 * S, 0.010 * S, 2, sm)), matDarkWood));
    crownCap.position.set(0, L.totalH + 0.014 * S, crownCenterZ + 0.004 * S);
    animGroup.add(crownBeam, crownCap);

    const plaqueW = Math.min(L.innerW * 0.72, 0.64 * S);
    const plaqueH = L.crownH * 0.76;
    const headerPlaque = markNamedPart(makeMesh('stand_header_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass));
    headerPlaque.position.set(0, L.totalH - L.crownH * 0.5, zFrontTop + 0.004 * S);
    animGroup.add(headerPlaque);
    mountSurfaceDecal('stand_header_sign_decal', headerPlaque, matHeaderDecal, [plaqueW * 0.92, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0035 * S
    });

    // Brass Gallery Reading Bar Lamp projecting over top magazines
    const lampW = Math.min(L.innerW * 0.58, 0.52 * S);
    const lampY = L.totalH + 0.088 * S;
    const lampZ = zFrontTop + 0.145 * S;
    for (const sx of [-1, 1]) {
        const ax = sx * (lampW * 0.34);
        const mountBase = makeMesh(`lamp_mount_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.018 * S, 0.038 * S, 0.006 * S, 1, 2.5), matBrass);
        mountBase.position.set(ax, L.totalH + 0.036 * S, crownCenterZ + 0.02 * S);
        animGroup.add(mountBase);
        makeStrutBetween(
            `lamp_arm_rise_${sx > 0 ? 'l' : 'r'}`,
            [ax, L.totalH + 0.034 * S, crownCenterZ + 0.02 * S],
            [ax, lampY + 0.024 * S, zFrontTop + 0.05 * S],
            0.0075 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
        );
        makeStrutBetween(
            `lamp_arm_reach_${sx > 0 ? 'l' : 'r'}`,
            [ax, lampY + 0.024 * S, zFrontTop + 0.05 * S],
            [ax, lampY + 0.006 * S, lampZ],
            0.0075 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
        );
    }
    const lampHood = markNamedPart(makeMesh('stand_gallery_lamp_hood', bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.036 * S, 0.058 * S, 0.014 * S, 2, sm)), matBrass));
    lampHood.position.set(0, lampY, lampZ);
    lampHood.rotation.x = 0.24;
    const lampDiffuser = makeMesh('stand_gallery_lamp_glow', makeRoundedBox(lampW - 0.044 * S, 0.014 * S, 0.034 * S, 0.005 * S, 1, 2.4), matLampGlow, false);
    lampDiffuser.position.set(0, lampY - 0.014 * S, lampZ - 0.004 * S);
    lampDiffuser.rotation.x = 0.24;
    animGroup.add(lampHood, lampDiffuser);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.totalH + 0.031 * S, crownCenterZ + 0.004 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.20, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addCollider({
        name: 'col_stand_body', type: 'box', parentNode: animGroup,
        center: [0, L.totalH * 0.5, 0],
        halfExtents: [L.standW * 0.52, L.totalH * 0.5, L.standD * 0.52],
        layer: 'prop'
    });
    addAutoCollider(drawerOff, { name: 'col_archive_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}