// Asset: crumbling_brick_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular platformer brick deck (top-center y=0) with staggered running-bond masonry,
// iron corner braces, fracture glow veins, and crumbling underside corbel debris.

export const meta = {
    id: 'crumbling_brick_platform',
    name: 'Crumbling Brick Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_platform', 'crumble_hazard'],
    sceneTags: ['platformer', 'brick', 'crumbling', 'platform', 'modular', 'hazard', 'masonry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_classic', options: ['terracotta_classic', 'dungeon_slate', 'mossy_ruin', 'obsidian_magma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformDepth: { type: 'number', group: 'proportion', default: 1.4, min: 1.0, max: 1.8, step: 0.2 },
        brickRows: { type: 'integer', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        hasIronBraces: { type: 'boolean', group: 'structure', default: true },
        crumbleState: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Cracked Brick', values: { colorway: 'terracotta_classic', accentColor: '', platformDepth: 1.4, brickRows: 2, hasIronBraces: true, crumbleState: 0.4, nightMode: false } },
        compact_min: { label: 'Narrow Intact Ledge', values: { colorway: 'terracotta_classic', accentColor: '', platformDepth: 1.0, brickRows: 2, hasIronBraces: false, crumbleState: 0.0, nightMode: false } },
        grand_max: { label: 'Deep Fortified Span', values: { colorway: 'dungeon_slate', accentColor: '', platformDepth: 1.8, brickRows: 3, hasIronBraces: true, crumbleState: 0.6, nightMode: false } },
        night_or_state: { label: 'Magma Rift Night', values: { colorway: 'obsidian_magma', accentColor: '#FF6A1A', platformDepth: 1.4, brickRows: 3, hasIronBraces: true, crumbleState: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Mossy Collapse Ruin', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', platformDepth: 1.6, brickRows: 2, hasIronBraces: false, crumbleState: 1.0, nightMode: false } }
    },
    relatedAssets: ['spring_bounce_pad', 'spike_trap_bridge', 'moving_gear_platform', 'checkpoint_flag_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_classic', 'dungeon_slate', 'mossy_ruin', 'obsidian_magma'], 'terracotta_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformDepth = clamp(options.platformDepth, 1.0, 1.8, 1.4);
    const brickRows = clampInt(options.brickRows, 2, 3, 2);
    const hasIronBraces = options.hasIronBraces !== undefined ? Boolean(options.hasIronBraces) : true;
    const crumbleState = clamp(options.crumbleState, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, platformDepth, brickRows, hasIronBraces, crumbleState, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_classic: {
            brick: '#B65A3C', brickAlt: '#9A472E', mortar: '#594C46',
            iron: '#3A414A', brass: '#D4A24C', moss: '#4E8C45', glow: '#FF9E2C'
        },
        dungeon_slate: {
            brick: '#68717E', brickAlt: '#525A66', mortar: '#353B45',
            iron: '#2F353E', brass: '#C89B4B', moss: '#3F6E52', glow: '#00E5FF'
        },
        mossy_ruin: {
            brick: '#7C7D6B', brickAlt: '#626656', mortar: '#3F443A',
            iron: '#383F3B', brass: '#B9924A', moss: '#56A846', glow: '#3FB950'
        },
        obsidian_magma: {
            brick: '#3D3B44', brickAlt: '#2D2B33', mortar: '#1D1B22',
            iron: '#262A32', brass: '#D48A3C', moss: '#4B4440', glow: '#FF6A1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rowHeight = 0.21;
    const topPaverH = 0.088;
    const baseThick = topPaverH + brickRows * rowHeight + 0.06;

    const L = strictLayout({
        platformW: 2.0,
        platformD: platformDepth,
        platformThick: baseThick,
        topPaverH,
        rowH: rowHeight,
        brickRows,
        edgeInsetX: 0.010,
        coreInsetZ: 0.028,
        braceThick: 0.036,
        rRivet: 0.018,
        smoothness: roleProfile.smoothness || 2.45
    });

    const dayGlowIntensity = crumbleState > 0.15 ? 0.22 + crumbleState * 0.28 : 0.04;
    const nightGlowIntensity = crumbleState > 0.15 ? 1.15 + crumbleState * 0.55 : 0.45;

    const matBrick = makeMat('mat_plat_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        aoYRange: [-L.platformThick, 0], microKind: 'stone', weathering: 'subtle'
    });
    const matBrickAlt = makeMat('mat_plat_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.90, metalness: 0.02,
        aoYRange: [-L.platformThick, 0], microKind: 'stone', weathering: 'subtle'
    });
    const matMortar = makeMat('mat_plat_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.01,
        aoYRange: [-L.platformThick, 0], microKind: 'stone'
    });
    const matIron = makeMat('mat_plat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_plat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_plat_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.01, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_plat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? nightGlowIntensity : dayGlowIntensity,
        dayEmissive: glowHex, dayEmissiveIntensity: dayGlowIntensity,
        nightEmissive: glowHex, nightEmissiveIntensity: nightGlowIntensity,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_plat_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#E0A838';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            const x0 = 42 + i * 74;
            ctx.moveTo(x0, 40);
            ctx.lineTo(x0 + 36, 40);
            ctx.lineTo(x0 + 14, 86);
            ctx.lineTo(x0 - 22, 86);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2E7D5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZONE-02', w * 0.5, h * 0.58, w - 96);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CAUTION // FRAGILE', w * 0.5, h * 0.80, w - 96);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.25,
        transparent: true, alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_classic;
        const g = rHex(applied.accentColor, p.glow);
        const c = clamp(applied.crumbleState, 0.0, 1.0, 0.4);
        const dayI = c > 0.15 ? 0.22 + c * 0.28 : 0.04;
        const nightI = c > 0.15 ? 1.15 + c * 0.55 : 0.45;
        if (matByName.mat_plat_brick) matByName.mat_plat_brick.color.set(p.brick);
        if (matByName.mat_plat_brick_alt) matByName.mat_plat_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_plat_mortar) matByName.mat_plat_mortar.color.set(p.mortar);
        if (matByName.mat_plat_iron) matByName.mat_plat_iron.color.set(p.iron);
        if (matByName.mat_plat_brass) matByName.mat_plat_brass.color.set(p.brass);
        if (matByName.mat_plat_moss) matByName.mat_plat_moss.color.set(p.moss);
        if (matByName.mat_plat_glow) {
            matByName.mat_plat_glow.color.set(g);
            setDayEmissive(matByName.mat_plat_glow, g, dayI);
            setNightEmissive(matByName.mat_plat_glow, g, nightI);
        }
    });

    const deckGroup = makeGroup('platform_deck_group');
    animGroup.add(deckGroup);

    const coreH = L.platformThick - 0.018;
    const coreD = L.platformD - L.coreInsetZ * 2;
    const coreGeo = makeRoundedBox(L.platformW, coreH, coreD, 0.012, {
        segments: 1, smoothness: 2.6, flatAxes: ['x']
    });
    const coreMesh = markNamedPart(makeMesh('platform_mortar_core', coreGeo, matMortar));
    coreMesh.position.set(0, -0.018 - coreH * 0.5, 0);
    deckGroup.add(coreMesh);
    coreGeo.dispose();

    const paverCols = 5;
    const paverRowsZ = L.platformD >= 1.55 ? 3 : 2;
    const usableW = L.platformW - L.edgeInsetX * 2;
    const usableD = L.platformD - 0.020;
    const paverGap = 0.018;
    const paverW = (usableW - paverGap * (paverCols - 1)) / paverCols;
    const paverD = (usableD - paverGap * (paverRowsZ - 1)) / paverRowsZ;

    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(paverW, L.topPaverH, paverD, 0.016, 1, L.smoothness));
    let paverIdx = 0;
    for (let rz = 0; rz < paverRowsZ; rz++) {
        const zCenter = -usableD * 0.5 + paverD * 0.5 + rz * (paverD + paverGap);
        for (let cx = 0; cx < paverCols; cx++) {
            paverIdx++;
            const xCenter = -usableW * 0.5 + paverW * 0.5 + cx * (paverW + paverGap);
            const isCenterHazard = cx >= 1 && cx <= 3 && (rz === 0 || rz === paverRowsZ - 1);
            const dropY = isCenterHazard ? crumbleState * (0.008 + rand() * 0.016) : crumbleState * rand() * 0.004;
            const tiltX = isCenterHazard ? (rand() - 0.5) * 0.08 * crumbleState : (rand() - 0.5) * 0.02;
            const tiltZ = isCenterHazard ? (rand() - 0.5) * 0.07 * crumbleState : (rand() - 0.5) * 0.02;
            const matChoice = (cx + rz) % 2 === 0 ? matBrick : matBrickAlt;
            const paver = makeMesh(`top_paver_${paverIdx}`, paverGeo, matChoice);
            paver.position.set(xCenter, -L.topPaverH * 0.5 - dropY, zCenter);
            paver.rotation.set(tiltX, (rand() - 0.5) * 0.02, tiltZ);
            if (cx === 2 && rz === 0) markNamedPart(paver);
            deckGroup.add(paver);
        }
    }
    paverGeo.dispose();

    const sideBrickDepth = 0.068;
    let sideIdx = 0;
    for (const zSgn of [1, -1]) {
        const faceTag = zSgn > 0 ? 'front' : 'back';
        for (let r = 0; r < L.brickRows; r++) {
            const isStaggered = (r + (zSgn > 0 ? 0 : 1)) % 2 === 1;
            const cols = isStaggered ? 4 : 5;
            const rowW = L.platformW - L.edgeInsetX * 2;
            const gapX = 0.016;
            const brickW = (rowW - gapX * (cols - 1)) / cols;
            const brickH = L.rowH - 0.016;
            const yCenter = -L.topPaverH - 0.012 - r * L.rowH - brickH * 0.5;
            const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(brickW, brickH, sideBrickDepth, 0.015, 1, L.smoothness));

            for (let c = 0; c < cols; c++) {
                sideIdx++;
                const xCenter = -rowW * 0.5 + brickW * 0.5 + c * (brickW + gapX);
                const isCrumbleMissing = crumbleState >= 0.75 && r === L.brickRows - 1 && c === Math.floor(cols * 0.5) && zSgn > 0;
                if (isCrumbleMissing) continue;

                const isEdgeBrick = c === 0 || c === cols - 1;
                const reliefZ = (isEdgeBrick ? 0.004 : 0.006 + rand() * 0.010) + (crumbleState * (isEdgeBrick ? 0.002 : 0.014 * rand()));
                const zPos = zSgn * (coreD * 0.5 - sideBrickDepth * 0.35 + reliefZ);
                const matChoice = (r + c) % 2 === 0 ? matBrick : matBrickAlt;
                const brick = makeMesh(`masonry_${faceTag}_${sideIdx}`, bGeo, matChoice);
                brick.position.set(xCenter, yCenter - crumbleState * (isEdgeBrick ? 0 : rand() * 0.010), zPos);
                brick.rotation.set(
                    (rand() - 0.5) * 0.03 * (1 + crumbleState),
                    (rand() - 0.5) * 0.035 * (isEdgeBrick ? 0.2 : 1 + crumbleState),
                    (rand() - 0.5) * 0.04 * (isEdgeBrick ? 0.2 : 1 + crumbleState)
                );
                animGroup.add(brick);
            }
            bGeo.dispose();
        }
    }

    const corbelPoints = [
        [-0.22, 0.05], [0.22, 0.05], [0.16, -0.06], [0.10, -0.15],
        [-0.10, -0.15], [-0.16, -0.06]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPoints, coreD * 0.86, 0.012, {
        axis: 'z', cornerRadius: 0.012, bevelSegments: 2
    }));
    const corbelXs = [-0.66, 0.0, 0.66];
    for (let i = 0; i < corbelXs.length; i++) {
        const corbel = markNamedPart(makeMesh(`underside_corbel_${i + 1}`, corbelGeo, i === 1 ? matBrickAlt : matBrick));
        corbel.position.set(corbelXs[i], -L.platformThick + 0.015, 0);
        corbel.rotation.z = (rand() - 0.5) * 0.04 * crumbleState;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.18, 0.11], [0.18, 0.11], [0.13, -0.11], [-0.13, -0.11]
    ], 0.064, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const frontKeystone = markNamedPart(makeMesh('front_center_keystone', keystoneGeo, matBrickAlt));
    frontKeystone.position.set(0, -L.topPaverH - L.rowH * 0.55, L.platformD * 0.5 - 0.008);
    animGroup.add(frontKeystone);

    const backKeystone = makeMesh('back_center_keystone', keystoneGeo, matBrickAlt);
    backKeystone.position.set(0, -L.topPaverH - L.rowH * 0.55, -L.platformD * 0.5 + 0.008);
    animGroup.add(backKeystone);
    keystoneGeo.dispose();

    if (crumbleState > 0.05) {
        const fissureCount = crumbleState >= 0.6 ? 4 : 2;
        const fissureSpecs = [
            { pos: [-0.26, -0.022, 0.06], size: [0.34, 0.024, 0.032], rotY: 0.18 },
            { pos: [0.22, -0.022, -0.08], size: [0.30, 0.024, 0.030], rotY: -0.24 },
            { pos: [0.02, -L.topPaverH - L.rowH * 0.95, coreD * 0.5 + 0.002], size: [0.28, 0.034, 0.026], rotY: 0.0 },
            { pos: [-0.12, -L.topPaverH - L.rowH * 0.95, -coreD * 0.5 - 0.002], size: [0.26, 0.032, 0.026], rotY: 0.0 }
        ];
        for (let i = 0; i < fissureCount; i++) {
            const fs = fissureSpecs[i];
            const fGeo = makeFaceted(makeRoundedBox(fs.size[0], fs.size[1], fs.size[2], 0.006, 1, 2.2));
            const fissure = makeMesh(`fracture_glow_${i + 1}`, fGeo, matGlow, false);
            fissure.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
            fissure.rotation.y = fs.rotY;
            if (i === 0) markNamedPart(fissure);
            animGroup.add(fissure);
            fGeo.dispose();
        }
    }

    if (hasIronBraces) {
        const braceSpanW = L.platformW - 0.036;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceSpanW, 0.056, L.braceThick, 0.008, 1, 2.6));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

        for (const zSgn of [1, -1]) {
            const sideTag = zSgn > 0 ? 'front' : 'back';
            const railZ = zSgn * (L.platformD * 0.5 + 0.004);
            const railY = -L.platformThick + 0.068;
            const rail = markNamedPart(makeMesh(`iron_lower_rail_${sideTag}`, railGeo, matIron));
            rail.position.set(0, railY, railZ);
            animGroup.add(rail);

            for (const rx of [-0.82, -0.42, 0.42, 0.82]) {
                const rivet = makeMesh(`rail_rivet_${sideTag}_${rx > 0 ? 'r' : 'l'}_${Math.abs(Math.round(rx * 100))}`, rivetGeo, matBrass);
                rivet.position.set(rx, railY, railZ + zSgn * (L.braceThick * 0.46));
                animGroup.add(rivet);
            }
        }
        railGeo.dispose();

        const bracketH = L.platformThick - 0.04;
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, bracketH, 0.088, 0.010, 1, 2.6));
        for (const xSgn of [-1, 1]) {
            for (const zSgn of [-1, 1]) {
                const bTag = `${xSgn > 0 ? 'r' : 'l'}_${zSgn > 0 ? 'f' : 'b'}`;
                const bx = xSgn * (L.platformW * 0.5 - 0.062);
                const bz = zSgn * (L.platformD * 0.5 - 0.018);
                const bracket = makeMesh(`iron_corner_bracket_${bTag}`, bracketGeo, matIron);
                bracket.position.set(bx, -0.025 - bracketH * 0.5, bz);
                if (xSgn === 1 && zSgn === 1) markNamedPart(bracket);
                animGroup.add(bracket);

                const capRivet = makeMesh(`corner_rivet_${bTag}`, rivetGeo, matBrass);
                capRivet.position.set(bx, -0.055, bz + zSgn * 0.042);
                animGroup.add(capRivet);
            }
        }
        bracketGeo.dispose();
        rivetGeo.dispose();

        const strutYTop = -L.platformThick + 0.068;
        const strutYBot = -L.platformThick - 0.095;
        for (const xSgn of [-1, 1]) {
            const sx = xSgn * 0.66;
            makeStrutBetween(
                `underside_truss_${xSgn > 0 ? 'r' : 'l'}`,
                [sx, strutYTop, L.platformD * 0.5 - 0.06],
                [sx, strutYBot, 0],
                [0.022, 0.020], matIron, { embed: 0.025, parent: animGroup }
            );
            makeStrutBetween(
                `underside_truss_rear_${xSgn > 0 ? 'r' : 'l'}`,
                [sx, strutYTop, -L.platformD * 0.5 + 0.06],
                [sx, strutYBot, 0],
                [0.022, 0.020], matIron, { embed: 0.025, parent: animGroup }
            );
        }

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, 0.030, 0.008, 1, 2.6));
        const frontPlate = markNamedPart(makeMesh('front_hazard_plate', plateGeo, matIron));
        frontPlate.position.set(0, -L.topPaverH - L.rowH * 0.55, L.platformD * 0.5 + 0.022);
        animGroup.add(frontPlate);
        plateGeo.dispose();

        mountSurfaceDecal('hazard_plate_decal', frontPlate, matStencil, [0.40, 0.18], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else {
        mountSurfaceDecal('keystone_hazard_decal', frontKeystone, matStencil, [0.22, 0.12], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const mossPositions = [
        [-0.74, -0.012, L.platformD * 0.44],
        [0.68, -0.012, -L.platformD * 0.42],
        [-0.36, -L.topPaverH - 0.02, L.platformD * 0.48],
        [0.44, -L.topPaverH - L.rowH, -L.platformD * 0.48]
    ];
    for (let i = 0; i < mossPositions.length; i++) {
        const mp = mossPositions[i];
        const tuftGeo = makeSmoothBlob(0.052 + rand() * 0.018, {
            wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.0,
            scaleX: 1.45, scaleY: 0.52, scaleZ: 1.05, seed: 101 + i * 17
        });
        const tuft = makeMesh(`crevice_moss_${i + 1}`, tuftGeo, matMoss);
        tuft.position.set(mp[0], mp[1], mp[2]);
        tuft.rotation.y = rand() * Math.PI;
        animGroup.add(tuft);
        tuftGeo.dispose();
    }

    if (crumbleState >= 0.35) {
        const chipCount = crumbleState >= 0.75 ? 5 : 3;
        const chipOffsets = [
            [-0.24, -L.platformThick - 0.14, 0.18],
            [0.18, -L.platformThick - 0.19, -0.14],
            [0.02, -L.platformThick - 0.24, 0.08],
            [-0.44, -L.platformThick - 0.16, -0.20],
            [0.38, -L.platformThick - 0.15, 0.22]
        ];
        for (let i = 0; i < chipCount; i++) {
            const co = chipOffsets[i];
            const chipSize = 0.055 + rand() * 0.032;
            const chipGeo = makeFaceted(makeRoundedBox(chipSize * 1.35, chipSize * 0.75, chipSize, 0.008, 1, 2.2));
            const chip = makeMesh(`falling_rubble_chip_${i + 1}`, chipGeo, i % 2 === 0 ? matBrick : matBrickAlt);
            chip.position.set(co[0], co[1], co[2]);
            chip.rotation.set(rand() * 1.4, rand() * 2.1, rand() * 1.4);
            chip.userData.allowFloat = true;
            animGroup.add(chip);
            chipGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(deckGroup, { name: 'col_platform_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}