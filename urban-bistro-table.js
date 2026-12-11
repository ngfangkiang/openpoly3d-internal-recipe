// Asset: urban_bistro_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban sidewalk café bistro table with cast-iron scrolled pedestal, brass gallery rim,
// optional tabletop café set (espresso, brass lantern, chalkboard menu) & striped parasol.

export const meta = {
    id: 'urban_bistro_table',
    name: 'Urban Bistro Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.72,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['cafe_table', 'surface_placement', 'sidewalk_seating'],
    sceneTags: ['bistro', 'table', 'cafe', 'urban', 'furniture', 'sidewalk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'paris_marble',
            options: ['paris_marble', 'espresso_walnut', 'mint_terrazzo']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        topShape: {
            type: 'select',
            group: 'structure',
            default: 'round',
            options: ['round', 'square']
        },
        tableSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.94, step: 0.04 },
        hasCafeSet: { type: 'boolean', group: 'structure', default: true },
        hasParasol: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Parisian Marble Bistro',
            values: {
                colorway: 'paris_marble',
                accentColor: '',
                topShape: 'round',
                tableSpan: 0.78,
                hasCafeSet: true,
                hasParasol: false,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Compact Sidewalk Table',
            values: {
                colorway: 'espresso_walnut',
                accentColor: '',
                topShape: 'round',
                tableSpan: 0.66,
                hasCafeSet: false,
                hasParasol: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Terrace Parasol',
            values: {
                colorway: 'paris_marble',
                accentColor: '',
                topShape: 'square',
                tableSpan: 0.94,
                hasCafeSet: true,
                hasParasol: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Evening Candlelit Bistro',
            values: {
                colorway: 'espresso_walnut',
                accentColor: '#FF9E2C',
                topShape: 'round',
                tableSpan: 0.82,
                hasCafeSet: true,
                hasParasol: false,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Mint Terrazzo Shade',
            values: {
                colorway: 'mint_terrazzo',
                accentColor: '#00E5FF',
                topShape: 'square',
                tableSpan: 0.74,
                hasCafeSet: false,
                hasParasol: true,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'urban_bistro_chair',
        'sidewalk_chalkboard_easel',
        'cafe_awning_planter',
        'vintage_espresso_cart'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_marble', 'espresso_walnut', 'mint_terrazzo'], 'paris_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const topShape = pick(options.topShape, ['round', 'square'], 'round');
    const tableSpan = clamp(options.tableSpan, 0.66, 0.94, 0.78);
    const hasCafeSet = options.hasCafeSet !== undefined ? Boolean(options.hasCafeSet) : true;
    const hasParasol = options.hasParasol !== undefined ? Boolean(options.hasParasol) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, topShape, tableSpan, hasCafeSet, hasParasol, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        paris_marble: {
            top: '#EFECE6',
            iron: '#2E333B',
            brass: '#D4A24C',
            wood: '#8A5A36',
            fabric: '#C93B4B',
            cream: '#FFF6E5',
            glow: '#FF9E2C'
        },
        espresso_walnut: {
            top: '#7B4E2D',
            iron: '#262B32',
            brass: '#C99642',
            wood: '#5E3B20',
            fabric: '#2E6F40',
            cream: '#F8EFE0',
            glow: '#FFAE42'
        },
        mint_terrazzo: {
            top: '#D8E6DF',
            iron: '#3A434E',
            brass: '#D8B062',
            wood: '#A6784E',
            fabric: '#2F6FD6',
            cream: '#FFF9EE',
            glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tableSpan,
        rTop: tableSpan * 0.5,
        tableH: 0.74,
        topThick: 0.044,
        rColumn: 0.044,
        rFoot: Math.max(0.24, tableSpan * 0.34),
        legCount: topShape === 'round' ? 3 : 4,
        menuW: 0.165,
        menuH: 0.215,
        rLantern: 0.056,
        rSaucer: 0.068,
        rCup: 0.036,
        parasolH: 2.18,
        parasolEaveY: 1.84,
        rCanopy: Math.max(0.72, tableSpan * 0.92),
        smoothness: roleProfile.smoothness || 2.4
    });

    const matTop = makeMat('mat_bistro_top', colorway === 'espresso_walnut' ? 'wood_natural' : 'stone_mineral', {
        color: pal.top,
        roughness: colorway === 'espresso_walnut' ? 0.68 : 0.42,
        metalness: 0.03,
        microKind: colorway === 'espresso_walnut' ? 'wood' : 'stone',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_bistro_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.46,
        metalness: 0.50,
        hdrMetalness: 0.82,
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bistro_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_bistro_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matFabric = makeMat('mat_bistro_fabric', 'cloth_accent', {
        color: pal.fabric,
        roughness: 0.86,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matCream = makeMat('mat_bistro_cream', 'primary_surface', {
        color: pal.cream,
        roughness: 0.16,
        metalness: 0.04
    });
    const matCoffee = makeMat('mat_bistro_coffee', 'secondary_trim', {
        color: '#4A2A14',
        roughness: 0.14,
        metalness: 0.04
    });
    const matGlass = makeMat('mat_bistro_glass', 'glass_clear', {
        color: '#E8F6FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bistro_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matMenuDecal = makeCanvasDecal('mat_bistro_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A30';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('CAFÉ BISTRO', w * 0.5, 96, w - 80);

        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.22, 118, w * 0.56, 4);

        ctx.font = '600 30px sans-serif';
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'left';
        ctx.fillText('ESPRESSO', 56, 184, w * 0.55);
        ctx.fillText('LATTE', 56, 244, w * 0.55);
        ctx.fillText('CROISSANT', 56, 304, w * 0.55);
        ctx.fillText('TARTELETTE', 56, 364, w * 0.55);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#F2C97D';
        ctx.fillText('3.00', w - 56, 184, w * 0.28);
        ctx.fillText('4.50', w - 56, 244, w * 0.28);
        ctx.fillText('2.80', w - 56, 304, w * 0.28);
        ctx.fillText('5.20', w - 56, 364, w * 0.28);

        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255, 246, 229, 0.72)';
        ctx.font = 'italic 24px Georgia, serif';
        ctx.fillText('Ouvert Tous Les Jours', w * 0.5, 444, w - 88);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bistro_top) matByName.mat_bistro_top.color.set(p.top);
        if (matByName.mat_bistro_iron) matByName.mat_bistro_iron.color.set(p.iron);
        if (matByName.mat_bistro_brass) matByName.mat_bistro_brass.color.set(p.brass);
        if (matByName.mat_bistro_wood) matByName.mat_bistro_wood.color.set(p.wood);
        if (matByName.mat_bistro_fabric) matByName.mat_bistro_fabric.color.set(p.fabric);
        if (matByName.mat_bistro_cream) matByName.mat_bistro_cream.color.set(p.cream);
        if (matByName.mat_bistro_glow) {
            matByName.mat_bistro_glow.color.set(g);
            setDayEmissive(matByName.mat_bistro_glow, g, 0.22);
            setNightEmissive(matByName.mat_bistro_glow, g, 1.85);
        }
    });

    const topBotY = L.tableH - L.topThick;
    let topMesh;
    if (topShape === 'round') {
        const topGeo = makeLatheProfile([
            [0, topBotY],
            [L.rTop - 0.010, topBotY],
            [L.rTop, topBotY + 0.008],
            [L.rTop, L.tableH - 0.008],
            [L.rTop - 0.010, L.tableH],
            [0, L.tableH]
        ], 28);
        topMesh = markNamedPart(makeMesh('bistro_tabletop', topGeo, matTop));
        animGroup.add(topMesh);
        topGeo.dispose();

        const rimIn = L.rTop - 0.006;
        const rimOut = L.rTop + 0.011;
        const rimGeo = makeLatheProfile([
            [rimIn, topBotY - 0.005],
            [rimOut - 0.003, topBotY - 0.005],
            [rimOut, topBotY + 0.004],
            [rimOut, L.tableH + 0.001],
            [rimOut - 0.004, L.tableH + 0.005],
            [rimIn + 0.003, L.tableH + 0.005],
            [rimIn, L.tableH + 0.001],
            [rimIn, topBotY - 0.005]
        ], 28);
        const rimMesh = markNamedPart(makeMesh('bistro_brass_rim', bakeConvexEdgeHighlight(rimGeo), matBrass));
        animGroup.add(rimMesh);
        rimGeo.dispose();
    } else {
        const topGeo = makeRoundedBox(L.tableSpan, L.topThick, L.tableSpan, 0.032, 3, L.smoothness);
        topMesh = markNamedPart(makeMesh('bistro_tabletop', topGeo, matTop));
        topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
        animGroup.add(topMesh);

        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableSpan + 0.018, L.topThick - 0.006, L.tableSpan + 0.018, 0.036, 3, L.smoothness));
        const trimMesh = markNamedPart(makeMesh('bistro_brass_rim', trimGeo, matBrass));
        trimMesh.position.set(0, L.tableH - L.topThick * 0.5 - 0.003, 0);
        animGroup.add(trimMesh);

        const cornerOff = L.tableSpan * 0.5 - 0.018;
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.topThick + 0.012, 0.056, 0.014, 2, 2.4));
        for (const [ci, [sx, sz]] of [[-1, -1], [1, -1], [-1, 1], [1, 1]].entries()) {
            const cap = makeMesh(`bistro_corner_cap_${ci}`, capGeo, matBrass);
            cap.position.set(sx * cornerOff, L.tableH - L.topThick * 0.5, sz * cornerOff);
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    const inlayGeo = makeLatheProfile([
        [0, L.tableH + 0.0005],
        [0.052, L.tableH + 0.0005],
        [0.048, L.tableH + 0.0045],
        [0, L.tableH + 0.0045]
    ], 16);
    const inlayMesh = makeMesh('bistro_center_inlay', inlayGeo, matBrass);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const spiderY = topBotY - 0.018;
    const spiderGeo = makeLatheProfile([
        [0, spiderY - 0.014],
        [0.095, spiderY - 0.014],
        [0.112, spiderY],
        [0.112, topBotY + 0.012],
        [0, topBotY + 0.012]
    ], 16);
    const spiderMesh = markNamedPart(makeMesh('bistro_spider_plate', spiderGeo, matIron));
    animGroup.add(spiderMesh);
    spiderGeo.dispose();

    const armSpan = L.rTop * 0.62;
    const boltGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.012], [0.007, 0.016], [0, 0.016]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const ax = Math.cos(ang) * armSpan;
        const az = Math.sin(ang) * armSpan;
        makeStrutBetween(
            `bistro_spider_arm_${i}`,
            [Math.cos(ang) * 0.06, spiderY - 0.006, Math.sin(ang) * 0.06],
            [ax, topBotY - 0.006, az],
            [0.016, 0.012],
            matIron,
            { parent: animGroup, embed: 0.014 }
        );
        const bolt = makeMesh(`bistro_spider_bolt_${i}`, boltGeo, matBrass);
        bolt.position.set(ax * 0.86, topBotY - 0.020, az * 0.86);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hookGeo = makeTaperedTube([
            [sgn * 0.085, topBotY + 0.006, 0],
            [sgn * 0.115, topBotY - 0.026, 0],
            [sgn * 0.132, topBotY - 0.052, 0],
            [sgn * 0.106, topBotY - 0.060, 0],
            [sgn * 0.092, topBotY - 0.044, 0]
        ], [0.008, 0.007, 0.0065, 0.006, 0.005], 12, 8);
        const hook = makeMesh(`bistro_bag_hook_${tag}`, hookGeo, matBrass);
        animGroup.add(hook);
    }

    const colGeo = makeLatheProfile([
        [0, 0.18],
        [0.062, 0.18],
        [0.056, 0.25],
        [L.rColumn * 1.12, 0.34],
        [L.rColumn, 0.48],
        [L.rColumn * 0.92, 0.60],
        [0.056, 0.65],
        [0.068, topBotY + 0.012],
        [0, topBotY + 0.012]
    ], 16);
    const colMesh = markNamedPart(makeMesh('bistro_pedestal_column', colGeo, matIron));
    animGroup.add(colMesh);
    colGeo.dispose();

    const ringGeo = makeLatheProfile([
        [L.rColumn * 0.88, 0.435],
        [L.rColumn * 1.38, 0.445],
        [L.rColumn * 1.44, 0.465],
        [L.rColumn * 1.38, 0.485],
        [L.rColumn * 0.88, 0.495],
        [L.rColumn * 0.88, 0.435]
    ], 18);
    const ringMesh = markNamedPart(makeMesh('bistro_column_ring', bakeConvexEdgeHighlight(ringGeo), matBrass));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const rx = Math.cos(ang) * (L.rColumn * 0.96);
        const rz = Math.sin(ang) * (L.rColumn * 0.96);
        makeStrutBetween(
            `bistro_column_rib_${i}`,
            [rx * 1.12, 0.26, rz * 1.12],
            [rx * 0.94, 0.64, rz * 0.94],
            [0.010, 0.008],
            matIron,
            { parent: animGroup, embed: 0.010 }
        );
    }

    const urnGeo = makeLatheProfile([
        [0, 0.095],
        [0.054, 0.095],
        [0.088, 0.145],
        [0.094, 0.195],
        [0.072, 0.245],
        [0.054, 0.285],
        [0, 0.285]
    ], 18);
    const urnMesh = markNamedPart(makeMesh('bistro_urn_base', urnGeo, matIron));
    animGroup.add(urnMesh);
    urnGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0.048],
        [0.018, 0.056],
        [0.032, 0.078],
        [0.044, 0.112],
        [0, 0.112]
    ], 12);
    const finialMesh = makeMesh('bistro_base_finial', finialGeo, matBrass);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.034, 0],
        [0.038, 0.012],
        [0.028, 0.028],
        [0.020, 0.036],
        [0, 0.036]
    ], 12);
    for (let i = 0; i < L.legCount; i++) {
        const ang = (i * Math.PI * 2) / L.legCount + (L.legCount === 3 ? Math.PI / 6 : Math.PI / 4);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);

        const legPts = [
            [cx * 0.055, 0.205, cz * 0.055],
            [cx * (L.rFoot * 0.42), 0.185, cz * (L.rFoot * 0.42)],
            [cx * (L.rFoot * 0.78), 0.115, cz * (L.rFoot * 0.78)],
            [cx * (L.rFoot * 0.96), 0.048, cz * (L.rFoot * 0.96)],
            [cx * L.rFoot, 0.022, cz * L.rFoot]
        ];
        const legGeo = makeTaperedTube(legPts, [0.024, 0.022, 0.019, 0.016, 0.015], 16, 8, {
            profile: 'rect',
            aspect: 1.25,
            normalHint: [0, 1, 0]
        });
        const legMesh = markNamedPart(makeMesh(`bistro_leg_${i}`, legGeo, matIron));
        animGroup.add(legMesh);

        const scrollPts = [
            [cx * (L.rFoot * 0.62), 0.118, cz * (L.rFoot * 0.62)],
            [cx * (L.rFoot * 0.42), 0.215, cz * (L.rFoot * 0.42)],
            [cx * (L.rFoot * 0.26), 0.295, cz * (L.rFoot * 0.26)],
            [cx * 0.042, 0.345, cz * 0.042]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.011, 0.010, 0.009, 0.010], 12, 8);
        const scrollMesh = makeMesh(`bistro_leg_scroll_${i}`, scrollGeo, matIron);
        animGroup.add(scrollMesh);

        const pad = markNamedPart(makeMesh(`bistro_foot_pad_${i}`, footPadGeo, matBrass));
        pad.position.set(cx * L.rFoot, 0, cz * L.rFoot);
        animGroup.add(pad);
    }
    footPadGeo.dispose();

    if (hasCafeSet) {
        const lanX = -L.rTop * 0.38;
        const lanZ = -L.rTop * 0.30;
        const lanBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern, 0],
            [L.rLantern * 0.94, 0.018],
            [L.rLantern * 0.72, 0.028],
            [0, 0.028]
        ], 14);
        const lanBase = markNamedPart(makeMesh('bistro_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, L.tableH, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0.022],
            [L.rLantern * 0.68, 0.022],
            [L.rLantern * 0.76, 0.085],
            [L.rLantern * 0.64, 0.145],
            [0, 0.145]
        ], 14);
        const lanGlass = makeMesh('bistro_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, L.tableH, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCoreGeo = makeLatheProfile([
            [0, 0.026],
            [0.016, 0.026],
            [0.018, 0.068],
            [0.012, 0.098],
            [0, 0.114]
        ], 10);
        const lanCore = markNamedPart(makeMesh('bistro_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, L.tableH, lanZ);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0.140],
            [L.rLantern * 0.88, 0.140],
            [L.rLantern * 0.94, 0.152],
            [L.rLantern * 0.50, 0.180],
            [0.016, 0.194],
            [0, 0.194]
        ], 14);
        const lanCap = makeMesh('bistro_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, L.tableH, lanZ);
        animGroup.add(lanCap);
        lanCapGeo.dispose();

        const bailGeo = makeTaperedTube([
            [lanX - L.rLantern * 0.78, L.tableH + 0.148, lanZ],
            [lanX - L.rLantern * 0.82, L.tableH + 0.215, lanZ],
            [lanX, L.tableH + 0.242, lanZ],
            [lanX + L.rLantern * 0.82, L.tableH + 0.215, lanZ],
            [lanX + L.rLantern * 0.78, L.tableH + 0.148, lanZ]
        ], 0.0045, 14, 6);
        animGroup.add(makeMesh('bistro_lantern_bail', bailGeo, matBrass));

        const cupX = L.rTop * 0.36;
        const cupZ = L.rTop * 0.28;
        const cupYaw = (rand() - 0.5) * 0.55;
        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rSaucer * 0.60, 0],
            [L.rSaucer, 0.014],
            [L.rSaucer * 0.94, 0.018],
            [L.rSaucer * 0.52, 0.008],
            [0, 0.008]
        ], 16);
        const saucer = markNamedPart(makeMesh('bistro_saucer', saucerGeo, matCream));
        saucer.position.set(cupX, L.tableH, cupZ);
        animGroup.add(saucer);
        saucerGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0.006],
            [L.rCup * 0.68, 0.006],
            [L.rCup * 0.92, 0.032],
            [L.rCup, 0.068],
            [L.rCup * 0.84, 0.068],
            [L.rCup * 0.78, 0.056],
            [0, 0.056]
        ], 16);
        const cup = markNamedPart(makeMesh('bistro_cup', cupGeo, matCream));
        cup.position.set(cupX, L.tableH, cupZ);
        cup.rotation.y = cupYaw;
        animGroup.add(cup);
        cupGeo.dispose();

        const coffeeGeo = makeLatheProfile([
            [0, 0.054],
            [L.rCup * 0.80, 0.054],
            [L.rCup * 0.80, 0.059],
            [0, 0.059]
        ], 14);
        const coffee = makeMesh('bistro_coffee_crema', coffeeGeo, matCoffee);
        coffee.position.set(cupX, L.tableH, cupZ);
        animGroup.add(coffee);
        coffeeGeo.dispose();

        const handleGeo = makeTaperedTube([
            [L.rCup * 0.86, 0.056, 0],
            [L.rCup * 1.44, 0.052, 0],
            [L.rCup * 1.42, 0.026, 0],
            [L.rCup * 0.76, 0.022, 0]
        ], 0.0055, 10, 6);
        const cupHandle = makeMesh('bistro_cup_handle', handleGeo, matCream);
        cupHandle.position.set(cupX, L.tableH, cupZ);
        cupHandle.rotation.y = cupYaw;
        animGroup.add(cupHandle);

        makeStrutBetween(
            'bistro_spoon',
            [cupX - 0.048, L.tableH + 0.015, cupZ + 0.034],
            [cupX + 0.052, L.tableH + 0.015, cupZ + 0.046],
            [0.0035, 0.006],
            matBrass,
            { parent: animGroup, embed: 0.002 }
        );

        const napkin = makeMesh('bistro_napkin', makeRoundedBox(0.11, 0.008, 0.085, 0.003, 1, 2.4), matFabric);
        napkin.position.set(cupX + 0.095, L.tableH + 0.004, cupZ - 0.045);
        napkin.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
        animGroup.add(napkin);

        const menuX = L.rTop * 0.22;
        const menuZ = -L.rTop * 0.34;
        const menuYaw = -0.28;
        const menuTilt = -0.22;
        const menuFrame = markNamedPart(makeMesh(
            'bistro_menu_frame',
            makeRecessedPanel(L.menuW, L.menuH, 0.018, 0.014, 0.007, 0.004, { face: '+z' }),
            matWood
        ));
        menuFrame.position.set(menuX, L.tableH + L.menuH * 0.48, menuZ);
        menuFrame.rotation.set(menuTilt, menuYaw, 0);
        animGroup.add(menuFrame);

        mountSurfaceDecal(
            'bistro_menu_decal',
            menuFrame,
            matMenuDecal,
            [L.menuW - 0.030, L.menuH - 0.030],
            { face: '+z', insideRecess: true, recessDepth: 0.007, surfaceOffset: 0.003 }
        );

        const rearDirX = -Math.sin(menuYaw);
        const rearDirZ = -Math.cos(menuYaw);
        makeStrutBetween(
            'bistro_menu_stand',
            [menuX + rearDirX * 0.016, L.tableH + L.menuH * 0.62, menuZ + rearDirZ * 0.016],
            [menuX + rearDirX * 0.095, L.tableH + 0.002, menuZ + rearDirZ * 0.095],
            [0.008, 0.007],
            matWood,
            { parent: animGroup, embed: 0.008 }
        );
        const menuClasp = makeMesh('bistro_menu_clasp', makeRoundedBox(0.032, 0.016, 0.014, 0.004, 1, 2.4), matBrass);
        menuClasp.position.set(menuX + rearDirX * 0.014, L.tableH + L.menuH * 0.66, menuZ + rearDirZ * 0.014);
        menuClasp.rotation.y = menuYaw;
        animGroup.add(menuClasp);
    }

    if (hasParasol) {
        const gromGeo = makeLatheProfile([
            [0.024, L.tableH - 0.004],
            [0.044, L.tableH - 0.004],
            [0.044, L.tableH + 0.012],
            [0.024, L.tableH + 0.012],
            [0.024, L.tableH - 0.004]
        ], 16);
        animGroup.add(makeMesh('bistro_grommet_ring', gromGeo, matBrass));
        gromGeo.dispose();

        const poleGeo = makeLatheProfile([
            [0, 0.24],
            [0.024, 0.24],
            [0.024, L.tableH + 0.02],
            [0.022, L.parasolH - 0.04],
            [0, L.parasolH - 0.04]
        ], 12);
        const poleMesh = markNamedPart(makeMesh('bistro_parasol_pole', poleGeo, matWood));
        animGroup.add(poleMesh);
        poleGeo.dispose();

        const runnerGeo = makeLatheProfile([
            [0.022, 1.62],
            [0.040, 1.63],
            [0.042, 1.68],
            [0.036, 1.71],
            [0.022, 1.71],
            [0.022, 1.62]
        ], 12);
        animGroup.add(makeMesh('bistro_parasol_runner', runnerGeo, matBrass));
        runnerGeo.dispose();

        const canopyGeo = makeLatheProfile([
            [0, L.parasolH - 0.02],
            [L.rCanopy * 0.34, L.parasolH - 0.09],
            [L.rCanopy * 0.72, L.parasolEaveY + 0.14],
            [L.rCanopy, L.parasolEaveY],
            [L.rCanopy - 0.022, L.parasolEaveY - 0.012],
            [L.rCanopy * 0.70, L.parasolEaveY + 0.115],
            [L.rCanopy * 0.32, L.parasolH - 0.115],
            [0, L.parasolH - 0.05]
        ], 8);
        const canopyMesh = markNamedPart(makeMesh('bistro_parasol_canopy', canopyGeo, matFabric));
        animGroup.add(canopyMesh);
        canopyGeo.dispose();

        const valIn = L.rCanopy + 0.006;
        const valOut = L.rCanopy + 0.018;
        const valGeo = makeLatheProfile([
            [valIn, L.parasolEaveY - 0.115],
            [valOut, L.parasolEaveY - 0.115],
            [valOut, L.parasolEaveY + 0.014],
            [valIn, L.parasolEaveY + 0.014],
            [valIn, L.parasolEaveY - 0.115]
        ], 8);
        const valMesh = markNamedPart(makeMesh('bistro_parasol_valance', valGeo, matCream));
        animGroup.add(valMesh);
        valGeo.dispose();

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI * 2) / 8;
            const ex = Math.cos(ang) * (L.rCanopy * 0.94);
            const ez = Math.sin(ang) * (L.rCanopy * 0.94);
            makeStrutBetween(
                `bistro_parasol_rib_${i}`,
                [Math.cos(ang) * 0.032, 1.66, Math.sin(ang) * 0.032],
                [ex, L.parasolEaveY + 0.02, ez],
                [0.008, 0.006],
                matWood,
                { parent: animGroup, embed: 0.010 }
            );
        }

        const pFinGeo = makeLatheProfile([
            [0, L.parasolH - 0.04],
            [0.034, L.parasolH - 0.04],
            [0.026, L.parasolH + 0.02],
            [0.032, L.parasolH + 0.05],
            [0.014, L.parasolH + 0.09],
            [0, L.parasolH + 0.11]
        ], 12);
        animGroup.add(makeMesh('bistro_parasol_finial', pFinGeo, matBrass));
        pFinGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.rTop * 0.42, L.tableH, L.rTop * 0.30], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([topMesh], { name: 'col_bistro_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_bistro_base',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.tableH - L.topThick) * 0.5, 0],
        radius: L.rFoot * 0.65,
        height: L.tableH - L.topThick,
        axis: 'y',
        layer: 'prop'
    });
    if (hasParasol) {
        addCollider({
            name: 'col_bistro_parasol',
            type: 'box',
            parentNode: animGroup,
            center: [0, (L.parasolEaveY + L.parasolH) * 0.5, 0],
            halfExtents: [L.rCanopy, (L.parasolH - L.parasolEaveY) * 0.5 + 0.06, L.rCanopy],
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
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}