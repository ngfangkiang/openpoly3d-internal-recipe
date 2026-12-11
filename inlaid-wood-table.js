// Asset: inlaid_wood_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Heirloom inlaid marquetry wood table with turned lathe legs, recessed paneling, and prismatic sliding drawer.
export const meta = {
    id: 'inlaid_wood_table',
    name: 'Inlaid Wood Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_console_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'inlaid', 'wood', 'marquetry', 'furniture', 'interior', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_maple', options: ['walnut_maple', 'mahogany_gold', 'ebony_ivory'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.20, max: 1.75, step: 0.05 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        hasCenterpiece: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Maple Heirloom', values: { colorway: 'walnut_maple', widthSpan: 1.48, hasLowerShelf: true, hasCenterpiece: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ebony Console', values: { colorway: 'ebony_ivory', widthSpan: 1.20, hasLowerShelf: false, hasCenterpiece: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Mahogany Open', values: { colorway: 'mahogany_gold', widthSpan: 1.75, hasLowerShelf: true, hasCenterpiece: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Study', values: { colorway: 'walnut_maple', widthSpan: 1.55, hasLowerShelf: true, hasCenterpiece: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mahogany Table', values: { colorway: 'mahogany_gold', widthSpan: 1.40, hasLowerShelf: true, hasCenterpiece: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_dining_chair', 'marquetry_sideboard_cabinet', 'brass_table_lamp', 'woven_parlor_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_maple', 'mahogany_gold', 'ebony_ivory'], 'walnut_maple');
    const widthSpan = clamp(options.widthSpan, 1.20, 1.75, 1.48);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const hasCenterpiece = options.hasCenterpiece !== undefined ? Boolean(options.hasCenterpiece) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasLowerShelf, hasCenterpiece, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_maple: {
            woodMain: '#6F4829', woodInlay: '#DFBE8A', woodDark: '#3E2614',
            brass: '#D4A24C', liner: '#365549', book: '#8F333B', glow: '#FF9E2C'
        },
        mahogany_gold: {
            woodMain: '#6A2C22', woodInlay: '#E4C28E', woodDark: '#3C1611',
            brass: '#E0B254', liner: '#2B3F5E', book: '#395B46', glow: '#FFB347'
        },
        ebony_ivory: {
            woodMain: '#333036', woodInlay: '#E8DEC8', woodDark: '#1E1C21',
            brass: '#C9A86A', liner: '#7A303A', book: '#324B6E', glow: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_maple;

    const tableW = widthSpan * S;
    const tableD = 0.86 * S;
    const tableH = 0.76 * S;
    const topThick = 0.052 * S;
    const underThick = 0.020 * S;
    const apronH = 0.135 * S;
    const apronInsetX = 0.075 * S;
    const apronInsetZ = 0.070 * S;
    const legH = tableH - topThick - underThick;
    const legPosX = tableW * 0.5 - apronInsetX - 0.022 * S;
    const legPosZ = tableD * 0.5 - apronInsetZ - 0.022 * S;
    const apronY = legH - apronH * 0.5 + 0.012 * S;
    const drawerW = clamp(tableW * 0.36, 0.42 * S, 0.56 * S, 0.48 * S);
    const drawerH = apronH - 0.022 * S;
    const drawerD = tableD * 0.62;

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, underThick, apronH,
        apronInsetX, apronInsetZ, legH, legPosX, legPosZ, apronY,
        drawerW, drawerH, drawerD, drawerStroke: 0.30 * S,
        inlayMargin: 0.075 * S, inlayBandW: 0.026 * S,
        inlayProud: 0.0055 * S, inlayThick: 0.012 * S,
        decalW: tableW - 0.34 * S, decalD: tableD - 0.30 * S,
        shelfY: 0.19 * S, shelfThick: 0.028 * S,
        rLegTop: 0.036 * S, rLegBot: 0.019 * S, rSabot: 0.022 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWoodMain = makeMat('mat_table_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodInlay = makeMat('mat_table_wood_inlay', 'primary_surface', {
        color: pal.woodInlay, roughness: 0.56, metalness: 0.03, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLiner = makeMat('mat_drawer_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBook = makeMat('mat_prop_book', 'cloth_accent', {
        color: pal.book, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_prop_paper', 'secondary_trim', {
        color: '#F2E7D3', roughness: 0.86, metalness: 0.01
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMarquetry = makeCanvasDecal('mat_marquetry_center', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        const pad = 18;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = pal.woodDark;
        ctx.lineWidth = 4;
        ctx.strokeRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2);

        const rx = w * 0.34, ry = h * 0.34;
        ctx.fillStyle = pal.woodDark;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx + 10, ry + 10, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.woodInlay;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        const rays = 12;
        for (let i = 0; i < rays; i++) {
            const a0 = (i / rays) * Math.PI * 2;
            const a1 = ((i + 0.5) / rays) * Math.PI * 2;
            const a2 = ((i + 1) / rays) * Math.PI * 2;
            ctx.fillStyle = i % 2 === 0 ? pal.woodMain : pal.woodDark;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a0) * rx * 0.92, cy + Math.sin(a0) * ry * 0.92);
            ctx.lineTo(cx + Math.cos(a1) * rx * 0.36, cy + Math.sin(a1) * ry * 0.36);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = i % 2 === 0 ? pal.woodInlay : pal.brass;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a1) * rx * 0.36, cy + Math.sin(a1) * ry * 0.36);
            ctx.lineTo(cx + Math.cos(a2) * rx * 0.92, cy + Math.sin(a2) * ry * 0.92);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(rx, ry) * 0.16, 0, Math.PI * 2);
        ctx.fill();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const dx = cx + sx * (w * 0.38);
                const dy = cy + sz * (h * 0.34);
                ctx.fillStyle = pal.woodInlay;
                ctx.beginPath();
                ctx.moveTo(dx, dy - 22);
                ctx.lineTo(dx + 22, dy);
                ctx.lineTo(dx, dy + 22);
                ctx.lineTo(dx - 22, dy);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = pal.brass;
                ctx.lineWidth = 3;
                ctx.stroke();
            }
        }
    }, { width: 512, height: 320, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_maple;
        if (matByName.mat_table_wood_main) matByName.mat_table_wood_main.color.set(p.woodMain);
        if (matByName.mat_table_wood_inlay) matByName.mat_table_wood_inlay.color.set(p.woodInlay);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_drawer_liner) matByName.mat_drawer_liner.color.set(p.liner);
        if (matByName.mat_prop_book) matByName.mat_prop_book.color.set(p.book);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.65);
        }
    });

    const topMesh = markNamedPart(makeMesh(
        'table_top_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, L.smoothness)),
        matWoodMain
    ));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underBevel = makeMesh(
        'table_top_underbevel',
        makeRoundedBox(L.tableW - 0.048 * S, L.underThick + 0.008 * S, L.tableD - 0.048 * S, 0.008 * S, 2, 2.5),
        matWoodDark
    );
    underBevel.position.set(0, L.tableH - L.topThick - L.underThick * 0.5 + 0.004 * S, 0);
    animGroup.add(underBevel);

    const inlayY = L.tableH + L.inlayProud - L.inlayThick * 0.5;
    const innerSpanX = L.tableW - L.inlayMargin * 2;
    const innerSpanZ = L.tableD - L.inlayMargin * 2;
    for (const sz of [-1, 1]) {
        const zPos = sz * (innerSpanZ * 0.5);
        const band = makeMesh(
            `inlay_band_${sz > 0 ? 'front' : 'back'}`,
            makeRoundedBox(innerSpanX + L.inlayBandW, L.inlayThick, L.inlayBandW, 0.003 * S, 1, 2.6),
            matWoodInlay
        );
        band.position.set(0, inlayY, zPos);
        const pinstripe = makeMesh(
            `inlay_brass_${sz > 0 ? 'front' : 'back'}`,
            makeRoundedBox(innerSpanX - L.inlayBandW, L.inlayThick, 0.007 * S, 0.002 * S, 1, 2.6),
            matBrass
        );
        pinstripe.position.set(0, inlayY + 0.001 * S, sz * (innerSpanZ * 0.5 - L.inlayBandW * 0.72));
        animGroup.add(band, pinstripe);
    }
    for (const sx of [-1, 1]) {
        const xPos = sx * (innerSpanX * 0.5);
        const sideLen = innerSpanZ - L.inlayBandW - 0.004 * S;
        const band = makeMesh(
            `inlay_band_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(L.inlayBandW, L.inlayThick, sideLen, 0.003 * S, 1, 2.6),
            matWoodInlay
        );
        band.position.set(xPos, inlayY, 0);
        const pinstripe = makeMesh(
            `inlay_brass_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.007 * S, L.inlayThick, sideLen - L.inlayBandW * 0.5, 0.002 * S, 1, 2.6),
            matBrass
        );
        pinstripe.position.set(sx * (innerSpanX * 0.5 - L.inlayBandW * 0.72), inlayY + 0.001 * S, 0);
        animGroup.add(band, pinstripe);
    }

    const marquetryDecal = mountSurfaceDecal('table_marquetry_decal', topMesh, matMarquetry, [L.decalW, L.decalD], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (marquetryDecal) markNamedPart(marquetryDecal);

    const apronBackW = L.legPosX * 2 - 0.055 * S;
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronBackW, L.apronH, 0.036 * S, 0.022 * S, 0.015 * S, 0.005 * S),
        matWoodMain
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.legPosZ);
    const backInlayStrip = makeMesh(
        'apron_back_inlay',
        makeRoundedBox(apronBackW - 0.08 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matWoodInlay
    );
    backInlayStrip.position.set(0, L.apronY, -L.legPosZ - 0.015 * S);
    animGroup.add(apronBack, backInlayStrip);

    const apronSideD = L.legPosZ * 2 - 0.055 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH, apronSideD, 0.022 * S, 0.015 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWoodMain
        ));
        sideApron.position.set(sx * L.legPosX, L.apronY, 0);
        const sideInlay = makeMesh(
            `apron_side_inlay_${tag}`,
            makeRoundedBox(0.010 * S, 0.014 * S, apronSideD - 0.08 * S, 0.003 * S, 1, 2.6),
            matWoodInlay
        );
        sideInlay.position.set(sx * (L.legPosX + 0.015 * S), L.apronY, 0);
        animGroup.add(sideApron, sideInlay);
    }

    const frontFlankW = (apronBackW - L.drawerW - 0.018 * S) * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fx = sx * (L.drawerW * 0.5 + 0.009 * S + frontFlankW * 0.5);
        const flank = makeMesh(
            `table_apron_front_${tag}`,
            makeRecessedPanel(frontFlankW, L.apronH, 0.036 * S, 0.018 * S, 0.014 * S, 0.004 * S),
            matWoodMain
        );
        flank.position.set(fx, L.apronY, L.legPosZ);
        const flankInlay = makeMesh(
            `apron_front_inlay_${tag}`,
            makeRoundedBox(frontFlankW - 0.045 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.6),
            matWoodInlay
        );
        flankInlay.position.set(fx, L.apronY, L.legPosZ + 0.015 * S);
        animGroup.add(flank, flankInlay);
    }

    const drawerRailBot = makeMesh(
        'table_drawer_rail_bot',
        makeRoundedBox(L.drawerW + 0.03 * S, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.6),
        matWoodDark
    );
    drawerRailBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, L.legPosZ);
    animGroup.add(drawerRailBot);

    const legProfile = [
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.065 * S], [L.rLegBot * 0.96, 0.082 * S],
        [L.rLegTop * 0.88, L.legH * 0.56], [L.rLegTop * 1.16, L.legH * 0.66],
        [L.rLegTop * 0.85, L.legH * 0.74], [L.rLegTop, L.legH * 0.79],
        [L.rLegTop, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ];
    const sabotProfile = [
        [0, 0], [L.rSabot * 0.96, 0], [L.rSabot * 1.12, 0.068 * S],
        [L.rSabot * 1.02, 0.074 * S], [0, 0.074 * S]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);
    const sabotGeo = makeLatheProfile(sabotProfile, 12);
    const rosetteGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.007 * S], [0.007 * S, 0.011 * S], [0, 0.012 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legPosX;
            const lz = sz * L.legPosZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWoodMain));
            leg.position.set(lx, 0, lz);
            const sabot = makeMesh(`table_sabot_${tag}`, sabotGeo, matBrass);
            sabot.position.set(lx, 0, lz);
            const block = makeMesh(
                `leg_block_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.apronH + 0.016 * S, 0.078 * S, 0.009 * S, 2, 2.5)),
                matWoodDark
            );
            block.position.set(lx, L.apronY + 0.004 * S, lz);
            const rosette = makeMesh(`apron_rosette_${tag}`, rosetteGeo, matBrass);
            rosette.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            rosette.position.set(lx, L.apronY, lz + sz * 0.036 * S);
            animGroup.add(leg, sabot, block, rosette);
        }
    }
    legGeo.dispose();
    sabotGeo.dispose();
    rosetteGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.apronY + 0.004 * S, L.legPosZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.010 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWoodInlay
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh(
        'table_drawer_liner',
        makeRoundedBox(L.drawerW - 0.056 * S, 0.008 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.6),
        matLiner
    );
    drawerLiner.position.set(0, -L.drawerH * 0.25, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.006 * S, L.drawerH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWoodMain
    ));
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerTrim = makeMesh(
        'table_drawer_inlay_trim',
        makeRoundedBox(L.drawerW - 0.055 * S, L.drawerH - 0.040 * S, 0.010 * S, 0.004 * S, 1, 2.6),
        matWoodInlay
    );
    drawerTrim.position.set(0, 0, 0.020 * S);
    const pullPlate = makeMesh(
        'table_drawer_pull_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.009 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    pullPlate.position.set(0, 0, 0.028 * S);
    const pullBar = makeMesh(
        'table_drawer_pull_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    pullBar.position.set(0, -0.006 * S, 0.042 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerTrim, pullPlate, pullBar);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `table_drawer_pull_post_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.036 * S, 0, 0.028 * S],
            [sx * 0.036 * S, -0.006 * S, 0.042 * S],
            0.005 * S, matBrass, { parent: drawerOff, embed: 0.004 * S }
        );
    }

    const keyRing = makeMesh('drawer_brass_key_bow', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12), matBrass);
    keyRing.rotation.x = Math.PI * 0.5;
    keyRing.position.set(-0.08 * S, -L.drawerH * 0.21, -L.drawerD * 0.34);
    const keyShaft = makeMesh('drawer_brass_key_shaft', makeRoundedBox(0.055 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.6), matBrass);
    keyShaft.position.set(-0.045 * S, -L.drawerH * 0.21, -L.drawerD * 0.34);
    drawerOff.add(keyRing, keyShaft);

    if (hasLowerShelf) {
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `table_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.legPosX, L.shelfY, -L.legPosZ],
                [sx * L.legPosX, L.shelfY, L.legPosZ],
                0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
            );
        }
        makeStrutBetween(
            'table_stretcher_center',
            [-L.legPosX, L.shelfY, 0],
            [L.legPosX, L.shelfY, 0],
            0.019 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
        );
        const shelfW = L.legPosX * 2 - 0.075 * S;
        const shelfD = L.legPosZ * 1.24;
        const lowerShelf = markNamedPart(makeMesh(
            'table_lower_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, shelfD, 0.008 * S, 2, 2.5)),
            matWoodMain
        ));
        lowerShelf.position.set(0, L.shelfY + 0.014 * S, 0);
        const shelfInlay = makeMesh(
            'table_lower_shelf_inlay',
            makeRoundedBox(shelfW - 0.09 * S, 0.010 * S, shelfD - 0.09 * S, 0.004 * S, 1, 2.6),
            matWoodInlay
        );
        shelfInlay.position.set(0, L.shelfY + 0.014 * S + L.shelfThick * 0.5 + 0.001 * S, 0);
        animGroup.add(lowerShelf, shelfInlay);
        addSocket('shelf_slot_1', animGroup, [0, L.shelfY + 0.014 * S + L.shelfThick * 0.5 + 0.006 * S, 0], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    } else {
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                makeStrutBetween(
                    `leg_corner_brace_${tag}`,
                    [sx * L.legPosX, L.apronY - L.apronH * 0.65, sz * L.legPosZ],
                    [sx * (L.legPosX - 0.09 * S), L.apronY - L.apronH * 0.25, sz * (L.legPosZ - 0.06 * S)],
                    0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
                );
            }
        }
    }

    if (hasCenterpiece) {
        const lanX = -L.tableW * 0.30;
        const lanZ = -L.tableD * 0.16;
        const lanBaseY = L.tableH;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.058 * S, 0.016 * S], [0.048 * S, 0.026 * S], [0, 0.026 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('table_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, lanBaseY - 0.002 * S, lanZ);
        const lanGlassGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.050 * S, 0.065 * S], [0.044 * S, 0.135 * S], [0, 0.135 * S]
        ], 12);
        const lanGlass = makeMesh('table_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanBaseY + 0.022 * S, lanZ);
        const lanGlow = makeMesh('table_lantern_filament', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false);
        lanGlow.position.set(lanX, lanBaseY + 0.088 * S, lanZ);
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.046 * S, 0.024 * S], [0.018 * S, 0.040 * S], [0.010 * S, 0.054 * S], [0, 0.056 * S]
        ], 12);
        const lanCap = makeMesh('table_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanBaseY + 0.154 * S, lanZ);
        animGroup.add(lanBase, lanGlass, lanGlow, lanCap);
        lanBaseGeo.dispose();
        lanGlassGeo.dispose();
        lanCapGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const px = lanX + Math.cos(ang) * 0.052 * S;
            const pz = lanZ + Math.sin(ang) * 0.052 * S;
            makeStrutBetween(
                `table_lantern_rib_${i}`,
                [px, lanBaseY + 0.016 * S, pz],
                [px, lanBaseY + 0.158 * S, pz],
                0.004 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
            );
        }

        const bookX = L.tableW * 0.29;
        const bookZ = -L.tableD * 0.14;
        const bookBot = makeMesh(
            'table_book_bottom',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.24 * S, 0.006 * S, 2, 2.5)),
            matBook
        );
        bookBot.position.set(bookX, L.tableH + 0.013 * S, bookZ);
        bookBot.rotation.y = -0.18;
        const bookPages = makeMesh(
            'table_book_pages',
            makeRoundedBox(0.168 * S, 0.020 * S, 0.226 * S, 0.003 * S, 1, 2.6),
            matPaper
        );
        bookPages.position.set(bookX + 0.004 * S, L.tableH + 0.013 * S, bookZ);
        bookPages.rotation.y = -0.18;
        const bookTop = makeMesh(
            'table_book_top',
            bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.024 * S, 0.205 * S, 0.005 * S, 2, 2.5)),
            matLiner
        );
        bookTop.position.set(bookX - 0.008 * S, L.tableH + 0.038 * S, bookZ + 0.006 * S);
        bookTop.rotation.y = 0.22;
        animGroup.add(bookBot, bookPages, bookTop);
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH + 0.005 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_table_top_apron', type: 'box', parentNode: animGroup,
        center: [0, L.tableH - (L.topThick + L.apronH) * 0.5, 0],
        halfExtents: [L.tableW * 0.5, (L.topThick + L.apronH) * 0.5, L.tableD * 0.5],
        layer: 'prop'
    });
    addAutoCollider(animGroup, { name: 'col_table_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}