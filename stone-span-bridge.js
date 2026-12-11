// Asset: stone_span_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge | Rig: static_diorama | GridSnap: 6.0m locked
// Civil Engineering Arch: Vaulted stone span, radial voussoirs, expansion joints, optional lamp stanchions

export const meta = {
    id: 'stone_span_bridge',
    name: 'Stone Span Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'stone', 'arch', 'span', 'modular', 'medieval', 'civic', 'river_crossing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_civic', options: ['granite_civic', 'sandstone_roman', 'basalt_gothic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.10 },
        voussoirCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 13, step: 2 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Civic Arch', values: { colorway: 'granite_civic', accentColor: '', archHeight: 1.35, voussoirCount: 9, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Footbridge Span', values: { colorway: 'granite_civic', accentColor: '', archHeight: 0.95, voussoirCount: 7, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Roman Aqueduct', values: { colorway: 'sandstone_roman', accentColor: '', archHeight: 1.75, voussoirCount: 13, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Gothic Lantern Night', values: { colorway: 'basalt_gothic', accentColor: '#FF9E2C', archHeight: 1.45, voussoirCount: 11, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Open Sandstone Causeway', values: { colorway: 'sandstone_roman', accentColor: '#00E5FF', archHeight: 1.25, voussoirCount: 9, hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['stone_river_abutment', 'steel_truss_span', 'arched_tunnel_portal', 'cobble_city_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_civic', 'sandstone_roman', 'basalt_gothic'], 'granite_civic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.95, 1.75, 1.35);
    const rawVoussoirs = clampInt(options.voussoirCount, 7, 13, 9);
    const voussoirCount = rawVoussoirs % 2 === 0 ? rawVoussoirs + 1 : rawVoussoirs;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, voussoirCount, hasLanterns, nightMode });

    const role = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_civic: { stone: '#7C8490', trim: '#9DA4B0', cobble: '#5D6470', iron: '#3A414A', brass: '#D4A24C', glass: '#B8E4F8', glow: '#FF9E2C' },
        sandstone_roman: { stone: '#C4A87E', trim: '#DFC79F', cobble: '#9B8260', iron: '#4B443E', brass: '#D8A84E', glass: '#DCEFF7', glow: '#FFB84D' },
        basalt_gothic: { stone: '#4E545E', trim: '#6D7482', cobble: '#3B404A', iron: '#2A2F38', brass: '#C69244', glass: '#9AC8E8', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_civic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const springY = 0.36;
    const archCrownY = springY + archHeight;
    const spandrelMinH = 0.28;
    const deckBotY = archCrownY + spandrelMinH;
    const deckH = 0.22;
    const deckTopY = deckBotY + deckH;
    const curbH = 0.16;
    const parapetH = 0.72;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        archHalfZ: 2.978,
        archW: 5.44,
        roadW: 4.10,
        sidewalkW: 0.75,
        totalW: 5.60,
        archHalfSpan: 2.02,
        springY,
        archRise: archHeight,
        archCrownY,
        spandrelMinH,
        deckBotY,
        deckH,
        deckTopY,
        curbH,
        parapetW: 0.34,
        parapetH,
        copingH: 0.11,
        smooth: role.smoothness || 2.45
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: role.roughnessLadder.primary || 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: role.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: role.roughnessLadder.trim || 0.80, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'primary_surface', {
        color: pal.cobble, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: role.roughnessLadder.metal || 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_keystone_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.iron, accentColor: pal.brass, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.iron;
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCH', w * 0.5, h * 0.78, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.08, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_civic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Sculpted Stone Arch Vault & Abutment Spandrels (axis: 'x' maps 2D u->+Z, v->+Y)
    const archPts = [
        [-L.archHalfZ, 0],
        [-L.archHalfSpan, 0],
        [-L.archHalfSpan, L.springY]
    ];
    const archSeg = 18;
    for (let i = 1; i < archSeg; i++) {
        const ang = Math.PI * (1 - i / archSeg);
        archPts.push([
            Math.cos(ang) * L.archHalfSpan,
            L.springY + Math.sin(ang) * L.archRise
        ]);
    }
    archPts.push(
        [L.archHalfSpan, L.springY],
        [L.archHalfSpan, 0],
        [L.archHalfZ, 0],
        [L.archHalfZ, L.deckBotY],
        [-L.archHalfZ, L.deckBotY]
    );
    const archVaultGeo = makeBeveledExtrude(archPts, L.archW - 0.04, 0.02, {
        axis: 'x', bevelSegments: 2, creaseDeg: 40
    });
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', archVaultGeo, matStone));
    animGroup.add(archVault);

    // 2. Stepped Abutment Plinths & Flanking Cutwater Buttresses (zero Z-fighting, flush Z seams)
    const pierDepth = L.halfSnap - L.archHalfSpan;
    const plinthGeo = makeRoundedBox(L.archW + 0.22, 0.24, pierDepth, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const cutwaterPts = [
        [-0.36, 0], [0.36, 0], [0.36, 0.34], [0, 0.56], [-0.36, 0.34]
    ];
    const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, L.springY + 0.42, 0.02, {
        axis: 'y', bevelSegments: 2, creaseDeg: 38
    }));
    const cutCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.10, 0.52, 0.016, 1, L.smooth));

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn > 0 ? 'front' : 'rear';
        const pierZ = endSgn * (L.halfSnap - pierDepth * 0.5);
        const plinth = markNamedPart(makeMesh(`bridge_abutment_plinth_${endTag}`, plinthGeo, matTrim));
        plinth.position.set(0, 0.12, pierZ);
        animGroup.add(plinth);

        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const cw = makeMesh(`bridge_cutwater_${endTag}_${sideTag}`, cutwaterGeo, matTrim);
            cw.rotation.y = sideSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            cw.position.set(sideSgn * (L.archW * 0.5 + 0.14), (L.springY + 0.42) * 0.5, endSgn * (L.archHalfSpan + 0.44));
            animGroup.add(cw);

            const cap = makeMesh(`bridge_cutwater_cap_${endTag}_${sideTag}`, cutCapGeo, matStone);
            cap.position.set(sideSgn * (L.archW * 0.5 + 0.10), L.springY + 0.45, endSgn * (L.archHalfSpan + 0.44));
            animGroup.add(cap);
        }
    }
    plinthGeo.dispose(); cutwaterGeo.dispose(); cutCapGeo.dispose();

    // 3. Radial Stone Voussoir Arch Rings & Hero Keystones with Crest Medallions
    const midIdx = Math.floor(voussoirCount / 2);
    const arcBlockZ = (Math.PI * (L.archHalfSpan + L.archRise) * 0.5) / voussoirCount * 0.88;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, Math.min(arcBlockZ, 0.46), 0.016, 1, L.smooth));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, Math.min(arcBlockZ * 1.12, 0.50), 0.018, 1, L.smooth));

    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';
        for (let i = 0; i < voussoirCount; i++) {
            const isKey = i === midIdx;
            const t = (i + 0.5) / voussoirCount;
            const ang = Math.PI * (1 - t);
            const rOffset = isKey ? 0.11 : 0.08;
            const vz = Math.cos(ang) * (L.archHalfSpan + rOffset);
            const vy = L.springY + Math.sin(ang) * (L.archRise + rOffset);
            const nz = L.archRise * Math.cos(ang);
            const ny = L.archHalfSpan * Math.sin(ang);
            const rx = Math.atan2(nz, ny);

            const vMesh = makeMesh(
                isKey ? `bridge_keystone_${sideTag}` : `bridge_voussoir_${sideTag}_${i + 1}`,
                isKey ? keystoneGeo : voussoirGeo,
                isKey ? matTrim : (i % 2 === 0 ? matTrim : matStone)
            );
            vMesh.position.set(sideSgn * (L.archW * 0.5 + (isKey ? 0.04 : 0.015)), vy, vz);
            vMesh.rotation.x = rx;
            if (!isKey) vMesh.rotation.z = (rand() - 0.5) * 0.035;
            animGroup.add(vMesh);

            if (isKey) {
                markNamedPart(vMesh);
                mountSurfaceDecal(`keystone_crest_${sideTag}`, vMesh, matCrest, [0.22, 0.22], {
                    face: sideSgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
                });
            }
        }
    }
    voussoirGeo.dispose(); keystoneGeo.dispose();

    // 4. Roadway Deck Slab, Raised Paving Stones, Steel Expansion Joints & Recessed Storm Drains
    const deckSlab = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.totalW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matCobble
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const corniceGeo = makeRoundedBox(0.18, 0.12, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.018, 0.20, 0.004, 1, 2.6));
    for (const endSgn of [-1, 1]) {
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${endSgn > 0 ? 'front' : 'rear'}`, expJointGeo, matIron));
        expJoint.position.set(0, L.deckTopY + 0.009, endSgn * (L.halfSnap - 0.16));
        animGroup.add(expJoint);
    }
    expJointGeo.dispose();

    const paverCount = Math.max(3, Math.floor(voussoirCount / 2));
    const paverLen = (L.snap - 0.80) / paverCount * 0.62;
    const paverGeo = makeRoundedBox(0.28, 0.016, paverLen, 0.005, 1, 2.6);
    for (let i = 0; i < paverCount; i++) {
        const pz = -(L.halfSnap - 0.45) + (i + 0.5) * ((L.snap - 0.90) / paverCount);
        const paver = makeMesh(`bridge_center_paver_${i + 1}`, paverGeo, matTrim);
        paver.position.set(0, L.deckTopY + 0.008, pz);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // 5. Sidewalks, Parapet Walls, Stepped Coping Caps, Recessed Drains, Scuppers & Navigation Beacons
    const swGeo = makeRoundedBox(L.sidewalkW, L.curbH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const paraGeo = makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.08, L.copingH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.34, 0.048, 0.48, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const recessGeo = makeRecessedPanel(0.06, 0.34, 1.32, 0.05, 0.038, 0.008, { upAxis: '+x' });
    const recessGeoNeg = makeRecessedPanel(0.06, 0.34, 1.32, 0.05, 0.038, 0.008, { upAxis: '-x' });
    const scupperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.11, 0.14, 0.012, 1, 2.5));
    const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.22, 0.014, 1, 2.5));
    const beaconCoreGeo = makeRoundedBox(0.08, 0.08, 0.14, 0.010, 1, 2.4);

    // Optional Lamp Stanchion Shared Geometries
    const rPostBase = 0.10;
    const postProfile = [
        [0, 0], [rPostBase, 0], [rPostBase, 0.06], [0.065, 0.14],
        [0.048, 0.56], [0.068, 0.62], [0.038, 0.72], [0.038, 1.12],
        [0.075, 1.18], [0, 1.18]
    ];
    const postLatheGeo = makeLatheProfile(postProfile, 10);
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.16, 0], [0.11, 0.09], [0.03, 0.16], [0, 0.19]], 8);
    const lanternGlassGeo = makeRoundedBox(0.18, 0.24, 0.18, 0.022, 1, 2.4);
    const lanternCoreGeo = makeRoundedBox(0.075, 0.13, 0.075, 0.016, 1, 2.4);
    const pierBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.12, L.parapetH + L.copingH + 0.08, 0.46, 0.018, 1, L.smooth));

    const parapetMeshesL = [];
    const parapetMeshesR = [];

    for (const sideSgn of [-1, 1]) {
        const sideTag = sideSgn > 0 ? 'l' : 'r';
        const swX = sideSgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const paraX = sideSgn * (L.totalW * 0.5 - L.parapetW * 0.5);
        const swTopY = L.deckTopY + L.curbH;
        const paraTopY = swTopY + L.parapetH;

        const cornice = makeMesh(`bridge_cornice_${sideTag}`, corniceGeo, matTrim);
        cornice.position.set(sideSgn * (L.archW * 0.5 + 0.05), L.deckBotY - 0.04, 0);
        animGroup.add(cornice);

        const sw = markNamedPart(makeMesh(`bridge_sidewalk_${sideTag}`, swGeo, matTrim));
        sw.position.set(swX, L.deckTopY + L.curbH * 0.5, 0);
        animGroup.add(sw);

        const para = markNamedPart(makeMesh(`bridge_parapet_${sideTag}`, paraGeo, matStone));
        para.position.set(paraX, swTopY + L.parapetH * 0.5, 0);
        animGroup.add(para);

        const coping = markNamedPart(makeMesh(`bridge_coping_${sideTag}`, copingGeo, matTrim));
        coping.position.set(paraX, paraTopY + L.copingH * 0.5, 0);
        animGroup.add(coping);

        if (sideSgn > 0) parapetMeshesL.push(para, coping);
        else parapetMeshesR.push(para, coping);

        for (const rz of [-1.55, 1.55]) {
            const panel = makeMesh(`bridge_parapet_panel_${sideTag}_${rz > 0 ? 'f' : 'r'}`, sideSgn > 0 ? recessGeo : recessGeoNeg, matTrim);
            panel.position.set(paraX + sideSgn * (L.parapetW * 0.5 + 0.015), swTopY + L.parapetH * 0.52, rz);
            animGroup.add(panel);
        }

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${sideTag}`, drainGeo, matIron));
        drain.position.set(sideSgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.016, sideSgn * 1.15);
        animGroup.add(drain);

        for (const sz of [-1.35, 1.35]) {
            const scupper = makeMesh(`bridge_scupper_${sideTag}_${sz > 0 ? 'f' : 'r'}`, scupperGeo, matIron);
            scupper.position.set(sideSgn * (L.archW * 0.5 + 0.10), L.deckBotY + 0.04, sz);
            animGroup.add(scupper);
        }

        const beaconY = L.archCrownY - 0.04;
        const beaconBox = makeMesh(`bridge_nav_beacon_${sideTag}`, beaconHousingGeo, matIron);
        beaconBox.position.set(sideSgn * (L.archW * 0.5 - 0.04), beaconY, 0);
        animGroup.add(beaconBox);

        const beaconCore = makeMesh(`bridge_nav_core_${sideTag}`, beaconCoreGeo, matGlow, false);
        beaconCore.position.set(sideSgn * (L.archW * 0.5 + 0.01), beaconY, 0);
        animGroup.add(beaconCore);

        if (hasLanterns) {
            for (const lz of [-1.75, 1.75]) {
                const lTag = `${sideTag}_${lz > 0 ? 'f' : 'r'}`;
                const pierBlock = makeMesh(`bridge_lamp_pier_${lTag}`, pierBlockGeo, matTrim);
                pierBlock.position.set(paraX, swTopY + (L.parapetH + L.copingH + 0.08) * 0.5, lz);
                animGroup.add(pierBlock);

                const baseY = swTopY + L.parapetH + L.copingH + 0.06;
                const post = markNamedPart(makeMesh(`bridge_lamp_post_${lTag}`, postLatheGeo, matIron));
                post.position.set(paraX, baseY, lz);
                animGroup.add(post);

                const glassY = baseY + 1.29;
                const glass = makeMesh(`bridge_lantern_glass_${lTag}`, lanternGlassGeo, matGlass, false);
                glass.position.set(paraX, glassY, lz);
                animGroup.add(glass);

                const core = makeMesh(`bridge_lantern_core_${lTag}`, lanternCoreGeo, matGlow, false);
                core.position.set(paraX, glassY, lz);
                animGroup.add(core);

                const cap = makeMesh(`bridge_lantern_cap_${lTag}`, lanternCapGeo, matBrass);
                cap.position.set(paraX, glassY + 0.11, lz);
                animGroup.add(cap);

                makeStrutBetween(
                    `bridge_lantern_brace_${lTag}`,
                    [paraX, baseY + 0.92, lz],
                    [paraX - sideSgn * 0.14, baseY + 1.15, lz],
                    0.018, matBrass, { embed: 0.015, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    // 6. Under-Arch Transverse Structural Tie-Rod Braces
    for (const tz of [-1.15, 1.15]) {
        const ang = Math.acos(clamp(tz / L.archHalfSpan, -0.95, 0.95, 0));
        const ty = L.springY + Math.sin(ang) * L.archRise - 0.04;
        makeStrutBetween(
            `bridge_vault_rib_${tz > 0 ? 'f' : 'r'}`,
            [-L.archW * 0.48, ty, tz],
            [L.archW * 0.48, ty, tz],
            0.055, matIron, { embed: 0.04, radialSeg: 8, parent: animGroup }
        );
    }

    corniceGeo.dispose(); swGeo.dispose(); paraGeo.dispose(); copingGeo.dispose();
    drainGeo.dispose(); recessGeo.dispose(); recessGeoNeg.dispose(); scupperGeo.dispose();
    beaconHousingGeo.dispose(); beaconCoreGeo.dispose();
    postLatheGeo.dispose(); lanternCapGeo.dispose(); lanternGlassGeo.dispose();
    lanternCoreGeo.dispose(); pierBlockGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([archVault, deckSlab], { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetMeshesL, { name: 'col_parapet_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetMeshesR, { name: 'col_parapet_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}