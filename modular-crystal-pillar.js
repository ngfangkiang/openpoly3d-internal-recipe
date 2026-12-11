// Asset: modular_crystal_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama + core_pivot energy core
// 3-Tier Arcane Crystal Pillar: 2.0m Flush Plinth/Entablature + Fluted Pier Chamber + Faceted Crystal Spire

export const meta = {
    id: 'modular_crystal_pillar',
    name: 'Modular Crystal Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arcane_beacon', 'tiling_wall'],
    sceneTags: ['dungeon', 'crystal', 'pillar', 'modular', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_crypt', options: ['amethyst_crypt', 'azure_sanctum', 'emerald_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        crystalDensity: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasArcaneCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Crystal Pillar', values: { colorway: 'amethyst_crypt', accentColor: '', pillarHeight: 3.0, crystalDensity: 4, hasArcaneCage: true, nightMode: false } },
        compact_min: { label: 'Compact Bare Pillar', values: { colorway: 'amethyst_crypt', accentColor: '', pillarHeight: 2.6, crystalDensity: 2, hasArcaneCage: false, nightMode: false } },
        grand_max: { label: 'Grand Azure Sanctum', values: { colorway: 'azure_sanctum', accentColor: '', pillarHeight: 3.6, crystalDensity: 6, hasArcaneCage: true, nightMode: false } },
        night_or_state: { label: 'Illuminated Crypt Night', values: { colorway: 'amethyst_crypt', accentColor: '#00E5FF', pillarHeight: 3.2, crystalDensity: 5, hasArcaneCage: true, nightMode: true } },
        alt_silhouette: { label: 'Emerald Ruin Monolith', values: { colorway: 'emerald_ruin', accentColor: '#3FB950', pillarHeight: 2.8, crystalDensity: 3, hasArcaneCage: false, nightMode: false } }
    },
    relatedAssets: ['modular_crystal_arch_wall', 'modular_crystal_floor_tile', 'arcane_crystal_brazier', 'dungeon_rune_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_crypt', 'azure_sanctum', 'emerald_ruin'], 'amethyst_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 3.6, 3.0);
    const crystalDensity = clampInt(options.crystalDensity, 2, 6, 4);
    const hasArcaneCage = options.hasArcaneCage !== undefined ? Boolean(options.hasArcaneCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, crystalDensity, hasArcaneCage, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_crypt: { stone: '#626978', trim: '#464C59', bronze: '#C7984E', crystal: '#9A4DFF', core: '#E07BFF', rune: '#C97BFF' },
        azure_sanctum: { stone: '#7C8694', trim: '#535D6B', bronze: '#D4A857', crystal: '#2B8CFF', core: '#00E5FF', rune: '#4CE8FF' },
        emerald_ruin: { stone: '#5B6A61', trim: '#3F4B44', bronze: '#A68348', crystal: '#26B872', core: '#5EFFA8', rune: '#4CE68A' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_crypt;
    const coreHex = resolveHex(accentColor, pal.core);
    const runeHex = resolveHex(accentColor, pal.rune);

    const basePlinthH = 0.26;
    const pedLowerH = 0.18;
    const pedUpperH = 0.34;
    const pedestalTopY = basePlinthH + pedLowerH + pedUpperH;
    const entablatureH = 0.24;
    const capitalH = 0.28;
    const entablatureBotY = pillarHeight - entablatureH;
    const capitalBotY = entablatureBotY - capitalH;
    const chamberH = capitalBotY - pedestalTopY;

    const L = strictLayout({
        tileW: 2.0,
        pillarH: pillarHeight,
        plinthD: 0.72,
        basePlinthH,
        pedLowerW: 0.96,
        pedLowerH,
        pedLowerD: 0.64,
        pedUpperW: 0.78,
        pedUpperH,
        pedUpperD: 0.56,
        pedestalTopY,
        capitalBotY,
        entablatureBotY,
        capitalH,
        entablatureH,
        chamberH,
        coreY: pedestalTopY + chamberH * 0.5,
        pierOffsetX: 0.27,
        pierOffsetZ: 0.20,
        pierSize: 0.145,
        rCore: 0.125,
        rSpire: 0.155,
        rRing: 0.215,
        crystalCount: crystalDensity,
        cageActive: hasArcaneCage ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.pillarH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.pillarH]
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_pillar_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.13, metalness: 0.18,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.22 : 0.06,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.22
    });
    const matCore = makeMat('mat_pillar_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: '#232833', primaryColor: pal.bronze, accentColor: runeHex, transparentBg: false
        });
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.70, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.30, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.36, metalness: 0.14,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_crypt;
        const cHex = rHex(applied.accentColor, p.core);
        const rColor = rHex(applied.accentColor, p.rune);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_crystal) {
            matByName.mat_pillar_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_pillar_crystal, p.crystal, 0.06);
            setNightEmissive(matByName.mat_pillar_crystal, p.crystal, 0.22);
        }
        if (matByName.mat_pillar_core) {
            matByName.mat_pillar_core.color.set(cHex);
            setDayEmissive(matByName.mat_pillar_core, cHex, 0.45);
            setNightEmissive(matByName.mat_pillar_core, cHex, 1.65);
        }
        if (matByName.mat_pillar_rune_decal) {
            setDayEmissive(matByName.mat_pillar_rune_decal, rColor, 0.22);
            setNightEmissive(matByName.mat_pillar_rune_decal, rColor, 1.25);
        }
    });

    // 1. Exact 2.000m Flush Base Plinth & Entablature Beam (flatAxes: ['x'])
    const basePlinth = markNamedPart(makeMesh(
        'pillar_base_plinth',
        makeRoundedBox(L.tileW, L.basePlinthH, L.plinthD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    basePlinth.position.set(0, L.basePlinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const entablatureBeam = markNamedPart(makeMesh(
        'pillar_entablature_beam',
        makeRoundedBox(L.tileW, L.entablatureH, L.plinthD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    entablatureBeam.position.set(0, L.entablatureBotY + L.entablatureH * 0.5, 0);
    animGroup.add(entablatureBeam);

    // Top-down visual focal capstone (strictly inboard of x = ±1.000m)
    const topCapstone = markNamedPart(makeMesh(
        'pillar_top_capstone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.055, 0.48, 0.012, 2, smooth)),
        matBronze
    ));
    topCapstone.position.set(0, L.pillarH + 0.018, 0);
    animGroup.add(topCapstone);

    // 2. Stepped Central Pedestal & Capital Crown
    const pedLower = markNamedPart(makeMesh(
        'pillar_pedestal_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedLowerW, L.pedLowerH, L.pedLowerD, 0.014, 2, smooth)),
        matTrim
    ));
    pedLower.position.set(0, L.basePlinthH + L.pedLowerH * 0.5, 0);
    animGroup.add(pedLower);

    const pedUpper = markNamedPart(makeMesh(
        'pillar_pedestal_upper',
        makeRoundedBox(L.pedUpperW, L.pedUpperH, L.pedUpperD, 0.014, 2, smooth),
        matStone
    ));
    pedUpper.position.set(0, L.basePlinthH + L.pedLowerH + L.pedUpperH * 0.5, 0);
    animGroup.add(pedUpper);

    const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, L.pedUpperH * 0.72, L.pedUpperD * 0.78, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const band = makeMesh(`pedestal_trim_band_${tag}`, sideBandGeo, matTrim);
        band.position.set(sgn * (L.pedUpperW * 0.5 + 0.012), L.basePlinthH + L.pedLowerH + L.pedUpperH * 0.5, 0);
        animGroup.add(band);
    }
    sideBandGeo.dispose();

    const capitalCrown = markNamedPart(makeMesh(
        'pillar_capital_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88, L.capitalH, 0.62, 0.016, 2, smooth, 1.08)),
        matStone
    ));
    capitalCrown.position.set(0, L.capitalBotY + L.capitalH * 0.5, 0);
    animGroup.add(capitalCrown);

    // Sculpted Flanking Corbel Brackets (inset <= 0.94m)
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0.0, 0.0], [0.46, 0.0], [0.46, -0.09], [0.18, -0.24], [0.0, -0.34]],
        0.34, 0.012, { axis: 'z', cornerRadius: 0.014 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`pillar_corbel_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * 0.42, L.entablatureBotY + 0.01, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 3. Recessed Front & Back Rune Alcoves + Mounted Surface Decals
    const pedUpperMidY = L.basePlinthH + L.pedLowerH + L.pedUpperH * 0.5;
    const recessFront = markNamedPart(makeMesh(
        'pillar_rune_recess_front',
        makeRecessedPanel(0.46, 0.25, 0.07, 0.042, 0.032, 0.008, { face: '+z' }),
        matTrim
    ));
    recessFront.position.set(0, pedUpperMidY, L.pedUpperD * 0.5 + 0.02);
    animGroup.add(recessFront);

    const recessBack = markNamedPart(makeMesh(
        'pillar_rune_recess_back',
        makeRecessedPanel(0.46, 0.25, 0.07, 0.042, 0.032, 0.008, { face: '-z' }),
        matTrim
    ));
    recessBack.position.set(0, pedUpperMidY, -(L.pedUpperD * 0.5 + 0.02));
    animGroup.add(recessBack);

    mountSurfaceDecal('pillar_rune_decal_front', recessFront, matRuneDecal, [0.34, 0.15], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.032, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('pillar_rune_decal_back', recessBack, matRuneDecal, [0.34, 0.15], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.032, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Four Corner Fluted Stone Shaft Piers + Bronze Collars
    const pierSpanH = L.chamberH + 0.08;
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierSize, pierSpanH, L.pierSize, 0.016, 2, smooth));
    const pierCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of pierCoords) {
        const pier = markNamedPart(makeMesh(`pillar_shaft_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sx * L.pierOffsetX, L.coreY, sz * L.pierOffsetZ);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72, 0.075, 0.56, 0.012, 2, smooth));
    const collarLower = markNamedPart(makeMesh('pillar_collar_lower', collarGeo, matBronze));
    collarLower.position.set(0, L.pedestalTopY + 0.035, 0);
    const collarUpper = markNamedPart(makeMesh('pillar_collar_upper', collarGeo, matBronze));
    collarUpper.position.set(0, L.capitalBotY - 0.035, 0);
    animGroup.add(collarLower, collarUpper);
    collarGeo.dispose();

    // 5. Sculpted Faceted Crystal Monolith Spires (Lower & Upper) + Satellite Shards
    const spireH = Math.max(0.38, L.chamberH * 0.34);
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpire * 0.86, 0.01],
        [L.rSpire, spireH * 0.28],
        [L.rSpire * 0.78, spireH * 0.72],
        [0, spireH]
    ], 6)));

    const lowerMonolith = markNamedPart(makeMesh('crystal_monolith_lower', spireGeo, matCrystal));
    lowerMonolith.position.set(0, L.pedestalTopY - 0.05, 0);
    lowerMonolith.rotation.y = Math.PI / 6;
    animGroup.add(lowerMonolith);

    const upperMonolith = markNamedPart(makeMesh('crystal_monolith_upper', spireGeo, matCrystal));
    upperMonolith.position.set(0, L.capitalBotY + 0.05, 0);
    upperMonolith.rotation.set(Math.PI, Math.PI / 3, 0);
    animGroup.add(upperMonolith);
    spireGeo.dispose();

    // Structure Knob: crystalDensity satellite shards around chamber & base plinth (asymmetric natural cluster)
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.052, 0.01], [0.062, 0.10], [0.046, 0.26], [0, 0.36]
    ], 6)));
    for (let i = 0; i < L.crystalCount; i++) {
        const ang = (i / L.crystalCount) * Math.PI * 2 + 0.38;
        const rOrb = 0.14 + (i % 2) * 0.035;
        const tilt = 0.18 + rand() * 0.14;
        const scY = 0.85 + rand() * 0.42;

        const chamberShard = makeMesh(`crystal_chamber_shard_${i + 1}`, shardGeo, matCrystal);
        chamberShard.position.set(Math.cos(ang) * rOrb, L.pedestalTopY - 0.04, Math.sin(ang) * rOrb * 0.82);
        chamberShard.rotation.set(Math.sin(ang) * tilt, ang, -Math.cos(ang) * tilt);
        chamberShard.scale.set(0.82, scY, 0.82);
        animGroup.add(chamberShard);

        const baseSide = i % 2 === 0 ? 1 : -1;
        const baseX = baseSide * (0.56 + (Math.floor(i / 2) * 0.13) + (rand() - 0.5) * 0.04);
        const baseZ = (i % 3 - 1) * 0.14 + (rand() - 0.5) * 0.05;
        const baseShard = makeMesh(`crystal_base_shard_${i + 1}`, shardGeo, matCrystal);
        baseShard.position.set(baseX, L.basePlinthH - 0.04, baseZ);
        baseShard.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI * 2, -baseSide * (0.14 + rand() * 0.16));
        baseShard.scale.set(0.95, 0.72 + rand() * 0.55, 0.95);
        animGroup.add(baseShard);
    }
    shardGeo.dispose();

    // 6. Standard Energy Core Pivot (core_pivot) with Resonant Crystal Prism
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.65 }
    }));

    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore, 0],
        [0, L.rCore * 1.45]
    ], 6)));
    const corePrism = markNamedPart(makeMesh('core_crystal_prism', corePrismGeo, matCore, false));
    corePrism.userData.allowFloat = true;
    corePivot.add(corePrism);
    corePrismGeo.dispose();

    // 7. Structure Knob: hasArcaneCage (Bronze Containment Struts, Gyro Rings, Rivets & Flanking Bollards)
    if (hasArcaneCage) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.015, 6, 18);
        const ringOuter = markNamedPart(makeMesh('core_containment_ring_a', ringGeo, matBronze));
        ringOuter.rotation.set(Math.PI * 0.34, 0, Math.PI * 0.16);
        ringOuter.userData.allowFloat = true;
        const ringInner = makeMesh('core_containment_ring_b', ringGeo, matBronze);
        ringInner.rotation.set(-Math.PI * 0.34, 0, -Math.PI * 0.16);
        ringInner.scale.set(0.84, 0.84, 0.84);
        ringInner.userData.allowFloat = true;
        corePivot.add(ringOuter, ringInner);
        ringGeo.dispose();

        // Structural diagonal bronze cage struts bridging pedestal collar to capital collar
        for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            makeStrutBetween(
                `cage_brace_strut_${idx}`,
                [sx * 0.26, L.pedestalTopY + 0.04, sz * 0.19],
                [sx * 0.26, L.capitalBotY - 0.04, -sz * 0.19],
                0.014, matBronze, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }

        // Chunky 1.5x bronze rivets along lower & upper collars
        const rivetGeo = new THREE.SphereGeometry(0.020, 8, 6);
        const rivetXs = [-0.26, 0.0, 0.26];
        let rIdx = 0;
        for (const ry of [L.pedestalTopY + 0.035, L.capitalBotY - 0.035]) {
            for (const sz of [1, -1]) {
                for (const rx of rivetXs) {
                    rIdx++;
                    const rivet = makeMesh(`collar_rivet_${rIdx}`, rivetGeo, matBronze);
                    rivet.position.set(rx, ry, sz * 0.285);
                    animGroup.add(rivet);
                }
            }
        }
        rivetGeo.dispose();

        // Flanking miniature rune bollards on the 2m plinth (inset strictly <= 0.88m)
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.28, 0.14, 0.014, 1, smooth));
        const capGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055, 0)));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bollard = markNamedPart(makeMesh(`plinth_bollard_${tag}`, bollardGeo, matBronze));
            bollard.position.set(sgn * 0.78, L.basePlinthH + 0.12, 0.18);
            const bollardGem = makeMesh(`plinth_bollard_gem_${tag}`, capGemGeo, matCore, false);
            bollardGem.position.set(sgn * 0.78, L.basePlinthH + 0.29, 0.18);
            animGroup.add(bollard, bollardGem);
        }
        bollardGeo.dispose();
        capGemGeo.dispose();
    }

    // 8. Standard Modular Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.pillarH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pillar_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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