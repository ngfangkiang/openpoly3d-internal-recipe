// Asset: rts_armory_building | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS armory diorama with recessed blast-door vestibule, switchable roof silhouette, and asymmetric munitions annex.

export const meta = {
    id: 'rts_armory_building',
    name: 'RTS Armory Building',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'armory', 'rts', 'base', 'military', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'crimson_ironclad', 'olive_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'armored_vault', options: ['armored_vault', 'bunker_deck'] },
        hasMunitionsBay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Vanguard Armory',
            values: { colorway: 'cobalt_vanguard', accentColor: '', footprintWidth: 4.6, roofStyle: 'armored_vault', hasMunitionsBay: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Bunker',
            values: { colorway: 'olive_bastion', accentColor: '', footprintWidth: 4.0, roofStyle: 'bunker_deck', hasMunitionsBay: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ironclad Arsenal',
            values: { colorway: 'crimson_ironclad', accentColor: '', footprintWidth: 5.2, roofStyle: 'armored_vault', hasMunitionsBay: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Armory',
            values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', footprintWidth: 4.3, roofStyle: 'armored_vault', hasMunitionsBay: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Radar Deck Fortress',
            values: { colorway: 'olive_bastion', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'bunker_deck', hasMunitionsBay: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks_building', 'rts_command_center', 'rts_defense_turret', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_ironclad', 'olive_bastion'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['armored_vault', 'bunker_deck'], 'armored_vault');
    const hasMunitionsBay = options.hasMunitionsBay !== undefined ? Boolean(options.hasMunitionsBay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasMunitionsBay, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cobalt_vanguard: { armor: '#4A6FA5', roof: '#2E4C7D', trim: '#39424E', concrete: '#7C8490', glow: '#00E5FF', crate: '#6E7B58' },
        crimson_ironclad: { armor: '#A83A44', roof: '#6D242E', trim: '#3A3D45', concrete: '#787E88', glow: '#FF9E2C', crate: '#846542' },
        olive_bastion: { armor: '#5A7852', roof: '#3D5438', trim: '#3B423D', concrete: '#81857D', glow: '#FFBE42', crate: '#7E6B47' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.92;
    const extraPlinthX = hasMunitionsBay ? 1.15 : 0.0;

    const L = strictLayout({
        S,
        wallTaper,
        hasMunitionsBay,
        isVaultRoof: roofStyle === 'armored_vault',
        plinthW: (footprintWidth + 1.35 + extraPlinthX) * S,
        plinthH: 0.28 * S,
        plinthD: 4.95 * S,
        hullOffsetX: hasMunitionsBay ? -0.42 * S : 0,
        wallW: footprintWidth * S,
        wallH: 2.62 * S,
        wallD: 3.55 * S,
        dadoH: 0.64 * S,
        roofW: (footprintWidth + 0.72) * S,
        roofD: 4.18 * S,
        pitchH: 1.36 * S,
        roofThick: 0.18 * S,
        roofSag: 0.06 * S,
        doorW: 1.56 * S,
        doorH: 1.84 * S,
        doorD: 0.34 * S,
        annexW: 1.18 * S,
        annexH: 1.62 * S,
        annexD: 2.15 * S
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.04 * S;
    const doorX = L.hullOffsetX - 0.22 * S;

    const matConcrete = makeMat('mat_armory_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_armory_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.26, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_armory_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.50, metalness: 0.30, hdrMetalness: 0.54, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_armory_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matSteel = makeMat('mat_armory_steel', 'metal_hardware', {
        color: '#B6C2CE', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_armory_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCrate = makeMat('mat_armory_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.74, metalness: 0.04
    });
    const matGlow = makeMat('mat_armory_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_armory_armor) matByName.mat_armory_armor.color.set(p.armor);
        if (matByName.mat_armory_roof) matByName.mat_armory_roof.color.set(p.roof);
        if (matByName.mat_armory_trim) matByName.mat_armory_trim.color.set(p.trim);
        if (matByName.mat_armory_concrete) matByName.mat_armory_concrete.color.set(p.concrete);
        if (matByName.mat_armory_crate) matByName.mat_armory_crate.color.set(p.crate);
        if (matByName.mat_armory_glow) {
            matByName.mat_armory_glow.color.set(g);
            setDayEmissive(matByName.mat_armory_glow, g, 0.28);
            setNightEmissive(matByName.mat_armory_glow, g, 1.50);
        }
    });

    // 1. Stepped Fortified Plinth & Clamped Perimeter Bollards
    const plinth = markNamedPart(makeMesh('armory_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = makeMesh('armory_plinth_deck', makeRoundedBox(L.plinthW - 0.34 * S, 0.08 * S, L.plinthD - 0.34 * S, 0.03 * S, 2, 2.5), matTrim);
    plinthDeck.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthDeck);

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.08 * S], [0.075 * S, 0.12 * S], [0.075 * S, 0.34 * S], [0.09 * S, 0.38 * S], [0.055 * S, 0.42 * S], [0, 0.42 * S]
    ], 10));
    const bollardX = L.plinthW * 0.5 - 0.24 * S;
    const bollardZ = L.plinthD * 0.5 - 0.24 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matSteel);
            b.position.set(sx * bollardX, L.plinthH - 0.02 * S, sz * bollardZ);
            animGroup.add(b);
        }
    }
    bollardGeo.dispose();

    // 2. Tapered Main Armored Hull, Concrete Dado, Corner Buttresses & Cornice
    const wallMesh = markNamedPart(makeMesh('armory_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matArmor));
    wallMesh.position.set(L.hullOffsetX, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('armory_lower_dado', makeRoundedBox(L.wallW + 0.16 * S, L.dadoH, L.wallD + 0.16 * S, 0.06 * S, 2, 2.5, 0.96), matConcrete);
    dadoMesh.position.set(L.hullOffsetX, wallBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const corniceMesh = makeMesh('armory_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.22 * S, 0.22 * S, L.wallD * L.wallTaper + 0.22 * S, 0.04 * S, 2, 2.5)), matTrim);
    corniceMesh.position.set(L.hullOffsetX, wallBaseY + L.wallH - 0.06 * S, 0);
    animGroup.add(corniceMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH - 0.12 * S, 0.36 * S, 0.05 * S, 2, 2.45, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`armory_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            bt.position.set(L.hullOffsetX + sx * (L.wallW * 0.48), wallBaseY + (L.wallH - 0.12 * S) * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    // 3. Recessed Blast-Door Vestibule, Twin Armored Leaves, Wheel Lock, Canopy & Ramp
    const frontWallHalfD = L.wallD * 0.5;
    const blastBay = markNamedPart(makeMesh('armory_blast_bay', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.15 * S, 0.22 * S, 0.024 * S), matTrim));
    blastBay.position.set(doorX, wallBaseY + L.doorH * 0.5, frontWallHalfD + 0.09 * S);
    animGroup.add(blastBay);

    const leafW = (L.doorW - 0.34 * S) * 0.5 - 0.015 * S;
    const leafH = L.doorH - 0.30 * S;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.08 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`blast_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matSteel);
        leaf.position.set(doorX + sgn * (leafW * 0.5 + 0.012 * S), wallBaseY + L.doorH * 0.5, frontWallHalfD + 0.05 * S);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const rWheel = 0.20 * S;
    const lockWheelGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.06 * S, 0.06 * S], [rWheel, 0.06 * S], [rWheel, 0.10 * S], [0.05 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const lockWheel = makeMesh('blast_door_lock_wheel', lockWheelGeo, matBrass);
    lockWheel.position.set(doorX, wallBaseY + L.doorH * 0.48, frontWallHalfD + 0.08 * S);
    lockWheel.rotation.x = Math.PI * 0.5;
    animGroup.add(lockWheel);
    lockWheelGeo.dispose();

    const canopy = markNamedPart(makeMesh('armory_entry_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34 * S, 0.16 * S, 0.68 * S, 0.035 * S, 2, 2.45)), matTrim));
    canopy.position.set(doorX, wallBaseY + L.doorH + 0.10 * S, frontWallHalfD + 0.34 * S);
    canopy.rotation.x = 0.18;
    animGroup.add(canopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`entry_canopy_strut_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * (L.doorW * 0.44), wallBaseY + L.doorH - 0.42 * S, frontWallHalfD + 0.06 * S], [doorX + sgn * (L.doorW * 0.44), wallBaseY + L.doorH + 0.06 * S, frontWallHalfD + 0.58 * S], 0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }

    const rampLen = Math.min(0.62 * S, L.plinthD * 0.5 - frontWallHalfD - 0.16 * S);
    const rampPts = [[0, 0], [rampLen, 0], [rampLen, 0.04 * S], [0, 0.16 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, L.doorW - 0.12 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
    const entryRamp = makeMesh('armory_entry_ramp', rampGeo, matConcrete);
    entryRamp.position.set(doorX, L.plinthH - 0.015 * S, frontWallHalfD + 0.06 * S);
    animGroup.add(entryRamp);
    rampGeo.dispose();

    const lintelPlate = makeMesh('armory_lintel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 0.10 * S, 0.02 * S, 1, 2.5)), matArmor);
    lintelPlate.position.set(doorX, wallBaseY + L.doorH + 0.42 * S, frontWallHalfD * (1 - (1 - L.wallTaper) * ((L.doorH + 0.42 * S) / L.wallH)) + 0.04 * S);
    animGroup.add(lintelPlate);

    const rRivet = 0.032 * S;
    const rivetGeo = makeLatheProfile([[0, 0], [rRivet, 0], [rRivet, 0.024 * S], [rRivet * 0.65, 0.04 * S], [0, 0.04 * S]], 8);
    for (const sgn of [-1, 1]) {
        const rv = makeMesh(`lintel_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(doorX + sgn * 0.36 * S, wallBaseY + L.doorH + 0.42 * S, lintelPlate.position.z + 0.045 * S);
        rv.rotation.x = Math.PI * 0.5;
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_armory_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#2B323D', primaryColor: '#E8B84B', accentColor: pal.armor });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARMORY', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('armory_emblem_decal', lintelPlate, emblemMat, [0.72 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 4. Armored Slit Windows (Front-Right, Left, Right, Rear) + Rear Exhaust Louver Bay
    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.56 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.64 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winHoodGeo = makeRoundedBox(0.96 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.66 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.hullOffsetX + L.wallW * 0.27, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ],
        [2, L.hullOffsetX - L.wallW * 0.5 * taperAtWin - 0.03 * S, 0.32 * S, -Math.PI * 0.5, -slopeX],
        [3, L.hullOffsetX - L.wallW * 0.26, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ]
    ];
    if (!hasMunitionsBay) {
        winSpecs.push([4, L.hullOffsetX + L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.22 * S, Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`armory_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`armory_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wh = makeMesh(`armory_win_hood_${wi}`, winHoodGeo, matSteel);
        wh.position.set(wx + Math.sin(ry) * 0.06 * S, winY + 0.29 * S, wz + Math.cos(ry) * 0.06 * S);
        wh.rotation.y = ry;
        animGroup.add(wf, wg, wh);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); winHoodGeo.dispose();

    const rearWallZ = -(L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (1.15 * S / L.wallH)));
    const rearVent = markNamedPart(makeMesh('armory_rear_vent_bay', makeRecessedPanel(1.16 * S, 0.96 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.02 * S, { face: '-z' }), matTrim));
    rearVent.position.set(L.hullOffsetX + L.wallW * 0.16, wallBaseY + 1.24 * S, rearWallZ - 0.06 * S);
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(0.92 * S, 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const lv = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matSteel);
        lv.position.set(rearVent.position.x, rearVent.position.y - 0.28 * S + li * 0.19 * S, rearVent.position.z - 0.04 * S);
        lv.rotation.x = 0.32;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pipeX = L.hullOffsetX - L.wallW * 0.5 * taperAtWin - 0.08 * S;
        const pipePts = [
            [pipeX + 0.10 * S, wallBaseY + 0.56 * S, -0.58 * S + sgn * 0.20 * S],
            [pipeX - 0.06 * S, wallBaseY + 0.62 * S, -0.58 * S + sgn * 0.20 * S],
            [pipeX - 0.06 * S, wallBaseY + 2.02 * S, -0.58 * S + sgn * 0.20 * S],
            [pipeX + 0.14 * S, wallBaseY + 2.08 * S, -0.58 * S + sgn * 0.20 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.055 * S, 14, 8);
        const pipe = makeMesh(`armory_coolant_pipe_${sgn > 0 ? 'f' : 'b'}`, pipeGeo, matSteel);
        animGroup.add(pipe);
    }

    // 5. Switchable Roof Silhouette ('armored_vault' vs 'bunker_deck')
    const roofGroup = makeGroup('armory_roof_assembly');
    animGroup.add(roofGroup);
    let roofMountY = roofBaseY + L.pitchH + 0.22 * S;

    if (L.isVaultRoof) {
        const roofMesh = markNamedPart(makeMesh('armory_vault_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(L.hullOffsetX, roofBaseY, 0);
        roofGroup.add(roofMesh);

        const gHalfD = L.wallD * 0.45;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`armory_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matArmor);
            gb.position.set(L.hullOffsetX + sgn * (L.wallW * 0.42), roofBaseY, 0);
            roofGroup.add(gb);
        }
        gableGeo.dispose();

        const ridgeSpine = makeMesh('armory_ridge_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.28 * S, 0.36 * S, 0.05 * S, 2, 2.5)), matTrim);
        ridgeSpine.position.set(L.hullOffsetX, roofBaseY + L.pitchH + 0.08 * S, 0);
        roofGroup.add(ridgeSpine);

        const ribGeo = makeRoundedBox(0.24 * S, 0.14 * S, L.roofD * 0.88, 0.03 * S, 1, 2.5);
        for (const rx of [-L.roofW * 0.32, 0, L.roofW * 0.32]) {
            const rib = makeMesh(`armory_roof_rib_${rx === 0 ? 'c' : (rx > 0 ? 'l' : 'r')}`, ribGeo, matSteel);
            rib.position.set(L.hullOffsetX + rx, roofBaseY + L.pitchH * 0.56, 0);
            roofGroup.add(rib);
        }
        ribGeo.dispose();

        const beaconLensGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.04 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const bl = makeMesh(`roof_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconLensGeo, matGlow, false);
            bl.position.set(L.hullOffsetX + sgn * (L.roofW * 0.38), roofBaseY + L.pitchH + 0.26 * S, 0);
            roofGroup.add(bl);
        }
        beaconLensGeo.dispose();
        roofMountY = roofBaseY + L.pitchH + 0.24 * S;
    } else {
        const deckW = L.wallW * L.wallTaper + 0.32 * S;
        const deckD = L.wallD * L.wallTaper + 0.32 * S;
        const bunkerDeck = markNamedPart(makeMesh('armory_bunker_deck', bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.34 * S, deckD, 0.06 * S, 2, 2.45)), matRoof));
        bunkerDeck.position.set(L.hullOffsetX, roofBaseY + 0.16 * S, 0);
        roofGroup.add(bunkerDeck);

        const paraW = 0.26 * S;
        const paraH = 0.38 * S;
        const paraFB = makeRoundedBox(deckW - 0.14 * S, paraH, paraW, 0.04 * S, 2, 2.5);
        const paraLR = makeRoundedBox(paraW, paraH, deckD - 0.68 * S, 0.04 * S, 2, 2.5);
        for (const sz of [-1, 1]) {
            const p = makeMesh(`bunker_parapet_${sz > 0 ? 'f' : 'b'}`, paraFB, matTrim);
            p.position.set(L.hullOffsetX, roofBaseY + 0.44 * S, sz * (deckD * 0.5 - paraW * 0.5 - 0.04 * S));
            roofGroup.add(p);
        }
        for (const sx of [-1, 1]) {
            const p = makeMesh(`bunker_parapet_${sx > 0 ? 'l' : 'r'}`, paraLR, matTrim);
            p.position.set(L.hullOffsetX + sx * (deckW * 0.5 - paraW * 0.5 - 0.04 * S), roofBaseY + 0.44 * S, 0);
            roofGroup.add(p);
        }
        paraFB.dispose(); paraLR.dispose();

        const skylight = makeMesh('bunker_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.20 * S, 1.12 * S, 0.04 * S, 2, 2.5)), matSteel);
        skylight.position.set(L.hullOffsetX - 0.48 * S, roofBaseY + 0.40 * S, 0.14 * S);
        roofGroup.add(skylight);

        const radarBaseX = L.hullOffsetX + deckW * 0.24;
        const radarBaseZ = -deckD * 0.18;
        const rMast = 0.14 * S;
        const mastGeo = makeLatheProfile([
            [0, 0], [rMast * 1.6, 0], [rMast * 1.4, 0.22 * S], [rMast * 0.85, 0.30 * S], [rMast * 0.75, 0.96 * S], [rMast * 1.1, 1.06 * S], [0, 1.06 * S]
        ], 12);
        const radarMast = markNamedPart(makeMesh('armory_radar_mast', mastGeo, matTrim));
        radarMast.position.set(radarBaseX, roofBaseY + 0.30 * S, radarBaseZ);
        roofGroup.add(radarMast);
        mastGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.46 * S, 0.14 * S], [0.54 * S, 0.24 * S], [0.48 * S, 0.28 * S], [0.12 * S, 0.12 * S], [0, 0.10 * S]
        ], 14);
        const radarDish = makeMesh('armory_radar_dish', dishGeo, matSteel);
        radarDish.position.set(radarBaseX, roofBaseY + 1.32 * S, radarBaseZ + 0.06 * S);
        radarDish.rotation.set(0.68, 0.38, 0);
        roofGroup.add(radarDish);
        dishGeo.dispose();

        const radarTip = makeMesh('armory_radar_beacon', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.04 * S, 2, 2.4), matGlow, false);
        radarTip.position.set(radarBaseX, roofBaseY + 1.46 * S, radarBaseZ + 0.24 * S);
        roofGroup.add(radarTip);
        roofMountY = roofBaseY + 0.52 * S;
    }

    // 6. Hero Asymmetric Munitions Annex, Forge Chimney Stack & Clamped Crate Depot
    let exhaustSocketPos = [L.hullOffsetX + L.wallW * 0.16, wallBaseY + 1.24 * S, rearWallZ - 0.18 * S];
    if (L.hasMunitionsBay) {
        const annexGroup = makeGroup('armory_munitions_group');
        animGroup.add(annexGroup);

        const annexX = L.hullOffsetX + L.wallW * 0.5 + L.annexW * 0.42;
        const annexBody = markNamedPart(makeMesh('armory_munitions_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.06 * S, 2, 2.45, 0.94), matArmor));
        annexBody.position.set(annexX, wallBaseY + L.annexH * 0.5, -0.18 * S);
        annexGroup.add(annexBody);

        const annexCap = makeMesh('armory_annex_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.annexW + 0.16 * S, 0.16 * S, L.annexD + 0.16 * S, 0.035 * S, 2, 2.45)), matRoof);
        annexCap.position.set(annexX + 0.03 * S, wallBaseY + L.annexH + 0.05 * S, -0.18 * S);
        annexCap.rotation.z = -0.12;
        annexGroup.add(annexCap);

        const stencilMat = makeCanvasDecal('mat_armory_stencil', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#2E3440', primaryColor: '#E8B84B', accentColor: '#FF9E2C' });
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 68px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ARM-04', w * 0.5, h * 0.52, w * 0.80);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });
        mountSurfaceDecal('armory_annex_stencil', annexBody, stencilMat, [0.92 * S, 0.46 * S], { face: '+x', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, parent: annexGroup });

        const stackX = annexX + 0.12 * S;
        const stackZ = -L.annexD * 0.36;
        const stackH = L.wallH + (L.isVaultRoof ? L.pitchH * 0.72 : 1.05 * S);
        const rStack = 0.24 * S;
        const stackGeo = makeLatheProfile([
            [0, 0], [rStack * 1.25, 0], [rStack * 1.15, 0.42 * S], [rStack * 0.96, 0.52 * S],
            [rStack * 0.92, stackH - 0.56 * S], [rStack * 1.18, stackH - 0.48 * S], [rStack * 1.18, stackH - 0.34 * S],
            [rStack * 0.92, stackH - 0.28 * S], [rStack * 1.12, stackH - 0.12 * S], [rStack * 0.88, stackH], [0, stackH]
        ], 14);
        const exhaustStack = markNamedPart(makeMesh('armory_exhaust_stack', stackGeo, matTrim));
        exhaustStack.position.set(stackX, wallBaseY + L.annexH * 0.65, stackZ);
        annexGroup.add(exhaustStack);
        stackGeo.dispose();

        makeStrutBetween('exhaust_stack_brace', [L.hullOffsetX + L.wallW * 0.46, wallBaseY + L.wallH * 0.82, stackZ], [stackX, wallBaseY + L.wallH * 0.82, stackZ], 0.05 * S, matSteel, { parent: annexGroup, embed: 0.04 * S });
        exhaustSocketPos = [stackX, wallBaseY + L.annexH * 0.65 + stackH + 0.04 * S, stackZ];

        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.56 * S, 0.03 * S, 1, 2.5));
        const crateClampX = Math.min(annexX + 0.04 * S, L.plinthW * 0.5 - 0.42 * S);
        const crateBaseZ = Math.min(L.annexD * 0.5 + 0.28 * S, L.plinthD * 0.5 - 0.42 * S);
        const c1 = makeMesh('armory_ammo_crate_1', crateGeo, matCrate);
        c1.position.set(crateClampX - 0.22 * S, L.plinthH + 0.20 * S, crateBaseZ);
        c1.rotation.y = 0.08;
        const c2 = makeMesh('armory_ammo_crate_2', crateGeo, matCrate);
        c2.position.set(crateClampX + 0.24 * S, L.plinthH + 0.20 * S, crateBaseZ - 0.24 * S);
        c2.rotation.y = -0.14;
        const c3 = makeMesh('armory_ammo_crate_3', crateGeo, matBrass);
        c3.scale.set(0.76, 0.68, 0.76);
        c3.position.set(crateClampX, L.plinthH + 0.54 * S, crateBaseZ - 0.10 * S);
        c3.rotation.y = 0.22;
        annexGroup.add(c1, c2, c3);
        crateGeo.dispose();

        addAutoCollider(annexGroup, { name: 'col_armory_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorX, L.plinthH, frontWallHalfD + rampLen + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.hullOffsetX, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.hullOffsetX + L.wallW * 0.27, wallBaseY + 1.05 * S, frontWallHalfD + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged', 'shield'] });
    addSocket('vfx_exhaust', animGroup, exhaustSocketPos, [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_armory_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_armory_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_armory_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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