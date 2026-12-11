// Asset: dwarven_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m Grid-Locked Span

export const meta = {
    id: 'dwarven_bridge',
    name: 'Dwarven Stone Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'dwarven', 'stone', 'arch', 'fantasy', 'modular', 'runes', 'forge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhills_granite', options: ['ironhills_granite', 'obsidian_forge', 'gilded_khazad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.10 },
        merlonCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ironhills Granite Span',
            values: { colorway: 'ironhills_granite', accentColor: '', archHeight: 1.25, merlonCount: 3, hasBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ruin Crossing',
            values: { colorway: 'ironhills_granite', accentColor: '', archHeight: 0.85, merlonCount: 2, hasBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Khazad Grand Viaduct',
            values: { colorway: 'gilded_khazad', accentColor: '', archHeight: 1.65, merlonCount: 4, hasBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Forge Watch',
            values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', archHeight: 1.35, merlonCount: 3, hasBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unlit Royal Causeway',
            values: { colorway: 'gilded_khazad', accentColor: '#00E5FF', archHeight: 1.15, merlonCount: 4, hasBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['dwarven_gatehouse_arch', 'dwarven_forge_brazier', 'dwarven_minecart_rail', 'dwarven_runestone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhills_granite', 'obsidian_forge', 'gilded_khazad'], 'ironhills_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.65, 1.25);
    const merlonCount = clampInt(options.merlonCount, 2, 4, 3);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, merlonCount, hasBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ironhills_granite: {
            stoneMain: '#767E8A',
            stoneDark: '#4D545F',
            stoneFlag: '#8B939F',
            bronze: '#C99642',
            iron: '#3A414A',
            glow: '#FF9E2C'
        },
        obsidian_forge: {
            stoneMain: '#474D58',
            stoneDark: '#2E333B',
            stoneFlag: '#59616E',
            bronze: '#B87638',
            iron: '#282D34',
            glow: '#FF6B2B'
        },
        gilded_khazad: {
            stoneMain: '#8A867B',
            stoneDark: '#5E5B52',
            stoneFlag: '#A29C8E',
            bronze: '#D4A24C',
            iron: '#454A54',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironhills_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckThickVal = 0.34;
    const deckTopVal = archHeight + deckThickVal;
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.8,
        parapetW: 0.64,
        curbW: 0.28,
        curbH: 0.14,
        archH: archHeight,
        deckThick: deckThickVal,
        deckTopY: deckTopVal,
        deckBotY: archHeight,
        parapetH: 0.54,
        merlonH: 0.92,
        merlonW: 0.52,
        merlonD: 0.56
    });

    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matStoneMain = makeMat('mat_dwarf_stone_main', 'stone_mineral', {
        color: pal.stoneMain,
        roughness: 0.88,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherMode
    });
    const matStoneDark = makeMat('mat_dwarf_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.91,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherMode
    });
    const matStoneFlag = makeMat('mat_dwarf_flagstone', 'primary_surface', {
        color: pal.stoneFlag,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherMode
    });
    const matBronze = makeMat('mat_dwarf_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_dwarf_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlow = makeMat('mat_dwarf_forge_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_dwarf_rune_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.stoneDark;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.stoneFlag;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx.stroke();

        // Angular dwarven octagonal star
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.028;
        for (let k = 0; k < 2; k++) {
            const rot = k * (Math.PI / 4);
            const rOct = w * 0.28;
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                const a = rot + i * (Math.PI / 2);
                const px = cx + Math.cos(a) * rOct;
                const py = cy + Math.sin(a) * rOct;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Central dwarven anvil-diamond sigil
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.13);
        ctx.lineTo(cx + w * 0.10, cy);
        ctx.lineTo(cx, cy + w * 0.13);
        ctx.lineTo(cx - w * 0.10, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.46,
        metalness: 0.32,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhills_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dwarf_stone_main) matByName.mat_dwarf_stone_main.color.set(p.stoneMain);
        if (matByName.mat_dwarf_stone_dark) matByName.mat_dwarf_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_dwarf_flagstone) matByName.mat_dwarf_flagstone.color.set(p.stoneFlag);
        if (matByName.mat_dwarf_bronze) matByName.mat_dwarf_bronze.color.set(p.bronze);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_forge_glow) {
            matByName.mat_dwarf_forge_glow.color.set(g);
            setDayEmissive(matByName.mat_dwarf_forge_glow, g, 0.30);
            setNightEmissive(matByName.mat_dwarf_forge_glow, g, 1.60);
        }
        if (matByName.mat_dwarf_rune_medallion) {
            setDayEmissive(matByName.mat_dwarf_rune_medallion, g, 0.08);
            setNightEmissive(matByName.mat_dwarf_rune_medallion, g, 0.45);
        }
    });

    // ---- 1. PRIMARY MASSING: Sculpted Dwarven Angular Arch Vault & Facades ----
    const vaultPts = [
        [-2.96, 0],
        [-2.06, 0],
        [-2.06, L.archH * 0.40],
        [-1.58, L.archH * 0.78],
        [-0.78, L.archH * 0.96],
        [0.78, L.archH * 0.96],
        [1.58, L.archH * 0.78],
        [2.06, L.archH * 0.40],
        [2.06, 0],
        [2.96, 0],
        [2.96, L.deckBotY + 0.06],
        [-2.96, L.deckBotY + 0.06]
    ];
    const vaultGeo = makeBeveledExtrude(vaultPts, L.roadW - 0.12, 0.015, {
        axis: 'x',
        bevelSegments: 1,
        smoothBevel: false
    });
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', vaultGeo, matStoneDark));
    archVault.position.set(0, 0, 0);
    animGroup.add(archVault);

    const spandrelPts = [
        [-2.98, 0],
        [-2.14, 0],
        [-2.14, L.archH * 0.36],
        [-1.64, L.archH * 0.74],
        [-0.82, L.archH * 0.90],
        [0.82, L.archH * 0.90],
        [1.64, L.archH * 0.74],
        [2.14, L.archH * 0.36],
        [2.14, 0],
        [2.98, 0],
        [2.98, L.deckBotY + 0.05],
        [-2.98, L.deckBotY + 0.05]
    ];
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, L.parapetW + 0.06, 0.022, {
        axis: 'x',
        bevelSegments: 2,
        smoothBevel: false
    }));

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.24, 0.28, 1.02, 0.024, 1, 2.4));
    const keystonePts = [
        [-0.24, 0.22],
        [0.24, 0.22],
        [0.16, -0.20],
        [-0.16, -0.20]
    ];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.14, 0.016, {
        axis: 'x',
        bevelSegments: 2,
        smoothBevel: false
    }));
    const keyBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.16, 0.16, 0.012, 1, 2.5));

    const sideX = L.roadW * 0.5 + L.parapetW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spandrel = markNamedPart(makeMesh(`bridge_arch_spandrel_${tag}`, spandrelGeo, matStoneMain));
        spandrel.position.set(sgn * sideX, 0, 0);
        animGroup.add(spandrel);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const plinth = makeMesh(`bridge_pier_plinth_${tag}_${zTag}`, plinthGeo, matStoneDark);
            plinth.position.set(sgn * (sideX + 0.03), 0.14, zSgn * 2.46);
            animGroup.add(plinth);

            // Underside forged iron buttress brace
            makeStrutBetween(
                `bridge_arch_strut_${tag}_${zTag}`,
                [sgn * (L.roadW * 0.5 - 0.16), L.archH * 0.36, zSgn * 2.04],
                [sgn * (L.roadW * 0.5 - 0.16), L.archH * 0.92, zSgn * 0.88],
                [0.055, 0.055],
                matIron,
                { embed: 0.05, radialSeg: 6, parent: animGroup }
            );
        }

        // Outer arch keystone & bronze boss
        const keystone = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matStoneFlag));
        keystone.position.set(sgn * (sideX + L.parapetW * 0.5 + 0.03), L.archH * 0.90 + 0.04, 0);
        animGroup.add(keystone);

        const keyBoss = makeMesh(`bridge_keystone_boss_${tag}`, keyBossGeo, matBronze);
        keyBoss.position.set(sgn * (sideX + L.parapetW * 0.5 + 0.10), L.archH * 0.90 + 0.05, 0);
        animGroup.add(keyBoss);
    }
    spandrelGeo.dispose();
    plinthGeo.dispose();
    keystoneGeo.dispose();
    keyBossGeo.dispose();

    // ---- 2. SECONDARY MASSING: 6.0m Flush Deck, Flagstones, Curbs, Drains & Parapets ----
    const bridgeDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW + 0.24, L.deckThick, L.snap, 0.018, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matStoneDark
    ));
    bridgeDeck.position.set(0, L.deckTopY - L.deckThick * 0.5, 0);
    animGroup.add(bridgeDeck);

    // Raised dwarven causeway flagstones (solid >= 0.018m, no polygonOffset)
    const flagCount = merlonCount + 2;
    const flagPitch = (L.snap - 0.36) / flagCount;
    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.96, 0.024, flagPitch - 0.08, 0.008, 1, 2.5));
    for (let i = 0; i < flagCount; i++) {
        const fz = -(L.snap - 0.36) * 0.5 + (i + 0.5) * flagPitch;
        const flag = makeMesh(`bridge_flagstone_${i + 1}`, flagGeo, matStoneFlag);
        flag.position.set(0, L.deckTopY + 0.010, fz);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    // Central raised medallion plinth + 512px Dwarven Rune Emblem decal
    const medPlinth = markNamedPart(makeMesh(
        'bridge_medallion_plinth',
        makeLatheProfile([[0, 0], [0.64, 0], [0.60, 0.032], [0, 0.032]], 12),
        matBronze
    ));
    medPlinth.position.set(0, L.deckTopY + 0.014, 0);
    animGroup.add(medPlinth);

    mountSurfaceDecal('bridge_medallion_decal', medPlinth, matMedallion, [1.06, 1.06], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Forged bronze expansion joints at both ends of the 6m span
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.16, 0.022, 0.12, 0.005, 1, 2.6));
    for (const zSgn of [-1, 1]) {
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${zSgn > 0 ? 'f' : 'b'}`, expJointGeo, matBronze));
        expJoint.position.set(0, L.deckTopY + 0.009, zSgn * (L.halfSnap - 0.08));
        animGroup.add(expJoint);
    }
    expJointGeo.dispose();

    // Curbs, recessed scupper drains, continuous parapet walls, coping rails & merlon pillars
    const drainGeo = makeRecessedPanel(0.26, 0.05, 0.44, 0.04, 0.032, 0.006, { upAxis: '+y' });
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonD, 0.022, 1, 2.4));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.10, 0.09, L.merlonD + 0.10, 0.018, 1, 2.4));
    const merlonPanelLGeo = makeRecessedPanel(0.06, 0.34, 0.32, 0.045, 0.032, 0.008, { upAxis: '+x' });
    const merlonPanelRGeo = makeRecessedPanel(0.06, 0.34, 0.32, 0.045, 0.032, 0.008, { upAxis: '-x' });
    const runePipGeo = makeRoundedBox(0.06, 0.026, 0.14, 0.006, 1, 2.6);

    // Brazier geometries (used when hasBraziers is true)
    const brazierPedGeo = makeLatheProfile([
        [0, 0],
        [0.16, 0],
        [0.14, 0.06],
        [0.09, 0.14],
        [0.13, 0.22],
        [0, 0.22]
    ], 8);
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.12, 0],
        [0.24, 0.14],
        [0.26, 0.22],
        [0.22, 0.22],
        [0.17, 0.10],
        [0, 0.08]
    ], 8));
    const emberGeo = makeSmoothBlob(0.15, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 17 });

    const parapetMeshesL = [];
    const parapetMeshesR = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 - L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, L.curbH, L.snap, 0.015, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matStoneMain
        ));
        curb.position.set(curbX, L.deckTopY + L.curbH * 0.5 - 0.015, 0);
        animGroup.add(curb);

        // Recessed iron scupper drain in gutter
        const drain = markNamedPart(makeMesh(`bridge_scupper_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - L.curbW - 0.15), L.deckTopY - 0.016, sgn * 1.18);
        animGroup.add(drain);

        // Low continuous parapet wall & stepped coping rail (flush z = ±3.0m)
        const wall = markNamedPart(makeMesh(
            `bridge_parapet_wall_${tag}`,
            makeRoundedBox(L.parapetW - 0.16, L.parapetH, L.snap, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matStoneMain
        ));
        wall.position.set(sgn * sideX, L.deckTopY + L.parapetH * 0.5 - 0.02, 0);
        animGroup.add(wall);

        const coping = markNamedPart(makeMesh(
            `bridge_parapet_coping_${tag}`,
            makeRoundedBox(L.parapetW - 0.06, 0.08, L.snap, 0.014, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matStoneFlag
        ));
        coping.position.set(sgn * sideX, L.deckTopY + L.parapetH + 0.015, 0);
        animGroup.add(coping);

        if (sgn > 0) {
            parapetMeshesL.push(wall, coping);
        } else {
            parapetMeshesR.push(wall, coping);
        }

        // Crenellated dwarven merlon pillars along parapet
        const zSpan = 4.4;
        for (let i = 0; i < merlonCount; i++) {
            const t = merlonCount > 1 ? i / (merlonCount - 1) : 0.5;
            const mz = -zSpan * 0.5 + t * zSpan;

            const merlon = makeMesh(`bridge_merlon_${tag}_${i + 1}`, merlonGeo, matStoneDark);
            merlon.position.set(sgn * sideX, L.deckTopY + L.merlonH * 0.5 - 0.02, mz);
            animGroup.add(merlon);

            const capY = L.deckTopY + L.merlonH + 0.02;
            const cap = makeMesh(`bridge_merlon_cap_${tag}_${i + 1}`, merlonCapGeo, matBronze);
            cap.position.set(sgn * sideX, capY, mz);
            animGroup.add(cap);

            // Outer recessed bronze rune plaque on each merlon
            const panelGeo = sgn > 0 ? merlonPanelLGeo : merlonPanelRGeo;
            const panel = makeMesh(`bridge_merlon_plaque_${tag}_${i + 1}`, panelGeo, matBronze);
            panel.position.set(sgn * (sideX + L.merlonW * 0.5 + 0.015), L.deckTopY + L.merlonH * 0.62, mz);
            animGroup.add(panel);

            // Subtle curb rune guide pip aligned with merlon
            const pip = makeMesh(`bridge_rune_pip_${tag}_${i + 1}`, runePipGeo, matGlow, false);
            pip.position.set(sgn * (L.roadW * 0.5 - L.curbW - 0.05), L.deckTopY + 0.011, mz);
            animGroup.add(pip);

            if (sgn > 0) parapetMeshesL.push(merlon, cap);
            else parapetMeshesR.push(merlon, cap);

            // Forged dwarven braziers on the two outer end merlons
            const isEndMerlon = i === 0 || i === merlonCount - 1;
            if (hasBraziers && isEndMerlon) {
                const bBaseY = capY + 0.03;
                const ped = makeMesh(`bridge_brazier_ped_${tag}_${i + 1}`, brazierPedGeo, matIron);
                ped.position.set(sgn * sideX, bBaseY, mz);
                animGroup.add(ped);

                const bowl = markNamedPart(makeMesh(`bridge_brazier_bowl_${tag}_${i + 1}`, brazierBowlGeo, matBronze));
                bowl.position.set(sgn * sideX, bBaseY + 0.20, mz);
                animGroup.add(bowl);

                const embers = makeMesh(`bridge_brazier_embers_${tag}_${i + 1}`, emberGeo, matGlow, false);
                embers.position.set(sgn * sideX, bBaseY + 0.36, mz);
                animGroup.add(embers);
            }
        }
    }

    drainGeo.dispose();
    merlonGeo.dispose();
    merlonCapGeo.dispose();
    merlonPanelLGeo.dispose();
    merlonPanelRGeo.dispose();
    runePipGeo.dispose();
    brazierPedGeo.dispose();
    brazierBowlGeo.dispose();
    emberGeo.dispose();

    // ---- 3. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([bridgeDeck, archVault], { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(parapetMeshesL, { name: 'col_bridge_parapet_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(parapetMeshesR, { name: 'col_bridge_parapet_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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