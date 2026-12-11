// Asset: carved_stone_pulpit | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Octagonal carved stone pulpit with stepped plinth, Gothic recessed reliefs, rear stone steps,
// twin hinged wrought-iron access gates, sliding reliquary drawer, illuminated lectern tome, and optional canopy.

export const meta = {
    id: 'carved_stone_pulpit',
    name: 'Carved Stone Pulpit',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_gate', 'openable_drawer', 'surface_placement', 'light_source'],
    sceneTags: ['pulpit', 'stone', 'cathedral', 'dungeon', 'gothic', 'lectern', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'abbey_sandstone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasBanner: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Limestone Pulpit', values: { colorway: 'cathedral_limestone', accentColor: '', hasCanopy: true, hasBanner: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Abbey Lectern', values: { colorway: 'abbey_sandstone', accentColor: '', hasCanopy: false, hasBanner: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sanctuary Open', values: { colorway: 'cathedral_limestone', accentColor: '#FF9E2C', hasCanopy: true, hasBanner: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Candlelit Crypt Vigil', values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', hasCanopy: true, hasBanner: false, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sandstone Banner Pulpit', values: { colorway: 'abbey_sandstone', accentColor: '#FF9E2C', hasCanopy: false, hasBanner: true, openAmount: 0.6, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['gothic_stone_altar', 'cathedral_oak_pew', 'wrought_iron_candelabra', 'illuminated_lectern_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'abbey_sandstone', 'obsidian_crypt'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasBanner = options.hasBanner !== undefined ? Boolean(options.hasBanner) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasCanopy, hasBanner, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_limestone: {
            stone: '#B6B0A4', stoneTrim: '#888278', iron: '#3A414A', brass: '#D4A24C',
            cloth: '#8F2636', wood: '#6E4726', wax: '#F5EBD6', glass: '#B5DFF5', glow: '#FF9E2C'
        },
        abbey_sandstone: {
            stone: '#C9B08A', stoneTrim: '#9B825E', iron: '#433D39', brass: '#CFA044',
            cloth: '#2C5C8A', wood: '#7D5330', wax: '#F7EFE0', glass: '#CBE6F5', glow: '#FF9E2C'
        },
        obsidian_crypt: {
            stone: '#525964', stoneTrim: '#393F48', iron: '#252A32', brass: '#B8C4D0',
            cloth: '#502B63', wood: '#3F2E24', wax: '#DAE3EC', glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cosOct = Math.cos(Math.PI / 8);
    const sinOct = Math.sin(Math.PI / 8);
    const L = strictLayout({
        S,
        rBase: 0.78 * S,
        plinthH: 0.12 * S,
        deckY: 0.54 * S,
        deckThick: 0.08 * S,
        deckTopY: 0.62 * S,
        rDeck: 0.68 * S,
        rParapet: 0.62 * S,
        apParapet: 0.62 * cosOct * S,
        faceW: 2 * 0.62 * sinOct * S,
        parapetH: 0.94 * S,
        parapetTopY: 1.56 * S,
        wallD: 0.085 * S,
        rCol: 0.038 * S,
        stairTopW: 0.54 * S,
        stairStepD: 0.21 * S,
        stairEndZ: -1.16 * S,
        gateH: 0.78 * S,
        gateW: 0.21 * S,
        gateHingeX: 0.225 * S,
        gateOpenRad: (96 * Math.PI) / 180,
        drawerW: 0.28 * S,
        drawerH: 0.14 * S,
        drawerD: 0.26 * S,
        drawerY: 0.34 * S,
        drawerStroke: 0.20 * S,
        canopyBaseY: 2.58 * S,
        rCanopy: 0.70 * S,
        hasCanopy,
        hasBanner
    });

    const matStone = makeMat('mat_pulpit_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneTrim = makeMat('mat_pulpit_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_pulpit_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_pulpit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_pulpit_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_pulpit_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matWax = makeMat('mat_pulpit_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.02
    });
    const matGlass = makeMat('mat_pulpit_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_pulpit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const tomeDecalMat = makeCanvasDecal('mat_pulpit_tome_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5E7C8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(92, 64, 38, 0.22)';
        ctx.fillRect(w * 0.485, 0, w * 0.03, h);
        ctx.strokeStyle = '#9E7334';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w * 0.45 - 24, h - 36);
        ctx.strokeRect(w * 0.53 + 6, 18, w * 0.45 - 24, h - 36);
        ctx.fillStyle = '#9E2A2B';
        ctx.fillRect(32, 34, 58, 62);
        ctx.fillStyle = '#F5D576';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V', 61, 66, 50);
        ctx.fillStyle = '#3B2B1E';
        for (let i = 0; i < 9; i++) {
            const ly = 44 + i * 24;
            const lx = i < 3 ? 102 : 34;
            const lw = i < 3 ? w * 0.45 - 120 : w * 0.45 - 52;
            ctx.fillRect(lx, ly, lw, 6);
        }
        ctx.fillStyle = '#9E2A2B';
        ctx.font = 'bold 20px serif';
        ctx.textAlign = 'left';
        ctx.fillText('LUX VERITATIS', w * 0.56, 56, w * 0.38);
        ctx.fillStyle = '#3B2B1E';
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(w * 0.56, 80 + i * 24, w * 0.36 - (i === 7 ? 48 : 0), 6);
        }
    }, { width: 512, height: 320, roughness: 0.78, metalness: 0.02, transparent: false });

    const crestDecalMat = makeCanvasDecal('mat_pulpit_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD63';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 22);
        ctx.lineTo(w * 0.84, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.72);
        ctx.lineTo(w * 0.5, h - 22);
        ctx.lineTo(w * 0.22, h * 0.72);
        ctx.lineTo(w * 0.16, h * 0.22);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#F2CE74';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2CE74';
        ctx.lineWidth = 8;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.46 + Math.sin(a) * w * 0.18);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.46 + Math.sin(a) * w * 0.29);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF4D4';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ANNO DOMINI', w * 0.5, h * 0.82, w * 0.62);
    }, { width: 256, height: 320, roughness: 0.42, metalness: 0.35, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pulpit_stone) matByName.mat_pulpit_stone.color.set(p.stone);
        if (matByName.mat_pulpit_stone_trim) matByName.mat_pulpit_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_pulpit_iron) matByName.mat_pulpit_iron.color.set(p.iron);
        if (matByName.mat_pulpit_brass) matByName.mat_pulpit_brass.color.set(p.brass);
        if (matByName.mat_pulpit_cloth) matByName.mat_pulpit_cloth.color.set(p.cloth);
        if (matByName.mat_pulpit_wood) matByName.mat_pulpit_wood.color.set(p.wood);
        if (matByName.mat_pulpit_wax) matByName.mat_pulpit_wax.color.set(p.wax);
        if (matByName.mat_pulpit_glass) matByName.mat_pulpit_glass.color.set(p.glass);
        if (matByName.mat_pulpit_glow) {
            matByName.mat_pulpit_glow.color.set(g);
            setDayEmissive(matByName.mat_pulpit_glow, g, 0.35);
            setNightEmissive(matByName.mat_pulpit_glow, g, 1.65);
        }
    });

    const bodyGroup = makeGroup('pulpit_body_group');
    animGroup.add(bodyGroup);

    // 1. Stepped Octagonal Stone Plinth, Chalice Pedestal & Speaker Deck
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.plinthH * 0.65], [L.rBase - 0.03 * S, L.plinthH],
        [L.rBase - 0.10 * S, L.plinthH], [L.rBase - 0.10 * S, L.plinthH + 0.07 * S],
        [L.rBase - 0.14 * S, L.plinthH + 0.095 * S], [0, L.plinthH + 0.095 * S]
    ], 8, null, 32);
    const plinthMesh = markNamedPart(makeMesh('pulpit_plinth_base', bakeConvexEdgeHighlight(plinthGeo), matStoneTrim));
    plinthMesh.rotation.y = Math.PI / 8;
    bodyGroup.add(plinthMesh);

    const pedestalGeo = makeLatheProfile([
        [0, L.plinthH + 0.08 * S], [0.46 * S, L.plinthH + 0.08 * S],
        [0.44 * S, L.plinthH + 0.13 * S], [0.38 * S, L.plinthH + 0.18 * S],
        [0.36 * S, L.deckY - 0.12 * S], [0.48 * S, L.deckY - 0.05 * S],
        [L.rDeck - 0.04 * S, L.deckY], [0, L.deckY]
    ], 8, null, 32);
    const pedestalMesh = markNamedPart(makeMesh('pulpit_pedestal_column', bakeConvexEdgeHighlight(pedestalGeo), matStone));
    pedestalMesh.rotation.y = Math.PI / 8;
    bodyGroup.add(pedestalMesh);

    const deckGeo = makeLatheProfile([
        [0, L.deckY - 0.01 * S], [L.rDeck - 0.02 * S, L.deckY - 0.01 * S],
        [L.rDeck, L.deckY + 0.02 * S], [L.rDeck, L.deckTopY - 0.015 * S],
        [L.rDeck - 0.018 * S, L.deckTopY], [0, L.deckTopY]
    ], 8, null, 32);
    const deckMesh = markNamedPart(makeMesh('pulpit_speaker_deck', bakeConvexEdgeHighlight(deckGeo), matStoneTrim));
    deckMesh.rotation.y = Math.PI / 8;
    bodyGroup.add(deckMesh);

    // 2. Carved Octagonal Parapet Panels (7 Walls, Open -Z Rear Entrance at k=4)
    const archPts = [
        [-0.12 * S, -0.34 * S], [0.12 * S, -0.34 * S], [0.12 * S, 0.10 * S],
        [0.085 * S, 0.24 * S], [0, 0.34 * S], [-0.085 * S, 0.24 * S], [-0.12 * S, 0.10 * S]
    ];
    const archHole = [
        [-0.082 * S, -0.30 * S], [0.082 * S, -0.30 * S], [0.082 * S, 0.09 * S],
        [0.055 * S, 0.20 * S], [0, 0.28 * S], [-0.055 * S, 0.20 * S], [-0.082 * S, 0.09 * S]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.018 * S, 0.005 * S, {
        axis: 'z', holes: [archHole], bevelSegments: 2
    }));

    let frontPanelMesh = null;
    for (let k = 0; k < 8; k++) {
        if (k === 4) continue;
        const ang = (k * Math.PI) / 4;
        const px = Math.sin(ang) * L.apParapet;
        const pz = Math.cos(ang) * L.apParapet;
        const panelY = L.deckTopY + L.parapetH * 0.5;
        const panelW = L.faceW - 0.016 * S;
        const panelMesh = markNamedPart(makeMesh(
            `pulpit_parapet_panel_${k}`,
            makeRecessedPanel(panelW, L.parapetH - 0.03 * S, L.wallD, 0.048 * S, 0.028 * S, 0.008 * S, { face: '+z' }),
            matStone
        ));
        panelMesh.position.set(px, panelY, pz);
        panelMesh.rotation.y = ang;
        bodyGroup.add(panelMesh);
        if (k === 0) frontPanelMesh = panelMesh;

        const corniceCap = makeMesh(
            `pulpit_cornice_cap_${k}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.faceW + 0.02 * S, 0.058 * S, L.wallD + 0.055 * S, 0.012 * S, 2, 2.4)),
            matStoneTrim
        );
        corniceCap.position.set(px, L.parapetTopY + 0.018 * S, pz);
        corniceCap.rotation.y = ang;
        bodyGroup.add(corniceCap);

        if (k !== 3 && k !== 5) {
            const archMesh = makeMesh(`pulpit_lancet_arch_${k}`, archGeo, matStoneTrim);
            const rArch = L.apParapet + L.wallD * 0.5 - 0.016 * S;
            archMesh.position.set(Math.sin(ang) * rArch, panelY, Math.cos(ang) * rArch);
            archMesh.rotation.y = ang;
            bodyGroup.add(archMesh);

            const bossMesh = makeMesh(
                `pulpit_rosette_boss_${k}`,
                makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)),
                matBrass
            );
            const rBoss = L.apParapet + L.wallD * 0.5 - 0.014 * S;
            bossMesh.position.set(Math.sin(ang) * rBoss, panelY + 0.12 * S, Math.cos(ang) * rBoss);
            bossMesh.rotation.y = ang;
            bodyGroup.add(bossMesh);
        }
    }
    archGeo.dispose();

    // 3. Fluted Corner Colonnettes (8 Vertices)
    const colGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.32, 0], [L.rCol * 1.32, 0.055 * S], [L.rCol * 1.05, 0.095 * S],
        [L.rCol * 0.88, 0.14 * S], [L.rCol * 0.84, L.parapetH - 0.10 * S],
        [L.rCol * 1.18, L.parapetH - 0.04 * S], [L.rCol * 1.36, L.parapetH + 0.02 * S],
        [0, L.parapetH + 0.02 * S]
    ], 8, null, 34);
    for (let k = 0; k < 8; k++) {
        const ang = ((k + 0.5) * Math.PI) / 4;
        const cx = Math.sin(ang) * L.rParapet;
        const cz = Math.cos(ang) * L.rParapet;
        const colMesh = makeMesh(`pulpit_corner_colonnette_${k}`, colGeo, matStoneTrim);
        colMesh.position.set(cx, L.deckTopY - 0.01 * S, cz);
        colMesh.rotation.y = ang;
        bodyGroup.add(colMesh);
    }
    colGeo.dispose();

    // 4. Rear Stone Staircase & Cheek Stringers (-Z Face, Non-Overlapping Stepped Widths)
    const stairsGroup = makeGroup('pulpit_stairs_group');
    animGroup.add(stairsGroup);
    const stepSpecs = [
        { idx: 1, y0: 0, h: 0.18 * S, zC: -1.04 * S, d: 0.24 * S, w: L.stairTopW + 0.04 * S },
        { idx: 2, y0: 0.18 * S, h: 0.18 * S, zC: -0.85 * S, d: 0.23 * S, w: L.stairTopW + 0.02 * S },
        { idx: 3, y0: 0.36 * S, h: 0.18 * S, zC: -0.66 * S, d: 0.24 * S, w: L.stairTopW }
    ];
    for (const st of stepSpecs) {
        const stepMesh = markNamedPart(makeMesh(
            `pulpit_stair_step_${st.idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(st.w, st.h + 0.012 * S, st.d, 0.012 * S, 2, 2.5)),
            matStone
        ));
        stepMesh.position.set(0, st.y0 + st.h * 0.5, st.zC);
        stairsGroup.add(stepMesh);
    }

    const cheekPts = [
        [-1.16 * S, 0], [-0.54 * S, 0], [-0.54 * S, L.deckTopY + 0.04 * S],
        [-0.76 * S, L.deckTopY - 0.04 * S], [-1.16 * S, 0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.072 * S, 0.010 * S, {
        axis: 'x', bevelSegments: 2
    }));
    const newelGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.08 * S], [0.036 * S, 0.12 * S],
        [0.036 * S, 0.68 * S], [0.050 * S, 0.72 * S], [0.028 * S, 0.78 * S], [0, 0.80 * S]
    ], 8, null, 34);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekX = sgn * (L.stairTopW * 0.5 + 0.056 * S);
        const cheekMesh = makeMesh(`pulpit_stair_cheek_${tag}`, cheekGeo, matStoneTrim);
        cheekMesh.position.set(cheekX, 0, 0);
        stairsGroup.add(cheekMesh);

        const newelMesh = makeMesh(`pulpit_stair_newel_${tag}`, newelGeo, matStoneTrim);
        newelMesh.position.set(cheekX, 0, -1.12 * S);
        stairsGroup.add(newelMesh);

        makeStrutBetween(
            `pulpit_stair_handrail_${tag}`,
            [cheekX, 0.68 * S, -1.12 * S],
            [cheekX, L.deckTopY + 0.56 * S, -L.apParapet - 0.02 * S],
            0.018 * S, matIron, { parent: stairsGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            `pulpit_stair_baluster_${tag}`,
            [cheekX, 0.36 * S, -0.84 * S],
            [cheekX, 0.90 * S, -0.84 * S],
            0.013 * S, matIron, { parent: stairsGroup, embed: 0.015 * S }
        );
    }
    cheekGeo.dispose();
    newelGeo.dispose();

    // 5. Articulated Twin Rear Wrought-Iron & Oak Access Gates (door_l_pivot / door_r_pivot, Outward -Z Swing)
    const gateOffsets = {};
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingePos = [sgn * L.gateHingeX, L.deckTopY + 0.03 * S, -L.apParapet - 0.012 * S];
        const limitsY = sgn > 0 ? [0, 100] : [-100, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, hingePos, {
            role: 'access_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, {
            rot: [0, sgn * openAmount * L.gateOpenRad, 0]
        });
        gateOffsets[tag] = doorOff;

        const leafDir = -sgn;
        const stileOuter = makeMesh(
            `pulpit_gate_stile_outer_${tag}`,
            makeRoundedBox(0.026 * S, L.gateH, 0.028 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        stileOuter.position.set(leafDir * 0.014 * S, L.gateH * 0.5, 0);
        const stileInner = makeMesh(
            `pulpit_gate_stile_inner_${tag}`,
            makeRoundedBox(0.024 * S, L.gateH - 0.02 * S, 0.026 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        stileInner.position.set(leafDir * (L.gateW - 0.012 * S), L.gateH * 0.5, 0);
        const railTop = makeMesh(
            `pulpit_gate_rail_top_${tag}`,
            makeRoundedBox(L.gateW, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        railTop.position.set(leafDir * L.gateW * 0.5, L.gateH - 0.04 * S, 0);
        const railBot = makeMesh(
            `pulpit_gate_rail_bot_${tag}`,
            makeRoundedBox(L.gateW, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        railBot.position.set(leafDir * L.gateW * 0.5, 0.05 * S, 0);
        const midBar = makeMesh(
            `pulpit_gate_bar_mid_${tag}`,
            makeRoundedBox(0.016 * S, L.gateH - 0.08 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matIron
        );
        midBar.position.set(leafDir * L.gateW * 0.5, L.gateH * 0.5, 0);
        const latchKnob = makeMesh(
            `pulpit_gate_latch_${tag}`,
            new THREE.SphereGeometry(0.018 * S, 8, 6),
            matBrass
        );
        latchKnob.position.set(leafDir * (L.gateW - 0.025 * S), L.gateH * 0.54, -0.022 * S);
        doorOff.add(stileOuter, stileInner, railTop, railBot, midBar, latchKnob);
    }

    // 6. Articulated Front Pedestal Reliquary Drawer (drawer_reliquary_pivot, Prismatic Slide +Z)
    const relHousing = makeMesh(
        'pulpit_reliquary_housing',
        makeRecessedPanel(L.drawerW + 0.06 * S, L.drawerH + 0.06 * S, 0.14 * S, 0.026 * S, 0.11 * S, 0.008 * S, { face: '+z' }),
        matStoneTrim
    );
    relHousing.position.set(0, L.drawerY, 0.38 * S);
    bodyGroup.add(relHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reliquary_pivot', animGroup, [0, L.drawerY, 0.44 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_reliquary_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });
    const drawerBox = markNamedPart(makeMesh(
        'pulpit_reliquary_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'pulpit_reliquary_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matStone
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh(
        'pulpit_reliquary_ring_pull',
        new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    const drawerVelvet = makeMesh(
        'pulpit_reliquary_lining',
        makeRoundedBox(L.drawerW - 0.048 * S, 0.012 * S, L.drawerD - 0.048 * S, 0.003 * S, 1, 2.5),
        matCloth
    );
    drawerVelvet.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    const relicScroll = makeMesh(
        'pulpit_reliquary_scroll',
        makeLatheProfile([[0, -0.08 * S], [0.022 * S, -0.08 * S], [0.020 * S, 0.08 * S], [0, 0.08 * S]], 10),
        matWax
    );
    relicScroll.rotation.z = Math.PI * 0.5;
    relicScroll.rotation.y = 0.14;
    relicScroll.position.set(0, -L.drawerH * 0.18, -L.drawerD * 0.52);
    const relicSeal = makeMesh('pulpit_reliquary_seal', new THREE.OctahedronGeometry(0.018 * S, 0), matGlow, false);
    relicSeal.position.set(0, -L.drawerH * 0.16, -L.drawerD * 0.49);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerVelvet, relicScroll, relicSeal);

    // 7. Front Lectern Bookrest & Illuminated Manuscript Tome (+Z Cornice)
    const lecternBaseY = L.parapetTopY + 0.044 * S;
    const lecternZ = L.apParapet - 0.015 * S;
    const lecternStemGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.056 * S, 0.03 * S], [0.028 * S, 0.08 * S],
        [0.044 * S, 0.12 * S], [0.026 * S, 0.15 * S], [0.062 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    const lecternStem = markNamedPart(makeMesh('pulpit_lectern_stem', lecternStemGeo, matBrass));
    lecternStem.position.set(0, lecternBaseY, lecternZ);
    bodyGroup.add(lecternStem);
    lecternStemGeo.dispose();

    const lecternGroup = makeGroup('pulpit_lectern_tilt_group');
    lecternGroup.position.set(0, lecternBaseY + 0.18 * S, lecternZ);
    lecternGroup.rotation.x = -0.44;
    bodyGroup.add(lecternGroup);

    const bookrestBoard = markNamedPart(makeMesh(
        'pulpit_lectern_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.028 * S, 0.34 * S, 0.008 * S, 2, 2.5)),
        matWood
    ));
    const bookrestLip = makeMesh(
        'pulpit_lectern_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    bookrestLip.position.set(0, 0.024 * S, -0.155 * S);
    const tomeCover = makeMesh(
        'pulpit_tome_cover',
        makeRoundedBox(0.36 * S, 0.016 * S, 0.25 * S, 0.004 * S, 1, 2.5),
        matCloth
    );
    tomeCover.position.set(0, 0.022 * S, 0.008 * S);
    const tomePages = markNamedPart(makeMesh(
        'pulpit_tome_pages',
        makeRoundedBox(0.33 * S, 0.024 * S, 0.22 * S, 0.005 * S, 2, 2.5),
        matWax
    ));
    tomePages.position.set(0, 0.038 * S, 0.008 * S);
    const bookmarkRibbon = makeMesh(
        'pulpit_tome_ribbon',
        makeRoundedBox(0.022 * S, 0.006 * S, 0.26 * S, 0.002 * S, 1, 2.5),
        matBrass
    );
    bookmarkRibbon.position.set(0.03 * S, 0.052 * S, -0.01 * S);
    lecternGroup.add(bookrestBoard, bookrestLip, tomeCover, tomePages, bookmarkRibbon);

    mountSurfaceDecal('pulpit_tome_script_decal', tomePages, tomeDecalMat, [0.30 * S, 0.19 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lecternGroup
    });

    // 8. Optional Front Velvet Antependium Banner OR Carved Stone Front Plaque (Structure Knob: hasBanner)
    if (hasBanner) {
        const rodZ = L.apParapet + L.wallD * 0.5 + 0.032 * S;
        const rodY = L.parapetTopY - 0.04 * S;
        const bannerRod = markNamedPart(makeMesh(
            'pulpit_banner_rod',
            makeLatheProfile([[0, -0.22 * S], [0.012 * S, -0.22 * S], [0.012 * S, 0.22 * S], [0, 0.22 * S]], 8),
            matBrass
        ));
        bannerRod.rotation.z = Math.PI * 0.5;
        bannerRod.position.set(0, rodY, rodZ);
        bodyGroup.add(bannerRod);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `pulpit_banner_bracket_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.18 * S, rodY, L.apParapet + L.wallD * 0.5 - 0.01 * S],
                [sgn * 0.18 * S, rodY, rodZ],
                0.009 * S, matBrass, { parent: bodyGroup, embed: 0.008 * S }
            );
            const finBall = makeMesh(`pulpit_banner_finial_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.020 * S, 8, 6), matBrass);
            finBall.position.set(sgn * 0.23 * S, rodY, rodZ);
            bodyGroup.add(finBall);
        }
        const bannerCloth = markNamedPart(makeMesh(
            'pulpit_antependium_banner',
            makeSubdividedSheet(0.34 * S, 0.68 * S, 0.016 * S, {
                segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
                curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
            }),
            matCloth
        ));
        bannerCloth.position.set(0, rodY - 0.008 * S, rodZ + 0.004 * S);
        bodyGroup.add(bannerCloth);

        const bannerFringe = makeMesh(
            'pulpit_banner_fringe',
            makeRoundedBox(0.30 * S, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        bannerFringe.position.set(0, rodY - 0.69 * S, rodZ + 0.014 * S);
        bodyGroup.add(bannerFringe);

        mountSurfaceDecal('pulpit_banner_crest_decal', bannerCloth, crestDecalMat, [0.22 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.006, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: bodyGroup
        });
    } else if (frontPanelMesh) {
        const plaqueFrame = markNamedPart(makeMesh(
            'pulpit_front_stone_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.024 * S, 0.006 * S, 2, 2.5)),
            matStoneTrim
        ));
        mountOnBounds(plaqueFrame, frontPanelMesh, '+z', 0.004 * S, [0, 0.02 * S, 0], bodyGroup);
        mountSurfaceDecal('pulpit_plaque_crest_decal', plaqueFrame, crestDecalMat, [0.20 * S, 0.25 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyGroup
        });
    }

    // 9. Twin Wrought-Iron & Brass Candle Sconces (Front-Diagonal Piers)
    const candleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.024 * S, 0.14 * S], [0.018 * S, 0.155 * S], [0, 0.155 * S]
    ], 10);
    const dripGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.056 * S, 0.024 * S], [0.046 * S, 0.028 * S], [0, 0.014 * S]
    ], 10);
    const flameGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.014 * S, 0.016 * S], [0.010 * S, 0.040 * S], [0, 0.062 * S]
    ], 6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ang = sgn * (Math.PI * 0.375);
        const sx = Math.sin(ang) * (L.rParapet + 0.02 * S);
        const sz = Math.cos(ang) * (L.rParapet + 0.02 * S);
        const armEndX = Math.sin(ang) * (L.rParapet + 0.12 * S);
        const armEndZ = Math.cos(ang) * (L.rParapet + 0.12 * S);
        const sconceArm = makeMesh(
            `pulpit_sconce_arm_${tag}`,
            makeTaperedTube([
                [sx, L.parapetTopY - 0.12 * S, sz],
                [armEndX * 0.98, L.parapetTopY - 0.06 * S, armEndZ * 0.98],
                [armEndX, L.parapetTopY + 0.06 * S, armEndZ]
            ], [0.014 * S, 0.011 * S, 0.010 * S], 10, 6),
            matIron
        );
        const dripDish = makeMesh(`pulpit_sconce_dish_${tag}`, dripGeo, matBrass);
        dripDish.position.set(armEndX, L.parapetTopY + 0.055 * S, armEndZ);
        const candle = markNamedPart(makeMesh(`pulpit_sconce_candle_${tag}`, candleGeo, matWax));
        candle.position.set(armEndX, L.parapetTopY + 0.070 * S, armEndZ);
        candle.rotation.z = (rand() - 0.5) * 0.05;
        const flame = makeMesh(`pulpit_sconce_flame_${tag}`, flameGeo, matGlow, false);
        flame.position.set(armEndX, L.parapetTopY + 0.222 * S, armEndZ);
        bodyGroup.add(sconceArm, dripDish, candle, flame);
    }
    candleGeo.dispose();
    dripGeo.dispose();
    flameGeo.dispose();

    // 10. Optional Carved Stone Sounding-Board Canopy & Hanging Sanctuary Lantern (Structure Knob: hasCanopy)
    let canopyGroup = null;
    if (hasCanopy) {
        canopyGroup = makeGroup('pulpit_canopy_group');
        animGroup.add(canopyGroup);

        const canopyColGeo = makeLatheProfile([
            [0, 0], [0.054 * S, 0], [0.054 * S, 0.06 * S], [0.040 * S, 0.10 * S],
            [0.036 * S, L.canopyBaseY - L.parapetTopY - 0.08 * S],
            [0.058 * S, L.canopyBaseY - L.parapetTopY + 0.02 * S],
            [0, L.canopyBaseY - L.parapetTopY + 0.02 * S]
        ], 8, null, 34);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ang = sgn * (Math.PI * 0.625);
            const cx = Math.sin(ang) * L.rParapet;
            const cz = Math.cos(ang) * L.rParapet;
            const col = markNamedPart(makeMesh(`pulpit_canopy_pillar_${tag}`, canopyColGeo, matStoneTrim));
            col.position.set(cx, L.parapetTopY - 0.01 * S, cz);
            col.rotation.y = ang;
            canopyGroup.add(col);

            makeStrutBetween(
                `pulpit_canopy_brace_${tag}`,
                [cx, L.canopyBaseY - 0.24 * S, cz],
                [cx * 0.55, L.canopyBaseY + 0.02 * S, cz * 0.35],
                0.024 * S, matStoneTrim, { parent: canopyGroup, embed: 0.02 * S }
            );
        }
        canopyColGeo.dispose();

        const hoodGeo = makeLatheProfile([
            [0, L.canopyBaseY], [L.rCanopy * 0.92, L.canopyBaseY],
            [L.rCanopy, L.canopyBaseY + 0.05 * S], [L.rCanopy, L.canopyBaseY + 0.12 * S],
            [L.rCanopy * 0.88, L.canopyBaseY + 0.16 * S], [L.rCanopy * 0.62, L.canopyBaseY + 0.26 * S],
            [L.rCanopy * 0.26, L.canopyBaseY + 0.36 * S], [0.075 * S, L.canopyBaseY + 0.44 * S],
            [0, L.canopyBaseY + 0.45 * S]
        ], 8, null, 32);
        const hoodMesh = markNamedPart(makeMesh('pulpit_canopy_hood', bakeConvexEdgeHighlight(hoodGeo), matStone));
        hoodMesh.rotation.y = Math.PI / 8;
        canopyGroup.add(hoodMesh);
        hoodGeo.dispose();

        const spireGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.036 * S, 0.08 * S], [0.048 * S, 0.14 * S],
            [0.018 * S, 0.28 * S], [0, 0.34 * S]
        ], 8);
        const spireMesh = markNamedPart(makeMesh('pulpit_canopy_spire', spireGeo, matBrass));
        spireMesh.position.set(0, L.canopyBaseY + 0.43 * S, 0);
        canopyGroup.add(spireMesh);
        spireGeo.dispose();

        // Hanging Sanctuary Pendant Lantern beneath Canopy Center (ergonomic headroom above 1.75m speaker)
        makeStrutBetween('pulpit_lantern_chain', [0, L.canopyBaseY + 0.02 * S, 0], [0, L.canopyBaseY - 0.08 * S, 0], 0.008 * S, matIron, { parent: canopyGroup, embed: 0.01 * S });
        const lanternCap = makeMesh('pulpit_lantern_cap', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.022 * S, 0.048 * S], [0, 0.052 * S]], 6), matBrass);
        lanternCap.position.set(0, L.canopyBaseY - 0.12 * S, 0);
        const lanternGlass = makeMesh('pulpit_lantern_glass', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.058 * S, 0.10 * S], [0, 0.10 * S]], 6), matGlass, false);
        lanternGlass.position.set(0, L.canopyBaseY - 0.22 * S, 0);
        const lanternCore = makeMesh('pulpit_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), matGlow, false);
        lanternCore.position.set(0, L.canopyBaseY - 0.17 * S, 0);
        const lanternBase = makeMesh('pulpit_lantern_base', makeLatheProfile([[0, -0.024 * S], [0.058 * S, 0], [0, 0.010 * S]], 6), matBrass);
        lanternBase.position.set(0, L.canopyBaseY - 0.22 * S, 0);
        canopyGroup.add(lanternCap, lanternGlass, lanternCore, lanternBase);
    }

    // 11. Sockets & Analytical Colliders
    addSocket('top_stack', lecternGroup, [0, 0.055 * S, 0.008 * S], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [L.apParapet, L.parapetTopY + 0.048 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [-L.apParapet, L.parapetTopY + 0.048 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(bodyGroup, { name: 'col_pulpit_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stairsGroup, { name: 'col_pulpit_stairs', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (canopyGroup) {
        addAutoCollider(canopyGroup, { name: 'col_pulpit_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}