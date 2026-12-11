// Asset: nautical_chart_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic navigator's chart table with unrolled sea map decal, brass instruments, gimbaled lantern, and sliding flat map drawer.

export const meta = {
    id: 'nautical_chart_table',
    name: 'Nautical Chart Table with Map',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'navigation_map'],
    sceneTags: ['chart_table', 'map', 'nautical', 'desk', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'weathered_teak', 'royal_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.80, step: 0.05 },
        propLayout: { type: 'select', group: 'structure', default: 'full_navigator', options: ['full_navigator', 'lantern_only', 'minimal_map'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Mahogany Table', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.50, propLayout: 'full_navigator', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Teak Chart Desk', values: { colorway: 'weathered_teak', accentColor: '', widthSpan: 1.25, propLayout: 'minimal_map', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Admiral Open Chartroom', values: { colorway: 'royal_navy', accentColor: '', widthSpan: 1.80, propLayout: 'full_navigator', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Navigation Watch', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.50, propLayout: 'lantern_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Navy Briefing Table', values: { colorway: 'royal_navy', accentColor: '#00E5FF', widthSpan: 1.65, propLayout: 'minimal_map', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['captain_swivel_chair', 'brass_armillary_globe', 'nautical_wall_bookshelf', 'wooden_sea_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'weathered_teak', 'royal_navy'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.80, 1.50);
    const propLayout = pick(options.propLayout, ['full_navigator', 'lantern_only', 'minimal_map'], 'full_navigator');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, propLayout, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#7A4328', woodDark: '#4D2818', brass: '#D4A24C', iron: '#383E46',
            parchment: '#EFE1BE', leather: '#5A3420', cloth: '#B8343E', glass: '#B8E2F4', glow: '#FF9E2C'
        },
        weathered_teak: {
            wood: '#9A7248', woodDark: '#674B2F', brass: '#C69E54', iron: '#444B54',
            parchment: '#E9DCC0', leather: '#6B4A31', cloth: '#3B6E5C', glass: '#C4E6F2', glow: '#FFB84D'
        },
        royal_navy: {
            wood: '#31445C', woodDark: '#1F2D3E', brass: '#DEB156', iron: '#2A313A',
            parchment: '#F4E8CA', leather: '#4B2E1E', cloth: '#C93B4B', glass: '#A4DCF5', glow: '#FFD066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLantern = propLayout === 'full_navigator' || propLayout === 'lantern_only';
    const hasFullProps = propLayout === 'full_navigator';

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.80 * S,
        deskD: 0.86 * S,
        topThick: 0.056 * S,
        fiddleH: 0.022 * S,
        fiddleThick: 0.022 * S,
        apronH: 0.155 * S,
        legH: 0.748 * S,
        legInsetX: 0.095 * S,
        legInsetZ: 0.095 * S,
        shelfY: 0.21 * S,
        shelfThick: 0.028 * S,
        drawerW: (widthSpan - 0.24) * S,
        drawerH: 0.115 * S,
        drawerD: 0.68 * S,
        drawerStroke: 0.34 * S,
        mapW: Math.min(widthSpan * 0.62, 0.96) * S,
        mapD: 0.56 * S,
        mapThick: 0.008 * S,
        rScroll: 0.020 * S,
        rCompass: 0.052 * S,
        rLantern: 0.056 * S,
        rSpyglass: 0.022 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_chart_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_chart_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matParchment = makeMat('mat_chart_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.86, metalness: 0.01, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_chart_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matCloth = makeMat('mat_chart_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_chart_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_chart_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('decal_sea_chart_map', (ctx, w, h) => {
        ctx.fillStyle = '#EFE0BC';
        ctx.fillRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.1, w * 0.5, h * 0.5, w * 0.65);
        grad.addColorStop(0, 'rgba(255, 248, 226, 0.15)');
        grad.addColorStop(1, 'rgba(138, 96, 48, 0.35)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#6E4C2A';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(22, 22, w - 44, h - 44);

        ctx.strokeStyle = 'rgba(104, 78, 52, 0.28)';
        ctx.lineWidth = 1;
        for (let i = 1; i < 8; i++) {
            const gx = 22 + ((w - 44) * i) / 8;
            ctx.beginPath(); ctx.moveTo(gx, 22); ctx.lineTo(gx, h - 22); ctx.stroke();
        }
        for (let j = 1; j < 6; j++) {
            const gy = 22 + ((h - 44) * j) / 6;
            ctx.beginPath(); ctx.moveTo(22, gy); ctx.lineTo(w - 22, gy); ctx.stroke();
        }

        const drawIsland = (pts, fillCol) => {
            ctx.beginPath();
            pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px * w, py * h) : ctx.lineTo(px * w, py * h)));
            ctx.closePath();
            ctx.fillStyle = fillCol;
            ctx.fill();
            ctx.strokeStyle = '#5B3E22';
            ctx.lineWidth = 2.5;
            ctx.stroke();
        };
        drawIsland([[0.12, 0.22], [0.24, 0.16], [0.34, 0.25], [0.31, 0.42], [0.20, 0.48], [0.10, 0.36]], '#C9B37E');
        drawIsland([[0.58, 0.18], [0.76, 0.15], [0.85, 0.28], [0.78, 0.46], [0.64, 0.42], [0.55, 0.30]], '#C3AB74');
        drawIsland([[0.36, 0.62], [0.52, 0.56], [0.60, 0.72], [0.46, 0.80], [0.32, 0.74]], '#CEB986');
        drawIsland([[0.74, 0.66], [0.84, 0.62], [0.88, 0.76], [0.78, 0.82]], '#C6AF7A');

        ctx.save();
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = '#A82E2E';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.36);
        ctx.bezierCurveTo(w * 0.40, h * 0.28, w * 0.48, h * 0.52, w * 0.68, h * 0.36);
        ctx.bezierCurveTo(w * 0.74, h * 0.48, w * 0.70, h * 0.62, w * 0.80, h * 0.72);
        ctx.stroke();
        ctx.restore();

        const tx = w * 0.80, ty = h * 0.72;
        ctx.strokeStyle = '#B02020';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(tx - 10, ty - 10); ctx.lineTo(tx + 10, ty + 10);
        ctx.moveTo(tx + 10, ty - 10); ctx.lineTo(tx - 10, ty + 10);
        ctx.stroke();

        ctx.save();
        ctx.translate(w * 0.10, h * 0.56);
        drawCivilizationMotif(ctx, 110, 110, 'maritime_compass', {
            transparentBg: true, primaryColor: '#4A3118', accentColor: '#B8343E'
        });
        ctx.restore();

        ctx.fillStyle = '#F5E7C6';
        ctx.fillRect(w * 0.34, 28, w * 0.32, 34);
        ctx.strokeStyle = '#5C3D20';
        ctx.lineWidth = 2;
        ctx.strokeRect(w * 0.34, 28, w * 0.32, 34);
        ctx.fillStyle = '#3B2512';
        ctx.font = 'bold 16px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIPELAGO SEA CHART', w * 0.50, 45, w * 0.29);
    }, { width: 512, height: 384, roughness: 0.84, metalness: 0.01, transparent: false });

    const matCompassDecal = makeCanvasDecal('decal_compass_dial', (ctx, w, h) => {
        ctx.fillStyle = '#F7EED5';
        ctx.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            transparentBg: true, primaryColor: '#2B2118', accentColor: '#C93B4B'
        });
        ctx.fillStyle = '#2B2118';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', w * 0.5, h * 0.14, w * 0.22);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chart_wood) matByName.mat_chart_wood.color.set(p.wood);
        if (matByName.mat_chart_wood_dark) matByName.mat_chart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chart_brass) matByName.mat_chart_brass.color.set(p.brass);
        if (matByName.mat_chart_iron) matByName.mat_chart_iron.color.set(p.iron);
        if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.parchment);
        if (matByName.mat_chart_leather) matByName.mat_chart_leather.color.set(p.leather);
        if (matByName.mat_chart_cloth) matByName.mat_chart_cloth.color.set(p.cloth);
        if (matByName.mat_chart_glow) {
            matByName.mat_chart_glow.color.set(g);
            setDayEmissive(matByName.mat_chart_glow, g, 0.22);
            setNightEmissive(matByName.mat_chart_glow, g, 1.65);
        }
    });

    // 1. Tabletop & Nautical Fiddle Rails
    const topY = L.deskH - L.topThick * 0.5;
    const topMesh = markNamedPart(makeMesh(
        'chart_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smoothness)),
        matWood
    ));
    topMesh.position.set(0, topY, 0);
    animGroup.add(topMesh);

    const railY = L.deskH + L.fiddleH * 0.5 - 0.004 * S;
    const rearRail = makeMesh(
        'fiddle_rail_rear',
        makeRoundedBox(L.deskW - 0.02 * S, L.fiddleH, L.fiddleThick, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    rearRail.position.set(0, railY, -L.deskD * 0.5 + L.fiddleThick * 0.5 + 0.008 * S);
    animGroup.add(rearRail);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideRail = makeMesh(
            `fiddle_rail_${tag}`,
            makeRoundedBox(L.fiddleThick, L.fiddleH, L.deskD - 0.05 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        sideRail.position.set(sx * (L.deskW * 0.5 - L.fiddleThick * 0.5 - 0.008 * S), railY, 0.005 * S);
        animGroup.add(sideRail);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const cornerCap = makeMesh(
                `brass_corner_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.topThick + 0.008 * S, 0.052 * S, 0.008 * S, 1, 2.5)),
                matBrass
            );
            cornerCap.position.set(
                sx * (L.deskW * 0.5 - 0.022 * S),
                topY,
                sz * (L.deskD * 0.5 - 0.022 * S)
            );
            animGroup.add(cornerCap);
        }
    }

    // 2. Apron Frame, Recessed Rear Wainscoting & Turned Legs
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronBack = markNamedPart(makeMesh(
        'chart_apron_back',
        makeRecessedPanel(L.deskW - 0.14 * S, L.apronH, 0.042 * S, 0.026 * S, 0.018 * S, 0.006 * S),
        matWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.deskD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const rearBarZ = -L.deskD * 0.5 + L.legInsetZ - 0.036 * S;
    makeStrutBetween(
        'rear_chart_guard_bar',
        [-L.deskW * 0.34, apronY, rearBarZ],
        [L.deskW * 0.34, apronY, rearBarZ],
        0.009 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
    );
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bracket = makeMesh(
            `rear_bar_bracket_${tag}`,
            makeRoundedBox(0.022 * S, 0.028 * S, 0.044 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        bracket.position.set(sx * L.deskW * 0.34, apronY, -L.deskD * 0.5 + L.legInsetZ - 0.022 * S);
        const sideApron = makeMesh(
            `chart_apron_side_${tag}`,
            makeRecessedPanel(0.040 * S, L.apronH, L.deskD - 0.18 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        );
        sideApron.position.set(sx * (L.deskW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(bracket, sideApron);
    }

    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.055 * S], [0.022 * S, 0.12 * S],
        [0.032 * S, 0.21 * S], [0.028 * S, 0.28 * S], [0.036 * S, L.legH - 0.18 * S],
        [0.040 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const lx = sx * (L.deskW * 0.5 - L.legInsetX);
        for (const sz of [-1, 1]) {
            const lz = sz * (L.deskD * 0.5 - L.legInsetZ);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `lower_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [lx, L.shelfY, -L.deskD * 0.5 + L.legInsetZ],
            [lx, L.shelfY, L.deskD * 0.5 - L.legInsetZ],
            0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 3. Lower Slatted Chart Shelf (structural tie between all 4 legs)
    const shelfW = L.deskW - L.legInsetX * 2;
    const shelfD = L.deskD - L.legInsetZ * 2 - 0.08 * S;
    for (const sz of [-1, 1]) {
        const railZ = sz * (shelfD * 0.5);
        const rail = makeMesh(
            `shelf_rail_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(shelfW + 0.02 * S, L.shelfThick, 0.036 * S, 0.007 * S, 1, 2.5),
            matWoodDark
        );
        rail.position.set(0, L.shelfY, railZ);
        animGroup.add(rail);
    }
    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const frac = (i + 0.5) / slatCount - 0.5;
        const slat = makeMesh(
            `shelf_slat_${i + 1}`,
            makeRoundedBox(shelfW - 0.02 * S, 0.016 * S, (shelfD / slatCount) * 0.72, 0.005 * S, 1, 2.5),
            matWood
        );
        slat.position.set(0, L.shelfY + 0.006 * S, frac * (shelfD - 0.04 * S));
        animGroup.add(slat);
    }

    // 4. Sliding Flat Map Drawer (Prismatic Slide along +Z via OffsetGroup)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.deskD * 0.5 - L.legInsetZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chart_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'chart_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const labelFrame = makeMesh(
        'drawer_label_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    labelFrame.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, labelFrame);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pull = makeMesh(
            `drawer_pull_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.028 * S, 0.026 * S, 0.008 * S, 1, 2.5)),
            matBrass
        );
        pull.position.set(sx * L.drawerW * 0.30, 0, 0.030 * S);
        drawerOff.add(pull);
    }

    // Spare rolled chart scroll inside drawer cavity
    const spareScrollGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.021 * S, 0.02 * S], [0.020 * S, L.drawerW * 0.52], [0, L.drawerW * 0.52]
    ], 10);
    const spareScroll = makeMesh('drawer_spare_scroll', spareScrollGeo, matParchment);
    spareScroll.rotation.z = Math.PI * 0.5;
    spareScroll.position.set(L.drawerW * 0.26, -L.drawerH * 0.14, -L.drawerD * 0.32);
    drawerOff.add(spareScroll);
    spareScrollGeo.dispose();

    // 5. Hero Unrolled Sea Chart Map + Scroll Ends + Brass Weights
    const mapCenterX = -L.deskW * 0.04;
    const mapCenterZ = 0.03 * S;
    const mapSheet = markNamedPart(makeMesh(
        'nautical_sea_map',
        makeRoundedBox(L.mapW, L.mapThick, L.mapD, 0.003 * S, 1, 2.6),
        matParchment
    ));
    mapSheet.position.set(mapCenterX, L.deskH + L.mapThick * 0.5 - 0.001 * S, mapCenterZ);
    animGroup.add(mapSheet);

    mountSurfaceDecal('sea_chart_graphic', mapSheet, matMapDecal, [L.mapW * 0.96, L.mapD * 0.96], {
        face: '+y', surfaceOffset: 0.0045
    });

    const scrollGeo = makeLatheProfile([
        [0, 0], [L.rScroll * 0.92, 0], [L.rScroll, 0.02 * S],
        [L.rScroll * 0.98, L.mapD * 0.5], [L.rScroll, L.mapD - 0.02 * S],
        [L.rScroll * 0.92, L.mapD], [0, L.mapD]
    ], 12);
    const weightGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.018 * S],
        [0.008 * S, 0.026 * S], [0, 0.028 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const scrollEnd = makeMesh(`map_scroll_end_${tag}`, scrollGeo, matParchment);
        scrollEnd.rotation.x = Math.PI * 0.5;
        scrollEnd.position.set(mapCenterX + sx * (L.mapW * 0.5 + L.rScroll * 0.45), L.deskH + L.rScroll - 0.004 * S, mapCenterZ - L.mapD * 0.5);
        animGroup.add(scrollEnd);

        for (const sz of [-1, 1]) {
            const wTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const wt = makeMesh(`map_weight_${wTag}`, weightGeo, matBrass);
            wt.position.set(
                mapCenterX + sx * (L.mapW * 0.41) + (rand() - 0.5) * 0.012 * S,
                L.deskH + L.mapThick - 0.002 * S,
                mapCenterZ + sz * (L.mapD * 0.39) + (rand() - 0.5) * 0.012 * S
            );
            animGroup.add(wt);
        }
    }
    scrollGeo.dispose();
    weightGeo.dispose();

    // 6. Tabletop Navigation Instruments: Brass Compass, Dividers & Parallel Ruler
    const compX = L.deskW * 0.37;
    const compZ = 0.14 * S;
    const compBaseGeo = makeLatheProfile([
        [0, 0], [L.rCompass, 0], [L.rCompass * 1.04, 0.012 * S], [L.rCompass * 0.96, 0.026 * S],
        [L.rCompass * 0.86, 0.026 * S], [0, 0.022 * S]
    ], 16);
    const compassBody = markNamedPart(makeMesh('brass_compass_body', compBaseGeo, matBrass));
    compassBody.position.set(compX, L.deskH - 0.002 * S, compZ);
    animGroup.add(compassBody);
    compBaseGeo.dispose();

    const dialDiscGeo = makeLatheProfile([[0, 0], [L.rCompass * 0.82, 0], [L.rCompass * 0.82, 0.004 * S], [0, 0.004 * S]], 16);
    const compassDial = makeMesh('compass_dial_disc', dialDiscGeo, matParchment);
    compassDial.position.set(compX, L.deskH + 0.020 * S, compZ);
    animGroup.add(compassDial);
    dialDiscGeo.dispose();

    mountSurfaceDecal('compass_dial_graphic', compassDial, matCompassDecal, [L.rCompass * 1.48, L.rCompass * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const domeGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rCompass * 0.45, 0.012 * S], [L.rCompass * 0.80, 0.005 * S], [L.rCompass * 0.86, 0], [0, 0]
    ], 14);
    const compassGlass = makeMesh('compass_glass_dome', domeGeo, matGlass, false);
    compassGlass.position.set(compX, L.deskH + 0.024 * S, compZ);
    animGroup.add(compassGlass);
    domeGeo.dispose();

    // Brass chart dividers resting near front-right of map
    const divX = mapCenterX + L.mapW * 0.24;
    const divZ = mapCenterZ + L.mapD * 0.22;
    const divHinge = makeMesh('dividers_hinge', new THREE.SphereGeometry(0.012 * S, 8, 6), matBrass);
    divHinge.position.set(divX, L.deskH + L.mapThick + 0.008 * S, divZ);
    animGroup.add(divHinge);
    makeStrutBetween('dividers_leg_a', [divX, L.deskH + L.mapThick + 0.008 * S, divZ], [divX - 0.08 * S, L.deskH + L.mapThick + 0.003 * S, divZ + 0.13 * S], [0.006 * S, 0.002 * S], matBrass, { parent: animGroup });
    makeStrutBetween('dividers_leg_b', [divX, L.deskH + L.mapThick + 0.008 * S, divZ], [divX + 0.04 * S, L.deskH + L.mapThick + 0.003 * S, divZ + 0.14 * S], [0.006 * S, 0.002 * S], matBrass, { parent: animGroup });

    // Parallel ruler along front-left edge
    const rulX = mapCenterX - L.mapW * 0.18;
    const rulZ = mapCenterZ + L.mapD * 0.34;
    const rulerA = makeMesh('parallel_ruler_a', makeRoundedBox(0.28 * S, 0.008 * S, 0.028 * S, 0.002 * S, 1, 2.5), matWoodDark);
    rulerA.position.set(rulX, L.deskH + L.mapThick + 0.003 * S, rulZ);
    rulerA.rotation.y = 0.08;
    const rulerB = makeMesh('parallel_ruler_b', makeRoundedBox(0.28 * S, 0.008 * S, 0.028 * S, 0.002 * S, 1, 2.5), matWoodDark);
    rulerB.position.set(rulX + 0.01 * S, L.deskH + L.mapThick + 0.003 * S, rulZ + 0.052 * S);
    rulerB.rotation.y = 0.08;
    animGroup.add(rulerA, rulerB);
    makeStrutBetween('ruler_link_l', [rulX - 0.08 * S, L.deskH + L.mapThick + 0.008 * S, rulZ], [rulX - 0.05 * S, L.deskH + L.mapThick + 0.008 * S, rulZ + 0.052 * S], 0.0035 * S, matBrass, { parent: animGroup });
    makeStrutBetween('ruler_link_r', [rulX + 0.08 * S, L.deskH + L.mapThick + 0.008 * S, rulZ], [rulX + 0.11 * S, L.deskH + L.mapThick + 0.008 * S, rulZ + 0.052 * S], 0.0035 * S, matBrass, { parent: animGroup });

    // 7. Structure Option A: Gimbaled Brass Nautical Lantern (rear-left)
    if (hasLantern) {
        const lanX = -L.deskW * 0.40;
        const lanZ = -L.deskD * 0.28;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.056 * S, 0.036 * S],
            [0.060 * S, 0.058 * S], [0.052 * S, 0.068 * S], [0, 0.068 * S]
        ], 14);
        const lanBase = markNamedPart(makeMesh('nautical_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, L.deskH - 0.002 * S, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.84, 0], [L.rLantern, 0.065 * S], [L.rLantern * 0.84, 0.135 * S], [0, 0.135 * S]
        ], 14);
        const lanGlass = makeMesh('nautical_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.deskH + 0.064 * S, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const mantleGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0.012 * S], [0.022 * S, 0.042 * S], [0.012 * S, 0.070 * S], [0, 0.082 * S]
        ], 10);
        const lanMantle = makeMesh('nautical_lantern_flame', mantleGeo, matGlow, false);
        lanMantle.position.set(lanX, L.deskH + 0.082 * S, lanZ);
        animGroup.add(lanMantle);
        mantleGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.068 * S, 0.014 * S], [0.044 * S, 0.048 * S],
            [0.024 * S, 0.074 * S], [0.028 * S, 0.086 * S], [0, 0.092 * S]
        ], 14);
        const lanCap = makeMesh('nautical_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, L.deskH + 0.194 * S, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = lanX + Math.cos(ang) * (L.rLantern + 0.007 * S);
            const cz = lanZ + Math.sin(ang) * (L.rLantern + 0.007 * S);
            makeStrutBetween(
                `lantern_guard_${i + 1}`,
                [cx, L.deskH + 0.056 * S, cz],
                [cx, L.deskH + 0.204 * S, cz],
                0.0045 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
            );
        }

        const handlePts = [
            [lanX - 0.022 * S, L.deskH + 0.278 * S, lanZ],
            [lanX - 0.036 * S, L.deskH + 0.324 * S, lanZ],
            [lanX, L.deskH + 0.346 * S, lanZ],
            [lanX + 0.036 * S, L.deskH + 0.324 * S, lanZ],
            [lanX + 0.022 * S, L.deskH + 0.278 * S, lanZ]
        ];
        const lanHandle = makeMesh('nautical_lantern_ring', makeTaperedTube(handlePts, 0.005 * S, 12, 8), matBrass);
        animGroup.add(lanHandle);
    }

    // 8. Structure Option B: Tabletop Spyglass & Lower Shelf Scroll Bundle + Logbook
    if (hasFullProps) {
        const spyX = L.deskW * 0.36;
        const spyZ = -L.deskD * 0.26;
        const spyGeo = makeLatheProfile([
            [0, 0], [L.rSpyglass * 0.58, 0], [L.rSpyglass * 0.62, 0.07 * S],
            [L.rSpyglass * 0.78, 0.072 * S], [L.rSpyglass * 0.80, 0.16 * S],
            [L.rSpyglass, 0.162 * S], [L.rSpyglass * 1.06, 0.26 * S], [0, 0.26 * S]
        ], 12);
        const spyglass = markNamedPart(makeMesh('brass_spyglass', spyGeo, matBrass));
        spyglass.rotation.set(0, -0.35, -Math.PI * 0.5);
        spyglass.position.set(spyX - 0.12 * S, L.deskH + L.rSpyglass + 0.006 * S, spyZ);
        animGroup.add(spyglass);
        spyGeo.dispose();

        const gripGeo = makeLatheProfile([
            [0, 0], [L.rSpyglass * 1.04, 0], [L.rSpyglass * 1.08, 0.085 * S], [0, 0.085 * S]
        ], 12);
        const spyGrip = makeMesh('spyglass_leather_wrap', gripGeo, matLeather);
        spyGrip.rotation.set(0, -0.35, -Math.PI * 0.5);
        spyGrip.position.set(spyX + 0.03 * S, L.deskH + L.rSpyglass + 0.006 * S, spyZ + 0.052 * S);
        animGroup.add(spyGrip);
        gripGeo.dispose();

        // Lower shelf captain's logbook & rolled parchment scroll bundle
        const logbook = markNamedPart(makeMesh(
            'captains_logbook',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.30 * S, 0.008 * S, 2, 2.5)),
            matLeather
        ));
        logbook.position.set(-L.deskW * 0.22, L.shelfY + 0.033 * S, 0.04 * S);
        logbook.rotation.y = 0.14;
        const logClasp = makeMesh('logbook_brass_clasp', makeRoundedBox(0.018 * S, 0.034 * S, 0.056 * S, 0.004 * S, 1, 2.5), matBrass);
        logClasp.position.set(-L.deskW * 0.22 + 0.122 * S, L.shelfY + 0.033 * S, 0.022 * S);
        logClasp.rotation.y = 0.14;
        animGroup.add(logbook, logClasp);

        const bundleScrollGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.03 * S], [0.025 * S, 0.44 * S], [0, 0.44 * S]
        ], 10);
        const bundleOffsets = [
            [0.0, 0.024 * S, -0.026 * S],
            [0.02 * S, 0.024 * S, 0.028 * S],
            [-0.01 * S, 0.064 * S, 0.002 * S]
        ];
        bundleOffsets.forEach(([ox, oy, oz], idx) => {
            const sc = makeMesh(`shelf_chart_scroll_${idx + 1}`, bundleScrollGeo, matParchment);
            sc.rotation.z = Math.PI * 0.5;
            sc.position.set(L.deskW * 0.24 + ox, L.shelfY + 0.012 * S + oy, oz);
            animGroup.add(sc);
        });
        bundleScrollGeo.dispose();

        const ribbon = makeMesh('scroll_bundle_ribbon', makeRoundedBox(0.028 * S, 0.095 * S, 0.115 * S, 0.008 * S, 1, 2.4), matCloth);
        ribbon.position.set(L.deskW * 0.03, L.shelfY + 0.056 * S, 0.002 * S);
        animGroup.add(ribbon);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH + L.mapThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.deskW * 0.22, L.shelfY + 0.055 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_chart_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_chart_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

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