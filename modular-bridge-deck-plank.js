// Asset: modular_bridge_deck_plank | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6.0m grid-locked modular timber bridge deck with flush Z-seams, girders, planks, curbs, and optional lantern railings.
// Rig: static_diorama | Sockets: entry_port (-Z), exit_port (+Z) | Colliders: deck terrain + optional railing barriers.

export const meta = {
    id: 'modular_bridge_deck_plank',
    name: 'Modular Bridge Deck Plank',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_plank_deck', 'tiling_surface'],
    sceneTags: ['bridge', 'deck', 'plank', 'modular', 'timber', 'span', 'walkway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_oak', options: ['timber_oak', 'weathered_pier', 'ironwood_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        plankCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 14, step: 2 },
        hasRailing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oak Timber Bridge', values: { colorway: 'timber_oak', accentColor: '', curbHeight: 0.20, plankCount: 10, hasRailing: true, nightMode: false } },
        compact_min: { label: 'Open Low Pier Deck', values: { colorway: 'weathered_pier', accentColor: '', curbHeight: 0.14, plankCount: 8, hasRailing: false, nightMode: false } },
        grand_max: { label: 'Fortified Ironwood Span', values: { colorway: 'ironwood_fortress', accentColor: '', curbHeight: 0.28, plankCount: 14, hasRailing: true, nightMode: false } },
        night_or_state: { label: 'Lantern Night Crossing', values: { colorway: 'timber_oak', accentColor: '#FF9E2C', curbHeight: 0.22, plankCount: 12, hasRailing: true, nightMode: true } },
        alt_silhouette: { label: 'Unguarded Fortress Deck', values: { colorway: 'ironwood_fortress', accentColor: '#00E5FF', curbHeight: 0.24, plankCount: 10, hasRailing: false, nightMode: false } }
    },
    relatedAssets: ['modular_bridge_stone_pier', 'modular_bridge_ramp_approach', 'modular_bridge_arch_span', 'modular_bridge_toll_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_oak', 'weathered_pier', 'ironwood_fortress'], 'timber_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.14, 0.28, 0.20);
    const plankCount = clampInt(options.plankCount, 8, 14, 10);
    const hasRailing = options.hasRailing !== undefined ? Boolean(options.hasRailing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, plankCount, hasRailing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        timber_oak: { plank: '#9C6B3F', plankAlt: '#7D522D', beam: '#543822', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        weathered_pier: { plank: '#8A8175', plankAlt: '#6D655B', beam: '#4B4844', iron: '#444C54', brass: '#B89B6A', glow: '#FFB85C' },
        ironwood_fortress: { plank: '#6E4B33', plankAlt: '#523624', beam: '#362A24', iron: '#2F3640', brass: '#C7943E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        deckW: 4.2,
        curbW: 0.30,
        beamH: 0.34,
        beamW: 0.26,
        plankH: 0.09,
        deckTopY: 0.43,
        curbH: curbHeight,
        railH: 0.94,
        jointDepth: 0.18,
        plankZoneZ: 5.60,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4),
        rBolt: 0.026,
        rLantern: 0.068
    });

    const matPlankMain = makeMat('mat_plank_main', 'wood_natural', {
        color: pal.plank, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matPlankAlt = makeMat('mat_plank_alt', 'secondary_trim', {
        color: pal.plankAlt, roughness: 0.80, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBeam = makeMat('mat_beam_sub', 'stone_mineral', {
        color: pal.beam, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_trim', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_span_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2E5C6';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 06', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('LOAD 12T', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plank_main) matByName.mat_plank_main.color.set(p.plank);
        if (matByName.mat_plank_alt) matByName.mat_plank_alt.color.set(p.plankAlt);
        if (matByName.mat_beam_sub) matByName.mat_beam_sub.color.set(p.beam);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.22);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
        }
    });

    const deckColliderNodes = [];

    // 1. Primary Under-Deck Longitudinal Girders (flush Z-seams at ±3.0m)
    const girderGeo = makeRoundedBox(L.beamW, L.beamH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const girderXs = [-1.62, 0, 1.62];
    for (let i = 0; i < girderXs.length; i++) {
        const gx = girderXs[i];
        const girder = markNamedPart(makeMesh(`bridge_girder_${i + 1}`, girderGeo, matBeam));
        girder.position.set(gx, L.beamH * 0.5, 0);
        animGroup.add(girder);
        deckColliderNodes.push(girder);
    }
    girderGeo.dispose();

    // Transverse Cross-Bearers & Under-Deck Sway Braces
    const crossGeo = makeRoundedBox(L.deckW - 0.14, L.beamH * 0.72, 0.20, 0.014, 1, L.smooth);
    const crossZs = [-2.55, -0.85, 0.85, 2.55];
    for (let i = 0; i < crossZs.length; i++) {
        const cb = makeMesh(`bridge_cross_bearer_${i + 1}`, crossGeo, matBeam);
        cb.position.set(0, L.beamH * 0.44, crossZs[i]);
        animGroup.add(cb);
    }
    crossGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`under_brace_${tag}_1`, [sgn * 1.62, 0.12, -2.55], [0, 0.12, -0.85], 0.042, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`under_brace_${tag}_2`, [0, 0.12, 0.85], [sgn * 1.62, 0.12, 2.55], 0.042, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup });
    }

    // 2. Front & Rear Steel Expansion Joint Thresholds + Recessed Drain Grates
    const expGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, L.jointDepth, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.56, 0.05, 0.12, 0.024, 0.032, 0.004, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const endTag = sgn > 0 ? 'exit' : 'entry';
        const ez = sgn * (L.snap * 0.5 - L.jointDepth * 0.5);
        const expPlate = markNamedPart(makeMesh(`expansion_joint_${endTag}`, expGeo, matIron));
        expPlate.position.set(0, L.beamH + L.plankH * 0.5, ez);
        animGroup.add(expPlate);
        deckColliderNodes.push(expPlate);

        for (const dx of [-1.20, 1.20]) {
            const drain = makeMesh(`expansion_drain_${endTag}_${dx > 0 ? 'l' : 'r'}`, drainGeo, matBeam);
            drain.position.set(dx, L.deckTopY - 0.021, ez);
            animGroup.add(drain);
        }
    }
    expGeo.dispose();
    drainGeo.dispose();

    // 3. Individual Sculpted Bridge Deck Planks + Iron Fastener Bolts
    const pitchZ = L.plankZoneZ / plankCount;
    const plankD = Math.max(0.24, pitchZ - 0.034);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, plankD, 0.014, 1, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.022, 6);

    for (let i = 0; i < plankCount; i++) {
        const pz = -L.plankZoneZ * 0.5 + (i + 0.5) * pitchZ;
        const jY = (rand() - 0.5) * 0.008;
        const jX = (rand() - 0.5) * 0.024;
        const tiltZ = (rand() - 0.5) * 0.010;
        const tiltX = (rand() - 0.5) * 0.010;
        const pMat = (i % 3 === 1) ? matPlankAlt : matPlankMain;

        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, pMat);
        plank.position.set(jX, L.beamH + L.plankH * 0.5 + jY, pz);
        plank.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(plank);
        if (i === 0 || i === plankCount - 1) deckColliderNodes.push(plank);

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
            bolt.position.set(sgn * 1.62, L.deckTopY + 0.006 + jY, pz);
            animGroup.add(bolt);
        }
    }
    plankGeo.dispose();
    boltGeo.dispose();

    // Longitudinal Wheel Runner Planks (solid raised >= 0.015m, zero polygonOffset)
    const runnerGeo = makeRoundedBox(0.46, 0.020, L.snap - L.jointDepth * 2 - 0.04, 0.006, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const runner = markNamedPart(makeMesh(`wheel_runner_${sgn > 0 ? 'l' : 'r'}`, runnerGeo, matPlankAlt));
        runner.position.set(sgn * 0.94, L.deckTopY + 0.010, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    // 4. Raised Wheel-Guard Curbs, Iron Tie-Straps & Span Plaque Decal
    const curbTotalH = L.curbH + 0.020;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.028, curbTotalH + 0.018, 0.12, 0.008, 1, L.smooth));
    const plaqueGeo = makeRoundedBox(0.030, 0.14, 0.34, 0.006, 1, L.smooth);

    const railColL = [];
    const railColR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5 - 0.08);
        const curbY = L.deckTopY - 0.020 + curbTotalH * 0.5;
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matPlankAlt));
        curb.position.set(curbX, curbY, 0);
        animGroup.add(curb);
        deckColliderNodes.push(curb);

        for (const sz of [-2.20, 0, 2.20]) {
            const strap = makeMesh(`curb_strap_${tag}_${sz === 0 ? 'mid' : (sz < 0 ? 'f' : 'b')}`, strapGeo, matIron);
            strap.position.set(curbX, curbY + 0.006, sz);
            animGroup.add(strap);
        }

        const plaque = makeMesh(`span_plaque_${tag}`, plaqueGeo, matIron);
        plaque.position.set(curbX + sgn * (L.curbW * 0.5 + 0.008), curbY, 0.90);
        animGroup.add(plaque);
        mountSurfaceDecal(`span_plaque_decal_${tag}`, plaque, matPlaqueDecal, [0.30, 0.11], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    curbGeo.dispose();
    strapGeo.dispose();
    plaqueGeo.dispose();

    // 5. Optional Side Balustrade Railings, Knee Braces & Center Lantern Stanchions
    if (hasRailing) {
        const curbTopY = L.deckTopY + L.curbH;
        const postH = L.railH + 0.04;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, postH, 0.14, 0.016, 1, L.smooth));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.045, 0.17, 0.010, 1, L.smooth));
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.09, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
        const midRailGeo = makeRoundedBox(0.08, 0.07, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
        const lanternBaseGeo = new THREE.CylinderGeometry(L.rLantern * 1.15, L.rLantern * 1.35, 0.05, 8);
        const lanternCoreGeo = new THREE.CylinderGeometry(L.rLantern * 0.85, L.rLantern * 0.85, 0.14, 8);
        const lanternCapGeo = new THREE.ConeGeometry(L.rLantern * 1.45, 0.09, 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.deckW * 0.5 + L.curbW * 0.5 - 0.08);
            const colBucket = sgn > 0 ? railColL : railColR;

            for (const pz of [-2.20, 0, 2.20]) {
                const postTag = pz === 0 ? 'mid' : (pz < 0 ? 'f' : 'b');
                const post = makeMesh(`rail_post_${tag}_${postTag}`, postGeo, matPlankMain);
                post.position.set(rx, curbTopY - 0.03 + postH * 0.5, pz);
                animGroup.add(post);
                colBucket.push(post);

                const cap = makeMesh(`rail_cap_${tag}_${postTag}`, capGeo, matIron);
                cap.position.set(rx, curbTopY + L.railH + 0.025, pz);
                animGroup.add(cap);

                makeStrutBetween(
                    `rail_knee_brace_${tag}_${postTag}`,
                    [sgn * 1.62, L.beamH * 0.42, pz],
                    [rx, curbTopY + 0.16, pz],
                    0.038, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }

            const topRail = markNamedPart(makeMesh(`rail_top_beam_${tag}`, topRailGeo, matPlankMain));
            topRail.position.set(rx, curbTopY + L.railH - 0.08, 0);
            animGroup.add(topRail);
            colBucket.push(topRail);

            const midRail = makeMesh(`rail_mid_beam_${tag}`, midRailGeo, matPlankAlt);
            midRail.position.set(rx, curbTopY + L.railH * 0.48, 0);
            animGroup.add(midRail);

            // Center Post Navigation Lantern (localized <= 10% emissive accent)
            const lBaseY = curbTopY + L.railH + 0.068;
            const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass);
            lBase.position.set(rx, lBaseY, 0);
            animGroup.add(lBase);

            const lCore = markNamedPart(makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(rx, lBaseY + 0.095, 0);
            animGroup.add(lCore);

            const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
            lCap.position.set(rx, lBaseY + 0.205, 0);
            animGroup.add(lCap);
        }

        postGeo.dispose();
        capGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
        lanternBaseGeo.dispose();
        lanternCoreGeo.dispose();
        lanternCapGeo.dispose();
    }

    // 6. Standard Modular Road/Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckColliderNodes, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasRailing) {
        addAutoCollider(railColL, { name: 'col_bridge_rail_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
        addAutoCollider(railColR, { name: 'col_bridge_rail_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}