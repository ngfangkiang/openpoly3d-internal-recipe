// Asset: arctic_ice_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m arctic glacier-arch bridge with frost-stone abutments, timber traction planks, and aurora lanterns.
// Archetype: road_track_bridge | Rig: static_diorama | GridSnap: 6.0m locked

export const meta = {
    id: 'arctic_ice_bridge',
    name: 'Arctic Ice Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['arctic', 'ice', 'bridge', 'glacier', 'snow', 'winter', 'modular', 'arch', 'nordic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_frost', 'nordic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.1 },
        pillarCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasIceBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Arch Span', values: { colorway: 'glacier_cyan', accentColor: '', archHeight: 1.35, pillarCount: 3, hasIceBarrier: true, nightMode: false } },
        compact_min: { label: 'Low Ice Causeway', values: { colorway: 'glacier_cyan', accentColor: '', archHeight: 0.95, pillarCount: 2, hasIceBarrier: false, nightMode: false } },
        grand_max: { label: 'High Frozen Viaduct', values: { colorway: 'nordic_slate', accentColor: '', archHeight: 1.75, pillarCount: 4, hasIceBarrier: true, nightMode: false } },
        night_or_state: { label: 'Aurora Night Crossing', values: { colorway: 'aurora_frost', accentColor: '#00E5FF', archHeight: 1.45, pillarCount: 3, hasIceBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Open Nordic Frost Bridge', values: { colorway: 'nordic_slate', accentColor: '#FF9E2C', archHeight: 1.25, pillarCount: 4, hasIceBarrier: false, nightMode: false } }
    },
    relatedAssets: ['arctic_glacier_watchtower', 'arctic_icebreaker_sled', 'nordic_stone_tunnel_portal', 'frozen_fjord_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_frost', 'nordic_slate'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.95, 1.75, 1.35);
    const pillarCount = clampInt(options.pillarCount, 2, 4, 3);
    const hasIceBarrier = options.hasIceBarrier !== undefined ? Boolean(options.hasIceBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, pillarCount, hasIceBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            ice: '#8FD3F4', snow: '#EEF5FB', rock: '#5B6778',
            timber: '#7E5E44', metal: '#3E4856', crystal: '#B8ECFF', glow: '#00E5FF'
        },
        aurora_frost: {
            ice: '#7CC6EB', snow: '#E5F0FA', rock: '#475266',
            timber: '#6C5142', metal: '#353F4E', crystal: '#A6F2E8', glow: '#44FFD2'
        },
        nordic_slate: {
            ice: '#9CC5DC', snow: '#E9F1F6', rock: '#525964',
            timber: '#8A623E', metal: '#464F5B', crystal: '#CBE8F8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckThick = 0.28;
    const curbH = 0.20;
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 4.32,
        curbW: 0.54,
        deckThick,
        curbH,
        archH: archHeight,
        deckBotY: archHeight,
        deckTopY: archHeight + deckThick,
        curbTopY: archHeight + deckThick + curbH,
        abutmentW: 1.18,
        abutmentD: 1.08,
        railH: 0.86,
        rMedallion: 0.66,
        rCrystal: 0.14,
        rIcicle: 0.055,
        rLantern: 0.13,
        smooth: roleProfile.smoothness || 2.4
    });

    const matIce = makeMat('mat_arctic_ice', 'primary_surface', {
        color: pal.ice, roughness: 0.28, metalness: 0.08,
        microTexture: true, microKind: 'stone', normalScale: 0.35, aoMode: 'cool'
    });
    const matSnow = makeMat('mat_arctic_snow_deck', 'stone_mineral', {
        color: pal.snow, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.42, aoMode: 'cool'
    });
    const matRock = makeMat('mat_arctic_basalt', 'secondary_trim', {
        color: pal.rock, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.55, aoMode: 'cool'
    });
    const matTimber = makeMat('mat_arctic_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.48
    });
    const matMetal = makeMat('mat_arctic_iron', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_arctic_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false, aoMode: 'cool'
    });
    const matGlow = makeMat('mat_arctic_aurora_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_arctic_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3A4B61';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#B8ECFF';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#7CC6EB';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#EEF5FB';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? w * 0.36 : w * 0.24;
            const halfW = i % 2 === 0 ? w * 0.045 : w * 0.028;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(0, -len);
            ctx.lineTo(halfW, 0);
            ctx.lineTo(0, len * 0.22);
            ctx.lineTo(-halfW, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.38, metalness: 0.12,
        polygonOffset: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arctic_ice) matByName.mat_arctic_ice.color.set(p.ice);
        if (matByName.mat_arctic_snow_deck) matByName.mat_arctic_snow_deck.color.set(p.snow);
        if (matByName.mat_arctic_basalt) matByName.mat_arctic_basalt.color.set(p.rock);
        if (matByName.mat_arctic_timber) matByName.mat_arctic_timber.color.set(p.timber);
        if (matByName.mat_arctic_iron) matByName.mat_arctic_iron.color.set(p.metal);
        if (matByName.mat_arctic_crystal) matByName.mat_arctic_crystal.color.set(p.crystal);
        if (matByName.mat_arctic_aurora_core) {
            matByName.mat_arctic_aurora_core.color.set(g);
            setDayEmissive(matByName.mat_arctic_aurora_core, g, 0.25);
            setNightEmissive(matByName.mat_arctic_aurora_core, g, 1.55);
        }
        if (matByName.mat_arctic_compass_decal) {
            setDayEmissive(matByName.mat_arctic_compass_decal, g, 0.08);
            setNightEmissive(matByName.mat_arctic_compass_decal, g, 0.45);
        }
    });

    // 1. Primary Roadway Deck Slab (flatAxes: ['z'] for flush 6.0m modular seams)
    const deckGeo = makeRoundedBox(L.deckW, L.deckThick, L.snap, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const bridgeDeck = markNamedPart(makeMesh('bridge_deck_slab', deckGeo, matSnow));
    bridgeDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(bridgeDeck);

    // 2. Sculpted Under-Arch Spans (2 outer glacier-ice arches + 1 center vault rib)
    const archSpanHalf = L.halfSnap - 0.04;
    const archClearHalf = 2.02;
    const archCrownY = Math.max(0.45, L.archH - 0.16);
    const archTopY = L.deckBotY + 0.045;
    const archPts = [[-archSpanHalf, 0], [-archSpanHalf, archTopY], [archSpanHalf, archTopY], [archSpanHalf, 0]];
    const archSegs = lodSeg(12, 8);
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const ang = t * Math.PI;
        const u = Math.cos(ang) * archClearHalf;
        const v = Math.sin(ang) * archCrownY;
        archPts.push([u, v]);
    }
    const sideArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.58, 0.025, { axis: 'x', bevelSegments: 2 }));
    const centerArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.36, 0.020, { axis: 'x', bevelSegments: 2 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archMesh = markNamedPart(makeMesh(`bridge_arch_span_${tag}`, sideArchGeo, matIce));
        archMesh.position.set(sgn * (L.deckW * 0.5 + 0.18), 0, 0);
        animGroup.add(archMesh);
    }
    const centerArch = markNamedPart(makeMesh('bridge_arch_center_rib', centerArchGeo, matIce));
    centerArch.position.set(0, 0, 0);
    animGroup.add(centerArch);
    sideArchGeo.dispose();
    centerArchGeo.dispose();

    // Transverse structural tie beams beneath deck connecting the arches
    const tieGeo = makeRoundedBox(L.deckW + 0.34, 0.16, 0.24, 0.018, 1, L.smooth);
    for (const [idx, tz] of [-1.55, 0, 1.55].entries()) {
        const tie = makeMesh(`bridge_under_tie_${idx + 1}`, tieGeo, matRock);
        tie.position.set(0, L.deckBotY - 0.06, tz);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 3. Four Grounded Basalt-Ice Abutment Piers & Stepped Plinth Collars
    const abutH = L.deckBotY + 0.04;
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutmentW, abutH, L.abutmentD, 0.032, {
        segments: 1, smoothness: L.smooth, taper: 0.86, taperAnchor: 'bottom'
    }));
    const collarGeo = makeRoundedBox(L.abutmentW + 0.12, 0.16, L.abutmentD + 0.10, 0.024, 1, L.smooth);
    const abutNodes = [];
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const zTag = sz > 0 ? 'n' : 's';
            const ax = sx * (L.deckW * 0.5 + 0.16);
            const az = sz * (L.halfSnap - L.abutmentD * 0.5 - 0.04);
            const abut = markNamedPart(makeMesh(`bridge_abutment_${zTag}_${xTag}`, abutGeo, matRock));
            abut.position.set(ax, abutH * 0.5, az);
            animGroup.add(abut);
            abutNodes.push(abut);

            const collar = makeMesh(`bridge_abutment_collar_${zTag}_${xTag}`, collarGeo, matIce);
            collar.position.set(ax, 0.08, az);
            animGroup.add(collar);
        }
    }
    abutGeo.dispose();
    collarGeo.dispose();

    // 4. Center Raised Medallion Pad + 512px Frost Compass Decal
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion - 0.02, 0.022], [0, 0.022]
    ], lodSeg(20, 12));
    const medMesh = markNamedPart(makeMesh('bridge_center_medallion', medGeo, matRock));
    medMesh.position.set(0, L.deckTopY - 0.004, 0);
    animGroup.add(medMesh);
    mountSurfaceDecal('bridge_compass_decal', medMesh, matCompassDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Raised Timber Traction Planks & Iron Expansion Joints
    const plankCount = pillarCount * 2 + 2;
    const plankGeo = makeRoundedBox(2.55, 0.026, 0.24, 0.008, 1, 2.6);
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.halfSnap + 0.42 + (i + 0.5) * ((L.snap - 0.84) / plankCount);
        if (Math.abs(pz) < L.rMedallion + 0.18) continue;
        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, matTimber);
        plank.position.set((rand() - 0.5) * 0.04, L.deckTopY + 0.011, pz);
        plank.rotation.y = (rand() - 0.5) * 0.035;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const expJointGeo = makeRoundedBox(L.deckW - 0.12, 0.022, 0.12, 0.005, 1, 2.6);
    for (const [idx, ez] of [-L.halfSnap + 0.14, L.halfSnap - 0.14].entries()) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, expJointGeo, matMetal));
        ej.position.set(0, L.deckTopY + 0.009, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // 6. Left & Right Raised Ice Curbs, Recessed Drains, Parapet Stanchions, Barriers & Icicles
    const curbTotalH = L.deckThick + L.curbH;
    const curbGeo = makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.024, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.railH, 0.24, 0.022, { segments: 1, smoothness: L.smooth, taper: 0.88, taperAnchor: 'bottom' }));
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.42, 0.22, 0.024, { segments: 1, smoothness: L.smooth, taper: 0.84, taperAnchor: 'bottom' }));
    const capGeo = makeRoundedBox(0.30, 0.07, 0.30, 0.014, 1, 2.5);
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.09, 0], [0.11, 0.06], [0.06, 0.22], [0, 0.30]
    ], 6)));
    const lanternCoreGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.72, 0.02], [L.rLantern, 0.11], [L.rLantern * 0.72, 0.20], [0, 0.22]
    ], 6);
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.17, 0], [0.14, 0.05], [0, 0.16]
    ], 6)));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.15, L.snap, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const midRailGeo = makeRoundedBox(0.10, 0.09, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rIcicle * 0.45, 0.14], [L.rIcicle, 0.38], [0, 0.42]
    ], 5));
    const guideGemGeo = makeRoundedBox(0.09, 0.028, 0.14, 0.008, 1, 2.4);

    const postZList = [];
    for (let i = 0; i < pillarCount; i++) {
        const t = pillarCount > 1 ? i / (pillarCount - 1) : 0.5;
        postZList.push(-2.45 + t * 4.90);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matIce));
        curb.position.set(curbX, L.deckBotY + curbTotalH * 0.5, 0);
        animGroup.add(curb);

        const drain = markNamedPart(makeMesh(`bridge_frost_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.deckW * 0.5 - 0.24), L.deckTopY - 0.016, sgn * 1.48);
        animGroup.add(drain);

        for (const [gi, gz] of [-1.8, 0, 1.8].entries()) {
            const gem = makeMesh(`bridge_guide_beacon_${tag}_${gi + 1}`, guideGemGeo, matGlow, false);
            gem.position.set(sgn * (L.deckW * 0.5 - 0.07), L.deckTopY + 0.012, gz);
            animGroup.add(gem);
        }

        for (let i = 0; i < postZList.length; i++) {
            const pz = postZList[i];
            const isEndPost = i === 0 || i === postZList.length - 1;
            if (hasIceBarrier) {
                const post = markNamedPart(makeMesh(`bridge_pillar_${tag}_${i + 1}`, postGeo, matRock));
                post.position.set(curbX, L.curbTopY + L.railH * 0.5 - 0.04, pz);
                animGroup.add(post);

                const capY = L.curbTopY + L.railH - 0.04;
                const cap = makeMesh(`bridge_pillar_cap_${tag}_${i + 1}`, capGeo, matMetal);
                cap.position.set(curbX, capY + 0.02, pz);
                animGroup.add(cap);

                if (isEndPost) {
                    const lCore = markNamedPart(makeMesh(`bridge_lantern_core_${tag}_${i + 1}`, lanternCoreGeo, matGlow, false));
                    lCore.position.set(curbX, capY + 0.05, pz);
                    animGroup.add(lCore);

                    const lRoof = makeMesh(`bridge_lantern_roof_${tag}_${i + 1}`, lanternRoofGeo, matMetal);
                    lRoof.position.set(curbX, capY + 0.26, pz);
                    animGroup.add(lRoof);
                } else {
                    const fin = makeMesh(`bridge_pillar_finial_${tag}_${i + 1}`, finialGeo, matCrystal, false);
                    fin.position.set(curbX, capY + 0.04, pz);
                    animGroup.add(fin);
                }
            } else {
                const bol = markNamedPart(makeMesh(`bridge_bollard_${tag}_${i + 1}`, bollardGeo, matRock));
                bol.position.set(curbX, L.curbTopY + 0.18, pz);
                animGroup.add(bol);

                const fin = makeMesh(`bridge_bollard_cap_${tag}_${i + 1}`, finialGeo, isEndPost ? matGlow : matCrystal, false);
                fin.scale.set(0.75, 0.65, 0.75);
                fin.position.set(curbX, L.curbTopY + 0.37, pz);
                animGroup.add(fin);
            }
        }

        if (hasIceBarrier) {
            const topRail = markNamedPart(makeMesh(`bridge_ice_rail_top_${tag}`, topRailGeo, matIce));
            topRail.position.set(curbX, L.curbTopY + L.railH - 0.14, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`bridge_ice_rail_mid_${tag}`, midRailGeo, matMetal);
            midRail.position.set(curbX, L.curbTopY + L.railH * 0.44, 0);
            animGroup.add(midRail);

            for (let i = 0; i < postZList.length - 1; i++) {
                const zA = postZList[i];
                const zB = postZList[i + 1];
                const yBot = L.curbTopY + 0.06;
                const yTop = L.curbTopY + L.railH - 0.18;
                makeStrutBetween(`bridge_brace_${tag}_${i + 1}`, [curbX, yBot, zA], [curbX, yTop, zB], 0.026, matMetal, { embed: 0.025, radialSeg: 6, parent: animGroup });
            }

            for (const [icIdx, iz] of [-2.1, -0.95, 0.35, 1.55, 2.35].entries()) {
                const ic = makeMesh(`bridge_icicle_${tag}_${icIdx + 1}`, icicleGeo, matCrystal, false);
                const sScale = 0.72 + rand() * 0.55;
                ic.scale.set(sScale, sScale, sScale);
                ic.position.set(curbX + sgn * (L.curbW * 0.44), L.deckBotY - 0.36 * sScale, iz);
                animGroup.add(ic);
            }
        }
    }
    curbGeo.dispose(); drainGeo.dispose(); postGeo.dispose(); bollardGeo.dispose();
    capGeo.dispose(); finialGeo.dispose(); lanternCoreGeo.dispose(); lanternRoofGeo.dispose();
    topRailGeo.dispose(); midRailGeo.dispose(); icicleGeo.dispose(); guideGemGeo.dispose();

    // 7. Asymmetric Hero Environmental Storytelling (Crystal Cluster on +X/-Z & Snowdrift + Marker on -X/+Z)
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rCrystal, 0], [L.rCrystal * 0.82, 0.38], [0, 0.62]
    ], 5)));
    const spireSpecs = [
        { x: L.deckW * 0.5 + 0.34, z: -2.05, s: 1.05, rx: 0.12, rz: -0.18 },
        { x: L.deckW * 0.5 + 0.48, z: -1.82, s: 0.72, rx: -0.15, rz: -0.32 },
        { x: L.deckW * 0.5 + 0.24, z: -2.26, s: 0.62, rx: 0.22, rz: -0.08 }
    ];
    for (const [si, sp] of spireSpecs.entries()) {
        const spire = markNamedPart(makeMesh(`bridge_glacier_spire_${si + 1}`, spireGeo, matCrystal, false));
        spire.scale.set(sp.s, sp.s, sp.s);
        spire.position.set(sp.x, L.curbTopY - 0.04, sp.z);
        spire.rotation.set(sp.rx, rand() * Math.PI, sp.rz);
        animGroup.add(spire);
    }
    spireGeo.dispose();

    const driftGeo = makeSmoothBlob(0.36, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: 1.05, scaleY: 0.44, scaleZ: 1.75, seed: 19 });
    const snowDrift = markNamedPart(makeMesh('bridge_snowdrift_bank', driftGeo, matSnow));
    snowDrift.position.set(-(L.deckW * 0.5 - 0.18), L.deckTopY + 0.04, 1.72);
    snowDrift.rotation.y = 0.16;
    animGroup.add(snowDrift);

    const markerPost = makeMesh('bridge_wayfinder_stake', makeRoundedBox(0.09, 0.64, 0.09, 0.012, 1, 2.5), matTimber);
    markerPost.position.set(-(L.deckW * 0.5 - 0.22), L.deckTopY + 0.28, 1.98);
    markerPost.rotation.set(-0.08, 0.22, 0.11);
    animGroup.add(markerPost);

    // 8. Modular Road/Bridge Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(bridgeDeck, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([abutNodes[0], abutNodes[2]], { name: 'col_abutment_south', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([abutNodes[1], abutNodes[3]], { name: 'col_abutment_north', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}