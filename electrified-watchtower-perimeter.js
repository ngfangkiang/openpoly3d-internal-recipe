// Asset: electrified_watchtower_perimeter | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified watchtower diorama with 360-deg rotary searchlight and electrified barbed-wire perimeter.

export const meta = {
    id: 'electrified_watchtower_perimeter',
    name: 'Electrified Barbed-Wire Watchtower Perimeter',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_watchtower', 'rotary_searchlight', 'electrified_perimeter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['watchtower', 'perimeter', 'barbed_wire', 'electrified_fence', 'rts_base', 'security', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_fortress', options: ['olive_fortress', 'slate_security', 'desert_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        hasPerimeterFence: { type: 'boolean', group: 'structure', default: true },
        hasAuxEquipment: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Fortress Watch',
            values: { colorway: 'olive_fortress', accentColor: '', towerHeight: 4.8, hasPerimeterFence: true, hasAuxEquipment: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Tower',
            values: { colorway: 'slate_security', accentColor: '', towerHeight: 4.0, hasPerimeterFence: false, hasAuxEquipment: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Perimeter',
            values: { colorway: 'olive_fortress', accentColor: '', towerHeight: 5.8, hasPerimeterFence: true, hasAuxEquipment: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'High-Voltage Night Alert',
            values: { colorway: 'slate_security', accentColor: '#00E5FF', towerHeight: 5.1, hasPerimeterFence: true, hasAuxEquipment: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Bare Perimeter',
            values: { colorway: 'desert_outpost', accentColor: '#FF9E2C', towerHeight: 4.5, hasPerimeterFence: true, hasAuxEquipment: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['fortified_checkpoint_gate', 'armored_radar_bunker', 'modular_concertina_barrier', 'tactical_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_fortress', 'slate_security', 'desert_outpost'], 'olive_fortress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const hasPerimeterFence = options.hasPerimeterFence !== undefined ? Boolean(options.hasPerimeterFence) : true;
    const hasAuxEquipment = options.hasAuxEquipment !== undefined ? Boolean(options.hasAuxEquipment) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasPerimeterFence, hasAuxEquipment, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_fortress: { armor: '#5A6B52', trim: '#343C38', concrete: '#838A92', hazard: '#E5A82E', ceramic: '#D7E4E8', glow: '#FF9E2C', arc: '#00E5FF' },
        slate_security: { armor: '#4C5A6B', trim: '#2B323B', concrete: '#78808A', hazard: '#E89B28', ceramic: '#DCE8F0', glow: '#00E5FF', arc: '#00E5FF' },
        desert_outpost: { armor: '#A88E68', trim: '#4A3F35', concrete: '#9E9484', hazard: '#E27D2C', ceramic: '#EFE6D5', glow: '#FF9E2C', arc: '#FFB833' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_fortress;
    const glowHex = resolveHex(accentColor, pal.glow);
    const arcHex = resolveHex(accentColor, pal.arc);

    const plinthH = 0.26 * S;
    const padH = 0.14 * S;
    const padTopY = plinthH + padH - 0.02 * S;
    const deckH = 0.18 * S;
    const cabinH = 1.44 * S;
    const roofH = 0.28 * S;
    const deckY = Math.max(2.15 * S, (towerHeight - 1.88) * S);
    const cabinBaseY = deckY + deckH * 0.5 - 0.02 * S;
    const roofBaseY = cabinBaseY + cabinH - 0.03 * S;
    const turretPlinthH = 0.18 * S;
    const yawPivotY = roofBaseY + roofH + turretPlinthH - 0.02 * S;
    const plinthW = 5.1 * S;
    const fenceHalf = plinthW * 0.5 - 0.26 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD: plinthW,
        padW: 3.1 * S, padH, padD: 3.1 * S, padTopY,
        legBotHalf: 1.02 * S, legTopHalf: 0.78 * S,
        rLeg: 0.095 * S, rBrace: 0.048 * S, rRail: 0.032 * S,
        deckW: 2.52 * S, deckD: 2.52 * S, deckH, deckY,
        railH: 0.76 * S,
        cabinW: 1.72 * S, cabinD: 1.72 * S, cabinH, cabinBaseY,
        roofW: 2.18 * S, roofD: 2.18 * S, roofH, roofBaseY,
        turretPlinthH, yawPivotY,
        trunnionLocalY: 0.42 * S,
        fenceHalf, fenceH: 1.38 * S, gateHalfGap: 0.64 * S,
        hasPerimeterFence, hasAuxEquipment
    });

    const matConcrete = makeMat('mat_wt_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_wt_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.26, microKind: 'metal'
    });
    const matSteel = makeMat('mat_wt_steel', 'metal_hardware', {
        color: '#9AA7B4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matHazard = makeMat('mat_wt_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matCeramic = makeMat('mat_wt_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.24, metalness: 0.05
    });
    const matGlass = makeMat('mat_wt_glass', 'glass_clear', {
        color: '#88C8E0', roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matArc = makeMat('mat_wt_arc', 'emissive_core', {
        color: arcHex, roughness: 0.16, metalness: 0.05,
        emissive: arcHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: arcHex, dayEmissiveIntensity: 0.18,
        nightEmissive: arcHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_fortress;
        const gHex = rHex(applied.accentColor, p.glow);
        const aHex = rHex(applied.accentColor, p.arc);
        if (matByName.mat_wt_armor) matByName.mat_wt_armor.color.set(p.armor);
        if (matByName.mat_wt_trim) matByName.mat_wt_trim.color.set(p.trim);
        if (matByName.mat_wt_concrete) matByName.mat_wt_concrete.color.set(p.concrete);
        if (matByName.mat_wt_hazard) matByName.mat_wt_hazard.color.set(p.hazard);
        if (matByName.mat_wt_ceramic) matByName.mat_wt_ceramic.color.set(p.ceramic);
        if (matByName.mat_wt_glow) {
            matByName.mat_wt_glow.color.set(gHex);
            setDayEmissive(matByName.mat_wt_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_wt_glow, gHex, 1.65);
        }
        if (matByName.mat_wt_arc) {
            matByName.mat_wt_arc.color.set(aHex);
            setDayEmissive(matByName.mat_wt_arc, aHex, 0.18);
            setNightEmissive(matByName.mat_wt_arc, aHex, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth & Stepped Inner Pad
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const innerPad = markNamedPart(makeMesh('watchtower_inner_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.45, 0.96), matConcrete));
    innerPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(innerPad);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.46 * S, 0.04 * S, 2, 2.5, 0.86));
    const footPlateGeo = makeRoundedBox(0.30 * S, 0.06 * S, 0.30 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.legBotHalf;
            const fz = sz * L.legBotHalf;
            const ft = makeMesh(`tower_footing_${tag}`, footingGeo, matConcrete);
            ft.position.set(fx, L.padTopY + 0.12 * S, fz);
            const fp = makeMesh(`tower_foot_plate_${tag}`, footPlateGeo, matTrim);
            fp.position.set(fx, L.padTopY + 0.27 * S, fz);
            animGroup.add(ft, fp);
        }
    }
    footingGeo.dispose();
    footPlateGeo.dispose();

    // 2. Battered Steel Lattice Legs, Cross-Bracing & Access Ladder
    const legBotY = L.padTopY + 0.24 * S;
    const legTopY = L.deckY - L.deckH * 0.42;
    const midY = legBotY + (legTopY - legBotY) * 0.50;
    const legMidHalf = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * 0.50;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `tower_leg_${tag}`,
                [sx * L.legBotHalf, legBotY, sz * L.legBotHalf],
                [sx * L.legTopHalf, legTopY, sz * L.legTopHalf],
                [L.rLeg, L.rLeg * 0.88], matTrim, { parent: animGroup, embed: 0.05 * S, radialSeg: 8 }
            );
            makeStrutBetween(
                `deck_knee_brace_${tag}`,
                [sx * (L.legTopHalf + 0.06 * S), legTopY - 0.52 * S, sz * (L.legTopHalf + 0.06 * S)],
                [sx * (L.deckW * 0.44), legTopY + 0.04 * S, sz * (L.deckD * 0.44)],
                L.rBrace * 0.9, matTrim, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
        }
    }

    const braceSides = [
        { tag: 'back', aB: [-L.legBotHalf, legBotY + 0.08 * S, -L.legBotHalf], bB: [L.legBotHalf, legBotY + 0.08 * S, -L.legBotHalf], aM: [-legMidHalf, midY, -legMidHalf], bM: [legMidHalf, midY, -legMidHalf], aT: [-L.legTopHalf, legTopY - 0.06 * S, -L.legTopHalf], bT: [L.legTopHalf, legTopY - 0.06 * S, -L.legTopHalf], cross: true },
        { tag: 'left', aB: [L.legBotHalf, legBotY + 0.08 * S, -L.legBotHalf], bB: [L.legBotHalf, legBotY + 0.08 * S, L.legBotHalf], aM: [legMidHalf, midY, -legMidHalf], bM: [legMidHalf, midY, legMidHalf], aT: [L.legTopHalf, legTopY - 0.06 * S, -L.legTopHalf], bT: [L.legTopHalf, legTopY - 0.06 * S, L.legTopHalf], cross: true },
        { tag: 'right', aB: [-L.legBotHalf, legBotY + 0.08 * S, -L.legBotHalf], bB: [-L.legBotHalf, legBotY + 0.08 * S, L.legBotHalf], aM: [-legMidHalf, midY, -legMidHalf], bM: [-legMidHalf, midY, legMidHalf], aT: [-L.legTopHalf, legTopY - 0.06 * S, -L.legTopHalf], bT: [-L.legTopHalf, legTopY - 0.06 * S, L.legTopHalf], cross: true },
        { tag: 'front', aB: [-L.legBotHalf, legBotY + 0.08 * S, L.legBotHalf], bB: [L.legBotHalf, legBotY + 0.08 * S, L.legBotHalf], aM: [-legMidHalf, midY, legMidHalf], bM: [legMidHalf, midY, legMidHalf], aT: [-L.legTopHalf, legTopY - 0.06 * S, L.legTopHalf], bT: [L.legTopHalf, legTopY - 0.06 * S, L.legTopHalf], cross: false }
    ];
    for (const s of braceSides) {
        makeStrutBetween(`tie_mid_${s.tag}`, s.aM, s.bM, L.rBrace * 1.15, matTrim, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        if (s.cross) {
            makeStrutBetween(`xbrace_lo1_${s.tag}`, s.aB, s.bM, L.rBrace * 0.78, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            makeStrutBetween(`xbrace_lo2_${s.tag}`, s.bB, s.aM, L.rBrace * 0.78, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            makeStrutBetween(`xbrace_hi1_${s.tag}`, s.aM, s.bT, L.rBrace * 0.78, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            makeStrutBetween(`xbrace_hi2_${s.tag}`, s.bM, s.aT, L.rBrace * 0.78, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        } else {
            makeStrutBetween(`portal_hi1_${s.tag}`, s.aM, s.bT, L.rBrace * 0.75, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        }
    }

    // Front Access Ladder (runs from innerPad up to deck front edge)
    const ladderX = -0.34 * S;
    const ladderHalfW = 0.20 * S;
    const ladderZBot = L.legBotHalf + 0.22 * S;
    const ladderZTop = L.deckD * 0.5 + 0.04 * S;
    const ladderBotY = L.padTopY - 0.02 * S;
    const ladderTopY = L.deckY + L.deckH * 0.48;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladderX + sgn * ladderHalfW, ladderBotY, ladderZBot],
            [ladderX + sgn * ladderHalfW, ladderTopY + 0.42 * S, ladderZTop],
            0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }
    const rungCount = Math.max(6, Math.round((ladderTopY - ladderBotY) / (0.34 * S)));
    for (let i = 1; i < rungCount; i++) {
        const t = i / rungCount;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * t;
        const rz = ladderZBot + (ladderZTop - ladderZBot) * t;
        makeStrutBetween(
            `ladder_rung_${i}`,
            [ladderX - ladderHalfW, ry, rz],
            [ladderX + ladderHalfW, ry, rz],
            0.018 * S, matHazard, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
        );
    }
    // Ladder stand-off tie brackets into tower front tie-beam
    for (const sgn of [-1, 1]) {
        const midZ = (ladderZBot + ladderZTop) * 0.5;
        makeStrutBetween(
            `ladder_tie_${sgn > 0 ? 'l' : 'r'}`,
            [ladderX + sgn * ladderHalfW, midY, midZ],
            [ladderX + sgn * ladderHalfW, midY, legMidHalf],
            0.020 * S, matTrim, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    // 3. Cantilevered Observation Deck, Railings & Armored Guard Cabin
    const deck = markNamedPart(makeMesh('watchtower_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.045 * S, 2, 2.5)), matTrim));
    deck.position.set(0, L.deckY, 0);
    animGroup.add(deck);

    const deckTopY = L.deckY + L.deckH * 0.5 - 0.01 * S;
    const railHalf = L.deckW * 0.5 - 0.08 * S;
    const railPosts = [
        [-railHalf, -railHalf], [0, -railHalf], [railHalf, -railHalf],
        [railHalf, 0], [railHalf, railHalf],
        [0.12 * S, railHalf], [-0.80 * S, railHalf], [-railHalf, railHalf],
        [-railHalf, 0]
    ];
    for (let i = 0; i < railPosts.length; i++) {
        const [px, pz] = railPosts[i];
        makeStrutBetween(`deck_post_${i}`, [px, deckTopY, pz], [px, deckTopY + L.railH, pz], L.rRail, matTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }
    const railSpans = [
        [0, 2], [2, 4], [4, 5], [6, 7], [7, 0]
    ];
    for (let i = 0; i < railSpans.length; i++) {
        const [ia, ib] = railSpans[i];
        const [ax, az] = railPosts[ia];
        const [bx, bz] = railPosts[ib];
        const yOff = (i % 2 === 0) ? 0 : 0.008 * S;
        makeStrutBetween(`deck_rail_top_${i}`, [ax, deckTopY + L.railH - 0.02 * S + yOff, az], [bx, deckTopY + L.railH - 0.02 * S + yOff, bz], L.rRail * 0.9, matHazard, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`deck_rail_mid_${i}`, [ax, deckTopY + L.railH * 0.52 + yOff, az], [bx, deckTopY + L.railH * 0.52 + yOff, bz], L.rRail * 0.75, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    // Armored Cabin Core (tapered vinyl-chibi silhouette)
    const cabinMesh = markNamedPart(makeMesh('watchtower_cabin', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.06 * S, 2, 2.45, 0.94), matArmor));
    cabinMesh.position.set(0, L.cabinBaseY + L.cabinH * 0.5, 0);
    animGroup.add(cabinMesh);

    const cabinDado = makeMesh('watchtower_cabin_dado', makeRoundedBox(L.cabinW + 0.08 * S, 0.42 * S, L.cabinD + 0.08 * S, 0.04 * S, 2, 2.5), matTrim);
    cabinDado.position.set(0, L.cabinBaseY + 0.21 * S, 0);
    animGroup.add(cabinDado);

    // Panoramic Armored Observation Windows (all 4 sides for 4-view polish)
    const winY = L.cabinBaseY + L.cabinH * 0.62;
    const taperAtWin = 1 - 0.06 * ((winY - L.cabinBaseY) / L.cabinH);
    const winTilt = -Math.atan2(L.cabinD * 0.5 * 0.06, L.cabinH);
    const winW = L.cabinW * 0.72;
    const winH = 0.54 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.14 * S, 0.065 * S, 0.085 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.14 * S, winH - 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    const winCoreGeo = makeRoundedBox(winW - 0.22 * S, winH - 0.22 * S, 0.02 * S, 0.006 * S, 1, 2.6);
    const winSides = [
        { tag: 'f', x: 0, z: L.cabinD * 0.5 * taperAtWin + 0.045 * S, ry: 0 },
        { tag: 'l', x: L.cabinW * 0.5 * taperAtWin + 0.045 * S, z: 0, ry: Math.PI * 0.5 },
        { tag: 'r', x: -(L.cabinW * 0.5 * taperAtWin + 0.045 * S), z: 0, ry: -Math.PI * 0.5 }
    ];
    for (const w of winSides) {
        const wf = makeMesh(`cabin_win_frame_${w.tag}`, winFrameGeo, matTrim);
        wf.position.set(w.x, winY, w.z);
        wf.rotation.set(0, w.ry, 0);
        wf.rotateX(winTilt);
        const wc = makeMesh(`cabin_win_glow_${w.tag}`, winCoreGeo, matGlow, false);
        wc.position.set(w.x + Math.sin(w.ry) * 0.004 * S, winY, w.z + Math.cos(w.ry) * 0.004 * S);
        wc.rotation.set(0, w.ry, 0);
        wc.rotateX(winTilt);
        const wg = makeMesh(`cabin_win_glass_${w.tag}`, winGlassGeo, matGlass, false);
        wg.position.set(w.x + Math.sin(w.ry) * 0.028 * S, winY, w.z + Math.cos(w.ry) * 0.028 * S);
        wg.rotation.set(0, w.ry, 0);
        wg.rotateX(winTilt);
        animGroup.add(wf, wc, wg);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winCoreGeo.dispose();

    // Back-3/4 Polish: Armored Blast Hatch & Louver Vent on -Z Cabin Wall
    const backHatchY = L.cabinBaseY + 0.72 * S;
    const taperBack = 1 - 0.06 * ((backHatchY - L.cabinBaseY) / L.cabinH);
    const backHatch = markNamedPart(makeMesh('cabin_back_hatch', makeRecessedPanel(0.68 * S, 1.06 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S), matTrim));
    backHatch.position.set(-0.22 * S, backHatchY, -(L.cabinD * 0.5 * taperBack + 0.05 * S));
    backHatch.rotation.y = Math.PI;
    animGroup.add(backHatch);
    makeStrutBetween(
        'cabin_hatch_handle',
        [-0.02 * S, backHatchY - 0.10 * S, -(L.cabinD * 0.5 * taperBack + 0.12 * S)],
        [-0.02 * S, backHatchY + 0.12 * S, -(L.cabinD * 0.5 * taperBack + 0.12 * S)],
        0.018 * S, matHazard, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 }
    );
    const backVent = makeMesh('cabin_back_vent', makeRecessedPanel(0.42 * S, 0.48 * S, 0.12 * S, 0.05 * S, 0.06 * S, 0.012 * S), matSteel);
    backVent.position.set(0.42 * S, L.cabinBaseY + 0.90 * S, -(L.cabinD * 0.5 * taperBack + 0.04 * S));
    backVent.rotation.y = Math.PI;
    animGroup.add(backVent);

    // Armored Overhanging Roof + Circular Turret Ring Base
    const roofMesh = markNamedPart(makeMesh('watchtower_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.055 * S, 2, 2.4, 0.88)), matArmor));
    roofMesh.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(roofMesh);

    const roofFascia = makeMesh('watchtower_roof_fascia', makeRoundedBox(L.roofW + 0.06 * S, 0.09 * S, L.roofD + 0.06 * S, 0.025 * S, 1, 2.5), matTrim);
    roofFascia.position.set(0, L.roofBaseY + 0.06 * S, 0);
    animGroup.add(roofFascia);

    const turretRingGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.58 * S, 0.05 * S], [0.50 * S, L.turretPlinthH], [0, L.turretPlinthH]
    ], 16, null, 35);
    const turretRing = markNamedPart(makeMesh('turret_base_ring', turretRingGeo, matTrim));
    turretRing.position.set(0, L.roofBaseY + L.roofH - 0.02 * S, 0);
    animGroup.add(turretRing);

    // 4. Rotary Searchlight Turret (Mandatory rotary_mechanism Rig — 360-deg Clear Sweep)
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
    });

    const slewDeckGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.09 * S], [0.38 * S, 0.14 * S], [0, 0.14 * S]
    ], 16, null, 35);
    const slewDeck = markNamedPart(makeMesh('searchlight_turntable', slewDeckGeo, matArmor));
    turretYawPivot.add(slewDeck);

    const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.trunnionLocalY + 0.08 * S, 0.24 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`searchlight_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeCheekGeo, matTrim);
        cheek.position.set(sgn * 0.30 * S, L.trunnionLocalY * 0.5 + 0.06 * S, 0);
        turretYawPivot.add(cheek);
    }
    yokeCheekGeo.dispose();

    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 25] }
    });
    const searchlightOffset = makeOffsetGroup(barrelPitchPivot, 'searchlight_offset', { rot: [0.22, 0, 0] });

    const lampDrumGeo = makeLatheProfile([
        [0, -0.32 * S], [0.16 * S, -0.32 * S], [0.24 * S, -0.22 * S],
        [0.27 * S, 0.14 * S], [0.31 * S, 0.26 * S], [0.26 * S, 0.28 * S], [0, 0.22 * S]
    ], 16, null, 35);
    const lampDrum = markNamedPart(makeMesh('searchlight_housing', lampDrumGeo, matArmor));
    lampDrum.rotation.x = Math.PI * 0.5;
    searchlightOffset.add(lampDrum);

    const lampCollar = makeMesh('searchlight_trunnion_pin', makeRoundedBox(0.68 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5), matSteel);
    searchlightOffset.add(lampCollar);

    const lampLensGeo = makeLatheProfile([
        [0, 0], [0.23 * S, 0], [0.22 * S, 0.04 * S], [0, 0.06 * S]
    ], 14, null, 35);
    const lampLens = markNamedPart(makeMesh('searchlight_lens', lampLensGeo, matGlow, false));
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(0, 0, 0.22 * S);
    searchlightOffset.add(lampLens);

    // Protective Cross-Cage Bars in Front of Searchlight Lens
    makeStrutBetween('searchlight_grille_h', [-0.25 * S, 0, 0.29 * S], [0.25 * S, 0, 0.29 * S], 0.014 * S, matTrim, { parent: searchlightOffset, embed: 0.01 * S, radialSeg: 6 });
    makeStrutBetween('searchlight_grille_v', [0, -0.25 * S, 0.305 * S], [0, 0.25 * S, 0.305 * S], 0.014 * S, matTrim, { parent: searchlightOffset, embed: 0.01 * S, radialSeg: 6 });

    const beaconPod = makeMesh('searchlight_beacon', makeRoundedBox(0.14 * S, 0.10 * S, 0.20 * S, 0.025 * S, 1, 2.5), matHazard);
    beaconPod.position.set(0, 0.28 * S, -0.04 * S);
    searchlightOffset.add(beaconPod);

    // 5. Sector Stencil Decal on Front Cabin Fascia
    const sectorDecalMat = makeCanvasDecal('mat_wt_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(28, 28, w - 56, 56);
        ctx.fillStyle = '#1E2328';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, 58, w - 72);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('WATCHTOWER', w * 0.5, h * 0.64, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('cabin_sector_plaque', roofFascia, sectorDecalMat, [1.12 * S, 0.08 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Electrified Barbed-Wire Perimeter Fence (Structure Knob)
    if (hasPerimeterFence) {
        const fh = L.fenceHalf;
        const gGap = L.gateHalfGap;
        const postBaseY = L.plinthH - 0.02 * S;
        const postTopY = postBaseY + L.fenceH;
        const armOut = 0.22 * S;
        const armUp = 0.26 * S;

        // Ordered perimeter posts with a front gate gap on +Z between [-gGap, fh] and [gGap, fh]
        const fencePosts = [
            { id: 'fl_gate', x: gGap, z: fh, ox: 0, oz: 1 },
            { id: 'fl_corner', x: fh, z: fh, ox: 0.71, oz: 0.71 },
            { id: 'l_mid', x: fh, z: 0, ox: 1, oz: 0 },
            { id: 'bl_corner', x: fh, z: -fh, ox: 0.71, oz: -0.71 },
            { id: 'b_mid', x: 0, z: -fh, ox: 0, oz: -1 },
            { id: 'br_corner', x: -fh, z: -fh, ox: -0.71, oz: -0.71 },
            { id: 'r_mid', x: -fh, z: 0, ox: -1, oz: 0 },
            { id: 'fr_corner', x: -fh, z: fh, ox: -0.71, oz: 0.71 },
            { id: 'fr_gate', x: -gGap, z: fh, ox: 0, oz: 1 }
        ];

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.fenceH, 0.11 * S, 0.02 * S, 1, 2.5));
        const postBaseGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.03 * S, 1, 2.5);
        const insulGeo = makeLatheProfile([
            [0, -0.04 * S], [0.042 * S, -0.035 * S], [0.026 * S, 0], [0.042 * S, 0.035 * S], [0, 0.04 * S]
        ], 10, null, 35);

        for (let i = 0; i < fencePosts.length; i++) {
            const p = fencePosts[i];
            const pb = makeMesh(`fence_base_${p.id}`, postBaseGeo, matConcrete);
            pb.position.set(p.x, postBaseY + 0.08 * S, p.z);
            const pm = makeMesh(`fence_post_${p.id}`, postGeo, matTrim);
            pm.position.set(p.x, postBaseY + L.fenceH * 0.5, p.z);
            animGroup.add(pb, pm);

            // Outward-canted barbed-wire Y-arm
            const tipX = p.x + p.ox * armOut;
            const tipY = postTopY + armUp;
            const tipZ = p.z + p.oz * armOut;
            makeStrutBetween(`fence_arm_${p.id}`, [p.x, postTopY - 0.04 * S, p.z], [tipX, tipY, tipZ], 0.028 * S, matTrim, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

            // Ceramic high-voltage insulators along post + corner voltage beacon
            for (const fFrac of [0.35, 0.65, 0.92]) {
                const ins = makeMesh(`fence_insul_${p.id}_${Math.round(fFrac * 100)}`, insulGeo, matCeramic);
                ins.position.set(p.x + p.ox * 0.07 * S, postBaseY + L.fenceH * fFrac, p.z + p.oz * 0.07 * S);
                animGroup.add(ins);
            }
            if (p.id.includes('corner') || p.id.includes('gate')) {
                const node = makeMesh(`fence_hv_node_${p.id}`, insulGeo, matArc, false);
                node.scale.set(1.15, 1.25, 1.15);
                node.position.set(tipX, tipY + 0.02 * S, tipZ);
                animGroup.add(node);
            }
        }
        postGeo.dispose(); postBaseGeo.dispose(); insulGeo.dispose();

        // Electrified Wire Rails, Concrete Curb Blocks & Helical Concertina Barbed Wire between consecutive posts
        const wireFracs = [0.35, 0.65, 0.92];
        for (let i = 0; i < fencePosts.length - 1; i++) {
            const a = fencePosts[i];
            const b = fencePosts[i + 1];
            const dx = b.x - a.x;
            const dz = b.z - a.z;
            const spanLen = Math.hypot(dx, dz);
            const midX = (a.x + b.x) * 0.5;
            const midZ = (a.z + b.z) * 0.5;
            const angY = Math.atan2(dx, dz);

            // Low concrete jersey-curb between posts
            const curb = makeMesh(`fence_curb_${i}`, makeRoundedBox(0.18 * S, 0.22 * S, Math.max(0.2 * S, spanLen - 0.22 * S), 0.03 * S, 1, 2.5, 0.85), matConcrete);
            curb.position.set(midX, postBaseY + 0.11 * S, midZ);
            curb.rotation.y = angY;
            animGroup.add(curb);

            // 3 Tensioned Electrified Wire Strands
            for (let w = 0; w < wireFracs.length; w++) {
                const wy = postBaseY + L.fenceH * wireFracs[w];
                makeStrutBetween(
                    `fence_wire_${i}_${w}`,
                    [a.x, wy, a.z], [b.x, wy, b.z],
                    0.013 * S, matSteel, { parent: animGroup, embed: 0.01 * S, radialSeg: 5 }
                );
            }

            // Helical Concertina Barbed-Wire Coil along the canted overhang
            const tipA = [a.x + a.ox * armOut, postTopY + armUp * 0.88, a.z + a.oz * armOut];
            const tipB = [b.x + b.ox * armOut, postTopY + armUp * 0.88, b.z + b.oz * armOut];
            const perpX = -dz / spanLen;
            const perpZ = dx / spanLen;
            const coilPts = [];
            const coilSteps = 18;
            const coilTurns = Math.max(3, Math.round(spanLen / (0.42 * S)));
            const rCoil = 0.12 * S;
            for (let k = 0; k <= coilSteps; k++) {
                const u = k / coilSteps;
                const theta = u * Math.PI * 2 * coilTurns;
                const cx = tipA[0] + (tipB[0] - tipA[0]) * u + perpX * Math.cos(theta) * rCoil;
                const cy = tipA[1] + (tipB[1] - tipA[1]) * u + Math.sin(theta) * rCoil;
                const cz = tipA[2] + (tipB[2] - tipA[2]) * u + perpZ * Math.cos(theta) * rCoil;
                coilPts.push([cx, cy, cz]);
            }
            const coilGeo = makeTaperedTube(coilPts, 0.015 * S, 18, 4, { profile: 'ribbon', aspect: 1.5, capEnds: true });
            const coilMesh = makeMesh(`barbed_coil_${i}`, coilGeo, matSteel);
            animGroup.add(coilMesh);

            // Subtle High-Voltage Electric Arc on Front-Left & Front-Right Fence Spans in Night Mode
            if (nightMode && (i === 0 || i === fencePosts.length - 2)) {
                const arcGeo = makeLightningBoltGeo(
                    [a.x + a.ox * armOut * 0.6, postBaseY + L.fenceH * 0.92, a.z + a.oz * armOut * 0.6],
                    [b.x + b.ox * armOut * 0.6, postBaseY + L.fenceH * 0.92, b.z + b.oz * armOut * 0.6],
                    { segments: 7, jaggedness: 0.07 * S, radius: 0.014 * S, branches: 1, seed: 101 + i }
                );
                const arcMesh = makeMesh(`fence_hv_arc_${i}`, arcGeo, matArc, false);
                arcMesh.userData.allowFloat = true;
                animGroup.add(arcMesh);
            }
        }

        // High-Voltage Warning Sign Plate Mounted on Front-Right Fence Span (+Z)
        const signX = -(gGap + fh) * 0.5;
        const signPlate = markNamedPart(makeMesh('fence_warning_sign', makeRoundedBox(0.58 * S, 0.42 * S, 0.04 * S, 0.012 * S, 1, 2.5), matTrim));
        signPlate.position.set(signX, postBaseY + L.fenceH * 0.62, fh + 0.03 * S);
        animGroup.add(signPlate);

        const hvDecalMat = makeCanvasDecal('mat_wt_hv_sign', (ctx, w, h) => {
            ctx.fillStyle = '#EAB324';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#1E2226';
            ctx.lineWidth = 18;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = '#1E2226';
            ctx.fillRect(28, 28, w - 56, 62);
            ctx.fillStyle = '#EAB324';
            ctx.font = 'bold 42px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('DANGER', w * 0.5, 60, w - 72);
            // Lightning bolt icon
            ctx.fillStyle = '#D9342B';
            ctx.beginPath();
            ctx.moveTo(w * 0.54, 108);
            ctx.lineTo(w * 0.42, 188);
            ctx.lineTo(w * 0.51, 188);
            ctx.lineTo(w * 0.45, 256);
            ctx.lineTo(w * 0.60, 168);
            ctx.lineTo(w * 0.51, 168);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#1E2226';
            ctx.font = 'bold 34px sans-serif';
            ctx.fillText('HIGH VOLTAGE', w * 0.5, h - 52, w - 64);
        }, { width: 384, height: 320, roughness: 0.40, metalness: 0.10 });
        mountSurfaceDecal('fence_hv_decal', signPlate, hvDecalMat, [0.52 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Hero Asymmetric Auxiliary Equipment: HV Transformer Cabinet, Conduit & PA Loudspeaker
    if (hasAuxEquipment) {
        const tx = -L.legBotHalf - 0.54 * S;
        const tz = -0.32 * S;
        const tBaseY = L.plinthH - 0.02 * S;
        const tH = 0.88 * S;
        const transformer = markNamedPart(makeMesh('hv_transformer_box', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, tH, 0.78 * S, 0.04 * S, 2, 2.5)), matArmor));
        transformer.position.set(tx, tBaseY + tH * 0.5, tz);
        animGroup.add(transformer);

        const meterPanel = makeMesh('hv_transformer_panel', makeRecessedPanel(0.42 * S, 0.46 * S, 0.08 * S, 0.045 * S, 0.045 * S, 0.01 * S), matTrim);
        meterPanel.position.set(tx, tBaseY + tH * 0.56, tz + 0.40 * S);
        animGroup.add(meterPanel);

        const statusLed = makeMesh('hv_transformer_led', makeRoundedBox(0.14 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.5), matArc, false);
        statusLed.position.set(tx, tBaseY + tH * 0.66, tz + 0.43 * S);
        animGroup.add(statusLed);

        const bushGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.045 * S, 0.08 * S], [0.060 * S, 0.14 * S], [0.035 * S, 0.22 * S], [0, 0.24 * S]
        ], 10, null, 35);
        for (const dz of [-0.18 * S, 0, 0.18 * S]) {
            const bush = makeMesh(`hv_bushing_${Math.round(dz * 100)}`, bushGeo, matCeramic);
            bush.position.set(tx, tBaseY + tH - 0.02 * S, tz + dz);
            animGroup.add(bush);
        }
        bushGeo.dispose();

        // Heavy Curved Armored Conduit from Transformer to Tower Leg
        const conduitGeo = makeTaperedTube([
            [tx + 0.30 * S, tBaseY + 0.24 * S, tz],
            [tx + 0.46 * S, tBaseY + 0.28 * S, tz - 0.12 * S],
            [-L.legBotHalf, L.padTopY + 0.36 * S, -L.legBotHalf * 0.65],
            [-L.legBotHalf, legBotY + 0.42 * S, -L.legBotHalf]
        ], 0.042 * S, 12, 8, { capEnds: true });
        const conduitMesh = makeMesh('hv_power_conduit', conduitGeo, matTrim);
        animGroup.add(conduitMesh);

        // Side-Mounted PA Loudspeaker Horn on +X Cabin Wall (strictly below yawPivotY for 360-deg turret clearance)
        const spkX = L.cabinW * 0.5 + 0.22 * S;
        const spkY = L.cabinBaseY + L.cabinH * 0.80;
        const spkZ = 0.28 * S;
        makeStrutBetween('loudspeaker_bracket', [L.cabinW * 0.44, spkY, spkZ], [spkX, spkY, spkZ], 0.024 * S, matTrim, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        const hornGeo = makeLatheProfile([
            [0, -0.14 * S], [0.06 * S, -0.14 * S], [0.09 * S, -0.02 * S], [0.18 * S, 0.18 * S], [0.15 * S, 0.19 * S], [0, 0.08 * S]
        ], 12, null, 35);
        const hornMesh = markNamedPart(makeMesh('cabin_pa_loudspeaker', hornGeo, matSteel));
        hornMesh.rotation.set(Math.PI * 0.5 + 0.18, 0.35, 0);
        hornMesh.position.set(spkX, spkY, spkZ);
        animGroup.add(hornMesh);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.fenceHalf + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.roofH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', searchlightOffset, [0, 0, 0.32 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.plinthW * 0.5 + 0.15 * S, L.plinthH + 0.35 * S, -0.32 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, innerPad], { name: 'col_wt_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deck, cabinMesh, roofMesh], { name: 'col_wt_upper_cabin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_wt_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}