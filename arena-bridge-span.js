// Asset: arena_bridge_span | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m Arena Bridge Span with Sculpted Vaulted Arch, Truss Bracing & Braziers

export const meta = {
    id: 'arena_bridge_span',
    name: 'Arena Bridge Span',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'arena', 'span', 'arch', 'stone', 'modular', 'viaduct', 'colosseum'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_sandstone', options: ['imperial_sandstone', 'obsidian_iron', 'royal_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        parapetHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.55, max: 0.95, step: 0.10 },
        stanchionCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Imperial Arena Span', values: { colorway: 'imperial_sandstone', accentColor: '', archHeight: 1.15, parapetHeight: 0.75, stanchionCount: 3, hasBraziers: true, nightMode: false } },
        compact_min: { label: 'Low Open Causeway', values: { colorway: 'imperial_sandstone', accentColor: '', archHeight: 0.85, parapetHeight: 0.55, stanchionCount: 2, hasBraziers: false, nightMode: false } },
        grand_max: { label: 'Grand Marble Viaduct', values: { colorway: 'royal_marble', accentColor: '', archHeight: 1.45, parapetHeight: 0.95, stanchionCount: 4, hasBraziers: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Torch Span', values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', archHeight: 1.15, parapetHeight: 0.85, stanchionCount: 3, hasBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Fortified Iron Span', values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', archHeight: 1.30, parapetHeight: 0.65, stanchionCount: 4, hasBraziers: false, nightMode: false } }
    },
    relatedAssets: ['arena_gate_arch', 'arena_bridge_abutment', 'arena_brazier_pillar', 'arena_combat_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_sandstone', 'obsidian_iron', 'royal_marble'], 'imperial_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.45, 1.15);
    const parapetHeight = clamp(options.parapetHeight, 0.55, 0.95, 0.75);
    const stanchionCount = clampInt(options.stanchionCount, 2, 4, 3);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetHeight, stanchionCount, hasBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_sandstone: {
            stone: '#C6AE8C', trim: '#9B8261', paving: '#78726B',
            metal: '#C89B4B', darkMetal: '#443E39', banner: '#B8333F', glow: '#FF9E2C'
        },
        obsidian_iron: {
            stone: '#3D424C', trim: '#59616E', paving: '#2B2F36',
            metal: '#A9B6C4', darkMetal: '#262A30', banner: '#8C2D46', glow: '#00E5FF'
        },
        royal_marble: {
            stone: '#E4DFD5', trim: '#B8AE9E', paving: '#8A8B92',
            metal: '#D4A84F', darkMetal: '#484D56', banner: '#2E5CA8', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckH = 0.28;
    const curbH = 0.16;
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 4.44,
        walkW: 0.78,
        totalW: 6.0,
        archH: archHeight,
        deckBotY: archHeight,
        deckH,
        deckTopY: archHeight + deckH,
        curbH,
        walkTopY: archHeight + deckH + curbH,
        parapetH: parapetHeight,
        parapetTopY: archHeight + deckH + curbH + parapetHeight,
        pierD: 0.92,
        pierZ: 3.0 - 0.46,
        archSpanHalf: 2.12,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matPaving = makeMat('mat_bridge_paving', 'stone_mineral', {
        color: pal.paving, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bridge_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_bridge_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#38332E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.stone;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.66, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = w * 0.022;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.68, cy + Math.sin(a) * rOuter * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.84, cy + Math.sin(a) * rOuter * 0.84);
            ctx.stroke();
        }

        ctx.fillStyle = pal.banner;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.44);
        ctx.lineTo(cx + rOuter * 0.34, cy);
        ctx.lineTo(cx, cy + rOuter * 0.44);
        ctx.lineTo(cx - rOuter * 0.34, cy);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.024;
        ctx.stroke();

        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.56, metalness: 0.18,
        clipCircle: true, polygonOffset: true, transparent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_paving) matByName.mat_bridge_paving.color.set(p.paving);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_dark_metal) matByName.mat_bridge_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bridge_banner) matByName.mat_bridge_banner.color.set(p.banner);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.28);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    // 1. Primary Deck Slab (flush Z seams via flatAxes: ['z'])
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matPaving
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Center arena crest decal on unobstructed deck top
    mountSurfaceDecal('arena_center_crest', roadDeck, crestDecalMat, [1.52, 1.52], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Raised solid stone/bronze runway strips & expansion joints (>= 0.014m, no polygonOffset)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.12, 0.018, 0.16, 0.004, { segments: 1, smoothness: 2.5 }));
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'fwd' : 'aft';
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${zTag}`, expJointGeo, matDarkMetal));
        ej.position.set(0, L.deckTopY + 0.009, sgnZ * (L.halfSnap - 0.12));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const runnerGeo = makeRoundedBox(0.18, 0.016, 1.38, 0.004, 1, 2.6);
    for (const zPos of [-1.82, 1.82]) {
        const runner = makeMesh(`bridge_center_runner_${zPos > 0 ? 'fwd' : 'aft'}`, runnerGeo, matTrim);
        runner.position.set(0, L.deckTopY + 0.008, zPos);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    // 2. End Abutment Piers & Stepped Footings (grounded at y = 0, flush at z = ±3.0m)
    const pierPlinthH = 0.22;
    const pierShaftH = L.deckBotY - pierPlinthH + 0.04;
    const pierPlinthGeo = makeRoundedBox(L.totalW - 0.16, pierPlinthH, L.pierD, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const pierShaftGeo = makeRoundedBox(L.totalW - 0.34, pierShaftH, L.pierD - 0.04, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const pierCapGeo = makeRoundedBox(L.totalW - 0.12, 0.12, L.pierD - 0.02, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });

    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'fwd' : 'aft';
        const pz = sgnZ * L.pierZ;
        const plinth = markNamedPart(makeMesh(`bridge_pier_plinth_${zTag}`, pierPlinthGeo, matTrim));
        plinth.position.set(0, pierPlinthH * 0.5, pz);
        animGroup.add(plinth);

        const shaft = markNamedPart(makeMesh(`bridge_pier_shaft_${zTag}`, pierShaftGeo, matStone));
        shaft.position.set(0, pierPlinthH + pierShaftH * 0.5 - 0.02, pz);
        animGroup.add(shaft);

        const cap = makeMesh(`bridge_pier_cap_${zTag}`, pierCapGeo, matTrim);
        cap.position.set(0, L.deckBotY - 0.04, pz);
        animGroup.add(cap);
    }
    pierPlinthGeo.dispose();
    pierShaftGeo.dispose();
    pierCapGeo.dispose();

    // 3. Sculpted Vaulted Arch Ribs (makeBeveledExtrude along axis: 'x', u -> +Z, v -> +Y)
    const archTopY = L.deckBotY + 0.04;
    const springY = Math.max(0.24, L.archH * 0.26);
    const crownY = L.archH - 0.14;
    const archPts = [];
    archPts.push([-L.archSpanHalf - 0.16, archTopY]);
    archPts.push([L.archSpanHalf + 0.16, archTopY]);
    archPts.push([L.archSpanHalf + 0.16, springY]);
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const ang = t * Math.PI;
        const u = Math.cos(ang) * L.archSpanHalf;
        const v = springY + Math.sin(ang) * (crownY - springY);
        archPts.push([u, v]);
    }
    archPts.push([-L.archSpanHalf - 0.16, springY]);

    const outerArchGeo = makeBeveledExtrude(archPts, 0.46, 0.022, { axis: 'x', bevelSegments: 2, creaseDeg: 35 });
    const centerArchGeo = makeBeveledExtrude(archPts, 0.34, 0.018, { axis: 'x', bevelSegments: 1, creaseDeg: 35 });
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.36, 0.020, { segments: 1, smoothness: L.smooth, taper: 1.18 }));

    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const archX = sgnX * (L.deckW * 0.5 + 0.24);
        const rib = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, outerArchGeo, matStone));
        rib.position.set(archX, 0, 0);
        animGroup.add(rib);

        const ks = markNamedPart(makeMesh(`bridge_arch_keystone_${tag}`, keystoneGeo, matTrim));
        ks.position.set(archX, crownY + 0.04, 0);
        animGroup.add(ks);

        // Diagonal bronze under-deck truss struts
        const strutBaseY = springY + 0.08;
        const strutTopY = L.deckBotY + 0.02;
        const innerX = sgnX * (L.deckW * 0.34);
        const rStrut = 0.048;
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'fwd' : 'aft';
            makeStrutBetween(
                `bridge_truss_brace_${tag}_${zTag}`,
                [innerX, strutBaseY, sgnZ * (L.archSpanHalf + 0.04)],
                [innerX, strutTopY, sgnZ * 0.92],
                rStrut, matDarkMetal, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const centerRib = markNamedPart(makeMesh('bridge_arch_rib_center', centerArchGeo, matTrim));
    centerRib.position.set(0, 0, 0);
    animGroup.add(centerRib);

    // Transverse under-deck tie beam at mid-span
    const tieBeam = makeMesh('bridge_mid_tie_beam', makeRoundedBox(L.deckW + 0.44, 0.14, 0.22, 0.014, 1, L.smooth), matDarkMetal);
    tieBeam.position.set(0, L.deckBotY - 0.06, 0);
    animGroup.add(tieBeam);

    outerArchGeo.dispose();
    centerArchGeo.dispose();
    keystoneGeo.dispose();

    // 4. Raised Walkways, Recessed Gutter Drains, Parapet Walls, Stanchions & Braziers
    const drainGeo = makeRecessedPanel(0.36, 0.055, 0.54, 0.042, 0.038, 0.006, { upAxis: '+y' });
    const guideGlowGeo = makeRoundedBox(0.065, 0.026, 0.22, 0.006, 1, 2.6);
    const parapetBaseH = L.parapetH * 0.42;
    const copingH = 0.11;
    const railY = L.walkTopY + L.parapetH * 0.68;

    const parapetBaseGeo = makeRoundedBox(0.32, parapetBaseH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const copingGeo = makeRoundedBox(0.38, copingH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const bronzeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.075, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const stanchionBodyGeo = makeRoundedBox(0.46, L.parapetH + 0.12, 0.46, 0.022, { segments: 1, smoothness: L.smooth });
    const stanchionCapGeo = makeRoundedBox(0.54, 0.10, 0.54, 0.018, { segments: 1, smoothness: L.smooth });
    const rRivet = 0.022;
    const rivetGeo = makeRoundedBox(rRivet * 2, rRivet * 2, rRivet * 2, 0.006, 1, 2.4);

    // Sculpted lathe bronze brazier bowl & faceted ember core (watertight lathe endpoints)
    const rBrazier = 0.22;
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.14, 0], [0.15, 0.05], [0.09, 0.10], [0.10, 0.18],
        [rBrazier, 0.28], [rBrazier + 0.03, 0.34], [rBrazier - 0.02, 0.36],
        [rBrazier - 0.06, 0.26], [0, 0.24]
    ], 12));
    const rEmber = 0.135;
    const emberGeo = makeFaceted(makeRoundedBox(rEmber * 2, rEmber * 1.5, rEmber * 2, rEmber * 0.55, 1, 2.1));
    const bannerShieldGeo = makeBeveledExtrude([
        [-0.22, 0.24], [0.22, 0.24], [0.22, -0.06], [0, -0.28], [-0.22, -0.06]
    ], 0.05, 0.012, { axis: 'x', bevelSegments: 1 });

    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const walkX = sgnX * (L.deckW * 0.5 + L.walkW * 0.5);
        const walkSlabH = L.deckH + L.curbH;
        const walkSlab = markNamedPart(makeMesh(
            `bridge_walkway_${tag}`,
            makeRoundedBox(L.walkW, walkSlabH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matStone
        ));
        walkSlab.position.set(walkX, L.deckBotY + walkSlabH * 0.5, 0);
        animGroup.add(walkSlab);

        // Edge trim line (solid raised >= 0.014m)
        const edgeStrip = makeMesh(
            `bridge_edge_trim_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matTrim
        );
        edgeStrip.position.set(sgnX * (L.deckW * 0.5 - 0.18), L.deckTopY + 0.0075, 0);
        animGroup.add(edgeStrip);

        // Recessed gutter drains on both ends
        for (const zDrain of [-1.45, 1.45]) {
            const dTag = zDrain > 0 ? 'fwd' : 'aft';
            const drain = markNamedPart(makeMesh(`bridge_gutter_drain_${tag}_${dTag}`, drainGeo, matDarkMetal));
            drain.position.set(sgnX * (L.deckW * 0.5 - 0.24), L.deckTopY - 0.018, zDrain);
            animGroup.add(drain);
        }

        // Low-profile glowing curb guide markers (localized <= 10% emissive)
        for (const zGuide of [-2.1, 0, 2.1]) {
            const gMark = makeMesh(`bridge_curb_guide_${tag}_${zGuide}`, guideGlowGeo, matGlow, false);
            gMark.position.set(sgnX * (L.deckW * 0.5 - 0.04), L.deckTopY + 0.013, zGuide);
            animGroup.add(gMark);
        }

        // Parapet lower plinth, bronze mid-rail, and upper coping
        const paraX = sgnX * (L.totalW * 0.5 - 0.24);
        const paraBase = markNamedPart(makeMesh(`bridge_parapet_base_${tag}`, parapetBaseGeo, matStone));
        paraBase.position.set(paraX, L.walkTopY + parapetBaseH * 0.5 - 0.015, 0);
        animGroup.add(paraBase);

        const midRail = makeMesh(`bridge_bronze_rail_${tag}`, bronzeRailGeo, matMetal);
        midRail.position.set(paraX, railY, 0);
        animGroup.add(midRail);

        const coping = markNamedPart(makeMesh(`bridge_parapet_coping_${tag}`, copingGeo, matTrim));
        coping.position.set(paraX, L.parapetTopY - copingH * 0.5, 0);
        animGroup.add(coping);

        // Outer flank recessed decorative panel at mid-span
        const reliefGeo = makeRecessedPanel(0.08, parapetBaseH * 0.72, 1.12, 0.05, 0.036, 0.008, { upAxis: sgnX > 0 ? '+x' : '-x' });
        const relief = makeMesh(`bridge_flank_relief_${tag}`, reliefGeo, matTrim);
        relief.position.set(paraX + sgnX * 0.145, L.walkTopY + parapetBaseH * 0.5, 0);
        animGroup.add(relief);
        reliefGeo.dispose();

        // Stanchion pilasters & optional arena braziers
        const zSpan = 4.24;
        for (let i = 0; i < stanchionCount; i++) {
            const frac = stanchionCount === 1 ? 0.5 : i / (stanchionCount - 1);
            const sz = -zSpan * 0.5 + frac * zSpan;

            const pilaster = markNamedPart(makeMesh(`bridge_stanchion_${tag}_${i + 1}`, stanchionBodyGeo, matStone));
            pilaster.position.set(paraX, L.walkTopY + (L.parapetH + 0.12) * 0.5 - 0.02, sz);
            animGroup.add(pilaster);

            const capY = L.walkTopY + L.parapetH + 0.14;
            const pCap = makeMesh(`bridge_stanchion_cap_${tag}_${i + 1}`, stanchionCapGeo, matTrim);
            pCap.position.set(paraX, capY, sz);
            animGroup.add(pCap);

            // Chunky bronze hardware rivets on inner pilaster face
            const rivet = makeMesh(`bridge_stanchion_rivet_${tag}_${i + 1}`, rivetGeo, matMetal);
            rivet.position.set(paraX - sgnX * 0.23, railY, sz);
            animGroup.add(rivet);

            const isEndStanchion = i === 0 || i === stanchionCount - 1;
            if (hasBraziers && isEndStanchion) {
                const brazier = markNamedPart(makeMesh(`bridge_brazier_${tag}_${i + 1}`, brazierGeo, matMetal));
                brazier.position.set(paraX, capY + 0.035, sz);
                animGroup.add(brazier);

                const ember = makeMesh(`bridge_brazier_ember_${tag}_${i + 1}`, emberGeo, matGlow, false);
                ember.position.set(paraX, capY + 0.34, sz);
                ember.rotation.y = (i + 1) * 0.65;
                animGroup.add(ember);

                const shield = makeMesh(`bridge_flank_shield_${tag}_${i + 1}`, bannerShieldGeo, matBanner);
                shield.position.set(paraX + sgnX * 0.245, L.walkTopY + L.parapetH * 0.52, sz);
                animGroup.add(shield);
            }
        }
    }

    drainGeo.dispose();
    guideGlowGeo.dispose();
    parapetBaseGeo.dispose();
    copingGeo.dispose();
    bronzeRailGeo.dispose();
    stanchionBodyGeo.dispose();
    stanchionCapGeo.dispose();
    rivetGeo.dispose();
    brazierGeo.dispose();
    emberGeo.dispose();
    bannerShieldGeo.dispose();

    // 5. Modular Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY + L.deckH * 0.5, 0],
        halfExtents: [L.totalW * 0.5, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    for (const sgnX of [-1, 1]) {
        addCollider({
            name: `col_parapet_${sgnX > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgnX * (L.totalW * 0.5 - 0.26), L.walkTopY + L.parapetH * 0.5, 0],
            halfExtents: [0.26, L.parapetH * 0.5 + 0.08, L.halfSnap],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}