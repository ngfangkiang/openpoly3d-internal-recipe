// Asset: arena_footbridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arena pedestrian footbridge with under-deck arch spandrels,
// stanchion truss railings, corner lantern bollards, and optional overhead gate arch.

export const meta = {
    id: 'arena_footbridge',
    name: 'Arena Footbridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'pedestrian_walkway', 'tiling_surface'],
    sceneTags: ['arena', 'footbridge', 'bridge', 'walkway', 'stadium', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colosseum_stone', options: ['colosseum_stone', 'cyber_stadium', 'champion_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.90, max: 1.85, step: 0.05 },
        stanchionCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCanopyArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Colosseum Gate Span', values: { colorway: 'colosseum_stone', accentColor: '', archHeight: 1.35, stanchionCount: 3, hasCanopyArch: true, nightMode: false } },
        compact_min: { label: 'Open Low Promenade', values: { colorway: 'colosseum_stone', accentColor: '', archHeight: 0.90, stanchionCount: 2, hasCanopyArch: false, nightMode: false } },
        grand_max: { label: 'Grand Champion Arch', values: { colorway: 'champion_steel', accentColor: '', archHeight: 1.85, stanchionCount: 4, hasCanopyArch: true, nightMode: false } },
        night_or_state: { label: 'Cyber Stadium Night', values: { colorway: 'cyber_stadium', accentColor: '#00E5FF', archHeight: 1.45, stanchionCount: 3, hasCanopyArch: true, nightMode: true } },
        alt_silhouette: { label: 'Steel Open Truss', values: { colorway: 'champion_steel', accentColor: '#FF9E2C', archHeight: 1.15, stanchionCount: 4, hasCanopyArch: false, nightMode: false } }
    },
    relatedAssets: ['arena_gate_archway', 'arena_spectator_bleacher', 'arena_torch_brazier', 'stone_viaduct_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colosseum_stone', 'cyber_stadium', 'champion_steel'], 'colosseum_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.90, 1.85, 1.35);
    const stanchionCount = clampInt(options.stanchionCount, 2, 4, 3);
    const hasCanopyArch = options.hasCanopyArch !== undefined ? Boolean(options.hasCanopyArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, stanchionCount, hasCanopyArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        colosseum_stone: { stone: '#8E887E', deck: '#6D6963', trim: '#C93B4B', metal: '#4B535E', brass: '#D4A24C', glow: '#FF9E2C', signBg: '#2C2824' },
        cyber_stadium: { stone: '#323945', deck: '#252A33', trim: '#2F6FD6', metal: '#8C99A8', brass: '#B8C4D0', glow: '#00E5FF', signBg: '#161B24' },
        champion_steel: { stone: '#68717D', deck: '#474E58', trim: '#2E6F40', metal: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C', signBg: '#1E242B' }
    };
    const pal = PALETTES[colorway] || PALETTES.colosseum_stone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        pierH: 0.72,
        deckW: 3.40,
        deckH: 0.26,
        deckTopY: 0.98,
        curbW: 0.36,
        curbH: 0.20,
        curbTopY: 1.18,
        curbCenterX: 1.74,
        railTopY: 2.02,
        railMidY: 1.58,
        archH: archHeight,
        archCrownY: 0.98 + archHeight + 1.15,
        signY: 0.98 + archHeight + 0.72,
        stanchions: stanchionCount,
        hasCanopy: hasCanopyArch ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.64, metalness: 0.04
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalEmblemMat = makeCanvasDecal('mat_arena_deck_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39, 9, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA', cx, cy - 22, w * 0.56);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('SPAN 01', cx, cy + 38, w * 0.52);
    }, {
        width: 512, height: 512, clipCircle: true, transparent: true,
        roughness: 0.72, metalness: 0.06, polygonOffset: true
    });

    const decalSignMat = makeCanvasDecal('mat_arena_gate_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(24, 24, 28, h - 48);
        ctx.fillRect(w - 52, 24, 28, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA WALKWAY', w * 0.5, h * 0.42, w * 0.74);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('GATE SECTOR 01  •  NORTH SPAN', w * 0.5, h * 0.74, w * 0.72);
    }, {
        width: 512, height: 192, transparent: false,
        roughness: 0.32, metalness: 0.12, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colosseum_stone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
        if (matByName.mat_arena_gate_sign) {
            setDayEmissive(matByName.mat_arena_gate_sign, g, 0.12);
            setNightEmissive(matByName.mat_arena_gate_sign, g, 0.65);
        }
    });

    // 1. Primary Structural Deck, Under-Girder, Abutment Piers & Arch Spandrels
    const deckSlab = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matDeck
    ));
    deckSlab.position.set(0, L.pierH + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const underGirder = markNamedPart(makeMesh(
        'bridge_under_girder',
        makeRoundedBox(2.36, 0.22, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matMetal
    ));
    underGirder.position.set(0, L.pierH - 0.09, 0);
    animGroup.add(underGirder);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.72, L.pierH + 0.02, 0.74, 0.024, 1, L.smooth));
    const pierFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.92, 0.14, 0.86, 0.020, 1, L.smooth));
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const pz = sz * 2.58;
        const pier = markNamedPart(makeMesh(`bridge_abutment_${tag}`, pierGeo, matStone));
        pier.position.set(0, (L.pierH + 0.02) * 0.5, pz);
        animGroup.add(pier);

        const foot = makeMesh(`bridge_abutment_foot_${tag}`, pierFootGeo, matStone);
        foot.position.set(0, 0.07, pz);
        animGroup.add(foot);
    }
    pierGeo.dispose();
    pierFootGeo.dispose();

    const spandrelPts = [
        [2.44, L.pierH + 0.04],
        [-2.44, L.pierH + 0.04],
        [-2.44, 0.04],
        [-2.16, 0.04]
    ];
    const archSamples = 10;
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const u = -2.16 + t * 4.32;
        const normU = u / 2.16;
        const v = 0.06 + (L.pierH - 0.16) * (1 - normU * normU);
        spandrelPts.push([u, v]);
    }
    spandrelPts.push([2.44, 0.04]);

    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, 0.26, 0.016, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const spandrel = markNamedPart(makeMesh(`bridge_arch_spandrel_${tag}`, spandrelGeo, matStone));
        spandrel.position.set(sx * 1.46, 0, 0);
        animGroup.add(spandrel);
    }
    spandrelGeo.dispose();

    for (const tz of [-1.25, 0, 1.25]) {
        makeStrutBetween(`under_cross_tie_${tz}`, [-1.42, L.pierH - 0.10, tz], [1.42, L.pierH - 0.10, tz], 0.045, matMetal, { embed: 0.04, radialSeg: 6, parent: animGroup });
    }

    // 2. Deck Walkway Relief: Raised Tactile Markings, Expansion Joints, Recessed Drains & Emblem
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.04, 0.018, 0.18, 0.004, 1, 2.6));
    for (const sz of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${sz > 0 ? 'front' : 'rear'}`, expJointGeo, matMetal));
        ej.position.set(0, L.deckTopY + 0.007, sz * 2.86);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashGeo = makeRoundedBox(0.16, 0.015, 0.72, 0.004, 1, 2.6);
    for (const dz of [-1.95, 1.95]) {
        const dash = makeMesh(`bridge_center_guide_${dz > 0 ? 'front' : 'rear'}`, dashGeo, matTrim);
        dash.position.set(0, L.deckTopY + 0.0075, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const edgeStripGeo = makeRoundedBox(0.11, 0.015, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.30, 0.06, 0.44, 0.036, 0.038, 0.006, { upAxis: '+y' });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strip = makeMesh(`bridge_tread_edge_${tag}`, edgeStripGeo, matTrim);
        strip.position.set(sx * 1.38, L.deckTopY + 0.0075, 0);
        animGroup.add(strip);

        const drain = markNamedPart(makeMesh(`bridge_deck_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sx * 1.18, L.deckTopY - 0.022, sx * 1.48);
        animGroup.add(drain);
    }
    edgeStripGeo.dispose();
    drainGeo.dispose();

    mountSurfaceDecal('arena_deck_emblem', deckSlab, decalEmblemMat, [1.55, 1.55], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Raised Curbs, Modular Handrails, Stanchions, Truss Bracing & Corner Lantern Bollards
    const curbHFull = L.curbTopY - (L.pierH + 0.02);
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, curbHFull, L.snap, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.08, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.055, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));

    const postH = L.railTopY - L.curbTopY + 0.04;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, postH, 0.14, 0.016, 1, L.smooth));
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.06, 0.16, 0.014, 1, L.smooth));

    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.86, 0.26, 0.022, 1, L.smooth));
    const bollardCoreGeo = makeRoundedBox(0.16, 0.24, 0.16, 0.018, 1, 2.5);
    const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.08, 0.28, 0.018, 1, L.smooth));

    const stanchionZs = [];
    for (let i = 0; i < L.stanchions; i++) {
        const t = L.stanchions === 1 ? 0.5 : i / (L.stanchions - 1);
        stanchionZs.push(-1.85 + t * 3.70);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * L.curbCenterX;

        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matStone));
        curb.position.set(cx, L.pierH + 0.02 + curbHFull * 0.5, 0);
        animGroup.add(curb);

        const topRail = markNamedPart(makeMesh(`bridge_handrail_top_${tag}`, topRailGeo, matMetal));
        topRail.position.set(cx, L.railTopY, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`bridge_handrail_mid_${tag}`, midRailGeo, matMetal);
        midRail.position.set(cx, L.railMidY, 0);
        animGroup.add(midRail);

        for (let i = 0; i < stanchionZs.length; i++) {
            const pz = stanchionZs[i];
            const post = makeMesh(`bridge_stanchion_${tag}_${i + 1}`, postGeo, matMetal);
            post.position.set(cx, L.curbTopY - 0.04 + postH * 0.5, pz);
            animGroup.add(post);

            const finial = makeMesh(`bridge_finial_${tag}_${i + 1}`, finialGeo, matBrass);
            finial.position.set(cx, L.railTopY + 0.06, pz);
            animGroup.add(finial);

            if (i < stanchionZs.length - 1) {
                const nextZ = stanchionZs[i + 1];
                makeStrutBetween(
                    `rail_diag_a_${tag}_${i + 1}`,
                    [cx, L.curbTopY + 0.04, pz],
                    [cx, L.railMidY, nextZ],
                    0.022, matMetal, { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `rail_diag_b_${tag}_${i + 1}`,
                    [cx, L.railMidY, pz],
                    [cx, L.curbTopY + 0.04, nextZ],
                    0.022, matMetal, { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
        }

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'front' : 'rear';
            const bz = sz * 2.66;
            const bBase = markNamedPart(makeMesh(`lantern_pedestal_${tag}_${zTag}`, bollardBaseGeo, matStone));
            bBase.position.set(cx, L.curbTopY - 0.03 + 0.43, bz);
            animGroup.add(bBase);

            const bCore = makeMesh(`lantern_core_${tag}_${zTag}`, bollardCoreGeo, matGlow, false);
            bCore.position.set(cx, L.curbTopY + 0.94, bz);
            animGroup.add(bCore);

            const bCap = makeMesh(`lantern_cap_${tag}_${zTag}`, bollardCapGeo, matBrass);
            bCap.position.set(cx, L.curbTopY + 1.09, bz);
            animGroup.add(bCap);
        }
    }
    curbGeo.dispose();
    topRailGeo.dispose();
    midRailGeo.dispose();
    postGeo.dispose();
    finialGeo.dispose();
    bollardBaseGeo.dispose();
    bollardCoreGeo.dispose();
    bollardCapGeo.dispose();

    // 4. Optional Overhead Arena Canopy Arch & Dual-Sided Gate Signboard
    if (L.hasCanopy) {
        const archPts = [];
        const archRadii = [];
        const segs = 16;
        const archBaseY = L.curbTopY - 0.04;
        const archRise = L.archCrownY - archBaseY;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = Math.PI * (1 - t);
            const x = Math.cos(ang) * L.curbCenterX;
            const y = archBaseY + Math.sin(ang) * archRise;
            archPts.push([x, y, 0]);
            const rArch = 0.115 - Math.sin(ang) * 0.020;
            archRadii.push(rArch);
        }

        const overheadArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 18, 8, {
            profile: 'rect', squareness: 0.55, capEnds: true
        }));
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.16, 0.30, 0.018, 1, L.smooth));
        const archZ = 1.25;

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'front' : 'rear';
            const rib = markNamedPart(makeMesh(`arena_overhead_arch_${zTag}`, overheadArchGeo, matMetal));
            rib.position.set(0, 0, sz * archZ);
            animGroup.add(rib);

            for (const sx of [-1, 1]) {
                const shoe = makeMesh(`arch_base_shoe_${zTag}_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matBrass);
                shoe.position.set(sx * L.curbCenterX, L.curbTopY + 0.05, sz * archZ);
                animGroup.add(shoe);
            }
        }
        overheadArchGeo.dispose();
        shoeGeo.dispose();

        // Longitudinal overhead tie-beams & cross-brace at crown and shoulders
        makeStrutBetween('arch_crown_tie', [0, L.archCrownY, -archZ], [0, L.archCrownY, archZ], 0.055, matBrass, { embed: 0.04, radialSeg: 6, parent: animGroup });
        for (const sx of [-1, 1]) {
            const shAng = Math.PI * 0.32;
            const shX = sx * Math.cos(shAng) * L.curbCenterX;
            const shY = archBaseY + Math.sin(shAng) * archRise;
            makeStrutBetween(`arch_shoulder_tie_${sx > 0 ? 'l' : 'r'}`, [shX, shY, -archZ], [shX, shY, archZ], 0.045, matMetal, { embed: 0.04, radialSeg: 6, parent: animGroup });
        }

        // Suspended dual-sided arena gate signboard
        const signFrame = markNamedPart(makeMesh(
            'arena_gate_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(2.14, 0.48, 0.14, 0.022, 1, L.smooth)),
            matMetal
        ));
        signFrame.position.set(0, L.signY, 0);
        animGroup.add(signFrame);

        const signStrip = makeMesh(
            'arena_sign_light_strip',
            makeRoundedBox(1.88, 0.036, 0.16, 0.008, 1, 2.6),
            matGlow,
            false
        );
        signStrip.position.set(0, L.signY - 0.25, 0);
        animGroup.add(signStrip);

        for (const sx of [-1, 1]) {
            const hx = sx * 0.78;
            const hyTop = archBaseY + Math.sin(Math.acos(Math.min(0.95, Math.abs(hx) / L.curbCenterX))) * archRise;
            makeStrutBetween(`sign_hanger_${sx > 0 ? 'l' : 'r'}_front`, [hx, L.signY + 0.20, 0.03], [hx, hyTop, archZ * 0.45], 0.024, matBrass, { embed: 0.03, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`sign_hanger_${sx > 0 ? 'l' : 'r'}_rear`, [hx, L.signY + 0.20, -0.03], [hx, hyTop, -archZ * 0.45], 0.024, matBrass, { embed: 0.03, radialSeg: 6, parent: animGroup });
        }

        mountSurfaceDecal('arena_sign_decal_front', signFrame, decalSignMat, [1.94, 0.38], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('arena_sign_decal_back', signFrame, decalSignMat, [1.94, 0.38], { face: '-z', surfaceOffset: 0.0045 });
    }

    // 5. Modular 6m Bridge Ports & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0], halfExtents: [L.deckW * 0.5, L.deckTopY * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    for (const sx of [-1, 1]) {
        const railH = L.railTopY - L.pierH;
        addCollider({
            name: `col_bridge_railing_${sx > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sx * L.curbCenterX, L.pierH + railH * 0.5, 0],
            halfExtents: [L.curbW * 0.5, railH * 0.5, L.snap * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}