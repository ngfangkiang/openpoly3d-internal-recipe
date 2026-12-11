// Asset: two_drawer_nightstand | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan 2-drawer bedside table with recessed carcass, prismatic slide drawers, and toggleable bedside props.

export const meta = {
    id: 'two_drawer_nightstand',
    name: 'Two-Drawer Nightstand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bedside_nightstand', 'openable_drawer', 'surface_placement'],
    sceneTags: ['nightstand', 'bedside_table', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'midnight_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.66, step: 0.04 },
        hasBedsideProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Warm Walnut Nightstand',
            values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 0.54, hasBedsideProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Table',
            values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.46, hasBedsideProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Sage Open Drawers',
            values: { colorway: 'midnight_sage', accentColor: '', widthSpan: 0.66, hasBedsideProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Warm Bedside Nightlight',
            values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 0.56, hasBedsideProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Wide Oak Stand',
            values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 0.60, hasBedsideProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cozy_bedside_lamp', 'artisan_platform_bed', 'vinyl_alarm_clock', 'bedroom_wardrobe_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'midnight_sage'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.46, 0.66, 0.54);
    const hasBedsideProps = options.hasBedsideProps !== undefined ? Boolean(options.hasBedsideProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBedsideProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: {
            wood: '#8A5A34', woodDark: '#613D20', brass: '#D4A24C', steel: '#A8B4C0',
            ceramic: '#E8DFD1', shade: '#F6ECDA', bookA: '#B84A39', bookB: '#3B6E5C',
            clock: '#2F6FD6', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA87B', woodDark: '#9E764B', brass: '#C8A96A', steel: '#B8C4D0',
            ceramic: '#D6E2E8', shade: '#FFF7EA', bookA: '#4B6B8A', bookB: '#C96D4B',
            clock: '#3B8C5A', glow: '#FFD479'
        },
        midnight_sage: {
            wood: '#4E635B', woodDark: '#34443E', brass: '#D9AE5B', steel: '#9AA6B2',
            ceramic: '#F2E7D8', shade: '#F7EFE1', bookA: '#C93B4B', bookB: '#D4A24C',
            clock: '#C97B3A', glow: '#FFAD42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topW = widthSpan * S;
    const topD = 0.44 * S;
    const topThick = 0.036 * S;
    const cabW = topW - 0.032 * S;
    const cabD = 0.40 * S;
    const cabH = 0.42 * S;
    const legH = 0.165 * S;
    const cabBotY = legH - 0.012 * S;
    const cabTopY = cabBotY + cabH;
    const topY = cabTopY + topThick - 0.006 * S;
    const wallT = 0.024 * S;
    const innerW = cabW - wallT * 2;
    const innerH = cabH - wallT * 2;
    const shelfT = 0.018 * S;
    const bayH = (innerH - shelfT) * 0.5;
    const drawerW = innerW - 0.016 * S;
    const drawerH = bayH - 0.016 * S;
    const drawerD = cabD - 0.056 * S;
    const faceW = innerW - 0.008 * S;
    const faceH = bayH - 0.008 * S;
    const faceT = 0.022 * S;
    const drawerStroke = Math.min(0.24 * S, drawerD * 0.68);
    const topDrawerY = cabBotY + wallT + bayH + shelfT + bayH * 0.5;
    const botDrawerY = cabBotY + wallT + bayH * 0.5;

    const L = strictLayout({
        S, topW, topD, topThick, cabW, cabD, cabH, legH, cabBotY, cabTopY, topY,
        wallT, innerW, innerH, shelfT, bayH, drawerW, drawerH, drawerD,
        faceW, faceH, faceT, drawerStroke, topDrawerY, botDrawerY,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_ns_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_ns_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_ns_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_ns_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matCeramic = makeMat('mat_ns_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.34, metalness: 0.05 });
    const matShade = makeMat('mat_ns_shade', 'cloth_accent', { color: pal.shade, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matBookA = makeMat('mat_ns_book_a', 'secondary_trim', { color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_ns_book_b', 'secondary_trim', { color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matPages = makeMat('mat_ns_pages', 'secondary_trim', { color: '#F5EBD6', roughness: 0.88, metalness: 0.0 });
    const matClockBody = makeMat('mat_ns_clock_body', 'primary_surface', { color: pal.clock, roughness: 0.38, metalness: 0.08 });
    const matGlow = makeMat('mat_ns_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_ns_clock_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF9EE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A322B';
        ctx.lineWidth = 6;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 3 === 0 ? r * 0.72 : r * 0.80;
            const r1 = r * 0.90;
            ctx.strokeStyle = i % 3 === 0 ? '#2A231E' : '#7A6E62';
            ctx.lineWidth = i % 3 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#2A231E';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12', cx, cy - r * 0.54, 48);
        ctx.fillText('6', cx, cy + r * 0.56, 48);
        ctx.strokeStyle = '#2A231E';
        ctx.lineCap = 'round';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.36, cy - r * 0.24);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.44, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ns_wood) matByName.mat_ns_wood.color.set(p.wood);
        if (matByName.mat_ns_wood_dark) matByName.mat_ns_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ns_brass) matByName.mat_ns_brass.color.set(p.brass);
        if (matByName.mat_ns_ceramic) matByName.mat_ns_ceramic.color.set(p.ceramic);
        if (matByName.mat_ns_shade) matByName.mat_ns_shade.color.set(p.shade);
        if (matByName.mat_ns_book_a) matByName.mat_ns_book_a.color.set(p.bookA);
        if (matByName.mat_ns_book_b) matByName.mat_ns_book_b.color.set(p.bookB);
        if (matByName.mat_ns_clock_body) matByName.mat_ns_clock_body.color.set(p.clock);
        if (matByName.mat_ns_lamp_glow) {
            matByName.mat_ns_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_ns_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_ns_lamp_glow, g, 1.65);
        }
    });

    // 1. Main Recessed Carcass Housing (true open-front cavity)
    const cabMesh = markNamedPart(makeMesh(
        'nightstand_carcass',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - 0.036 * S, 0.008 * S, { face: '+z' }),
        matWood
    ));
    cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
    animGroup.add(cabMesh);

    const dividerShelf = markNamedPart(makeMesh(
        'nightstand_center_divider',
        makeRoundedBox(L.innerW + 0.012 * S, L.shelfT, L.cabD - 0.048 * S, 0.004 * S, 1, 2.5),
        matWoodDark
    ));
    dividerShelf.position.set(0, L.cabBotY + L.wallT + L.bayH + L.shelfT * 0.5, -0.004 * S);
    animGroup.add(dividerShelf);

    // 2. Overhanging Rounded Tabletop + Rear Gallery Lip
    const topSlab = markNamedPart(makeMesh(
        'nightstand_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    topSlab.position.set(0, L.topY - L.topThick * 0.5, 0);
    animGroup.add(topSlab);

    const rearLip = makeMesh(
        'nightstand_rear_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW - 0.04 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4)),
        matWoodDark
    );
    rearLip.position.set(0, L.topY + 0.007 * S, -L.topD * 0.5 + 0.020 * S);
    animGroup.add(rearLip);

    // 3. Rear Service Panel, Stiles & Cable Grommet (Back 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh(
        'nightstand_rear_panel',
        makeRecessedPanel(L.cabW - 0.07 * S, L.cabH - 0.07 * S, 0.016 * S, 0.022 * S, 0.008 * S, 0.004 * S, { face: '-z' }),
        matWoodDark
    ));
    rearPanel.position.set(0, L.cabBotY + L.cabH * 0.5, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(rearPanel);

    for (const sgn of [-1, 1]) {
        const stile = makeMesh(
            `nightstand_rear_stile_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, L.cabH - 0.04 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matWood
        );
        stile.position.set(sgn * (L.cabW * 0.5 - 0.024 * S), L.cabBotY + L.cabH * 0.5, -L.cabD * 0.5 - 0.004 * S);
        animGroup.add(stile);
    }

    const grommetGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const grommet = makeMesh('nightstand_cable_grommet', grommetGeo, matSteel);
    grommet.rotation.x = -Math.PI * 0.5;
    grommet.position.set(-L.cabW * 0.22, L.cabTopY - 0.075 * S, -L.cabD * 0.5 - 0.009 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // 4. Turned Splayed Legs, Brass Ferrules, Mounting Blocks & Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.042 * S], [0.026 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0155 * S, 0], [0.018 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const legInsetX = L.cabW * 0.5 - 0.056 * S;
    const legInsetZ = L.cabD * 0.5 - 0.056 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legInsetX;
            const lz = sz * legInsetZ;
            const leg = markNamedPart(makeMesh(`nightstand_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`nightstand_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const block = makeMesh(
                `nightstand_leg_block_${tag}`,
                makeRoundedBox(0.064 * S, 0.024 * S, 0.064 * S, 0.006 * S, 1, 2.5),
                matWoodDark
            );
            block.position.set(lx, L.cabBotY - 0.008 * S, lz);
            animGroup.add(leg, fer, block);
        }
        makeStrutBetween(
            `nightstand_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legInsetX, 0.072 * S, -legInsetZ],
            [sx * legInsetX, 0.072 * S, legInsetZ],
            0.011 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween(
        'nightstand_stretcher_rear',
        [-legInsetX, 0.072 * S, -legInsetZ],
        [legInsetX, 0.072 * S, -legInsetZ],
        0.011 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 5. Dual Articulated Sliding Drawers (Top + Bottom)
    const pullPostGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.006 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);

    const drawerSpecs = [
        { key: 'top', y: L.topDrawerY, openRatio: openAmount, hasNotebook: true },
        { key: 'bot', y: L.botDrawerY, openRatio: openAmount * 0.42, hasNotebook: false }
    ];
    const drawerOffsets = {};

    for (const ds of drawerSpecs) {
        const pivotName = `drawer_${ds.key}_pivot`;
        const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, ds.y, L.cabD * 0.5 - 0.008 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: ds.openRatio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${ds.key}_offset`, { pos: [0, 0, ds.openRatio * L.drawerStroke] });
        drawerOffsets[ds.key] = dOff;

        const dBox = markNamedPart(makeMesh(
            `drawer_${ds.key}_box`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        dBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);

        const dFront = markNamedPart(makeMesh(
            `drawer_${ds.key}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceT, 0.007 * S, 2, L.smooth)),
            matWood
        ));
        dFront.position.set(0, 0, 0.004 * S);

        const dInlay = makeMesh(
            `drawer_${ds.key}_trim`,
            makeRoundedBox(L.faceW - 0.044 * S, L.faceH - 0.038 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matWoodDark
        );
        dInlay.position.set(0, 0, 0.013 * S);

        const pullW = Math.min(0.14 * S, L.faceW * 0.34);
        const pullBar = makeMesh(
            `drawer_${ds.key}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(pullW, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4)),
            matBrass
        );
        pullBar.position.set(0, 0, 0.034 * S);
        dOff.add(dBox, dFront, dInlay, pullBar);

        for (const ps of [-1, 1]) {
            const post = makeMesh(`drawer_${ds.key}_pull_post_${ps > 0 ? 'l' : 'r'}`, pullPostGeo, matBrass);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(ps * (pullW * 0.36), 0, 0.012 * S);
            dOff.add(post);

            const rail = makeMesh(
                `drawer_${ds.key}_rail_${ps > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.008 * S, 0.018 * S, L.drawerD - 0.02 * S, 0.002 * S, 1, 2.6),
                matSteel
            );
            rail.position.set(ps * (L.drawerW * 0.5 + 0.002 * S), -0.006 * S, -L.drawerD * 0.5 - 0.006 * S);
            dOff.add(rail);
        }

        if (ds.hasNotebook) {
            const note = makeMesh(
                'drawer_top_notebook',
                makeRoundedBox(0.12 * S, 0.016 * S, 0.16 * S, 0.004 * S, 1, 2.5),
                matBookB
            );
            note.position.set(0.03 * S, -L.drawerH * 0.32, -L.drawerD * 0.44);
            note.rotation.y = 0.14;
            dOff.add(note);
        }
    }
    pullPostGeo.dispose();

    // 6. Optional Bedside Props (Lamp + Hardcover Book Stack + Twin-Bell Clock)
    if (hasBedsideProps) {
        // Cozy Ceramic Bedside Lamp (-X rear-left)
        const lampX = -L.topW * 0.25;
        const lampZ = -L.topD * 0.12;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.068 * S, 0.045 * S], [0.064 * S, 0.095 * S],
            [0.036 * S, 0.135 * S], [0.022 * S, 0.152 * S], [0, 0.152 * S]
        ], 16);
        const lampBase = markNamedPart(makeMesh('bedside_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lampX, L.topY - 0.004 * S, lampZ);

        const neckGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.012 * S, 0.065 * S], [0.022 * S, 0.072 * S], [0, 0.072 * S]
        ], 12);
        const lampNeck = makeMesh('bedside_lamp_neck', neckGeo, matBrass);
        lampNeck.position.set(lampX, L.topY + 0.142 * S, lampZ);

        const shadeGeo = makeLatheProfile([
            [0.095 * S, 0], [0.072 * S, 0.145 * S], [0.064 * S, 0.145 * S], [0.087 * S, 0]
        ], 18);
        const lampShade = markNamedPart(makeMesh('bedside_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lampX, L.topY + 0.175 * S, lampZ);

        const lampFinialGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.006 * S, 0.018 * S], [0.013 * S, 0.032 * S], [0, 0.040 * S]
        ], 10);
        const lampFinial = makeMesh('bedside_lamp_finial', lampFinialGeo, matBrass);
        lampFinial.position.set(lampX, L.topY + 0.312 * S, lampZ);

        const rBulb = 0.028 * S;
        const lampBulb = makeMesh('bedside_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.topY + 0.228 * S, lampZ);

        const pullBead = makeMesh('bedside_lamp_pull_bead', new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass);
        pullBead.position.set(lampX + 0.044 * S, L.topY + 0.148 * S, lampZ + 0.028 * S);
        makeStrutBetween(
            'bedside_lamp_pull_cord',
            [lampX + 0.044 * S, L.topY + 0.195 * S, lampZ + 0.028 * S],
            [lampX + 0.044 * S, L.topY + 0.148 * S, lampZ + 0.028 * S],
            0.002 * S, matBrass, { parent: animGroup, embed: 0.004 * S }
        );
        animGroup.add(lampBase, lampNeck, lampShade, lampFinial, lampBulb, pullBead);
        lampBaseGeo.dispose(); neckGeo.dispose(); shadeGeo.dispose(); lampFinialGeo.dispose();

        // Tilted Hardcover Book Stack (+X rear-right)
        const bookX = L.topW * 0.21;
        const bookZ = -L.topD * 0.10;
        const tiltA = (rand() - 0.5) * 0.09;
        const tiltB = (rand() - 0.5) * 0.12;
        const book1 = makeMesh('bedside_book_bottom', makeRoundedBox(0.145 * S, 0.024 * S, 0.185 * S, 0.004 * S, 1, 2.5), matBookA);
        book1.position.set(bookX, L.topY + 0.010 * S, bookZ);
        book1.rotation.y = -0.14 + tiltA;
        const pages1 = makeMesh('bedside_book_pages_bottom', makeRoundedBox(0.132 * S, 0.016 * S, 0.172 * S, 0.002 * S, 1, 2.6), matPages);
        pages1.position.set(bookX + 0.008 * S, L.topY + 0.010 * S, bookZ);
        pages1.rotation.y = book1.rotation.y;

        const book2 = makeMesh('bedside_book_top', makeRoundedBox(0.128 * S, 0.020 * S, 0.165 * S, 0.004 * S, 1, 2.5), matBookB);
        book2.position.set(bookX - 0.006 * S, L.topY + 0.030 * S, bookZ + 0.005 * S);
        book2.rotation.y = 0.08 + tiltB;
        animGroup.add(book1, pages1, book2);

        // Mini Twin-Bell Bedside Alarm Clock (+X front-right)
        const clockX = L.topW * 0.24;
        const clockZ = L.topD * 0.20;
        const rClock = 0.040 * S;
        const clockGeo = makeLatheProfile([
            [0, -0.022 * S], [rClock, -0.022 * S], [rClock, 0.022 * S], [0, 0.022 * S]
        ], 18);
        const clockBody = markNamedPart(makeMesh('bedside_alarm_clock', clockGeo, matClockBody));
        clockBody.rotation.set(Math.PI * 0.5, -0.28, 0);
        clockBody.position.set(clockX, L.topY + rClock + 0.008 * S, clockZ);
        animGroup.add(clockBody);
        clockGeo.dispose();

        const clockFace = mountSurfaceDecal(
            'bedside_clock_dial', clockBody, matClockDial,
            [rClock * 1.72, rClock * 1.72],
            { face: '+y', shape: 'circle', surfaceOffset: 0.004, parent: clockBody }
        );
        if (clockFace) clockFace.rotation.z = 0;

        const rBell = 0.017 * S;
        const bellGeo = new THREE.SphereGeometry(rBell, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62);
        for (const bs of [-1, 1]) {
            const bell = makeMesh(`bedside_clock_bell_${bs > 0 ? 'l' : 'r'}`, bellGeo, matBrass);
            bell.position.set(bs * 0.026 * S, 0, -rClock - 0.004 * S);
            bell.rotation.set(-Math.PI * 0.5, 0, bs * 0.52);
            clockBody.add(bell);

            const foot = makeMesh(`bedside_clock_foot_${bs > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass);
            foot.position.set(bs * 0.024 * S, 0, rClock + 0.004 * S);
            clockBody.add(foot);
        }
        bellGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets.top, [0, -L.drawerH * 0.25, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOffsets.top, [0, -L.drawerH * 0.25, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', drawerOffsets.bot, [0, -L.drawerH * 0.25, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_nightstand_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOffsets.top, { name: 'col_drawer_top', type: 'box', parentNode: drawerOffsets.top, layer: 'prop' });
    addAutoCollider(drawerOffsets.bot, { name: 'col_drawer_bot', type: 'box', parentNode: drawerOffsets.bot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}