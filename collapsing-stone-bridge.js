// Asset: collapsing_stone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m fractured masonry arch bridge with sagging central slabs, grounded riverbed rubble, optional timber bracing & corner lantern bollards.

export const meta = {
    id: 'collapsing_stone_bridge',
    name: 'Collapsing Stone Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span', 'hazard_crossing'],
    sceneTags: ['bridge', 'stone', 'collapsing', 'ruin', 'arch', 'medieval', 'modular', 'chasm'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'sandstone_ruin', 'volcanic_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.4, min: 1.1, max: 1.7, step: 0.15 },
        collapseSeverity: { type: 'number', group: 'proportion', default: 0.6, min: 0.2, max: 1.0, step: 0.2 },
        hasTimberBracing: { type: 'boolean', group: 'structure', default: true },
        hasLanternBollards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Collapsing Granite Span',
            values: { colorway: 'mossy_granite', accentColor: '', archHeight: 1.4, collapseSeverity: 0.6, hasTimberBracing: true, hasLanternBollards: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ruined Crossing',
            values: { colorway: 'mossy_granite', accentColor: '', archHeight: 1.1, collapseSeverity: 0.2, hasTimberBracing: false, hasLanternBollards: false, nightMode: false }
        },
        grand_max: {
            label: 'High Chasm Braced',
            values: { colorway: 'sandstone_ruin', accentColor: '', archHeight: 1.7, collapseSeverity: 1.0, hasTimberBracing: true, hasLanternBollards: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Watch Night',
            values: { colorway: 'volcanic_basalt', accentColor: '#00E5FF', archHeight: 1.4, collapseSeverity: 0.8, hasTimberBracing: true, hasLanternBollards: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unbraced Fallen Arch',
            values: { colorway: 'sandstone_ruin', accentColor: '#FF9E2C', archHeight: 1.55, collapseSeverity: 0.8, hasTimberBracing: false, hasLanternBollards: true, nightMode: false }
        }
    },
    relatedAssets: ['stone_arch_bridge', 'broken_aqueduct_span', 'wooden_suspension_bridge', 'dungeon_stone_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_granite', 'sandstone_ruin', 'volcanic_basalt'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.1, 1.7, 1.4);
    const collapseSeverity = clamp(options.collapseSeverity, 0.2, 1.0, 0.6);
    const hasTimberBracing = options.hasTimberBracing !== undefined ? Boolean(options.hasTimberBracing) : true;
    const hasLanternBollards = options.hasLanternBollards !== undefined ? Boolean(options.hasLanternBollards) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, archHeight, collapseSeverity,
        hasTimberBracing, hasLanternBollards, nightMode
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_granite: {
            stone: '#7A828E', trim: '#5B626E', cobble: '#666E78', moss: '#4E7A48',
            wood: '#7A5130', iron: '#3A414A', glow: '#FF9E2C', sealBg: '#525964'
        },
        sandstone_ruin: {
            stone: '#C6A982', trim: '#9B7F5B', cobble: '#B2946C', moss: '#6D7E4E',
            wood: '#6E4726', iron: '#43403D', glow: '#FF9E2C', sealBg: '#8A6F4E'
        },
        volcanic_basalt: {
            stone: '#484D56', trim: '#2F343C', cobble: '#3B4048', moss: '#3B5C4E',
            wood: '#5A3A22', iron: '#6A7482', glow: '#00E5FF', sealBg: '#272C34'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.4,
        parapetW: 0.56,
        totalW: 4.52,
        footingH: 0.28,
        archH: archHeight,
        deckThick: 0.26,
        deckTopY: archHeight + 0.26,
        parapetH: 0.66,
        abutLen: 1.84 - collapseSeverity * 0.24,
        chasmHalfZ: 3.0 - (1.84 - collapseSeverity * 0.24),
        slabTilt: 0.14 + collapseSeverity * 0.32,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45),
        hasTimberBracing,
        hasLanternBollards
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'primary_surface', {
        color: pal.cobble, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matMoss = makeMat('mat_bridge_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.91, metalness: 0.01
    });
    const matWood = makeMat('mat_bridge_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_bridge_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('mat_bridge_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.sealBg;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 26);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.56, 68, Math.PI, 0, false);
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#E6DCC8';
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.5 - 80, h * 0.56, 160, 14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIADUCT IV', w * 0.5, h * 0.78, w - 56);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.08, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_timber) matByName.mat_bridge_timber.color.set(p.wood);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_lantern) {
            matByName.mat_bridge_lantern.color.set(g);
            setDayEmissive(matByName.mat_bridge_lantern, g, 0.22);
            setNightEmissive(matByName.mat_bridge_lantern, g, 1.55);
        }
    });

    const abutNodes = { n: [], s: [] };
    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.46, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const nicheGeoL = makeRecessedPanel(0.14, 0.52, 0.70, 0.08, 0.085, 0.012, { upAxis: '+x' });
    const nicheGeoR = makeRecessedPanel(0.14, 0.52, 0.70, 0.08, 0.085, 0.012, { upAxis: '-x' });
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.24, 0.28, 0.018, 1, L.smoothness));

    const pierBodyH = L.archH - L.footingH + 0.04;
    const pierBodyLen = L.abutLen - 0.14;

    const archSpanPts = [
        [0.0, 0.0],
        [0.86, 0.0],
        [0.98, pierBodyH * 0.48],
        [0.62, pierBodyH * 0.88],
        [0.0, pierBodyH]
    ];
    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archSpanPts, 0.44, 0.022, {
        axis: 'x', cornerRadius: 0.02, bevelSegments: 2
    }));

    let crestHostParapet = null;

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'n' : 's';
        const abutCenterZ = endSgn * (L.halfSnap - L.abutLen * 0.5);
        const pierCenterZ = endSgn * (L.halfSnap - pierBodyLen * 0.5);

        const footing = markNamedPart(makeMesh(
            `bridge_footing_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.18, L.footingH, L.abutLen + 0.08, 0.024, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
            matTrim
        ));
        footing.position.set(0, L.footingH * 0.5, endSgn * (L.halfSnap - (L.abutLen + 0.08) * 0.5));
        animGroup.add(footing);
        abutNodes[endTag].push(footing);

        const pierBody = markNamedPart(makeMesh(
            `bridge_abutment_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.12, pierBodyH, pierBodyLen, 0.026, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
            matStone
        ));
        pierBody.position.set(0, L.footingH - 0.02 + pierBodyH * 0.5, pierCenterZ);
        animGroup.add(pierBody);
        abutNodes[endTag].push(pierBody);

        const deckSlab = markNamedPart(makeMesh(
            `bridge_deck_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.roadW + 0.04, L.deckThick, L.abutLen, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
            matCobble
        ));
        deckSlab.position.set(0, L.archH + L.deckThick * 0.5, abutCenterZ);
        animGroup.add(deckSlab);
        abutNodes[endTag].push(deckSlab);

        const curbStripGeo = makeRoundedBox(0.14, 0.018, L.abutLen - 0.12, 0.004, 1, 2.5);
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const curbStrip = makeMesh(`bridge_cobble_strip_${endTag}_${xTag}`, curbStripGeo, matTrim);
            curbStrip.position.set(xSgn * (L.roadW * 0.5 - 0.24), L.deckTopY + 0.009, abutCenterZ);
            animGroup.add(curbStrip);

            const rib = makeMesh(`bridge_arch_rib_${endTag}_${xTag}`, archRibGeo, matTrim);
            const ribZ = endSgn * (L.halfSnap - pierBodyLen + 0.06);
            rib.position.set(xSgn * (L.totalW * 0.5 - 0.30), L.footingH - 0.01, ribZ);
            if (endSgn > 0) rib.rotation.y = Math.PI;
            animGroup.add(rib);

            for (let v = 0; v < 3; v++) {
                const t = (v + 0.5) / 3;
                const vz = ribZ - endSgn * (0.28 + t * 0.62);
                const vy = L.footingH + pierBodyH * (0.28 + t * 0.62);
                const vStone = makeMesh(`bridge_voussoir_${endTag}_${xTag}_${v + 1}`, voussoirGeo, v % 2 === 0 ? matStone : matTrim);
                vStone.position.set(xSgn * (L.totalW * 0.5 - 0.28), vy, vz);
                vStone.rotation.x = endSgn * (0.45 - t * 0.32);
                animGroup.add(vStone);
            }

            const niche = makeMesh(
                `bridge_flank_niche_${endTag}_${xTag}`,
                xSgn > 0 ? nicheGeoL : nicheGeoR,
                matTrim
            );
            niche.position.set(xSgn * (L.totalW * 0.5 - 0.05), L.footingH + pierBodyH * 0.52, pierCenterZ);
            animGroup.add(niche);

            const pLen = L.abutLen - 0.06 - (xSgn === endSgn ? 0.16 : 0.0);
            const pCenterZ = endSgn * (L.halfSnap - pLen * 0.5);
            const parapetX = xSgn * (L.roadW * 0.5 + L.parapetW * 0.5);
            const parapet = markNamedPart(makeMesh(
                `bridge_parapet_${endTag}_${xTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW, L.parapetH, pLen, 0.022, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
                matStone
            ));
            parapet.position.set(parapetX, L.deckTopY - 0.02 + L.parapetH * 0.5, pCenterZ);
            animGroup.add(parapet);
            abutNodes[endTag].push(parapet);

            if (endTag === 's' && xTag === 'l') crestHostParapet = parapet;

            const coping = makeMesh(
                `bridge_coping_${endTag}_${xTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.08, 0.11, pLen - 0.04, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
                matTrim
            );
            coping.position.set(parapetX, L.deckTopY + L.parapetH + 0.035, endSgn * (L.halfSnap - (pLen - 0.04) * 0.5));
            animGroup.add(coping);

            const brokenEndStone = makeMesh(
                `bridge_broken_merlon_${endTag}_${xTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW - 0.06, L.parapetH * 0.55, 0.34, 0.02, 1, L.smoothness)),
                matTrim
            );
            brokenEndStone.position.set(parapetX, L.deckTopY + L.parapetH * 0.26, endSgn * (L.halfSnap - pLen - 0.10));
            brokenEndStone.rotation.set(endSgn * -0.12, (rand() - 0.5) * 0.08, xSgn * 0.06);
            animGroup.add(brokenEndStone);
        }
        curbStripGeo.dispose();

        const drain = markNamedPart(makeMesh(`bridge_drain_${endTag}`, drainGeo, matIron));
        drain.position.set(endSgn * (L.roadW * 0.5 - 0.34), L.deckTopY - 0.018, endSgn * (L.halfSnap - 0.58));
        animGroup.add(drain);

        const slabLen = Math.min(L.chasmHalfZ * 0.84, 1.05);
        const pivotZ = endSgn * L.chasmHalfZ;
        const saggingMain = markNamedPart(makeMesh(
            `bridge_collapsing_slab_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.roadW * 0.58, L.deckThick - 0.03, slabLen, 0.02, 1, L.smoothness)),
            matCobble
        ));
        saggingMain.position.set(
            endSgn * -0.32,
            L.archH + L.deckThick * 0.44 - Math.sin(L.slabTilt) * (slabLen * 0.44),
            pivotZ - endSgn * (Math.cos(L.slabTilt) * (slabLen * 0.42) - 0.10)
        );
        saggingMain.rotation.set(endSgn * -L.slabTilt, endSgn * 0.05, endSgn * 0.04);
        animGroup.add(saggingMain);

        const saggingSide = makeMesh(
            `bridge_fractured_slab_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.roadW * 0.34, L.deckThick - 0.05, slabLen * 0.78, 0.018, 1, L.smoothness)),
            matStone
        );
        const sideTilt = L.slabTilt * 0.74;
        saggingSide.position.set(
            endSgn * 0.92,
            L.archH + L.deckThick * 0.42 - Math.sin(sideTilt) * (slabLen * 0.34),
            pivotZ - endSgn * (Math.cos(sideTilt) * (slabLen * 0.34) - 0.12)
        );
        saggingSide.rotation.set(endSgn * -sideTilt, endSgn * -0.07, endSgn * -0.06);
        animGroup.add(saggingSide);
    }

    drainGeo.dispose();
    nicheGeoL.dispose();
    nicheGeoR.dispose();
    voussoirGeo.dispose();
    archRibGeo.dispose();

    if (crestHostParapet) {
        mountSurfaceDecal('bridge_crest_plaque', crestHostParapet, decalCrest, [0.46, 0.46], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const rubbleNodes = [];
    const riverbedSlab = markNamedPart(makeMesh(
        'bridge_chasm_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.24, 0.14, L.chasmHalfZ * 2 + 0.30, 0.024, 1, L.smoothness)),
        matMoss
    ));
    riverbedSlab.position.set(0, 0.07, 0);
    animGroup.add(riverbedSlab);
    rubbleNodes.push(riverbedSlab);

    for (let m = 0; m < 2; m++) {
        const moundGeo = makeFaceted(makeSmoothBlob(0.68, {
            wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.05, seed: 31 + m * 17
        }));
        const mound = makeMesh(`bridge_rubble_mound_${m + 1}`, moundGeo, m === 0 ? matTrim : matMoss);
        mound.position.set(m === 0 ? -0.68 : 0.72, 0.16, m === 0 ? -0.22 : 0.28);
        animGroup.add(mound);
        rubbleNodes.push(mound);
    }

    const fallenSpecs = [
        { pos: [0.0, 0.24, 0.04], size: [0.76, 0.28, 0.58], rot: [0.18, 0.42, -0.22], mat: matStone },
        { pos: [-0.84, 0.26, -0.26], size: [0.64, 0.24, 0.48], rot: [-0.24, -0.35, 0.16], mat: matCobble },
        { pos: [0.92, 0.25, 0.22], size: [0.58, 0.26, 0.52], rot: [0.22, 0.65, 0.28], mat: matTrim },
        { pos: [-0.36, 0.22, 0.54], size: [0.52, 0.22, 0.40], rot: [-0.15, 0.28, -0.32], mat: matStone },
        { pos: [0.46, 0.20, -0.52], size: [0.56, 0.20, 0.44], rot: [0.30, -0.52, 0.14], mat: matCobble },
        { pos: [-1.32, 0.22, 0.34], size: [0.46, 0.24, 0.42], rot: [0.14, 0.82, -0.18], mat: matTrim },
        { pos: [1.28, 0.21, -0.38], size: [0.48, 0.22, 0.38], rot: [-0.28, -0.74, 0.20], mat: matStone }
    ];
    for (let i = 0; i < fallenSpecs.length; i++) {
        const f = fallenSpecs[i];
        const block = makeMesh(
            `bridge_fallen_stone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(f.size[0], f.size[1], f.size[2], 0.022, 1, L.smoothness)),
            f.mat
        );
        block.position.set(f.pos[0], f.pos[1], f.pos[2]);
        block.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
        animGroup.add(block);
        rubbleNodes.push(block);
    }

    const timberNodes = [];
    if (L.hasTimberBracing) {
        const beamSpan = L.chasmHalfZ * 2 + 1.10;
        const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.14, beamSpan, 0.014, 1, 2.5));
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.17, 0.18, 0.01, 1, 2.6));
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const rx = xSgn * 0.78;
            const runner = markNamedPart(makeMesh(`timber_runner_${xTag}`, runnerGeo, matWood));
            runner.position.set(rx, L.deckTopY + 0.06, 0);
            animGroup.add(runner);
            timberNodes.push(runner);

            for (const endSgn of [-1, 1]) {
                const endTag = endSgn < 0 ? 'n' : 's';
                const clampMesh = makeMesh(`iron_runner_clamp_${endTag}_${xTag}`, clampGeo, matIron);
                clampMesh.position.set(rx, L.deckTopY + 0.065, endSgn * (L.chasmHalfZ + 0.34));
                animGroup.add(clampMesh);

                makeStrutBetween(
                    `timber_brace_${endTag}_${xTag}`,
                    [rx, L.footingH + 0.18, endSgn * (L.halfSnap - pierBodyLen + 0.08)],
                    [rx, L.deckTopY + 0.02, endSgn * (L.chasmHalfZ * 0.32)],
                    [0.085, 0.075], matWood, { embed: 0.06, radialSeg: 8, parent: animGroup }
                );
            }
        }
        runnerGeo.dispose();
        clampGeo.dispose();

        const plankCount = 7;
        const plankSpanZ = L.chasmHalfZ * 2 + 0.44;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.26, 0.07, 0.28, 0.012, 1, 2.5));
        for (let p = 0; p < plankCount; p++) {
            const pz = -plankSpanZ * 0.5 + (p + 0.5) * (plankSpanZ / plankCount);
            const plank = makeMesh(`timber_plank_${p + 1}`, plankGeo, matWood);
            plank.position.set((rand() - 0.5) * 0.08, L.deckTopY + 0.16, pz);
            plank.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.03);
            animGroup.add(plank);
            timberNodes.push(plank);
        }
        plankGeo.dispose();
    }

    if (L.hasLanternBollards) {
        const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.34, 0.58, 0.024, 1, L.smoothness));
        const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.10, 0.46, 0.016, 1, L.smoothness));
        const lanternCoreGeo = makeRoundedBox(0.18, 0.26, 0.18, 0.024, 1, 2.6);
        const lanternHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.0], [0.22, 0.0], [0.20, 0.04], [0.11, 0.14], [0.03, 0.20], [0, 0.22]
        ], 8));
        const cageBarGeo = makeRoundedBox(0.028, 0.28, 0.028, 0.005, 1, 2.5);

        for (const endSgn of [-1, 1]) {
            const endTag = endSgn < 0 ? 'n' : 's';
            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                const bx = xSgn * (L.roadW * 0.5 + L.parapetW * 0.5);
                const bz = endSgn * (L.halfSnap - 0.34);
                const by = L.deckTopY + L.parapetH + 0.06;
                const isTiltedHero = endSgn > 0 && xSgn > 0;

                const bollardGroup = K.makeGroup(`lantern_bollard_${endTag}_${xTag}`);
                bollardGroup.position.set(bx, by, bz);
                if (isTiltedHero) bollardGroup.rotation.set(0.06, 0.08, -0.07);
                animGroup.add(bollardGroup);

                const baseM = markNamedPart(makeMesh(`bollard_plinth_${endTag}_${xTag}`, bollardBaseGeo, matTrim));
                baseM.position.set(0, 0.15, 0);
                bollardGroup.add(baseM);

                const capM = makeMesh(`bollard_cap_${endTag}_${xTag}`, bollardCapGeo, matStone);
                capM.position.set(0, 0.36, 0);
                bollardGroup.add(capM);

                const coreM = makeMesh(`bollard_lantern_core_${endTag}_${xTag}`, lanternCoreGeo, matGlow, false);
                coreM.position.set(0, 0.54, 0);
                bollardGroup.add(coreM);

                const hoodM = makeMesh(`bollard_lantern_hood_${endTag}_${xTag}`, lanternHoodGeo, matIron);
                hoodM.position.set(0, 0.66, 0);
                bollardGroup.add(hoodM);

                for (const cx of [-0.11, 0.11]) {
                    for (const cz of [-0.11, 0.11]) {
                        const bar = makeMesh(`bollard_cage_${endTag}_${xTag}_${cx > 0 ? 'p' : 'm'}${cz > 0 ? 'p' : 'm'}`, cageBarGeo, matIron);
                        bar.position.set(cx, 0.54, cz);
                        bollardGroup.add(bar);
                    }
                }
            }
        }
        bollardBaseGeo.dispose();
        bollardCapGeo.dispose();
        lanternCoreGeo.dispose();
        lanternHoodGeo.dispose();
        cageBarGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(abutNodes.n, { name: 'col_bridge_abutment_n', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(abutNodes.s, { name: 'col_bridge_abutment_s', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rubbleNodes, { name: 'col_bridge_chasm_rubble', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (timberNodes.length > 0) {
        addAutoCollider(timberNodes, { name: 'col_bridge_timber_span', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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