// Asset: dwarven_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Dwarven Runeforge Tower: battered ashlar shaft, corbeled battlements, bronze spire crown, asymmetric forge flue & skinned banner.

export const meta = {
    id: 'dwarven_tower',
    name: 'Dwarven Runeforge Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'dwarven', 'fortress', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_bronze', options: ['granite_bronze', 'basalt_gold', 'iron_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        hasForgeAndBanner: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'spire_crown', options: ['spire_crown', 'open_battlement'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Runeforge Spire',
            values: { colorway: 'granite_bronze', accentColor: '', tiers: 3, footprintWidth: 3.2, hasForgeAndBanner: true, roofStyle: 'spire_crown', nightMode: false }
        },
        compact_min: {
            label: 'Compact Watch Bastion',
            values: { colorway: 'granite_bronze', accentColor: '', tiers: 2, footprintWidth: 2.8, hasForgeAndBanner: false, roofStyle: 'open_battlement', nightMode: false }
        },
        grand_max: {
            label: 'Grand Basalt Citadel',
            values: { colorway: 'basalt_gold', accentColor: '', tiers: 4, footprintWidth: 3.8, hasForgeAndBanner: true, roofStyle: 'spire_crown', nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Bastion',
            values: { colorway: 'iron_emerald', accentColor: '#FF9E2C', tiers: 3, footprintWidth: 3.2, hasForgeAndBanner: true, roofStyle: 'open_battlement', nightMode: true }
        },
        alt_silhouette: {
            label: 'Broad Bare Spire',
            values: { colorway: 'basalt_gold', accentColor: '#00E5FF', tiers: 3, footprintWidth: 3.6, hasForgeAndBanner: false, roofStyle: 'spire_crown', nightMode: false }
        }
    },
    relatedAssets: ['dwarven_gatehouse', 'dwarven_anvil_forge', 'dwarven_stone_bridge', 'dwarven_shield_warrior'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_bronze', 'basalt_gold', 'iron_emerald'], 'granite_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 4, 3);
    const footprintWidth = clamp(options.footprintWidth, 2.8, 3.8, 3.2);
    const hasForgeAndBanner = options.hasForgeAndBanner !== undefined ? Boolean(options.hasForgeAndBanner) : true;
    const roofStyle = pick(options.roofStyle, ['spire_crown', 'open_battlement'], 'spire_crown');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tiers, footprintWidth, hasForgeAndBanner, roofStyle, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_bronze: {
            stone: '#7B828E', stoneDark: '#555C68', roof: '#3D5064',
            bronze: '#C99546', iron: '#3A414A', wood: '#6E4726',
            cloth: '#A8323E', glow: '#FF9E2C'
        },
        basalt_gold: {
            stone: '#5B606A', stoneDark: '#3E434C', roof: '#2E3B4A',
            bronze: '#DFB04A', iron: '#323740', wood: '#5A3820',
            cloth: '#2F5FA8', glow: '#FFAE36'
        },
        iron_emerald: {
            stone: '#6B7478', stoneDark: '#495256', roof: '#2B5B4A',
            bronze: '#CFA358', iron: '#353E42', wood: '#634125',
            cloth: '#2E7852', glow: '#32E8A5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftH = 1.28 * tiers + 0.95;
    const shaftTaper = 0.86;
    const plinthH = 0.28;
    const plinthStepH = 0.24;
    const baseTopY = plinthH + plinthStepH - 0.02;
    const dadoH = 1.06;
    const shaftBotY = baseTopY + dadoH - 0.08;
    const shaftTopY = shaftBotY + shaftH;
    const shaftTopW = footprintWidth * shaftTaper;
    const corbelH = 0.44;
    const deckBotY = shaftTopY - 0.06;
    const parapetH = 0.28;
    const parapetBotY = deckBotY + corbelH - 0.04;
    const parapetTopY = parapetBotY + parapetH;
    const parapetW = shaftTopW + 0.68;
    const merlonH = 0.52;
    const spireH = roofStyle === 'spire_crown' ? 2.15 : 0.95;

    const L = strictLayout({
        tiers,
        hasForgeAndBanner: hasForgeAndBanner ? 1 : 0,
        plinthW: footprintWidth + 1.36,
        plinthD: footprintWidth + 1.36,
        plinthH,
        plinthStepW: footprintWidth + 0.76,
        plinthStepD: footprintWidth + 0.76,
        plinthStepH,
        baseTopY,
        dadoW: footprintWidth + 0.18,
        dadoH,
        dadoTaper: 0.90,
        shaftW: footprintWidth,
        shaftH,
        shaftTaper,
        shaftBotY,
        shaftTopY,
        shaftTopW,
        corbelW: shaftTopW + 0.10,
        corbelH,
        deckBotY,
        parapetW,
        parapetH,
        parapetBotY,
        parapetTopY,
        merlonH,
        spireH,
        roofSocketY: roofStyle === 'spire_crown' ? parapetTopY + spireH + 0.34 : parapetTopY + 0.88,
        beaconTopY: roofStyle === 'spire_crown' ? parapetTopY + spireH - 0.24 : parapetTopY + 0.72
    });

    const matStone = makeMat('mat_dwarf_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_dwarf_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_dwarf_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matBronze = makeMat('mat_dwarf_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dwarf_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_dwarf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCloth = makeMat('mat_dwarf_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_dwarf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dwarf_stone) matByName.mat_dwarf_stone.color.set(p.stone);
        if (matByName.mat_dwarf_stone_dark) matByName.mat_dwarf_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_dwarf_roof) matByName.mat_dwarf_roof.color.set(p.roof);
        if (matByName.mat_dwarf_bronze) matByName.mat_dwarf_bronze.color.set(p.bronze);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_wood) matByName.mat_dwarf_wood.color.set(p.wood);
        if (matByName.mat_dwarf_cloth) matByName.mat_dwarf_cloth.color.set(p.cloth);
        if (matByName.mat_dwarf_glow) {
            matByName.mat_dwarf_glow.color.set(g);
            setDayEmissive(matByName.mat_dwarf_glow, g, 0.28);
            setNightEmissive(matByName.mat_dwarf_glow, g, 1.55);
        }
    });

    const evalShaftHalfW = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
    };
    const evalDadoHalfW = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.baseTopY) / L.dadoH));
        return L.dadoW * 0.5 * (1 - (1 - L.dadoTaper) * t);
    };

    // 1. Stepped Dwarven Stone Plinth & Battered Dado
    const plinthBase = markNamedPart(makeMesh(
        'tower_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08, 2, 2.45),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpper = makeMesh(
        'tower_plinth_step',
        makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepD, 0.07, 2, 2.45),
        matStone
    );
    plinthUpper.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.02, 0);
    animGroup.add(plinthUpper);

    const dadoMesh = markNamedPart(makeMesh(
        'tower_battered_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.09, 2, 2.5, L.dadoTaper)),
        matStoneDark
    ));
    dadoMesh.position.set(0, L.baseTopY + L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const dadoBelt = makeMesh(
        'tower_dado_belt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW * L.dadoTaper + 0.14, 0.14, L.dadoW * L.dadoTaper + 0.14, 0.04, 2, 2.5)),
        matBronze
    );
    dadoBelt.position.set(0, L.shaftBotY + 0.04, 0);
    animGroup.add(dadoBelt);

    // 2. Main Tapered Ashlar Shaft, Corner Buttresses & Tier Belts
    const shaftMesh = markNamedPart(makeMesh(
        'tower_main_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.10, 2, 2.45, L.shaftTaper),
        matStone
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, L.dadoH + 0.36, 0.46, 0.06, 2, 2.5, 0.78));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.shaftH - 0.08, 0.32, 0.05, 2, 2.5, 0.84));
    const slopeAng = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const midHalfW = evalShaftHalfW(L.shaftBotY + L.shaftH * 0.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const b = makeMesh(`tower_buttress_${tag}`, buttressGeo, matStoneDark);
            b.position.set(sx * (L.dadoW * 0.46), L.baseTopY + (L.dadoH + 0.36) * 0.5 - 0.02, sz * (L.dadoW * 0.46));
            animGroup.add(b);

            const pil = makeMesh(`tower_corner_pilaster_${tag}`, pilasterGeo, matStoneDark);
            pil.position.set(sx * (midHalfW - 0.02), L.shaftBotY + L.shaftH * 0.5, sz * (midHalfW - 0.02));
            pil.rotation.z = sx * slopeAng;
            pil.rotation.x = -sz * slopeAng;
            animGroup.add(pil);
        }
    }
    buttressGeo.dispose();
    pilasterGeo.dispose();

    for (let t = 1; t < L.tiers; t++) {
        const beltY = L.shaftBotY + (t / L.tiers) * L.shaftH;
        const bw = evalShaftHalfW(beltY) * 2 + 0.16;
        const belt = makeMesh(
            `tower_tier_belt_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.13, bw, 0.03, 2, 2.5)),
            matBronze
        );
        belt.position.set(0, beltY, 0);
        animGroup.add(belt);
    }

    // 3. Recessed Dwarven Gate Portal (+Z) & Stepped Entrance
    const gateH = 1.48;
    const gateW = 1.18;
    const gateD = 0.34;
    const gateRecess = 0.20;
    const gateBotY = L.baseTopY + 0.02;
    const wallAtGateZ = evalDadoHalfW(gateBotY);
    const gateCenterZ = wallAtGateZ + gateD * 0.5 - (gateD - gateRecess) + 0.06;

    const gateFrame = markNamedPart(makeMesh(
        'tower_gate_portal',
        makeRecessedPanel(gateW, gateH, gateD, 0.16, gateRecess, 0.025),
        matStoneDark
    ));
    gateFrame.position.set(0, gateBotY + gateH * 0.5, gateCenterZ);
    animGroup.add(gateFrame);

    const doorPanelGeo = makeRoundedBox(0.41, gateH - 0.24, 0.07, 0.015, 1, 2.5);
    const doorBandGeo = makeRoundedBox(0.38, 0.065, 0.09, 0.012, 1, 2.6);
    const knockerGeo = makeLatheProfile([[0.055, -0.012], [0.075, 0], [0.055, 0.012], [0.042, 0], [0.055, -0.012]], 10);
    const doorZ = gateCenterZ - gateD * 0.5 + (gateD - gateRecess) + 0.05;
    for (const sgn of [-1, 1]) {
        const dp = makeMesh(`tower_gate_door_${sgn > 0 ? 'l' : 'r'}`, doorPanelGeo, matWood);
        dp.position.set(sgn * 0.215, gateBotY + gateH * 0.5 - 0.03, doorZ);
        animGroup.add(dp);
        for (const by of [-0.36, 0.02, 0.36]) {
            const band = makeMesh(`tower_gate_band_${sgn > 0 ? 'l' : 'r'}_${by > 0 ? 't' : by < 0 ? 'b' : 'm'}`, doorBandGeo, matIron);
            band.position.set(sgn * 0.215, gateBotY + gateH * 0.5 + by, doorZ + 0.01);
            animGroup.add(band);
        }
        const knocker = makeMesh(`tower_gate_ring_${sgn > 0 ? 'l' : 'r'}`, knockerGeo, matBronze);
        knocker.position.set(sgn * 0.11, gateBotY + gateH * 0.44, doorZ + 0.055);
        knocker.rotation.x = Math.PI * 0.5;
        animGroup.add(knocker);
    }
    doorPanelGeo.dispose();
    doorBandGeo.dispose();
    knockerGeo.dispose();

    const lintelPts = [[-0.78, -0.14], [0.78, -0.14], [0.64, 0.22], [0.0, 0.34], [-0.64, 0.22]];
    const lintelMesh = markNamedPart(makeMesh(
        'tower_gate_lintel',
        bakeConvexEdgeHighlight(makeBeveledExtrude(lintelPts, 0.38, 0.035, { axis: 'z', cornerRadius: 0.03 })),
        matStone
    ));
    lintelMesh.position.set(0, gateBotY + gateH + 0.10, gateCenterZ + 0.02);
    animGroup.add(lintelMesh);

    const heraldryMat = makeCanvasDecal('mat_dwarf_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('tower_lintel_crest', lintelMesh, heraldryMat, [0.42, 0.42], {
        face: '+z', offsetUV: [0, 0.04], surfaceOffset: 0.008, parent: animGroup
    });

    const step1Z = Math.min(L.plinthD * 0.5 - 0.32, gateCenterZ + 0.36);
    const step1 = makeMesh('tower_entry_step_low', makeRoundedBox(1.48, 0.14, 0.48, 0.03, 1, 2.5), matStoneDark);
    step1.position.set(0, L.plinthH + 0.05, step1Z);
    const step2 = makeMesh('tower_entry_step_high', makeRoundedBox(1.26, 0.16, 0.34, 0.03, 1, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.18, step1Z - 0.12);
    animGroup.add(step1, step2);

    // 4. All-4-Sides Recessed Slit Windows (Aligned to Tapered Shaft)
    const winW = 0.56;
    const winH = 0.78;
    const winD = 0.20;
    const winRecess = 0.11;
    const winFrameGeo = makeRecessedPanel(winW, winH, winD, 0.10, winRecess, 0.018);
    const winGlassGeo = makeRoundedBox(winW - 0.22, winH - 0.22, 0.04, 0.01, 1, 2.6);
    const winBarGeo = makeRoundedBox(0.045, winH - 0.20, 0.05, 0.01, 1, 2.5);
    const winSillGeo = makeRoundedBox(winW + 0.12, 0.08, 0.22, 0.02, 1, 2.5);

    const winRowCount = Math.max(1, L.tiers - 1);
    for (let r = 0; r < winRowCount; r++) {
        const winY = L.shaftBotY + ((r + 0.58) / L.tiers) * L.shaftH + 0.42;
        if (winY > L.shaftTopY - 0.58) continue;
        const wallHalf = evalShaftHalfW(winY - winH * 0.5);
        const outDist = wallHalf + winD * 0.5 - (winD - winRecess) + 0.03;

        for (const [fi, fx, fz, ry] of [
            [1, 0, outDist, 0],
            [2, 0, -outDist, Math.PI],
            [3, outDist, 0, Math.PI * 0.5],
            [4, -outDist, 0, -Math.PI * 0.5]
        ]) {
            const wf = makeMesh(`tower_win_frame_r${r + 1}_${fi}`, winFrameGeo, matStoneDark);
            wf.position.set(fx, winY, fz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(-slopeAng);

            const wg = makeMesh(`tower_win_glow_r${r + 1}_${fi}`, winGlassGeo, matGlow, false);
            wg.position.set(fx + Math.sin(ry) * 0.015, winY, fz + Math.cos(ry) * 0.015);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(-slopeAng);

            const wb = makeMesh(`tower_win_mullion_r${r + 1}_${fi}`, winBarGeo, matIron);
            wb.position.set(fx + Math.sin(ry) * 0.045, winY, fz + Math.cos(ry) * 0.045);
            wb.rotation.set(0, ry, 0);
            wb.rotateX(-slopeAng);

            const ws = makeMesh(`tower_win_sill_r${r + 1}_${fi}`, winSillGeo, matBronze);
            ws.position.set(fx + Math.sin(ry) * 0.03, winY - winH * 0.5 - 0.02, fz + Math.cos(ry) * 0.03);
            ws.rotation.y = ry;

            animGroup.add(wf, wg, wb, ws);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winBarGeo.dispose();
    winSillGeo.dispose();

    // 5. Corbeled Machicolation Deck & Stepped Battlements
    const corbelMesh = markNamedPart(makeMesh(
        'tower_corbel_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.corbelW, L.corbelH, L.corbelW, 0.06, 2, 2.5, 1.18)),
        matStoneDark
    ));
    corbelMesh.position.set(0, L.deckBotY + L.corbelH * 0.5, 0);
    animGroup.add(corbelMesh);

    const corbelBracketGeo = makeRoundedBox(0.20, 0.34, 0.24, 0.03, 1, 2.5);
    const bSpan = L.corbelW * 0.36;
    for (const side of [0, 1, 2, 3]) {
        const ang = side * Math.PI * 0.5;
        for (const off of [-bSpan, 0, bSpan]) {
            const bx = Math.cos(ang) * off + Math.sin(ang) * (L.corbelW * 0.52);
            const bz = -Math.sin(ang) * off + Math.cos(ang) * (L.corbelW * 0.52);
            const br = makeMesh(`tower_corbel_tooth_${side}_${off > 0 ? 'p' : off < 0 ? 'n' : 'c'}`, corbelBracketGeo, matStone);
            br.position.set(bx, L.deckBotY + L.corbelH * 0.48, bz);
            br.rotation.y = ang;
            animGroup.add(br);
        }
    }
    corbelBracketGeo.dispose();

    const parapetDeck = markNamedPart(makeMesh(
        'tower_parapet_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW, L.parapetH, L.parapetW, 0.06, 2, 2.5)),
        matStone
    ));
    parapetDeck.position.set(0, L.parapetBotY + L.parapetH * 0.5, 0);
    animGroup.add(parapetDeck);

    const parapetTrim = makeMesh(
        'tower_parapet_bronze_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.08, 0.09, L.parapetW + 0.08, 0.025, 2, 2.6)),
        matBronze
    );
    parapetTrim.position.set(0, L.parapetBotY + 0.06, 0);
    animGroup.add(parapetTrim);

    const cornerMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, L.merlonH + 0.14, 0.58, 0.05, 2, 2.5));
    const cornerCapGeo = makeRoundedBox(0.66, 0.10, 0.66, 0.03, 1, 2.5);
    const midMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52, L.merlonH, 0.34, 0.04, 2, 2.5));
    const mEdge = L.parapetW * 0.5 - 0.24;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cm = makeMesh(`tower_corner_merlon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerMerlonGeo, matStoneDark);
            cm.position.set(sx * mEdge, L.parapetTopY + (L.merlonH + 0.14) * 0.5 - 0.04, sz * mEdge);
            const cap = makeMesh(`tower_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBronze);
            cap.position.set(sx * mEdge, L.parapetTopY + L.merlonH + 0.11, sz * mEdge);
            animGroup.add(cm, cap);
        }
    }

    for (const [mi, mx, mz, ry] of [
        ['f', 0, mEdge + 0.06, 0],
        ['b', 0, -(mEdge + 0.06), Math.PI],
        ['l', mEdge + 0.06, 0, Math.PI * 0.5],
        ['r', -(mEdge + 0.06), 0, -Math.PI * 0.5]
    ]) {
        const mm = makeMesh(`tower_mid_merlon_${mi}`, midMerlonGeo, matStone);
        mm.position.set(mx, L.parapetTopY + L.merlonH * 0.5 - 0.04, mz);
        mm.rotation.y = ry;
        animGroup.add(mm);
    }
    cornerMerlonGeo.dispose();
    cornerCapGeo.dispose();
    midMerlonGeo.dispose();

    // Back-3/4 Runic Medallion Shield on -Z Parapet Fascia
    const backShield = makeMesh('tower_back_rune_shield', makeLatheProfile([
        [0, -0.04], [0.34, -0.04], [0.38, 0.0], [0.34, 0.04], [0, 0.04]
    ], 12), matBronze);
    backShield.position.set(0, L.parapetBotY + 0.12, -(L.parapetW * 0.5 + 0.03));
    backShield.rotation.x = Math.PI * 0.5;
    animGroup.add(backShield);

    const runeDialMat = makeCanvasDecal('mat_dwarf_rune_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.34);
        ctx2d.lineTo(w * 0.62, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.66);
        ctx2d.lineTo(w * 0.38, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('tower_back_rune_decal', backShield, runeDialMat, [0.56, 0.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.008, parent: animGroup
    });

    // 6. Roof Style: Faceted Bronze-Ribbed Spire Crown OR Open Runic Beacon Battlement
    if (roofStyle === 'spire_crown') {
        const rRoofBase = L.parapetW * 0.44;
        const rCupola = rRoofBase * 0.36;
        const spireBaseY = L.parapetTopY - 0.04;
        const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rRoofBase, 0],
            [rRoofBase * 0.94, 0.24],
            [rRoofBase * 0.64, 0.92],
            [rCupola, 1.38],
            [0, 1.38]
        ], 8)));
        const roofCrown = markNamedPart(makeMesh('tower_spire_roof', roofGeo, matRoof));
        roofCrown.position.set(0, spireBaseY, 0);
        roofCrown.rotation.y = Math.PI / 8;
        animGroup.add(roofCrown);

        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `tower_roof_rib_${k + 1}`,
                [Math.cos(a) * (rRoofBase * 0.95), spireBaseY + 0.06, Math.sin(a) * (rRoofBase * 0.95)],
                [Math.cos(a) * (rCupola * 0.95), spireBaseY + 1.38, Math.sin(a) * (rCupola * 0.95)],
                [0.065, 0.045], matBronze, { parent: animGroup, embed: 0.04 }
            );
        }

        const cupolaY = spireBaseY + 1.36;
        const cupolaCore = markNamedPart(makeMesh(
            'tower_beacon_crystal',
            bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.22, 0.22], [0.22, 0.44], [0, 0.66]
            ], 6))),
            matGlow, false
        ));
        cupolaCore.position.set(0, cupolaY + 0.04, 0);
        animGroup.add(cupolaCore);

        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `tower_cupola_post_${k + 1}`,
                [Math.cos(a) * (rCupola * 0.88), cupolaY, Math.sin(a) * (rCupola * 0.88)],
                [Math.cos(a) * (rCupola * 0.72), cupolaY + 0.72, Math.sin(a) * (rCupola * 0.72)],
                0.04, matBronze, { parent: animGroup, embed: 0.03 }
            );
        }

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rCupola * 1.04, 0], [rCupola * 0.76, 0.14], [0.06, 0.64], [0, 0.82]
        ], 8)));
        const finial = markNamedPart(makeMesh('tower_spire_finial', finialGeo, matBronze));
        finial.position.set(0, cupolaY + 0.66, 0);
        animGroup.add(finial);
    } else {
        const altarBase = markNamedPart(makeMesh(
            'tower_beacon_altar',
            bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.68, 0], [0.58, 0.22], [0.46, 0.48], [0.56, 0.62], [0, 0.62]
            ], 8))),
            matStoneDark
        ));
        altarBase.position.set(0, L.parapetTopY - 0.02, 0);
        animGroup.add(altarBase);

        const altarRing = makeMesh(
            'tower_beacon_bronze_ring',
            makeLatheProfile([[0.48, 0], [0.60, 0.04], [0.56, 0.14], [0.46, 0.10], [0.48, 0]], 12),
            matBronze
        );
        altarRing.position.set(0, L.parapetTopY + 0.54, 0);
        animGroup.add(altarRing);

        const beaconCrystal = markNamedPart(makeMesh(
            'tower_beacon_ember_core',
            bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.30, 0.18], [0.24, 0.44], [0, 0.64]
            ], 6))),
            matGlow, false
        ));
        beaconCrystal.position.set(0, L.parapetTopY + 0.56, 0);
        animGroup.add(beaconCrystal);
    }

    // 7. Hero Asymmetry: Side Forge Chimney (+X) & Skinned Dwarven Banner (-X) + Clamped Plinth Braziers
    if (hasForgeAndBanner) {
        const chimH = L.dadoH + L.shaftH * 0.82;
        const chimX = L.shaftW * 0.5 + 0.16;
        const chimZ = -L.shaftW * 0.20;

        const chimStack = markNamedPart(makeMesh(
            'tower_forge_chimney',
            bakeConvexEdgeHighlight(makeRoundedBox(0.64, chimH, 0.68, 0.06, 2, 2.5, 0.82)),
            matStoneDark
        ));
        chimStack.position.set(chimX, L.baseTopY + chimH * 0.5 - 0.02, chimZ);
        animGroup.add(chimStack);

        const chimCap = makeMesh(
            'tower_forge_chimney_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.18, 0.80, 0.04, 2, 2.5)),
            matBronze
        );
        chimCap.position.set(chimX, L.baseTopY + chimH + 0.04, chimZ);
        animGroup.add(chimCap);

        const forgeVent = makeMesh(
            'tower_forge_vent_frame',
            makeRecessedPanel(0.22, 0.58, 0.52, 0.08, 0.10, 0.016, { upAxis: '+x' }),
            matIron
        );
        forgeVent.position.set(chimX + 0.28, L.baseTopY + 0.56, chimZ);
        const forgeGlow = makeMesh('tower_forge_hearth_glow', makeRoundedBox(0.05, 0.40, 0.34, 0.01, 1, 2.6), matGlow, false);
        forgeGlow.position.set(chimX + 0.32, L.baseTopY + 0.56, chimZ);
        animGroup.add(forgeVent, forgeGlow);

        const bannerY = L.shaftTopY - 0.56;
        const bannerWallX = -evalShaftHalfW(bannerY);
        const armTipX = bannerWallX - 0.66;
        makeStrutBetween('tower_banner_arm', [bannerWallX + 0.10, bannerY, 0.26], [armTipX, bannerY, 0.26], 0.038, matIron, { parent: animGroup, embed: 0.04 });
        makeStrutBetween('tower_banner_brace', [bannerWallX + 0.08, bannerY - 0.42, 0.26], [armTipX + 0.14, bannerY, 0.26], 0.028, matIron, { parent: animGroup, embed: 0.04 });
        const bannerBar = makeMesh('tower_banner_crossbar', makeRoundedBox(0.07, 0.07, 0.78, 0.02, 1, 2.5), matBronze);
        bannerBar.position.set(armTipX + 0.08, bannerY - 0.04, 0.26);
        animGroup.add(bannerBar);

        const bannerGeo = makeSubdividedSheet(0.64, 1.42, 0.024, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.06, pleatAmp: 0.016, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('tower_clan_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup, shadow: true
        });
        bannerRig.group.position.set(armTipX + 0.08, bannerY - 0.06, 0.26);
        bannerRig.group.rotation.y = -Math.PI * 0.5;
        bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.mesh);

        // Plinth-Clamped Entrance Braziers
        const rBrazier = 0.24;
        const brazierX = Math.min(L.plinthW * 0.5 - rBrazier - 0.10, 1.18);
        const brazierZ = Math.min(L.plinthD * 0.5 - rBrazier - 0.10, gateCenterZ + 0.34);
        const brazierPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.22, 0], [0.18, 0.12], [0.13, 0.52], [0.24, 0.68], [0.20, 0.72], [0, 0.72]
        ], 8));
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.16, 0.06], [0.12, 0.16], [0, 0.22]
        ], 6)));
        for (const sgn of [-1, 1]) {
            const ped = makeMesh(`tower_brazier_${sgn > 0 ? 'l' : 'r'}`, brazierPedGeo, matBronze);
            ped.position.set(sgn * brazierX, L.plinthH - 0.02, brazierZ);
            const emb = makeMesh(`tower_brazier_ember_${sgn > 0 ? 'l' : 'r'}`, emberGeo, matGlow, false);
            emb.position.set(sgn * brazierX, L.plinthH + 0.66, brazierZ);
            animGroup.add(ped, emb);
        }
        brazierPedGeo.dispose();
        emberGeo.dispose();
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.14], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.roofSocketY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('mount_point_1', animGroup, [0, L.parapetTopY, L.parapetW * 0.5 - 0.18], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });
    addSocket('vfx_emitter', animGroup, [0, L.beaconTopY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addCollider({
        name: 'col_tower_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.plinthStepH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.plinthStepH) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseTopY + (L.dadoH + L.shaftH) * 0.5, 0],
        halfExtents: [L.dadoW * 0.5, (L.dadoH + L.shaftH) * 0.5, L.dadoW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBotY + (L.corbelH + L.parapetH + L.spireH) * 0.5, 0],
        halfExtents: [L.parapetW * 0.5, (L.corbelH + L.parapetH + L.spireH) * 0.5, L.parapetW * 0.5],
        layer: 'architecture'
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