// Asset: treasure_chart | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Nautical pirate treasure chart on a brass-bound oak board with twin scroll rollers, 512px map decal, wax seal & navigation tools.

export const meta = {
    id: 'treasure_chart',
    name: 'Nautical Treasure Chart',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_item', 'readable_chart'],
    sceneTags: ['treasure', 'chart', 'map', 'scroll', 'pirate', 'loot', 'pickup', 'nautical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        chartTheme: { type: 'select', group: 'style', default: 'crimson_cove', options: ['crimson_cove', 'royal_armada', 'arcane_reef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chartWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        hasNavTools: { type: 'boolean', group: 'structure', default: true },
        hasWaxSeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Captain Crimson Chart',
            values: { chartTheme: 'crimson_cove', accentColor: '', chartWidth: 0.56, hasNavTools: true, hasWaxSeal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Scroll',
            values: { chartTheme: 'royal_armada', accentColor: '', chartWidth: 0.44, hasNavTools: false, hasWaxSeal: true, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Admiral Atlas',
            values: { chartTheme: 'crimson_cove', accentColor: '', chartWidth: 0.68, hasNavTools: true, hasWaxSeal: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Phantom Starlight Chart',
            values: { chartTheme: 'arcane_reef', accentColor: '#00E5FF', chartWidth: 0.56, hasNavTools: true, hasWaxSeal: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Navigator Folio',
            values: { chartTheme: 'royal_armada', accentColor: '#FF9E2C', chartWidth: 0.52, hasNavTools: false, hasWaxSeal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['stylized_treasure_chest', 'brass_pirate_compass', 'golden_elixir_flask', 'captain_cutlass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const chartTheme = pick(options.chartTheme, ['crimson_cove', 'royal_armada', 'arcane_reef'], 'crimson_cove');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chartWidth = clamp(options.chartWidth, 0.44, 0.68, 0.56);
    const hasNavTools = options.hasNavTools !== undefined ? Boolean(options.hasNavTools) : true;
    const hasWaxSeal = options.hasWaxSeal !== undefined ? Boolean(options.hasWaxSeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ chartTheme, accentColor, chartWidth, hasNavTools, hasWaxSeal, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: chartTheme === 'arcane_reef' ? 'epic' : 'rare'
    });

    const PALETTES = {
        crimson_cove: {
            wood: '#6E4726', woodTrim: '#4E3119', paper: '#F2E2BE', leather: '#5A3A22',
            brass: '#D4A24C', wax: '#B8293D', ribbon: '#9E2235', gem: '#FF3B6B', ink: '#3B2514'
        },
        royal_armada: {
            wood: '#5A3B24', woodTrim: '#3D2718', paper: '#F4EAD2', leather: '#473120',
            brass: '#DEC06A', wax: '#2F6FD6', ribbon: '#224F9E', gem: '#FF9E2C', ink: '#1E2D40'
        },
        arcane_reef: {
            wood: '#46384B', woodTrim: '#2E2536', paper: '#E6E2D0', leather: '#3B2F40',
            brass: '#C9A86B', wax: '#7A3BB8', ribbon: '#59268C', gem: '#00E5FF', ink: '#1C2E3A'
        }
    };
    const pal = PALETTES[chartTheme] || PALETTES.crimson_cove;
    const gemHex = resolveHex(accentColor, pal.gem);

    const boardW = chartWidth * S;
    const boardD = 0.42 * S;
    const boardH = 0.032 * S;
    const paperW = boardW * 0.72;
    const paperD = boardD * 0.82;
    const paperH = 0.008 * S;
    const rRoll = 0.028 * S;
    const rSpindle = 0.014 * S;

    const L = strictLayout({
        S, boardW, boardD, boardH, paperW, paperD, paperH,
        topY: boardH + paperH,
        rRoll, rSpindle,
        rollX: paperW * 0.5 + rRoll * 0.55,
        rollLen: paperD * 1.02,
        spindleLen: paperD * 1.18,
        rCompass: 0.040 * S,
        compassX: -paperW * 0.28,
        compassZ: paperD * 0.26,
        rSpy: 0.018 * S,
        spyLen: 0.145 * S,
        spyX: -paperW * 0.19,
        spyZ: -paperD * 0.27,
        rSeal: 0.032 * S,
        sealX: paperW * 0.28,
        sealZ: paperD * 0.26,
        rPin: 0.017 * S,
        pinX: paperW * 0.24,
        pinZ: -paperD * 0.14,
        rCoin: 0.017 * S,
        coinX: paperW * 0.09,
        coinZ: -paperD * 0.30
    });

    const matWood = makeMat('mat_chart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodTrim = makeMat('mat_chart_wood_trim', 'wood_natural', {
        color: pal.woodTrim, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matPaper = makeMat('mat_chart_parchment', 'cloth_accent', {
        color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_chart_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_chart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_chart_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWax = makeMat('mat_chart_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_chart_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_chart_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matGem = makeMat('mat_chart_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('mat_chart_map_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.paper;
        ctx.fillRect(0, 0, w, h);

        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.15, w * 0.5, h * 0.5, w * 0.65);
        grad.addColorStop(0, 'rgba(255, 248, 224, 0.25)');
        grad.addColorStop(1, 'rgba(138, 94, 46, 0.36)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.strokeStyle = 'rgba(70, 48, 26, 0.22)';
        ctx.lineWidth = 1.2;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            const gy = (h / 6) * i;
            ctx.beginPath(); ctx.moveTo(gx, 28); ctx.lineTo(gx, h - 28); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(28, gy); ctx.lineTo(w - 28, gy); ctx.stroke();
        }

        ctx.fillStyle = 'rgba(176, 146, 98, 0.55)';
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.62);
        ctx.bezierCurveTo(w * 0.22, h * 0.42, w * 0.34, h * 0.22, w * 0.58, h * 0.20);
        ctx.bezierCurveTo(w * 0.80, h * 0.18, w * 0.86, h * 0.38, w * 0.78, h * 0.56);
        ctx.bezierCurveTo(w * 0.70, h * 0.72, w * 0.48, h * 0.76, w * 0.30, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(60, 40, 22, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.ellipse(w * 0.55, h * 0.46, w * 0.31, h * 0.29, -0.15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2.5;
        for (const [mx, my, ms] of [[0.48, 0.38, 18], [0.56, 0.34, 22], [0.64, 0.40, 16]]) {
            ctx.beginPath();
            ctx.moveTo(w * mx - ms, h * my + ms * 0.7);
            ctx.lineTo(w * mx, h * my - ms * 0.6);
            ctx.lineTo(w * mx + ms, h * my + ms * 0.7);
            ctx.stroke();
        }

        ctx.strokeStyle = pal.wax;
        ctx.lineWidth = 4.5;
        ctx.setLineDash([12, 9]);
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.64);
        ctx.quadraticCurveTo(w * 0.44, h * 0.52, w * 0.52, h * 0.54);
        ctx.quadraticCurveTo(w * 0.66, h * 0.56, w * 0.72, h * 0.36);
        ctx.stroke();
        ctx.setLineDash([]);

        const tx = w * 0.73;
        const ty = h * 0.34;
        ctx.strokeStyle = '#C92A3E';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx - 18, ty - 18); ctx.lineTo(tx + 18, ty + 18);
        ctx.moveTo(tx + 18, ty - 18); ctx.lineTo(tx - 18, ty + 18);
        ctx.stroke();

        ctx.save();
        ctx.translate(w * 0.17, h * 0.75);
        drawCivilizationMotif(ctx, 110, 110, 'maritime_compass', {
            bgColor: pal.paper, primaryColor: pal.ink, accentColor: pal.wax, transparentBg: true
        });
        ctx.restore();

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 22px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISLA DORADA', w * 0.50, h * 0.87, w * 0.50);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    const matCompassDial = makeCanvasDecal('mat_compass_dial', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#FFF6E5', primaryColor: '#2B2218', accentColor: pal.wax, transparentBg: false
        });
        ctx.fillStyle = '#2B2218';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('N', w * 0.5, 30, 32);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05,
        nightEmissive: gemHex, nightEmissiveIntensity: nightMode ? 0.55 : 0.0, nightUseAccent: true
    });

    const matSealCrest = makeCanvasDecal('mat_seal_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.wax;
        ctx.fillRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.wax, primaryColor: '#F6D992', accentColor: '#FFF6E5', transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.chartTheme] || PALETTES.crimson_cove;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chart_wood) matByName.mat_chart_wood.color.set(p.wood);
        if (matByName.mat_chart_wood_trim) matByName.mat_chart_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_chart_parchment) matByName.mat_chart_parchment.color.set(p.paper);
        if (matByName.mat_chart_leather) matByName.mat_chart_leather.color.set(p.leather);
        if (matByName.mat_chart_brass) matByName.mat_chart_brass.color.set(p.brass);
        if (matByName.mat_chart_wax) matByName.mat_chart_wax.color.set(p.wax);
        if (matByName.mat_chart_ribbon) matByName.mat_chart_ribbon.color.set(p.ribbon);
        if (matByName.mat_chart_gem) {
            matByName.mat_chart_gem.color.set(g);
            setDayEmissive(matByName.mat_chart_gem, g, 0.28);
            setNightEmissive(matByName.mat_chart_gem, g, 1.35);
        }
        if (matByName.mat_compass_dial) {
            setNightEmissive(matByName.mat_compass_dial, g, 0.55);
        }
    });

    // Primary: Brass-bound nautical chart backing board
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('chart_backing_board', boardGeo, matWood));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.022 * S, 0.010 * S, L.boardD - 0.022 * S, 0.005 * S, 2, 2.2));
    const frameMesh = makeMesh('chart_frame_trim', frameGeo, matWoodTrim);
    frameMesh.position.set(0, L.boardH - 0.002 * S, 0);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // 4 chunky brass corner brackets + dome rivets
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardH + 0.006 * S, 0.056 * S, 0.008 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const cornerSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [idx, [sx, sz]] of cornerSigns.entries()) {
        const cx = sx * (L.boardW * 0.5 - 0.022 * S);
        const cz = sz * (L.boardD * 0.5 - 0.022 * S);
        const corner = makeMesh(`chart_corner_${idx + 1}`, cornerGeo, matBrass);
        corner.position.set(cx, (L.boardH + 0.006 * S) * 0.5, cz);
        animGroup.add(corner);

        for (const [ri, [rx, rz]] of [[0.014, -0.014], [-0.014, 0.014]].entries()) {
            const riv = makeMesh(`chart_corner_rivet_${idx + 1}_${ri + 1}`, rivetGeo, matDarkIron);
            riv.position.set(cx + sx * rx * S, L.boardH + 0.006 * S, cz + sz * rz * S);
            animGroup.add(riv);
        }
    }
    cornerGeo.dispose();
    rivetGeo.dispose();

    // Backside detail (back_34 polish): rear brass handle, anchor lugs & engraved nameplate
    const handlePts = [
        [-0.068 * S, L.boardH * 0.52, -L.boardD * 0.5 + 0.008 * S],
        [-0.064 * S, L.boardH * 0.52, -L.boardD * 0.5 - 0.032 * S],
        [0, L.boardH * 0.52, -L.boardD * 0.5 - 0.042 * S],
        [0.064 * S, L.boardH * 0.52, -L.boardD * 0.5 - 0.032 * S],
        [0.068 * S, L.boardH * 0.52, -L.boardD * 0.5 + 0.008 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.007 * S, 12, 8);
    animGroup.add(makeMesh('chart_rear_handle', handleGeo, matBrass));
    handleGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.2));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const lug = makeMesh(`chart_rear_lug_${side}`, lugGeo, matDarkIron);
        lug.position.set(sx * 0.068 * S, L.boardH * 0.52, -L.boardD * 0.5 - 0.002 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.2));
    const plaqueMesh = makeMesh('chart_rear_plaque', plaqueGeo, matBrass);
    plaqueMesh.position.set(0, L.boardH * 0.52, L.boardD * 0.5 + 0.001 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    // Primary Parchment Sheet + 512px Treasure Map Decal
    const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.003 * S, 2, 2.2);
    const parchmentMesh = markNamedPart(makeMesh('chart_parchment_sheet', paperGeo, matPaper));
    parchmentMesh.position.set(0, L.boardH + L.paperH * 0.5 - 0.001 * S, 0);
    animGroup.add(parchmentMesh);
    paperGeo.dispose();

    mountSurfaceDecal('decal_treasure_map', parchmentMesh, matMapDecal, [L.paperW * 0.94, L.paperD * 0.94], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Twin Scroll Rollers (left & right), dark-wood spindles, brass finials & leather tie straps
    const halfRoll = L.rollLen * 0.5;
    const rollGeo = makeLatheProfile([
        [0, -halfRoll], [L.rRoll * 0.92, -halfRoll], [L.rRoll, -halfRoll + 0.012 * S],
        [L.rRoll * 0.98, 0], [L.rRoll, halfRoll - 0.012 * S],
        [L.rRoll * 0.92, halfRoll], [0, halfRoll]
    ], 16);
    const coreGeo = makeLatheProfile([
        [0, -halfRoll - 0.004 * S], [L.rRoll * 0.62, -halfRoll - 0.004 * S],
        [L.rRoll * 0.62, halfRoll + 0.004 * S], [0, halfRoll + 0.004 * S]
    ], 12);
    const halfSpindle = L.spindleLen * 0.5;
    const spindleGeo = makeLatheProfile([
        [0, -halfSpindle], [L.rSpindle, -halfSpindle], [L.rSpindle, halfSpindle], [0, halfSpindle]
    ], 12);
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpindle * 1.15, 0], [L.rSpindle * 1.48, 0.012 * S],
        [L.rSpindle * 1.25, 0.024 * S], [L.rSpindle * 1.42, 0.036 * S],
        [L.rSpindle * 0.85, 0.046 * S], [0, 0.050 * S]
    ], 14));
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.2));

    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const rx = sx * L.rollX;
        const ry = L.boardH + L.rRoll * 0.86;

        const rollMesh = markNamedPart(makeMesh(`chart_scroll_roll_${side}`, rollGeo, matPaper));
        rollMesh.rotation.x = Math.PI * 0.5;
        rollMesh.position.set(rx, ry, 0);
        animGroup.add(rollMesh);

        const coreMesh = makeMesh(`chart_scroll_core_${side}`, coreGeo, matWoodTrim);
        coreMesh.rotation.x = Math.PI * 0.5;
        coreMesh.position.set(rx, ry, 0);
        animGroup.add(coreMesh);

        const spindleMesh = makeMesh(`chart_scroll_spindle_${side}`, spindleGeo, matWood);
        spindleMesh.rotation.x = Math.PI * 0.5;
        spindleMesh.position.set(rx, ry, 0);
        animGroup.add(spindleMesh);

        for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
            const fin = makeMesh(`chart_finial_${side}_${endTag}`, finialGeo, matBrass);
            fin.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            fin.position.set(rx, ry, sz * (halfSpindle - 0.005 * S));
            animGroup.add(fin);
        }

        const strapPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const rBand = L.rRoll + 0.0035 * S;
            strapPts.push([rx + Math.cos(ang) * rBand, ry + Math.sin(ang) * rBand, 0]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.0055 * S, 14, 6, { profile: 'strap', closed: true });
        animGroup.add(makeMesh(`chart_leather_strap_${side}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckle = makeMesh(`chart_strap_buckle_${side}`, buckleGeo, matBrass);
        buckle.position.set(rx, ry + L.rRoll + 0.003 * S, 0);
        animGroup.add(buckle);
    }
    rollGeo.dispose();
    coreGeo.dispose();
    spindleGeo.dispose();
    finialGeo.dispose();
    buckleGeo.dispose();

    // Structure Knob 1: Wax Seal Medallion, Silk Ribbons & Glowing Ruby Treasure Marker (core_pivot)
    if (hasWaxSeal) {
        const waxGeo = makeLatheProfile([
            [0, 0], [L.rSeal * 1.06, 0], [L.rSeal * 1.02, 0.006 * S],
            [L.rSeal * 0.90, 0.011 * S], [L.rSeal * 0.78, 0.009 * S], [0, 0.009 * S]
        ], 16);
        const waxMesh = markNamedPart(makeMesh('chart_wax_seal', waxGeo, matWax));
        waxMesh.position.set(L.sealX, L.topY - 0.002 * S, L.sealZ);
        animGroup.add(waxMesh);
        waxGeo.dispose();

        mountSurfaceDecal('decal_wax_crest', waxMesh, matSealCrest, [L.rSeal * 1.48, L.rSeal * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const rib1Pts = [
            [L.sealX - 0.010 * S, L.topY + 0.002 * S, L.sealZ + 0.006 * S],
            [L.sealX - 0.028 * S, L.topY + 0.003 * S, L.sealZ + 0.032 * S],
            [L.sealX - 0.042 * S, L.topY + 0.002 * S, L.sealZ + 0.056 * S]
        ];
        const rib2Pts = [
            [L.sealX + 0.008 * S, L.topY + 0.002 * S, L.sealZ + 0.008 * S],
            [L.sealX + 0.016 * S, L.topY + 0.003 * S, L.sealZ + 0.034 * S],
            [L.sealX + 0.026 * S, L.topY + 0.002 * S, L.sealZ + 0.054 * S]
        ];
        const rib1Geo = makeTaperedTube(rib1Pts, [0.007 * S, 0.008 * S, 0.006 * S], 8, 6, { profile: 'ribbon', normalHint: [0, 1, 0] });
        const rib2Geo = makeTaperedTube(rib2Pts, [0.007 * S, 0.008 * S, 0.006 * S], 8, 6, { profile: 'ribbon', normalHint: [0, 1, 0] });
        animGroup.add(makeMesh('chart_seal_ribbon_1', rib1Geo, matRibbon));
        animGroup.add(makeMesh('chart_seal_ribbon_2', rib2Geo, matRibbon));
        rib1Geo.dispose();
        rib2Geo.dispose();

        const pinBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.002 * S], [L.rPin * 0.95, -0.002 * S], [L.rPin * 0.65, 0.014 * S],
            [L.rPin * 0.80, 0.022 * S], [0, 0.022 * S]
        ], 12));
        const pinBase = makeMesh('chart_pin_ferrule', pinBaseGeo, matBrass);
        pinBase.position.set(L.pinX, L.topY, L.pinZ);
        animGroup.add(pinBase);
        pinBaseGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.pinX, L.topY + 0.042 * S, L.pinZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
        });
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPin * 0.92, 0)));
        gemGeo.scale(1.0, 1.35, 1.0);
        const gemMesh = markNamedPart(makeMesh('chart_treasure_gem', gemGeo, matGem, false));
        corePivot.add(gemMesh);
        gemGeo.dispose();
    }

    // Structure Knob 2: Navigation Tools (Brass Pocket Compass, Spyglass & Gold Doubloons)
    if (hasNavTools) {
        const compCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCompass * 0.94, 0], [L.rCompass, 0.008 * S],
            [L.rCompass, 0.020 * S], [L.rCompass * 0.88, 0.024 * S], [0, 0.024 * S]
        ], 18));
        const compMesh = markNamedPart(makeMesh('compass_case', compCaseGeo, matBrass));
        compMesh.position.set(L.compassX, L.topY - 0.002 * S, L.compassZ);
        animGroup.add(compMesh);
        compCaseGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCompass * 0.80, 0.022 * S], [L.rCompass * 0.98, 0.022 * S],
            [L.rCompass * 0.98, 0.030 * S], [L.rCompass * 0.80, 0.030 * S]
        ], 18));
        const bezelMesh = makeMesh('compass_bezel', bezelGeo, matDarkIron);
        bezelMesh.position.set(L.compassX, L.topY - 0.002 * S, L.compassZ);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        mountSurfaceDecal('decal_compass_dial', compMesh, matCompassDial, [L.rCompass * 1.54, L.rCompass * 1.54], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const needleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, 0.004 * S, L.rCompass * 1.15, 0.0015 * S, 1, 2.2));
        const needleMesh = makeMesh('compass_needle', needleGeo, matWax);
        needleMesh.position.set(L.compassX, L.topY + 0.025 * S, L.compassZ);
        needleMesh.rotation.y = 0.42;
        animGroup.add(needleMesh);
        needleGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0.027 * S], [L.rCompass * 0.80, 0.027 * S],
            [L.rCompass * 0.78, 0.033 * S], [0, 0.036 * S]
        ], 16);
        const lensMesh = makeMesh('compass_dome_glass', lensGeo, matGlass, false);
        lensMesh.position.set(L.compassX, L.topY - 0.002 * S, L.compassZ);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const ringPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([
                L.compassX + Math.cos(a) * 0.011 * S,
                L.topY + 0.012 * S,
                L.compassZ - L.rCompass - 0.008 * S + Math.sin(a) * 0.011 * S
            ]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.003 * S, 12, 6, { closed: true });
        animGroup.add(makeMesh('compass_lanyard_ring', ringGeo, matBrass));
        ringGeo.dispose();

        // Leather-wrapped brass spyglass resting cleanly in upper-left parchment zone
        const spyGroup = new THREE.Group();
        spyGroup.name = 'spyglass_assembly';
        spyGroup.position.set(L.spyX, L.topY + L.rSpy * 0.92, L.spyZ);
        spyGroup.rotation.y = 0.22;
        animGroup.add(spyGroup);

        const spyBodyGeo = makeLatheProfile([
            [0, -L.spyLen * 0.50], [L.rSpy * 0.65, -L.spyLen * 0.50], [L.rSpy * 0.74, -L.spyLen * 0.16],
            [L.rSpy * 0.88, -L.spyLen * 0.14], [L.rSpy * 0.96, L.spyLen * 0.34],
            [L.rSpy * 1.10, L.spyLen * 0.36], [L.rSpy * 1.10, L.spyLen * 0.50], [0, L.spyLen * 0.50]
        ], 14);
        const spyBody = markNamedPart(makeMesh('spyglass_brass_tube', spyBodyGeo, matBrass));
        spyBody.rotation.z = -Math.PI * 0.5;
        spyGroup.add(spyBody);
        spyBodyGeo.dispose();

        const spyGripGeo = makeLatheProfile([
            [0, -L.spyLen * 0.12], [L.rSpy * 0.95, -L.spyLen * 0.12],
            [L.rSpy * 1.02, L.spyLen * 0.30], [0, L.spyLen * 0.30]
        ], 14);
        const spyGrip = makeMesh('spyglass_leather_wrap', spyGripGeo, matLeather);
        spyGrip.rotation.z = -Math.PI * 0.5;
        spyGroup.add(spyGrip);
        spyGripGeo.dispose();

        const spyLensGeo = makeLatheProfile([
            [0, L.spyLen * 0.48], [L.rSpy * 0.88, L.spyLen * 0.48],
            [L.rSpy * 0.82, L.spyLen * 0.53], [0, L.spyLen * 0.54]
        ], 12);
        const spyLens = makeMesh('spyglass_front_lens', spyLensGeo, matGlass, false);
        spyLens.rotation.z = -Math.PI * 0.5;
        spyGroup.add(spyLens);
        spyLensGeo.dispose();

        // 3 Stacked Gold Doubloon Coins
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin, 0], [L.rCoin, 0.0045 * S], [L.rCoin * 0.86, 0.0055 * S], [0, 0.0055 * S]
        ], 14));
        const coinOffsets = [
            [0, 0, 0, 0],
            [0.003 * S, 0.005 * S, -0.002 * S, 0.4],
            [0.024 * S, 0, 0.012 * S, -0.3]
        ];
        for (const [ci, [ox, oy, oz, rotY]] of coinOffsets.entries()) {
            const coin = makeMesh(`chart_gold_doubloon_${ci + 1}`, coinGeo, matBrass);
            coin.position.set(L.coinX + ox, L.topY - 0.001 * S + oy, L.coinZ + oz);
            coin.rotation.y = rotY + (rand() - 0.5) * 0.25;
            animGroup.add(coin);
        }
        coinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.topY + 0.03 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_treasure_chart_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}