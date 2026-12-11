// Asset: banquet_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Grand double-trestle banquet table with optional draped damask runner and 3-arm brass candelabra centerpiece.

export const meta = {
    id: 'banquet_table',
    name: 'Grand Banquet Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'surface_placement', 'banquet_feast'],
    sceneTags: ['banquet', 'table', 'dining', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_walnut', options: ['royal_walnut', 'ivory_gilded', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.40, min: 1.80, max: 3.00, step: 0.20 },
        hasTableRunner: { type: 'boolean', group: 'structure', default: true },
        hasCenterpiece: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Walnut Feast',
            values: { colorway: 'royal_walnut', accentColor: '', tableLength: 2.40, hasTableRunner: true, hasCenterpiece: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Table',
            values: { colorway: 'nordic_oak', accentColor: '', tableLength: 1.80, hasTableRunner: false, hasCenterpiece: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Ivory Gala',
            values: { colorway: 'ivory_gilded', accentColor: '', tableLength: 3.00, hasTableRunner: true, hasCenterpiece: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Evening Banquet',
            values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', tableLength: 2.60, hasTableRunner: true, hasCenterpiece: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Draped Runner Only',
            values: { colorway: 'ivory_gilded', accentColor: '#C93B4B', tableLength: 2.20, hasTableRunner: true, hasCenterpiece: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_banquet_chair', 'gilded_candelabra', 'feast_roast_platter', 'hall_sideboard_credenza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_walnut', 'ivory_gilded', 'nordic_oak'], 'royal_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.80, 3.00, 2.40);
    const hasTableRunner = options.hasTableRunner !== undefined ? Boolean(options.hasTableRunner) : true;
    const hasCenterpiece = options.hasCenterpiece !== undefined ? Boolean(options.hasCenterpiece) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasTableRunner, hasCenterpiece, nightMode, scale: S });

    const role = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_walnut: { wood: '#7D4F2D', darkWood: '#56331B', runner: '#9E2A3B', brass: '#D4A24C', ceramic: '#F5EFE2', wax: '#FFF6E5', fruit: '#C93B4B', glow: '#FF9E2C' },
        ivory_gilded: { wood: '#E8DFCF', darkWood: '#C9B99F', runner: '#2B5B84', brass: '#DFB154', ceramic: '#FFFDF8', wax: '#FFF8EB', fruit: '#56A846', glow: '#FFB84D' },
        nordic_oak: { wood: '#C89E6E', darkWood: '#9A7248', runner: '#3B6E52', brass: '#B8C4D0', ceramic: '#EFECE6', wax: '#FFF6E5', fruit: '#E07A38', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableLength * S;
    const tableH = 0.76 * S;
    const tableD = 1.04 * S;
    const topThick = 0.064 * S;
    const subTopThick = 0.026 * S;
    const apronH = 0.115 * S;
    const footH = 0.075 * S;
    const capH = 0.062 * S;
    const balusterBotY = footH - 0.012 * S;
    const balusterTopY = tableH - topThick - subTopThick - apronH + 0.025 * S;
    const trestleX = tableW * 0.5 - 0.34 * S;
    const balusterZ = tableD * 0.25;
    const runnerTopY = hasTableRunner ? tableH + 0.010 * S : tableH;

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, subTopThick, apronH,
        footH, capH, balusterBotY, balusterTopY,
        balusterH: balusterTopY - balusterBotY,
        trestleX, balusterZ,
        apronW: tableW - 0.20 * S,
        apronD: tableD - 0.18 * S,
        stretcherY: 0.19 * S,
        runnerD: tableD * 0.36,
        drapeH: 0.26 * S,
        runnerTopY,
        smoothness: Math.min(2.6, Math.max(2.2, role.smoothness || 2.4))
    });

    const matWood = makeMat('mat_banquet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_banquet_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matRunner = makeMat('mat_banquet_runner', 'cloth_accent', {
        color: pal.runner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_banquet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_banquet_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.05
    });
    const matWax = makeMat('mat_banquet_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.52, metalness: 0.02
    });
    const matFruit = makeMat('mat_banquet_fruit', 'secondary_trim', {
        color: pal.fruit, roughness: 0.42, metalness: 0.03
    });
    const matGlow = makeMat('mat_banquet_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const runnerCrestDecal = makeCanvasDecal('dec_banquet_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.024;
        ctx.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx.lineWidth = w * 0.010;
        ctx.strokeRect(w * 0.13, h * 0.20, w * 0.74, h * 0.60);
        ctx.fillStyle = '#E5B95C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.14, cy);
        ctx.lineTo(cx, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.48, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banquet_wood) matByName.mat_banquet_wood.color.set(p.wood);
        if (matByName.mat_banquet_dark_wood) matByName.mat_banquet_dark_wood.color.set(p.darkWood);
        if (matByName.mat_banquet_runner) matByName.mat_banquet_runner.color.set(p.runner);
        if (matByName.mat_banquet_brass) matByName.mat_banquet_brass.color.set(p.brass);
        if (matByName.mat_banquet_ceramic) matByName.mat_banquet_ceramic.color.set(p.ceramic);
        if (matByName.mat_banquet_fruit) matByName.mat_banquet_fruit.color.set(p.fruit);
        if (matByName.mat_banquet_flame) {
            matByName.mat_banquet_flame.color.set(g);
            setDayEmissive(matByName.mat_banquet_flame, g, 0.32);
            setNightEmissive(matByName.mat_banquet_flame, g, 1.65);
        }
    });

    const topMesh = markNamedPart(makeMesh(
        'banquet_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 2, L.smoothness)),
        matWood
    ));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const subTopMesh = markNamedPart(makeMesh(
        'banquet_subtop_molding',
        makeRoundedBox(L.tableW - 0.055 * S, L.subTopThick, L.tableD - 0.055 * S, 0.010 * S, 2, 2.5),
        matDarkWood
    ));
    subTopMesh.position.set(0, L.tableH - L.topThick - L.subTopThick * 0.5 + 0.004 * S, 0);
    animGroup.add(subTopMesh);

    const baseGroup = makeGroup('banquet_base_group');
    animGroup.add(baseGroup);

    const apronY = L.tableH - L.topThick - L.subTopThick - L.apronH * 0.5 + 0.012 * S;
    const apronFront = markNamedPart(makeMesh(
        'banquet_apron_front',
        makeRecessedPanel(L.apronW, L.apronH, 0.038 * S, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    apronFront.position.set(0, apronY, L.apronD * 0.5 - 0.019 * S);

    const apronBack = markNamedPart(makeMesh(
        'banquet_apron_back',
        makeRecessedPanel(L.apronW, L.apronH, 0.038 * S, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.apronD * 0.5 + 0.019 * S);

    const apronLeft = makeMesh(
        'banquet_apron_left',
        makeRecessedPanel(0.038 * S, L.apronH, L.apronD - 0.052 * S, 0.024 * S, 0.015 * S, 0.005 * S, { upAxis: '+x' }),
        matDarkWood
    );
    apronLeft.position.set(L.apronW * 0.5 - 0.019 * S, apronY, 0);

    const apronRight = makeMesh(
        'banquet_apron_right',
        makeRecessedPanel(0.038 * S, L.apronH, L.apronD - 0.052 * S, 0.024 * S, 0.015 * S, 0.005 * S, { upAxis: '-x' }),
        matDarkWood
    );
    apronRight.position.set(-L.apronW * 0.5 + 0.019 * S, apronY, 0);
    baseGroup.add(apronFront, apronBack, apronLeft, apronRight);

    const rosetteGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.018 * S, 0.016 * S], [0, 0.018 * S]
    ], 10);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const stud = makeMesh(`apron_rosette_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rosetteGeo, matBrass);
            stud.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            stud.position.set(sx * (L.apronW * 0.44), apronY, sz * (L.apronD * 0.5 - 0.002 * S));
            baseGroup.add(stud);
        }
    }
    rosetteGeo.dispose();

    const balusterGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.056 * S, L.balusterH * 0.09],
        [0.036 * S, L.balusterH * 0.18],
        [0.062 * S, L.balusterH * 0.36],
        [0.068 * S, L.balusterH * 0.52],
        [0.038 * S, L.balusterH * 0.72],
        [0.054 * S, L.balusterH * 0.84],
        [0.048 * S, L.balusterH],
        [0, L.balusterH]
    ], 14);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.060 * S, 0.028 * S], [0.046 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const footShoeGeo = makeRoundedBox(0.145 * S, 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const tx = sx * L.trestleX;

        const sleighFoot = markNamedPart(makeMesh(
            `trestle_foot_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, L.tableD - 0.18 * S, 0.022 * S, 2, 2.4)),
            matDarkWood
        ));
        sleighFoot.position.set(tx, L.footH * 0.5, 0);

        const capBeam = markNamedPart(makeMesh(
            `trestle_cap_${sideTag}`,
            makeRoundedBox(0.13 * S, L.capH, L.tableD - 0.24 * S, 0.016 * S, 2, 2.5),
            matDarkWood
        ));
        capBeam.position.set(tx, L.balusterTopY + L.capH * 0.35, 0);
        baseGroup.add(sleighFoot, capBeam);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const tz = sz * L.balusterZ;

            const baluster = markNamedPart(makeMesh(`trestle_baluster_${sideTag}_${zTag}`, balusterGeo, matWood));
            baluster.position.set(tx, L.balusterBotY, tz);

            const ferrule = makeMesh(`trestle_ferrule_${sideTag}_${zTag}`, ferruleGeo, matBrass);
            ferrule.position.set(tx, L.balusterBotY + 0.008 * S, tz);

            const shoe = makeMesh(`trestle_shoe_${sideTag}_${zTag}`, footShoeGeo, matBrass);
            shoe.position.set(tx, 0.013 * S, sz * (L.tableD * 0.5 - 0.145 * S));
            baseGroup.add(baluster, ferrule, shoe);
        }

        const midBridge = makeMesh(
            `trestle_bridge_${sideTag}`,
            makeRoundedBox(0.088 * S, 0.085 * S, L.balusterZ * 2.0, 0.014 * S, 2, 2.5),
            matDarkWood
        );
        midBridge.position.set(tx, L.stretcherY, 0);
        baseGroup.add(midBridge);
    }
    balusterGeo.dispose();
    ferruleGeo.dispose();
    footShoeGeo.dispose();

    const stretcherSpan = L.trestleX * 2.0 + 0.04 * S;
    const stretcherBeam = markNamedPart(makeMesh(
        'banquet_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherSpan, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.5)),
        matWood
    ));
    stretcherBeam.position.set(0, L.stretcherY, 0);
    baseGroup.add(stretcherBeam);

    const underSpine = makeMesh(
        'banquet_under_spine',
        makeRoundedBox(L.apronW - 0.04 * S, 0.055 * S, 0.11 * S, 0.010 * S, 1, 2.5),
        matDarkWood
    );
    underSpine.position.set(0, apronY + 0.02 * S, 0);
    baseGroup.add(underSpine);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const collar = makeMesh(
            `stretcher_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.086 * S, 0.110 * S, 0.008 * S, 1, 2.5)),
            matBrass
        );
        collar.position.set(sx * (L.trestleX - 0.12 * S), L.stretcherY, 0);
        baseGroup.add(collar);

        makeStrutBetween(
            `stretcher_brace_${tag}`,
            [sx * (L.trestleX * 0.42), L.stretcherY + 0.02 * S, 0],
            [sx * (L.trestleX * 0.14), apronY + 0.01 * S, 0],
            0.024 * S, matDarkWood, { parent: baseGroup, embed: 0.02 * S }
        );
    }

    if (hasTableRunner) {
        const runnerTop = markNamedPart(makeMesh(
            'banquet_runner_top',
            makeRoundedBox(L.tableW + 0.014 * S, 0.012 * S, L.runnerD, 0.005 * S, 2, 2.4),
            matRunner
        ));
        runnerTop.position.set(0, L.tableH + 0.005 * S, 0);
        animGroup.add(runnerTop);

        mountSurfaceDecal('banquet_runner_crest', runnerTop, runnerCrestDecal, [0.46 * S, L.runnerD * 0.78], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const sz of [-1, 1]) {
            const trimStrip = makeMesh(
                `banquet_runner_trim_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(L.tableW + 0.004 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.5),
                matBrass
            );
            trimStrip.position.set(0, L.tableH + 0.011 * S, sz * (L.runnerD * 0.5 - 0.022 * S));
            animGroup.add(trimStrip);
        }

        const drapeGeo = makeSubdividedSheet(L.runnerD, L.drapeH, 0.010 * S, {
            segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
            pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        });
        const tasselGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.012 * S], [0.008 * S, 0.036 * S], [0.013 * S, 0.052 * S], [0, 0.058 * S]
        ], 8);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const drape = markNamedPart(makeMesh(`banquet_runner_drape_${tag}`, drapeGeo, matRunner));
            drape.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            drape.position.set(sx * (L.tableW * 0.5 + 0.005 * S), L.tableH + 0.004 * S, 0);

            const tassel = makeMesh(`banquet_runner_tassel_${tag}`, tasselGeo, matBrass);
            tassel.position.set(sx * (L.tableW * 0.5 + 0.012 * S), L.tableH - L.drapeH - 0.044 * S, 0);
            animGroup.add(drape, tassel);
        }
        drapeGeo.dispose();
        tasselGeo.dispose();
    }

    if (hasCenterpiece) {
        const cpY = L.runnerTopY;
        const candBaseGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.082 * S, 0.018 * S], [0.045 * S, 0.042 * S], [0.024 * S, 0.072 * S], [0, 0.072 * S]
        ], 14);
        const candBase = markNamedPart(makeMesh('candelabra_base', candBaseGeo, matBrass));
        candBase.position.set(0, cpY - 0.004 * S, 0);
        candBaseGeo.dispose();

        const candStemGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.016 * S, 0.09 * S], [0.032 * S, 0.14 * S],
            [0.015 * S, 0.21 * S], [0.028 * S, 0.26 * S], [0, 0.26 * S]
        ], 12);
        const candStem = makeMesh('candelabra_stem', candStemGeo, matBrass);
        candStem.position.set(0, cpY + 0.056 * S, 0);
        candStemGeo.dispose();
        animGroup.add(candBase, candStem);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.042 * S, 0.018 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]
        ], 12);
        const candleGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.015 * S, 0.125 * S], [0.011 * S, 0.135 * S], [0, 0.135 * S]
        ], 10);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.010 * S], [0.011 * S, 0.022 * S], [0.005 * S, 0.042 * S], [0, 0.052 * S]
        ], 8);

        const candleSlots = [
            { tag: 'c', x: 0, y: cpY + 0.308 * S, hScale: 1.08 },
            { tag: 'l', x: 0.155 * S, y: cpY + 0.265 * S, hScale: 0.94 },
            { tag: 'r', x: -0.155 * S, y: cpY + 0.265 * S, hScale: 0.94 }
        ];
        for (const sx of [-1, 1]) {
            const armPts = [
                [0, cpY + 0.21 * S, 0],
                [sx * 0.065 * S, cpY + 0.175 * S, 0],
                [sx * 0.135 * S, cpY + 0.205 * S, 0],
                [sx * 0.155 * S, cpY + 0.272 * S, 0]
            ];
            const arm = makeMesh(`candelabra_arm_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(armPts, [0.011 * S, 0.009 * S], 12, 8), matBrass);
            animGroup.add(arm);
        }
        for (const slot of candleSlots) {
            const cup = makeMesh(`candelabra_cup_${slot.tag}`, cupGeo, matBrass);
            cup.position.set(slot.x, slot.y, 0);
            const candle = makeMesh(`candle_wax_${slot.tag}`, candleGeo, matWax);
            candle.scale.set(1, slot.hScale, 1);
            candle.position.set(slot.x, slot.y + 0.028 * S, 0);
            const flame = makeMesh(`candle_flame_${slot.tag}`, flameGeo, matGlow, false);
            flame.position.set(slot.x, slot.y + 0.028 * S + 0.132 * S * slot.hScale, 0);
            animGroup.add(cup, candle, flame);
        }
        cupGeo.dispose();
        candleGeo.dispose();
        flameGeo.dispose();

        const bowlX = -L.tableW * 0.22;
        const bowlZ = -0.04 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.048 * S, 0.032 * S], [0.138 * S, 0.088 * S],
            [0.145 * S, 0.112 * S], [0.125 * S, 0.112 * S], [0.092 * S, 0.062 * S], [0, 0.052 * S]
        ], 14);
        const fruitBowl = markNamedPart(makeMesh('feast_fruit_bowl', bowlGeo, matCeramic));
        fruitBowl.position.set(bowlX, cpY - 0.004 * S, bowlZ);
        bowlGeo.dispose();
        animGroup.add(fruitBowl);

        const fruitOffsets = [
            [-0.042 * S, 0.082 * S, 0.024 * S, 0.042 * S],
            [0.044 * S, 0.084 * S, -0.018 * S, 0.040 * S],
            [0.002 * S, 0.106 * S, 0.008 * S, 0.044 * S]
        ];
        for (const [idx, [fx, fy, fz, rFruit]] of fruitOffsets.entries()) {
            const fruit = makeMesh(`feast_fruit_${idx + 1}`, makeSmoothBlob(rFruit, { wSeg: 10, hSeg: 8, amp: 0.06, seed: 31 + idx }), matFruit);
            fruit.position.set(bowlX + fx, cpY + fy, bowlZ + fz);
            animGroup.add(fruit);
        }

        const gobletGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, 0.010 * S], [0.010 * S, 0.025 * S],
            [0.011 * S, 0.078 * S], [0.038 * S, 0.112 * S], [0.042 * S, 0.152 * S],
            [0.035 * S, 0.152 * S], [0.028 * S, 0.112 * S], [0, 0.098 * S]
        ], 12);
        const plateGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.145 * S, 0.018 * S], [0.132 * S, 0.020 * S], [0.098 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);

        const seatXs = [-L.tableW * 0.28, L.tableW * 0.28];
        let gIdx = 1;
        for (const sx of seatXs) {
            for (const sz of [-1, 1]) {
                const jitterX = (rand() - 0.5) * 0.025 * S;
                const jitterZ = (rand() - 0.5) * 0.020 * S;
                const goblet = makeMesh(`banquet_goblet_${gIdx}`, gobletGeo, matBrass);
                goblet.position.set(sx + 0.14 * S + jitterX, L.tableH - 0.002 * S, sz * (L.tableD * 0.30) + jitterZ);
                animGroup.add(goblet);
                gIdx += 1;
            }
            const plate = makeMesh(`banquet_charger_${sx > 0 ? 'l' : 'r'}`, plateGeo, matCeramic);
            plate.position.set(sx, L.tableH - 0.002 * S, L.tableD * 0.31);
            animGroup.add(plate);
        }
        gobletGeo.dispose();
        plateGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.runnerTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.28, L.tableH, L.tableD * 0.31], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.28, L.tableH, L.tableD * 0.31], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [-L.tableW * 0.28, L.tableH, -L.tableD * 0.31], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_4', animGroup, [L.tableW * 0.28, L.tableH, -L.tableD * 0.31], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topMesh, { name: 'col_banquet_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_banquet_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}