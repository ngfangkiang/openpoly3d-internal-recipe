// Asset: wild_west_windmill | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Western Ranch Water-Pumping Windmill · Vinyl-Chibi Diorama · Rotary Mechanism Rig
// Blueprint: Tapered 4-Leg Timber Tower + 360° Yaw Turntable + Spinning Blade Rotor + Cedar Stock Tank

export const meta = {
    id: 'wild_west_windmill',
    name: 'Western Ranch Windmill',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turbine', 'wind_vane', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['windmill', 'western', 'wild_west', 'ranch', 'water_pump', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_ranch', options: ['sunbaked_ranch', 'rusty_mesa', 'prairie_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.6 },
        bladeCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasWaterTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunbaked Ranch', values: { colorway: 'sunbaked_ranch', accentColor: '', towerHeight: 6.4, bladeCount: 12, hasWaterTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'sunbaked_ranch', accentColor: '', towerHeight: 5.2, bladeCount: 8, hasWaterTank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mesa Tower', values: { colorway: 'rusty_mesa', accentColor: '', towerHeight: 7.6, bladeCount: 16, hasWaterTank: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Dusk Mill', values: { colorway: 'prairie_silver', accentColor: '#FF9E2C', towerHeight: 6.4, bladeCount: 14, hasWaterTank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Frame', values: { colorway: 'rusty_mesa', accentColor: '#D4A24C', towerHeight: 7.0, bladeCount: 10, hasWaterTank: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wild_west_water_tower', 'wild_west_saloon', 'wild_west_stagecoach', 'wild_west_cactus_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_ranch', 'rusty_mesa', 'prairie_silver'], 'sunbaked_ranch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.2, 7.6, 6.4);
    const bladeCount = clampInt(options.bladeCount, 8, 16, 12);
    const hasWaterTank = options.hasWaterTank !== undefined ? Boolean(options.hasWaterTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, bladeCount, hasWaterTank, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbaked_ranch: {
            earth: '#D5A770', stone: '#9B7C5E', wood: '#9C6B3F', woodDark: '#6A4324',
            steel: '#B4BFC8', iron: '#3E434B', paint: '#C44536', glow: '#FF9E2C'
        },
        rusty_mesa: {
            earth: '#C98A5B', stone: '#8E644C', wood: '#8A5632', woodDark: '#5B351C',
            steel: '#A78B78', iron: '#3A3533', paint: '#D48A3B', glow: '#FF8C24'
        },
        prairie_silver: {
            earth: '#CBB28A', stone: '#7F848A', wood: '#8B7B6B', woodDark: '#5B4E42',
            steel: '#C4CFD8', iron: '#343A42', paint: '#2F6F8F', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_ranch;
    const glowHex = resolveHex(accentColor, pal.glow);
    const paintHex = resolveHex(accentColor, pal.paint);

    const L = strictLayout({
        S,
        towerH: towerHeight * S,
        bladeCount,
        hasWaterTank,
        plinthW: 4.35 * S,
        plinthH: 0.26 * S,
        plinthD: 3.75 * S,
        baseHalf: 0.92 * S,
        topHalf: 0.34 * S,
        footingH: 0.34 * S,
        rWell: 0.34 * S,
        rRotor: 1.38 * S,
        rHub: 0.20 * S,
        rotorOffsetZ: 0.96 * S,
        tailLen: 1.68 * S,
        rTank: 0.64 * S,
        tankH: 0.88 * S,
        rCactus: 0.12 * S
    });

    const matEarth = makeMat('mat_wm_earth', 'stone_mineral', { color: pal.earth, roughness: 0.91, metalness: 0.02, weathering: 'subtle' });
    const matStone = makeMat('mat_wm_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matWood = makeMat('mat_wm_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_wm_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.72, metalness: 0.03 });
    const matPaint = makeMat('mat_wm_paint', 'secondary_trim', { color: paintHex, roughness: 0.44, metalness: 0.06, weathering: 'subtle' });
    const matSteel = makeMat('mat_wm_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matIron = makeMat('mat_wm_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matCactus = makeMat('mat_wm_cactus', 'organic_skin', { color: '#4E8F4A', roughness: 0.62, metalness: 0.02 });
    const matWater = makeMat('mat_wm_water', 'glass_clear', { color: '#58B6D6', roughness: 0.12, metalness: 0.12, transparent: false });
    const matGlow = makeMat('mat_wm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_ranch;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.paint);
        if (matByName.mat_wm_earth) matByName.mat_wm_earth.color.set(p.earth);
        if (matByName.mat_wm_stone) matByName.mat_wm_stone.color.set(p.stone);
        if (matByName.mat_wm_wood) matByName.mat_wm_wood.color.set(p.wood);
        if (matByName.mat_wm_wood_dark) matByName.mat_wm_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wm_steel) matByName.mat_wm_steel.color.set(p.steel);
        if (matByName.mat_wm_iron) matByName.mat_wm_iron.color.set(p.iron);
        if (matByName.mat_wm_paint) matByName.mat_wm_paint.color.set(a);
        if (matByName.mat_wm_lantern_glow) {
            matByName.mat_wm_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_wm_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_wm_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Plinth & Base Foundation ----
    const baseGroup = makeGroup('windmill_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('windmill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const innerPadH = 0.08 * S;
    const innerPad = makeMesh('windmill_inner_pad', makeRoundedBox(2.28 * S, innerPadH, 2.28 * S, 0.04 * S, 2, 2.45), matStone);
    innerPad.position.set(0, L.plinthH + innerPadH * 0.5 - 0.015 * S, 0);
    baseGroup.add(innerPad);

    const groundY = L.plinthH - 0.015 * S;
    const padTopY = groundY + innerPadH;
    const legBotY = padTopY + L.footingH - 0.04 * S;
    const towerTopY = legBotY + L.towerH;

    const evalTowerHalf = (yVal) => {
        const t = Math.max(0, Math.min(1, (yVal - legBotY) / L.towerH));
        return L.baseHalf + (L.topHalf - L.baseHalf) * t;
    };

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.footingH, 0.36 * S, 0.04 * S, 2, 2.45, 0.84));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.018 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.baseHalf;
            const fz = sz * L.baseHalf;
            const ft = makeMesh(`tower_footing_${tag}`, footingGeo, matStone);
            ft.position.set(fx, padTopY + L.footingH * 0.5 - 0.02 * S, fz);
            baseGroup.add(ft);

            const bk = makeMesh(`tower_anchor_${tag}`, bracketGeo, matIron);
            bk.position.set(fx, legBotY + 0.02 * S, fz);
            baseGroup.add(bk);
        }
    }
    footingGeo.dispose();
    bracketGeo.dispose();

    // Central Wellhead & Pump Pipe
    const wellGeo = makeLatheProfile([
        [0, 0], [L.rWell, 0], [L.rWell * 1.04, 0.14 * S], [L.rWell * 0.96, 0.30 * S],
        [L.rWell * 0.78, 0.32 * S], [L.rWell * 0.74, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(16, 10));
    const wellhead = markNamedPart(makeMesh('windmill_wellhead', wellGeo, matStone));
    wellhead.position.set(0, padTopY - 0.02 * S, 0);
    baseGroup.add(wellhead);

    const pumpHousingGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.10 * S], [0.095 * S, 0.44 * S],
        [0.125 * S, 0.48 * S], [0.08 * S, 0.56 * S], [0, 0.56 * S]
    ], lodSeg(12, 8));
    const pumpHousing = markNamedPart(makeMesh('windmill_pump_cylinder', pumpHousingGeo, matIron));
    pumpHousing.position.set(0, padTopY + 0.22 * S, 0);
    baseGroup.add(pumpHousing);

    makeStrutBetween('windmill_pump_pipe', [0, padTopY + 0.72 * S, 0], [0, towerTopY + 0.12 * S, 0], 0.042 * S, matIron, {
        parent: animGroup, embed: 0.04 * S, radialSeg: 8
    });

    // ---- 2. Tapered 4-Leg Wooden Lattice Tower ----
    const towerGroup = makeGroup('windmill_tower_group');
    animGroup.add(towerGroup);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `tower_leg_${tag}`,
                [sx * L.baseHalf, legBotY, sz * L.baseHalf],
                [sx * L.topHalf, towerTopY, sz * L.topHalf],
                [0.082 * S, 0.062 * S],
                matWood,
                { parent: towerGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    // Horizontal Girts & Diagonal X-Bracing
    const tierFracs = [0.24, 0.52, 0.78];
    const tierYs = tierFracs.map((f) => legBotY + L.towerH * f);
    for (let ti = 0; ti < tierYs.length; ti++) {
        const ty = tierYs[ti];
        const hw = evalTowerHalf(ty);
        const rGirt = 0.042 * S;
        // Offset Z-girts slightly in Y vs X-girts to avoid corner coplanar overlap
        for (const sz of [-1, 1]) {
            makeStrutBetween(`girt_t${ti + 1}_z${sz > 0 ? 'f' : 'b'}`, [-hw, ty, sz * hw], [hw, ty, sz * hw], rGirt, matWoodDark, {
                parent: towerGroup, embed: 0.025 * S, radialSeg: 6
            });
        }
        for (const sx of [-1, 1]) {
            makeStrutBetween(`girt_t${ti + 1}_x${sx > 0 ? 'l' : 'r'}`, [sx * hw, ty + 0.03 * S, -hw], [sx * hw, ty + 0.03 * S, hw], rGirt, matWoodDark, {
                parent: towerGroup, embed: 0.025 * S, radialSeg: 6
            });
        }
    }

    const bayRanges = [
        [legBotY + 0.14 * S, tierYs[0]],
        [tierYs[0], tierYs[1]],
        [tierYs[1], tierYs[2]]
    ];
    for (let bi = 0; bi < bayRanges.length; bi++) {
        const [y0, y1] = bayRanges[bi];
        const h0 = evalTowerHalf(y0);
        const h1 = evalTowerHalf(y1);
        const rBrace = 0.028 * S;
        const off = 0.018 * S;
        // Front & Back X-braces
        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`brace_b${bi + 1}_${fTag}_a`, [-h0, y0, sz * (h0 + off)], [h1, y1, sz * (h1 + off)], rBrace, matWood, {
                parent: towerGroup, embed: 0.02 * S, radialSeg: 6
            });
            makeStrutBetween(`brace_b${bi + 1}_${fTag}_b`, [h0, y0, sz * (h0 - off)], [-h1, y1, sz * (h1 - off)], rBrace, matWood, {
                parent: towerGroup, embed: 0.02 * S, radialSeg: 6
            });
        }
        // Left & Right X-braces
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`brace_b${bi + 1}_${sTag}_a`, [sx * (h0 + off), y0, -h0], [sx * (h1 + off), y1, h1], rBrace, matWood, {
                parent: towerGroup, embed: 0.02 * S, radialSeg: 6
            });
            makeStrutBetween(`brace_b${bi + 1}_${sTag}_b`, [sx * (h0 - off), y0, h0], [sx * (h1 - off), y1, -h1], rBrace, matWood, {
                parent: towerGroup, embed: 0.02 * S, radialSeg: 6
            });
        }
    }

    // Ranch Sign Plaque on Lower Front Girt
    const signY = tierYs[0];
    const signZ = evalTowerHalf(signY) + 0.06 * S;
    const signPlaque = markNamedPart(makeMesh('windmill_ranch_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.07 * S, 0.02 * S, 2, 2.5)), matWoodDark));
    signPlaque.position.set(0, signY, signZ);
    towerGroup.add(signPlaque);

    const ranchDecalMat = makeCanvasDecal('mat_wm_ranch_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: paintHex });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RED MESA', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('windmill_ranch_emblem', signPlaque, ranchDecalMat, [0.80 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: towerGroup
    });

    // Maintenance Ladder on -X Side
    const ladBotY = padTopY + 0.06 * S;
    const deckY = towerTopY - 0.72 * S;
    const ladBotX = -(evalTowerHalf(ladBotY) + 0.14 * S);
    const ladTopX = -(evalTowerHalf(deckY) + 0.14 * S);
    const ladHalfZ = 0.19 * S;
    for (const sz of [-1, 1]) {
        makeStrutBetween(`ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladBotX, ladBotY, sz * ladHalfZ], [ladTopX, deckY + 0.16 * S, sz * ladHalfZ], 0.026 * S, matWoodDark, {
            parent: towerGroup, embed: 0.02 * S, radialSeg: 6
        });
    }
    const rungCount = Math.max(7, Math.round(L.towerH / (0.58 * S)));
    for (let ri = 0; ri < rungCount; ri++) {
        const u = (ri + 0.5) / rungCount;
        const ry = ladBotY + (deckY - ladBotY) * u;
        const rx = ladBotX + (ladTopX - ladBotX) * u;
        makeStrutBetween(`ladder_rung_${ri + 1}`, [rx, ry, -ladHalfZ], [rx, ry, ladHalfZ], 0.018 * S, matWood, {
            parent: towerGroup, embed: 0.015 * S, radialSeg: 6
        });
    }

    // Upper Maintenance Deck & Safety Railings
    const deckW = 1.12 * S;
    const deckH = 0.10 * S;
    const deckMesh = markNamedPart(makeMesh('windmill_deck', bakeConvexEdgeHighlight(makeRoundedBox(deckW, deckH, deckW, 0.03 * S, 2, 2.5)), matWood));
    deckMesh.position.set(0, deckY, 0);
    towerGroup.add(deckMesh);

    const railH = 0.42 * S;
    const railHalf = deckW * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`deck_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * railHalf, deckY + 0.02 * S, sz * railHalf], [sx * railHalf, deckY + railH, sz * railHalf], 0.024 * S, matWoodDark, {
                parent: towerGroup, embed: 0.02 * S, radialSeg: 6
            });
        }
    }
    const railTopY = deckY + railH - 0.04 * S;
    makeStrutBetween('deck_rail_front', [-railHalf, railTopY, railHalf], [railHalf, railTopY, railHalf], 0.02 * S, matWoodDark, { parent: towerGroup, embed: 0.02 * S, radialSeg: 6 });
    makeStrutBetween('deck_rail_back', [-railHalf, railTopY, -railHalf], [railHalf, railTopY, -railHalf], 0.02 * S, matWoodDark, { parent: towerGroup, embed: 0.02 * S, radialSeg: 6 });
    makeStrutBetween('deck_rail_left', [railHalf, railTopY + 0.015 * S, -railHalf], [railHalf, railTopY + 0.015 * S, railHalf], 0.02 * S, matWoodDark, { parent: towerGroup, embed: 0.02 * S, radialSeg: 6 });

    // Top Turntable Collar Platform
    const capPlate = markNamedPart(makeMesh('tower_top_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.topHalf * 2.25, 0.14 * S, L.topHalf * 2.25, 0.035 * S, 2, 2.45)), matIron));
    capPlate.position.set(0, towerTopY + 0.04 * S, 0);
    towerGroup.add(capPlate);

    // ---- 3. Asymmetric Hero Accents (Cedar Stock Tank + Hanging Lantern) ----
    if (L.hasWaterTank) {
        const tankX = Math.min(1.42 * S, L.plinthW * 0.5 - L.rTank - 0.08 * S);
        const tankZ = 0.32 * S;
        const tankGroup = makeGroup('windmill_water_tank_group');
        tankGroup.position.set(tankX, groundY, tankZ);
        baseGroup.add(tankGroup);

        const tankWallGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.96, 0], [L.rTank, L.tankH * 0.5], [L.rTank * 0.98, L.tankH],
            [L.rTank * 0.86, L.tankH], [L.rTank * 0.86, L.tankH * 0.78], [0, L.tankH * 0.78]
        ], lodSeg(20, 12));
        const tankMesh = markNamedPart(makeMesh('windmill_stock_tank', tankWallGeo, matWoodDark));
        tankGroup.add(tankMesh);

        const waterGeo = makeLatheProfile([
            [0, L.tankH * 0.76], [L.rTank * 0.85, L.tankH * 0.76], [L.rTank * 0.85, L.tankH * 0.82], [0, L.tankH * 0.82]
        ], lodSeg(18, 12));
        const waterMesh = makeMesh('windmill_tank_water', waterGeo, matWater, false);
        tankGroup.add(waterMesh);

        for (const [hi, hy] of [[1, L.tankH * 0.24], [2, L.tankH * 0.72]]) {
            const hoopPts = [];
            const segs = 16;
            for (let k = 0; k < segs; k++) {
                const a = (k / segs) * Math.PI * 2;
                hoopPts.push([Math.cos(a) * (L.rTank + 0.012 * S), hy, Math.sin(a) * (L.rTank + 0.012 * S)]);
            }
            const hoopGeo = makeTaperedTube(hoopPts, 0.022 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.8 });
            tankGroup.add(makeMesh(`tank_iron_hoop_${hi}`, hoopGeo, matIron));
        }

        // Angled Iron Spout Pipe from Pump Cylinder to Stock Tank
        makeStrutBetween('pump_spout_pipe', [0.06 * S, padTopY + 0.68 * S, 0.04 * S], [tankX - L.rTank * 0.55, groundY + L.tankH + 0.16 * S, tankZ], 0.036 * S, matIron, {
            parent: baseGroup, embed: 0.03 * S, radialSeg: 8
        });
        makeStrutBetween('pump_spout_nozzle', [tankX - L.rTank * 0.55, groundY + L.tankH + 0.18 * S, tankZ], [tankX - L.rTank * 0.55, groundY + L.tankH - 0.04 * S, tankZ], 0.032 * S, matIron, {
            parent: baseGroup, embed: 0.02 * S, radialSeg: 8
        });

        // Hanging Ranch Lantern on Front-Right (-X, +Z) Lower Leg (Strictly Below Yaw Sweep)
        const lantY = tierYs[0] + 0.24 * S;
        const lantHalf = evalTowerHalf(lantY);
        const lantArmX = -lantHalf - 0.36 * S;
        const lantZ = lantHalf + 0.18 * S;
        makeStrutBetween('lantern_bracket_arm', [-lantHalf, lantY, lantHalf], [lantArmX, lantY, lantZ], 0.024 * S, matIron, {
            parent: towerGroup, embed: 0.03 * S, radialSeg: 6
        });
        makeStrutBetween('lantern_chain', [lantArmX, lantY, lantZ], [lantArmX, lantY - 0.18 * S, lantZ], 0.012 * S, matIron, {
            parent: towerGroup, embed: 0.015 * S, radialSeg: 6
        });
        const lanternCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.09 * S, 0.08 * S], [0, 0.11 * S]
        ], 10), matIron);
        lanternCap.position.set(lantArmX, lantY - 0.24 * S, lantZ);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass', makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.095 * S, 0.12 * S], [0.08 * S, 0.22 * S], [0, 0.22 * S]
        ], 10), matGlow, false));
        lanternGlass.position.set(lantArmX, lantY - 0.45 * S, lantZ);
        const lanternBase = makeMesh('lantern_base', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.10 * S, 0.05 * S], [0, 0.05 * S]
        ], 10), matIron);
        lanternBase.position.set(lantArmX, lantY - 0.49 * S, lantZ);
        towerGroup.add(lanternCap, lanternGlass, lanternBase);
    }

    // Desert Ground Storytelling: Stylized Saguaro Cactus & Chiseled Boulders (Clamped Inside Plinth)
    const cacX = -(L.plinthW * 0.5 - 0.58 * S);
    const cacZ = -0.68 * S;
    const cactusTrunk = markNamedPart(makeMesh('desert_cactus_trunk', makeLatheProfile([
        [0, 0], [L.rCactus * 1.15, 0], [L.rCactus, 0.55 * S], [L.rCactus * 0.92, 1.05 * S], [0, 1.15 * S]
    ], 10), matCactus));
    cactusTrunk.position.set(cacX, groundY, cacZ);
    baseGroup.add(cactusTrunk);

    const cacArmL = makeMesh('desert_cactus_arm_l', makeTaperedTube([
        [cacX, groundY + 0.46 * S, cacZ],
        [cacX + 0.24 * S, groundY + 0.48 * S, cacZ + 0.04 * S],
        [cacX + 0.26 * S, groundY + 0.84 * S, cacZ + 0.05 * S]
    ], [L.rCactus * 0.72, L.rCactus * 0.68, L.rCactus * 0.58], 10, 8), matCactus);
    const cacArmR = makeMesh('desert_cactus_arm_r', makeTaperedTube([
        [cacX, groundY + 0.58 * S, cacZ],
        [cacX - 0.20 * S, groundY + 0.60 * S, cacZ - 0.04 * S],
        [cacX - 0.22 * S, groundY + 0.90 * S, cacZ - 0.05 * S]
    ], [L.rCactus * 0.68, L.rCactus * 0.64, L.rCactus * 0.54], 10, 8), matCactus);
    baseGroup.add(cacArmL, cacArmR);

    for (const [bi, bx, bz, br, sy] of [
        [1, -(L.plinthW * 0.5 - 0.54 * S), 0.86 * S, 0.26 * S, 0.72],
        [2, L.plinthW * 0.5 - 0.56 * S, -0.96 * S, 0.22 * S, 0.68]
    ]) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: sy, scaleZ: 1.05, seed: bi * 17 })));
        const rock = makeMesh(`desert_boulder_${bi}`, rockGeo, matStone);
        rock.position.set(bx, groundY + br * sy * 0.58, bz);
        rock.rotation.y = (rand() - 0.5) * 1.2;
        baseGroup.add(rock);
    }

    // ---- 4. 360° Yaw Turntable Head & Tail Vane (turret_yaw_pivot) ----
    const yawPivotY = towerTopY + 0.14 * S;
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const turntableRing = makeMesh('windmill_turntable_ring', makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.30 * S, 0.07 * S], [0.26 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(16, 10)), matIron);
    turntableRing.position.set(0, -0.02 * S, 0);
    turretYawPivot.add(turntableRing);

    const gearbox = markNamedPart(makeMesh('windmill_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.62 * S, 0.06 * S, 2, 2.4)), matIron));
    gearbox.position.set(0, 0.20 * S, 0.04 * S);
    turretYawPivot.add(gearbox);

    const gearboxCap = makeMesh('windmill_gearbox_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.52 * S, 0.035 * S, 2, 2.4)), matPaint);
    gearboxCap.position.set(0, 0.39 * S, 0.04 * S);
    turretYawPivot.add(gearboxCap);

    // Tail Vane Boom & Sculpted Western Fin (-Z)
    makeStrutBetween('tail_boom_main', [0, 0.20 * S, -0.22 * S], [0, 0.26 * S, -L.tailLen], 0.036 * S, matIron, {
        parent: turretYawPivot, embed: 0.04 * S, radialSeg: 8
    });
    makeStrutBetween('tail_boom_brace', [0, 0.36 * S, -0.14 * S], [0, 0.26 * S, -L.tailLen * 0.72], 0.022 * S, matIron, {
        parent: turretYawPivot, embed: 0.03 * S, radialSeg: 6
    });

    const vanePts = [
        [-L.tailLen + 0.58 * S, 0.02 * S],
        [-L.tailLen - 0.22 * S, -0.26 * S],
        [-L.tailLen - 0.30 * S, 0.58 * S],
        [-L.tailLen + 0.58 * S, 0.42 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.055 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    const tailVane = markNamedPart(makeMesh('windmill_tail_vane', vaneGeo, matPaint));
    tailVane.position.set(0, 0.10 * S, 0);
    turretYawPivot.add(tailVane);

    const vaneEmblemMat = makeCanvasDecal('mat_wm_vane_star', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: paintHex, primaryColor: '#FFF6E5', accentColor: '#D4A24C' });
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('tail_vane_badge_l', tailVane, vaneEmblemMat, [0.46 * S, 0.46 * S], {
        face: '+x', shape: 'circle', offsetUV: [0.06 * S, 0.02 * S], surfaceOffset: 0.006 * S, parent: turretYawPivot
    });
    mountSurfaceDecal('tail_vane_badge_r', tailVane, vaneEmblemMat, [0.46 * S, 0.46 * S], {
        face: '-x', shape: 'circle', offsetUV: [-0.06 * S, 0.02 * S], surfaceOffset: 0.006 * S, parent: turretYawPivot
    });

    // Horizontal Drive Shaft (+Z to rotor_pivot)
    const rotorLocalY = 0.20 * S;
    makeStrutBetween('rotor_drive_shaft', [0, rotorLocalY, 0.28 * S], [0, rotorLocalY, L.rotorOffsetZ], 0.056 * S, matIron, {
        parent: turretYawPivot, embed: 0.05 * S, radialSeg: 10
    });

    // ---- 5. Spinning Multi-Blade Windmill Rotor (rotor_pivot) ----
    const rotorPivot = mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, rotorLocalY, L.rotorOffsetZ], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });

    const hubGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rHub * 0.85, -0.12 * S], [L.rHub, -0.04 * S],
        [L.rHub, 0.08 * S], [L.rHub * 0.72, 0.16 * S], [0, 0.22 * S]
    ], lodSeg(16, 10));
    hubGeo.rotateX(Math.PI * 0.5);
    const rotorHub = markNamedPart(makeMesh('windmill_rotor_hub', hubGeo, matIron));
    rotorPivot.add(rotorHub);

    const noseCapGeo = makeLatheProfile([
        [0, 0.15 * S], [L.rHub * 0.58, 0.15 * S], [L.rHub * 0.36, 0.25 * S], [0, 0.28 * S]
    ], lodSeg(14, 10));
    noseCapGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('windmill_rotor_cap', noseCapGeo, matPaint));

    // Inner & Outer Concentric Structural Rim Rings (Centered at Local [0, 0, 0])
    for (const [ringName, rRing, rTube] of [
        ['rotor_inner_ring', L.rRotor * 0.44, 0.022 * S],
        ['rotor_outer_ring', L.rRotor * 0.90, 0.026 * S]
    ]) {
        const ringPts = [];
        const segs = 24;
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, -0.03 * S]);
        }
        const ringGeo = makeTaperedTube(ringPts, rTube, 28, 6, { closed: true });
        rotorPivot.add(makeMesh(ringName, ringGeo, matIron));
    }

    // Radial Turbine Blades & Spokes
    const bladeLen = L.rRotor - L.rHub * 1.15;
    const bladeWBot = Math.min(0.24 * S, (2 * Math.PI * L.rRotor * 0.32) / L.bladeCount);
    const bladeWTop = Math.min(0.42 * S, (2 * Math.PI * L.rRotor * 0.74) / L.bladeCount);
    const bladePts = [
        [-bladeWBot * 0.5, 0],
        [bladeWBot * 0.5, 0],
        [bladeWTop * 0.5, bladeLen * 0.76],
        [-bladeWTop * 0.5, bladeLen * 0.76]
    ];
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    const tipPts = [
        [-bladeWTop * 0.48, bladeLen * 0.74],
        [bladeWTop * 0.48, bladeLen * 0.74],
        [bladeWTop * 0.54, bladeLen],
        [-bladeWTop * 0.54, bladeLen]
    ];
    const bladeTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipPts, 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.015 * S }));

    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`rotor_blade_slot_${i + 1}`);
        bladeHolder.rotation.z = ang;
        rotorPivot.add(bladeHolder);

        makeStrutBetween(`rotor_spoke_${i + 1}`, [0, L.rHub * 0.75, -0.025 * S], [0, L.rRotor * 0.92, -0.025 * S], 0.014 * S, matIron, {
            parent: bladeHolder, embed: 0.02 * S, radialSeg: 6
        });

        const bladeMesh = makeMesh(`rotor_blade_${i + 1}`, bladeBodyGeo, matSteel);
        bladeMesh.position.set(0, L.rHub * 1.05, 0.01 * S);
        bladeMesh.rotation.y = 0.46;
        bladeHolder.add(bladeMesh);

        const tipMesh = makeMesh(`rotor_blade_tip_${i + 1}`, bladeTipGeo, matPaint);
        tipMesh.position.set(0, L.rHub * 1.05, 0.01 * S);
        tipMesh.rotation.y = 0.46;
        bladeHolder.add(tipMesh);
    }
    bladeBodyGeo.dispose();
    bladeTipGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.45 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [0.14 * S, padTopY + 0.64 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_windmill_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_windmill_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_windmill_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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