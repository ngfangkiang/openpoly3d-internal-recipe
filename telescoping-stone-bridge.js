// Asset: telescoping_stone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6.0m grid-locked modular telescoping stone bridge with twin arched abutments,
// nested 2-stage prismatic sliding stone spans, bronze gear-winch racks, parapets & corner lanterns.

export const meta = {
    id: 'telescoping_stone_bridge',
    name: 'Telescoping Stone Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'telescoping_span'],
    sceneTags: ['bridge', 'stone', 'telescoping', 'arch', 'mechanical', 'modular', 'citadel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_citadel', options: ['granite_citadel', 'sandstone_ruin', 'obsidian_runic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.10 },
        extendRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.0, max: 1.0, step: 0.1 },
        hasParapets: { type: 'boolean', group: 'structure', default: true },
        hasWinchTowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Extended Citadel Span', values: { colorway: 'granite_citadel', accentColor: '', archHeight: 1.20, extendRatio: 1.0, hasParapets: true, hasWinchTowers: true, nightMode: false } },
        compact_min: { label: 'Retracted Low Span', values: { colorway: 'granite_citadel', accentColor: '', archHeight: 0.90, extendRatio: 0.0, hasParapets: false, hasWinchTowers: false, nightMode: false } },
        grand_max: { label: 'Grand Arched Fortress', values: { colorway: 'sandstone_ruin', accentColor: '', archHeight: 1.50, extendRatio: 1.0, hasParapets: true, hasWinchTowers: true, nightMode: false } },
        night_or_state: { label: 'Runic Night Crossing', values: { colorway: 'obsidian_runic', accentColor: '#00E5FF', archHeight: 1.20, extendRatio: 0.5, hasParapets: true, hasWinchTowers: true, nightMode: true } },
        alt_silhouette: { label: 'Half-Drawn Ruin Deck', values: { colorway: 'sandstone_ruin', accentColor: '#FF9E2C', archHeight: 1.10, extendRatio: 0.4, hasParapets: false, hasWinchTowers: true, nightMode: false } }
    },
    relatedAssets: ['stone_arch_viaduct_6m', 'fortress_gatehouse_bridge', 'iron_truss_drawbridge', 'canal_lock_culvert_6m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_citadel', 'sandstone_ruin', 'obsidian_runic'], 'granite_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.90, 1.50, 1.20);
    const extendRatio = clamp(options.extendRatio, 0.0, 1.0, 1.0);
    const hasParapets = options.hasParapets !== undefined ? Boolean(options.hasParapets) : true;
    const hasWinchTowers = options.hasWinchTowers !== undefined ? Boolean(options.hasWinchTowers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, extendRatio, hasParapets, hasWinchTowers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_citadel: { stone: '#7C8490', trim: '#545C68', paver: '#9098A4', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        sandstone_ruin: { stone: '#C6A982', trim: '#8F7350', paver: '#D7C09C', iron: '#4A433D', brass: '#CFA052', glow: '#FFAE42' },
        obsidian_runic: { stone: '#3B4250', trim: '#252B36', paver: '#4F5868', iron: '#2D3440', brass: '#9AB2C8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        abutLen: 1.40,
        abutCenterZ: 2.30,
        abutW: 5.40,
        plinthH: 0.22,
        deckY: archHeight,
        channelHalfW: 1.96,
        pierW: 0.74,
        pierCenterX: 2.33,
        bayFloorTopY: archHeight - 0.40,
        bayFloorH: 0.18,
        s1Len: 1.12,
        s1Stroke: 0.88,
        s1RestZ: 2.24,
        s1CenterY: archHeight - 0.20,
        s2Len: 1.024,
        s2Stroke: 0.84,
        s2LocalY: 0.04,
        rGear: 0.24,
        rRoller: 0.052,
        rAxle: 0.042,
        rLantern: 0.085,
        parapetH: 0.56,
        extendRatio,
        hasParapets,
        hasWinchTowers
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_stone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matPaver = makeMat('mat_paver_deck', 'primary_surface', {
        color: pal.paver, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bridge_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.03);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN VI', w * 0.5, h * 0.84, w * 0.72);
    }, { size: 512, roughness: 0.52, metalness: 0.24, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_paver_deck) matByName.mat_paver_deck.color.set(p.paver);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_brass_gear) matByName.mat_brass_gear.color.set(p.brass);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.22);
            setNightEmissive(matByName.mat_rune_glow, g, 1.50);
        }
    });

    // Shared geometries
    const plinthGeo = makeRoundedBox(L.abutW + 0.16, L.plinthH, L.abutLen, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const pierH = L.deckY - (L.plinthH - 0.02);
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.abutLen, 0.020, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const bulkheadGeo = makeRoundedBox(L.channelHalfW * 2 + 0.02, pierH, 0.18, 0.015, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const bayFloorGeo = makeRoundedBox(L.channelHalfW * 2 + 0.02, L.bayFloorH, L.abutLen - 0.16, 0.014, { segments: 1, smoothness: smoothVal });
    const nicheGeoPosX = makeRecessedPanel(0.12, Math.min(0.46, pierH * 0.48), 0.56, 0.05, 0.07, 0.008, { upAxis: '+x' });
    const nicheGeoNegX = makeRecessedPanel(0.12, Math.min(0.46, pierH * 0.48), 0.56, 0.05, 0.07, 0.008, { upAxis: '-x' });

    // Sculpted under-bay stone arch spandrel profile
    const spandrelH = Math.max(0.18, (L.bayFloorTopY - L.bayFloorH) - (L.plinthH - 0.02));
    const archSpanHalf = 1.18;
    const archRise = Math.min(spandrelH * 0.72, 0.48);
    const archPts = [[-L.channelHalfW, 0], [-L.channelHalfW, spandrelH], [L.channelHalfW, spandrelH], [L.channelHalfW, 0]];
    const archSegs = 8;
    for (let i = 0; i <= archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        archPts.push([Math.cos(a) * archSpanHalf, Math.sin(a) * archRise]);
    }
    const archSpandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.24, 0.014, { axis: 'z', bevelSegments: 1, cornerRadius: 0.01 }));

    const rackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.08, L.abutLen - 0.20, 0.008, 1, 2.5));
    const rollerGeo = makeLatheProfile([
        [0, -0.032], [L.rRoller * 0.78, -0.032], [L.rRoller, -0.022],
        [L.rRoller, 0.022], [L.rRoller * 0.78, 0.032], [0, 0.032]
    ], 8);
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.44), 0.075, 0.008, { axis: 'x', bevelSegments: 1 }));
    const lanternCoreGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.75, 0.01], [L.rLantern, 0.09],
        [L.rLantern * 0.85, 0.19], [0, 0.22]
    ], 8);
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.38, 0.015], [L.rLantern * 0.92, 0.06], [0, 0.11]
    ], 8);

    // Telescoping Stage 1 & Stage 2 shared geometries
    const s1GirderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.36, L.s1Len, 0.016, 1, smoothVal));
    const s1FloorGeo = makeRoundedBox(3.34, 0.09, L.s1Len - 0.02, 0.012, 1, smoothVal);
    const s1CorbelPts = [[-0.50, 0], [0.50, 0], [0.42, -0.14], [-0.42, -0.14]];
    const s1CorbelGeo = makeBeveledExtrude(s1CorbelPts, 0.16, 0.010, { axis: 'x', bevelSegments: 1 });
    const s2DeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.24, 0.24, L.s2Len, 0.016, 1, smoothVal));
    const s2PaverGeo = makeRoundedBox(0.68, 0.018, 0.26, 0.005, 1, 2.6);
    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.045, 0.065, 0.006, 1, 2.5));
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, L.parapetH, 0.46, 0.016, 1, smoothVal));
    const railPostGeo = makeRoundedBox(0.065, 0.42, 0.065, 0.008, 1, 2.5);
    const s1RailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.065, L.s1Len - 0.06, 0.008, 1, 2.5));
    const s2RailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.065, L.s2Len - 0.06, 0.008, 1, 2.5));

    const entryAbutMeshes = [];
    const exitAbutMeshes = [];

    for (const sgnZ of [-1, 1]) {
        const endTag = sgnZ < 0 ? 'entry' : 'exit';
        const dirZ = -sgnZ;
        const abutMeshes = sgnZ < 0 ? entryAbutMeshes : exitAbutMeshes;

        // 1. Abutment Plinth, Piers, Bulkhead & Under-Arch
        const plinth = markNamedPart(makeMesh(`abutment_plinth_${endTag}`, plinthGeo, matTrim));
        plinth.position.set(0, L.plinthH * 0.5, sgnZ * L.abutCenterZ);
        animGroup.add(plinth);
        abutMeshes.push(plinth);

        const bulkhead = markNamedPart(makeMesh(`abutment_bulkhead_${endTag}`, bulkheadGeo, matStone));
        bulkhead.position.set(0, L.plinthH - 0.02 + pierH * 0.5, sgnZ * (L.halfSnap - 0.09));
        animGroup.add(bulkhead);
        abutMeshes.push(bulkhead);

        const bayFloor = makeMesh(`abutment_bay_floor_${endTag}`, bayFloorGeo, matTrim);
        bayFloor.position.set(0, L.bayFloorTopY - L.bayFloorH * 0.5, sgnZ * (L.abutCenterZ - 0.08));
        animGroup.add(bayFloor);
        abutMeshes.push(bayFloor);

        const spandrel = markNamedPart(makeMesh(`abutment_arch_${endTag}`, archSpandrelGeo, matStone));
        spandrel.position.set(0, L.plinthH - 0.02, sgnZ * (L.halfSnap - L.abutLen + 0.14));
        animGroup.add(spandrel);
        abutMeshes.push(spandrel);

        // Threshold entry/exit paver strip
        const threshStrip = makeMesh(`threshold_paver_${endTag}`, makeRoundedBox(3.90, 0.018, 0.16, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matPaver);
        threshStrip.position.set(0, L.deckY + 0.006, sgnZ * (L.halfSnap - 0.08));
        animGroup.add(threshStrip);

        for (const sgnX of [-1, 1]) {
            const sideTag = sgnX > 0 ? 'l' : 'r';
            const pier = markNamedPart(makeMesh(`abutment_pier_${endTag}_${sideTag}`, pierGeo, matStone));
            pier.position.set(sgnX * L.pierCenterX, L.plinthH - 0.02 + pierH * 0.5, sgnZ * L.abutCenterZ);
            animGroup.add(pier);
            abutMeshes.push(pier);

            // Recessed side architectural niche + crest decal
            const niche = makeMesh(`pier_niche_${endTag}_${sideTag}`, sgnX > 0 ? nicheGeoPosX : nicheGeoNegX, matTrim);
            niche.position.set(sgnX * (L.pierCenterX + L.pierW * 0.5 - 0.04), L.plinthH + pierH * 0.44, sgnZ * L.abutCenterZ);
            animGroup.add(niche);

            mountSurfaceDecal(`pier_crest_${endTag}_${sideTag}`, pier, matCrestDecal, [0.34, 0.34], {
                face: sgnX > 0 ? '+x' : '-x',
                surfaceOffset: 0.0045,
                offsetUV: [0, pierH * 0.24],
                conformToSurface: 'auto'
            });

            // Inner bronze gear-rack slide rail
            const rail = makeMesh(`guide_rail_${endTag}_${sideTag}`, rackRailGeo, matBrass);
            rail.position.set(sgnX * (L.channelHalfW - 0.025), L.bayFloorTopY + 0.055, sgnZ * (L.abutCenterZ - 0.08));
            animGroup.add(rail);

            // Glow rune guide marker on inner abutment throat
            const throatGlow = makeMesh(`throat_rune_${endTag}_${sideTag}`, makeRoundedBox(0.04, 0.14, 0.08, 0.008, 1, 2.5), matGlow, false);
            throatGlow.position.set(sgnX * (L.channelHalfW + 0.02), L.deckY - 0.09, sgnZ * (L.halfSnap - L.abutLen + 0.06));
            animGroup.add(throatGlow);

            // Optional Winch Towers & Brass Drive Gears
            if (L.hasWinchTowers) {
                const wx = sgnX * (L.abutW * 0.5 + 0.12);
                const wz = sgnZ * (L.abutCenterZ - 0.24);
                const winchBase = markNamedPart(makeMesh(`winch_housing_${endTag}_${sideTag}`, makeRoundedBox(0.32, 0.44, 0.48, 0.018, 1, smoothVal), matTrim));
                winchBase.position.set(wx - sgnX * 0.08, L.deckY - 0.14, wz);
                animGroup.add(winchBase);

                const gear = markNamedPart(makeMesh(`winch_gear_${endTag}_${sideTag}`, gearGeo, matBrass));
                gear.position.set(wx + sgnX * 0.10, L.deckY - 0.06, wz);
                animGroup.add(gear);

                const axle = makeMesh(`winch_axle_${endTag}_${sideTag}`, makeLatheProfile([[0, -0.18], [L.rAxle, -0.18], [L.rAxle, 0.18], [0, 0.18]], 8), matIron);
                axle.rotation.z = Math.PI * 0.5;
                axle.position.set(wx + sgnX * 0.04, L.deckY - 0.06, wz);
                animGroup.add(axle);

                makeStrutBetween(`winch_brace_${endTag}_${sideTag}`,
                    [sgnX * (L.pierCenterX + L.pierW * 0.42), L.plinthH + 0.12, wz],
                    [wx - sgnX * 0.04, L.deckY - 0.30, wz],
                    [0.045, 0.038], matIron, { embed: 0.03, radialSeg: 6, parent: animGroup }
                );
            }

            // Optional Parapet Crenellations & Corner Lantern Bollards
            if (L.hasParapets) {
                const px = sgnX * (L.pierCenterX + 0.12);
                const bollard = markNamedPart(makeMesh(`corner_bollard_${endTag}_${sideTag}`, makeRoundedBox(0.34, 0.68, 0.34, 0.020, 1, smoothVal), matTrim));
                bollard.position.set(px, L.deckY + 0.32, sgnZ * (L.halfSnap - 0.22));
                animGroup.add(bollard);

                const lanternCore = makeMesh(`lantern_core_${endTag}_${sideTag}`, lanternCoreGeo, matGlow, false);
                lanternCore.position.set(px, L.deckY + 0.65, sgnZ * (L.halfSnap - 0.22));
                animGroup.add(lanternCore);

                const lanternCap = makeMesh(`lantern_cap_${endTag}_${sideTag}`, lanternCapGeo, matBrass);
                lanternCap.position.set(px, L.deckY + 0.85, sgnZ * (L.halfSnap - 0.22));
                animGroup.add(lanternCap);

                const merlon = makeMesh(`abutment_merlon_${endTag}_${sideTag}`, merlonGeo, matStone);
                merlon.position.set(px, L.deckY + L.parapetH * 0.5 - 0.02, sgnZ * (L.halfSnap - L.abutLen + 0.36));
                animGroup.add(merlon);
            }
        }

        // Hero Asymmetry: Mechanical control lever & inspection box on Entry +X flank
        if (sgnZ < 0) {
            const ctrlBox = markNamedPart(makeMesh('bridge_control_box', makeRoundedBox(0.20, 0.32, 0.28, 0.014, 1, 2.5), matIron));
            ctrlBox.position.set(L.pierCenterX + 0.12, L.deckY + 0.14, -L.abutCenterZ + 0.10);
            animGroup.add(ctrlBox);

            const leverShaft = makeMesh('bridge_control_lever', makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.30], [0.042, 0.32], [0.042, 0.36], [0, 0.37]], 8), matBrass);
            leverShaft.position.set(L.pierCenterX + 0.12, L.deckY + 0.28, -L.abutCenterZ + 0.10);
            leverShaft.rotation.x = 0.24;
            animGroup.add(leverShaft);
        }

        // 2. Stage 1 Outer Telescoping Stone Leaf (Prismatic Slide along Z)
        const s1Limits = dirZ > 0 ? [0, L.s1Stroke] : [-L.s1Stroke, 0];
        const s1Pivot = mountPivotAtLocal(`span_${endTag}_outer_pivot`, animGroup, [0, L.s1CenterY, sgnZ * L.s1RestZ], {
            role: 'telescoping_span_outer',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: s1Limits },
            defaultOpenRatio: L.extendRatio
        });
        const s1Offset = makeOffsetGroup(s1Pivot, `span_${endTag}_outer_offset`, {
            rot: [0, 0, 0],
            pos: [0, 0, dirZ * L.s1Stroke * L.extendRatio]
        });

        const s1Floor = markNamedPart(makeMesh(`span_${endTag}_outer_tray`, s1FloorGeo, matTrim));
        s1Floor.position.set(0, -0.125, 0);
        s1Offset.add(s1Floor);

        for (const sgnX of [-1, 1]) {
            const sideTag = sgnX > 0 ? 'l' : 'r';
            const girder = markNamedPart(makeMesh(`span_${endTag}_outer_girder_${sideTag}`, s1GirderGeo, matStone));
            girder.position.set(sgnX * 1.78, 0, 0);
            s1Offset.add(girder);

            const corbel = makeMesh(`span_${endTag}_outer_corbel_${sideTag}`, s1CorbelGeo, matTrim);
            corbel.position.set(sgnX * 1.76, -0.16, 0);
            s1Offset.add(corbel);

            for (const rz of [-0.36, 0.36]) {
                const roller = makeMesh(`span_${endTag}_roller_${sideTag}_${rz > 0 ? 'f' : 'b'}`, rollerGeo, matBrass);
                roller.rotation.z = Math.PI * 0.5;
                roller.position.set(sgnX * 1.915, -0.135, rz);
                s1Offset.add(roller);
            }

            if (L.hasParapets) {
                for (const pz of [-0.42, 0.42]) {
                    const post = makeMesh(`span_${endTag}_s1_post_${sideTag}_${pz > 0 ? 'f' : 'b'}`, railPostGeo, matIron);
                    post.position.set(sgnX * 1.78, 0.37, pz);
                    s1Offset.add(post);
                }
                const rail = makeMesh(`span_${endTag}_s1_rail_${sideTag}`, s1RailGeo, matBrass);
                rail.position.set(sgnX * 1.78, 0.54, 0);
                s1Offset.add(rail);
            }
        }

        // 3. Stage 2 Inner Telescoping Stone Leaf (Nested inside Stage 1)
        const s2Limits = dirZ > 0 ? [0, L.s2Stroke] : [-L.s2Stroke, 0];
        const s2Pivot = mountPivotAtLocal(`span_${endTag}_inner_pivot`, s1Offset, [0, L.s2LocalY, 0], {
            role: 'telescoping_span_inner',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: s2Limits },
            defaultOpenRatio: L.extendRatio
        });
        const s2Offset = makeOffsetGroup(s2Pivot, `span_${endTag}_inner_offset`, {
            rot: [0, 0, 0],
            pos: [0, 0, dirZ * L.s2Stroke * L.extendRatio]
        });

        const s2Deck = markNamedPart(makeMesh(`span_${endTag}_inner_deck`, s2DeckGeo, matStone));
        s2Deck.position.set(0, 0, 0);
        s2Offset.add(s2Deck);

        // Raised flagstone pavers on inner telescoping deck (solid >= 0.015m, no polygonOffset)
        const paverRows = [-0.32, 0.0, 0.32];
        const paverCols = [-1.10, -0.36, 0.36, 1.10];
        for (let r = 0; r < paverRows.length; r++) {
            for (let c = 0; c < paverCols.length; c++) {
                const pv = makeMesh(`paver_${endTag}_${r}_${c}`, s2PaverGeo, matPaver);
                pv.position.set(paverCols[c], 0.125, paverRows[r]);
                pv.rotation.y = (rand() - 0.5) * 0.03;
                s2Offset.add(pv);
            }
        }

        // Underside iron cross-truss bracing on inner deck
        makeStrutBetween(`span_${endTag}_under_brace_a`, [-1.35, -0.10, -0.38], [1.35, -0.10, 0.38], 0.032, matIron, { embed: 0.02, radialSeg: 6, parent: s2Offset });
        makeStrutBetween(`span_${endTag}_under_brace_b`, [1.35, -0.10, -0.38], [-1.35, -0.10, 0.38], 0.032, matIron, { embed: 0.02, radialSeg: 6, parent: s2Offset });

        // Interlocking bronze expansion-joint comb teeth at meeting seam (staggered in X)
        const toothXs = sgnZ < 0 ? [-1.20, -0.40, 0.40, 1.20] : [-0.80, 0.0, 0.80];
        for (let ti = 0; ti < toothXs.length; ti++) {
            const tooth = makeMesh(`expansion_tooth_${endTag}_${ti}`, toothGeo, matBrass);
            tooth.position.set(toothXs[ti], 0.095, dirZ * (L.s2Len * 0.5 + 0.012));
            s2Offset.add(tooth);
        }

        if (L.hasParapets) {
            for (const sgnX of [-1, 1]) {
                const sideTag = sgnX > 0 ? 'l' : 'r';
                for (const pz of [-0.36, 0.36]) {
                    const post = makeMesh(`span_${endTag}_s2_post_${sideTag}_${pz > 0 ? 'f' : 'b'}`, railPostGeo, matIron);
                    post.position.set(sgnX * 1.54, 0.30, pz);
                    s2Offset.add(post);
                }
                const rail = makeMesh(`span_${endTag}_s2_rail_${sideTag}`, s2RailGeo, matBrass);
                rail.position.set(sgnX * 1.54, 0.47, 0);
                s2Offset.add(rail);
            }
        }

        // Dynamic colliders for telescoping stages
        addAutoCollider(s1Offset, { name: `col_span_${endTag}_outer`, type: 'box', parentNode: s1Offset, layer: 'mechanism' });
        addAutoCollider(s2Offset, { name: `col_span_${endTag}_inner`, type: 'box', parentNode: s2Offset, layer: 'mechanism' });
    }

    // Dispose temporary shared geometries
    plinthGeo.dispose(); pierGeo.dispose(); bulkheadGeo.dispose(); bayFloorGeo.dispose();
    nicheGeoPosX.dispose(); nicheGeoNegX.dispose(); archSpandrelGeo.dispose();
    rackRailGeo.dispose(); rollerGeo.dispose(); gearGeo.dispose();
    lanternCoreGeo.dispose(); lanternCapGeo.dispose(); s1GirderGeo.dispose();
    s1FloorGeo.dispose(); s1CorbelGeo.dispose(); s2DeckGeo.dispose();
    s2PaverGeo.dispose(); toothGeo.dispose(); merlonGeo.dispose();
    railPostGeo.dispose(); s1RailGeo.dispose(); s2RailGeo.dispose();

    // Standard modular road/bridge boundary sockets & abutment colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(entryAbutMeshes, { name: 'col_abutment_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(exitAbutMeshes, { name: 'col_abutment_exit', type: 'box', parentNode: animGroup, layer: 'architecture' });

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