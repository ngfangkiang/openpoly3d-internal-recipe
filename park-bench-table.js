// Asset: park_bench_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Stylized A-frame timber & cast-iron park picnic bench table with optional parasol & solar lantern.

export const meta = {
    id: 'park_bench_table',
    name: 'Park Bench Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'picnic_table', 'surface_placement', 'outdoor_shade'],
    sceneTags: ['park', 'bench', 'table', 'picnic', 'campus', 'outdoor', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_iron', options: ['cedar_iron', 'pine_forest', 'nordic_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.40, max: 2.04, step: 0.16 },
        hasParasol: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Park Picnic Table',
            values: { colorway: 'cedar_iron', accentColor: '', tableLength: 1.72, hasParasol: true, hasLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Bench Table',
            values: { colorway: 'pine_forest', accentColor: '', tableLength: 1.40, hasParasol: false, hasLantern: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Pavilion Picnic Table',
            values: { colorway: 'cedar_iron', accentColor: '', tableLength: 2.04, hasParasol: true, hasLantern: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Lantern Table',
            values: { colorway: 'nordic_stone', accentColor: '#FF9E2C', tableLength: 1.72, hasParasol: false, hasLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shaded Forest Picnic Table',
            values: { colorway: 'pine_forest', accentColor: '#00E5FF', tableLength: 1.88, hasParasol: true, hasLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['park_lamp_post', 'campus_notice_board', 'outdoor_trash_bin', 'stone_garden_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_iron', 'pine_forest', 'nordic_stone'], 'cedar_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.40, 2.04, 1.72);
    const hasParasol = options.hasParasol !== undefined ? Boolean(options.hasParasol) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasParasol, hasLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_iron: {
            wood: '#A66B3B', woodDark: '#6E4523', iron: '#343B44', brass: '#D4A24C',
            cloth: '#3B7A57', cream: '#F7EFE0', mug: '#C93B4B', glow: '#FF9E2C'
        },
        pine_forest: {
            wood: '#C2935B', woodDark: '#7C562F', iron: '#2C3D34', brass: '#C99B48',
            cloth: '#C93B4B', cream: '#FFF6E5', mug: '#2F6FD6', glow: '#FFB84D'
        },
        nordic_stone: {
            wood: '#B9A389', woodDark: '#6E6358', iron: '#454D59', brass: '#B8C4D0',
            cloth: '#2F6FD6', cream: '#EEF3F7', mug: '#3B8C5A', glow: '#FFE299'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableH: 0.75 * S,
        tableD: 0.76 * S,
        plankThick: 0.046 * S,
        plankGap: 0.012 * S,
        seatH: 0.45 * S,
        seatD: 0.30 * S,
        seatOffsetZ: 0.60 * S,
        frameX: tableLength * 0.35 * S,
        cleatH: 0.068 * S,
        cleatW: 0.064 * S,
        beamH: 0.072 * S,
        beamW: 0.066 * S,
        footZ: 0.46 * S,
        topLegZ: 0.25 * S,
        parasolH: 2.28 * S,
        rParasol: 0.96 * S,
        rPole: 0.024 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.42)
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_parasol_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCream = makeMat('mat_parasol_cream', 'primary_surface', {
        color: pal.cream, roughness: 0.46, metalness: 0.02
    });
    const matMug = makeMat('mat_table_mug', 'primary_surface', {
        color: pal.mug, roughness: 0.38, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_park_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E14';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#EED08C';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#3B260A';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PARK PAVILION', w * 0.5, h * 0.40, w - 72);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CAMPUS GROVE · EST. 1998', w * 0.5, h * 0.68, w - 80);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_parasol_cloth) matByName.mat_parasol_cloth.color.set(p.cloth);
        if (matByName.mat_parasol_cream) matByName.mat_parasol_cream.color.set(p.cream);
        if (matByName.mat_table_mug) matByName.mat_table_mug.color.set(p.mug);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const tableTopGroup = markNamedPart(makeGroup('tabletop_assembly'));
    animGroup.add(tableTopGroup);

    const topPlankCount = 4;
    const topPlankD = (L.tableD - L.plankGap * (topPlankCount - 1)) / topPlankCount;
    const topPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.plankThick, topPlankD, 0.013 * S, 2, L.smoothness));
    const boltHeadGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.005 * S], [0.009 * S, 0.010 * S], [0, 0.011 * S]], 8);

    for (let i = 0; i < topPlankCount; i++) {
        const z = -L.tableD * 0.5 + topPlankD * 0.5 + i * (topPlankD + L.plankGap);
        const plank = makeMesh(`table_plank_${i + 1}`, topPlankGeo, matWood);
        plank.position.set(0, L.tableH - L.plankThick * 0.5, z);
        plank.rotation.x = (rand() - 0.5) * 0.008;
        tableTopGroup.add(plank);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`table_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltHeadGeo, matBrass, false);
            bolt.position.set(sx * L.frameX, L.tableH - 0.001 * S, z);
            tableTopGroup.add(bolt);
        }
    }
    topPlankGeo.dispose();

    const benchPlankCount = 2;
    const benchPlankD = (L.seatD - L.plankGap) / benchPlankCount;
    const benchPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.plankThick, benchPlankD, 0.013 * S, 2, L.smoothness));
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'front' : 'back';
        const benchGroup = markNamedPart(makeGroup(`bench_${sideTag}_assembly`));
        animGroup.add(benchGroup);
        for (let i = 0; i < benchPlankCount; i++) {
            const localZ = (i - 0.5) * (benchPlankD + L.plankGap);
            const z = sz * L.seatOffsetZ + localZ;
            const bPlank = makeMesh(`bench_${sideTag}_plank_${i + 1}`, benchPlankGeo, matWood);
            bPlank.position.set(0, L.seatH - L.plankThick * 0.5, z);
            bPlank.rotation.x = (rand() - 0.5) * 0.008;
            benchGroup.add(bPlank);
            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`bench_${sideTag}_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltHeadGeo, matBrass, false);
                bolt.position.set(sx * L.frameX, L.seatH - 0.001 * S, z);
                benchGroup.add(bolt);
            }
        }
    }
    benchPlankGeo.dispose();

    const underTopY = L.tableH - L.plankThick - L.cleatH * 0.5 + 0.008 * S;
    const benchBeamY = L.seatH - L.plankThick - L.beamH * 0.5 + 0.008 * S;
    const spineY = benchBeamY - 0.016 * S;
    const benchBeamSpanZ = (L.seatOffsetZ + L.seatD * 0.38) * 2;

    const spineBeam = markNamedPart(makeMesh(
        'frame_center_spine',
        makeRoundedBox(L.frameX * 2 + 0.14 * S, 0.062 * S, 0.068 * S, 0.010 * S, 2, L.smoothness),
        matWoodDark
    ));
    spineBeam.position.set(0, spineY, 0);
    animGroup.add(spineBeam);

    const apronW = L.frameX * 2 - L.cleatW - 0.016 * S;
    const apronH = 0.072 * S;
    const apronGeo = makeRecessedPanel(apronW, apronH, 0.032 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
    const apronFront = markNamedPart(makeMesh('table_apron_front', apronGeo, matWoodDark));
    apronFront.position.set(0, underTopY - 0.004 * S, L.tableD * 0.5 - 0.056 * S);
    const apronBack = markNamedPart(makeMesh('table_apron_back', apronGeo, matWoodDark));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, underTopY - 0.004 * S, -L.tableD * 0.5 + 0.056 * S);
    animGroup.add(apronFront, apronBack);
    apronGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'park_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.064 * S, 0.014 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueBase, apronFront, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('park_brass_plaque_face', plaqueBase, matPlaqueDecal, [0.21 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cleatGeo = makeRoundedBox(L.cleatW, L.cleatH, L.tableD * 0.90, 0.010 * S, 2, L.smoothness);
    const benchBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, benchBeamSpanZ, 0.012 * S, 2, L.smoothness));
    const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.135 * S, 0.012 * S, 2, 2.5));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.095 * S, 0.145 * S, 0.010 * S, 2, 2.5));

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const fx = sx * L.frameX;
        const aFrameGroup = markNamedPart(makeGroup(`aframe_${sideTag}_assembly`));
        animGroup.add(aFrameGroup);

        const cleat = makeMesh(`aframe_cleat_${sideTag}`, cleatGeo, matWoodDark);
        cleat.position.set(fx, underTopY, 0);
        const benchBeam = makeMesh(`aframe_bench_beam_${sideTag}`, benchBeamGeo, matWoodDark);
        benchBeam.position.set(fx, benchBeamY, 0);
        aFrameGroup.add(cleat, benchBeam);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const legBot = [fx, 0.022 * S, sz * L.footZ];
            const legTop = [fx, underTopY + 0.008 * S, sz * L.topLegZ];
            makeStrutBetween(`aframe_leg_${sideTag}_${zTag}`, legBot, legTop, [0.036 * S, 0.032 * S], matWoodDark, {
                embed: 0.018 * S, radialSeg: 8, parent: aFrameGroup
            });

            const footShoe = makeMesh(`aframe_foot_shoe_${sideTag}_${zTag}`, footShoeGeo, matIron);
            footShoe.position.set(fx, 0.022 * S, sz * L.footZ);
            aFrameGroup.add(footShoe);

            const footBolt = makeMesh(`aframe_foot_bolt_${sideTag}_${zTag}`, boltHeadGeo, matBrass, false);
            footBolt.position.set(fx, 0.044 * S, sz * (L.footZ + 0.042 * S));
            aFrameGroup.add(footBolt);

            const gussetZ = sz * (L.topLegZ + (L.footZ - L.topLegZ) * (1 - benchBeamY / underTopY));
            const gusset = makeMesh(`aframe_gusset_${sideTag}_${zTag}`, gussetGeo, matIron);
            gusset.position.set(fx, benchBeamY, gussetZ);
            aFrameGroup.add(gusset);
        }

        makeStrutBetween(
            `aframe_knee_brace_${sideTag}`,
            [fx - sx * 0.26 * S, spineY, 0],
            [fx, underTopY - 0.005 * S, 0],
            0.022 * S,
            matIron,
            { embed: 0.018 * S, radialSeg: 8, parent: aFrameGroup }
        );
    }
    cleatGeo.dispose();
    benchBeamGeo.dispose();
    footShoeGeo.dispose();
    gussetGeo.dispose();
    boltHeadGeo.dispose();

    const grommetGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.012 * S], [0.034 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const grommet = makeMesh('table_center_grommet', grommetGeo, matBrass);
    grommet.position.set(0, L.tableH - 0.004 * S, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    if (hasParasol) {
        const parasolGroup = markNamedPart(makeGroup('parasol_assembly'));
        animGroup.add(parasolGroup);

        const poleBaseGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.15 * S, 0.042 * S], [0.055 * S, 0.095 * S], [0, 0.095 * S]
        ], 14);
        const poleBase = makeMesh('parasol_floor_base', poleBaseGeo, matIron);
        poleBase.position.set(0, 0, 0);
        parasolGroup.add(poleBase);
        poleBaseGeo.dispose();

        const poleGeo = makeLatheProfile([
            [0, 0.04 * S], [L.rPole * 1.15, 0.04 * S], [L.rPole, L.tableH], [L.rPole * 0.92, L.parasolH], [0, L.parasolH]
        ], 12);
        const pole = markNamedPart(makeMesh('parasol_pole', poleGeo, matWoodDark));
        parasolGroup.add(pole);
        poleGeo.dispose();

        const runnerGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.85, 0], [L.rPole * 1.95, 0.045 * S], [L.rPole * 1.65, 0.085 * S], [0, 0.085 * S]
        ], 12);
        const runner = makeMesh('parasol_runner_collar', runnerGeo, matBrass);
        runner.position.set(0, L.parasolH - 0.44 * S, 0);
        parasolGroup.add(runner);
        runnerGeo.dispose();

        const canopyPeakY = L.parasolH - 0.02 * S;
        const canopyRimY = L.parasolH - 0.34 * S;
        const panelCount = 8;
        const wedgeAngle = (Math.PI * 2) / panelCount;
        const ribLen = Math.hypot(L.rParasol, canopyPeakY - canopyRimY);
        const slopePitch = Math.atan2(canopyPeakY - canopyRimY, L.rParasol);

        for (let i = 0; i < panelCount; i++) {
            const ang = i * wedgeAngle;
            const midAng = ang + wedgeAngle * 0.5;
            const panelMat = i % 2 === 0 ? matCloth : matCream;
            const chordOuter = 2 * L.rParasol * Math.sin(wedgeAngle * 0.5) * 1.02;
            const panelGeo = makeRoundedBox(chordOuter, 0.026 * S, ribLen * 0.96, 0.008 * S, 2, 2.5, 0.16);
            const panel = makeMesh(`parasol_panel_${i + 1}`, panelGeo, panelMat);
            const midR = L.rParasol * 0.49;
            const midY = (canopyPeakY + canopyRimY) * 0.5 + 0.02 * S;
            panel.position.set(Math.sin(midAng) * midR, midY, Math.cos(midAng) * midR);
            panel.rotation.order = 'YXZ';
            panel.rotation.y = midAng + Math.PI;
            panel.rotation.x = -slopePitch;
            parasolGroup.add(panel);
            panelGeo.dispose();

            const ribTip = [Math.sin(ang) * (L.rParasol * 0.96), canopyRimY - 0.01 * S, Math.cos(ang) * (L.rParasol * 0.96)];
            const ribHub = [0, canopyPeakY - 0.04 * S, 0];
            makeStrutBetween(`parasol_rib_${i + 1}`, ribHub, ribTip, 0.011 * S, matIron, {
                embed: 0.014 * S, radialSeg: 6, parent: parasolGroup
            });

            if (i % 2 === 0) {
                const strutMid = [Math.sin(ang) * (L.rParasol * 0.48), (canopyPeakY + canopyRimY) * 0.5 - 0.03 * S, Math.cos(ang) * (L.rParasol * 0.48)];
                makeStrutBetween(`parasol_strut_${i + 1}`, [0, L.parasolH - 0.40 * S, 0], strutMid, 0.009 * S, matBrass, {
                    embed: 0.012 * S, radialSeg: 6, parent: parasolGroup
                });
            }
        }

        const finialGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.056 * S, 0.032 * S], [0.026 * S, 0.055 * S],
            [0.036 * S, 0.095 * S], [0.016 * S, 0.135 * S], [0, 0.145 * S]
        ], 12);
        const finial = makeMesh('parasol_brass_finial', finialGeo, matBrass);
        finial.position.set(0, canopyPeakY + 0.005 * S, 0);
        parasolGroup.add(finial);
        finialGeo.dispose();
    }

    if (hasLantern) {
        const lx = -L.tableW * 0.28;
        const lz = -0.11 * S;
        const lanternGroup = markNamedPart(makeGroup('solar_lantern_assembly'));
        lanternGroup.position.set(lx, L.tableH, lz);
        lanternGroup.rotation.y = 0.35;
        animGroup.add(lanternGroup);

        const lBaseGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.076 * S, 0.018 * S], [0.062 * S, 0.042 * S], [0, 0.042 * S]
        ], 12);
        const lCapGeo = makeLatheProfile([
            [0, 0], [0.078 * S, 0], [0.066 * S, 0.032 * S], [0.036 * S, 0.056 * S], [0.018 * S, 0.072 * S], [0, 0.074 * S]
        ], 12);
        const lGlassGeo = makeLatheProfile([
            [0, 0.038 * S], [0.052 * S, 0.038 * S], [0.056 * S, 0.105 * S], [0.050 * S, 0.172 * S], [0, 0.172 * S]
        ], 14);
        const lCoreGeo = makeLatheProfile([
            [0, 0.052 * S], [0.018 * S, 0.060 * S], [0.024 * S, 0.105 * S], [0.014 * S, 0.142 * S], [0, 0.148 * S]
        ], 10);

        const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
        const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
        lCap.position.set(0, 0.168 * S, 0);
        const lGlass = makeMesh('lantern_glass_globe', lGlassGeo, matGlass, false);
        const lCore = makeMesh('lantern_emissive_core', lCoreGeo, matGlow, false);
        lanternGroup.add(lBase, lCap, lGlass, lCore);
        lBaseGeo.dispose(); lCapGeo.dispose(); lGlassGeo.dispose(); lCoreGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const rBar = 0.062 * S;
            makeStrutBetween(
                `lantern_cage_bar_${i + 1}`,
                [Math.cos(ang) * rBar, 0.036 * S, Math.sin(ang) * rBar],
                [Math.cos(ang) * rBar, 0.174 * S, Math.sin(ang) * rBar],
                0.0055 * S,
                matBrass,
                { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
            );
        }

        const mugX = L.tableW * 0.25;
        const mugZ = 0.12 * S;
        const mugGroup = makeGroup('picnic_mug_assembly');
        mugGroup.position.set(mugX, L.tableH, mugZ);
        mugGroup.rotation.y = -0.45;
        animGroup.add(mugGroup);

        const mugBodyGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.044 * S, 0.015 * S], [0.044 * S, 0.088 * S],
            [0.036 * S, 0.094 * S], [0.032 * S, 0.072 * S], [0, 0.072 * S]
        ], 14);
        const mugBody = makeMesh('picnic_mug_body', mugBodyGeo, matMug);
        const mugHandleGeo = makeRoundedBox(0.032 * S, 0.052 * S, 0.014 * S, 0.006 * S, 2, 2.5);
        const mugHandle = makeMesh('picnic_mug_handle', mugHandleGeo, matCream);
        mugHandle.position.set(0.044 * S, 0.048 * S, 0);
        mugGroup.add(mugBody, mugHandle);
        mugBodyGeo.dispose(); mugHandleGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.25, L.tableH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [L.tableW * 0.24, L.seatH, L.seatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.tableW * 0.24, L.seatH, L.seatOffsetZ], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_3', animGroup, [L.tableW * 0.24, L.seatH, -L.seatOffsetZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_4', animGroup, [-L.tableW * 0.24, L.seatH, -L.seatOffsetZ], [0, 0, 0], { accepts: ['character_rider'] });

    addCollider({
        name: 'col_table_core', type: 'box', parentNode: animGroup,
        center: [0, L.tableH * 0.5, 0],
        halfExtents: [L.tableW * 0.5, L.tableH * 0.5, L.tableD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_front', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, L.seatOffsetZ],
        halfExtents: [L.tableW * 0.5, L.seatH * 0.5, L.seatD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_back', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, -L.seatOffsetZ],
        halfExtents: [L.tableW * 0.5, L.seatH * 0.5, L.seatD * 0.5],
        layer: 'prop'
    });
    if (hasParasol) {
        addCollider({
            name: 'col_parasol_canopy', type: 'box', parentNode: animGroup,
            center: [0, L.parasolH - 0.16 * S, 0],
            halfExtents: [L.rParasol * 0.92, 0.20 * S, L.rParasol * 0.92],
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}