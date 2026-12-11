// Asset: library_newspaper_stand | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Tiered heritage library newspaper stand with articulated archive drawer, draped broadsheets, and optional banker's lamp.
// Rig: hinge_mechanism (drawer_archive_pivot prismatic_slide) | Align: bottom-only

export const meta = {
    id: 'library_newspaper_stand',
    name: 'Library Newspaper Stand',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reading_rack', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'newspaper', 'stand', 'rack', 'school_campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'mahogany_brass', 'nordic_ash'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.08, step: 0.06 },
        rodTiers: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Library Stand',
            values: { colorway: 'heritage_oak', widthSpan: 0.88, rodTiers: 5, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reading Rack',
            values: { colorway: 'nordic_ash', widthSpan: 0.72, rodTiers: 3, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Archive Edition',
            values: { colorway: 'mahogany_brass', widthSpan: 1.08, rodTiers: 6, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Study Glow',
            values: { colorway: 'mahogany_brass', widthSpan: 0.94, rodTiers: 4, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Nordic Press',
            values: { colorway: 'nordic_ash', widthSpan: 0.82, rodTiers: 6, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['library_study_carrel', 'library_book_return_cart', 'campus_card_catalog_cabinet', 'campus_reading_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'mahogany_brass', 'nordic_ash'], 'heritage_oak');
    const widthSpan = clamp(options.widthSpan, 0.72, 1.08, 0.88);
    const rodTiers = clampInt(options.rodTiers, 3, 6, 5);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, rodTiers, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C',
            paper: '#F5EEDB', paperAlt: '#E6DEC8', accentInk: '#2F4858',
            shade: '#1F6F4A', glow: '#FFAE42', plaqueBg: '#2B241E'
        },
        mahogany_brass: {
            wood: '#6B3424', woodDark: '#472016', brass: '#DEB052',
            paper: '#F7EFE0', paperAlt: '#E8DAC2', accentInk: '#7A232B',
            shade: '#1A5E3E', glow: '#FF9E2C', plaqueBg: '#241814'
        },
        nordic_ash: {
            wood: '#D6B88D', woodDark: '#9A7D56', brass: '#B8C4D0',
            paper: '#FAF7F0', paperAlt: '#E7ECEF', accentInk: '#2F6FD6',
            shade: '#2B5F7E', glow: '#FFF0A8', plaqueBg: '#2A333E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;

    const L = strictLayout({
        S,
        standW: widthSpan * S,
        standD: 0.54 * S,
        footH: 0.10 * S,
        plinthH: 0.055 * S,
        cabH: 0.28 * S,
        cabTopY: 0.425 * S,
        drawerW: (widthSpan - 0.14) * S,
        drawerH: 0.19 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.26 * S,
        cheekThick: 0.044 * S,
        rackBaseY: 0.42 * S,
        rackTopY: 1.38 * S,
        rackFrontZ: 0.13 * S,
        rackRearZ: -0.23 * S,
        crownH: 0.11 * S,
        crownTopY: 1.49 * S,
        rodTiers,
        rRod: 0.0095 * S,
        rHandle: 0.015 * S,
        paperH: 0.34 * S,
        paperThick: 0.014 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPaper = makeMat('mat_news_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPaperAlt = makeMat('mat_news_paper_alt', 'cloth_accent', {
        color: pal.paperAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matInkAccent = makeMat('mat_book_accent', 'cloth_accent', {
        color: pal.accentInk, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DAILY PRESS', w * 0.5, h * 0.42, w - 80);
        ctx.fillStyle = '#EAE0CC';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('PERIODICALS & ARCHIVE', w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18, transparent: false });

    const matNewsDecal = makeCanvasDecal('decal_front_page', (ctx, w, h) => {
        ctx.fillStyle = '#F6F0DF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#25282C';
        ctx.fillRect(24, 24, w - 48, 8);
        ctx.fillRect(24, 102, w - 48, 4);
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('THE CAMPUS CHRONICLE', w * 0.5, 66, w - 64);
        ctx.fillStyle = pal.accentInk;
        ctx.fillRect(28, 122, w - 56, 36);
        ctx.fillStyle = '#FFFDF7';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('NEW DIGITAL ARCHIVE WING OPENS', w * 0.5, 140, w - 72);
        ctx.fillStyle = '#B8B09C';
        ctx.fillRect(28, 174, w * 0.46, 126);
        ctx.strokeStyle = '#3B3F45';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 174, w * 0.46, 126);
        ctx.fillStyle = '#3A3E44';
        for (let r = 0; r < 9; r++) {
            const y = 180 + r * 14;
            ctx.fillRect(w * 0.52, y, w * 0.42 - (r % 3 === 2 ? 40 : 0), 7);
        }
        for (let col = 0; col < 3; col++) {
            const cx = 28 + col * ((w - 76) / 3 + 10);
            const cw = (w - 76) / 3;
            for (let r = 0; r < 11; r++) {
                ctx.fillRect(cx, 322 + r * 15, cw - (r === 10 ? 28 : 0), 7);
            }
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_news_paper) matByName.mat_news_paper.color.set(p.paper);
        if (matByName.mat_news_paper_alt) matByName.mat_news_paper_alt.color.set(p.paperAlt);
        if (matByName.mat_book_accent) matByName.mat_book_accent.color.set(p.accentInk);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.65);
        }
    });

    const baseGroup = makeGroup('stand_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.028 * S],
        [0.036 * S, 0.068 * S], [0.030 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const footOffX = L.standW * 0.5 - 0.075 * S;
    const footOffZ = L.standD * 0.5 - 0.075 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(sx * footOffX, 0, sz * footOffZ);
            const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * footOffX, 0, sz * footOffZ);
            baseGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'stand_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.028 * S, L.plinthH, L.standD + 0.024 * S, 0.014 * S, 2, smooth)),
        matWoodDark
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.012 * S, 0);
    baseGroup.add(plinth);

    const cabCenterY = L.footH + L.plinthH + L.cabH * 0.5 - 0.022 * S;
    const cabBody = markNamedPart(makeMesh(
        'stand_archive_cabinet',
        makeRecessedPanel(L.standW - 0.016 * S, L.cabH, L.standD - 0.024 * S, 0.055 * S, L.drawerD * 0.85, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, cabCenterY, 0);
    baseGroup.add(cabBody);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(
            `cab_wainscot_${tag}`,
            makeRecessedPanel(0.024 * S, L.cabH - 0.05 * S, L.standD - 0.11 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideWainscot.position.set(sx * (L.standW * 0.5 - 0.006 * S), cabCenterY, 0);
        baseGroup.add(sideWainscot);
    }

    const rearWainscot = markNamedPart(makeMesh(
        'cab_rear_panel',
        makeRecessedPanel(L.standW - 0.09 * S, L.cabH - 0.045 * S, 0.026 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearWainscot.position.set(0, cabCenterY, -(L.standD * 0.5 - 0.008 * S));
    baseGroup.add(rearWainscot);

    const cabTopLedge = markNamedPart(makeMesh(
        'stand_cabinet_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.032 * S, 0.036 * S, L.standD + 0.028 * S, 0.012 * S, 2, smooth)),
        matWoodDark
    ));
    cabTopLedge.position.set(0, L.cabTopY - 0.018 * S, 0);
    baseGroup.add(cabTopLedge);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, cabCenterY, L.standD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'archive_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'archive_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh(
        'archive_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, -0.022 * S, 0.026 * S);

    const drawerLabelFrame = makeMesh(
        'archive_drawer_label_frame',
        makeRecessedPanel(0.12 * S, 0.044 * S, 0.012 * S, 0.010 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }),
        matBrass
    );
    drawerLabelFrame.position.set(0, 0.036 * S, 0.022 * S);

    const archPaper1 = makeMesh(
        'archive_folded_paper_1',
        makeRoundedBox(L.drawerW * 0.74, 0.024 * S, L.drawerD * 0.68, 0.005 * S, 1, 2.6),
        matPaper
    );
    archPaper1.position.set(-0.02 * S, -0.042 * S, -L.drawerD * 0.48);
    archPaper1.rotation.y = 0.05;

    const archPaper2 = makeMesh(
        'archive_folded_paper_2',
        makeRoundedBox(L.drawerW * 0.70, 0.022 * S, L.drawerD * 0.64, 0.005 * S, 1, 2.6),
        matPaperAlt
    );
    archPaper2.position.set(0.025 * S, -0.018 * S, -L.drawerD * 0.46);
    archPaper2.rotation.y = -0.06;

    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLabelFrame, archPaper1, archPaper2);

    const rackGroup = makeGroup('stand_rack_group');
    animGroup.add(rackGroup);

    const cheekPts = [
        [L.rackRearZ, 0],
        [L.rackFrontZ, 0],
        [L.rackFrontZ - 0.02 * S, 0.12 * S],
        [L.rackRearZ + 0.14 * S, L.rackTopY - L.rackBaseY],
        [L.rackRearZ, L.rackTopY - L.rackBaseY]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.009 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3
    }));

    const cheekHalfX = L.standW * 0.5 - L.cheekThick * 0.5 - 0.022 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rack_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sx * cheekHalfX, L.rackBaseY - 0.012 * S, 0);
        rackGroup.add(cheek);

        const trimBar = makeMesh(
            `rack_brass_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        trimBar.visible = false;
        makeStrutBetween(
            `rack_comb_rail_${tag}`,
            [sx * (cheekHalfX - sx * 0.024 * S), L.rackBaseY + 0.14 * S, L.rackFrontZ - 0.025 * S],
            [sx * (cheekHalfX - sx * 0.024 * S), L.rackTopY - 0.06 * S, L.rackRearZ + 0.145 * S],
            0.011 * S, matBrass, { parent: rackGroup, embed: 0.012 * S }
        );
    }
    cheekGeo.dispose();

    const rearSpineW = L.standW - L.cheekThick * 2 - 0.028 * S;
    const rearSpineH = L.rackTopY - L.rackBaseY - 0.01 * S;
    const rearSpine = markNamedPart(makeMesh(
        'rack_rear_backboard',
        makeRecessedPanel(rearSpineW, rearSpineH, 0.032 * S, 0.042 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearSpine.position.set(0, L.rackBaseY + rearSpineH * 0.5 - 0.005 * S, L.rackRearZ + 0.024 * S);
    rackGroup.add(rearSpine);

    for (let s = -1; s <= 1; s++) {
        const slat = makeMesh(
            `rack_rear_slat_${s + 2}`,
            makeRoundedBox(0.032 * S, rearSpineH - 0.08 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        slat.position.set(s * rearSpineW * 0.28, L.rackBaseY + rearSpineH * 0.5 - 0.005 * S, L.rackRearZ + 0.006 * S);
        rackGroup.add(slat);
    }

    const rodSpanHalfX = cheekHalfX - 0.010 * S;
    const handleGeo = makeLatheProfile([
        [0, 0], [L.rRod * 1.05, 0], [L.rHandle, 0.018 * S],
        [L.rHandle * 0.92, 0.075 * S], [L.rHandle * 0.55, 0.095 * S], [0, 0.098 * S]
    ], 10);
    const paperW = (cheekHalfX * 2) - 0.13 * S;
    let heroNewspaperMesh = null;

    for (let i = 0; i < L.rodTiers; i++) {
        const t = L.rodTiers === 1 ? 0.5 : i / (L.rodTiers - 1);
        const ry = (L.rackBaseY + 0.24 * S) + t * ((L.rackTopY - 0.11 * S) - (L.rackBaseY + 0.24 * S));
        const rz = (L.rackFrontZ - 0.038 * S) + t * ((L.rackRearZ + 0.145 * S) - (L.rackFrontZ - 0.038 * S));

        makeStrutBetween(
            `news_rod_${i + 1}`,
            [-rodSpanHalfX, ry, rz],
            [rodSpanHalfX, ry, rz],
            L.rRod, matBrass, { parent: rackGroup, embed: 0.015 * S }
        );

        const handle = makeMesh(`news_rod_handle_${i + 1}`, handleGeo, matWoodDark);
        handle.rotation.z = -Math.PI * 0.5;
        handle.position.set(rodSpanHalfX + 0.008 * S, ry, rz);
        rackGroup.add(handle);

        const foldGroup = makeGroup(`newspaper_tier_${i + 1}`);
        foldGroup.position.set((rand() - 0.5) * 0.018 * S, ry - 0.004 * S, rz);
        foldGroup.rotation.z = (rand() - 0.5) * 0.035;
        rackGroup.add(foldGroup);

        const tierMat = i % 2 === 0 ? matPaper : matPaperAlt;
        const spineCap = makeMesh(
            `news_fold_spine_${i + 1}`,
            makeRoundedBox(paperW, 0.024 * S, 0.028 * S, 0.009 * S, 2, 2.3),
            tierMat
        );
        spineCap.position.set(0, 0.004 * S, 0);

        const frontLeaf = markNamedPart(makeMesh(
            `news_sheet_front_${i + 1}`,
            makeRoundedBox(paperW, L.paperH, L.paperThick, 0.004 * S, 1, 2.6),
            tierMat
        ));
        frontLeaf.position.set(0, -L.paperH * 0.48, 0.014 * S);
        frontLeaf.rotation.x = -0.045;

        const backLeaf = makeMesh(
            `news_sheet_back_${i + 1}`,
            makeRoundedBox(paperW - 0.008 * S, L.paperH * 0.94, L.paperThick * 0.85, 0.004 * S, 1, 2.6),
            matPaperAlt
        );
        backLeaf.position.set(0, -L.paperH * 0.46, -0.012 * S);
        backLeaf.rotation.x = 0.035;

        foldGroup.add(spineCap, frontLeaf, backLeaf);
        if (i === 0) heroNewspaperMesh = frontLeaf;
    }
    handleGeo.dispose();

    if (heroNewspaperMesh) {
        mountSurfaceDecal('decal_hero_front_page', heroNewspaperMesh, matNewsDecal, [paperW * 0.92, L.paperH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const crownZ = L.rackRearZ + 0.08 * S;
    const crownBase = markNamedPart(makeMesh(
        'stand_crown_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.024 * S, L.crownH, 0.21 * S, 0.014 * S, 2, smooth)),
        matWood
    ));
    crownBase.position.set(0, L.rackTopY + L.crownH * 0.5 - 0.012 * S, crownZ);

    const crownCap = makeMesh(
        'stand_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.056 * S, 0.032 * S, 0.24 * S, 0.010 * S, 2, smooth)),
        matWoodDark
    );
    crownCap.position.set(0, L.crownTopY - 0.016 * S, crownZ);
    rackGroup.add(crownBase, crownCap);

    const plaqueW = Math.min(L.standW * 0.62, 0.52 * S);
    const plaqueH = L.crownH * 0.72;
    const plaqueFrame = markNamedPart(makeMesh(
        'stand_header_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownBase, '+z', 0.004 * S, [0, 0, 0], rackGroup);
    mountSurfaceDecal('decal_header_title', plaqueFrame, matPlaqueDecal, [plaqueW * 0.92, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (hasReadingLamp) {
        const lampGroup = makeGroup('stand_bankers_lamp');
        rackGroup.add(lampGroup);
        const shadeW = Math.min(L.standW * 0.52, 0.44 * S);
        const armHalfX = shadeW * 0.36;
        const shadeY = L.crownTopY + 0.13 * S;
        const shadeZ = crownZ + 0.21 * S;

        const rosetteGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.024 * S, 0.016 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ros = makeMesh(`lamp_rosette_${tag}`, rosetteGeo, matBrass);
            ros.position.set(sx * armHalfX, L.crownTopY - 0.004 * S, crownZ + 0.02 * S);
            lampGroup.add(ros);

            const armGeo = makeTaperedTube([
                [sx * armHalfX, L.crownTopY + 0.008 * S, crownZ + 0.02 * S],
                [sx * armHalfX, L.crownTopY + 0.14 * S, crownZ + 0.03 * S],
                [sx * armHalfX, L.crownTopY + 0.19 * S, crownZ + 0.12 * S],
                [sx * armHalfX, shadeY + 0.02 * S, shadeZ - 0.01 * S]
            ], [0.009 * S, 0.0085 * S, 0.008 * S, 0.0075 * S], 12, 8);
            const armMesh = makeMesh(`lamp_gooseneck_${tag}`, armGeo, matBrass);
            lampGroup.add(armMesh);
        }
        rosetteGeo.dispose();

        const shadeShell = markNamedPart(makeMesh(
            'bankers_lamp_shade',
            bakeConvexEdgeHighlight(makeRoundedBox(shadeW, 0.068 * S, 0.115 * S, 0.022 * S, 2, 2.2)),
            matShade
        ));
        shadeShell.position.set(0, shadeY, shadeZ);
        shadeShell.rotation.x = 0.24;

        const bulbCore = makeMesh(
            'bankers_lamp_bulb',
            makeRoundedBox(shadeW * 0.78, 0.024 * S, 0.044 * S, 0.010 * S, 2, 2.3),
            matGlow, false
        );
        bulbCore.position.set(0, shadeY - 0.026 * S, shadeZ + 0.006 * S);
        bulbCore.rotation.x = 0.24;

        for (const sx of [-1, 1]) {
            const cap = makeMesh(
                `lamp_endcap_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.016 * S, 0.072 * S, 0.118 * S, 0.006 * S, 1, 2.5),
                matBrass
            );
            cap.position.set(sx * (shadeW * 0.5 + 0.004 * S), shadeY, shadeZ);
            cap.rotation.x = 0.24;
            lampGroup.add(cap);
        }
        lampGroup.add(shadeShell, bulbCore);
    }

    const journal1 = makeMesh(
        'ledge_bound_journal_1',
        makeRoundedBox(0.14 * S, 0.024 * S, 0.105 * S, 0.005 * S, 1, 2.5),
        matInkAccent
    );
    journal1.position.set(-L.standW * 0.34, L.cabTopY + 0.010 * S, L.standD * 0.30);
    journal1.rotation.y = 0.16;

    const journal2 = makeMesh(
        'ledge_bound_journal_2',
        makeRoundedBox(0.125 * S, 0.020 * S, 0.095 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    journal2.position.set(-L.standW * 0.33, L.cabTopY + 0.030 * S, L.standD * 0.29);
    journal2.rotation.y = -0.10;

    const magRim = makeMesh(
        'ledge_magnifier_rim',
        makeLatheProfile([[0.028 * S, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S], [0.028 * S, 0.012 * S], [0.028 * S, 0]], 14),
        matBrass
    );
    magRim.position.set(L.standW * 0.34, L.cabTopY - 0.002 * S, L.standD * 0.31);
    const magLens = makeMesh(
        'ledge_magnifier_lens',
        makeLatheProfile([[0, 0.002 * S], [0.029 * S, 0.002 * S], [0.029 * S, 0.010 * S], [0, 0.010 * S]], 12),
        matShade
    );
    magLens.position.set(L.standW * 0.34, L.cabTopY - 0.002 * S, L.standD * 0.31);
    makeStrutBetween(
        'ledge_magnifier_handle',
        [L.standW * 0.34 - 0.024 * S, L.cabTopY + 0.006 * S, L.standD * 0.31 + 0.024 * S],
        [L.standW * 0.34 - 0.072 * S, L.cabTopY + 0.006 * S, L.standD * 0.31 + 0.072 * S],
        [0.007 * S, 0.010 * S], matWoodDark, { parent: baseGroup, embed: 0.006 * S }
    );
    baseGroup.add(journal1, journal2, magRim, magLens);

    addSocket('tabletop_center', animGroup, [0, L.cabTopY, L.standD * 0.32], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, crownZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rackGroup, { name: 'col_stand_rack', type: 'box', parentNode: animGroup, layer: 'prop' });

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