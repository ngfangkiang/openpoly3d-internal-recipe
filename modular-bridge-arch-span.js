// Asset: modular_bridge_arch_span | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (6.0m grid-locked civil engineering arch viaduct + optional overhead bowstring truss)

export const meta = {
    id: 'modular_bridge_arch_span',
    name: 'Modular Bridge Arch Span',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface', 'elevated_span'],
    sceneTags: ['bridge', 'arch', 'span', 'modular', 'viaduct', 'civil', 'road'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_steel', options: ['granite_steel', 'heritage_sandstone', 'industrial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.6, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasOverheadArch: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Bowstring Span', values: { colorway: 'granite_steel', accentColor: '', archHeight: 2.0, ribCount: 4, hasOverheadArch: true, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Open Viaduct', values: { colorway: 'granite_steel', accentColor: '', archHeight: 1.6, ribCount: 3, hasOverheadArch: false, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Arch', values: { colorway: 'heritage_sandstone', accentColor: '', archHeight: 2.6, ribCount: 5, hasOverheadArch: true, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Iron Night Crossing', values: { colorway: 'industrial_iron', accentColor: '#00E5FF', archHeight: 2.2, ribCount: 4, hasOverheadArch: true, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Lantern Stone Deck', values: { colorway: 'heritage_sandstone', accentColor: '#FF9E2C', archHeight: 2.2, ribCount: 5, hasOverheadArch: false, hasLanterns: true, nightMode: false } }
    },
    relatedAssets: ['modular_bridge_approach_ramp', 'modular_bridge_pier_tower', 'modular_tunnel_portal_span', 'modular_canal_retaining_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_steel', 'heritage_sandstone', 'industrial_iron'], 'granite_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.6, 2.6, 2.0);
    const ribCount = clampInt(options.ribCount, 3, 5, 4);
    const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasOverheadArch, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_steel: {
            stone: '#7A828E', stoneTrim: '#98A0AC', asphalt: '#2E333B',
            stripe: '#F2C94C', steel: '#4B5868', steelBright: '#A9B6C4',
            brass: '#D4A24C', glow: '#FF9E2C', signBg: '#1E3A5F'
        },
        heritage_sandstone: {
            stone: '#B69A74', stoneTrim: '#D2BC99', asphalt: '#383B40',
            stripe: '#F5E7C8', steel: '#4E463F', steelBright: '#8F8272',
            brass: '#D9A74A', glow: '#FFB347', signBg: '#4A3728'
        },
        industrial_iron: {
            stone: '#525964', stoneTrim: '#6F7784', asphalt: '#232830',
            stripe: '#E8B93C', steel: '#353D47', steelBright: '#8E9AA8',
            brass: '#C9963E', glow: '#00E5FF', signBg: '#1B2533'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
    const L = strictLayout({
        snap: 6.0,
        roadW: 4.20,
        sidewalkW: 0.90,
        totalW: 6.00,
        vaultW: 5.56,
        spandrelD: 0.22,
        deckY: archHeight,
        deckH: 0.24,
        asphaltH: 0.06,
        curbH: 0.16,
        archTopY: archHeight - 0.22,
        archHalfSpan: 2.16,
        springY: Math.max(0.42, (archHeight - 0.22) * 0.34),
        crownY: archHeight - 0.48,
        parapetX: 2.84,
        parapetH: 0.84,
        overheadRise: 1.75 + (archHeight - 1.6) * 0.38,
        ribCount,
        hasOverheadArch,
        hasLanterns
    });

    const swTopY = L.deckY + L.curbH;
    const girderBotY = L.deckY - L.deckH;
    const girderTopY = L.deckY - L.asphaltH;

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_bridge_asphalt', 'primary_surface', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_bridge_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matSteelBright = makeMat('mat_bridge_steel_bright', 'metal_hardware', {
        color: pal.steelBright, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalPlaque = makeCanvasDecal('decal_keystone_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2F1E';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#E6B95C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F8E3B0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 01', w * 0.5, h * 0.40, w - 56);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('ARCH VIADUCT', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.45 });

    const decalClearance = makeCanvasDecal('decal_clearance_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLEARANCE 4.5M', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('MODULAR ARCH SPAN', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 224, roughness: 0.38, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.stoneTrim);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_steel_bright) matByName.mat_bridge_steel_bright.color.set(p.steelBright);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.22);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    const evalUnderArchY = (z) => {
        const u = clamp(z / L.archHalfSpan, -1, 1, 0);
        return L.springY + (L.crownY - L.springY) * Math.sqrt(Math.max(0, 1 - u * u));
    };

    // 1. Primary Under-Deck Stone Arch Barrel Vault & Spandrel Fascia Walls
    const archBevel = 0.022;
    const archCurveSteps = lodSeg(16, 10);
    const halfU = L.snap * 0.5 - archBevel;
    const archPts = [[-halfU, archBevel], [-L.archHalfSpan, archBevel], [-L.archHalfSpan, L.springY]];
    for (let i = 1; i < archCurveSteps; i++) {
        const t = i / archCurveSteps;
        const ang = Math.PI * (1 - t);
        const uz = Math.cos(ang) * L.archHalfSpan;
        const vy = L.springY + Math.sin(ang) * (L.crownY - L.springY);
        archPts.push([uz, vy]);
    }
    archPts.push([L.archHalfSpan, L.springY], [L.archHalfSpan, archBevel], [halfU, archBevel], [halfU, L.archTopY - archBevel], [-halfU, L.archTopY - archBevel]);

    const vaultGeo = makeBeveledExtrude(archPts, L.vaultW, archBevel, { axis: 'x', bevelSegments: 2, smoothBevel: true });
    const vaultMesh = markNamedPart(makeMesh('bridge_arch_vault', vaultGeo, matStone));
    animGroup.add(vaultMesh);

    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.spandrelD, archBevel * 0.85, { axis: 'x', bevelSegments: 2, smoothBevel: true }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spandrel = markNamedPart(makeMesh(`bridge_spandrel_${tag}`, spandrelGeo, matStoneTrim));
        spandrel.position.set(sgn * (L.vaultW * 0.5 + L.spandrelD * 0.5 - 0.02), 0, 0);
        animGroup.add(spandrel);
    }
    spandrelGeo.dispose();

    // 2. Stepped Pier Footings & River Cutwaters (grounded cleanly at y = 0, Z strictly <= 3.0m)
    const footingH = 0.28;
    const footingD = 0.84;
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.14, footingH, footingD, 0.025, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const cutwaterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, Math.max(0.46, L.springY + 0.12), 0.56, 0.04, { segments: 1, smoothness: 2.3, taper: 0.84 }));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn < 0 ? 'entry' : 'exit';
        const footZ = zSgn * (L.snap * 0.5 - footingD * 0.5);
        const footing = markNamedPart(makeMesh(`pier_footing_${zTag}`, footingGeo, matStoneTrim));
        footing.position.set(0, footingH * 0.5, footZ);
        animGroup.add(footing);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const cw = makeMesh(`pier_cutwater_${zTag}_${xTag}`, cutwaterGeo, matStoneTrim);
            cw.position.set(xSgn * (L.totalW * 0.5 + 0.04), (Math.max(0.46, L.springY + 0.12)) * 0.5, zSgn * (L.snap * 0.5 - 0.44));
            animGroup.add(cw);
        }
    }
    footingGeo.dispose();
    cutwaterGeo.dispose();

    // 3. Radiating Voussoir Arch Ring Stones & Crown Keystones with Brass Plaque Decals
    const voussoirCount = 11;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.24, 0.018, 1, smooth));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.30, 0.022, 1, smooth));
    const spandrelOuterX = L.vaultW * 0.5 + L.spandrelD - 0.02;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < voussoirCount; i++) {
            const t = (i + 0.5) / voussoirCount;
            const ang = Math.PI * (1 - t);
            const isCenter = i === Math.floor(voussoirCount / 2);
            const vz = Math.cos(ang) * (L.archHalfSpan + 0.05);
            const vy = L.springY + Math.sin(ang) * (L.crownY - L.springY + 0.06);
            if (isCenter) {
                const ks = markNamedPart(makeMesh(`arch_keystone_${tag}`, keystoneGeo, matStoneTrim));
                ks.position.set(sgn * (spandrelOuterX + 0.05), L.crownY + 0.08, 0);
                animGroup.add(ks);
                mountSurfaceDecal(`keystone_plaque_${tag}`, ks, decalPlaque, [0.22, 0.16], {
                    face: sgn > 0 ? '+x' : '-x',
                    surfaceOffset: 0.0045,
                    conformToSurface: 'auto'
                });
            } else {
                const stone = makeMesh(`arch_voussoir_${tag}_${i + 1}`, voussoirGeo, matStoneTrim);
                stone.position.set(sgn * (spandrelOuterX + 0.02), vy, vz);
                stone.rotation.x = Math.atan2(
                    (L.crownY - L.springY) * Math.cos(ang),
                    -L.archHalfSpan * Math.sin(ang)
                );
                animGroup.add(stone);
            }
        }
    }
    voussoirGeo.dispose();
    keystoneGeo.dispose();

    // 4. Under-Arch Steel Rib Girders & Transverse Cross-Bracing
    const rUnderRib = 0.065;
    const underCurvePts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const ang = Math.PI * (1 - t);
        underCurvePts.push([0, L.springY + Math.sin(ang) * (L.crownY - L.springY) + 0.01, Math.cos(ang) * (L.archHalfSpan + 0.04)]);
    }
    const underRibGeo = makeTaperedTube(underCurvePts, rUnderRib, lodSeg(14, 10), lodSeg(6, 5), {
        profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
    });
    for (const [idx, rx] of [-2.05, 0, 2.05].entries()) {
        const rib = markNamedPart(makeMesh(`under_arch_rib_${idx + 1}`, underRibGeo, matSteel));
        rib.position.set(rx, 0, 0);
        animGroup.add(rib);
    }
    underRibGeo.dispose();

    for (let i = 0; i < L.ribCount; i++) {
        const t = (i + 1) / (L.ribCount + 1);
        const cz = -L.archHalfSpan * 0.84 + t * (L.archHalfSpan * 1.68);
        const cy = evalUnderArchY(cz) - 0.015;
        makeStrutBetween(`under_arch_tie_${i + 1}`, [-2.12, cy, cz], [2.12, cy, cz], 0.045, matSteel, {
            embed: 0.03, radialSeg: 6, parent: animGroup
        });
    }

    // 5. Structural Deck Cornice, Flush Asphalt Roadway, Expansion Joints, Markings & Sidewalks
    const deckGirder = markNamedPart(makeMesh(
        'bridge_deck_girder',
        makeRoundedBox(L.totalW + 0.10, L.deckH - L.asphaltH, L.snap, 0.02, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matStoneTrim
    ));
    deckGirder.position.set(0, (girderBotY + girderTopY) * 0.5, 0);
    animGroup.add(deckGirder);

    const roadDeck = markNamedPart(makeMesh(
        'road_deck_slab',
        makeRoundedBox(L.roadW, L.asphaltH, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.deckY - L.asphaltH * 0.5, 0);
    animGroup.add(roadDeck);

    const dashLen = (L.snap / L.ribCount) * 0.50;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < L.ribCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / L.ribCount);
        const dash = makeMesh(`road_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.015, 0.11, 0.003, 1, 2.6));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn < 0 ? 'entry' : 'exit';
        const ej = markNamedPart(makeMesh(`expansion_joint_${zTag}`, expJointGeo, matSteelBright));
        ej.position.set(0, L.deckY + 0.0075, zSgn * (L.snap * 0.5 - 0.07));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // 6. Sidewalks, Storm Drains, Cat's-Eyes & Parapet Balustrades
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.075, 0.022, 0.075, 0.006, 1, 2.6);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.22, L.snap, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.10, L.snap - 0.04, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const cornerPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, L.parapetH + 0.12, 0.44, 0.022, 1, smooth));
    const midPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.parapetH + 0.06, 0.36, 0.018, 1, smooth));
    const balusterGeo = makeRoundedBox(0.065, L.parapetH - 0.22, 0.065, 0.008, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const swH = L.asphaltH + L.curbH;
        const sw = markNamedPart(makeMesh(
            `bridge_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, swH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matStoneTrim
        ));
        sw.position.set(swX, girderTopY + swH * 0.5, 0);
        animGroup.add(sw);

        const edgeLine = makeMesh(
            `road_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.28, 0.003, 1, 2.6),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckY + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckY - 0.017, sgn * 1.40);
        animGroup.add(drain);

        for (const [ci, cz] of [-1.8, 0, 1.8].entries()) {
            const ce = makeMesh(`bridge_cateye_${tag}_${ci + 1}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.06), L.deckY + 0.011, cz);
            animGroup.add(ce);
        }

        const px = sgn * L.parapetX;
        const plinth = markNamedPart(makeMesh(`parapet_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, swTopY + 0.10, 0);
        animGroup.add(plinth);

        const coping = markNamedPart(makeMesh(`parapet_coping_${tag}`, copingGeo, matStoneTrim));
        coping.position.set(px, swTopY + L.parapetH - 0.05, 0);
        animGroup.add(coping);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn < 0 ? 'entry' : 'exit';
            const ped = markNamedPart(makeMesh(`parapet_pedestal_${zTag}_${tag}`, cornerPedGeo, matStoneTrim));
            ped.position.set(px, swTopY + (L.parapetH + 0.12) * 0.5 - 0.02, zSgn * (L.snap * 0.5 - 0.24));
            animGroup.add(ped);
        }

        const midPed = makeMesh(`parapet_mid_pilaster_${tag}`, midPedGeo, matStoneTrim);
        midPed.position.set(px, swTopY + (L.parapetH + 0.06) * 0.5 - 0.02, 0);
        animGroup.add(midPed);

        for (const baySgn of [-1, 1]) {
            const zA = baySgn * 0.34;
            const zB = baySgn * 2.40;
            for (let b = 0; b < L.ribCount; b++) {
                const bt = (b + 1) / (L.ribCount + 1);
                const bz = zA + (zB - zA) * bt;
                const bal = makeMesh(`parapet_baluster_${tag}_${baySgn < 0 ? 'n' : 'p'}_${b + 1}`, balusterGeo, matSteel);
                bal.position.set(px, swTopY + 0.19 + (L.parapetH - 0.22) * 0.5, bz);
                animGroup.add(bal);
            }
        }
    }
    drainGeo.dispose();
    catEyeGeo.dispose();
    plinthGeo.dispose();
    copingGeo.dispose();
    cornerPedGeo.dispose();
    midPedGeo.dispose();
    balusterGeo.dispose();

    // 7. Optional Overhead Bowstring Steel Arch, Tension Hangers, X-Bracing & Clearance Gantry Sign
    if (L.hasOverheadArch) {
        const archSpanHalf = 2.60;
        const archBaseY = swTopY + L.parapetH - 0.06;
        const evalOverArchY = (z) => {
            const u = clamp(z / archSpanHalf, -1, 1, 0);
            return archBaseY + L.overheadRise * (1 - u * u);
        };

        const overPts = [];
        for (let i = 0; i <= 16; i++) {
            const t = i / 16;
            const oz = -archSpanHalf + t * (archSpanHalf * 2);
            overPts.push([0, evalOverArchY(oz), oz]);
        }
        const rOverArch = 0.095;
        const overArchGeo = makeTaperedTube(overPts, rOverArch, lodSeg(18, 12), lodSeg(6, 5), {
            profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0], capEnds: true
        });
        const rHanger = 0.028;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * L.parapetX;
            const archBeam = markNamedPart(makeMesh(`overhead_arch_rib_${tag}`, overArchGeo, matSteel));
            archBeam.position.set(ax, 0, 0);
            animGroup.add(archBeam);

            for (let i = 0; i < L.ribCount; i++) {
                const t = (i + 1) / (L.ribCount + 1);
                const hz = -archSpanHalf * 0.80 + t * (archSpanHalf * 1.60);
                const hyTop = evalOverArchY(hz);
                makeStrutBetween(`arch_hanger_${tag}_${i + 1}`, [ax, archBaseY - 0.02, hz], [ax, hyTop, hz], rHanger, matSteelBright, {
                    embed: 0.03, radialSeg: 6, parent: animGroup
                });
            }
        }
        overArchGeo.dispose();

        const crownTopY = evalOverArchY(0);
        const portalZ = 1.25;
        const portalY = evalOverArchY(portalZ);
        makeStrutBetween('overhead_crown_beam', [-L.parapetX, crownTopY, 0], [L.parapetX, crownTopY, 0], 0.08, matSteel, {
            embed: 0.04, radialSeg: 6, parent: animGroup
        });
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn < 0 ? 'entry' : 'exit';
            makeStrutBetween(`overhead_portal_beam_${zTag}`, [-L.parapetX, portalY, zSgn * portalZ], [L.parapetX, portalY, zSgn * portalZ], 0.065, matSteel, {
                embed: 0.04, radialSeg: 6, parent: animGroup
            });
            // Offset X-bracing diagonals by 0.025m in Y so crossing struts never Z-fight
            makeStrutBetween(`overhead_xbrace_a_${zTag}`, [-L.parapetX, portalY, zSgn * portalZ], [L.parapetX, crownTopY + 0.012, 0], 0.032, matSteelBright, {
                embed: 0.03, radialSeg: 6, parent: animGroup
            });
            makeStrutBetween(`overhead_xbrace_b_${zTag}`, [L.parapetX, portalY, zSgn * portalZ], [-L.parapetX, crownTopY - 0.012, 0], 0.032, matSteelBright, {
                embed: 0.03, radialSeg: 6, parent: animGroup
            });
        }

        const signBoard = markNamedPart(makeMesh(
            'overhead_clearance_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.44, 0.08, 0.014, 1, 2.5)),
            matSteel
        ));
        signBoard.position.set(0, crownTopY - 0.24, 0);
        animGroup.add(signBoard);
        mountSurfaceDecal('clearance_sign_front', signBoard, decalClearance, [1.74, 0.36], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('clearance_sign_back', signBoard, decalClearance, [1.74, 0.36], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const beaconBase = makeMesh('crown_beacon_base', makeRoundedBox(0.24, 0.10, 0.24, 0.015, 1, 2.4), matBrass);
        beaconBase.position.set(0, crownTopY + 0.09, 0);
        animGroup.add(beaconBase);

        const rBeacon = 0.095;
        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [rBeacon, 0], [rBeacon * 0.96, 0.08], [rBeacon * 0.65, 0.14], [0, 0.16]
        ], lodSeg(10, 8));
        const beaconDome = markNamedPart(makeMesh('crown_nav_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(0, crownTopY + 0.13, 0);
        animGroup.add(beaconDome);
    }

    // 8. Optional Corner Pier Lantern Posts (seated on pedestal outer caps, clear of overhead arch)
    if (L.hasLanterns) {
        const pedTopY = swTopY + L.parapetH + 0.09;
        const rPost = 0.055;
        const postProfileGeo = makeLatheProfile([
            [0, 0], [rPost * 1.9, 0], [rPost * 1.6, 0.08], [rPost * 1.1, 0.16],
            [rPost * 0.85, 0.72], [rPost * 1.35, 0.78], [rPost * 1.65, 0.84], [0, 0.84]
        ], lodSeg(10, 8));
        const rGlobe = 0.105;
        const globeGeo = makeLatheProfile([
            [0, 0], [rGlobe * 0.72, 0.02], [rGlobe, 0.12], [rGlobe * 0.92, 0.22], [rGlobe * 0.65, 0.28], [0, 0.29]
        ], lodSeg(10, 8));
        const capGeo = makeLatheProfile([
            [0, 0], [rGlobe * 1.38, 0.02], [rGlobe * 0.82, 0.10], [rGlobe * 0.22, 0.17], [0, 0.22]
        ], lodSeg(8, 6));

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn < 0 ? 'entry' : 'exit';
            const lz = zSgn * (L.snap * 0.5 - 0.16);
            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                const lx = xSgn * L.parapetX;

                const post = markNamedPart(makeMesh(`bridge_lantern_post_${zTag}_${xTag}`, postProfileGeo, matSteel));
                post.position.set(lx, pedTopY - 0.02, lz);
                animGroup.add(post);

                const globe = makeMesh(`bridge_lantern_globe_${zTag}_${xTag}`, globeGeo, matGlow, false);
                globe.position.set(lx, pedTopY + 0.81, lz);
                animGroup.add(globe);

                const cap = makeMesh(`bridge_lantern_cap_${zTag}_${xTag}`, capGeo, matBrass);
                cap.position.set(lx, pedTopY + 1.09, lz);
                animGroup.add(cap);
            }
        }
        postProfileGeo.dispose();
        globeGeo.dispose();
        capGeo.dispose();
    }

    // 9. Standard Modular Road/Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, (girderBotY + swTopY) * 0.5, 0],
        halfExtents: [L.totalW * 0.5, (swTopY - girderBotY) * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    const pierD = L.snap * 0.5 - L.archHalfSpan;
    addCollider({
        name: 'col_pier_entry',
        type: 'box',
        parentNode: animGroup,
        center: [0, girderBotY * 0.5, -L.snap * 0.5 + pierD * 0.5],
        halfExtents: [L.totalW * 0.5, girderBotY * 0.5, pierD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_exit',
        type: 'box',
        parentNode: animGroup,
        center: [0, girderBotY * 0.5, L.snap * 0.5 - pierD * 0.5],
        halfExtents: [L.totalW * 0.5, girderBotY * 0.5, pierD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_parapet_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.parapetX, swTopY + L.parapetH * 0.5, 0],
            halfExtents: [0.18, L.parapetH * 0.5, L.snap * 0.5],
            layer: 'architecture'
        });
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