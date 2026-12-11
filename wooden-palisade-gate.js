// Asset: wooden_palisade_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m defensive wooden palisade gate with double hinged timber leaves, forged iron hardware, and 3 top-trim silhouettes.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid-locked 2.000m seamless X-mating | Align: locked

export const meta = {
    id: 'wooden_palisade_gate',
    name: 'Wooden Palisade Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'defensive_barrier'],
    sceneTags: ['palisade', 'wooden', 'gate', 'fence', 'medieval', 'fortification', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_frontier', options: ['oak_frontier', 'charred_pine', 'mossy_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'sharpened_stakes', options: ['sharpened_stakes', 'watch_lintel', 'iron_spikes'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Frontier Palisade Gate',
            values: { colorway: 'oak_frontier', accentColor: '', wallHeight: 2.6, topTrimStyle: 'sharpened_stakes', hasLanternPost: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Outpost Gate',
            values: { colorway: 'oak_frontier', accentColor: '', wallHeight: 2.2, topTrimStyle: 'sharpened_stakes', hasLanternPost: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Watch-Lintel Gate',
            values: { colorway: 'charred_pine', accentColor: '', wallHeight: 3.0, topTrimStyle: 'watch_lintel', hasLanternPost: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Lantern',
            values: { colorway: 'oak_frontier', accentColor: '#FF9E2C', wallHeight: 2.6, topTrimStyle: 'watch_lintel', hasLanternPost: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Iron-Spiked Gate',
            values: { colorway: 'mossy_timber', accentColor: '#3FB950', wallHeight: 2.8, topTrimStyle: 'iron_spikes', hasLanternPost: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['wooden_palisade_wall', 'wooden_watchtower', 'iron_camp_brazier', 'timber_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        makeFlaredRoof, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_frontier', 'charred_pine', 'mossy_timber'], 'oak_frontier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.2, 3.0, 2.6);
    const topTrimStyle = pick(options.topTrimStyle, ['sharpened_stakes', 'watch_lintel', 'iron_spikes'], 'sharpened_stakes');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternPost, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_frontier: {
            log: '#8A5B36',
            plank: '#A47144',
            darkWood: '#5E3B20',
            stone: '#777F8A',
            iron: '#363C45',
            brass: '#D4A24C',
            rope: '#B89B6E',
            glow: '#FF9E2C',
            crestBg: '#7C2B2B'
        },
        charred_pine: {
            log: '#564336',
            plank: '#6E5544',
            darkWood: '#3D2E25',
            stone: '#5E6570',
            iron: '#2C313A',
            brass: '#C99642',
            rope: '#9B8463',
            glow: '#FF8A2B',
            crestBg: '#3D4859'
        },
        mossy_timber: {
            log: '#6E6345',
            plank: '#877954',
            darkWood: '#4B4532',
            stone: '#627065',
            iron: '#31393D',
            brass: '#BFA054',
            rope: '#948B6A',
            glow: '#3FB950',
            crestBg: '#2F5C3F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_frontier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        sillH: 0.26,
        sillD: 0.36,
        thresholdH: 0.055,
        gateW: 1.12,
        gateHalfW: 0.56,
        gateH: Math.min(wallHeight - 0.56, 1.98),
        leafGap: 0.016,
        leafThick: 0.072,
        postX: 0.655,
        rPost: 0.095,
        rStake: 0.072,
        railD: 0.056,
        railH: 0.11,
        lintelY: Math.min(wallHeight - 0.34, 2.16),
        hingeZ: 0.048,
        maxOpenRad: 1.48
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matLog = makeMat('mat_palisade_log', 'wood_natural', {
        color: pal.log, roughness: 0.78, metalness: 0.02,
        microKind: 'bark', aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matPlank = makeMat('mat_palisade_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_palisade_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_palisade_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_palisade_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_palisade_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matRope = makeMat('mat_palisade_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01,
        microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_palisade_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, roughness: 0.46, metalness: 0.22, transparent: false, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_frontier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palisade_log) matByName.mat_palisade_log.color.set(p.log);
        if (matByName.mat_palisade_plank) matByName.mat_palisade_plank.color.set(p.plank);
        if (matByName.mat_palisade_darkwood) matByName.mat_palisade_darkwood.color.set(p.darkWood);
        if (matByName.mat_palisade_stone) matByName.mat_palisade_stone.color.set(p.stone);
        if (matByName.mat_palisade_iron) matByName.mat_palisade_iron.color.set(p.iron);
        if (matByName.mat_palisade_brass) matByName.mat_palisade_brass.color.set(p.brass);
        if (matByName.mat_palisade_rope) matByName.mat_palisade_rope.color.set(p.rope);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.30);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    // ---- 1. Grounded 2.000m Stone Footing Sills & Gate Threshold ----
    const sideSpanW = (L.wallW - L.gateW) * 0.5;
    const sillGeo = makeRoundedBox(sideSpanW, L.sillH, L.sillD, 0.016, {
        segments: 2, smoothness: smoothVal, flatAxes: ['x']
    });
    const railSpanW = sideSpanW;
    const railGeo = makeRoundedBox(railSpanW, L.railH, L.railD, 0.010, {
        segments: 1, smoothness: smoothVal, flatAxes: ['x']
    });

    const thresholdMesh = markNamedPart(makeMesh(
        'gate_threshold_pad',
        makeRoundedBox(L.gateW + 0.04, L.thresholdH, L.sillD - 0.02, 0.012, 2, smoothVal),
        matStone
    ));
    thresholdMesh.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdMesh);

    const cobbleGeo = makeRoundedBox(0.24, 0.022, 0.13, 0.008, 1, 2.4);
    for (const [ci, cx, cz] of [[1, -0.34, 0.07], [2, 0.02, -0.06], [3, 0.34, 0.06]]) {
        const cobble = makeMesh(`threshold_cobble_${ci}`, cobbleGeo, matStone);
        cobble.position.set(cx, L.thresholdH + 0.004, cz);
        cobble.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(cobble);
    }
    cobbleGeo.dispose();

    // ---- 2. Flanking Palisade Stakes, Heavy Gateposts & Horizontal Binding Rails ----
    const stakeSeg = lodSeg(10, 8);
    const postSeg = lodSeg(12, 8);
    const collarGeo = makeRoundedBox(0.23, 0.09, 0.23, 0.014, 1, 2.5);
    const ironBandGeo = new THREE.CylinderGeometry(L.rPost + 0.009, L.rPost + 0.009, 0.058, postSeg);
    const ropeBandGeo = new THREE.TorusGeometry(L.rStake + 0.006, 0.014, 6, 12);
    const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.22], [0.036, 0.04], [0.022, 0], [-0.022, 0], [-0.036, 0.04]],
        0.024, 0.006, { axis: 'z', cornerRadius: 0.004 }
    ));

    const pierGroups = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sideCenterX = sgn * (L.wallW * 0.5 - sideSpanW * 0.5);

        const sill = markNamedPart(makeMesh(`palisade_sill_${tag}`, sillGeo, matStone));
        sill.position.set(sideCenterX, L.sillH * 0.5, 0);
        animGroup.add(sill);

        for (const [ri, ry] of [[1, 0.62], [2, L.gateH - 0.22]]) {
            for (const [fi, fz] of [['front', 0.095], ['back', -0.095]]) {
                const rail = makeMesh(`palisade_rail_${tag}_${ri}_${fi}`, railGeo, matDarkWood);
                rail.position.set(sideCenterX, ry, fz);
                animGroup.add(rail);
            }
        }

        const postH = topTrimStyle === 'watch_lintel' ? L.lintelY + 0.18 : L.wallH;
        const postTipH = topTrimStyle === 'watch_lintel' ? 0.06 : 0.30;
        const postBodyTop = postH - postTipH;
        const postLathe = makeLatheProfile([
            [0, 0],
            [L.rPost * 1.06, 0],
            [L.rPost * 1.02, 0.28],
            [L.rPost, postBodyTop * 0.55],
            [L.rPost * 0.96, postBodyTop],
            [topTrimStyle === 'watch_lintel' ? L.rPost * 0.72 : 0.018, postH - 0.02],
            [0, postH]
        ], postSeg);
        const gatepost = markNamedPart(makeMesh(`gatepost_${tag}`, postLathe, matLog));
        gatepost.position.set(sgn * L.postX, 0, 0);
        animGroup.add(gatepost);
        postLathe.dispose();

        const collar = makeMesh(`gatepost_collar_${tag}`, collarGeo, matStone);
        collar.position.set(sgn * L.postX, L.sillH + 0.03, 0);
        animGroup.add(collar);

        for (const [bi, by] of [[1, 0.52], [2, L.gateH - 0.24]]) {
            const band = makeMesh(`gatepost_band_${tag}_${bi}`, ironBandGeo, matIron);
            band.position.set(sgn * L.postX, by, 0);
            animGroup.add(band);
        }

        if (topTrimStyle === 'iron_spikes') {
            const postSpike = makeMesh(`gatepost_spike_${tag}`, spikeGeo, matIron);
            postSpike.position.set(sgn * L.postX, postH - 0.03, 0);
            animGroup.add(postSpike);
        }

        const stakeConfigs = [
            { idx: 1, x: sgn * 0.815, h: L.wallH - 0.14 + (rand() - 0.5) * 0.08, tiltZ: (rand() - 0.5) * 0.03 },
            { idx: 2, x: sgn * 0.922, h: L.wallH - 0.26 + (rand() - 0.5) * 0.08, tiltZ: (rand() - 0.5) * 0.025 }
        ];
        for (const st of stakeConfigs) {
            const tipH = topTrimStyle === 'iron_spikes' ? 0.12 : 0.28;
            const sGeo = makeLatheProfile([
                [0, 0],
                [L.rStake * 1.04, 0],
                [L.rStake, (st.h - tipH) * 0.5],
                [L.rStake * 0.94, st.h - tipH],
                [topTrimStyle === 'iron_spikes' ? L.rStake * 0.55 : 0.012, st.h - 0.015],
                [0, st.h]
            ], stakeSeg);
            const stakeMesh = makeMesh(`palisade_stake_${tag}_${st.idx}`, sGeo, matLog);
            stakeMesh.position.set(st.x, 0, (rand() - 0.5) * 0.012);
            stakeMesh.rotation.z = st.tiltZ;
            animGroup.add(stakeMesh);
            sGeo.dispose();

            const rope = makeMesh(`stake_lashing_${tag}_${st.idx}`, ropeBandGeo, matRope);
            rope.position.set(st.x, L.gateH - 0.22, 0);
            rope.rotation.x = Math.PI * 0.5 + (rand() - 0.5) * 0.08;
            animGroup.add(rope);

            if (topTrimStyle === 'iron_spikes') {
                const stSpike = makeMesh(`stake_spike_${tag}_${st.idx}`, spikeGeo, matIron);
                stSpike.position.set(st.x, st.h - 0.025, 0);
                animGroup.add(stSpike);
            }
        }

        const buttress = makeStrutBetween(
            `gatepost_buttress_${tag}`,
            [sgn * 0.86, L.sillH - 0.02, -0.14],
            [sgn * L.postX, 1.12, -0.04],
            [0.042, 0.036],
            matDarkWood,
            { embed: 0.02, parent: animGroup }
        );
        pierGroups.push([sill, gatepost, buttress]);
    }
    sillGeo.dispose();
    railGeo.dispose();
    collarGeo.dispose();
    ironBandGeo.dispose();
    ropeBandGeo.dispose();

    // ---- 3. Top Trim Architecture (`watch_lintel`, `sharpened_stakes`, `iron_spikes`) ----
    if (topTrimStyle === 'watch_lintel') {
        const lintelBeam = markNamedPart(makeMesh(
            'gate_lintel_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.16, 0.24, 0.014, 2, smoothVal)),
            matDarkWood
        ));
        lintelBeam.position.set(0, L.lintelY, 0);
        animGroup.add(lintelBeam);

        const roofW = 1.66;
        const roofD = 0.54;
        const roofPitchH = 0.24;
        const lintelRoof = markNamedPart(makeMesh(
            'gate_lintel_roof',
            makeFlaredRoof(roofW, roofPitchH, roofD, 0.042, 0.025, { ridgeAxis: 'x' }),
            matPlank
        ));
        lintelRoof.position.set(0, L.lintelY + 0.08, 0);
        animGroup.add(lintelRoof);

        const ridgeCap = makeMesh(
            'gate_lintel_ridge',
            makeRoundedBox(roofW + 0.04, 0.055, 0.075, 0.012, 1, 2.5),
            matIron
        );
        ridgeCap.position.set(0, L.lintelY + 0.08 + roofPitchH + 0.018, 0);
        animGroup.add(ridgeCap);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(
                `lintel_knee_brace_${tag}`,
                [sgn * L.postX, L.lintelY - 0.34, 0],
                [sgn * (L.postX - 0.26), L.lintelY - 0.02, 0],
                [0.036, 0.036],
                matDarkWood,
                { embed: 0.02, parent: animGroup }
            );
        }

        const crestBack = markNamedPart(makeMesh(
            'lintel_crest_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.26, 0.036, 0.014, 2, 2.5)),
            matBrass
        ));
        crestBack.position.set(0, L.lintelY + 0.02, 0.13);
        animGroup.add(crestBack);
        mountSurfaceDecal('lintel_crest_decal', crestBack, matCrestDecal, [0.21, 0.21], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else if (topTrimStyle === 'sharpened_stakes') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(
                `cheval_brace_${tag}`,
                [sgn * 0.78, L.gateH - 0.20, 0.06],
                [sgn * 0.90, L.wallH - 0.06, 0.22],
                [0.032, 0.014],
                matLog,
                { embed: 0.02, parent: animGroup }
            );
        }
    } else if (topTrimStyle === 'iron_spikes') {
        const spikeRailGeo = makeRoundedBox(0.36, 0.044, 0.048, 0.008, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const sRail = makeMesh(`iron_spike_rail_${tag}`, spikeRailGeo, matIron);
            sRail.position.set(sgn * 0.80, L.wallH - 0.34, 0.09);
            animGroup.add(sRail);
        }
        spikeRailGeo.dispose();
    }

    // ---- 4. Double Hinged Wooden Gate Leaves (Zeroed Pivots + Offset Groups) ----
    const leafW = L.gateHalfW - L.leafGap * 0.5;
    const leafBottomY = L.thresholdH + 0.012;
    const leafFullH = L.gateH - leafBottomY;
    const plankCount = 4;
    const plankW = (leafW - 0.024) / plankCount;
    const rivetGeo = new THREE.CylinderGeometry(0.012, 0.014, 0.018, 6);
    const ringGeo = new THREE.TorusGeometry(0.056, 0.012, 6, 12);
    const escutcheonGeo = makeRoundedBox(0.085, 0.12, 0.020, 0.008, 1, 2.5);

    const doorOffsets = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dirX = -sgn; // Left door extends +X from -gateHalfW; right door extends -X from +gateHalfW
        const hingeX = sgn * L.gateHalfW;
        const limitsY = sgn < 0 ? [-105, 0] : [0, 105];
        const previewRotY = sgn < 0 ? -openAmount * L.maxOpenRad : openAmount * L.maxOpenRad;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, 0, L.hingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: limitsY },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewRotY, 0] });
        doorOffsets.push({ tag, node: doorOff });

        for (let pi = 0; pi < plankCount; pi++) {
            const innerFactor = pi / (plankCount - 1);
            const archStep = innerFactor * 0.10;
            const pH = leafFullH - 0.10 + archStep;
            const pX = dirX * (0.018 + (pi + 0.5) * plankW);
            const pGeo = makeRoundedBox(plankW - 0.005, pH, L.leafThick, 0.009, 2, smoothVal);
            const plank = makeMesh(`gate_leaf_${tag}_plank_${pi + 1}`, pGeo, pi % 2 === 0 ? matPlank : matLog);
            plank.position.set(pX, leafBottomY + pH * 0.5, 0);
            doorOff.add(plank);
            pGeo.dispose();

            if (topTrimStyle === 'iron_spikes' && (pi === 1 || pi === 3)) {
                const leafSpike = makeMesh(`gate_leaf_${tag}_spike_${pi + 1}`, spikeGeo, matIron);
                leafSpike.position.set(pX, leafBottomY + pH - 0.02, 0);
                doorOff.add(leafSpike);
            }
        }

        const ledgerGeo = makeRoundedBox(leafW - 0.03, 0.105, 0.034, 0.008, 1, 2.5);
        for (const [li, ly] of [[1, leafBottomY + 0.28], [2, leafBottomY + leafFullH - 0.36]]) {
            const frontLedger = makeMesh(`gate_ledger_${tag}_f_${li}`, ledgerGeo, matDarkWood);
            frontLedger.position.set(dirX * (leafW * 0.5), ly, L.leafThick * 0.5 + 0.012);
            const backLedger = makeMesh(`gate_ledger_${tag}_b_${li}`, ledgerGeo, matDarkWood);
            backLedger.position.set(dirX * (leafW * 0.5), ly, -L.leafThick * 0.5 - 0.012);
            doorOff.add(frontLedger, backLedger);

            const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.82, 0.056, 0.022, 0.006, 1, 2.8));
            const strap = makeMesh(`gate_hinge_strap_${tag}_${li}`, strapGeo, matIron);
            strap.position.set(dirX * (leafW * 0.42), ly, L.leafThick * 0.5 + 0.026);
            doorOff.add(strap);
            strapGeo.dispose();

            for (const [ri, frac] of [[1, 0.20], [2, 0.52], [3, 0.76]]) {
                const rv = makeMesh(`gate_rivet_${tag}_${li}_${ri}`, rivetGeo, matBrass);
                rv.position.set(dirX * (leafW * frac), ly, L.leafThick * 0.5 + 0.038);
                rv.rotation.x = Math.PI * 0.5;
                doorOff.add(rv);
            }
        }
        ledgerGeo.dispose();

        // Diagonal cross-brace on back (-Z) face for back_34 fortification detail
        makeStrutBetween(
            `gate_back_brace_${tag}`,
            [dirX * 0.07, leafBottomY + 0.32, -L.leafThick * 0.5 - 0.018],
            [dirX * (leafW - 0.07), leafBottomY + leafFullH - 0.40, -L.leafThick * 0.5 - 0.018],
            [0.028, 0.028],
            matDarkWood,
            { embed: 0.015, parent: doorOff }
        );

        // Front iron drop-ring pull handle
        const handleX = dirX * (leafW - 0.11);
        const handleY = leafBottomY + leafFullH * 0.50;
        const escutcheon = makeMesh(`gate_handle_plate_${tag}`, escutcheonGeo, matIron);
        escutcheon.position.set(handleX, handleY, L.leafThick * 0.5 + 0.014);
        const ring = makeMesh(`gate_handle_ring_${tag}`, ringGeo, matBrass);
        ring.position.set(handleX, handleY - 0.036, L.leafThick * 0.5 + 0.036);
        doorOff.add(escutcheon, ring);

        // Rear drop-bar cradle bracket
        const barBracket = makeMesh(
            `gate_bar_bracket_${tag}`,
            makeRoundedBox(0.055, 0.11, 0.068, 0.008, 1, 2.5),
            matIron
        );
        barBracket.position.set(dirX * (leafW * 0.58), handleY, -L.leafThick * 0.5 - 0.036);
        doorOff.add(barBracket);
    }

    // Center overlap astragal bar on left door for visual lock seal
    const astragal = makeMesh(
        'gate_center_astragal',
        makeRoundedBox(0.036, leafFullH - 0.06, 0.022, 0.006, 1, 2.5),
        matIron
    );
    astragal.position.set(leafW + 0.002, leafBottomY + leafFullH * 0.5, L.leafThick * 0.5 + 0.016);
    doorOffsets[0].node.add(astragal);

    spikeGeo.dispose();
    rivetGeo.dispose();
    ringGeo.dispose();
    escutcheonGeo.dispose();

    // ---- 5. Asymmetric Hero Lantern Post & Heraldic Gatepost Badge ----
    if (hasLanternPost) {
        const lanX = -L.postX;
        const lanY = Math.min(L.gateH - 0.04, L.wallH - 0.54);
        const lanZ = L.rPost + 0.16;

        const armBar = markNamedPart(makeMesh(
            'lantern_bracket_arm',
            makeRoundedBox(0.038, 0.044, 0.24, 0.008, 1, 2.6),
            matIron
        ));
        armBar.position.set(lanX, lanY + 0.12, L.rPost + 0.09);
        animGroup.add(armBar);

        makeStrutBetween(
            'lantern_bracket_brace',
            [lanX, lanY - 0.08, L.rPost - 0.01],
            [lanX, lanY + 0.11, lanZ - 0.02],
            [0.016, 0.016],
            matIron,
            { embed: 0.015, parent: animGroup }
        );

        const capGeo = makeLatheProfile([
            [0, 0], [0.092, 0], [0.086, 0.025], [0.034, 0.085], [0.016, 0.11], [0, 0.12]
        ], 8);
        const lanCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lanCap.position.set(lanX, lanY + 0.02, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanGlass = makeMesh(
            'lantern_glass',
            makeRoundedBox(0.115, 0.155, 0.115, 0.014, 1, 2.4),
            matGlass,
            false
        );
        lanGlass.position.set(lanX, lanY - 0.06, lanZ);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.044, 0)),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, lanY - 0.06, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh(
            'lantern_base_plate',
            makeRoundedBox(0.135, 0.032, 0.135, 0.010, 1, 2.5),
            matIron
        );
        lanBase.position.set(lanX, lanY - 0.148, lanZ);
        animGroup.add(lanBase);

        // Right gatepost heraldic badge (balanced asymmetry)
        if (topTrimStyle !== 'watch_lintel') {
            const postBadge = markNamedPart(makeMesh(
                'gatepost_crest_badge',
                bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.17, 0.028, 0.012, 2, 2.5)),
                matBrass
            ));
            postBadge.position.set(L.postX, lanY - 0.08, L.rPost + 0.012);
            animGroup.add(postBadge);
            mountSurfaceDecal('gatepost_crest_decal', postBadge, matCrestDecal, [0.135, 0.135], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    // ---- 6. Standard Modular 2m Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.postX, L.gateH - 0.28, L.rPost + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierGroups[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierGroups[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOffsets[0].node, { name: 'col_door_l', type: 'box', parentNode: doorOffsets[0].node, layer: 'architecture' });
    addAutoCollider(doorOffsets[1].node, { name: 'col_door_r', type: 'box', parentNode: doorOffsets[1].node, layer: 'architecture' });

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