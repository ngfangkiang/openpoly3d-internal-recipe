// Asset: cafe_round_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Style: vinyl_chibi
// Procedural cafe bistro round table with 3 base silhouettes, brass trim, and tabletop tableware.

export const meta = {
    id: 'cafe_round_table',
    name: 'Cafe Round Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'surface_placement', 'cafe_seating_hub'],
    sceneTags: ['cafe', 'bistro', 'round_table', 'furniture', 'interior', 'coffee', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_bistro', options: ['paris_bistro', 'nordic_oak', 'espresso_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableDiameter: { type: 'number', group: 'proportion', default: 0.86, min: 0.70, max: 1.06, step: 0.06 },
        baseStyle: { type: 'select', group: 'structure', default: 'cast_pedestal', options: ['cast_pedestal', 'tripod_wood', 'cross_bistro'] },
        hasTableware: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Parisian Bistro Table',
            values: { colorway: 'paris_bistro', accentColor: '', tableDiameter: 0.86, baseStyle: 'cast_pedestal', hasTableware: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Espresso',
            values: { colorway: 'nordic_oak', accentColor: '', tableDiameter: 0.70, baseStyle: 'tripod_wood', hasTableware: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Marble Cafe Table',
            values: { colorway: 'espresso_marble', accentColor: '', tableDiameter: 1.06, baseStyle: 'cast_pedestal', hasTableware: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Evening Bistro',
            values: { colorway: 'paris_bistro', accentColor: '#FF9E2C', tableDiameter: 0.86, baseStyle: 'cross_bistro', hasTableware: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Artisan Tripod Table',
            values: { colorway: 'nordic_oak', accentColor: '#FF6B4A', tableDiameter: 0.94, baseStyle: 'tripod_wood', hasTableware: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cafe_bistro_chair', 'espresso_bar_counter', 'cafe_pastry_display', 'sidewalk_menu_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_bistro', 'nordic_oak', 'espresso_marble'], 'paris_bistro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableDiameter = clamp(options.tableDiameter, 0.70, 1.06, 0.86);
    const baseStyle = pick(options.baseStyle, ['cast_pedestal', 'tripod_wood', 'cross_bistro'], 'cast_pedestal');
    const hasTableware = options.hasTableware !== undefined ? Boolean(options.hasTableware) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableDiameter, baseStyle, hasTableware, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_bistro: {
            top: '#EDE4D6', wood: '#7D4E2D', iron: '#2F3640', brass: '#D4A24C',
            ceramic: '#FFF6E8', coffee: '#4A2B18', cork: '#B88754', card: '#343B46', glow: '#FF9E2C'
        },
        nordic_oak: {
            top: '#D7B485', wood: '#B98C58', iron: '#444C58', brass: '#C8A562',
            ceramic: '#F4F8FB', coffee: '#5A3620', cork: '#C49A68', card: '#2F6FD6', glow: '#FFB84D'
        },
        espresso_marble: {
            top: '#3B3F47', wood: '#573620', iron: '#23272E', brass: '#DFB15B',
            ceramic: '#F7EFE2', coffee: '#3D2212', cork: '#9E7144', card: '#6B2C38', glow: '#FF8C3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_bistro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTopVal = tableDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        tableH: 0.75 * S,
        rTop: rTopVal,
        topThick: 0.046 * S,
        apronH: 0.044 * S,
        rApron: rTopVal * 0.68,
        rSpider: rTopVal * 0.24,
        rFootSpan: rTopVal * 0.74,
        rCol: 0.044 * S,
        footPadH: 0.018 * S,
        rFootPad: 0.028 * S,
        rLantern: 0.052 * S,
        lanternH: 0.165 * S,
        rSaucer: 0.078 * S,
        rCup: 0.044 * S,
        cupH: 0.068 * S,
        rCoaster: 0.056 * S,
        menuW: 0.115 * S,
        menuH: 0.145 * S
    });

    const matTop = makeMat('mat_cafe_top', 'wood_natural', {
        color: pal.top,
        roughness: colorway === 'nordic_oak' ? 0.68 : 0.42,
        metalness: 0.03,
        aoMode: 'warm'
    });
    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matIron = makeMat('mat_cafe_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: 0.32,
        metalness: 0.04,
        clearcoat: 0.30,
        clearcoatRoughness: 0.18
    });
    const matCoffee = makeMat('mat_cafe_coffee', 'secondary_trim', {
        color: pal.coffee,
        roughness: 0.16,
        metalness: 0.05
    });
    const matCork = makeMat('mat_cafe_cork', 'secondary_trim', {
        color: pal.cork,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matCard = makeMat('mat_cafe_card', 'cloth_accent', {
        color: pal.card,
        roughness: 0.78,
        metalness: 0.02
    });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#FFF4E0',
        roughness: 0.10,
        metalness: 0.08,
        transparent: true,
        opacity: 0.40,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const menuDecalMat = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C89B4B';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#4A2B18';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAFÉ', w * 0.5, 76, w - 64);

        ctx.fillStyle = '#B87B3A';
        ctx.fillRect(w * 0.24, 92, w * 0.52, 4);

        ctx.fillStyle = '#524034';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ESPRESSO', w * 0.5, 134, w - 72);
        ctx.fillText('CROISSANT', w * 0.5, 168, w - 72);
        ctx.fillText('LATTE ART', w * 0.5, 202, w - 72);

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, 230, 8, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.72,
        metalness: 0.02,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_bistro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_top) {
            matByName.mat_cafe_top.color.set(p.top);
            matByName.mat_cafe_top.roughness = applied.colorway === 'nordic_oak' ? 0.68 : 0.42;
        }
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_iron) matByName.mat_cafe_iron.color.set(p.iron);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_coffee) matByName.mat_cafe_coffee.color.set(p.coffee);
        if (matByName.mat_cafe_cork) matByName.mat_cafe_cork.color.set(p.cork);
        if (matByName.mat_cafe_card) matByName.mat_cafe_card.color.set(p.card);
        if (matByName.mat_cafe_glow) {
            matByName.mat_cafe_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_glow, g, 0.22);
            setNightEmissive(matByName.mat_cafe_glow, g, 1.65);
        }
    });

    const topGroup = makeGroup('table_top_assembly');
    const baseGroup = makeGroup('table_base_assembly');
    animGroup.add(topGroup, baseGroup);

    const topBotY = L.tableH - L.topThick;
    const topGeo = makeLatheProfile([
        [0, topBotY],
        [L.rTop - 0.020 * S, topBotY],
        [L.rTop - 0.009 * S, topBotY + 0.008 * S],
        [L.rTop - 0.007 * S, L.tableH - 0.008 * S],
        [L.rTop - 0.018 * S, L.tableH],
        [0, L.tableH]
    ], lodSeg(28, 16));
    const tabletop = markNamedPart(makeMesh('tabletop_slab', topGeo, matTop));
    topGroup.add(tabletop);
    topGeo.dispose();

    const rimGeo = makeLatheProfile([
        [L.rTop - 0.015 * S, topBotY + 0.006 * S],
        [L.rTop, topBotY + 0.009 * S],
        [L.rTop + 0.003 * S, topBotY + L.topThick * 0.5],
        [L.rTop, L.tableH - 0.009 * S],
        [L.rTop - 0.015 * S, L.tableH - 0.006 * S],
        [L.rTop - 0.015 * S, topBotY + 0.006 * S]
    ], lodSeg(28, 16));
    const brassRim = markNamedPart(makeMesh('tabletop_brass_rim', bakeConvexEdgeHighlight(rimGeo), matBrass));
    topGroup.add(brassRim);
    rimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rivet = makeMesh(`rim_rivet_${i}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ang) * (L.rTop + 0.001 * S), topBotY + L.topThick * 0.5, Math.sin(ang) * (L.rTop + 0.001 * S));
        topGroup.add(rivet);
    }
    rivetGeo.dispose();

    const apronBotY = topBotY - L.apronH;
    const apronGeo = makeLatheProfile([
        [0, apronBotY],
        [L.rApron - 0.010 * S, apronBotY],
        [L.rApron, apronBotY + 0.010 * S],
        [L.rApron, topBotY + 0.008 * S],
        [0, topBotY + 0.008 * S]
    ], lodSeg(24, 14));
    const apronMesh = markNamedPart(makeMesh('table_under_apron', apronGeo, matWood));
    topGroup.add(apronMesh);
    apronGeo.dispose();

    const spiderY = apronBotY - 0.022 * S;
    const hubGeo = makeLatheProfile([
        [0, spiderY - 0.018 * S],
        [L.rSpider * 0.78, spiderY - 0.018 * S],
        [L.rSpider, spiderY],
        [L.rSpider * 0.92, apronBotY + 0.012 * S],
        [0, apronBotY + 0.012 * S]
    ], lodSeg(16, 10));
    const spiderHub = markNamedPart(makeMesh('under_spider_hub', hubGeo, matIron));
    topGroup.add(spiderHub);
    hubGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        makeStrutBetween(
            `under_spider_arm_${i}`,
            [ca * (L.rSpider * 0.55), spiderY, sa * (L.rSpider * 0.55)],
            [ca * (L.rApron * 0.88), apronBotY + 0.004 * S, sa * (L.rApron * 0.88)],
            0.013 * S,
            matIron,
            { parent: topGroup, embed: 0.012 * S }
        );
        const bolt = makeMesh(`spider_bolt_${i}`, boltGeo, matBrass);
        bolt.position.set(ca * (L.rApron * 0.72), apronBotY - 0.004 * S, sa * (L.rApron * 0.72));
        topGroup.add(bolt);
    }
    boltGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.rApron - 0.008 * S);
        const hookGeo = makeTaperedTube([
            [hx - sgn * 0.012 * S, apronBotY + 0.014 * S, 0],
            [hx + sgn * 0.018 * S, apronBotY - 0.004 * S, 0],
            [hx + sgn * 0.022 * S, apronBotY - 0.036 * S, 0],
            [hx + sgn * 0.006 * S, apronBotY - 0.046 * S, 0],
            [hx + sgn * 0.024 * S, apronBotY - 0.034 * S, 0.014 * S]
        ], 0.006 * S, lodSeg(10, 6), lodSeg(8, 6));
        const hook = markNamedPart(makeMesh(`under_bag_hook_${tag}`, hookGeo, matBrass));
        topGroup.add(hook);
        hookGeo.dispose();
    }

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rFootPad, 0],
        [L.rFootPad * 0.92, L.footPadH * 0.55],
        [L.rFootPad * 0.62, L.footPadH],
        [0, L.footPadH]
    ], lodSeg(12, 8));

    if (baseStyle === 'cast_pedestal') {
        const colGeo = makeLatheProfile([
            [0, 0.08 * S],
            [L.rCol * 1.45, 0.08 * S],
            [L.rCol * 1.32, 0.16 * S],
            [L.rCol * 0.96, 0.24 * S],
            [L.rCol * 1.18, 0.34 * S],
            [L.rCol * 0.88, 0.44 * S],
            [L.rCol * 0.82, 0.56 * S],
            [L.rCol * 1.16, spiderY - 0.025 * S],
            [L.rCol * 1.28, spiderY + 0.012 * S],
            [0, spiderY + 0.012 * S]
        ], lodSeg(16, 10));
        const column = markNamedPart(makeMesh('pedestal_column', colGeo, matIron));
        baseGroup.add(column);
        colGeo.dispose();

        const collarGeo = makeLatheProfile([
            [L.rCol * 0.78, 0],
            [L.rCol * 1.32, 0.008 * S],
            [L.rCol * 1.36, 0.018 * S],
            [L.rCol * 1.28, 0.028 * S],
            [L.rCol * 0.78, 0.032 * S]
        ], lodSeg(16, 10));
        const collarMid = makeMesh('pedestal_collar_mid', collarGeo, matBrass);
        collarMid.position.set(0, 0.324 * S, 0);
        const collarTop = makeMesh('pedestal_collar_top', collarGeo, matBrass);
        collarTop.position.set(0, spiderY - 0.048 * S, 0);
        baseGroup.add(collarMid, collarTop);
        collarGeo.dispose();

        const plinthGeo = makeLatheProfile([
            [0, 0.032 * S],
            [0.135 * S, 0.032 * S],
            [0.128 * S, 0.068 * S],
            [0.095 * S, 0.115 * S],
            [L.rCol * 1.52, 0.155 * S],
            [0, 0.155 * S]
        ], lodSeg(16, 10));
        const plinth = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matIron));
        baseGroup.add(plinth);
        plinthGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const fx = ca * L.rFootSpan, fz = sa * L.rFootSpan;
            const footGeo = makeTaperedTube([
                [ca * 0.075 * S, 0.125 * S, sa * 0.075 * S],
                [ca * (L.rFootSpan * 0.45), 0.105 * S, sa * (L.rFootSpan * 0.45)],
                [ca * (L.rFootSpan * 0.80), 0.062 * S, sa * (L.rFootSpan * 0.80)],
                [fx, L.footPadH * 0.72, fz]
            ], [0.026 * S, 0.022 * S, 0.018 * S, 0.016 * S], lodSeg(12, 8), lodSeg(8, 6));
            const foot = markNamedPart(makeMesh(`pedestal_foot_${i}`, footGeo, matIron));
            const pad = makeMesh(`foot_pad_${i}`, padGeo, matBrass);
            pad.position.set(fx, 0, fz);
            baseGroup.add(foot, pad);
            footGeo.dispose();

            const braceGeo = makeTaperedTube([
                [ca * (L.rCol * 0.85), spiderY - 0.12 * S, sa * (L.rCol * 0.85)],
                [ca * (L.rApron * 0.46), spiderY - 0.06 * S, sa * (L.rApron * 0.46)],
                [ca * (L.rApron * 0.68), apronBotY + 0.008 * S, sa * (L.rApron * 0.68)]
            ], [0.011 * S, 0.010 * S, 0.011 * S], lodSeg(10, 6), lodSeg(6, 6));
            const brace = makeMesh(`pedestal_brace_${i}`, braceGeo, matIron);
            baseGroup.add(brace);
            braceGeo.dispose();
        }
    } else if (baseStyle === 'tripod_wood') {
        const lowerHubY = 0.24 * S;
        const hubLowGeo = makeLatheProfile([
            [0, lowerHubY - 0.026 * S],
            [0.056 * S, lowerHubY - 0.020 * S],
            [0.062 * S, lowerHubY],
            [0.056 * S, lowerHubY + 0.020 * S],
            [0, lowerHubY + 0.026 * S]
        ], lodSeg(14, 8));
        const hubLow = markNamedPart(makeMesh('tripod_hub_lower', hubLowGeo, matBrass));
        const hubUp = markNamedPart(makeMesh('tripod_hub_upper', makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.5), matWood));
        hubUp.position.set(0, spiderY - 0.012 * S, 0);
        baseGroup.add(hubLow, hubUp);
        hubLowGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const topR = L.rApron * 0.52;
            const botR = L.rFootSpan * 1.02;
            const midR = topR + (botR - topR) * 0.66;
            const legGeo = makeTaperedTube([
                [ca * topR, apronBotY + 0.010 * S, sa * topR],
                [ca * (topR + (botR - topR) * 0.35), 0.44 * S, sa * (topR + (botR - topR) * 0.35)],
                [ca * botR, L.footPadH * 0.65, sa * botR]
            ], [0.026 * S, 0.022 * S, 0.017 * S], lodSeg(10, 6), lodSeg(10, 6));
            const leg = markNamedPart(makeMesh(`tripod_leg_${i}`, legGeo, matWood));
            const pad = makeMesh(`tripod_ferrule_${i}`, padGeo, matBrass);
            pad.position.set(ca * botR, 0, sa * botR);
            baseGroup.add(leg, pad);
            legGeo.dispose();

            makeStrutBetween(
                `tripod_stretcher_${i}`,
                [0, lowerHubY, 0],
                [ca * midR, lowerHubY, sa * midR],
                0.013 * S,
                matWood,
                { parent: baseGroup, embed: 0.014 * S }
            );
            makeStrutBetween(
                `tripod_gusset_${i}`,
                [0, spiderY - 0.016 * S, 0],
                [ca * (topR + 0.05 * S), apronBotY - 0.095 * S, sa * (topR + 0.05 * S)],
                0.011 * S,
                matIron,
                { parent: baseGroup, embed: 0.012 * S }
            );
        }
    } else {
        const postGeo = makeLatheProfile([
            [0, 0.16 * S],
            [0.036 * S, 0.16 * S],
            [0.028 * S, 0.22 * S],
            [0.026 * S, spiderY - 0.02 * S],
            [0.042 * S, spiderY + 0.01 * S],
            [0, spiderY + 0.01 * S]
        ], lodSeg(14, 8));
        const post = markNamedPart(makeMesh('bistro_post_center', postGeo, matIron));
        baseGroup.add(post);
        postGeo.dispose();

        const ringPts = [];
        const ringN = 16;
        const rFootRing = L.rFootSpan * 0.56;
        const ringY = 0.20 * S;
        for (let i = 0; i < ringN; i++) {
            const a = (i / ringN) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rFootRing, ringY, Math.sin(a) * rFootRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.011 * S, lodSeg(24, 14), lodSeg(8, 6), { closed: true });
        const footRing = markNamedPart(makeMesh('bistro_ring_footrest', ringGeo, matBrass));
        baseGroup.add(footRing);
        ringGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const legGeo = makeTaperedTube([
                [ca * (L.rApron * 0.62), apronBotY + 0.010 * S, sa * (L.rApron * 0.62)],
                [ca * (rFootRing * 0.78), 0.42 * S, sa * (rFootRing * 0.78)],
                [ca * rFootRing, ringY, sa * rFootRing],
                [ca * L.rFootSpan, L.footPadH * 0.68, sa * L.rFootSpan]
            ], [0.015 * S, 0.014 * S, 0.014 * S, 0.013 * S], lodSeg(12, 8), lodSeg(8, 6));
            const leg = markNamedPart(makeMesh(`bistro_leg_${i}`, legGeo, matIron));
            const pad = makeMesh(`bistro_pad_${i}`, padGeo, matBrass);
            pad.position.set(ca * L.rFootSpan, 0, sa * L.rFootSpan);
            baseGroup.add(leg, pad);
            legGeo.dispose();

            makeStrutBetween(
                `bistro_tie_${i}`,
                [0, ringY, 0],
                [ca * rFootRing, ringY, sa * rFootRing],
                0.009 * S,
                matIron,
                { parent: baseGroup, embed: 0.012 * S }
            );
        }
    }
    padGeo.dispose();

    if (hasTableware) {
        const lanX = -L.rTop * 0.16;
        const lanZ = -L.rTop * 0.24;
        const lanBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern, 0],
            [L.rLantern * 0.96, 0.014 * S],
            [L.rLantern * 0.80, 0.028 * S],
            [L.rLantern * 0.86, 0.036 * S],
            [0, 0.036 * S]
        ], lodSeg(14, 10));
        const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, L.tableH - 0.002 * S, lanZ);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0.032 * S],
            [L.rLantern * 0.72, 0.032 * S],
            [L.rLantern * 0.78, L.lanternH * 0.55],
            [L.rLantern * 0.68, L.lanternH * 0.82],
            [0, L.lanternH * 0.82]
        ], lodSeg(14, 10));
        const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lanX, L.tableH - 0.002 * S, lanZ);
        lanGlassGeo.dispose();

        const candleGeo = makeLatheProfile([
            [0, 0.034 * S],
            [L.rLantern * 0.34, 0.034 * S],
            [L.rLantern * 0.32, 0.072 * S],
            [0, 0.074 * S]
        ], lodSeg(10, 8));
        const candleBody = makeMesh('lantern_candle_wax', candleGeo, matCeramic);
        candleBody.position.set(lanX, L.tableH - 0.002 * S, lanZ);
        candleGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0.072 * S],
            [0.012 * S, 0.084 * S],
            [0.008 * S, 0.102 * S],
            [0, 0.114 * S]
        ], 8);
        const lanFlame = markNamedPart(makeMesh('lantern_core_flame', flameGeo, matGlow, false));
        lanFlame.position.set(lanX, L.tableH - 0.002 * S, lanZ);
        flameGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, L.lanternH * 0.80],
            [L.rLantern * 0.94, L.lanternH * 0.80],
            [L.rLantern * 0.84, L.lanternH * 0.90],
            [L.rLantern * 0.34, L.lanternH * 0.98],
            [0.012 * S, L.lanternH * 1.06],
            [0, L.lanternH * 1.08]
        ], lodSeg(14, 10));
        const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, L.tableH - 0.002 * S, lanZ);
        lanCapGeo.dispose();

        topGroup.add(lanBase, lanGlass, candleBody, lanFlame, lanCap);

        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 + 0.4;
            const rCage = L.rLantern * 0.84;
            makeStrutBetween(
                `lantern_cage_${i}`,
                [lanX + Math.cos(a) * rCage, L.tableH + 0.028 * S, lanZ + Math.sin(a) * rCage],
                [lanX + Math.cos(a) * rCage, L.tableH + L.lanternH * 0.82, lanZ + Math.sin(a) * rCage],
                0.0035 * S,
                matBrass,
                { parent: topGroup, embed: 0.005 * S }
            );
        }

        const cupX = -L.rTop * 0.30;
        const cupZ = L.rTop * 0.28;
        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rSaucer * 0.56, 0],
            [L.rSaucer, 0.015 * S],
            [L.rSaucer * 0.92, 0.018 * S],
            [L.rSaucer * 0.48, 0.007 * S],
            [0, 0.007 * S]
        ], lodSeg(16, 10));
        const saucer = markNamedPart(makeMesh('coffee_saucer', saucerGeo, matCeramic));
        saucer.position.set(cupX, L.tableH - 0.002 * S, cupZ);
        saucerGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0.006 * S],
            [L.rCup * 0.68, 0.006 * S],
            [L.rCup * 0.96, L.cupH * 0.52],
            [L.rCup, L.cupH],
            [L.rCup * 0.86, L.cupH],
            [L.rCup * 0.82, L.cupH * 0.78],
            [0, L.cupH * 0.78]
        ], lodSeg(16, 10));
        const cup = markNamedPart(makeMesh('coffee_cup', cupGeo, matCeramic));
        cup.position.set(cupX, L.tableH - 0.002 * S, cupZ);
        cupGeo.dispose();

        const coffeeGeo = makeLatheProfile([
            [0, L.cupH * 0.76],
            [L.rCup * 0.84, L.cupH * 0.76],
            [L.rCup * 0.84, L.cupH * 0.84],
            [0, L.cupH * 0.85]
        ], lodSeg(14, 8));
        const coffeeTop = makeMesh('coffee_liquid', coffeeGeo, matCoffee);
        coffeeTop.position.set(cupX, L.tableH - 0.002 * S, cupZ);
        coffeeGeo.dispose();

        const handleGeo = makeTaperedTube([
            [cupX + L.rCup * 0.84, L.tableH + L.cupH * 0.76, cupZ],
            [cupX + L.rCup * 1.44, L.tableH + L.cupH * 0.68, cupZ],
            [cupX + L.rCup * 1.40, L.tableH + L.cupH * 0.36, cupZ],
            [cupX + L.rCup * 0.76, L.tableH + L.cupH * 0.24, cupZ]
        ], 0.006 * S, 10, 6);
        const cupHandle = makeMesh('coffee_handle', handleGeo, matCeramic);
        handleGeo.dispose();

        const spoonGeo = makeTaperedTube([
            [cupX - L.rSaucer * 0.78, L.tableH + 0.015 * S, cupZ + L.rSaucer * 0.22],
            [cupX - L.rSaucer * 0.42, L.tableH + 0.011 * S, cupZ + L.rSaucer * 0.56],
            [cupX + L.rSaucer * 0.14, L.tableH + 0.014 * S, cupZ + L.rSaucer * 0.76]
        ], [0.003 * S, 0.0035 * S, 0.008 * S], 8, 6);
        const spoon = makeMesh('coffee_spoon', spoonGeo, matBrass);
        spoonGeo.dispose();

        const coasterGeo = makeLatheProfile([
            [0, 0],
            [L.rCoaster, 0],
            [L.rCoaster, 0.008 * S],
            [L.rCoaster * 0.94, 0.010 * S],
            [0, 0.010 * S]
        ], lodSeg(14, 10));
        const coaster = markNamedPart(makeMesh('cork_coaster', coasterGeo, matCork));
        coaster.position.set(L.rTop * 0.42, L.tableH - 0.001 * S, L.rTop * 0.30);
        coasterGeo.dispose();

        const menuX = L.rTop * 0.30;
        const menuZ = -L.rTop * 0.16;
        const menuYaw = -0.42 + (rand() - 0.5) * 0.08;
        const menuGroup = makeGroup('menu_stand_group');
        menuGroup.position.set(menuX, L.tableH - 0.002 * S, menuZ);
        menuGroup.rotation.y = menuYaw;

        const menuBase = makeMesh('menu_stand_base', makeRoundedBox(L.menuW * 0.92, 0.022 * S, 0.042 * S, 0.006 * S, 2, 2.5), matWood);
        menuBase.position.set(0, 0.011 * S, 0);
        const menuBoard = markNamedPart(makeMesh('menu_card_board', makeRoundedBox(L.menuW, L.menuH, 0.012 * S, 0.004 * S, 1, 2.6), matCard));
        menuBoard.position.set(0, 0.014 * S + L.menuH * 0.5, 0);
        menuGroup.add(menuBase, menuBoard);
        topGroup.add(saucer, cup, coffeeTop, cupHandle, spoon, coaster, menuGroup);

        mountSurfaceDecal('menu_card_decal_front', menuBoard, menuDecalMat, [L.menuW * 0.86, L.menuH * 0.88], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: menuGroup
        });
        mountSurfaceDecal('menu_card_decal_back', menuBoard, menuDecalMat, [L.menuW * 0.86, L.menuH * 0.88], {
            face: '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: menuGroup
        });
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.rTop * 0.42, L.tableH + (hasTableware ? 0.009 * S : 0), L.rTop * 0.30], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topGroup, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}