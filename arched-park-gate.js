// Asset: arched_park_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2m arched wrought-iron & stone park gate with swinging double leaves, pier lanterns & ivy accent.

export const meta = {
    id: 'arched_park_gate',
    name: 'Arched Park Gate',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'park_entrance'],
    sceneTags: ['park', 'gate', 'arch', 'fence', 'boundary', 'wrought_iron', 'garden', 'lantern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_park', options: ['heritage_park', 'botanical_cream', 'gothic_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Park Gate', values: { colorway: 'heritage_park', accentColor: '', archHeight: 3.2, picketCount: 5, hasLanterns: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Stone Gate', values: { colorway: 'heritage_park', accentColor: '', archHeight: 2.8, picketCount: 4, hasLanterns: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Botanical Open', values: { colorway: 'botanical_cream', accentColor: '', archHeight: 3.6, picketCount: 6, hasLanterns: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'heritage_park', accentColor: '#FF9E2C', archHeight: 3.2, picketCount: 6, hasLanterns: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Gothic Iron Gate', values: { colorway: 'gothic_iron', accentColor: '#00E5FF', archHeight: 3.4, picketCount: 4, hasLanterns: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['park_iron_fence_segment', 'park_corner_stone_pillar', 'ornate_park_lantern_post', 'botanical_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_park', 'botanical_cream', 'gothic_iron'], 'heritage_park');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.8, 3.6, 3.2);
    const picketCount = clampInt(options.picketCount, 4, 6, 5);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, picketCount, hasLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_park: { stone: '#8E8B82', trim: '#6B6A65', iron: '#2A3138', brass: '#D4A24C', ivy: '#3E8A49', vine: '#5E4732', glow: '#FF9E2C', crestBg: '#224432' },
        botanical_cream: { stone: '#CFC4AE', trim: '#A3967E', iron: '#263832', brass: '#D9AE5B', ivy: '#4E9E52', vine: '#6B5038', glow: '#FFB84D', crestBg: '#2D5940' },
        gothic_iron: { stone: '#5E6470', trim: '#414652', iron: '#1E2229', brass: '#B89552', ivy: '#2F6644', vine: '#463A32', glow: '#00E5FF', crestBg: '#272E3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_park;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierH = clamp(archHeight - 0.86, 1.94, 2.74, 2.34);
    const L = strictLayout({
        tileW: 2.0,
        pierPlinthW: 0.33,
        pierPlinthH: 0.34,
        pierPlinthD: 0.42,
        pierCenterX: 0.835,
        pierShaftW: 0.29,
        pierShaftD: 0.36,
        pierCapW: 0.326,
        pierCapH: 0.15,
        pierCapD: 0.40,
        pierH,
        gateBotY: 0.11,
        gateEdgeH: pierH - 0.52,
        gateCenterRise: 0.28,
        hingeX: 0.62,
        leafW: 0.60,
        archBaseY: pierH - 0.12,
        archPeakY: archHeight,
        totalH: archHeight + 0.28,
        picketCount,
        hasLanterns
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.4);
    const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherVal, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, weathering: weatherVal, aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: weatherVal
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIvy = makeMat('mat_gate_ivy', 'primary_surface', {
        color: pal.ivy, roughness: 0.62, metalness: 0.02, aoBottom: 0.65, aoTop: 1.05
    });
    const matVine = makeMat('mat_gate_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_park_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter - 14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter - 34, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F5E6C4';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 115);
        ctx.quadraticCurveTo(cx + 68, cy - 45, cx + 44, cy + 32);
        ctx.quadraticCurveTo(cx, cy + 14, cx, cy + 54);
        ctx.quadraticCurveTo(cx, cy + 14, cx - 44, cy + 32);
        ctx.quadraticCurveTo(cx - 68, cy - 45, cx, cy - 115);
        ctx.fill();

        ctx.strokeStyle = pal.crestBg;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 92);
        ctx.lineTo(cx, cy + 44);
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PARK', cx, cy + 112, w * 0.58);
    }, { size: 512, clipCircle: true, roughness: 0.45, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_park;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_ivy) matByName.mat_gate_ivy.color.set(p.ivy);
        if (matByName.mat_gate_vine) matByName.mat_gate_vine.color.set(p.vine);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.28);
            setNightEmissive(matByName.mat_gate_glow, g, 1.75);
        }
    });

    // 1. Stone Threshold Strip (between piers, strictly within x in [-0.67, +0.67])
    const thresholdMesh = markNamedPart(makeMesh(
        'gate_stone_threshold',
        makeRoundedBox(1.34, 0.032, 0.34, 0.008, 1, 2.5),
        matTrim
    ));
    thresholdMesh.position.set(0, 0.016, 0);
    animGroup.add(thresholdMesh);

    const cobbleGeo = makeRoundedBox(0.20, 0.014, 0.26, 0.006, 1, 2.4);
    for (let ci = 0; ci < 5; ci++) {
        const cob = makeMesh(`threshold_cobble_${ci + 1}`, cobbleGeo, matStone);
        cob.position.set(-0.48 + ci * 0.24, 0.032, (ci % 2 === 0 ? 0.01 : -0.01));
        cob.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(cob);
    }
    cobbleGeo.dispose();

    // 2. Left & Right Stone Gate Piers (2.000m locked outer mating plinths, inset shafts & caps)
    const shaftH = L.pierH - L.pierPlinthH - L.pierCapH;
    const plinthGeo = makeRoundedBox(L.pierPlinthW, L.pierPlinthH, L.pierPlinthD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const shaftGeo = makeRoundedBox(L.pierShaftW, shaftH, L.pierShaftD, 0.014, 2, smoothVal);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.018, 2, smoothVal));
    const bandGeo = makeRoundedBox(L.pierShaftW + 0.022, 0.075, L.pierShaftD + 0.022, 0.010, 1, smoothVal);
    const panelGeo = makeRoundedBox(L.pierShaftW * 0.62, shaftH * 0.58, 0.020, 0.008, 1, smoothVal);
    const finialBaseGeo = makeRoundedBox(0.22, 0.07, 0.22, 0.012, 1, smoothVal);
    const ballFinialGeo = makeLatheProfile([
        [0, 0.0], [0.085, 0.0], [0.085, 0.03], [0.055, 0.06], [0.048, 0.09],
        [0.095, 0.14], [0.115, 0.20], [0.105, 0.26], [0.065, 0.30], [0.025, 0.32], [0, 0.33]
    ], 14);

    const pierMeshesL = [];
    const pierMeshesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bucket = sgn < 0 ? pierMeshesL : pierMeshesR;
        const px = sgn * L.pierCenterX;

        const plinth = markNamedPart(makeMesh(`pier_plinth_${tag}`, plinthGeo, matTrim));
        plinth.position.set(px, L.pierPlinthH * 0.5, 0);
        animGroup.add(plinth);
        bucket.push(plinth);

        const shaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, shaftGeo, matStone));
        shaft.position.set(px, L.pierPlinthH + shaftH * 0.5, 0);
        animGroup.add(shaft);
        bucket.push(shaft);

        for (const [bi, frac] of [[1, 0.28], [2, 0.72]]) {
            const band = makeMesh(`pier_band_${tag}_${bi}`, bandGeo, matTrim);
            band.position.set(px, L.pierPlinthH + shaftH * frac, 0);
            animGroup.add(band);
        }

        for (const [fi, zDir] of [['f', 1], ['b', -1]]) {
            const insetPanel = makeMesh(`pier_panel_${tag}_${fi}`, panelGeo, matTrim);
            insetPanel.position.set(px, L.pierPlinthH + shaftH * 0.5, zDir * (L.pierShaftD * 0.5 + 0.004));
            animGroup.add(insetPanel);
        }

        const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.pierH - L.pierCapH * 0.5, 0);
        animGroup.add(cap);
        bucket.push(cap);

        const crownPlinth = makeMesh(`pier_crown_${tag}`, finialBaseGeo, matStone);
        crownPlinth.position.set(px, L.pierH + 0.035, 0);
        animGroup.add(crownPlinth);

        if (L.hasLanterns) {
            const lanBaseY = L.pierH + 0.07;
            const lanPed = makeMesh(`lantern_pedestal_${tag}`, makeLatheProfile([
                [0, 0], [0.08, 0], [0.07, 0.03], [0.04, 0.07], [0.075, 0.11], [0.095, 0.13], [0, 0.13]
            ], 10), matIron);
            lanPed.position.set(px, lanBaseY, 0);
            animGroup.add(lanPed);

            const cageBotY = lanBaseY + 0.12;
            const cageTopY = lanBaseY + 0.34;
            const glassMesh = markNamedPart(makeMesh(
                `lantern_glass_${tag}`,
                makeRoundedBox(0.145, 0.21, 0.145, 0.022, 1, 2.3),
                matGlass, false
            ));
            glassMesh.position.set(px, (cageBotY + cageTopY) * 0.5, 0);
            animGroup.add(glassMesh);

            const coreMesh = makeMesh(
                `lantern_core_${tag}`,
                makeLatheProfile([
                    [0, 0], [0.028, 0.02], [0.042, 0.07], [0.032, 0.12], [0, 0.14]
                ], 10),
                matGlow, false
            );
            coreMesh.position.set(px, cageBotY + 0.035, 0);
            animGroup.add(coreMesh);

            for (const [ci, cxOff, czOff] of [[1, 0.078, 0.078], [2, -0.078, 0.078], [3, 0.078, -0.078], [4, -0.078, -0.078]]) {
                makeStrutBetween(
                    `lantern_bar_${tag}_${ci}`,
                    [px + cxOff * 0.85, cageBotY, czOff * 0.85],
                    [px + cxOff, cageTopY, czOff],
                    0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
            }

            const roofMesh = makeMesh(`lantern_roof_${tag}`, makeLatheProfile([
                [0, 0], [0.128, 0], [0.115, 0.03], [0.075, 0.09], [0.028, 0.14], [0, 0.15]
            ], 8), matIron);
            roofMesh.position.set(px, cageTopY - 0.005, 0);
            animGroup.add(roofMesh);

            const tipMesh = makeMesh(`lantern_finial_${tag}`, makeLatheProfile([
                [0, 0], [0.022, 0.01], [0.030, 0.035], [0.012, 0.065], [0, 0.08]
            ], 8), matBrass);
            tipMesh.position.set(px, cageTopY + 0.135, 0);
            animGroup.add(tipMesh);
        } else {
            const finial = markNamedPart(makeMesh(`pier_finial_${tag}`, ballFinialGeo, matTrim));
            finial.position.set(px, L.pierH + 0.065, 0);
            animGroup.add(finial);
        }
    }
    plinthGeo.dispose();
    shaftGeo.dispose();
    capGeo.dispose();
    bandGeo.dispose();
    panelGeo.dispose();
    finialBaseGeo.dispose();
    ballFinialGeo.dispose();

    // 3. Sweeping Overhead Wrought-Iron Archway & Central Botanical Crest Plaque
    const archSpanX = L.pierCenterX - 0.06;
    const archRiseOuter = L.archPeakY - L.archBaseY;
    const archRiseInner = archRiseOuter - 0.24;
    const outerPts = [];
    const innerPts = [];
    const archSamples = 20;
    for (let i = 0; i <= archSamples; i++) {
        const theta = Math.PI * (i / archSamples);
        const x = -Math.cos(theta) * archSpanX;
        const sinT = Math.sin(theta);
        outerPts.push([x, L.archBaseY + sinT * archRiseOuter, 0]);
        innerPts.push([x, L.archBaseY - 0.02 + sinT * archRiseInner, 0]);
    }

    const archOuterGeo = makeTaperedTube(outerPts, 0.032, 24, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
    const archOuter = markNamedPart(makeMesh('gate_arch_outer', archOuterGeo, matIron));
    animGroup.add(archOuter);
    archOuterGeo.dispose();

    const archInnerGeo = makeTaperedTube(innerPts, 0.024, 24, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
    const archInner = markNamedPart(makeMesh('gate_arch_inner', archInnerGeo, matIron));
    animGroup.add(archInner);
    archInnerGeo.dispose();

    const archScrollRingGeo = new THREE.TorusGeometry(0.068, 0.013, 6, 14);
    const scrollCount = 7;
    for (let si = 0; si < scrollCount; si++) {
        const u = (si + 0.5) / scrollCount;
        const theta = Math.PI * (0.12 + u * 0.76);
        const cx = -Math.cos(theta) * (archSpanX * 0.96);
        const cyOuter = L.archBaseY + Math.sin(theta) * archRiseOuter;
        const cyInner = L.archBaseY - 0.02 + Math.sin(theta) * archRiseInner;
        const cyMid = (cyOuter + cyInner) * 0.5;
        if (Math.abs(cx) < 0.22) continue;

        const ring = makeMesh(`arch_scroll_${si + 1}`, archScrollRingGeo, matIron);
        ring.position.set(cx, cyMid, 0);
        animGroup.add(ring);

        makeStrutBetween(
            `arch_spoke_${si + 1}`,
            [cx, cyInner, 0],
            [cx, cyOuter, 0],
            0.011, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
    }
    archScrollRingGeo.dispose();

    // Central Crest Medallion at Arch Apex (front & back decals for 4-view polish)
    const crestCenterY = L.archPeakY - 0.10;
    const crestBezelGeo = makeLatheProfile([
        [0, -0.032], [0.22, -0.032], [0.235, -0.018], [0.235, 0.018], [0.22, 0.032], [0, 0.032]
    ], 24);
    crestBezelGeo.rotateX(Math.PI * 0.5);
    const crestPlate = markNamedPart(makeMesh('arch_crest_medallion', crestBezelGeo, matBrass));
    crestPlate.position.set(0, crestCenterY, 0);
    animGroup.add(crestPlate);
    crestBezelGeo.dispose();

    mountSurfaceDecal('arch_crest_front', crestPlate, matCrest, [0.38, 0.38], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('arch_crest_back', crestPlate, matCrest, [0.38, 0.38], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const apexFinialGeo = makeLatheProfile([
        [0, 0], [0.038, 0], [0.024, 0.04], [0.044, 0.09], [0.018, 0.16], [0, 0.22]
    ], 10);
    const apexFinial = makeMesh('arch_apex_finial', apexFinialGeo, matBrass);
    apexFinial.position.set(0, L.archPeakY + 0.01, 0);
    animGroup.add(apexFinial);
    apexFinialGeo.dispose();

    // 4. Asymmetric Climbing Ivy Garland (hero asymmetry draped on left pier & arch shoulder)
    const vinePts = [
        [-L.pierCenterX + 0.12, L.pierH - 0.55, 0.19],
        [-L.pierCenterX + 0.14, L.pierH - 0.15, 0.18],
        [-0.58, L.archBaseY + 0.42, 0.06],
        [-0.36, L.archBaseY + 0.66, 0.05]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.020, 0.017, 0.014, 0.009], 14, 6);
    const vineMesh = makeMesh('arch_ivy_vine', vineGeo, matVine);
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafSpecs = [
        [-L.pierCenterX + 0.12, L.pierH - 0.42, 0.20, 0.085],
        [-L.pierCenterX + 0.15, L.pierH - 0.18, 0.19, 0.095],
        [-0.64, L.archBaseY + 0.32, 0.08, 0.092],
        [-0.50, L.archBaseY + 0.52, 0.07, 0.088],
        [-0.38, L.archBaseY + 0.65, 0.06, 0.075],
        [-0.58, L.archBaseY + 0.40, -0.07, 0.082]
    ];
    for (let li = 0; li < leafSpecs.length; li++) {
        const [lx, ly, lz, rLeaf] = leafSpecs[li];
        const blobGeo = makeSmoothBlob(rLeaf, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.9, seed: 40 + li });
        const leafCluster = makeMesh(`arch_ivy_cluster_${li + 1}`, blobGeo, matIvy);
        leafCluster.position.set(lx, ly, lz);
        leafCluster.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.25);
        animGroup.add(leafCluster);
        blobGeo.dispose();
    }

    // 5. Articulated Double Wrought-Iron Gate Leaves (door_l_pivot & door_r_pivot, inward -Z swing)
    const spearGeo = makeBeveledExtrude([
        [0, 0.11], [0.028, 0.04], [0.016, 0.0], [0.026, -0.025], [-0.026, -0.025], [-0.016, 0.0], [-0.028, 0.04]
    ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.004 });
    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.024, 0], [0.022, 0.012], [0.012, 0.020], [0, 0.022]
    ], 10);
    rosetteGeo.rotateX(Math.PI * 0.5);

    const leafOffsets = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dirX = -sgn; // left leaf (-X hinge) extends +X; right leaf (+X hinge) extends -X
        const hingePosX = sgn * L.hingeX;
        const limits = sgn < 0 ? { y: [0, 105] } : { y: [-105, 0] };
        const previewYaw = (sgn < 0 ? 1 : -1) * openAmount * 1.48;

        // Heavy wrought-iron hinge knuckles bridging pier shaft to hinge axis
        for (const [hi, hy] of [[1, L.gateBotY + 0.24], [2, L.gateBotY + L.gateEdgeH - 0.22]]) {
            makeStrutBetween(
                `gate_hinge_pintle_${tag}_${hi}`,
                [sgn * (L.pierCenterX - L.pierShaftW * 0.5 + 0.03), hy, 0],
                [hingePosX, hy, 0],
                0.020, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingePosX, 0, 0], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewYaw, 0] });
        leafOffsets[tag] = doorOff;

        const leafOuterH = L.gateEdgeH;
        const leafInnerH = L.gateEdgeH + L.gateCenterRise;

        // Hinge stile & lock stile
        const hingeStile = markNamedPart(makeMesh(
            `gate_hinge_stile_${tag}`,
            makeRoundedBox(0.044, leafOuterH, 0.044, 0.008, 1, 2.5),
            matIron
        ));
        hingeStile.position.set(dirX * 0.022, L.gateBotY + leafOuterH * 0.5, 0);
        doorOff.add(hingeStile);

        const lockStile = makeMesh(
            `gate_lock_stile_${tag}`,
            makeRoundedBox(0.044, leafInnerH, 0.044, 0.008, 1, 2.5),
            matIron
        );
        lockStile.position.set(dirX * (L.leafW - 0.022), L.gateBotY + leafInnerH * 0.5, 0);
        doorOff.add(lockStile);

        // Bottom rail, mid rail & solid kick-plate panel
        const botRail = makeMesh(`gate_bot_rail_${tag}`, makeRoundedBox(L.leafW, 0.052, 0.044, 0.008, 1, 2.5), matIron);
        botRail.position.set(dirX * L.leafW * 0.5, L.gateBotY + 0.026, 0);
        doorOff.add(botRail);

        const kickH = 0.36;
        const kickPlate = markNamedPart(makeMesh(
            `gate_kick_plate_${tag}`,
            makeRoundedBox(L.leafW - 0.06, kickH, 0.024, 0.006, 1, 2.4),
            matIron
        ));
        kickPlate.position.set(dirX * L.leafW * 0.5, L.gateBotY + 0.05 + kickH * 0.5, 0);
        doorOff.add(kickPlate);

        const midRailY = L.gateBotY + 0.05 + kickH + 0.022;
        const midRail = makeMesh(`gate_mid_rail_${tag}`, makeRoundedBox(L.leafW, 0.048, 0.046, 0.008, 1, 2.5), matIron);
        midRail.position.set(dirX * L.leafW * 0.5, midRailY, 0);
        doorOff.add(midRail);

        // Brass rosette rivet accents on front & back of kick plate
        for (const zDir of [-1, 1]) {
            const ros = makeMesh(`gate_rosette_${tag}_${zDir > 0 ? 'f' : 'b'}`, rosetteGeo, matBrass);
            ros.position.set(dirX * L.leafW * 0.5, L.gateBotY + 0.05 + kickH * 0.5, zDir * 0.013);
            if (zDir < 0) ros.rotation.y = Math.PI;
            doorOff.add(ros);
        }

        // Curved upper rail rising gracefully toward center
        const topRailPts = [];
        for (let ti = 0; ti <= 8; ti++) {
            const u = ti / 8;
            const curveRise = Math.sin(u * Math.PI * 0.5) * L.gateCenterRise;
            topRailPts.push([dirX * (0.02 + u * (L.leafW - 0.04)), L.gateBotY + leafOuterH - 0.02 + curveRise, 0]);
        }
        const topRailGeo = makeTaperedTube(topRailPts, 0.024, 12, 6, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1] });
        const topRail = makeMesh(`gate_top_rail_${tag}`, topRailGeo, matIron);
        doorOff.add(topRail);
        topRailGeo.dispose();

        // Vertical pickets & brass spearhead finials
        const usableSpan = L.leafW - 0.12;
        for (let pi = 0; pi < L.picketCount; pi++) {
            const u = (pi + 0.5) / L.picketCount;
            const pxLocal = dirX * (0.06 + u * usableSpan);
            const curveRise = Math.sin(u * Math.PI * 0.5) * L.gateCenterRise;
            const topY = L.gateBotY + leafOuterH + curveRise;
            const picketH = topY - midRailY;

            const picket = makeMesh(
                `gate_picket_${tag}_${pi + 1}`,
                makeRoundedBox(0.022, picketH, 0.022, 0.005, 1, 2.4),
                matIron
            );
            picket.position.set(pxLocal, midRailY + picketH * 0.5, 0);
            doorOff.add(picket);

            const spear = makeMesh(`gate_finial_${tag}_${pi + 1}`, spearGeo, matBrass);
            spear.position.set(pxLocal, topY + 0.02, 0);
            doorOff.add(spear);
        }

        // Brass door handle & lock escutcheon
        const handleY = L.gateBotY + 0.88;
        const handleX = dirX * (L.leafW - 0.065);
        const escutcheon = makeMesh(`gate_lock_plate_${tag}`, makeRoundedBox(0.048, 0.16, 0.056, 0.008, 1, 2.5), matBrass);
        escutcheon.position.set(handleX, handleY, 0);
        doorOff.add(escutcheon);

        for (const zDir of [-1, 1]) {
            const handle = makeMesh(`gate_handle_${tag}_${zDir > 0 ? 'f' : 'b'}`, makeRoundedBox(0.024, 0.11, 0.040, 0.008, 1, 2.4), matBrass);
            handle.position.set(handleX, handleY, zDir * 0.042);
            doorOff.add(handle);
        }
    }
    spearGeo.dispose();
    rosetteGeo.dispose();

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('arch_top_mount', animGroup, [0, L.archPeakY + 0.14, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([archOuter, archInner, crestPlate], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(leafOffsets.l, { name: 'col_gate_l', type: 'box', parentNode: leafOffsets.l, layer: 'architecture' });
    addAutoCollider(leafOffsets.r, { name: 'col_gate_r', type: 'box', parentNode: leafOffsets.r, layer: 'architecture' });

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