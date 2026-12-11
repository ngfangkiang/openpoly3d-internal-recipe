// Asset: oak_banquet_table | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'oak_banquet_table',
    name: 'Oak Banquet Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'banquet_feast', 'surface_placement'],
    sceneTags: ['table', 'banquet', 'oak', 'furniture', 'interior', 'dining', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_oak', options: ['honey_oak', 'smoked_oak', 'royal_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.60, max: 2.80, step: 0.20 },
        hasTableRunner: { type: 'boolean', group: 'structure', default: true },
        hasFeastSetting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Banquet', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 2.20, hasTableRunner: true, hasFeastSetting: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Dining Table', values: { colorway: 'smoked_oak', accentColor: '', widthSpan: 1.60, hasTableRunner: false, hasFeastSetting: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Hall Feast', values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 2.80, hasTableRunner: true, hasFeastSetting: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Banquet', values: { colorway: 'smoked_oak', accentColor: '#FF9E2C', widthSpan: 2.40, hasTableRunner: true, hasFeastSetting: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Draped Bare Oak', values: { colorway: 'honey_oak', accentColor: '#D4A24C', widthSpan: 2.00, hasTableRunner: true, hasFeastSetting: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['oak_banquet_bench', 'carved_oak_throne_chair', 'brass_banquet_chandelier', 'medieval_oak_sideboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_oak', 'smoked_oak', 'royal_mahogany'], 'honey_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.80, 2.20);
    const hasTableRunner = options.hasTableRunner !== undefined ? Boolean(options.hasTableRunner) : true;
    const hasFeastSetting = options.hasFeastSetting !== undefined ? Boolean(options.hasFeastSetting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableRunner, hasFeastSetting, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        honey_oak: { oak: '#9C6B3F', oakDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', runner: '#9E2B38', ceramic: '#F4EDE0', glow: '#FF9E2C' },
        smoked_oak: { oak: '#6E4E34', oakDark: '#47301E', iron: '#2C313A', brass: '#C89B4B', runner: '#2E5B45', ceramic: '#E8E0D0', glow: '#FF9E2C' },
        royal_mahogany: { oak: '#7B3C2B', oakDark: '#4D2118', iron: '#2F343D', brass: '#E2B657', runner: '#264785', ceramic: '#FFF6E5', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterTrestle = widthSpan >= 2.55;
    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 1.02 * S,
        topThick: 0.068 * S,
        breadW: 0.13 * S,
        plankGap: 0.006 * S,
        apronH: 0.105 * S,
        apronThick: 0.042 * S,
        trestleX: (widthSpan * 0.5 - 0.34) * S,
        sledHalfD: 0.43 * S,
        sledH: 0.095 * S,
        sledW: 0.125 * S,
        bolsterW: 0.13 * S,
        bolsterH: 0.08 * S,
        bolsterD: 0.84 * S,
        stretcherY: 0.195 * S,
        stretcherH: 0.085 * S,
        stretcherD: 0.072 * S,
        runnerW: 0.34 * S,
        drapeH: 0.24 * S,
        rRivet: 0.009 * S,
        rPeg: 0.011 * S,
        rPlate: 0.115 * S,
        rGoblet: 0.036 * S,
        rCandle: 0.014 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
    const matOak = makeMat('mat_banquet_oak', 'wood_natural', { color: pal.oak, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matOakDark = makeMat('mat_banquet_oak_dark', 'secondary_trim', { color: pal.oakDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matIron = makeMat('mat_banquet_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_banquet_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal' });
    const matRunner = makeMat('mat_banquet_runner', 'cloth_accent', { color: pal.runner, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_banquet_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.18, metalness: 0.04 });
    const matWax = makeMat('mat_banquet_wax', 'primary_surface', { color: '#FFF4DC', roughness: 0.46, metalness: 0.01 });
    const matBread = makeMat('mat_banquet_bread', 'organic_skin', { color: '#C68642', roughness: 0.82, metalness: 0.01, microKind: 'cork' });
    const matFlame = makeMat('mat_banquet_flame', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_banquet_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6C270';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL OAK', w * 0.5, h * 0.38, w - 44);
        ctx.font = '600 24px Georgia, serif';
        ctx.fillText('HALL GUILD · EST. XIV', w * 0.5, h * 0.70, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    const crestDecalMat = makeCanvasDecal('decal_runner_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B657';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 22);
        ctx.lineTo(w - 34, 58);
        ctx.lineTo(w - 44, h * 0.62);
        ctx.quadraticCurveTo(w * 0.5, h - 18, w * 0.5, h - 18);
        ctx.quadraticCurveTo(44, h * 0.62, 44, h * 0.62);
        ctx.lineTo(34, 58);
        ctx.closePath();
        ctx.fillStyle = 'rgba(212,162,76,0.22)';
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F3D27A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 62);
        ctx.lineTo(w * 0.64, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.lineTo(w * 0.36, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_banquet_oak) matByName.mat_banquet_oak.color.set(p.oak);
        if (matByName.mat_banquet_oak_dark) matByName.mat_banquet_oak_dark.color.set(p.oakDark);
        if (matByName.mat_banquet_iron) matByName.mat_banquet_iron.color.set(p.iron);
        if (matByName.mat_banquet_brass) matByName.mat_banquet_brass.color.set(p.brass);
        if (matByName.mat_banquet_runner) matByName.mat_banquet_runner.color.set(p.runner);
        if (matByName.mat_banquet_ceramic) matByName.mat_banquet_ceramic.color.set(p.ceramic);
        if (matByName.mat_banquet_flame) {
            matByName.mat_banquet_flame.color.set(g);
            setDayEmissive(matByName.mat_banquet_flame, g, 0.45);
            setNightEmissive(matByName.mat_banquet_flame, g, 1.85);
        }
    });

    const topGroup = makeGroup('banquet_top_group');
    const baseGroup = makeGroup('banquet_base_group');
    animGroup.add(topGroup, baseGroup);

    const topY = L.tableH - L.topThick * 0.5;
    const innerSpanW = L.tableW - L.breadW * 2;
    const plankCount = 3;
    const plankD = (L.tableD - L.plankGap * (plankCount - 1)) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.012 * S, L.topThick, plankD, 0.014 * S, 2, smooth));
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.tableD * 0.5 + plankD * 0.5 + i * (plankD + L.plankGap);
        const plank = markNamedPart(makeMesh(`tabletop_plank_${i + 1}`, plankGeo, i === 1 ? matOak : matOak));
        plank.position.set(0, topY + (i === 1 ? 0.001 * S : 0), pz);
        topGroup.add(plank);
    }
    plankGeo.dispose();

    const underCore = makeMesh('tabletop_under_core', makeRoundedBox(innerSpanW - 0.04 * S, L.topThick * 0.58, L.tableD - 0.08 * S, 0.008 * S, 1, 2.5), matOakDark);
    underCore.position.set(0, L.tableH - L.topThick * 0.72, 0);
    topGroup.add(underCore);

    const breadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breadW, L.topThick + 0.004 * S, L.tableD + 0.008 * S, 0.015 * S, 2, smooth));
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, 0.012 * S, 8);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.010 * S, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.tableW * 0.5 - L.breadW * 0.5);
        const bread = markNamedPart(makeMesh(`tabletop_breadboard_${tag}`, breadGeo, matOakDark));
        bread.position.set(bx, topY, 0);
        topGroup.add(bread);
        for (const pz of [-0.32 * S, 0, 0.32 * S]) {
            const peg = makeMesh(`breadboard_peg_${tag}_${pz > 0 ? 'f' : pz < 0 ? 'b' : 'c'}`, pegGeo, matOak);
            peg.position.set(bx - sx * 0.018 * S, L.tableH + 0.003 * S, pz);
            topGroup.add(peg);
        }
        for (const sz of [-1, 1]) {
            const cornerTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const bracket = markNamedPart(makeMesh(`corner_iron_bracket_${cornerTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.topThick + 0.012 * S, 0.048 * S, 0.006 * S, 1, 2.5)), matIron));
            bracket.position.set(sx * (L.tableW * 0.5 - 0.052 * S), topY, sz * (L.tableD * 0.5 - 0.010 * S));
            const endStrap = makeMesh(`corner_iron_end_${cornerTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.topThick + 0.014 * S, 0.11 * S, 0.006 * S, 1, 2.5)), matIron);
            endStrap.position.set(sx * (L.tableW * 0.5 - 0.006 * S), topY, sz * (L.tableD * 0.5 - 0.048 * S));
            const riv = makeMesh(`corner_rivet_${cornerTag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.tableW * 0.5 - 0.045 * S), L.tableH + 0.007 * S, sz * (L.tableD * 0.5 - 0.022 * S));
            topGroup.add(bracket, endStrap, riv);
        }
    }
    breadGeo.dispose();
    pegGeo.dispose();

    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.012 * S;
    const apronSpanW = L.tableW - 0.24 * S;
    const apronFront = markNamedPart(makeMesh('table_apron_front', makeRecessedPanel(apronSpanW, L.apronH, L.apronThick, 0.022 * S, 0.016 * S, 0.006 * S), matOakDark));
    apronFront.position.set(0, apronY, L.tableD * 0.5 - 0.095 * S);
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(apronSpanW, L.apronH, L.apronThick, 0.022 * S, 0.016 * S, 0.006 * S), matOakDark));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + 0.095 * S);
    baseGroup.add(apronFront, apronBack);

    const plaqueFrame = markNamedPart(makeMesh('apron_brass_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.002 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('apron_plaque_face', plaqueFrame, plaqueDecalMat, [0.155 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sx of [-1, 1]) {
        const endApron = makeMesh(`table_apron_end_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.apronThick, L.apronH, L.tableD - 0.22 * S, 0.008 * S, 1, 2.5), matOakDark);
        endApron.position.set(sx * (apronSpanW * 0.5 - L.apronThick * 0.5), apronY, 0);
        baseGroup.add(endApron);
    }

    const sledPts = [
        [-L.sledHalfD, 0],
        [L.sledHalfD, 0],
        [L.sledHalfD - 0.025 * S, L.sledH * 0.56],
        [L.sledHalfD * 0.62, L.sledH],
        [-L.sledHalfD * 0.62, L.sledH],
        [-L.sledHalfD + 0.025 * S, L.sledH * 0.56]
    ];
    const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledPts, L.sledW, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2 }));
    const colH = L.tableH - L.topThick - L.bolsterH - L.sledH + 0.036 * S;
    const colGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.060 * S, colH * 0.12],
        [0.042 * S, colH * 0.26],
        [0.066 * S, colH * 0.50],
        [0.040 * S, colH * 0.74],
        [0.058 * S, colH * 0.88],
        [0.054 * S, colH],
        [0, colH]
    ], 14);
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterD, 0.012 * S, 2, smooth));
    const footBandGeo = makeRoundedBox(L.sledW + 0.014 * S, 0.028 * S, 0.14 * S, 0.005 * S, 1, 2.5);

    const trestlePositions = hasCenterTrestle ? [-L.trestleX, 0, L.trestleX] : [-L.trestleX, L.trestleX];
    for (let ti = 0; ti < trestlePositions.length; ti++) {
        const tx = trestlePositions[ti];
        const tTag = ti === 0 ? 'r' : (hasCenterTrestle && ti === 1 ? 'c' : 'l');
        const sled = markNamedPart(makeMesh(`trestle_sled_${tTag}`, sledGeo, matOakDark));
        sled.position.set(tx, 0, 0);
        const bolster = markNamedPart(makeMesh(`trestle_bolster_${tTag}`, bolsterGeo, matOakDark));
        bolster.position.set(tx, L.tableH - L.topThick - L.bolsterH * 0.5 + 0.014 * S, 0);
        baseGroup.add(sled, bolster);

        for (const sz of [-1, 1]) {
            const cz = sz * 0.23 * S;
            const col = markNamedPart(makeMesh(`trestle_column_${tTag}_${sz > 0 ? 'f' : 'b'}`, colGeo, matOak));
            col.position.set(tx, L.sledH - 0.018 * S, cz);
            const collar = makeMesh(`trestle_collar_${tTag}_${sz > 0 ? 'f' : 'b'}`, footBandGeo, matIron);
            collar.position.set(tx, L.sledH + 0.008 * S, cz);
            baseGroup.add(col, collar);
        }

        const webPanel = makeMesh(`trestle_web_${tTag}`, makeRecessedPanel(0.068 * S, colH * 0.82, 0.34 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }), matOakDark);
        webPanel.position.set(tx, L.sledH + colH * 0.44, 0);
        baseGroup.add(webPanel);

        if (tx !== 0) {
            const inward = tx > 0 ? -1 : 1;
            makeStrutBetween(
                `trestle_brace_${tTag}`,
                [tx + inward * 0.02 * S, L.stretcherY + 0.02 * S, 0],
                [tx + inward * 0.36 * S, L.tableH - L.topThick - 0.02 * S, 0],
                0.024 * S, matOakDark, { parent: baseGroup, embed: 0.018 * S }
            );
        }
    }
    sledGeo.dispose();
    colGeo.dispose();
    bolsterGeo.dispose();
    footBandGeo.dispose();

    const stretcherLen = L.trestleX * 2 + 0.34 * S;
    const stretcher = markNamedPart(makeMesh('trestle_stretcher_beam', bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.010 * S, 2, smooth)), matOak));
    stretcher.position.set(0, L.stretcherY, 0);
    baseGroup.add(stretcher);

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.145 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const wx = sx * (L.trestleX + 0.105 * S);
        const wedge = markNamedPart(makeMesh(`stretcher_wedge_${sx > 0 ? 'l' : 'r'}`, wedgeGeo, matOakDark));
        wedge.position.set(wx, L.stretcherY + 0.008 * S, 0);
        wedge.rotation.z = -sx * 0.22;
        const clampIron = makeMesh(`stretcher_iron_collar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, L.stretcherH + 0.016 * S, L.stretcherD + 0.016 * S, 0.005 * S, 1, 2.5), matIron);
        clampIron.position.set(sx * (L.trestleX - 0.08 * S), L.stretcherY, 0);
        baseGroup.add(wedge, clampIron);
    }
    wedgeGeo.dispose();

    const spineBeam = makeMesh('table_center_spine', makeRoundedBox(L.trestleX * 2, 0.065 * S, 0.095 * S, 0.008 * S, 1, 2.5), matOakDark);
    spineBeam.position.set(0, L.tableH - L.topThick - 0.036 * S, 0);
    baseGroup.add(spineBeam);

    if (hasTableRunner) {
        const runnerTop = markNamedPart(makeMesh('banquet_table_runner', makeRoundedBox(L.tableW + 0.014 * S, 0.010 * S, L.runnerW, 0.004 * S, 1, 2.6), matRunner));
        runnerTop.position.set(0, L.tableH + 0.007 * S, 0);
        topGroup.add(runnerTop);

        for (const sz of [-1, 1]) {
            const trimBand = makeMesh(`runner_gold_trim_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.tableW + 0.010 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.6), matBrass);
            trimBand.position.set(0, L.tableH + 0.010 * S, sz * (L.runnerW * 0.5 - 0.024 * S));
            topGroup.add(trimBand);
        }

        const drapeGeo = makeSubdividedSheet(L.runnerW, L.drapeH, 0.008 * S, {
            segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.96,
            curveZ: 0.014 * S, pleatAmp: 0.006 * S, pleatCount: 4, centered: false
        });
        const tasselGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.010 * S], [0.007 * S, 0.034 * S], [0, 0.038 * S]], 8);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const drape = markNamedPart(makeMesh(`runner_drape_${tag}`, drapeGeo, matRunner));
            drape.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            drape.position.set(sx * (L.tableW * 0.5 + 0.009 * S), L.tableH + 0.005 * S, 0);
            topGroup.add(drape);
            mountSurfaceDecal(`runner_crest_${tag}`, drape, crestDecalMat, [0.13 * S, 0.13 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], conformToSurface: 'auto' });

            for (const tz of [-0.11 * S, 0, 0.11 * S]) {
                const tas = makeMesh(`runner_tassel_${tag}_${tz > 0 ? 'f' : tz < 0 ? 'b' : 'c'}`, tasselGeo, matBrass);
                tas.position.set(sx * (L.tableW * 0.5 + 0.022 * S), L.tableH - L.drapeH - 0.028 * S, tz);
                topGroup.add(tas);
            }
        }
        drapeGeo.dispose();
        tasselGeo.dispose();
    }

    if (hasFeastSetting) {
        const surfY = L.tableH + (hasTableRunner ? 0.012 * S : 0.002 * S);
        const candBaseGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.022 * S], [0.024 * S, 0.055 * S],
            [0.018 * S, 0.14 * S], [0.030 * S, 0.18 * S], [0.016 * S, 0.25 * S],
            [0.036 * S, 0.275 * S], [0.028 * S, 0.29 * S], [0, 0.29 * S]
        ], 12);
        const cupGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.030 * S, 0.022 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]], 10);
        const waxGeo = makeLatheProfile([[0, 0], [L.rCandle, 0], [L.rCandle * 0.94, 0.11 * S], [0, 0.115 * S]], 10);
        const flameGeo = makeLatheProfile([[0, 0], [0.010 * S, 0.012 * S], [0.008 * S, 0.028 * S], [0, 0.044 * S]], 8);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cx = sx * (L.tableW * 0.28);
            const cand = markNamedPart(makeMesh(`candelabra_${tag}`, candBaseGeo, matBrass));
            cand.position.set(cx, surfY - 0.002 * S, 0);
            topGroup.add(cand);

            const candleOffsets = [[0, 0.288 * S, 0], [0, 0.255 * S, 0.095 * S], [0, 0.255 * S, -0.095 * S]];
            for (const sz of [-1, 1]) {
                const armPts = [
                    [cx, surfY + 0.18 * S, 0],
                    [cx, surfY + 0.165 * S, sz * 0.055 * S],
                    [cx, surfY + 0.21 * S, sz * 0.092 * S],
                    [cx, surfY + 0.258 * S, sz * 0.095 * S]
                ];
                const arm = makeMesh(`candelabra_arm_${tag}_${sz > 0 ? 'f' : 'b'}`, makeTaperedTube(armPts, [0.009 * S, 0.007 * S], 10, 8), matBrass);
                const cup = makeMesh(`candelabra_cup_${tag}_${sz > 0 ? 'f' : 'b'}`, cupGeo, matBrass);
                cup.position.set(cx, surfY + 0.235 * S, sz * 0.095 * S);
                topGroup.add(arm, cup);
            }

            for (let ci = 0; ci < candleOffsets.length; ci++) {
                const [ox, oy, oz] = candleOffsets[ci];
                const wax = makeMesh(`candle_wax_${tag}_${ci + 1}`, waxGeo, matWax);
                wax.position.set(cx + ox, surfY + oy - 0.004 * S, oz);
                const flame = makeMesh(`candle_flame_${tag}_${ci + 1}`, flameGeo, matFlame, false);
                flame.position.set(cx + ox, surfY + oy + 0.106 * S, oz);
                topGroup.add(wax, flame);
            }
        }
        candBaseGeo.dispose();
        cupGeo.dispose();
        waxGeo.dispose();
        flameGeo.dispose();

        const platterGeo = makeLatheProfile([[0, 0], [0.155 * S, 0], [0.185 * S, 0.024 * S], [0.172 * S, 0.030 * S], [0.12 * S, 0.014 * S], [0, 0.014 * S]], 16);
        const platter = markNamedPart(makeMesh('feast_center_platter', platterGeo, matOakDark));
        platter.position.set(0, surfY - 0.002 * S, 0);
        const loaf = markNamedPart(makeMesh('feast_artisan_loaf', makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 9, amp: 0.08, freq: 2.2, scaleX: 1.45, scaleY: 0.68, scaleZ: 0.92, seed: 17 }), matBread));
        loaf.position.set(0, surfY + 0.056 * S, 0);
        loaf.rotation.y = (rand() - 0.5) * 0.18;
        topGroup.add(platter, loaf);
        platterGeo.dispose();

        const plateGeo = makeLatheProfile([[0, 0], [L.rPlate * 0.72, 0], [L.rPlate, 0.018 * S], [L.rPlate * 0.92, 0.022 * S], [L.rPlate * 0.62, 0.008 * S], [0, 0.008 * S]], 14);
        const gobletGeo = makeLatheProfile([
            [0, 0], [L.rGoblet * 0.85, 0], [L.rGoblet * 0.75, 0.012 * S], [L.rGoblet * 0.26, 0.028 * S],
            [L.rGoblet * 0.24, 0.072 * S], [L.rGoblet * 0.96, 0.105 * S], [L.rGoblet, 0.145 * S],
            [L.rGoblet * 0.86, 0.145 * S], [L.rGoblet * 0.76, 0.105 * S], [0, 0.092 * S]
        ], 12);

        const seatCols = widthSpan >= 2.20 ? 3 : 2;
        const seatSpan = L.tableW * 0.68;
        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            for (let si = 0; si < seatCols; si++) {
                const frac = seatCols === 1 ? 0 : (si / (seatCols - 1)) - 0.5;
                const sxPos = frac * seatSpan;
                const plate = makeMesh(`feast_plate_${sideTag}_${si + 1}`, plateGeo, matCeramic);
                plate.position.set(sxPos, L.tableH - 0.001 * S, sz * (L.tableD * 0.34));
                const gob = makeMesh(`feast_goblet_${sideTag}_${si + 1}`, gobletGeo, matBrass);
                gob.position.set(sxPos + 0.125 * S, L.tableH - 0.001 * S, sz * (L.tableD * 0.26));
                gob.rotation.y = (rand() - 0.5) * 0.4;
                topGroup.add(plate, gob);
            }
        }
        plateGeo.dispose();
        gobletGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.28, L.tableH, L.tableD * 0.32], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.28, L.tableH, L.tableD * 0.32], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [-L.tableW * 0.28, L.tableH, -L.tableD * 0.32], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_4', animGroup, [L.tableW * 0.28, L.tableH, -L.tableD * 0.32], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topGroup, { name: 'col_banquet_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_banquet_trestle_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}