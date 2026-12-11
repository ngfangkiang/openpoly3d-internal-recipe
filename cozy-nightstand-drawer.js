// Asset: cozy_nightstand_drawer | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawers)
// Style: Cozy Artisan Wood (vinyl_chibi diorama proportions, G2 rounded edges, warm brass hardware)

export const meta = {
    id: 'cozy_nightstand_drawer',
    name: 'Cozy Nightstand Drawer',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement', 'bedside_table'],
    sceneTags: ['nightstand', 'drawer', 'cabinet', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'sage_cottage', 'midnight_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.78, step: 0.04 },
        drawerCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBedsideSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Artisan Nightstand',
            values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.62, drawerCount: 2, hasBedsideSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Drawer Side Table',
            values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.50, drawerCount: 1, hasBedsideSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Three-Drawer Bedside Chest',
            values: { colorway: 'sage_cottage', accentColor: '', widthSpan: 0.78, drawerCount: 3, hasBedsideSet: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Warm Bedtime Reading Glow',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.66, drawerCount: 2, hasBedsideSet: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Midnight Navy Modern Stand',
            values: { colorway: 'midnight_navy', accentColor: '#00E5FF', widthSpan: 0.70, drawerCount: 3, hasBedsideSet: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cozy_canopy_bed', 'artisan_reading_armchair', 'woven_bedroom_rug', 'vintage_wardrobe_closet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'sage_cottage', 'midnight_navy'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.50, 0.78, 0.62);
    const drawerCount = clampInt(options.drawerCount, 1, 3, 2);
    const hasBedsideSet = options.hasBedsideSet !== undefined ? Boolean(options.hasBedsideSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, drawerCount, hasBedsideSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            body: '#7A4F2B', top: '#633D1F', drawerFace: '#8C5B33',
            hardware: '#D4A24C', frame: '#3A414A', runner: '#C9B38C',
            shade: '#FFF6E5', bookA: '#C93B4B', bookB: '#2F6FD6', glow: '#FF9E2C'
        },
        nordic_oak: {
            body: '#D8B98E', top: '#C4A072', drawerFace: '#E5CAA2',
            hardware: '#B8C4D0', frame: '#525964', runner: '#EEF5FB',
            shade: '#FFF9F0', bookA: '#3B8C5A', bookB: '#D4A24C', glow: '#FFAE42'
        },
        sage_cottage: {
            body: '#5C7A67', top: '#8C5E3C', drawerFace: '#6E8F7A',
            hardware: '#D4A24C', frame: '#3B473F', runner: '#E2C285',
            shade: '#FFF6E5', bookA: '#C93B4B', bookB: '#5A3A22', glow: '#FF9E2C'
        },
        midnight_navy: {
            body: '#2C3E55', top: '#5A3A22', drawerFace: '#374D69',
            hardware: '#E0B054', frame: '#1F2937', runner: '#8FD3F4',
            shade: '#F0F4F8', bookA: '#D4A24C', bookB: '#C93B4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = (0.70 + (drawerCount - 2) * 0.04) * S;
    const legH = 0.17 * S;
    const plinthH = 0.032 * S;
    const topThick = 0.038 * S;
    const carcassH = totalH - legH - plinthH - topThick;
    const carcassBottomY = legH + plinthH;

    const L = strictLayout({
        S,
        widthSpan,
        drawerCount,
        hasBedsideSet,
        openAmount,
        smoothness: roleProfile.smoothness || 2.45,
        totalW: widthSpan * S,
        totalH,
        totalD: 0.48 * S,
        legH,
        plinthH,
        topThick,
        carcassW: (widthSpan - 0.032) * S,
        carcassH,
        carcassD: 0.448 * S,
        carcassBottomY,
        carcassCenterY: carcassBottomY + carcassH * 0.5,
        wallThick: 0.024 * S,
        cavityRecess: 0.36 * S,
        drawerW: (widthSpan - 0.096) * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        railThick: 0.016 * S,
        backsetZ: 0.014 * S,
        rLegFoot: 0.016 * S,
        rLegKnee: 0.028 * S,
        rFerrule: 0.018 * S,
        rKnob: 0.018 * S
    });

    const matBody = makeMat('mat_nightstand_body', 'wood_natural', {
        color: pal.body, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTop = makeMat('mat_nightstand_top', 'primary_surface', {
        color: pal.top, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matDrawerFace = makeMat('mat_nightstand_drawer_face', 'wood_natural', {
        color: pal.drawerFace, roughness: 0.70, metalness: 0.03
    });
    const matHardware = makeMat('mat_nightstand_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_nightstand_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRunner = makeMat('mat_nightstand_runner', 'cloth_accent', {
        color: pal.runner, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matShade = makeMat('mat_nightstand_shade', 'cloth_accent', {
        color: pal.shade, roughness: 0.78, metalness: 0.02, microKind: 'cloth',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matBookA = makeMat('mat_nightstand_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_nightstand_book_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_nightstand_pages', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.84, metalness: 0.01
    });
    const matGlow = makeMat('mat_nightstand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const clockDecalMat = makeCanvasDecal('decal_clock_face', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E242D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const tx = cx + Math.cos(ang) * (r * 0.72);
            const ty = cy + Math.sin(ang) * (r * 0.72);
            ctx.beginPath();
            ctx.arc(tx, ty, (i % 3 === 0 ? 0.038 : 0.02) * w, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.24);
        ctx.stroke();

        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.32);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.05, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#9FB0C4';
        ctx.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('10:10', cx, cy + r * 0.36, w * 0.45);
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.12,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const rearPlateDecalMat = makeCanvasDecal('decal_maker_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2A211B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WOODWORKS · NO. 10', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#E2C285';
        ctx.font = `${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('INSPECTED · SOLID TIMBER', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nightstand_body) matByName.mat_nightstand_body.color.set(p.body);
        if (matByName.mat_nightstand_top) matByName.mat_nightstand_top.color.set(p.top);
        if (matByName.mat_nightstand_drawer_face) matByName.mat_nightstand_drawer_face.color.set(p.drawerFace);
        if (matByName.mat_nightstand_hardware) matByName.mat_nightstand_hardware.color.set(p.hardware);
        if (matByName.mat_nightstand_frame) matByName.mat_nightstand_frame.color.set(p.frame);
        if (matByName.mat_nightstand_runner) matByName.mat_nightstand_runner.color.set(p.runner);
        if (matByName.mat_nightstand_book_a) matByName.mat_nightstand_book_a.color.set(p.bookA);
        if (matByName.mat_nightstand_book_b) matByName.mat_nightstand_book_b.color.set(p.bookB);
        if (matByName.mat_nightstand_shade) {
            matByName.mat_nightstand_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_nightstand_shade, g, 0.04);
            setNightEmissive(matByName.mat_nightstand_shade, g, 0.38);
        }
        if (matByName.mat_nightstand_glow) {
            matByName.mat_nightstand_glow.color.set(g);
            setDayEmissive(matByName.mat_nightstand_glow, g, 0.25);
            setNightEmissive(matByName.mat_nightstand_glow, g, 1.55);
        }
        if (matByName.decal_clock_face) {
            setNightEmissive(matByName.decal_clock_face, g, 0.55);
        }
    });

    // 1. Primary Structure: Recessed Cabinet Carcass (+Z front cavity), Stepped Plinth, and Molded Overhanging Top
    const carcassGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.carcassW, L.carcassH, L.carcassD,
        L.wallThick, L.cavityRecess, 0.008 * S,
        { upAxis: '+z' }
    ));
    const carcassMesh = markNamedPart(makeMesh('cabinet_carcass', carcassGeo, matBody));
    carcassMesh.position.set(0, L.carcassCenterY, 0);
    animGroup.add(carcassMesh);

    const plinthW = L.carcassW + 0.018 * S;
    const plinthD = L.carcassD + 0.018 * S;
    const plinthMesh = markNamedPart(makeMesh(
        'cabinet_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH + 0.012 * S, plinthD, 0.010 * S, 2, L.smoothness)),
        matTop
    ));
    plinthMesh.position.set(0, L.legH + L.plinthH * 0.5 + 0.004 * S, 0);
    animGroup.add(plinthMesh);

    const topMesh = markNamedPart(makeMesh(
        'nightstand_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.topThick, L.totalD, 0.014 * S, 3, L.smoothness)),
        matTop
    ));
    topMesh.position.set(0, L.totalH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    // Top-down visual interest: Woven cloth runner with overhanging front/back edges
    const runnerW = L.totalW * 0.44;
    const runnerMesh = makeMesh(
        'tabletop_cloth_runner',
        makeRoundedBox(runnerW, 0.007 * S, L.totalD + 0.014 * S, 0.003 * S, 2, 2.5),
        matRunner
    );
    runnerMesh.position.set(-L.totalW * 0.16, L.totalH + 0.0035 * S, 0);
    animGroup.add(runnerMesh);

    // Side wainscoting recessed panels (+X and -X) for 3/4 view depth
    const sidePanelW = 0.014 * S;
    const sidePanelH = L.carcassH - 0.048 * S;
    const sidePanelD = L.carcassD - 0.056 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const faceDir = sgn > 0 ? '+x' : '-x';
        const sideWainscot = makeMesh(
            `cabinet_side_panel_${tag}`,
            makeRecessedPanel(sidePanelW, sidePanelH, sidePanelD, 0.022 * S, 0.007 * S, 0.004 * S, { upAxis: faceDir }),
            matBody
        );
        sideWainscot.position.set(sgn * (L.carcassW * 0.5 + 0.003 * S), L.carcassCenterY, 0);
        animGroup.add(sideWainscot);
    }

    // Back 3/4 view polish: Recessed rear service panel, ventilation grommet, and maker badge
    const backPanel = markNamedPart(makeMesh(
        'cabinet_rear_panel',
        makeRecessedPanel(L.carcassW - 0.044 * S, L.carcassH - 0.044 * S, 0.016 * S, 0.026 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
        matBody
    ));
    backPanel.position.set(0, L.carcassCenterY, -L.carcassD * 0.5 - 0.004 * S);
    animGroup.add(backPanel);

    const badgePlate = makeMesh(
        'cabinet_rear_badge',
        makeRoundedBox(0.14 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matHardware
    );
    mountOnBounds(badgePlate, backPanel, '-z', 0.002 * S, [0, L.carcassH * 0.16, 0], animGroup);
    mountSurfaceDecal('cabinet_rear_badge_decal', badgePlate, rearPlateDecalMat, [0.125 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const cordGrommet = makeMesh(
        'cabinet_rear_cord_grommet',
        makeRoundedBox(0.085 * S, 0.036 * S, 0.012 * S, 0.006 * S, 2, 2.4),
        matFrame
    );
    cordGrommet.position.set(L.carcassW * 0.22, L.carcassBottomY + 0.055 * S, -L.carcassD * 0.5 - 0.008 * S);
    animGroup.add(cordGrommet);

    // 2. Turned Mid-Century Tapered Legs, Brass Ferrules, and Continuous Under-Stretcher Rails
    const legTotalLen = L.legH + 0.018 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegFoot, 0],
        [L.rLegFoot * 1.12, 0.045 * S],
        [L.rLegKnee, legTotalLen - 0.015 * S],
        [L.rLegKnee * 0.92, legTotalLen],
        [0, legTotalLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFerrule, 0],
        [L.rFerrule * 1.14, 0.052 * S],
        [0, 0.052 * S]
    ], 12);

    const legX = L.carcassW * 0.5 - 0.048 * S;
    const legZ = L.carcassD * 0.5 - 0.048 * S;
    const stretcherY = 0.078 * S;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const fbTag = sz > 0 ? 'f' : 'b';
            const tag = `${sideTag}_${fbTag}`;
            const lx = sx * legX;
            const lz = sz * legZ;

            const legMesh = markNamedPart(makeMesh(`bench_leg_${tag}`, legGeo, matBody));
            legMesh.position.set(lx, 0, lz);
            const ferruleMesh = makeMesh(`bench_ferrule_${tag}`, ferruleGeo, matHardware);
            ferruleMesh.position.set(lx, 0.002 * S, lz);
            animGroup.add(legMesh, ferruleMesh);
        }

        makeStrutBetween(
            `bench_stretcher_${sideTag}`,
            [sx * legX, stretcherY, -legZ],
            [sx * legX, stretcherY, legZ],
            0.013 * S,
            matFrame,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'bench_stretcher_cross',
        [-legX, stretcherY, -0.02 * S],
        [legX, stretcherY, -0.02 * S],
        0.013 * S,
        matFrame,
        { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 3. Articulated Prismatic-Slide Drawers (`drawer_1_pivot` .. `drawer_N_pivot`, top-to-bottom)
    const innerBayH = L.carcassH - L.wallThick * 2;
    const innerBayBottomY = L.carcassBottomY + L.wallThick;
    const slotH = innerBayH / L.drawerCount;
    const drawerBoxH = Math.max(0.072 * S, slotH - 0.022 * S);
    const drawerFrontH = slotH - 0.008 * S;
    const drawerFrontW = L.carcassW - L.wallThick * 1.1;
    const frontFaceZ = L.carcassD * 0.5;

    const knobGeo = makeLatheProfile([
        [0, 0],
        [L.rKnob * 0.62, 0],
        [L.rKnob * 0.45, 0.012 * S],
        [L.rKnob, 0.020 * S],
        [L.rKnob * 0.85, 0.028 * S],
        [0, 0.028 * S]
    ], 12);

    let topDrawerOffsetNode = null;

    for (let i = 0; i < L.drawerCount; i++) {
        const idx = i + 1;
        const slotCenterY = innerBayBottomY + innerBayH - (i + 0.5) * slotH;

        // Horizontal divider rail between stacked drawers
        if (i > 0) {
            const divY = innerBayBottomY + innerBayH - i * slotH;
            const divider = makeMesh(
                `cabinet_drawer_divider_${i}`,
                makeRoundedBox(L.carcassW - L.wallThick * 1.5, L.railThick, 0.036 * S, 0.004 * S, 1, 2.4),
                matBody
            );
            divider.position.set(0, divY, frontFaceZ - 0.014 * S);
            animGroup.add(divider);
        }

        // Staggered open ratio when previewing openAmount so upper & lower drawers read clearly
        const tierFactor = i === 0 ? 1.0 : (i === 1 ? 0.55 : 0.25);
        const slideDist = L.openAmount * L.drawerStroke * tierFactor;

        const drawerPivot = markNamedPart(mountPivotAtLocal(
            `drawer_${idx}_pivot`,
            animGroup,
            [0, slotCenterY, frontFaceZ],
            {
                role: 'drawer_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] },
                defaultOpenRatio: Number((L.openAmount * tierFactor).toFixed(3))
            }
        ));

        const drawerOff = makeOffsetGroup(drawerPivot, `drawer_${idx}_offset`, [0, 0, 0], [0, 0, slideDist]);
        if (i === 0) topDrawerOffsetNode = drawerOff;

        // Upward-opening recessed drawer tray (`upAxis: '+y'`)
        const trayMesh = markNamedPart(makeMesh(
            `drawer_${idx}_tray_box`,
            makeRecessedPanel(L.drawerW, drawerBoxH, L.drawerD, 0.018 * S, drawerBoxH * 0.76, 0.005 * S, { upAxis: '+y' }),
            matBody
        ));
        trayMesh.position.set(0, -0.003 * S, -L.drawerD * 0.5 + 0.004 * S);

        // Chamfered front drawer fascia plate
        const frontMesh = markNamedPart(makeMesh(
            `drawer_${idx}_front_panel`,
            bakeConvexEdgeHighlight(makeRoundedBox(drawerFrontW, drawerFrontH, 0.022 * S, 0.008 * S, 2, L.smoothness)),
            matDrawerFace
        ));
        frontMesh.position.set(0, 0, 0.012 * S);

        // Twin brass backplates + turned knobs + central bail bar
        const pullSpanX = Math.min(0.11 * S, drawerFrontW * 0.24);
        const escutcheon = makeMesh(
            `drawer_${idx}_escutcheon`,
            bakeConvexEdgeHighlight(makeRoundedBox(pullSpanX * 2 + 0.048 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
            matFrame
        );
        escutcheon.position.set(0, 0, 0.025 * S);

        const pullBar = makeMesh(
            `drawer_${idx}_pull_bar`,
            bakeConvexEdgeHighlight(makeRoundedBox(pullSpanX * 2 + 0.018 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.5)),
            matHardware
        );
        pullBar.position.set(0, 0, 0.044 * S);

        for (const ks of [-1, 1]) {
            const kSide = ks > 0 ? 'l' : 'r';
            const post = makeMesh(`drawer_${idx}_knob_${kSide}`, knobGeo, matHardware);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(ks * pullSpanX, 0, 0.024 * S);
            drawerOff.add(post);
        }

        drawerOff.add(trayMesh, frontMesh, escutcheon, pullBar);

        addSocket(
            `slot_${idx}`,
            drawerOff,
            [0, -drawerBoxH * 0.22, -L.drawerD * 0.46],
            [0, 0, 0],
            { accepts: ['pickup', 'prop_small', 'tome'] }
        );
    }
    knobGeo.dispose();

    // 4. Optional Bedside Story Set (`hasBedsideSet`: Warm Table Lamp, Analog Alarm Clock with 256px Decal, Tilted Hardcover Books)
    if (L.hasBedsideSet) {
        const lampX = L.totalW * 0.24;
        const lampZ = -L.totalD * 0.14;
        const lampBaseH = 0.095 * S;

        const lampBaseGeo = makeLatheProfile([
            [0, 0],
            [0.068 * S, 0],
            [0.072 * S, 0.016 * S],
            [0.052 * S, 0.054 * S],
            [0.024 * S, lampBaseH],
            [0, lampBaseH]
        ], 14);
        const lampBase = markNamedPart(makeMesh('bedside_lamp_base', lampBaseGeo, matHardware));
        lampBase.position.set(lampX, L.totalH - 0.006 * S, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const stemH = 0.11 * S;
        const lampStem = makeMesh(
            'bedside_lamp_stem',
            makeRoundedBox(0.022 * S, stemH, 0.022 * S, 0.007 * S, 2, 2.4),
            matFrame
        );
        lampStem.position.set(lampX, L.totalH + lampBaseH + stemH * 0.5 - 0.012 * S, lampZ);
        animGroup.add(lampStem);

        const bulbY = L.totalH + lampBaseH + stemH - 0.010 * S;
        const lampBulb = markNamedPart(makeMesh(
            'bedside_lamp_bulb',
            makeRoundedBox(0.054 * S, 0.068 * S, 0.054 * S, 0.024 * S, 3, 2.6),
            matGlow,
            false
        ));
        lampBulb.position.set(lampX, bulbY, lampZ);
        animGroup.add(lampBulb);

        const shadeH = 0.135 * S;
        const shadeGeo = makeLatheProfile([
            [0.042 * S, shadeH],
            [0.050 * S, shadeH],
            [0.108 * S, 0],
            [0.098 * S, 0],
            [0.042 * S, shadeH]
        ], 16);
        const lampShade = markNamedPart(makeMesh('bedside_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lampX, bulbY - 0.042 * S, lampZ);
        animGroup.add(lampShade);
        shadeGeo.dispose();

        // Analog twin-bell bedside clock with circular 256px dial decal
        const clockX = -L.totalW * 0.22;
        const clockZ = -L.totalD * 0.12;
        const rClock = 0.052 * S;
        const clockDepth = 0.036 * S;

        const clockGroup = makeOffsetGroup(
            animGroup,
            'bedside_clock_group',
            [0, 0.24, 0],
            [clockX, L.totalH + rClock + 0.010 * S, clockZ]
        );

        const clockBodyGeo = makeLatheProfile([
            [0, -clockDepth * 0.5],
            [rClock, -clockDepth * 0.5],
            [rClock * 1.04, 0],
            [rClock, clockDepth * 0.5],
            [0, clockDepth * 0.5]
        ], 16);
        clockBodyGeo.rotateX(Math.PI * 0.5);
        const clockBody = markNamedPart(makeMesh('bedside_clock_case', clockBodyGeo, matHardware));
        clockGroup.add(clockBody);

        mountSurfaceDecal(
            'bedside_clock_dial',
            clockBody,
            clockDecalMat,
            [rClock * 1.72, rClock * 1.72],
            { face: '+z', shape: 'circle', surfaceOffset: 0.0045 }
        );

        for (const bs of [-1, 1]) {
            const bTag = bs > 0 ? 'l' : 'r';
            const foot = makeMesh(
                `bedside_clock_foot_${bTag}`,
                makeRoundedBox(0.014 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.4),
                matFrame
            );
            foot.position.set(bs * rClock * 0.56, -rClock * 0.88, 0);
            foot.rotation.z = -bs * 0.35;

            const bell = makeMesh(
                `bedside_clock_bell_${bTag}`,
                makeRoundedBox(0.028 * S, 0.018 * S, 0.024 * S, 0.007 * S, 2, 2.5),
                matHardware
            );
            bell.position.set(bs * rClock * 0.68, rClock * 0.86, 0);
            bell.rotation.z = -bs * 0.48;
            clockGroup.add(foot, bell);
        }

        // Stacked tilted hardcover books on front-left runner
        const bookX = -L.totalW * 0.16;
        const bookZ = L.totalD * 0.16;
        const book1H = 0.028 * S;
        const book2H = 0.024 * S;

        const book1Cover = markNamedPart(makeMesh(
            'bedside_book_lower',
            makeRoundedBox(0.155 * S, book1H, 0.195 * S, 0.005 * S, 2, 2.4),
            matBookA
        ));
        book1Cover.position.set(bookX, L.totalH + 0.006 * S + book1H * 0.5, bookZ);
        book1Cover.rotation.y = 0.08;

        const book1Block = makeMesh(
            'bedside_book_lower_pages',
            makeRoundedBox(0.144 * S, book1H - 0.007 * S, 0.186 * S, 0.003 * S, 1, 2.3),
            matPages
        );
        book1Block.position.set(0.004 * S, 0, 0);
        book1Cover.add(book1Block);

        const book2Cover = makeMesh(
            'bedside_book_upper',
            makeRoundedBox(0.138 * S, book2H, 0.176 * S, 0.005 * S, 2, 2.4),
            matBookB
        );
        book2Cover.position.set(bookX + 0.006 * S, L.totalH + 0.006 * S + book1H + book2H * 0.5 - 0.002 * S, bookZ - 0.005 * S);
        book2Cover.rotation.y = -0.14;
        animGroup.add(book1Cover, book2Cover);
    }

    // 5. Canonical Sockets & Physics Colliders
    addSocket('tabletop_center', animGroup, [0, L.totalH, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome', 'vfx_status']
    });
    if (topDrawerOffsetNode) {
        addSocket('interior_socket', topDrawerOffsetNode, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], {
            accepts: ['pickup', 'prop_small', 'tome']
        });
    }

    addAutoCollider([carcassMesh, topMesh, plinthMesh], {
        name: 'col_nightstand_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    if (topDrawerOffsetNode) {
        addAutoCollider(topDrawerOffsetNode, {
            name: 'col_nightstand_top_drawer',
            type: 'box',
            parentNode: topDrawerOffsetNode,
            layer: 'prop'
        });
    }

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