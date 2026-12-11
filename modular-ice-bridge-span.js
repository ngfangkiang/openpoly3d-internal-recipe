// Asset: modular_ice_bridge_span | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_ice_bridge_span',
    name: 'Modular Ice Bridge Span',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'ice', 'glacial', 'arctic', 'arch', 'modular', 'span', 'frozen'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_nordic', 'obsidian_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.3, min: 0.9, max: 1.7, step: 0.1 },
        cleatPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasBalustrade: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Arch Span', values: { colorway: 'glacier_cyan', accentColor: '', archHeight: 1.3, cleatPairs: 3, hasBalustrade: true, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Open Ice Causeway', values: { colorway: 'glacier_cyan', accentColor: '', archHeight: 0.9, cleatPairs: 2, hasBalustrade: false, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'High Aurora Viaduct', values: { colorway: 'aurora_nordic', accentColor: '', archHeight: 1.7, cleatPairs: 5, hasBalustrade: true, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Frost Night', values: { colorway: 'obsidian_frost', accentColor: '#00E5FF', archHeight: 1.4, cleatPairs: 4, hasBalustrade: true, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Lantern-Lit Crossing', values: { colorway: 'aurora_nordic', accentColor: '#FF9E2C', archHeight: 1.1, cleatPairs: 3, hasBalustrade: false, hasLanterns: true, nightMode: false } }
    },
    relatedAssets: ['modular_ice_bridge_ramp', 'frozen_bridge_gatehouse', 'arctic_ice_pier_pillar', 'nordic_frost_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_nordic', 'obsidian_frost'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.9, 1.7, 1.3);
    const cleatPairs = clampInt(options.cleatPairs, 2, 5, 3);
    const hasBalustrade = options.hasBalustrade !== undefined ? Boolean(options.hasBalustrade) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, cleatPairs, hasBalustrade, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: { ice: '#8EDCF5', iceDeep: '#56A9CE', stone: '#7C8B9B', snow: '#EEF6FC', iron: '#3A4654', brass: '#D4A857', glow: '#00E5FF' },
        aurora_nordic: { ice: '#9EE8E0', iceDeep: '#4B96A8', stone: '#6E798A', snow: '#F2F7FB', iron: '#434E5E', brass: '#DFB360', glow: '#4CFFB8' },
        obsidian_frost: { ice: '#5D89A8', iceDeep: '#32526B', stone: '#3E4652', snow: '#DCE9F5', iron: '#2A303A', brass: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.04,
        curbW: 0.68,
        totalW: 5.40,
        archH: archHeight,
        deckH: 0.28,
        curbH: 0.20,
        deckTopY: archHeight + 0.28,
        curbTopY: archHeight + 0.48,
        pierD: 0.84,
        pierZ: 2.58,
        railH: 0.80,
        smooth: roleProfile.smoothness || 2.45
    });

    const matIceDeck = makeMat('mat_bridge_ice_deck', 'glass_clear', {
        color: pal.ice, roughness: 0.16, metalness: 0.08,
        clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const matIceCrystal = makeMat('mat_bridge_ice_crystal', 'primary_surface', {
        color: pal.iceDeep, roughness: 0.20, metalness: 0.12,
        clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'cool'
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSnow = makeMat('mat_bridge_snow', 'secondary_trim', {
        color: pal.snow, roughness: 0.90, metalness: 0.0, aoMode: 'cool'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_bridge_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFrostDecal = makeCanvasDecal('mat_bridge_frost_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(238, 248, 255, 0.88)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(130, 224, 255, 0.72)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rInner = w * 0.12;
            const rOuter = i % 2 === 0 ? w * 0.35 : w * 0.26;
            ctx.strokeStyle = i % 2 === 0 ? 'rgba(244, 252, 255, 0.92)' : 'rgba(145, 228, 255, 0.78)';
            ctx.lineWidth = i % 2 === 0 ? 8 : 5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
            ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
            ctx.stroke();

            if (i % 2 === 0) {
                const bx = cx + Math.cos(ang) * (w * 0.25);
                const by = cy + Math.sin(ang) * (w * 0.25);
                for (const s of [-1, 1]) {
                    const twigAng = ang + s * 0.72;
                    ctx.beginPath();
                    ctx.moveTo(bx, by);
                    ctx.lineTo(bx + Math.cos(twigAng) * (w * 0.08), by + Math.sin(twigAng) * (w * 0.08));
                    ctx.stroke();
                }
            }
        }
        ctx.fillStyle = 'rgba(230, 248, 255, 0.90)';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.24, metalness: 0.08,
        clipCircle: true, transparent: true, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_ice_deck) matByName.mat_bridge_ice_deck.color.set(p.ice);
        if (matByName.mat_bridge_ice_crystal) matByName.mat_bridge_ice_crystal.color.set(p.iceDeep);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_snow) matByName.mat_bridge_snow.color.set(p.snow);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_beacon_glow) {
            matByName.mat_bridge_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_bridge_beacon_glow, g, 1.55);
        }
        if (matByName.mat_bridge_frost_decal) {
            setDayEmissive(matByName.mat_bridge_frost_decal, g, 0.12);
            setNightEmissive(matByName.mat_bridge_frost_decal, g, 0.72);
        }
    });

    // Primary Ice Roadway Deck (flush Z mating seams)
    const roadDeck = markNamedPart(makeMesh(
        'ice_bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matIceDeck
    ));
    roadDeck.position.set(0, L.archH + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Central Frost Compass Decal on unobstructed deck center
    mountSurfaceDecal('ice_deck_frost_decal', roadDeck, matFrostDecal, [1.44, 1.44], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Twin Frosted Stone Abutment Piers at z = ±pierZ (flush at z = ±3.0m)
    const pierH = L.archH + 0.04;
    const pierGeo = makeRoundedBox(L.totalW - 0.10, pierH, L.pierD, 0.025, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const pierFootGeo = makeRoundedBox(L.totalW + 0.08, 0.18, L.pierD - 0.04, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });

    const pierN = markNamedPart(makeMesh('bridge_abutment_pier_n', pierGeo, matStone));
    pierN.position.set(0, pierH * 0.5, -L.pierZ);
    animGroup.add(pierN);

    const pierS = markNamedPart(makeMesh('bridge_abutment_pier_s', pierGeo, matStone));
    pierS.position.set(0, pierH * 0.5, L.pierZ);
    animGroup.add(pierS);

    for (const [idx, zPos] of [-L.pierZ, L.pierZ].entries()) {
        const foot = makeMesh(`bridge_pier_footing_${idx + 1}`, pierFootGeo, matSnow);
        foot.position.set(0, 0.09, zPos);
        animGroup.add(foot);
    }
    pierGeo.dispose();
    pierFootGeo.dispose();

    // Sculpted Glacial Arch Ribs (2 outer + 1 center) via makeBeveledExtrude along X
    const archPts = [];
    const archSteps = 10;
    const archSpanHalf = 2.28;
    const archCrownY = Math.max(0.42, L.archH - 0.24);
    for (let i = 0; i <= archSteps; i++) {
        const u = -archSpanHalf + (2 * archSpanHalf * i) / archSteps;
        const tNorm = u / archSpanHalf;
        const v = 0.08 + (archCrownY - 0.08) * (1 - tNorm * tNorm);
        archPts.push([u, v]);
    }
    archPts.push([archSpanHalf, L.archH + 0.03]);
    archPts.push([-archSpanHalf, L.archH + 0.03]);

    const outerArchGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(archPts, 0.34, 0.022, { axis: 'x', bevelSegments: 1 })));
    const centerArchGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(archPts, 0.38, 0.022, { axis: 'x', bevelSegments: 1 })));

    const archL = markNamedPart(makeMesh('bridge_arch_rib_l', outerArchGeo, matIceCrystal));
    archL.position.set(L.roadW * 0.5 + 0.16, 0, 0);
    animGroup.add(archL);

    const archR = markNamedPart(makeMesh('bridge_arch_rib_r', outerArchGeo, matIceCrystal));
    archR.position.set(-(L.roadW * 0.5 + 0.16), 0, 0);
    animGroup.add(archR);

    const archC = markNamedPart(makeMesh('bridge_arch_rib_center', centerArchGeo, matIceCrystal));
    archC.position.set(0, 0, 0);
    animGroup.add(archC);
    outerArchGeo.dispose();
    centerArchGeo.dispose();

    // Under-Deck Structural Frost-Iron Diagonal Braces
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.roadW * 0.5 - 0.34);
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 's' : 'n';
            makeStrutBetween(
                `arch_truss_brace_${tag}_${zTag}`,
                [bx, L.archH * 0.42, zSgn * 2.18],
                [bx, L.archH + 0.02, zSgn * 0.85],
                [0.055, 0.050],
                matIron,
                { embed: 0.04, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Recessed Metallic Expansion Joint Grates near both modular ends
    const expJointGeo = makeRecessedPanel(L.roadW - 0.32, 0.06, 0.32, 0.042, 0.034, 0.006, { upAxis: '+y' });
    const expJointN = markNamedPart(makeMesh('bridge_expansion_joint_n', expJointGeo, matIron));
    expJointN.position.set(0, L.deckTopY - 0.024, -2.74);
    animGroup.add(expJointN);

    const expJointS = markNamedPart(makeMesh('bridge_expansion_joint_s', expJointGeo, matIron));
    expJointS.position.set(0, L.deckTopY - 0.024, 2.74);
    animGroup.add(expJointS);
    expJointGeo.dispose();

    // Raised Solid Frost-Iron Traction Cleats along Left/Right Wheel Tracks (no polygonOffset)
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.018, 0.16, 0.004, 1, 2.6));
    for (let i = 0; i < cleatPairs; i++) {
        const frac = cleatPairs === 1 ? 0.5 : i / (cleatPairs - 1);
        const cz = -2.10 + frac * 4.20;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cleat = makeMesh(`deck_traction_cleat_${tag}_${i + 1}`, cleatGeo, matIron);
            cleat.position.set(sgn * 1.16, L.deckTopY + 0.009, cz);
            animGroup.add(cleat);
        }
    }
    cleatGeo.dispose();

    // Twin Frosted Stone Curbs, Snow Drifts, Deck Reflector Gems & Hanging Icicles
    const curbTotalH = L.deckH + L.curbH;
    const curbGeo = makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const snowDriftGeo = makeSmoothBlob(0.24, { wSeg: 10, hSeg: 7, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.42, scaleZ: 2.35, seed: 19 });
    const gemGeo = makeFaceted(makeRoundedBox(0.06, 0.05, 0.14, 0.012, 1, 2.4));

    const icicleLen = Math.min(0.46, L.archH * 0.34);
    const rIcicle = 0.055;
    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [rIcicle * 0.25, icicleLen * 0.22],
        [rIcicle * 0.65, icicleLen * 0.62],
        [rIcicle, icicleLen],
        [0, icicleLen]
    ], 6));

    const curbNodes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matStone));
        curb.position.set(curbX, L.archH + curbTotalH * 0.5, 0);
        animGroup.add(curb);
        curbNodes.push(curb);

        for (const [dIdx, dz] of [-1.45, 1.45].entries()) {
            const drift = makeMesh(`curb_snow_drift_${tag}_${dIdx + 1}`, snowDriftGeo, matSnow);
            drift.position.set(curbX + sgn * 0.16, L.curbTopY + 0.03, dz);
            drift.rotation.y = (rand() - 0.5) * 0.14;
            animGroup.add(drift);
        }

        for (const [rIdx, rz] of [-1.80, 0, 1.80].entries()) {
            const gem = makeMesh(`deck_reflector_gem_${tag}_${rIdx + 1}`, gemGeo, matGlow, false);
            gem.position.set(sgn * (L.roadW * 0.5 - 0.03), L.deckTopY + 0.055, rz);
            animGroup.add(gem);
        }

        for (let i = 0; i < cleatPairs; i++) {
            const frac = cleatPairs === 1 ? 0.5 : i / (cleatPairs - 1);
            const iz = -1.90 + frac * 3.80;
            const icicle = makeMesh(`fascia_icicle_${tag}_${i + 1}`, icicleGeo, matIceDeck);
            icicle.position.set(sgn * (L.totalW * 0.5 - 0.10), L.archH - icicleLen + 0.04, iz);
            icicle.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(icicle);
        }
    }
    curbGeo.dispose();
    snowDriftGeo.dispose();
    gemGeo.dispose();
    icicleGeo.dispose();

    // Optional Modular Ice-Crystal Balustrades & Frost-Iron Stanchions
    if (hasBalustrade) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.railH + 0.06, 0.18, 0.016, 1, 2.5));
        const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.06, 0.24, 0.012, 1, 2.5));
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.10, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.07, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const panelGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.07, 0.46, 2.08, 0.014, 1, 2.3)));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.roadW * 0.5 + L.curbW * 0.5);

            for (const [pIdx, pz] of [-2.25, 0, 2.25].entries()) {
                const post = makeMesh(`balustrade_post_${tag}_${pIdx + 1}`, postGeo, matIron);
                post.position.set(bx, L.curbTopY + L.railH * 0.5 - 0.01, pz);
                animGroup.add(post);

                const cap = makeMesh(`balustrade_cap_${tag}_${pIdx + 1}`, postCapGeo, matBrass);
                cap.position.set(bx, L.curbTopY + L.railH + 0.03, pz);
                animGroup.add(cap);
            }

            const topRail = markNamedPart(makeMesh(`balustrade_top_rail_${tag}`, topRailGeo, matIron));
            topRail.position.set(bx, L.curbTopY + L.railH - 0.05, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`balustrade_mid_rail_${tag}`, midRailGeo, matIron);
            midRail.position.set(bx, L.curbTopY + 0.22, 0);
            animGroup.add(midRail);

            for (const [panIdx, panZ] of [-1.125, 1.125].entries()) {
                const panel = markNamedPart(makeMesh(`balustrade_ice_panel_${tag}_${panIdx + 1}`, panelGeo, matIceCrystal));
                panel.position.set(bx, L.curbTopY + 0.48, panZ);
                animGroup.add(panel);
            }
        }
        postGeo.dispose();
        postCapGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        panelGeo.dispose();
    }

    // Optional Frost-Iron Beacon Lanterns at the 4 Bridge Pier Corners
    if (hasLanterns) {
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.railH + 0.06, 0.18, 0.016, 1, 2.5));
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.06, 0.24, 0.012, 1, 2.5));
        const rCore = 0.085;
        const coreGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [rCore, 0.07],
            [rCore * 1.12, 0.16],
            [rCore * 0.72, 0.24],
            [0, 0.28]
        ], 6));
        const rHood = 0.18;
        const hoodGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rHood, 0.02],
            [rHood * 0.65, 0.12],
            [0.03, 0.22],
            [0, 0.24]
        ], 6)));
        const cageBarGeo = makeRoundedBox(0.026, 0.26, 0.026, 0.004, 1, 2.4);

        const lanternBaseY = L.curbTopY + L.railH + 0.04;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
            for (const [lIdx, lz] of [-2.25, 2.25].entries()) {
                if (!hasBalustrade) {
                    const ped = makeMesh(`lantern_pedestal_${tag}_${lIdx + 1}`, pedGeo, matIron);
                    ped.position.set(lx, L.curbTopY + L.railH * 0.5 - 0.01, lz);
                    animGroup.add(ped);
                }

                const collar = makeMesh(`lantern_collar_${tag}_${lIdx + 1}`, collarGeo, matBrass);
                collar.position.set(lx, lanternBaseY + 0.02, lz);
                animGroup.add(collar);

                const core = markNamedPart(makeMesh(`lantern_crystal_core_${tag}_${lIdx + 1}`, coreGeo, matGlow, false));
                core.position.set(lx, lanternBaseY + 0.03, lz);
                animGroup.add(core);

                for (const cx of [-0.095, 0.095]) {
                    for (const cz of [-0.095, 0.095]) {
                        const bar = makeMesh(`lantern_bar_${tag}_${lIdx + 1}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`, cageBarGeo, matIron);
                        bar.position.set(lx + cx, lanternBaseY + 0.16, lz + cz);
                        animGroup.add(bar);
                    }
                }

                const hood = makeMesh(`lantern_hood_${tag}_${lIdx + 1}`, hoodGeo, matIron);
                hood.position.set(lx, lanternBaseY + 0.28, lz);
                animGroup.add(hood);
            }
        }
        pedGeo.dispose();
        collarGeo.dispose();
        coreGeo.dispose();
        hoodGeo.dispose();
        cageBarGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeck, ...curbNodes], { name: 'col_ice_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierN, { name: 'col_ice_pier_n', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierS, { name: 'col_ice_pier_s', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}