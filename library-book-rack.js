// Asset: library_book_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Classic campus library book rack with recessed shelves, catalog drawer, hinged lower cabinet, and gallery lamps.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_catalog_pivot) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'library_book_rack',
    name: 'Library Book Rack',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelf', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'bookshelf', 'book_rack', 'furniture', 'school', 'campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_sage', 'walnut_slate'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.55, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Archive Rack', values: { colorway: 'mahogany_brass', widthSpan: 1.20, shelfTiers: 4, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Rack', values: { colorway: 'oak_sage', widthSpan: 0.95, shelfTiers: 3, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Stacks', values: { colorway: 'walnut_slate', widthSpan: 1.55, shelfTiers: 5, hasReadingLamp: true, openAmount: 0.7, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Late Night Reading', values: { colorway: 'mahogany_brass', widthSpan: 1.25, shelfTiers: 4, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low Reading Case', values: { colorway: 'oak_sage', widthSpan: 1.40, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_reading_desk', 'library_rolling_ladder', 'librarian_study_chair', 'antique_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_sage', 'walnut_slate'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.55, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#7B462B', woodDark: '#562F1C', brass: '#D4A24C', iron: '#3A414A',
            bookA: '#9E323A', bookB: '#2E5E4E', bookC: '#2D4E7E', bookD: '#B87A32',
            plaqueBg: '#25352E', glow: '#FF9E2C'
        },
        oak_sage: {
            wood: '#BA8B57', woodDark: '#875F36', brass: '#C9A258', iron: '#434C54',
            bookA: '#4E7A5B', bookB: '#C25B47', bookC: '#3B668C', bookD: '#C79B44',
            plaqueBg: '#2C4239', glow: '#FFE18C'
        },
        walnut_slate: {
            wood: '#5E4434', woodDark: '#3E2D23', brass: '#B8C4D0', iron: '#2A3038',
            bookA: '#3A537A', bookB: '#8C3B4B', bookC: '#456B5E', bookD: '#A87946',
            plaqueBg: '#222A35', glow: '#FFD27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const footH = 0.075 * S;
    const plinthH = 0.055 * S;
    const cabH = 0.42 * S;
    const drawerBayH = 0.145 * S;
    const ledgeH = 0.036 * S;
    const tierH = 0.275 * S;
    const shelfT = 0.024 * S;
    const upperH = shelfTiers * tierH + shelfT;
    const friezeH = 0.085 * S;
    const crownH = 0.042 * S;
    const rackW = widthSpan * S;
    const rackD = 0.44 * S;
    const wallT = 0.038 * S;
    const backT = 0.026 * S;
    const upperD = rackD - 0.036 * S;
    const innerW = rackW - wallT * 2;
    const innerD = rackD - backT;
    const cabBaseY = footH + plinthH;
    const drawerBayBaseY = cabBaseY + cabH;
    const ledgeBaseY = drawerBayBaseY + drawerBayH;
    const upperBaseY = ledgeBaseY + ledgeH;
    const friezeBaseY = upperBaseY + upperH;
    const totalH = friezeBaseY + friezeH + crownH;

    const L = strictLayout({
        S, rackW, rackD, upperD, wallT, backT, innerW, innerD,
        footH, plinthH, cabH, drawerBayH, ledgeH, tierH, shelfT,
        upperH, friezeH, crownH, cabBaseY, drawerBayBaseY, ledgeBaseY,
        upperBaseY, friezeBaseY, totalH, shelfTiers,
        doorW: innerW * 0.5 - 0.005 * S,
        doorH: cabH - wallT * 1.4,
        doorT: 0.024 * S,
        drawerW: innerW - 0.016 * S,
        drawerH: drawerBayH - 0.036 * S,
        drawerD: rackD - backT - 0.042 * S,
        drawerStroke: 0.24 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matPages = makeMat('mat_book_pages', 'primary_surface', { color: '#F2E7D0', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matBookD = makeMat('mat_book_d', 'cloth_accent', { color: pal.bookD, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_lamp_lens', 'glass_clear', {
        color: '#FFF6E0', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const bookMats = [matBookA, matBookB, matBookC, matBookD];

    const decalPlaque = makeCanvasDecal('decal_library_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.02);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#FFF5DF';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE · 04', w * 0.5, h * 0.44, w * 0.82);
        ctx.fillStyle = pal.brass;
        ctx.font = `600 ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('CAMPUS LIBRARY', w * 0.5, h * 0.74, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_book_d) matByName.mat_book_d.color.set(p.bookD);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.45);
        }
    });

    // 1. Turned Feet & Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.018 * S],
        [0.020 * S, 0.042 * S], [0.032 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 10);
    const footPadGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.010 * S], [0, 0.010 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.08 * S);
            const fz = sz * (L.rackD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const pad = makeMesh(`rack_foot_pad_${tag}`, footPadGeo, matBrass);
            pad.position.set(fx, 0, fz);
            animGroup.add(foot, pad);
        }
    }
    footGeo.dispose();
    footPadGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'rack_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.028 * S, L.plinthH, L.rackD + 0.024 * S, 0.012 * S, 2, L.smooth)),
        matWoodDark
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Recessed Cabinet Bay + Interior Folio Books + Twin Hinged Doors
    const cabShell = markNamedPart(makeMesh(
        'rack_lower_cabinet',
        makeRecessedPanel(L.rackW, L.cabH, L.rackD, L.wallT, L.innerD, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabShell.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cabShell);

    const cabMidShelf = makeMesh(
        'cabinet_interior_shelf',
        makeRoundedBox(L.innerW - 0.012 * S, 0.020 * S, L.innerD - 0.036 * S, 0.004 * S, 1, 2.5),
        matWoodDark
    );
    cabMidShelf.position.set(0, L.cabBaseY + L.cabH * 0.5, -0.008 * S);
    animGroup.add(cabMidShelf);

    for (let i = 0; i < 3; i++) {
        const folio = makeMesh(
            `cabinet_folio_${i + 1}`,
            makeRoundedBox(0.24 * S - i * 0.018 * S, 0.036 * S, 0.18 * S, 0.005 * S, 1, 2.5),
            bookMats[i % bookMats.length]
        );
        folio.position.set(-L.innerW * 0.18, L.cabBaseY + L.wallT + 0.018 * S + i * 0.037 * S, -0.02 * S);
        folio.rotation.y = (rand() - 0.5) * 0.12;
        animGroup.add(folio);
    }

    const openRad = openAmount * (96 * Math.PI / 180);
    const doorY = L.cabBaseY + L.cabH * 0.5;
    const doorZ = L.rackD * 0.5 + 0.006 * S;
    const knobGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.012 * S],
        [0.016 * S, 0.020 * S], [0.013 * S, 0.030 * S], [0, 0.032 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const hingeX = isLeft ? -L.innerW * 0.5 : L.innerW * 0.5;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [-105, 0] : [0, 105] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, isLeft ? -openRad : openRad, 0] });
        const panelX = isLeft ? L.doorW * 0.5 : -L.doorW * 0.5;

        const doorPanel = markNamedPart(makeMesh(
            `cabinet_door_panel_${side}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.032 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        ));
        doorPanel.position.set(panelX, 0, L.doorT * 0.5);
        doorOff.add(doorPanel);

        const knob = makeMesh(`cabinet_door_knob_${side}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(isLeft ? L.doorW - 0.044 * S : -L.doorW + 0.044 * S, 0.02 * S, L.doorT + 0.004 * S);
        doorOff.add(knob);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hinge = makeMesh(
                `cabinet_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(0.014 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                matBrass
            );
            hinge.position.set(isLeft ? 0.004 * S : -0.004 * S, hy, L.doorT * 0.45);
            doorOff.add(hinge);
        }
    }
    knobGeo.dispose();

    // 3. Middle Catalog Drawer Bay & Prismatic Sliding Drawer
    const drawerHousing = markNamedPart(makeMesh(
        'rack_drawer_housing',
        makeRecessedPanel(L.rackW, L.drawerBayH, L.rackD, 0.026 * S, L.innerD, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    drawerHousing.position.set(0, L.drawerBayBaseY + L.drawerBayH * 0.5, 0);
    animGroup.add(drawerHousing);

    const drawerMidY = L.drawerBayBaseY + L.drawerBayH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_catalog_pivot', animGroup, [0, drawerMidY, L.rackD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_catalog_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'catalog_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
    const drawerFront = makeMesh(
        'catalog_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const pullX = sgn * Math.min(L.drawerW * 0.28, 0.30 * S);
        const pullBar = makeMesh(
            `catalog_drawer_pull_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
            matBrass
        );
        pullBar.position.set(pullX, -0.004 * S, 0.026 * S);
        const labelFrame = makeMesh(
            `catalog_label_frame_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.088 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.6),
            matBrass
        );
        labelFrame.position.set(pullX, 0.024 * S, 0.022 * S);
        drawerOff.add(pullBar, labelFrame);
    }

    for (let c = 0; c < 4; c++) {
        const card = makeMesh(
            `catalog_index_card_${c + 1}`,
            makeRoundedBox(L.drawerW * 0.42, L.drawerH * 0.62, 0.006 * S, 0.002 * S, 1, 2.5),
            matPages
        );
        card.position.set(-L.drawerW * 0.22, 0.006 * S, -0.06 * S - c * 0.055 * S);
        drawerOff.add(card);
    }

    // 4. Mid Counter Ledge Separating Lower Credenza & Upper Bookcase
    const midLedge = markNamedPart(makeMesh(
        'rack_mid_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.034 * S, L.ledgeH, L.rackD + 0.024 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    ));
    midLedge.position.set(0, L.ledgeBaseY + L.ledgeH * 0.5, 0);
    animGroup.add(midLedge);

    // 5. Upper Open Bookcase Carcase (Aligned to Rear, Stepped Back at Front)
    const upperCenterZ = -L.rackD * 0.5 + L.upperD * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(
            `rack_side_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.upperH, L.upperD, 0.009 * S, 2, L.smooth)),
            matWood
        ));
        pilaster.position.set(sgn * (L.rackW * 0.5 - L.wallT * 0.5), L.upperBaseY + L.upperH * 0.5, upperCenterZ);
        animGroup.add(pilaster);

        const trimBead = makeMesh(
            `rack_pilaster_flute_${tag}`,
            makeRoundedBox(0.014 * S, L.upperH - 0.04 * S, 0.014 * S, 0.004 * S, 1, 2.6),
            matWoodDark
        );
        trimBead.position.set(sgn * (L.rackW * 0.5 - L.wallT * 0.5), L.upperBaseY + L.upperH * 0.5, upperCenterZ + L.upperD * 0.5 + 0.004 * S);
        animGroup.add(trimBead);
    }

    const upperBack = markNamedPart(makeMesh(
        'rack_upper_backboard',
        makeRoundedBox(L.innerW + 0.016 * S, L.upperH, L.backT, 0.005 * S, 1, 2.6),
        matWoodDark
    ));
    upperBack.position.set(0, L.upperBaseY + L.upperH * 0.5, -L.rackD * 0.5 + L.backT * 0.5);
    animGroup.add(upperBack);

    // Rear Recessed Wainscoting Panels (-Z Back-3/4 Polish)
    const rearWainscotLower = markNamedPart(makeMesh(
        'rack_rear_panel_lower',
        makeRecessedPanel(L.rackW - 0.09 * S, L.cabH + L.drawerBayH - 0.06 * S, 0.022 * S, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    rearWainscotLower.rotation.y = Math.PI;
    rearWainscotLower.position.set(0, L.cabBaseY + (L.cabH + L.drawerBayH) * 0.5, -L.rackD * 0.5 - 0.006 * S);
    const rearWainscotUpper = markNamedPart(makeMesh(
        'rack_rear_panel_upper',
        makeRecessedPanel(L.rackW - 0.09 * S, L.upperH - 0.08 * S, 0.022 * S, 0.042 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matWood
    ));
    rearWainscotUpper.rotation.y = Math.PI;
    rearWainscotUpper.position.set(0, L.upperBaseY + L.upperH * 0.5, -L.rackD * 0.5 - 0.006 * S);
    animGroup.add(rearWainscotLower, rearWainscotUpper);

    for (const sgn of [-1, 1]) {
        const wallBracket = makeMesh(
            `rack_rear_anchor_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.042 * S, 0.064 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matIron
        );
        wallBracket.position.set(sgn * (L.rackW * 0.36), L.friezeBaseY - 0.06 * S, -L.rackD * 0.5 - 0.010 * S);
        animGroup.add(wallBracket);
    }

    // 6. Shelf Slabs + Curated Book Rows, Bookends & Horizontal Stacks
    const shelfD = L.upperD - L.backT - 0.012 * S;
    const shelfZ = -L.rackD * 0.5 + L.backT + shelfD * 0.5 + 0.004 * S;

    for (let t = 0; t <= L.shelfTiers; t++) {
        const sy = L.upperBaseY + t * L.tierH + L.shelfT * 0.5;
        const shelf = markNamedPart(makeMesh(
            `rack_shelf_tier_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, L.shelfT, shelfD, 0.005 * S, 1, 2.6)),
            matWood
        ));
        shelf.position.set(0, sy, shelfZ);
        animGroup.add(shelf);
    }

    const usableW = L.innerW - 0.05 * S;
    const startX = -usableW * 0.5;

    for (let t = 0; t < L.shelfTiers; t++) {
        const bayFloorY = L.upperBaseY + t * L.tierH + L.shelfT;
        let cursorX = startX + 0.015 * S;
        const maxX = usableW * 0.5 - 0.02 * S;
        let bookIdx = 0;
        const leaveRightGap = (t === 1 || t === L.shelfTiers - 1);
        const stopX = leaveRightGap ? maxX - 0.24 * S : maxX - 0.02 * S;

        while (cursorX < stopX) {
            const bThick = (0.028 + rand() * 0.018) * S;
            if (cursorX + bThick > stopX) break;
            const bHeight = (0.165 + rand() * 0.065) * S;
            const bDepth = (0.175 + rand() * 0.045) * S;
            const bMat = bookMats[(t * 3 + bookIdx) % bookMats.length];
            const bx = cursorX + bThick * 0.5;
            const bz = shelfZ + shelfD * 0.5 - bDepth * 0.5 - 0.028 * S - rand() * 0.016 * S;

            const isLeaning = (!leaveRightGap && cursorX + bThick * 2.5 > stopX && bookIdx > 4);
            const tiltZ = isLeaning ? -0.22 : (rand() - 0.5) * 0.04;

            const bookCover = makeMesh(
                `book_t${t}_${bookIdx}`,
                makeRoundedBox(bThick, bHeight, bDepth, 0.004 * S, 1, 2.5),
                bMat
            );
            bookCover.position.set(isLeaning ? bx + 0.022 * S : bx, bayFloorY + bHeight * 0.5 - 0.002 * S, bz);
            bookCover.rotation.z = tiltZ;
            animGroup.add(bookCover);

            if (bookIdx % 3 === 0) {
                const spineBand = makeMesh(
                    `book_band_t${t}_${bookIdx}`,
                    makeRoundedBox(bThick + 0.003 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.5),
                    matBrass
                );
                spineBand.position.set(bookCover.position.x, bayFloorY + bHeight * 0.72, bz + bDepth * 0.5 + 0.002 * S);
                spineBand.rotation.z = tiltZ;
                animGroup.add(spineBand);
            }

            cursorX += bThick + (0.004 + rand() * 0.006) * S;
            bookIdx++;
        }

        if (leaveRightGap) {
            const bookendX = cursorX + 0.018 * S;
            const endVert = makeMesh(`shelf_bookend_v_${t}`, makeRoundedBox(0.014 * S, 0.13 * S, 0.11 * S, 0.004 * S, 1, 2.5), matBrass);
            endVert.position.set(bookendX, bayFloorY + 0.065 * S, shelfZ);
            const endBase = makeMesh(`shelf_bookend_b_${t}`, makeRoundedBox(0.075 * S, 0.012 * S, 0.11 * S, 0.003 * S, 1, 2.5), matBrass);
            endBase.position.set(bookendX + 0.032 * S, bayFloorY + 0.006 * S, shelfZ);
            animGroup.add(endVert, endBase);

            const stackX = maxX - 0.10 * S;
            for (let s = 0; s < 2; s++) {
                const hBook = makeMesh(
                    `shelf_hstack_t${t}_${s}`,
                    makeRoundedBox(0.16 * S - s * 0.018 * S, 0.032 * S, 0.13 * S, 0.004 * S, 1, 2.5),
                    bookMats[(t + s + 1) % bookMats.length]
                );
                hBook.position.set(stackX, bayFloorY + 0.016 * S + s * 0.033 * S, shelfZ + 0.01 * S);
                hBook.rotation.y = (s === 0 ? 0.08 : -0.12);
                animGroup.add(hBook);
            }
        }
    }

    // 7. Crown Frieze, Cornice, Ladder Rail & Classification Plaque
    const crownFrieze = markNamedPart(makeMesh(
        'rack_crown_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.018 * S, L.friezeH, L.upperD + 0.018 * S, 0.008 * S, 2, L.smooth)),
        matWoodDark
    ));
    crownFrieze.position.set(0, L.friezeBaseY + L.friezeH * 0.5, upperCenterZ);
    animGroup.add(crownFrieze);

    const crownCornice = markNamedPart(makeMesh(
        'rack_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.072 * S, L.crownH, L.upperD + 0.064 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    crownCornice.position.set(0, L.friezeBaseY + L.friezeH + L.crownH * 0.5, upperCenterZ + 0.008 * S);
    animGroup.add(crownCornice);

    const railY = L.friezeBaseY + L.friezeH * 0.28;
    const railZ = upperCenterZ + L.upperD * 0.5 + 0.044 * S;
    makeStrutBetween('rack_ladder_rail', [-L.rackW * 0.46, railY, railZ], [L.rackW * 0.46, railY, railZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    for (const sgn of [-1, 1]) {
        const bx = sgn * L.rackW * 0.42;
        makeStrutBetween(`rack_rail_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, railY, upperCenterZ + L.upperD * 0.5], [bx, railY, railZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    const plaqueW = Math.min(L.rackW * 0.34, 0.36 * S);
    const plaqueH = L.friezeH * 0.72;
    const plaqueFrame = markNamedPart(makeMesh(
        'rack_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.6)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.002 * S, [0, 0.004 * S, 0], animGroup);
    mountSurfaceDecal('rack_plaque_decal', plaqueFrame, decalPlaque, [plaqueW * 0.88, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Optional Twin Brass Library Reading Lamps
    if (hasReadingLamp) {
        const lampBaseY = L.totalH;
        const lampBaseZ = upperCenterZ + 0.02 * S;
        const shadeGeo = makeLatheProfile([
            [0, 0.048 * S], [0.022 * S, 0.046 * S], [0.068 * S, 0],
            [0.058 * S, 0], [0.016 * S, 0.038 * S], [0, 0.038 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.rackW * 0.28;
            const lampFoot = markNamedPart(makeMesh(`rack_lamp_base_${tag}`, makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.008 * S, 2, 2.5), matBrass));
            lampFoot.position.set(lx, lampBaseY + 0.010 * S, lampBaseZ);
            animGroup.add(lampFoot);

            const armPts = [
                [lx, lampBaseY + 0.014 * S, lampBaseZ],
                [lx, lampBaseY + 0.14 * S, lampBaseZ + 0.03 * S],
                [lx, lampBaseY + 0.18 * S, lampBaseZ + 0.14 * S],
                [lx, lampBaseY + 0.13 * S, lampBaseZ + 0.22 * S]
            ];
            const armMesh = makeMesh(`rack_lamp_arm_${tag}`, makeTaperedTube(armPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 12, 8), matBrass);
            animGroup.add(armMesh);

            const shade = markNamedPart(makeMesh(`rack_lamp_shade_${tag}`, shadeGeo, matIron));
            shade.position.set(lx, lampBaseY + 0.095 * S, lampBaseZ + 0.225 * S);
            shade.rotation.x = 0.28;
            const bulb = makeMesh(`rack_lamp_bulb_${tag}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
            bulb.position.set(lx, lampBaseY + 0.105 * S, lampBaseZ + 0.220 * S);
            const lens = makeMesh(`rack_lamp_lens_${tag}`, new THREE.SphereGeometry(0.028 * S, 8, 6), matGlass, false);
            lens.position.set(lx, lampBaseY + 0.102 * S, lampBaseZ + 0.222 * S);
            animGroup.add(shade, bulb, lens);
        }
        shadeGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.upperBaseY, L.rackD * 0.5 - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.totalH, upperCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cabBaseY + L.wallT + 0.01 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [L.innerW * 0.28, L.upperBaseY + L.tierH + L.shelfT, shelfZ], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.innerW * 0.28, L.upperBaseY + (L.shelfTiers - 1) * L.tierH + L.shelfT, shelfZ], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_library_rack', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}