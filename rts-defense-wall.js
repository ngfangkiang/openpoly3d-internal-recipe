// Asset: rts_defense_wall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS defense wall segment with flanking bastions, crenellated catwalk, optional energy barrier crown, and asymmetric comms/supply rig.

export const meta = {
    id: 'rts_defense_wall',
    name: 'RTS Defense Wall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fortification_wall', 'snap_perimeter', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'defense', 'wall', 'fortification', 'bunker', 'sci_fi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_steel', options: ['vanguard_steel', 'desert_bastion', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        hasEnergyCrown: { type: 'boolean', group: 'structure', default: true },
        hasCommsAndSupply: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Barrier Wall',
            values: { colorway: 'vanguard_steel', accentColor: '', wallWidth: 4.4, wallHeight: 2.8, hasEnergyCrown: true, hasCommsAndSupply: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Concrete Barricade',
            values: { colorway: 'vanguard_steel', accentColor: '', wallWidth: 3.6, wallHeight: 2.2, hasEnergyCrown: false, hasCommsAndSupply: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Fortress Curtain',
            values: { colorway: 'desert_bastion', accentColor: '', wallWidth: 5.2, wallHeight: 3.4, hasEnergyCrown: true, hasCommsAndSupply: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Perimeter',
            values: { colorway: 'obsidian_citadel', accentColor: '#00E5FF', wallWidth: 4.4, wallHeight: 3.0, hasEnergyCrown: true, hasCommsAndSupply: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Outpost Comms Wall',
            values: { colorway: 'desert_bastion', accentColor: '#FF9E2C', wallWidth: 4.8, wallHeight: 2.6, hasEnergyCrown: false, hasCommsAndSupply: true, nightMode: false }
        }
    },
    relatedAssets: ['rts_plasma_turret', 'rts_command_bunker', 'rts_fortress_gate', 'rts_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_steel', 'desert_bastion', 'obsidian_citadel'], 'vanguard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallWidth = clamp(options.wallWidth, 3.6, 5.2, 4.4);
    const wallHeight = clamp(options.wallHeight, 2.2, 3.4, 2.8);
    const hasEnergyCrown = options.hasEnergyCrown !== undefined ? Boolean(options.hasEnergyCrown) : true;
    const hasCommsAndSupply = options.hasCommsAndSupply !== undefined ? Boolean(options.hasCommsAndSupply) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallWidth, wallHeight, hasEnergyCrown, hasCommsAndSupply, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_steel: { concrete: '#7D8794', armor: '#434B57', faction: '#2F6FD6', metal: '#9AA6B4', emissive: '#00E5FF', hazard: '#E8B838' },
        desert_bastion: { concrete: '#C2AD8D', armor: '#5E5346', faction: '#C94B3B', metal: '#8F969E', emissive: '#FF9E2C', hazard: '#E6A82E' },
        obsidian_citadel: { concrete: '#4C5360', armor: '#2D323B', faction: '#7A3FD6', metal: '#7D8794', emissive: '#FF3B6B', hazard: '#E8B838' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const bastionW = 0.86;
    const bastionD = 1.18;
    const wallD = 0.86;
    const plinthH = 0.24;
    const wallBaseY = plinthH - 0.02;
    const coreW = wallWidth - bastionW * 1.6;
    const bastionH = wallHeight + 0.20;
    const deckY = wallBaseY + wallHeight + 0.04;

    const L = strictLayout({
        wallW: wallWidth,
        wallH: wallHeight,
        wallD,
        coreW,
        bastionW,
        bastionH,
        bastionD,
        bastionX: wallWidth * 0.5 - bastionW * 0.5,
        plinthW: wallWidth + 0.56,
        plinthH,
        plinthD: bastionD + 0.96,
        wallBaseY,
        deckY,
        deckD: wallD * 0.93 + 0.30,
        merlonH: 0.54,
        merlonD: 0.26,
        wallTaper: 0.93,
        bastionTaper: 0.91,
        hasEnergyCrown,
        hasCommsAndSupply
    });

    const matConcrete = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_wall_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFaction = makeMat('mat_wall_faction', 'primary_surface', {
        color: pal.faction, roughness: 0.44, metalness: 0.08
    });
    const matMetal = makeMat('mat_wall_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_wall_dark_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.85
    });
    const matEmissive = makeMat('mat_wall_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.concrete);
        if (matByName.mat_wall_armor) matByName.mat_wall_armor.color.set(p.armor);
        if (matByName.mat_wall_faction) matByName.mat_wall_faction.color.set(p.faction);
        if (matByName.mat_wall_metal) matByName.mat_wall_metal.color.set(p.metal);
        if (matByName.mat_wall_emissive) {
            matByName.mat_wall_emissive.color.set(g);
            setDayEmissive(matByName.mat_wall_emissive, g, 0.38);
            setNightEmissive(matByName.mat_wall_emissive, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('wall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh('wall_plinth_collar', makeRoundedBox(L.plinthW - 0.14, 0.07, L.plinthD - 0.14, 0.02, 2, 2.5), matArmor);
    plinthCollar.position.set(0, L.plinthH - 0.04, 0);
    animGroup.add(plinthCollar);

    const rearApron = makeMesh('rear_apron', makeRoundedBox(L.coreW + 0.36, 0.09, 0.42, 0.02, 2, 2.5), matArmor);
    rearApron.position.set(0, L.plinthH + 0.025, -(L.wallD * 0.5 + 0.16));
    animGroup.add(rearApron);

    const wallCore = markNamedPart(makeMesh('wall_core', makeRoundedBox(L.coreW, L.wallH, L.wallD, 0.05, 2, 2.45, L.wallTaper), matConcrete));
    wallCore.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallCore);

    const bastionGeo = makeRoundedBox(L.bastionW, L.bastionH, L.bastionD, 0.06, 2, 2.45, L.bastionTaper);
    const bastionCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW * L.bastionTaper + 0.12, 0.16, L.bastionD * L.bastionTaper + 0.12, 0.035, 2, 2.5));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.bastionH * 0.84, 0.14, 0.025, 1, 2.6));
    const glacisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.42, 0], [0.06, 0.52], [0, 0.52]], L.bastionW * 0.72, 0.02, { axis: 'x', cornerRadius: 0.02 }));
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.07, 0], [0.07, 0.04], [0.055, 0.06], [0, 0.06]], 10);
    const beaconLensGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.bastionX;

        const bastion = markNamedPart(makeMesh(`bastion_${tag}`, bastionGeo, matConcrete));
        bastion.position.set(bx, L.wallBaseY + L.bastionH * 0.5, 0);
        animGroup.add(bastion);

        const cap = markNamedPart(makeMesh(`bastion_cap_${tag}`, bastionCapGeo, matArmor));
        cap.position.set(bx, L.wallBaseY + L.bastionH + 0.06, 0);
        animGroup.add(cap);

        const factionBand = makeMesh(`bastion_faction_band_${tag}`, makeRoundedBox(L.bastionW * 0.96, 0.24, L.bastionD * 0.96, 0.03, 2, 2.5), matFaction);
        factionBand.position.set(bx, L.wallBaseY + L.bastionH * 0.68, 0);
        animGroup.add(factionBand);

        for (const sz of [-1, 1]) {
            const rib = makeMesh(`bastion_rib_${tag}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matArmor);
            rib.position.set(bx + sgn * (L.bastionW * 0.41), L.wallBaseY + L.bastionH * 0.46, sz * (L.bastionD * 0.43));
            animGroup.add(rib);
        }

        const glacis = makeMesh(`glacis_wedge_${tag}`, glacisGeo, matArmor);
        glacis.position.set(bx, L.plinthH - 0.015, L.bastionD * 0.5 - 0.06);
        animGroup.add(glacis);

        const bBase = makeMesh(`wall_beacon_base_${tag}`, beaconBaseGeo, matDarkIron);
        bBase.position.set(bx, L.wallBaseY + L.bastionH * 0.84, L.bastionD * 0.48 + 0.02);
        bBase.rotation.x = Math.PI * 0.5;
        const bLens = makeMesh(`wall_beacon_lens_${tag}`, beaconLensGeo, matEmissive, false);
        bLens.position.set(bx, L.wallBaseY + L.bastionH * 0.84, L.bastionD * 0.48 + 0.08);
        animGroup.add(bBase, bLens);
    }
    bastionGeo.dispose(); bastionCapGeo.dispose(); ribGeo.dispose(); glacisGeo.dispose(); beaconBaseGeo.dispose(); beaconLensGeo.dispose();

    const bayH = Math.min(1.22, L.wallH * 0.46);
    const bayW = Math.min(1.56, L.coreW * 0.62);
    const bayCenterY = L.wallBaseY + bayH * 0.5 + 0.26;
    const bayBotFrac = Math.max(0, (bayCenterY - bayH * 0.5 - L.wallBaseY) / L.wallH);
    const zWallAtBay = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * bayBotFrac);

    const frontBay = markNamedPart(makeMesh('wall_recess_bay', makeRecessedPanel(bayW, bayH, 0.22, 0.11, 0.09, 0.018), matArmor));
    frontBay.position.set(0, bayCenterY, zWallAtBay + 0.05);
    animGroup.add(frontBay);

    const rearBay = markNamedPart(makeMesh('rear_service_bay', makeRecessedPanel(bayW * 0.86, bayH * 0.84, 0.20, 0.10, 0.08, 0.016), matArmor));
    rearBay.position.set(0, bayCenterY, -(zWallAtBay + 0.04));
    rearBay.rotation.y = Math.PI;
    animGroup.add(rearBay);

    const plateW = Math.max(0.36, (L.coreW - bayW) * 0.44);
    const armorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, bayH * 0.88, 0.10, 0.02, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const plate = makeMesh(`armor_plate_${sgn > 0 ? 'l' : 'r'}`, armorPlateGeo, matArmor);
        plate.position.set(sgn * (bayW * 0.5 + plateW * 0.5 + 0.06), bayCenterY, zWallAtBay + 0.02);
        animGroup.add(plate);
    }
    armorPlateGeo.dispose();

    const rBolt = 0.042;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.032], [rBolt * 0.72, 0.048], [0, 0.048]], 6);
    const boltXs = [-bayW * 0.42, 0, bayW * 0.42];
    const boltYs = [bayCenterY + bayH * 0.5 + 0.14, L.wallBaseY + L.wallH - 0.22];
    let boltIdx = 0;
    for (const by of boltYs) {
        const bFrac = Math.min(1, Math.max(0, (by - L.wallBaseY) / L.wallH));
        const bz = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * bFrac) - 0.008;
        for (const bx of boltXs) {
            boltIdx += 1;
            const bolt = makeMesh(`wall_bolt_${boltIdx}`, boltGeo, matMetal);
            bolt.position.set(bx, by, bz);
            bolt.rotation.x = Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const catwalkDeck = markNamedPart(makeMesh('catwalk_deck', makeRoundedBox(L.coreW + 0.16, 0.14, L.deckD, 0.03, 2, 2.5), matArmor));
    catwalkDeck.position.set(0, L.deckY - 0.05, -0.06);
    animGroup.add(catwalkDeck);

    const merlonCount = 3;
    const merlonW = (L.coreW - 0.42) / merlonCount;
    const merlonGeo = makeRoundedBox(merlonW, L.merlonH, L.merlonD, 0.035, 2, 2.45, 0.92);
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW * 0.92 + 0.06, 0.09, L.merlonD * 0.92 + 0.06, 0.02, 2, 2.5));
    const merlonZ = L.deckD * 0.5 - 0.06 - L.merlonD * 0.5 - 0.02;
    const merlonLabels = ['r', 'c', 'l'];
    let centerMerlonMesh = null;

    for (let i = 0; i < merlonCount; i++) {
        const mx = (i - 1) * (merlonW + 0.16);
        const mMesh = markNamedPart(makeMesh(`merlon_${merlonLabels[i]}`, merlonGeo, matConcrete));
        mMesh.position.set(mx, L.deckY + L.merlonH * 0.5 - 0.02, merlonZ);
        animGroup.add(mMesh);
        if (i === 1) centerMerlonMesh = mMesh;

        const mCap = makeMesh(`merlon_cap_${merlonLabels[i]}`, merlonCapGeo, matFaction);
        mCap.position.set(mx, L.deckY + L.merlonH + 0.015, merlonZ);
        animGroup.add(mCap);
    }
    merlonGeo.dispose(); merlonCapGeo.dispose();

    const railZ = -0.06 - L.deckD * 0.5 + 0.08;
    const railH = 0.58;
    const postCount = 4;
    const postSpan = L.coreW - 0.24;
    for (let i = 0; i < postCount; i++) {
        const px = -postSpan * 0.5 + (i / (postCount - 1)) * postSpan;
        makeStrutBetween(`rail_post_${i + 1}`, [px, L.deckY - 0.01, railZ], [px, L.deckY + railH, railZ], 0.024, matDarkIron, { parent: animGroup, embed: 0.025 });
    }
    makeStrutBetween('rail_bar_top', [-postSpan * 0.5, L.deckY + railH - 0.02, railZ], [postSpan * 0.5, L.deckY + railH - 0.02, railZ], 0.022, matMetal, { parent: animGroup, embed: 0.02 });
    makeStrutBetween('rail_bar_mid', [-postSpan * 0.5, L.deckY + railH * 0.52, railZ], [postSpan * 0.5, L.deckY + railH * 0.52, railZ], 0.018, matDarkIron, { parent: animGroup, embed: 0.02 });

    const hazardDecalMat = makeCanvasDecal('mat_wall_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.rect(32, h - 108, w - 64, 68);
        ctx2d.clip();
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(32, h - 108, w - 64, 68);
        ctx2d.fillStyle = '#1E2229';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 108);
            ctx2d.lineTo(sx + 28, h - 108);
            ctx2d.lineTo(sx - 12, h - 40);
            ctx2d.lineTo(sx - 40, h - 40);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.restore();
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.36, w - 90);
        ctx2d.fillStyle = pal.faction;
        ctx2d.fillRect(72, h * 0.55, w - 144, 16);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('decal_front_hazard', frontBay, hazardDecalMat, [bayW - 0.28, bayH - 0.28], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005, parent: animGroup
    });

    const emblemMat = makeCanvasDecal('mat_wall_emblem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.armor, primaryColor: pal.faction, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    if (centerMerlonMesh) {
        mountSurfaceDecal('decal_merlon_emblem', centerMerlonMesh, emblemMat, [merlonW * 0.56, L.merlonH * 0.58], {
            face: '+z', surfaceOffset: 0.006, parent: animGroup
        });
    }

    if (L.hasEnergyCrown) {
        const crownBaseY = L.wallBaseY + L.bastionH + 0.12;
        const pylonGeo = makeRoundedBox(0.28, 0.72, 0.28, 0.04, 2, 2.5, 0.82);
        const collarGeo = makeLatheProfile([[0, 0], [0.17, 0], [0.19, 0.06], [0.16, 0.12], [0, 0.12]], 12);
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.11, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.bastionX;
            const pylon = markNamedPart(makeMesh(`emitter_pylon_${tag}`, pylonGeo, matArmor));
            pylon.position.set(px, crownBaseY + 0.34, 0.06);
            animGroup.add(pylon);

            const collar = makeMesh(`emitter_collar_${tag}`, collarGeo, matMetal);
            collar.position.set(px, crownBaseY + 0.64, 0.06);
            animGroup.add(collar);

            const core = markNamedPart(makeMesh(`emitter_core_${tag}`, crystalGeo, matEmissive, false));
            core.position.set(px, crownBaseY + 0.82, 0.06);
            animGroup.add(core);
        }
        pylonGeo.dispose(); collarGeo.dispose(); crystalGeo.dispose();

        const rBeam = 0.026;
        makeStrutBetween('energy_beam_top', [-L.bastionX, crownBaseY + 0.62, 0.06], [L.bastionX, crownBaseY + 0.62, 0.06], rBeam, matEmissive, { parent: animGroup, embed: 0.06, shadow: false });
        makeStrutBetween('energy_beam_bot', [-L.bastionX, crownBaseY + 0.34, 0.06], [L.bastionX, crownBaseY + 0.34, 0.06], rBeam * 0.85, matEmissive, { parent: animGroup, embed: 0.06, shadow: false });
    }

    if (L.hasCommsAndSupply) {
        const capTopY = L.wallBaseY + L.bastionH + 0.12;
        const mastX = L.bastionX + 0.16;
        const mastZ = -0.24;

        const commsBase = makeMesh('comms_base', makeRoundedBox(0.22, 0.12, 0.22, 0.03, 2, 2.5), matDarkIron);
        commsBase.position.set(mastX, capTopY + 0.04, mastZ);
        animGroup.add(commsBase);

        makeStrutBetween('comms_mast', [mastX, capTopY + 0.06, mastZ], [mastX, capTopY + 1.06, mastZ], [0.032, 0.018], matMetal, { parent: animGroup, embed: 0.03 });

        const dishGeo = makeLatheProfile([[0, 0], [0.06, 0.01], [0.16, 0.05], [0.22, 0.11], [0.20, 0.12], [0.14, 0.07], [0.04, 0.03], [0, 0.025]], 14);
        const commsDish = markNamedPart(makeMesh('comms_dish', dishGeo, matMetal));
        commsDish.position.set(mastX, capTopY + 0.78, mastZ + 0.04);
        commsDish.rotation.set(Math.PI * 0.38, 0.35, 0);
        animGroup.add(commsDish);
        dishGeo.dispose();

        const commsBeacon = makeMesh('comms_beacon', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matEmissive, false);
        commsBeacon.position.set(mastX, capTopY + 1.10, mastZ);
        animGroup.add(commsBeacon);

        const crateX = -(L.bastionX - 0.14);
        const crateZ = -(L.bastionD * 0.5 + 0.22);
        const crateBase = markNamedPart(makeMesh('supply_crate_base', makeRoundedBox(0.56, 0.40, 0.42, 0.035, 2, 2.45), matArmor));
        crateBase.position.set(crateX, L.plinthH + 0.185, crateZ);
        animGroup.add(crateBase);

        const crateLid = makeMesh('supply_crate_lid', makeRoundedBox(0.60, 0.10, 0.46, 0.025, 2, 2.5), matFaction);
        crateLid.position.set(crateX, L.plinthH + 0.41, crateZ);
        animGroup.add(crateLid);

        const crateLatch = makeMesh('supply_crate_latch', makeRoundedBox(0.12, 0.10, 0.05, 0.012, 1, 2.6), matMetal);
        crateLatch.position.set(crateX, L.plinthH + 0.35, crateZ - 0.22);
        animGroup.add(crateLatch);

        makeStrutBetween('supply_conduit', [crateX + 0.14, L.plinthH + 0.26, crateZ + 0.14], [-L.bastionX + 0.16, L.wallBaseY + 0.62, -(L.bastionD * 0.46)], 0.036, matDarkIron, { parent: animGroup, embed: 0.04 });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.deckY + 0.02, -0.06], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [L.wallW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [-L.wallW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([wallCore, frontBay, rearBay, catwalkDeck], { name: 'col_wall_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_wall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });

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