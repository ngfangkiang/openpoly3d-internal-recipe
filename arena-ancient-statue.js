// Asset: arena_ancient_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Hero Greco-Roman arena champion statue on a tiered marble plinth with braziers, ruins & optional victory arch.

export const meta = {
    id: 'arena_ancient_statue',
    name: 'Arena Ancient Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_landmark', 'night_braziers', 'arena_centerpiece'],
    sceneTags: ['statue', 'arena', 'ancient', 'greco_roman', 'monument', 'gladiator', 'marble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_marble', options: ['ivory_marble', 'verdigris_bronze', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasBraziersAndRuins: { type: 'boolean', group: 'structure', default: true },
        hasBackArch: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Arena Champion', values: { colorway: 'ivory_marble', accentColor: '', pedestalHeight: 1.0, hasBraziersAndRuins: true, hasBackArch: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Marble Shrine', values: { colorway: 'ivory_marble', accentColor: '', pedestalHeight: 0.75, hasBraziersAndRuins: false, hasBackArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Verdigris Arch', values: { colorway: 'verdigris_bronze', accentColor: '', pedestalHeight: 1.3, hasBraziersAndRuins: true, hasBackArch: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Night Flame', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pedestalHeight: 1.05, hasBraziersAndRuins: true, hasBackArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bronze Victory Arch', values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', pedestalHeight: 1.15, hasBraziersAndRuins: false, hasBackArch: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arena_fluted_column', 'arena_victory_archway', 'arena_bronze_brazier', 'arena_gladiator_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeDiamondBlade, makeSubdividedSheet, makeSmoothBlob,
        makeVinylHead, makeHelmetShell, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_marble', 'verdigris_bronze', 'obsidian_gold'], 'ivory_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.75, 1.3, 1.0);
    const hasBraziersAndRuins = options.hasBraziersAndRuins !== undefined ? Boolean(options.hasBraziersAndRuins) : true;
    const hasBackArch = options.hasBackArch !== undefined ? Boolean(options.hasBackArch) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, hasBraziersAndRuins, hasBackArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ivory_marble: {
            marble: '#E9E2D4',
            statue: '#F2ECE0',
            stoneDark: '#6A707A',
            bronze: '#C89848',
            blade: '#BCC6D2',
            cloak: '#A8323E',
            foliage: '#467D42',
            glow: '#FF9E2C'
        },
        verdigris_bronze: {
            marble: '#CFC8BC',
            statue: '#4C7A72',
            stoneDark: '#555C66',
            bronze: '#B88940',
            blade: '#8FA8A2',
            cloak: '#2D526B',
            foliage: '#3D7240',
            glow: '#00E5FF'
        },
        obsidian_gold: {
            marble: '#3A404B',
            statue: '#2D333D',
            stoneDark: '#20242C',
            bronze: '#D4A24C',
            blade: '#AEB8C4',
            cloak: '#8E2836',
            foliage: '#34663A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pedestalHeight,
        plinthW: 3.6 * S,
        plinthD: 3.4 * S,
        plinthBaseH: 0.34 * S,
        plinthStepH: 0.26 * S,
        pedW: 1.88 * S,
        pedD: 1.76 * S,
        pedH: 1.55 * S * pedestalHeight,
        corniceH: 0.24 * S,
        statuePlinthH: 0.16 * S,
        legH: 0.96 * S,
        torsoH: 0.94 * S,
        headH: 0.52 * S,
        shoulderHalfW: 0.44 * S,
        rShield: 0.50 * S,
        rBrazier: 0.24 * S,
        rColumn: 0.20 * S,
        wallTaper: roleProfile.wallTaper || 0.92
    });

    const matMarble = makeMat('mat_statue_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStatueBody = makeMat('mat_statue_figure', 'primary_surface', {
        color: pal.statue,
        roughness: colorway === 'verdigris_bronze' ? 0.46 : 0.78,
        metalness: colorway === 'verdigris_bronze' ? 0.38 : 0.04,
        hdrMetalness: colorway === 'verdigris_bronze' ? 0.72 : 0.06,
        microKind: colorway === 'verdigris_bronze' ? 'metal' : 'stone',
        weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matBronze = makeMat('mat_statue_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBlade = makeMat('mat_statue_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCloak = makeMat('mat_statue_cloak', 'cloth_accent', {
        color: pal.cloak, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_statue_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_marble) matByName.mat_statue_marble.color.set(p.marble);
        if (matByName.mat_statue_figure) {
            matByName.mat_statue_figure.color.set(p.statue);
            const isMetal = applied.colorway === 'verdigris_bronze';
            setBasePbr(matByName.mat_statue_figure, {
                roughness: isMetal ? 0.46 : 0.78,
                metalness: isMetal ? 0.38 : 0.04,
                hdrMetalness: isMetal ? 0.72 : 0.06
            });
        }
        if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_statue_bronze) matByName.mat_statue_bronze.color.set(p.bronze);
        if (matByName.mat_statue_blade) matByName.mat_statue_blade.color.set(p.blade);
        if (matByName.mat_statue_cloak) matByName.mat_statue_cloak.color.set(p.cloak);
        if (matByName.mat_statue_foliage) matByName.mat_statue_foliage.color.set(p.foliage);
        if (matByName.mat_statue_glow) {
            matByName.mat_statue_glow.color.set(g);
            setDayEmissive(matByName.mat_statue_glow, g, 0.28);
            setNightEmissive(matByName.mat_statue_glow, g, 1.65);
        }
    });

    // --- 1. Tiered Greco-Roman Plinth & Pedestal ---
    const plinthBase = markNamedPart(makeMesh(
        'statue_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.08 * S, 2, 2.45)),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStepY = L.plinthBaseH + L.plinthStepH * 0.5 - 0.02 * S;
    const plinthStep = markNamedPart(makeMesh(
        'statue_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.58 * S, L.plinthStepH, L.plinthD - 0.58 * S, 0.07 * S, 2, 2.45)),
        matMarble
    ));
    plinthStep.position.set(0, plinthStepY, 0);
    animGroup.add(plinthStep);

    const plinthStepTopY = L.plinthBaseH + L.plinthStepH - 0.02 * S;
    const pedBaseMoldingH = 0.16 * S;
    const pedBaseMolding = makeMesh(
        'statue_pedestal_base_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.28 * S, pedBaseMoldingH, L.pedD + 0.28 * S, 0.05 * S, 2, 2.4, 0.90)),
        matStoneDark
    );
    pedBaseMolding.position.set(0, plinthStepTopY + pedBaseMoldingH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedBaseMolding);

    const pedBaseY = plinthStepTopY + pedBaseMoldingH - 0.04 * S;
    const pedestalDado = markNamedPart(makeMesh(
        'statue_pedestal_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.07 * S, 2, 2.45, 0.92)),
        matMarble
    ));
    pedestalDado.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestalDado);

    const pedTopY = pedBaseY + L.pedH;
    const pedMidY = pedBaseY + L.pedH * 0.5;
    const taperMid = 1 - 0.08 * 0.5;
    const panelH = L.pedH * 0.64;
    const panelD = 0.16 * S;
    const panelRecess = 0.07 * S;

    const frontPanel = markNamedPart(makeMesh(
        'pedestal_panel_front',
        makeRecessedPanel(L.pedW * 0.56, panelH, panelD, 0.10 * S, panelRecess, 0.02 * S, { upAxis: '+z' }),
        matStoneDark
    ));
    frontPanel.position.set(0, pedMidY, L.pedD * 0.5 * taperMid + 0.04 * S);
    animGroup.add(frontPanel);

    const backPanel = makeMesh(
        'pedestal_panel_back',
        makeRecessedPanel(L.pedW * 0.56, panelH, panelD, 0.10 * S, panelRecess, 0.02 * S, { upAxis: '-z' }),
        matStoneDark
    );
    backPanel.position.set(0, pedMidY, -(L.pedD * 0.5 * taperMid + 0.04 * S));
    animGroup.add(backPanel);

    for (const [sideTag, sx, upAxis] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const sidePanel = makeMesh(
            `pedestal_panel_${sideTag}`,
            makeRecessedPanel(panelD, panelH, L.pedD * 0.52, 0.09 * S, panelRecess, 0.02 * S, { upAxis }),
            matStoneDark
        );
        sidePanel.position.set(sx * (L.pedW * 0.5 * taperMid + 0.04 * S), pedMidY, 0);
        animGroup.add(sidePanel);
    }

    const matPlaqueFront = makeCanvasDecal('mat_arena_plaque_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(38, 38, w - 76, h - 76);

        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, Math.min(w, h) * 0.24, 0.25 * Math.PI, 0.75 * Math.PI, true);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VICTOR', w * 0.5, h * 0.44, w - 120);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('ARENA I', w * 0.5, h * 0.74, w - 120);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('pedestal_plaque_front', frontPanel, matPlaqueFront, [L.pedW * 0.40, panelH * 0.76], {
        face: '+z', insideRecess: true, recessDepth: panelRecess, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const matPlaqueBack = makeCanvasDecal('mat_arena_plaque_back', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#252A33', primaryColor: pal.bronze, accentColor: pal.cloak
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('pedestal_plaque_back', backPanel, matPlaqueBack, [L.pedW * 0.38, panelH * 0.72], {
        face: '-z', insideRecess: true, recessDepth: panelRecess, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Fluted corner pilasters on pedestal
    const pilShaftGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.10 * S], [0.085 * S, 0.14 * S],
        [0.075 * S, L.pedH - 0.14 * S], [0.105 * S, L.pedH - 0.09 * S],
        [0.115 * S, L.pedH], [0, L.pedH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilShaftGeo, matMarble);
            pil.position.set(sx * (L.pedW * 0.46), pedBaseY, sz * (L.pedD * 0.46));
            animGroup.add(pil);
        }
    }
    pilShaftGeo.dispose();

    const pedestalCornice = markNamedPart(makeMesh(
        'statue_pedestal_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.36 * S, L.corniceH, L.pedD + 0.36 * S, 0.06 * S, 2, 2.45)),
        matMarble
    ));
    pedestalCornice.position.set(0, pedTopY + L.corniceH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedestalCornice);

    const bronzeFillet = makeMesh(
        'statue_cornice_fillet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.22 * S, 0.08 * S, L.pedD + 0.22 * S, 0.025 * S, 1, 2.5)),
        matBronze
    );
    bronzeFillet.position.set(0, pedTopY - 0.02 * S, 0);
    animGroup.add(bronzeFillet);

    const corniceTopY = pedTopY + L.corniceH - 0.02 * S;
    const statuePlinth = markNamedPart(makeMesh(
        'statue_figure_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.76, L.statuePlinthH, L.pedD * 0.76, 0.04 * S, 2, 2.45)),
        matStoneDark
    ));
    statuePlinth.position.set(0, corniceTopY + L.statuePlinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(statuePlinth);

    // --- 2. Sculpted Ancient Arena Champion Statue ---
    const statueFloorY = corniceTopY + L.statuePlinthH - 0.03 * S;
    const statueGroup = makeGroup('arena_champion_statue_group');
    statueGroup.position.set(0, statueFloorY, 0);
    animGroup.add(statueGroup);

    const legGeoL = makeTaperedTube([
        [0.19 * S, -0.03 * S, 0.14 * S],
        [0.19 * S, L.legH * 0.50, 0.10 * S],
        [0.16 * S, L.legH + 0.06 * S, 0.03 * S]
    ], [0.115 * S, 0.105 * S, 0.135 * S], 10, 10);
    const legGeoR = makeTaperedTube([
        [-0.19 * S, -0.03 * S, -0.10 * S],
        [-0.19 * S, L.legH * 0.50, -0.06 * S],
        [-0.16 * S, L.legH + 0.06 * S, -0.02 * S]
    ], [0.115 * S, 0.105 * S, 0.135 * S], 10, 10);
    statueGroup.add(
        markNamedPart(makeMesh('statue_leg_l', legGeoL, matStatueBody)),
        markNamedPart(makeMesh('statue_leg_r', legGeoR, matStatueBody))
    );
    legGeoL.dispose(); legGeoR.dispose();

    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.36 * S, 0.05 * S, 2, 2.4));
    const greaveGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.132 * S, 0.22 * S], [0.128 * S, 0.42 * S], [0, 0.42 * S]
    ], 10);
    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.12 * S, 0.04 * S, 2, 2.3));
    for (const [sideTag, lx, lz, yaw] of [['l', 0.19 * S, 0.14 * S, 0.16], ['r', -0.19 * S, -0.10 * S, -0.22]]) {
        const boot = makeMesh(`statue_sandal_${sideTag}`, bootGeo, matBronze);
        boot.position.set(lx, 0.06 * S, lz + 0.06 * S);
        boot.rotation.y = yaw;
        const greave = makeMesh(`statue_greave_${sideTag}`, greaveGeo, matBronze);
        greave.position.set(lx, 0.10 * S, lz - 0.01 * S);
        const knee = makeMesh(`statue_kneeguard_${sideTag}`, kneeGeo, matBronze);
        knee.position.set(lx, L.legH * 0.54, lz + 0.09 * S);
        statueGroup.add(boot, greave, knee);
    }
    bootGeo.dispose(); greaveGeo.dispose(); kneeGeo.dispose();

    const hipY = L.legH;
    const pelvis = makeMesh('statue_pelvis_tunic', makeRoundedBox(0.56 * S, 0.28 * S, 0.38 * S, 0.08 * S, 2, 2.35), matStatueBody);
    pelvis.position.set(0, hipY + 0.08 * S, 0);
    statueGroup.add(pelvis);

    // Pteruges skirt lappets around hips
    const lappetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.05 * S, 0.02 * S, 1, 2.4));
    const lappetCount = 8;
    for (let i = 0; i < lappetCount; i++) {
        const ang = (i / lappetCount) * Math.PI * 2;
        const lap = makeMesh(`statue_pteruge_${i + 1}`, lappetGeo, i % 2 === 0 ? matBronze : matCloak);
        lap.position.set(Math.sin(ang) * 0.30 * S, hipY - 0.04 * S, Math.cos(ang) * 0.22 * S);
        lap.rotation.y = ang;
        lap.rotation.x = -0.14;
        statueGroup.add(lap);
    }
    lappetGeo.dispose();

    // Sculpted Lorica Musculata Cuirass
    const torsoBaseY = hipY + 0.14 * S;
    const cuirass = markNamedPart(makeMesh(
        'statue_cuirass_torso',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, L.torsoH, 0.42 * S, 0.11 * S, 2, 2.35, 1.18)),
        matStatueBody
    ));
    cuirass.position.set(0, torsoBaseY + L.torsoH * 0.5, 0);
    statueGroup.add(cuirass);

    const chestPlate = makeMesh(
        'statue_breastplate',
        bakeConvexEdgeHighlight(makeCurvedPatch(0.54 * S, 0.42 * S, 0.055 * S, 0.26, 0.14, { segX: 8, segY: 6, oval: 0.22 })),
        matBronze
    );
    chestPlate.position.set(0, torsoBaseY + L.torsoH * 0.64, 0.22 * S);
    statueGroup.add(chestPlate);

    const waistBelt = makeMesh(
        'statue_cingulum_belt',
        bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.13 * S, 0.45 * S, 0.04 * S, 2, 2.45)),
        matBronze
    );
    waistBelt.position.set(0, torsoBaseY + 0.08 * S, 0);
    const beltGem = makeMesh('statue_belt_emblem', new THREE.SphereGeometry(0.065 * S, 10, 8), matGlow, false);
    beltGem.position.set(0, torsoBaseY + 0.08 * S, 0.23 * S);
    statueGroup.add(waistBelt, beltGem);

    const shoulderY = torsoBaseY + L.torsoH * 0.84;

    // Asymmetric Hero Draped Paludamentum Cloak over left shoulder & back
    const cloakGeo = makeSubdividedSheet(0.68 * S, 1.38 * S, 0.045 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.24,
        curveZ: -0.24 * S, slopeZ: -0.10 * S, wrapCurvX: 1.15, pleatAmp: 0.036 * S, pleatCount: 5, centered: false
    });
    const cloak = markNamedPart(makeMesh('statue_hero_cloak', cloakGeo, matCloak));
    cloak.position.set(0.08 * S, shoulderY + 0.06 * S, -0.22 * S);
    cloak.rotation.y = 0.14;
    statueGroup.add(cloak);
    cloakGeo.dispose();

    const cloakBrooch = makeMesh('statue_cloak_brooch', new THREE.CylinderGeometry(0.075 * S, 0.085 * S, 0.045 * S, 10), matBronze);
    cloakBrooch.rotation.x = Math.PI * 0.5;
    cloakBrooch.position.set(0.28 * S, shoulderY + 0.06 * S, 0.21 * S);
    statueGroup.add(cloakBrooch);

    // Layered Pauldrons
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.28 * S, 0.05 * S, 0.35, 0.28, { segX: 8, segY: 6, oval: 0.28 }));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const paul = makeMesh(`statue_pauldron_${sideTag}`, pauldronGeo, matBronze);
        paul.position.set(sx * (L.shoulderHalfW + 0.03 * S), shoulderY + 0.02 * S, 0);
        paul.rotation.set(0, sx * Math.PI * 0.5, -sx * 0.24);
        statueGroup.add(paul);
    }
    pauldronGeo.dispose();

    // Right Arm (Raised Heroic Gladius Arm)
    const rightArmPts = [
        [-L.shoulderHalfW + 0.04 * S, shoulderY - 0.02 * S, 0.02 * S],
        [-L.shoulderHalfW - 0.18 * S, shoulderY - 0.14 * S, 0.16 * S],
        [-L.shoulderHalfW - 0.12 * S, shoulderY + 0.12 * S, 0.42 * S]
    ];
    const rightArm = markNamedPart(makeMesh(
        'statue_arm_r',
        makeTaperedTube(rightArmPts, [0.11 * S, 0.095 * S, 0.085 * S], 10, 10),
        matStatueBody
    ));
    statueGroup.add(rightArm);

    const handRPos = rightArmPts[2];
    const rightHand = makeMesh('statue_hand_r', makeRoundedBox(0.15 * S, 0.15 * S, 0.17 * S, 0.04 * S, 2, 2.3), matStatueBody);
    rightHand.position.set(handRPos[0], handRPos[1], handRPos[2]);
    statueGroup.add(rightHand);

    // Sculpted Ancient Arena Gladius Sword
    const swordGroup = makeGroup('statue_gladius_group');
    swordGroup.position.set(handRPos[0], handRPos[1], handRPos[2]);
    swordGroup.rotation.set(0.32, -0.18, -0.22);
    statueGroup.add(swordGroup);

    const hiltGeo = makeLatheProfile([
        [0, -0.22 * S], [0.065 * S, -0.20 * S], [0.072 * S, -0.15 * S], [0.042 * S, -0.12 * S],
        [0.045 * S, 0.10 * S], [0.055 * S, 0.12 * S], [0, 0.12 * S]
    ], 10);
    const swordHilt = makeMesh('statue_sword_hilt', hiltGeo, matBronze);
    const swordGuard = makeMesh('statue_sword_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.08 * S, 0.12 * S, 0.025 * S, 2, 2.4)), matBronze);
    swordGuard.position.set(0, 0.13 * S, 0);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(1.06 * S, 0.14 * S, 0.16 * S, 0.045 * S, 0.78));
    const swordBlade = markNamedPart(makeMesh('statue_sword_blade', bladeGeo, matBlade));
    swordBlade.position.set(0, 0.16 * S, 0);
    swordGroup.add(swordHilt, swordGuard, swordBlade);
    hiltGeo.dispose(); bladeGeo.dispose();

    // Left Arm (Shield-Bearing Arm)
    const leftArmPts = [
        [L.shoulderHalfW - 0.04 * S, shoulderY - 0.02 * S, 0.02 * S],
        [L.shoulderHalfW + 0.14 * S, shoulderY - 0.26 * S, 0.10 * S],
        [L.shoulderHalfW + 0.10 * S, shoulderY - 0.22 * S, 0.36 * S]
    ];
    const leftArm = markNamedPart(makeMesh(
        'statue_arm_l',
        makeTaperedTube(leftArmPts, [0.11 * S, 0.095 * S, 0.085 * S], 10, 10),
        matStatueBody
    ));
    statueGroup.add(leftArm);

    // Round Domed Hoplite / Arena Buckler Shield
    const shieldCenter = [leftArmPts[2][0] + 0.06 * S, leftArmPts[2][1] - 0.04 * S, leftArmPts[2][2] + 0.08 * S];
    const shieldGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rShield * 0.92, -0.04 * S], [L.rShield, 0.0],
        [L.rShield * 0.96, 0.04 * S], [L.rShield * 0.65, 0.095 * S], [0, 0.125 * S]
    ], 20);
    shieldGeo.rotateX(Math.PI * 0.5);
    const shieldBody = markNamedPart(makeMesh('statue_arena_shield', shieldGeo, matBronze));
    shieldBody.position.set(shieldCenter[0], shieldCenter[1], shieldCenter[2]);
    statueGroup.add(shieldBody);
    shieldGeo.dispose();

    const shieldBoss = makeMesh('statue_shield_boss', new THREE.SphereGeometry(0.11 * S, 12, 8), matGlow, false);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.set(shieldCenter[0], shieldCenter[1], shieldCenter[2] + 0.115 * S);
    statueGroup.add(shieldBoss);

    const matShieldCrest = makeCanvasDecal('mat_statue_shield_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cloak;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * h * 0.18);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.28 });
    mountSurfaceDecal('statue_shield_emblem', shieldBody, matShieldCrest, [L.rShield * 1.72, L.rShield * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, conformToSurface: 'auto', parent: statueGroup
    });

    // Sculpted Neck, Head & Corinthian Crested Helmet
    const neckY = torsoBaseY + L.torsoH - 0.04 * S;
    const neck = makeMesh('statue_neck', new THREE.CylinderGeometry(0.115 * S, 0.135 * S, 0.22 * S, 10), matStatueBody);
    neck.position.set(0, neckY + 0.08 * S, 0);
    statueGroup.add(neck);

    const headCenterY = neckY + 0.16 * S + L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('statue_head', makeVinylHead(L.headH, 16), matStatueBody));
    headMesh.position.set(0, headCenterY, 0);
    statueGroup.add(headMesh);

    const noseBridge = makeMesh('statue_nose_bridge', makeRoundedBox(0.055 * S, 0.12 * S, 0.07 * S, 0.015 * S, 1, 2.3), matStatueBody);
    noseBridge.position.set(0, headCenterY - 0.02 * S, L.headH * 0.43);
    statueGroup.add(noseBridge);

    const helmetShell = markNamedPart(makeMesh(
        'statue_corinthian_helmet',
        makeHelmetShell(L.headH, {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.10,
            faceOpenHalfWDeg: 48,
            browPeak: 0.03 * S,
            browOverhang: 0.025 * S,
            cheekDropDeg: 20,
            napeFlare: 0.03 * S
        }),
        matBronze
    ));
    helmetShell.position.set(0, headCenterY, 0);
    statueGroup.add(helmetShell);

    const crestHolder = makeMesh(
        'statue_helmet_crest_holder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, 0.26 * S, 0.02 * S, 1, 2.4)),
        matBronze
    );
    crestHolder.position.set(0, headCenterY + L.headH * 0.54, -0.02 * S);
    statueGroup.add(crestHolder);

    const plumePts = [
        [0.24 * S, 0.02 * S],
        [0.16 * S, 0.26 * S],
        [0.0, 0.34 * S],
        [-0.22 * S, 0.28 * S],
        [-0.36 * S, 0.08 * S],
        [-0.38 * S, -0.18 * S],
        [-0.26 * S, -0.20 * S],
        [-0.20 * S, 0.04 * S],
        [-0.04 * S, 0.14 * S],
        [0.14 * S, 0.08 * S]
    ];
    const plumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plumePts, 0.095 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const plumeMesh = markNamedPart(makeMesh('statue_helmet_plume', plumeGeo, matCloak));
    plumeMesh.position.set(0, headCenterY + L.headH * 0.56, 0);
    statueGroup.add(plumeMesh);
    plumeGeo.dispose();

    let statueTopY = statueFloorY + headCenterY + L.headH * 0.56 + 0.35 * S;

    // --- 3. Optional Classical Back Victory Arch (Structure Knob) ---
    if (hasBackArch) {
        const archZ = -L.pedD * 0.32;
        const archHalfW = L.pedW * 0.44;
        const archBaseY = corniceTopY - 0.02 * S;
        const archColH = 2.05 * S;
        const archColGeo = makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.15 * S, 0.12 * S], [0.115 * S, 0.16 * S],
            [0.105 * S, archColH - 0.14 * S], [0.145 * S, archColH - 0.08 * S],
            [0.16 * S, archColH], [0, archColH]
        ], 12);
        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            const col = markNamedPart(makeMesh(`victory_arch_column_${sideTag}`, archColGeo, matMarble));
            col.position.set(sx * archHalfW, archBaseY, archZ);
            animGroup.add(col);
        }
        archColGeo.dispose();

        const archPts = [];
        const archSegs = 14;
        const archSpringY = archBaseY + archColH - 0.04 * S;
        for (let i = 0; i <= archSegs; i++) {
            const a = (i / archSegs) * Math.PI;
            archPts.push([Math.cos(a) * archHalfW, archSpringY + Math.sin(a) * (archHalfW * 0.96), archZ]);
        }
        const archRingGeo = makeTaperedTube(archPts, 0.12 * S, 18, 10, { profile: 'rect', squareness: 0.75 });
        const archRing = markNamedPart(makeMesh('victory_arch_ring', archRingGeo, matMarble));
        animGroup.add(archRing);
        archRingGeo.dispose();

        const archApexY = archSpringY + archHalfW * 0.96;
        const keystone = makeMesh(
            'victory_arch_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.30 * S, 0.04 * S, 2, 2.4, 1.18)),
            matBronze
        );
        keystone.position.set(0, archApexY + 0.02 * S, archZ);
        const keystoneGem = makeMesh('victory_arch_gem', new THREE.SphereGeometry(0.085 * S, 10, 8), matGlow, false);
        keystoneGem.position.set(0, archApexY + 0.02 * S, archZ + 0.14 * S);
        animGroup.add(keystone, keystoneGem);

        statueTopY = Math.max(statueTopY, archApexY + 0.22 * S);
    }

    // --- 4. Optional Twin Eternal Braziers, Ruined Column & Laurel Foliage (Structure Knob) ---
    if (hasBraziersAndRuins) {
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.10 * S], [0.11 * S, 0.18 * S],
            [0.095 * S, 0.56 * S], [0.18 * S, 0.64 * S], [L.rBrazier, 0.78 * S],
            [L.rBrazier * 0.88, 0.84 * S], [L.rBrazier * 0.76, 0.74 * S], [0, 0.72 * S]
        ], 12);
        const emberGeo = new THREE.SphereGeometry(L.rBrazier * 0.66, 10, 8);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0.06 * S], [0.12 * S, 0.16 * S], [0.065 * S, 0.30 * S], [0, 0.42 * S]
        ], 10);

        for (const [sideTag, xRat] of [['l', 0.80], ['r', -0.80]]) {
            const bGroup = makeGroup(`arena_brazier_${sideTag}`);
            const stand = markNamedPart(makeMesh(`brazier_bowl_${sideTag}`, brazierGeo, matBronze));
            const embers = makeMesh(`brazier_embers_${sideTag}`, emberGeo, matGlow, false);
            embers.scale.set(1, 0.45, 1);
            embers.position.set(0, 0.74 * S, 0);
            const flame = makeMesh(`brazier_flame_${sideTag}`, flameGeo, matGlow, false);
            flame.position.set(0, 0.76 * S, 0);
            bGroup.add(stand, embers, flame);
            placeOnPlinth(bGroup, plinthBase, { xRatio: xRat, zRatio: 0.78, margin: 0.12 * S, embed: 0.025 * S });
            animGroup.add(bGroup);
        }
        brazierGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

        // Asymmetric Ruined Fluted Column Stump on rear-right plinth corner
        const stumpH = 0.86 * S;
        const stumpGeo = makeLatheProfile([
            [0, 0], [L.rColumn * 1.24, 0], [L.rColumn * 1.24, 0.12 * S],
            [L.rColumn * 0.96, 0.18 * S], [L.rColumn * 0.92, stumpH], [0, stumpH]
        ], 12);
        const ruinStump = markNamedPart(makeMesh('arena_ruin_column_stump', stumpGeo, matMarble));
        placeOnPlinth(ruinStump, plinthBase, { xRatio: -0.78, zRatio: -0.76, margin: 0.14 * S, embed: 0.03 * S });
        ruinStump.rotation.set(0.03, rand() * 0.5, -0.04);
        animGroup.add(ruinStump);
        stumpGeo.dispose();

        // Fallen mini column drum beside rear-left plinth corner
        const drumGeo = makeLatheProfile([
            [0, 0], [L.rColumn * 0.84, 0], [L.rColumn * 0.86, 0.34 * S], [0, 0.34 * S]
        ], 10);
        drumGeo.rotateZ(Math.PI * 0.5);
        const fallenDrum = makeMesh('arena_fallen_drum', drumGeo, matMarble);
        placeOnPlinth(fallenDrum, plinthBase, { xRatio: 0.76, zRatio: -0.76, margin: 0.14 * S, embed: 0.03 * S });
        fallenDrum.rotation.y = 0.42;
        animGroup.add(fallenDrum);
        drumGeo.dispose();

        // Asymmetric Laurel Bush Clumps on plinth corners
        const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15 });
        const bushL = makeMesh('arena_laurel_bush_l', bushGeo, matFoliage);
        placeOnPlinth(bushL, plinthStep, { xRatio: 0.82, zRatio: -0.68, margin: 0.08 * S, embed: 0.04 * S });
        const bushR = makeMesh('arena_laurel_bush_r', bushGeo, matFoliage);
        bushR.scale.set(0.78, 0.78, 0.78);
        placeOnPlinth(bushR, plinthBase, { xRatio: -0.52, zRatio: -0.82, margin: 0.10 * S, embed: 0.04 * S });
        animGroup.add(bushL, bushR);
        bushGeo.dispose();
    }

    // Subtle stone tie-brackets bridging plinth step to pedestal base corners
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `plinth_tie_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.pedW * 0.54), plinthStepTopY - 0.02 * S, L.pedD * 0.48],
            [sx * (L.pedW * 0.44), pedBaseY + 0.14 * S, L.pedD * 0.44],
            0.045 * S,
            matBronze,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, statueTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthBase, plinthStep, pedestalDado, pedestalCornice], {
        name: 'col_statue_pedestal', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(statueGroup, {
        name: 'col_statue_figure', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}