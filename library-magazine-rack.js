// Asset: library_magazine_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Sloped multi-tier library periodical rack with articulated lower back-issue drawer & optional brass reading lamp.

export const meta = {
    id: 'library_magazine_rack',
    name: 'Library Magazine Rack',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['periodical_display', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'magazine', 'rack', 'periodical', 'furniture', 'school_campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'nordic_maple', 'archive_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.06, min: 0.84, max: 1.28, step: 0.11 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasHeaderLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Oak Rack',
            values: { colorway: 'heritage_oak', widthSpan: 1.06, shelfTiers: 4, hasHeaderLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Maple Stand',
            values: { colorway: 'nordic_maple', widthSpan: 0.84, shelfTiers: 3, hasHeaderLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Archive Display',
            values: { colorway: 'archive_walnut', widthSpan: 1.28, shelfTiers: 5, hasHeaderLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Reading Room',
            values: { colorway: 'heritage_oak', widthSpan: 1.17, shelfTiers: 4, hasHeaderLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Five-Tier',
            values: { colorway: 'nordic_maple', widthSpan: 0.95, shelfTiers: 5, hasHeaderLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_study_table', 'library_card_catalog', 'library_reading_chair', 'library_book_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'nordic_maple', 'archive_walnut'], 'heritage_oak');
    const widthSpan = clamp(options.widthSpan, 0.84, 1.28, 1.06);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasHeaderLamp = options.hasHeaderLamp !== undefined ? Boolean(options.hasHeaderLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHeaderLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.35;

    const PALETTES = {
        heritage_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', hood: '#2E6F40',
            paper: '#F6EEDF', glow: '#FF9E2C',
            covers: ['#C93B4B', '#2F6FD6', '#3B8C5A', '#D98C34']
        },
        nordic_maple: {
            wood: '#D8B98E', woodDark: '#A88254', brass: '#B8C4D0', hood: '#3A4A5C',
            paper: '#FAF5EB', glow: '#FFF2A6',
            covers: ['#E05A47', '#3B7DD8', '#4AA372', '#8B5CF6']
        },
        archive_walnut: {
            wood: '#5E3D24', woodDark: '#3E2615', brass: '#D4A24C', hood: '#244A38',
            paper: '#EFE5D1', glow: '#FFAD42',
            covers: ['#B33642', '#26539C', '#2E704A', '#C48A2C']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;

    const rackW = widthSpan * S;
    const botD = 0.48 * S;
    const topD = 0.24 * S;
    const footH = 0.08 * S;
    const plinthH = 0.036 * S;
    const baseH = footH + plinthH;
    const cabinetH = 0.30 * S;
    const cabinetTopY = baseH + cabinetH;
    const slopeH = (0.76 + shelfTiers * 0.075) * S;
    const rackTopY = cabinetTopY + slopeH;
    const crownH = 0.036 * S;
    const cheekT = 0.036 * S;
    const innerW = rackW - cheekT * 2;
    const counterT = 0.028 * S;
    const bayH = cabinetH - counterT;

    const L = strictLayout({
        S, rackW, botD, topD, halfD: botD * 0.5,
        footH, plinthH, baseH, cabinetH, cabinetTopY,
        slopeH, rackTopY, crownH, crownTopY: rackTopY + crownH,
        cheekT, innerW, counterT, bayH,
        drawerW: innerW - 0.018 * S,
        drawerH: bayH - 0.018 * S,
        drawerD: botD - 0.09 * S,
        drawerStroke: 0.26 * S,
        topFrontZ: -botD * 0.5 + topD,
        botFrontZ: botD * 0.5,
        slopeAngle: Math.atan2(botD - topD, slopeH),
        shelfTiers
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHood = makeMat('mat_rack_hood', 'primary_surface', {
        color: pal.hood, roughness: 0.32, metalness: 0.22, hdrClearcoat: 0.65
    });
    const matPaper = makeMat('mat_mag_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_rack_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });
    const matCovers = pal.covers.map((hex, idx) =>
        makeMat(`mat_mag_cover_${idx}`, 'primary_surface', {
            color: hex, roughness: 0.44, metalness: 0.02
        })
    );

    const decalHeader = makeCanvasDecal('decal_rack_header', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, h * 0.045);
        ctx.strokeRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = `bold ${Math.round(h * 0.36)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PERIODICALS', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.42, transparent: false });

    const decalDrawer = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#FAF3E3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2A1E14';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BACK ISSUES', w * 0.5, h * 0.38, w * 0.84);
        ctx.font = `${Math.round(h * 0.24)}px monospace`;
        ctx.fillStyle = '#6E4726';
        ctx.fillText('ARCHIVE · 01-12', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 256, height: 96, roughness: 0.65, transparent: false });

    const decalRearPlate = makeCanvasDecal('decal_rear_inventory', (ctx, w, h) => {
        ctx.fillStyle = '#33291F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8C67A';
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMPUS LIBRARY', w * 0.5, h * 0.36, w * 0.82);
        ctx.fillText('REF · RACK-04', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.34, transparent: false });

    const magThemes = [
        { bg: '#C93B4B', band: '#FFF6E5', title: 'SCIENCE', accent: '#FFD166' },
        { bg: '#2F6FD6', band: '#E8F2FF', title: 'DESIGN', accent: '#FF8A80' },
        { bg: '#2E6F40', band: '#F2F7EB', title: 'NATURE', accent: '#E2C285' }
    ];
    const magDecals = magThemes.map((th, idx) =>
        makeCanvasDecal(`decal_mag_cover_${idx}`, (ctx, w, h) => {
            ctx.fillStyle = th.bg;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = th.band;
            ctx.fillRect(w * 0.08, h * 0.07, w * 0.84, h * 0.16);
            ctx.fillStyle = '#1E242B';
            ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(th.title, w * 0.5, h * 0.155, w * 0.78);
            ctx.fillStyle = th.accent;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.56, w * 0.24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = th.band;
            ctx.fillRect(w * 0.14, h * 0.83, w * 0.72, h * 0.04);
            ctx.fillRect(w * 0.22, h * 0.89, w * 0.56, h * 0.03);
        }, { width: 256, height: 320, roughness: 0.42, transparent: false })
    );

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_hood) matByName.mat_rack_hood.color.set(p.hood);
        if (matByName.mat_mag_paper) matByName.mat_mag_paper.color.set(p.paper);
        p.covers.forEach((hex, idx) => {
            const m = matByName[`mat_mag_cover_${idx}`];
            if (m) m.color.set(hex);
        });
        if (matByName.mat_rack_lamp_glow) {
            matByName.mat_rack_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_lamp_glow, p.glow, 0.24);
            setNightEmissive(matByName.mat_rack_lamp_glow, p.glow, 1.55);
        }
    });

    // 1. Turned Feet, Ferrules & Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.023 * S, 0.025 * S],
        [0.032 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0215 * S, 0], [0.0245 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.068 * S);
            const fz = sz * (L.halfD - 0.068 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
        const sxPos = sx * (L.rackW * 0.5 - 0.068 * S);
        makeStrutBetween(
            `rack_base_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sxPos, L.footH * 0.48, -L.halfD + 0.068 * S],
            [sxPos, L.footH * 0.48, L.halfD - 0.068 * S],
            0.012 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
        );
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'rack_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024 * S, L.plinthH, L.botD + 0.024 * S, 0.010 * S, 2, smooth)),
        matWoodDark
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Sculpted Sloped Side Cheeks (Primary Silhouette)
    const cheekPts = [
        [-L.halfD, L.baseH - 0.01 * S],
        [L.botFrontZ, L.baseH - 0.01 * S],
        [L.botFrontZ, L.cabinetTopY],
        [L.topFrontZ, L.rackTopY],
        [-L.halfD, L.rackTopY]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekT, 0.007 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rack_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * (L.rackW * 0.5 - L.cheekT * 0.5), 0, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 3. Rear Wainscot Backboard, Louvers & Inventory Plate (Back-3/4 Polish)
    const backH = L.rackTopY - L.baseH + 0.01 * S;
    const backPanel = markNamedPart(makeMesh(
        'rack_back_wainscot',
        makeRecessedPanel(L.innerW + 0.016 * S, backH, 0.032 * S, 0.048 * S, 0.014 * S, 0.006 * S),
        matWoodDark
    ));
    backPanel.rotation.y = Math.PI;
    backPanel.position.set(0, L.baseH + backH * 0.5 - 0.005 * S, -L.halfD + 0.018 * S);
    animGroup.add(backPanel);

    const rearCrossRail = makeMesh(
        'rack_rear_mid_rail',
        makeRoundedBox(L.innerW - 0.04 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matWood
    );
    rearCrossRail.position.set(0, L.cabinetTopY + L.slopeH * 0.36, -L.halfD - 0.003 * S);
    animGroup.add(rearCrossRail);

    const rearPlate = makeMesh(
        'rack_rear_brass_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
        matBrass
    );
    rearPlate.position.set(0, L.cabinetTopY + L.slopeH * 0.68, -L.halfD - 0.005 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('rack_rear_plate_decal', rearPlate, decalRearPlate, [0.155 * S, 0.074 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(
            `rack_rear_vent_${v}`,
            makeRoundedBox(L.innerW * 0.54, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6),
            matWood
        );
        vent.position.set(0, L.baseH + 0.09 * S + v * 0.036 * S, -L.halfD - 0.002 * S);
        vent.rotation.x = 0.25;
        animGroup.add(vent);
    }

    // 4. Lower Cabinet Counter Ledge & Articulated Back-Issue Archive Drawer
    const counterLedge = markNamedPart(makeMesh(
        'rack_counter_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, L.counterT, L.botD + 0.016 * S, 0.008 * S, 2, smooth)),
        matWoodDark
    ));
    counterLedge.position.set(0, L.cabinetTopY - L.counterT * 0.5, 0.006 * S);
    animGroup.add(counterLedge);

    const drawerY = L.baseH + L.bayH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, drawerY, L.botFrontZ - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(
            `rack_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        pull.position.set(sgn * (L.drawerW * 0.28), 0.018 * S, 0.028 * S);
        drawerOff.add(pull);
    }

    const labelFrame = makeMesh(
        'rack_drawer_label_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
        matBrass
    );
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, -0.012 * S, 0], drawerOff);
    mountSurfaceDecal('rack_drawer_label_decal', labelFrame, decalDrawer, [0.136 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Stacked Back-Issue Folios Inside the Archive Drawer Cavity
    for (let k = 0; k < 3; k++) {
        const stackX = (k - 1) * (L.drawerW * 0.29);
        const folio = makeMesh(
            `drawer_archive_folio_${k}`,
            makeRoundedBox(L.drawerW * 0.24, 0.055 * S, L.drawerD * 0.72, 0.006 * S, 1, 2.6),
            matCovers[k % matCovers.length]
        );
        folio.position.set(stackX, -L.drawerH * 0.16, -L.drawerD * 0.50);
        folio.rotation.y = (rand() - 0.5) * 0.08;
        drawerOff.add(folio);
    }

    // 5. Stepped Sloped Magazine Tiers, Brass Retaining Rails & Stocked Magazines
    const tierStepY = (L.slopeH - 0.05 * S) / L.shelfTiers;
    const magsPerTier = widthSpan >= 1.12 ? 4 : 3;
    const magSlotW = (L.innerW - 0.06 * S) / magsPerTier;
    const magW = Math.min(0.22 * S, magSlotW * 0.84);
    const magH = Math.min(0.28 * S, tierStepY * 1.18);
    const magT = 0.014 * S;
    let firstTierSlotY = L.cabinetTopY + 0.08 * S;
    let firstTierSlotZ = L.botFrontZ - 0.06 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierBotY = L.cabinetTopY + 0.028 * S + t * tierStepY;
        const frac = (tierBotY - L.cabinetTopY) / L.slopeH;
        const frontEdgeZ = L.botFrontZ - frac * (L.botFrontZ - L.topFrontZ);
        if (t === 0) {
            firstTierSlotY = tierBotY + 0.06 * S;
            firstTierSlotZ = frontEdgeZ - 0.03 * S;
        }

        const tierGroup = makeGroup(`rack_tier_${t}`);
        tierGroup.position.set(0, tierBotY, frontEdgeZ - 0.036 * S);
        tierGroup.rotation.x = -L.slopeAngle;
        animGroup.add(tierGroup);

        const pocketBack = makeMesh(
            `tier_back_${t}`,
            makeRoundedBox(L.innerW + 0.016 * S, tierStepY * 1.04, 0.018 * S, 0.004 * S, 1, 2.5),
            matWoodDark
        );
        pocketBack.position.set(0, tierStepY * 0.50, -0.022 * S);
        const pocketLedge = makeMesh(
            `tier_ledge_${t}`,
            makeRoundedBox(L.innerW + 0.016 * S, 0.020 * S, 0.068 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        pocketLedge.position.set(0, 0.004 * S, 0.006 * S);
        tierGroup.add(pocketBack, pocketLedge);

        const railY = 0.072 * S;
        const railZ = 0.032 * S;
        makeStrutBetween(
            `tier_brass_rail_${t}`,
            [-L.innerW * 0.5 - 0.006 * S, railY, railZ],
            [L.innerW * 0.5 + 0.006 * S, railY, railZ],
            0.0075 * S, matBrass, { parent: tierGroup, embed: 0.008 * S, radialSeg: 8 }
        );
        for (const sgn of [-1, 1]) {
            const collar = makeMesh(
                `tier_rail_collar_${t}_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6),
                matBrass
            );
            collar.position.set(sgn * (L.innerW * 0.5 - 0.004 * S), railY, railZ);
            tierGroup.add(collar);
        }

        for (let m = 0; m < magsPerTier; m++) {
            const mx = -((magsPerTier - 1) * 0.5) * magSlotW + m * magSlotW;
            const tiltZ = (rand() - 0.5) * 0.055;
            const matCov = matCovers[(t * 3 + m) % matCovers.length];
            const magPages = makeMesh(
                `mag_pages_${t}_${m}`,
                makeRoundedBox(magW, magH, magT, 0.003 * S, 1, 2.6),
                matPaper
            );
            magPages.position.set(mx, 0.014 * S + magH * 0.5, -0.004 * S);
            magPages.rotation.z = tiltZ;
            tierGroup.add(magPages);

            const magCover = makeMesh(
                `mag_cover_${t}_${m}`,
                makeRoundedBox(magW * 0.96, magH * 0.96, 0.006 * S, 0.002 * S, 1, 2.6),
                matCov
            );
            magCover.position.set(mx, 0.014 * S + magH * 0.5, 0.004 * S);
            magCover.rotation.z = tiltZ;
            tierGroup.add(magCover);

            if ((t === L.shelfTiers - 1 && m === 0) || (t === 1 && m === magsPerTier - 1) || (t === 0 && m === 1)) {
                const decalIdx = (t + m) % magDecals.length;
                mountSurfaceDecal(`mag_decal_${t}_${m}`, magCover, magDecals[decalIdx], [magW * 0.86, magH * 0.86], {
                    face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
                });
            }
        }
    }

    // 6. Crown Cap & Optional Brass Header Signboard + Banker Reading Lamp
    const crownCenterZ = -L.halfD + L.topD * 0.5 + 0.008 * S;
    const crownCap = markNamedPart(makeMesh(
        'rack_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.crownH, L.topD + 0.036 * S, 0.010 * S, 2, smooth)),
        matWoodDark
    ));
    crownCap.position.set(0, L.rackTopY + L.crownH * 0.5, crownCenterZ);
    animGroup.add(crownCap);

    if (hasHeaderLamp) {
        const signW = L.rackW * 0.72;
        const signH = 0.145 * S;
        const signY = L.crownTopY + 0.135 * S;
        const signZ = crownCenterZ + 0.025 * S;

        for (const sgn of [-1, 1]) {
            const px = sgn * (signW * 0.38);
            makeStrutBetween(
                `rack_header_post_${sgn > 0 ? 'l' : 'r'}`,
                [px, L.crownTopY - 0.01 * S, crownCenterZ],
                [px, signY - signH * 0.42, signZ],
                0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
            );
            const finial = makeMesh(
                `rack_header_finial_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.032 * S, 0.020 * S, 0.032 * S, 0.006 * S, 1, 2.6),
                matBrass
            );
            finial.position.set(px, L.crownTopY + 0.008 * S, crownCenterZ);
            animGroup.add(finial);
        }

        const headerBoard = markNamedPart(makeMesh(
            'rack_header_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.032 * S, 0.009 * S, 2, smooth)),
            matWood
        ));
        headerBoard.position.set(0, signY, signZ);
        animGroup.add(headerBoard);
        mountSurfaceDecal('rack_header_decal', headerBoard, decalHeader, [signW * 0.88, signH * 0.78], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const lampW = signW * 0.78;
        const lampY = signY - signH * 0.5 - 0.022 * S;
        const lampZ = signZ + 0.075 * S;
        makeStrutBetween('rack_lamp_arm_l', [-lampW * 0.36, signY - 0.02 * S, signZ + 0.01 * S], [-lampW * 0.36, lampY + 0.015 * S, lampZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('rack_lamp_arm_r', [lampW * 0.36, signY - 0.02 * S, signZ + 0.01 * S], [lampW * 0.36, lampY + 0.015 * S, lampZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const lampHood = markNamedPart(makeMesh(
            'rack_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.038 * S, 0.068 * S, 0.014 * S, 2, 2.3)),
            matHood
        ));
        lampHood.position.set(0, lampY + 0.010 * S, lampZ);
        lampHood.rotation.x = 0.24;
        const lampDiffuser = makeMesh(
            'rack_lamp_diffuser',
            makeRoundedBox(lampW * 0.90, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.6),
            matGlow, false
        );
        lampDiffuser.position.set(0, lampY - 0.006 * S, lampZ + 0.002 * S);
        lampDiffuser.rotation.x = 0.24;
        animGroup.add(lampHood, lampDiffuser);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.cabinetTopY, L.botFrontZ - 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY, crownCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    for (let s = 0; s < 3; s++) {
        const sx = (s - 1) * (L.innerW * 0.30);
        addSocket(`slot_${s + 1}`, animGroup, [sx, firstTierSlotY, firstTierSlotZ], [-L.slopeAngle, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    }

    addAutoCollider([plinth, backPanel, crownCap], { name: 'col_rack_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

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