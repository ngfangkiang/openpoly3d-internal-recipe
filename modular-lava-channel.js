// Asset: modular_lava_channel | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_lava_channel',
    name: 'Modular Lava Channel',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'hazard_channel'],
    sceneTags: ['dungeon', 'lava', 'channel', 'water', 'floor', 'modular', 'volcanic', 'forge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_forge', options: ['obsidian_forge', 'basalt_crypt', 'ashen_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.16, step: 0.08 },
        hasIronGrate: { type: 'boolean', group: 'structure', default: true },
        hasRunicCurbs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Forge Channel', values: { colorway: 'obsidian_forge', accentColor: '', channelWidth: 0.92, hasIronGrate: true, hasRunicCurbs: true, nightMode: false } },
        compact_min: { label: 'Narrow Bare Trough', values: { colorway: 'basalt_crypt', accentColor: '', channelWidth: 0.68, hasIronGrate: false, hasRunicCurbs: false, nightMode: false } },
        grand_max: { label: 'Wide Grated Magma Canal', values: { colorway: 'obsidian_forge', accentColor: '', channelWidth: 1.16, hasIronGrate: true, hasRunicCurbs: true, nightMode: false } },
        night_or_state: { label: 'Molten Night Surge', values: { colorway: 'obsidian_forge', accentColor: '#FF5A1F', channelWidth: 1.0, hasIronGrate: true, hasRunicCurbs: true, nightMode: true } },
        alt_silhouette: { label: 'Arcane Ashen Conduit', values: { colorway: 'ashen_ruin', accentColor: '#00E5FF', channelWidth: 0.84, hasIronGrate: false, hasRunicCurbs: true, nightMode: false } }
    },
    relatedAssets: ['modular_lava_corner', 'modular_lava_sluice_gate', 'volcanic_forge_brazier', 'obsidian_bridge_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_forge', 'basalt_crypt', 'ashen_ruin'], 'obsidian_forge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 0.68, 1.16, 0.92);
    const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
    const hasRunicCurbs = options.hasRunicCurbs !== undefined ? Boolean(options.hasRunicCurbs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, channelWidth, hasIronGrate, hasRunicCurbs, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_forge: { stone: '#454954', trim: '#5B6270', crust: '#2A2D34', iron: '#343A44', brass: '#C99642', lava: '#FF6A1A', lavaHot: '#FFD15C', lavaDeep: '#992208' },
        basalt_crypt: { stone: '#585F6B', trim: '#707886', crust: '#323740', iron: '#3B424D', brass: '#B68A4C', lava: '#FF7B24', lavaHot: '#FFE07A', lavaDeep: '#A83210' },
        ashen_ruin: { stone: '#686A6E', trim: '#82858B', crust: '#3B3D42', iron: '#2F353E', brass: '#A88952', lava: '#FF5E3A', lavaHot: '#FFB870', lavaDeep: '#7A1E14' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_forge;
    const lavaHex = resolveHex(accentColor, pal.lava);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        channelW: channelWidth,
        bankD: (2.0 - channelWidth) * 0.5,
        trenchD: 0.56,
        deckH: 0.08,
        curbW: 0.14,
        curbH: 0.062,
        linerD: 0.065,
        lavaY: -0.14,
        grateSpanW: 0.84,
        grateY: 0.056,
        bollardH: 0.34,
        hasIronGrate,
        hasRunicCurbs
    });

    const aoRange = [-L.trenchD - 0.12, L.bollardH + 0.06];
    const matStone = makeMat('mat_ch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.84, roleProfile.roughnessLadder.primary || 0.88),
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: aoRange
    });
    const matTrim = makeMat('mat_ch_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: aoRange
    });
    const matCrust = makeMat('mat_ch_crust', 'stone_mineral', {
        color: pal.crust,
        roughness: 0.56,
        metalness: 0.08,
        microTexture: true,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_ch_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_ch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.86
    });

    const lavaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        steps: 6,
        seed: 407,
        colorRamp: [pal.lavaDeep, pal.lava, pal.lavaHot, '#FFF3B0']
    });
    lavaTex.repeat.set(2.2, Math.max(1.0, L.channelW * 1.35));

    const matLava = makeMat('mat_ch_lava', 'emissive_core', {
        color: lavaHex,
        map: lavaTex,
        emissiveMap: lavaTex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: lavaHex,
        emissiveIntensity: nightMode ? 1.65 : 0.82,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.82,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, {
        scrollUV: [0.075, 0.012],
        pulseHz: 0.42,
        pulseAmpRange: [0.88, 1.18]
    });

    const matRuneGlow = makeMat('mat_ch_rune_glow', 'emissive_core', {
        color: lavaHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: lavaHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ch_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = lavaHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 44);
        ctx.lineTo(w - 48, h * 0.5);
        ctx.lineTo(w * 0.5, h - 44);
        ctx.lineTo(48, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAGMA', w * 0.5, h * 0.5, w * 0.52);
    }, {
        size: 256,
        roughness: 0.52,
        metalness: 0.25,
        emissive: lavaHex,
        emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_forge;
        const glow = rHex(applied.accentColor, p.lava);
        if (matByName.mat_ch_stone) matByName.mat_ch_stone.color.set(p.stone);
        if (matByName.mat_ch_trim) matByName.mat_ch_trim.color.set(p.trim);
        if (matByName.mat_ch_crust) matByName.mat_ch_crust.color.set(p.crust);
        if (matByName.mat_ch_iron) matByName.mat_ch_iron.color.set(p.iron);
        if (matByName.mat_ch_brass) matByName.mat_ch_brass.color.set(p.brass);
        if (matByName.mat_ch_lava) {
            matByName.mat_ch_lava.color.set(glow);
            setDayEmissive(matByName.mat_ch_lava, glow, 0.82);
            setNightEmissive(matByName.mat_ch_lava, glow, 1.65);
        }
        if (matByName.mat_ch_rune_glow) {
            matByName.mat_ch_rune_glow.color.set(glow);
            setDayEmissive(matByName.mat_ch_rune_glow, glow, 0.42);
            setNightEmissive(matByName.mat_ch_rune_glow, glow, 1.55);
        }
        if (matByName.mat_ch_rune_decal) {
            setDayEmissive(matByName.mat_ch_rune_decal, glow, 0.22);
            setNightEmissive(matByName.mat_ch_rune_decal, glow, 0.95);
        }
    });

    const bedSlab = markNamedPart(makeMesh(
        'channel_bed_slab',
        makeRoundedBox(L.tileW, 0.14, L.tileD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matCrust
    ));
    bedSlab.position.set(0, -L.trenchD - 0.07, 0);
    animGroup.add(bedSlab);

    const bankBaseH = L.trenchD - L.deckH;
    const bankBaseGeo = makeRoundedBox(L.tileW, bankBaseH, L.bankD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const deckGeo = makeRoundedBox(L.tileW, L.deckH, L.bankD - 0.008, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.curbH, L.curbW, 0.012, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }));
    const linerGeo = makeRoundedBox(L.tileW, bankBaseH * 0.72, L.linerD, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });

    const bankColliders = [];
    const deckMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const bankCenterZ = sgn * (L.channelW * 0.5 + L.bankD * 0.5);

        const bankBase = markNamedPart(makeMesh(`bank_base_${tag}`, bankBaseGeo, matStone));
        bankBase.position.set(0, -L.deckH - bankBaseH * 0.5, bankCenterZ);
        animGroup.add(bankBase);

        const deck = markNamedPart(makeMesh(`walkway_deck_${tag}`, deckGeo, matTrim));
        deck.position.set(0, -L.deckH * 0.5, sgn * (L.channelW * 0.5 + (L.bankD - 0.008) * 0.5 + 0.008));
        animGroup.add(deck);
        deckMeshes.push({ mesh: deck, sgn, tag });

        const curb = markNamedPart(makeMesh(`curb_coping_${tag}`, curbGeo, matTrim));
        curb.position.set(0, L.curbH * 0.5 - 0.008, sgn * (L.channelW * 0.5 + L.curbW * 0.5 - 0.012));
        animGroup.add(curb);

        const liner = markNamedPart(makeMesh(`trench_liner_${tag}`, linerGeo, matCrust));
        liner.position.set(0, -L.deckH - bankBaseH * 0.54, sgn * (L.channelW * 0.5 - L.linerD * 0.5 + 0.012));
        animGroup.add(liner);

        bankColliders.push([bankBase, deck, curb]);
    }
    bankBaseGeo.dispose();
    deckGeo.dispose();
    curbGeo.dispose();
    linerGeo.dispose();

    const innerFlowW = L.channelW - L.linerD * 2 + 0.04;
    const lavaSurface = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.tileW, 0.042, innerFlowW, 0.006, { segments: 1, smoothness: 2.2, flatAxes: ['x'] }),
        matLava,
        false
    ));
    lavaSurface.position.set(0, L.lavaY, 0);
    animGroup.add(lavaSurface);

    const corbelPts = [[-0.06, 0.08], [0.06, 0.08], [0.04, -0.10], [-0.04, -0.10]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.14, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        for (const [ci, cx] of [[-0.64, 'l'], [0.64, 'r']].entries()) {
            const corbel = makeMesh(`channel_corbel_${tag}_${cx[1]}`, corbelGeo, matIron);
            corbel.position.set(cx[0], -0.09, sgn * (L.channelW * 0.5 - 0.02));
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const ventGeoFront = makeRecessedPanel(0.34, 0.15, 0.06, 0.032, 0.038, 0.006, { upAxis: '-z' });
    const ventFront = markNamedPart(makeMesh('trench_vent_front', ventGeoFront, matIron));
    ventFront.position.set(-0.22, -0.24, L.channelW * 0.5 - L.linerD + 0.014);
    animGroup.add(ventFront);
    ventGeoFront.dispose();

    const ventGeoBack = makeRecessedPanel(0.34, 0.15, 0.06, 0.032, 0.038, 0.006, { upAxis: '+z' });
    const ventBack = markNamedPart(makeMesh('trench_vent_back', ventGeoBack, matIron));
    ventBack.position.set(0.26, -0.24, -(L.channelW * 0.5 - L.linerD + 0.014));
    animGroup.add(ventBack);
    ventGeoBack.dispose();

    const crustSpecs = [
        [-0.72, -0.10, 0.13, 0.055, 0.09],
        [-0.36, 0.14, 0.15, 0.062, 0.11],
        [0.08, -0.16, 0.12, 0.052, 0.085],
        [0.44, 0.12, 0.16, 0.060, 0.10],
        [0.74, -0.06, 0.11, 0.048, 0.08],
        [-0.08, 0.06, 0.10, 0.044, 0.075]
    ];
    for (let i = 0; i < crustSpecs.length; i++) {
        const [cx, czNorm, rx, ry, rz] = crustSpecs[i];
        const cz = czNorm * Math.min(1.0, innerFlowW / 0.72);
        const crustGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(1, 0)));
        crustGeo.scale(rx, ry, rz);
        const crust = makeMesh(`lava_crust_${i + 1}`, crustGeo, matCrust);
        crust.position.set(cx, L.lavaY + 0.016, cz);
        crust.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(crust);
        crustGeo.dispose();
    }

    const flagOffsetZ = L.channelW * 0.5 + L.curbW + Math.max(0.08, (L.bankD - L.curbW) * 0.48);
    const flagSpots = [
        [-0.68, flagOffsetZ, 0.36, 0.22],
        [0.02, flagOffsetZ + 0.02, 0.42, 0.20],
        [0.64, flagOffsetZ - 0.01, 0.34, 0.22],
        [-0.60, -flagOffsetZ + 0.01, 0.38, 0.21],
        [0.14, -flagOffsetZ - 0.02, 0.36, 0.22],
        [0.68, -flagOffsetZ, 0.32, 0.20]
    ];
    for (let i = 0; i < flagSpots.length; i++) {
        const [fx, fz, fw, fd] = flagSpots[i];
        const clampedD = Math.min(fd, Math.max(0.10, L.bankD - L.curbW - 0.06));
        const flagGeo = makeRoundedBox(fw, 0.018, clampedD, 0.005, 1, 2.4);
        const flag = makeMesh(`walkway_flagstone_${i + 1}`, flagGeo, matStone);
        flag.position.set(fx, 0.002 + (i % 2) * 0.003, Math.sign(fz) * Math.min(Math.abs(fz), 1.0 - clampedD * 0.5 - 0.02));
        flag.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(flag);
        flagGeo.dispose();
    }

    const bridgeColliders = [];
    if (L.hasIronGrate) {
        const girderLen = L.channelW + L.curbW * 1.45;
        const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.072, girderLen, 0.008, 1, 2.6));
        for (const [gi, gx] of [-L.grateSpanW * 0.5 + 0.04, L.grateSpanW * 0.5 - 0.04].entries()) {
            const gTag = gi === 0 ? 'l' : 'r';
            const girder = markNamedPart(makeMesh(`grate_girder_${gTag}`, girderGeo, matIron));
            girder.position.set(gx, L.grateY, 0);
            animGroup.add(girder);
            bridgeColliders.push(girder);
        }
        girderGeo.dispose();

        const barCount = 5;
        const barSpanZ = L.channelW + 0.04;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateSpanW - 0.06, 0.026, 0.064, 0.006, 1, 2.5));
        for (let i = 0; i < barCount; i++) {
            const t = barCount > 1 ? i / (barCount - 1) - 0.5 : 0;
            const bar = makeMesh(`grate_crossbar_${i + 1}`, barGeo, matIron);
            bar.position.set(0, L.grateY + 0.032, t * (barSpanZ - 0.14));
            animGroup.add(bar);
            bridgeColliders.push(bar);
        }
        barGeo.dispose();

        const anchorGeo = makeRoundedBox(0.13, 0.034, 0.12, 0.008, 1, 2.6);
        const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.024, 6);
        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'r' : 'l';
                const ax = sgnX * (L.grateSpanW * 0.5 - 0.04);
                const az = sgnZ * (L.channelW * 0.5 + L.curbW * 0.56);
                const anchor = makeMesh(`grate_anchor_${zTag}${xTag}`, anchorGeo, matIron);
                anchor.position.set(ax, L.curbH - 0.004, az);
                const rivet = makeMesh(`grate_rivet_${zTag}${xTag}`, rivetGeo, matBrass);
                rivet.position.set(ax, L.curbH + 0.018, az);
                animGroup.add(anchor, rivet);
            }
        }
        anchorGeo.dispose();
        rivetGeo.dispose();
    }

    if (L.hasRunicCurbs) {
        const bollardX = 0.78;
        const bollardZ = L.channelW * 0.5 + L.curbW * 0.52;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.075, 0.15, 0.010, 1, 2.6));
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, L.bollardH, 0.105, 0.014, 2, 2.5));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.052, 0.135, 0.012, 1, 2.6));
        const ringGeo = makeRoundedBox(0.118, 0.032, 0.118, 0.006, 1, 2.4);

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'f' : 'b';
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'r' : 'l';
                const bx = sgnX * bollardX;
                const bz = sgnZ * bollardZ;

                const plinth = makeMesh(`bollard_plinth_${zTag}${xTag}`, plinthGeo, matTrim);
                plinth.position.set(bx, L.curbH + 0.022, bz);
                const post = markNamedPart(makeMesh(`bollard_post_${zTag}${xTag}`, postGeo, matIron));
                post.position.set(bx, L.curbH + L.bollardH * 0.5 + 0.02, bz);
                const ring = makeMesh(`bollard_rune_ring_${zTag}${xTag}`, ringGeo, matRuneGlow, false);
                ring.position.set(bx, L.curbH + L.bollardH * 0.66, bz);
                const cap = makeMesh(`bollard_cap_${zTag}${xTag}`, capGeo, matBrass);
                cap.position.set(bx, L.curbH + L.bollardH + 0.028, bz);

                animGroup.add(plinth, post, ring, cap);
            }

            if (!L.hasIronGrate) {
                makeStrutBetween(
                    `guard_rail_${zTag}`,
                    [-bollardX, L.curbH + L.bollardH * 0.78, sgnZ * bollardZ],
                    [bollardX, L.curbH + L.bollardH * 0.78, sgnZ * bollardZ],
                    0.022,
                    matIron,
                    { embed: 0.02, radialSeg: 8, parent: animGroup }
                );
            }
        }
        plinthGeo.dispose();
        postGeo.dispose();
        capGeo.dispose();
        ringGeo.dispose();

        const decalW = Math.min(0.28, Math.max(0.16, L.bankD - L.curbW - 0.08));
        for (const entry of deckMeshes) {
            mountSurfaceDecal(`rune_plaque_${entry.tag}`, entry.mesh, matRuneDecal, [decalW, decalW], {
                face: '+y',
                surfaceOffset: 0.005,
                offsetUV: [entry.sgn * 0.42, 0],
                conformToSurface: 'auto',
                parent: animGroup
            });
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('tile_center', animGroup, [0, L.hasIronGrate ? L.grateY + 0.048 : 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });

    addAutoCollider(bedSlab, { name: 'col_channel_bed', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bankColliders[0], { name: 'col_bank_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bankColliders[1], { name: 'col_bank_front', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (bridgeColliders.length > 0) {
        addAutoCollider(bridgeColliders, { name: 'col_iron_grate', type: 'box', parentNode: animGroup, layer: 'architecture' });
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