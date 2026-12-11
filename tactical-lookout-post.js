// Asset: tactical_lookout_post | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stylized tactical lookout post with tapered bunker base,
// elevated armored observation deck, 360-deg rotating searchlight turret, and outboard comms/radar.

export const meta = {
    id: 'tactical_lookout_post',
    name: 'Tactical Lookout Post',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_searchlight', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tactical', 'lookout', 'watchtower', 'outpost', 'military', 'rts', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.6, step: 0.2 },
        hasSandbagsAndComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Post',
            values: { colorway: 'olive_drab', accentColor: '', towerHeight: 2.8, hasSandbagsAndComms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Stand',
            values: { colorway: 'desert_sand', accentColor: '', towerHeight: 2.2, hasSandbagsAndComms: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Arctic Watchtower',
            values: { colorway: 'arctic_slate', accentColor: '', towerHeight: 3.6, hasSandbagsAndComms: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Searchlight Alert',
            values: { colorway: 'olive_drab', accentColor: '#FF9E2C', towerHeight: 3.0, hasSandbagsAndComms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Stripped Tower',
            values: { colorway: 'desert_sand', accentColor: '#00E5FF', towerHeight: 3.2, hasSandbagsAndComms: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_radar_bunker', 'armored_supply_depot', 'field_comms_relay', 'perimeter_guard_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.2, 3.6, 2.8);
    const hasSandbagsAndComms = options.hasSandbagsAndComms !== undefined ? Boolean(options.hasSandbagsAndComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSandbagsAndComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4E6346', concrete: '#7D848C', trim: '#384047', sandbag: '#B9A37C', steel: '#A8B4C0', glow: '#FF9E2C', glass: '#7FC8E8' },
        desert_sand: { armor: '#B59668', concrete: '#9E9382', trim: '#47423B', sandbag: '#CBB48C', steel: '#AEB5BC', glow: '#00E5FF', glass: '#85C7D8' },
        arctic_slate: { armor: '#6E8296', concrete: '#9AA4AE', trim: '#323A44', sandbag: '#C4C8CC', steel: '#BCC8D4', glow: '#00E5FF', glass: '#9ED8F5' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const padH = 0.14 * S;
    const baseBotY = plinthH + padH - 0.02 * S;
    const baseH = towerHeight * 0.46 * S;
    const bunkerTopY = baseBotY + baseH;
    const deckBotY = baseBotY + towerHeight * S;
    const deckH = 0.24 * S;
    const deckTopY = deckBotY + deckH - 0.015 * S;
    const parapetH = 0.62 * S;
    const pillarH = 1.38 * S;
    const roofBotY = deckTopY + pillarH - 0.02 * S;
    const roofH = 0.22 * S;
    const roofCrownH = 0.14 * S;
    const roofCrownTopY = roofBotY + roofH + roofCrownH - 0.02 * S;
    const slewY = roofCrownTopY + 0.14 * S;

    const L = strictLayout({
        S,
        wallTaper: Math.min(0.92, roleProfile.wallTaper || 0.90),
        plinthW: 3.80 * S, plinthH, plinthD: 3.80 * S,
        padW: 2.86 * S, padH, padD: 2.86 * S,
        baseBotY, baseW: 1.92 * S, baseH, baseD: 1.92 * S, bunkerTopY,
        hatchW: 0.86 * S, hatchH: 1.10 * S, hatchD: 0.24 * S, hatchRecess: 0.10 * S,
        coreW: 1.16 * S, coreD: 1.16 * S,
        deckBotY, deckW: 2.68 * S, deckH, deckD: 2.68 * S, deckTopY,
        parapetH, pillarH, cabinW: 2.18 * S, cabinD: 2.18 * S,
        roofBotY, roofW: 2.98 * S, roofH, roofD: 2.98 * S,
        roofCrownW: 2.22 * S, roofCrownH, roofCrownD: 2.22 * S, roofCrownTopY,
        slewY, rTurret: 0.48 * S, trunnionH: 0.34 * S,
        rSpotter: 0.22 * S, spotterLen: 0.62 * S,
        rDish: 0.36 * S
    });

    const matConcrete = makeMat('mat_lookout_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_lookout_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_lookout_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.36, microKind: 'metal', hdrMetalness: 0.72
    });
    const matSteel = makeMat('mat_lookout_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSandbag = makeMat('mat_lookout_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lookout_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_lookout_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lookout_armor) matByName.mat_lookout_armor.color.set(p.armor);
        if (matByName.mat_lookout_concrete) matByName.mat_lookout_concrete.color.set(p.concrete);
        if (matByName.mat_lookout_trim) matByName.mat_lookout_trim.color.set(p.trim);
        if (matByName.mat_lookout_sandbag) matByName.mat_lookout_sandbag.color.set(p.sandbag);
        if (matByName.mat_lookout_steel) matByName.mat_lookout_steel.color.set(p.steel);
        if (matByName.mat_lookout_glass) matByName.mat_lookout_glass.color.set(p.glass);
        if (matByName.mat_lookout_glow) {
            matByName.mat_lookout_glow.color.set(g);
            setDayEmissive(matByName.mat_lookout_glow, g, 0.24);
            setNightEmissive(matByName.mat_lookout_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Plinth & Concrete Foundation Pad
    const plinth = markNamedPart(makeMesh('lookout_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.35), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const concretePad = markNamedPart(makeMesh('lookout_concrete_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.45)), matConcrete));
    concretePad.position.set(0, L.plinthH + L.padH * 0.5 - 0.01 * S, 0);
    animGroup.add(concretePad);

    // 2. Tapered Lower Bunker Core & Corner Buttresses
    const baseBunker = markNamedPart(makeMesh('lookout_base_bunker', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.06 * S, 2, 2.45, L.wallTaper)), matConcrete));
    baseBunker.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseBunker);

    const baseCollar = makeMesh('lookout_bunker_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * L.wallTaper + 0.14 * S, 0.14 * S, L.baseD * L.wallTaper + 0.14 * S, 0.03 * S, 2, 2.5)), matTrim);
    baseCollar.position.set(0, L.bunkerTopY - 0.04 * S, 0);
    animGroup.add(baseCollar);

    const footGeo = makeRoundedBox(0.28 * S, 0.10 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const footX = sx * (L.padW * 0.40);
            const footZ = sz * (L.padD * 0.40);
            const foot = makeMesh(`bunker_buttress_foot_${tag}`, footGeo, matTrim);
            foot.position.set(footX, L.plinthH + L.padH + 0.03 * S, footZ);
            animGroup.add(foot);
            makeStrutBetween(
                `bunker_buttress_${tag}`,
                [footX, L.plinthH + L.padH + 0.04 * S, footZ],
                [sx * (L.baseW * 0.43), L.bunkerTopY - 0.18 * S, sz * (L.baseD * 0.43)],
                [0.075 * S, 0.062 * S],
                matTrim,
                { parent: animGroup, embed: 0.04 * S }
            );
        }
    }
    footGeo.dispose();

    // Recessed Front Entry Hatch (strictly proud of tapered bunker wall)
    const hatchBotY = L.baseBotY + 0.04 * S;
    const zWallAtHatchBot = L.baseD * 0.5 * (1 - (1 - L.wallTaper) * ((hatchBotY - L.baseBotY) / L.baseH));
    const hatchCenterZ = zWallAtHatchBot + 0.025 * S;
    const entryHatch = markNamedPart(makeMesh(
        'lookout_entry_hatch',
        makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.09 * S, L.hatchRecess, 0.02 * S),
        matTrim
    ));
    entryHatch.position.set(0, hatchBotY + L.hatchH * 0.5, hatchCenterZ);
    animGroup.add(entryHatch);

    const doorPlate = makeMesh('lookout_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW - 0.22 * S, L.hatchH - 0.22 * S, 0.05 * S, 0.015 * S, 1, 2.5)), matArmor);
    doorPlate.position.set(0, hatchBotY + L.hatchH * 0.5, hatchCenterZ + L.hatchD * 0.5 - L.hatchRecess + 0.025 * S);
    animGroup.add(doorPlate);

    const wheelGeo = makeLatheProfile([[0, -0.02 * S], [0.09 * S, -0.02 * S], [0.09 * S, 0.02 * S], [0, 0.02 * S]], 10);
    const doorWheel = makeMesh('lookout_door_wheel', wheelGeo, matSteel);
    doorWheel.rotation.x = Math.PI * 0.5;
    doorWheel.position.set(0.16 * S, hatchBotY + L.hatchH * 0.48, hatchCenterZ + L.hatchD * 0.5 - L.hatchRecess + 0.06 * S);
    animGroup.add(doorWheel);

    const hatchBadgeMat = makeCanvasDecal('mat_lookout_hatch_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3036';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 22, h);
            ctx2d.lineTo(i + 22 + h * 0.6, 0);
            ctx2d.lineTo(i + h * 0.6, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#22282E';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = `bold ${Math.round(h * 0.36)}px monospace`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 07', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('lookout_hatch_badge', doorPlate, hatchBadgeMat, [0.46 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.22 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 3. Central Access Core & Flared Steel Support Struts
    const midH = L.deckBotY - L.bunkerTopY + 0.08 * S;
    const coreShaft = markNamedPart(makeMesh('lookout_access_core', makeRoundedBox(L.coreW, midH, L.coreD, 0.05 * S, 2, 2.45, 0.94), matArmor));
    coreShaft.position.set(0, L.bunkerTopY + midH * 0.5 - 0.04 * S, 0);
    animGroup.add(coreShaft);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `deck_support_strut_${tag}`,
                [sx * (L.baseW * 0.36), L.bunkerTopY - 0.06 * S, sz * (L.baseD * 0.36)],
                [sx * (L.deckW * 0.42), L.deckBotY + 0.04 * S, sz * (L.deckD * 0.42)],
                [0.085 * S, 0.075 * S],
                matTrim,
                { parent: animGroup, embed: 0.04 * S }
            );
        }
    }

    // Rear Steel Access Ladder (-Z Back-3/4 Polish)
    const ladZ = -(L.baseD * 0.5 + 0.16 * S);
    const ladBotY = L.plinthH + L.padH;
    const ladTopY = L.deckBotY + 0.08 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.22 * S, ladBotY, ladZ],
            [sx * 0.22 * S, ladTopY, ladZ],
            0.026 * S,
            matSteel,
            { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `rear_ladder_tie_bot_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.22 * S, L.bunkerTopY - 0.22 * S, ladZ],
            [sx * 0.22 * S, L.bunkerTopY - 0.22 * S, -(L.baseD * 0.42)],
            0.022 * S,
            matTrim,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            `rear_ladder_tie_top_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.22 * S, L.deckBotY - 0.12 * S, ladZ],
            [sx * 0.22 * S, L.deckBotY - 0.12 * S, -(L.coreD * 0.46)],
            0.022 * S,
            matTrim,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    const rungCount = Math.max(5, Math.round((ladTopY - ladBotY) / (0.34 * S)));
    const rungGeo = makeRoundedBox(0.42 * S, 0.036 * S, 0.036 * S, 0.01 * S, 1, 2.5);
    for (let r = 0; r < rungCount; r++) {
        const ry = ladBotY + ((r + 0.6) / rungCount) * (ladTopY - ladBotY - 0.12 * S);
        const rung = makeMesh(`rear_ladder_rung_${r + 1}`, rungGeo, matSteel);
        rung.position.set(0, ry, ladZ);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 4. Armored Observation Deck, Parapet & Panoramic Cabin
    const deckSlab = markNamedPart(makeMesh('lookout_deck_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.4)), matTrim));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const ribX = makeMesh('deck_under_rib_x', makeRoundedBox(L.deckW - 0.30 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.5), matSteel);
    ribX.position.set(0, L.deckBotY - 0.03 * S, 0);
    const ribZ = makeMesh('deck_under_rib_z', makeRoundedBox(0.16 * S, 0.08 * S, L.deckD - 0.30 * S, 0.02 * S, 1, 2.5), matSteel);
    ribZ.position.set(0, L.deckBotY - 0.045 * S, 0);
    animGroup.add(ribX, ribZ);

    const parapetBase = markNamedPart(makeMesh('lookout_parapet_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.24 * S, L.parapetH, L.cabinD + 0.24 * S, 0.05 * S, 2, 2.45, 1.04)), matArmor));
    parapetBase.position.set(0, L.deckTopY + L.parapetH * 0.5, 0);
    animGroup.add(parapetBase);

    const parapetRail = makeMesh('lookout_parapet_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.36 * S, 0.09 * S, L.cabinD + 0.36 * S, 0.025 * S, 2, 2.5)), matTrim);
    parapetRail.position.set(0, L.deckTopY + L.parapetH + 0.02 * S, 0);
    animGroup.add(parapetRail);

    // Interior Tactical Console Core & Ballistic Glass Band
    const glassH = L.pillarH - L.parapetH - 0.04 * S;
    const glassY = L.deckTopY + L.parapetH + glassH * 0.5;
    const innerCore = makeMesh('lookout_interior_core', makeRoundedBox(L.cabinW - 0.34 * S, glassH + 0.12 * S, L.cabinD - 0.34 * S, 0.04 * S, 1, 2.5), matTrim);
    innerCore.position.set(0, glassY, 0);
    const consoleGlow = makeMesh('lookout_console_glow', makeRoundedBox(L.cabinW - 0.28 * S, 0.14 * S, L.cabinD - 0.28 * S, 0.02 * S, 1, 2.5), matGlow, false);
    consoleGlow.position.set(0, L.deckTopY + L.parapetH + 0.18 * S, 0);
    const glassBand = markNamedPart(makeMesh('lookout_ballistic_glass', makeRoundedBox(L.cabinW - 0.04 * S, glassH, L.cabinD - 0.04 * S, 0.03 * S, 1, 2.6), matGlass, false));
    glassBand.position.set(0, glassY, 0);
    animGroup.add(innerCore, consoleGlow, glassBand);

    // 4 Corner Armored Pillars + Sloped Storm Visors
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.pillarH + 0.04 * S, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`cabin_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matTrim);
            p.position.set(sx * (L.cabinW * 0.48), L.deckTopY + L.pillarH * 0.5, sz * (L.cabinD * 0.48));
            animGroup.add(p);
        }
    }
    pillarGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.36 * S, 0.07 * S, 0.34 * S, 0.02 * S, 1, 2.5));
    for (const [tag, vx, vz, ry] of [
        ['f', 0, L.cabinD * 0.5 + 0.12 * S, 0],
        ['b', 0, -(L.cabinD * 0.5 + 0.12 * S), Math.PI],
        ['l', L.cabinW * 0.5 + 0.12 * S, 0, Math.PI * 0.5],
        ['r', -(L.cabinW * 0.5 + 0.12 * S), 0, -Math.PI * 0.5]
    ]) {
        const visor = makeMesh(`cabin_storm_visor_${tag}`, visorGeo, matArmor);
        visor.position.set(vx, L.roofBotY - 0.04 * S, vz);
        visor.rotation.set(0, ry, 0);
        visor.rotateX(0.32);
        animGroup.add(visor);
    }
    visorGeo.dispose();

    // Front Parapet Tactical Stencil Decal
    const stencilMat = makeCanvasDecal('mat_lookout_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.armor, primaryColor: '#E6B84C', accentColor: glowHex });
        ctx2d.fillStyle = 'rgba(28, 34, 40, 0.86)';
        ctx2d.fillRect(w * 0.10, h * 0.24, w * 0.80, h * 0.52);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.10, h * 0.24, w * 0.80, h * 0.52);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = `bold ${Math.round(h * 0.30)}px monospace`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP-07', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('lookout_parapet_stencil', parapetBase, stencilMat, [0.84 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Overhanging Armored Roof, Stepped Crown & Top-Down Details
    const roofSlab = markNamedPart(makeMesh('lookout_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.06 * S, 2, 2.4, 0.92)), matArmor));
    roofSlab.position.set(0, L.roofBotY + L.roofH * 0.5, 0);
    animGroup.add(roofSlab);

    const roofCrown = markNamedPart(makeMesh('lookout_roof_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.roofCrownW, L.roofCrownH, L.roofCrownD, 0.04 * S, 2, 2.45)), matTrim));
    roofCrown.position.set(0, L.roofBotY + L.roofH + L.roofCrownH * 0.5 - 0.02 * S, 0);
    animGroup.add(roofCrown);

    const roofVentGeo = makeRecessedPanel(0.46 * S, 0.08 * S, 0.58 * S, 0.06 * S, 0.04 * S, 0.014 * S, { upAxis: '+y' });
    for (const [vTag, vx, vz] of [['l', 0.72 * S, -0.58 * S], ['r', -0.72 * S, -0.58 * S]]) {
        const vent = makeMesh(`roof_cooling_vent_${vTag}`, roofVentGeo, matSteel);
        vent.position.set(vx, L.roofCrownTopY + 0.02 * S, vz);
        animGroup.add(vent);
    }
    roofVentGeo.dispose();

    const roofHatch = makeMesh('roof_service_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.07 * S, 0.54 * S, 0.02 * S, 1, 2.5)), matArmor);
    roofHatch.position.set(-0.66 * S, L.roofCrownTopY + 0.02 * S, 0.56 * S);
    animGroup.add(roofHatch);

    // 6. 360-Deg Rotating Tactical Searchlight & Sensor Turret (rotary_mechanism)
    const slewPedGeo = makeLatheProfile([
        [0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.06, 0.12 * S], [L.rTurret * 0.94, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const slewPedestal = markNamedPart(makeMesh('turret_slew_pedestal', slewPedGeo, matTrim));
    slewPedestal.position.set(0, L.roofCrownTopY - 0.02 * S, 0);
    animGroup.add(slewPedestal);

    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y' }
    });

    const turretDeck = markNamedPart(makeMesh('turret_rotary_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rTurret * 1.72, 0.14 * S, L.rTurret * 1.72, 0.04 * S, 2, 2.45)), matArmor));
    turretDeck.position.set(0, 0.07 * S, 0);
    turretYawPivot.add(turretDeck);

    const counterWeight = makeMesh('turret_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.30 * S, 0.03 * S, 2, 2.5)), matTrim);
    counterWeight.position.set(0, 0.22 * S, -0.34 * S);
    turretYawPivot.add(counterWeight);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.trunnionH + 0.08 * S, 0.30 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
        cheek.position.set(sgn * (L.rSpotter + 0.10 * S), 0.10 * S + L.trunnionH * 0.5, 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const beaconPost = makeMesh('turret_beacon_post', makeRoundedBox(0.08 * S, 0.16 * S, 0.08 * S, 0.02 * S, 1, 2.5), matSteel);
    beaconPost.position.set(-0.20 * S, 0.42 * S, -0.34 * S);
    const beaconBulb = makeMesh('turret_warning_beacon', makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.2 }), matGlow, false);
    beaconBulb.position.set(-0.20 * S, 0.53 * S, -0.34 * S);
    turretYawPivot.add(beaconPost, beaconBulb);

    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.12 * S + L.trunnionH * 0.72, 0.04 * S], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 15] }
    });

    const spotterBodyGeo = makeLatheProfile([
        [0, -L.spotterLen * 0.48],
        [L.rSpotter * 0.72, -L.spotterLen * 0.48],
        [L.rSpotter * 0.94, -L.spotterLen * 0.30],
        [L.rSpotter, L.spotterLen * 0.34],
        [L.rSpotter * 1.12, L.spotterLen * 0.50],
        [L.rSpotter * 0.92, L.spotterLen * 0.52],
        [0, L.spotterLen * 0.46]
    ], 16);
    const spotterBody = markNamedPart(makeMesh('turret_searchlight_housing', spotterBodyGeo, matArmor));
    spotterBody.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(spotterBody);

    const spotterLensGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSpotter * 0.88, -0.02 * S], [L.rSpotter * 0.84, 0.03 * S], [0, 0.05 * S]
    ], 14);
    const spotterLens = markNamedPart(makeMesh('turret_searchlight_lens', spotterLensGeo, matGlow, false));
    spotterLens.rotation.x = Math.PI * 0.5;
    spotterLens.position.set(0, 0, L.spotterLen * 0.46);
    barrelPitchPivot.add(spotterLens);

    const spotterHood = makeMesh('turret_searchlight_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.rSpotter * 2.15, 0.06 * S, 0.22 * S, 0.016 * S, 1, 2.5)), matTrim);
    spotterHood.position.set(0, L.rSpotter * 1.06, L.spotterLen * 0.42);
    barrelPitchPivot.add(spotterHood);

    const optPod = makeMesh('turret_rangefinder_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.36 * S, 0.02 * S, 1, 2.5)), matTrim);
    optPod.position.set(L.rSpotter + 0.08 * S, 0.04 * S, 0.06 * S);
    const optEye = makeMesh('turret_rangefinder_lens', makeRoundedBox(0.08 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
    optEye.position.set(L.rSpotter + 0.08 * S, 0.04 * S, 0.25 * S);
    barrelPitchPivot.add(optPod, optEye);

    // 7. Hero Asymmetry Toggle: Perimeter Sandbags, Field Generator, Supply Crate & Outboard Radar Dish
    if (hasSandbagsAndComms) {
        // Plinth-clamped sandbag barricade (front-left corner)
        const bagGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.88 });
        const bagCoords = [
            [-1.18, 0.11, 1.38, 0.18], [-0.66, 0.11, 1.46, -0.06], [-1.42, 0.11, 0.92, 1.42],
            [-0.94, 0.29, 1.42, 0.08], [-1.32, 0.29, 1.14, 0.88], [-1.14, 0.45, 1.32, 0.36]
        ];
        bagCoords.forEach(([bx, by, bz, ry], idx) => {
            const bag = makeMesh(`plinth_sandbag_${idx + 1}`, bagGeo, matSandbag);
            bag.position.set(bx * S, L.plinthH + by * S, bz * S);
            bag.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        });
        bagGeo.dispose();

        // Side Field Generator & Power Conduit (+X plinth, strictly inside plinthW/2)
        const genW = 0.56 * S, genH = 0.68 * S, genD = 0.82 * S;
        const genX = L.baseW * 0.5 + genW * 0.5 + 0.08 * S;
        const genZ = -0.18 * S;
        const generator = markNamedPart(makeMesh('side_field_generator', bakeConvexEdgeHighlight(makeRoundedBox(genW, genH, genD, 0.04 * S, 2, 2.45)), matArmor));
        generator.position.set(genX, L.plinthH + genH * 0.5 - 0.01 * S, genZ);
        animGroup.add(generator);

        const genVent = makeMesh('side_generator_vent', makeRecessedPanel(0.08 * S, 0.42 * S, 0.54 * S, 0.05 * S, 0.04 * S, 0.012 * S, { upAxis: '+x' }), matTrim);
        genVent.position.set(genX + genW * 0.5 + 0.01 * S, L.plinthH + genH * 0.52, genZ);
        animGroup.add(genVent);

        const conduitGeo = makeTaperedTube([
            [genX - 0.06 * S, L.plinthH + genH - 0.04 * S, genZ],
            [genX - 0.06 * S, L.bunkerTopY - 0.14 * S, genZ],
            [L.baseW * 0.46, L.bunkerTopY - 0.14 * S, genZ]
        ], 0.042 * S, 10, 8);
        const conduit = makeMesh('side_power_conduit', conduitGeo, matTrim);
        animGroup.add(conduit);

        // Front-Right Tactical Supply Crate (+X, +Z plinth, strictly clamped inside plinth)
        const crate = markNamedPart(makeMesh('plinth_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.44 * S, 0.48 * S, 0.03 * S, 2, 2.45)), matTrim));
        crate.position.set(1.16 * S, L.plinthH + 0.21 * S, 1.24 * S);
        crate.rotation.y = -0.22;
        const crateLid = makeMesh('plinth_crate_lid', makeRoundedBox(0.66 * S, 0.08 * S, 0.52 * S, 0.02 * S, 1, 2.5), matArmor);
        crateLid.position.set(1.16 * S, L.plinthH + 0.43 * S, 1.24 * S);
        crateLid.rotation.y = -0.22;
        animGroup.add(crate, crateLid);

        // Outboard Rotating Tactical Radar Dish (-X deck parapet, strictly below slewY - 0.12*S)
        const radarMountX = -(L.deckW * 0.5 + 0.34 * S);
        const radarBaseY = L.deckTopY + L.parapetH * 0.62;
        makeStrutBetween('radar_cantilever_arm', [-(L.cabinW * 0.5), radarBaseY, -0.32 * S], [radarMountX, radarBaseY, -0.32 * S], 0.048 * S, matTrim, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('radar_cantilever_brace', [-(L.deckW * 0.46), L.deckBotY + 0.08 * S, -0.32 * S], [radarMountX + 0.06 * S, radarBaseY, -0.32 * S], 0.036 * S, matTrim, { parent: animGroup, embed: 0.04 * S });

        const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [radarMountX, radarBaseY + 0.04 * S, -0.32 * S], {
            role: 'radar_rotor', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });

        const radarHub = makeMesh('radar_mast_hub', makeRoundedBox(0.14 * S, 0.28 * S, 0.14 * S, 0.03 * S, 1, 2.5), matSteel);
        radarHub.position.set(0, 0.14 * S, 0);
        rotorPivot.add(radarHub);

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.55, 0.03 * S], [L.rDish, 0.12 * S],
            [L.rDish * 0.96, 0.15 * S], [L.rDish * 0.48, 0.06 * S], [0, 0.04 * S]
        ], 14);
        const radarDish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matArmor));
        radarDish.position.set(0, 0.26 * S, 0.06 * S);
        radarDish.rotation.x = Math.PI * 0.42;
        rotorPivot.add(radarDish);

        makeStrutBetween('radar_feed_horn', [0, 0.26 * S, 0.08 * S], [0, 0.30 * S, 0.30 * S], 0.018 * S, matSteel, { parent: rotorPivot, embed: 0.02 * S });
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.padH, L.baseD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', animGroup, [0.66 * S, L.roofCrownTopY + 0.01 * S, 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.spotterLen * 0.54], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('wall_mount', animGroup, [0, L.deckTopY + L.parapetH * 0.52, L.cabinD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_lookout_base', type: 'box', parentNode: animGroup,
        center: [0, (L.bunkerTopY) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.bunkerTopY) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_lookout_cabin', type: 'box', parentNode: animGroup,
        center: [0, (L.deckBotY + L.roofCrownTopY) * 0.5, 0],
        halfExtents: [L.roofW * 0.5, (L.roofCrownTopY - L.deckBotY) * 0.5, L.roofD * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(turretYawPivot, { name: 'col_lookout_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}