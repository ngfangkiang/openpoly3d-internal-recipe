// Asset: perimeter_guard_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Fortified perimeter watchtower with tapered concrete core, cantilevered catwalk, panoramic cab, and 360° rotating searchlight turret.

export const meta = {
    id: 'perimeter_guard_tower',
    name: 'Perimeter Guard Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_searchlight', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tower', 'guard_tower', 'watchtower', 'perimeter', 'rts', 'outpost', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'concrete_navy', 'desert_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 7.2, step: 0.6 },
        roofStyle: { type: 'select', group: 'structure', default: 'overhang_flat', options: ['overhang_flat', 'pitched_bunker'] },
        hasPerimeterGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Outpost Tower',
            values: { colorway: 'tactical_olive', accentColor: '', towerHeight: 5.8, roofStyle: 'overhang_flat', hasPerimeterGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sentry Post',
            values: { colorway: 'concrete_navy', accentColor: '', towerHeight: 4.8, roofStyle: 'overhang_flat', hasPerimeterGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Command Watch Citadel',
            values: { colorway: 'tactical_olive', accentColor: '', towerHeight: 7.2, roofStyle: 'pitched_bunker', hasPerimeterGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Searchlight Patrol',
            values: { colorway: 'concrete_navy', accentColor: '#FF9E2C', towerHeight: 6.4, roofStyle: 'overhang_flat', hasPerimeterGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Bunker Spire',
            values: { colorway: 'desert_outpost', accentColor: '#00E5FF', towerHeight: 5.2, roofStyle: 'pitched_bunker', hasPerimeterGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['fortified_perimeter_wall', 'security_checkpoint_gate', 'automated_sentry_turret', 'tactical_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'concrete_navy', 'desert_outpost'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 7.2, 5.8);
    const roofStyle = pick(options.roofStyle, ['overhang_flat', 'pitched_bunker'], 'overhang_flat');
    const hasPerimeterGear = options.hasPerimeterGear !== undefined ? Boolean(options.hasPerimeterGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasPerimeterGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: {
            concrete: '#7D848B', armor: '#4F6349', trim: '#3B424A',
            steel: '#A9B6C2', sandbag: '#B8A27A', glow: '#FF9E2C', decalBg: '#2E3A2B'
        },
        concrete_navy: {
            concrete: '#828B96', armor: '#395370', trim: '#2E3540',
            steel: '#B6C3D0', sandbag: '#9C9688', glow: '#00E5FF', decalBg: '#223144'
        },
        desert_outpost: {
            concrete: '#B59E82', armor: '#9B7B54', trim: '#4F443A',
            steel: '#B0B8BF', sandbag: '#CFAF7E', glow: '#FF9E2C', decalBg: '#5B4631'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.26 * S;
    const baseHVal = (towerHeight * 0.48) * S;
    const deckYVal = plinthHVal - 0.02 * S + baseHVal;
    const deckHVal = 0.20 * S;
    const cabBaseYVal = deckYVal + deckHVal - 0.02 * S;
    const cabHVal = 1.62 * S;
    const roofBaseYVal = cabBaseYVal + cabHVal - 0.04 * S;
    const roofFlatHVal = 0.26 * S;
    const roofPitchHVal = 0.72 * S;
    const turretBaseYVal = roofStyle === 'pitched_bunker'
        ? roofBaseYVal + roofPitchHVal + 0.02 * S
        : roofBaseYVal + roofFlatHVal - 0.01 * S;
    const yawPivotYVal = turretBaseYVal + 0.24 * S;

    const L = strictLayout({
        S,
        plinthW: 3.80 * S, plinthH: plinthHVal, plinthD: 3.80 * S,
        plinthTopY: plinthHVal,
        baseW: 2.24 * S, baseH: baseHVal, baseD: 2.24 * S, baseTaper: 0.86,
        deckY: deckYVal, deckW: 3.16 * S, deckH: deckHVal, deckD: 3.16 * S,
        cabBaseY: cabBaseYVal, cabW: 2.16 * S, cabH: cabHVal, cabD: 2.16 * S, cabTaper: 0.94,
        roofBaseY: roofBaseYVal, roofW: 2.82 * S, roofD: 2.82 * S,
        roofFlatH: roofFlatHVal, roofPitchH: roofPitchHVal,
        turretBaseY: turretBaseYVal, yawPivotY: yawPivotYVal,
        railH: 0.64 * S,
        rSlew: 0.42 * S, rLight: 0.25 * S, rPost: 0.055 * S, rRail: 0.026 * S,
        hasPerimeterGear
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSandbag = makeMat('mat_tower_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_tower_beacon', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.16, metalness: 0.08,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_sandbag) matByName.mat_tower_sandbag.color.set(p.sandbag);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.22);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    // 1. Plinth & Tapered Concrete Core Shaft
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh('tower_plinth_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.42 * S, 0.22 * S, L.baseD + 0.42 * S, 0.05 * S, 2, 2.5)), matTrim);
    plinthCollar.position.set(0, L.plinthTopY + 0.09 * S, 0);
    animGroup.add(plinthCollar);

    const shaftBotY = L.plinthTopY - 0.02 * S;
    const baseShaft = markNamedPart(makeMesh('tower_base_shaft', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.07 * S, 2, 2.45, L.baseTaper), matConcrete));
    baseShaft.position.set(0, shaftBotY + L.baseH * 0.5, 0);
    animGroup.add(baseShaft);

    // 4 Corner Steel Buttress Legs + Footing Pads + Side/Rear Cross-Bracing
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5));
    const legBotX = L.plinthW * 0.38;
    const legBotZ = L.plinthD * 0.38;
    const legTopX = L.deckW * 0.43;
    const legTopZ = L.deckD * 0.43;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`buttress_pad_${tag}`, padGeo, matTrim);
            pad.position.set(sx * legBotX, L.plinthTopY + 0.05 * S, sz * legBotZ);
            animGroup.add(pad);
            makeStrutBetween(
                `buttress_leg_${tag}`,
                [sx * legBotX, L.plinthTopY + 0.06 * S, sz * legBotZ],
                [sx * legTopX, L.deckY + 0.05 * S, sz * legTopZ],
                [0.115 * S, 0.088 * S], matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }
    padGeo.dispose();

    const braceY0 = L.plinthTopY + L.baseH * 0.22;
    const braceY1 = L.plinthTopY + L.baseH * 0.78;
    const bx0 = legBotX + (legTopX - legBotX) * 0.22;
    const bx1 = legBotX + (legTopX - legBotX) * 0.78;
    const bz0 = legBotZ + (legTopZ - legBotZ) * 0.22;
    const bz1 = legBotZ + (legTopZ - legBotZ) * 0.78;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`brace_side_${sTag}_a`, [sx * bx0, braceY0, -bz0], [sx * bx1, braceY1, bz1], 0.034 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`brace_side_${sTag}_b`, [sx * (bx0 + 0.035 * S), braceY0, bz0], [sx * (bx1 + 0.035 * S), braceY1, -bz1], 0.034 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    }
    makeStrutBetween('brace_rear_a', [-bx0, braceY0, -bz0], [bx1, braceY1, -bz1], 0.034 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('brace_rear_b', [bx0, braceY0, -(bz0 + 0.035 * S)], [-bx1, braceY1, -(bz1 + 0.035 * S)], 0.034 * S, matTrim, { parent: animGroup, embed: 0.03 * S });

    // Front Recessed Armored Door (+Z, proud of tapered shaft) & Rear Service Hatch (-Z)
    const doorH = 1.46 * S;
    const doorD = 0.24 * S;
    const doorBotY = L.plinthTopY + 0.14 * S;
    const zWallDoor = L.baseD * 0.5 * (1 - (1 - L.baseTaper) * ((doorBotY - shaftBotY) / L.baseH));
    const doorFrame = markNamedPart(makeMesh('tower_front_door', makeRecessedPanel(0.96 * S, doorH, doorD, 0.10 * S, 0.14 * S, 0.02 * S), matTrim));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, zWallDoor + 0.05 * S);
    animGroup.add(doorFrame);

    const doorSill = makeMesh('tower_door_sill', makeRoundedBox(1.18 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5), matConcrete);
    doorSill.position.set(0, L.plinthTopY + 0.07 * S, zWallDoor + 0.10 * S);
    animGroup.add(doorSill);

    const doorHandle = makeMesh('tower_door_handle', makeRoundedBox(0.06 * S, 0.22 * S, 0.08 * S, 0.015 * S, 1, 2.5), matBrass);
    doorHandle.position.set(0.28 * S, doorBotY + doorH * 0.48, zWallDoor + 0.05 * S - 0.01 * S);
    animGroup.add(doorHandle);

    const sectorDecalMat = makeCanvasDecal('mat_tower_sector_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + stripeW, 0);
            ctx2d.lineTo(sx + stripeW - 44, 54); ctx2d.lineTo(sx - 44, 54);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 54); ctx2d.lineTo(sx + stripeW, h - 54);
            ctx2d.lineTo(sx + stripeW - 44, h); ctx2d.lineTo(sx - 44, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 66, w - 36, h - 132);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-04', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AUTHORIZED', w * 0.5, h * 0.66, w - 72);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('tower_door_decal', doorFrame, sectorDecalMat, [0.56 * S, 0.42 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.008 * S, offsetUV: [0, 0.18 * S], parent: animGroup
    });

    const hatchY = L.plinthTopY + L.baseH * 0.44;
    const zWallRear = L.baseD * 0.5 * (1 - (1 - L.baseTaper) * ((hatchY - 0.38 * S - shaftBotY) / L.baseH));
    const rearHatch = makeMesh('tower_rear_hatch', makeRecessedPanel(0.76 * S, 0.76 * S, 0.20 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }), matTrim);
    rearHatch.position.set(0, hatchY, -(zWallRear + 0.04 * S));
    animGroup.add(rearHatch);

    // 2. Cantilevered Watch Catwalk Deck & Safety Railings
    const watchDeck = markNamedPart(makeMesh('tower_watch_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5)), matTrim));
    watchDeck.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(watchDeck);

    const deckTopY = L.deckY + L.deckH;
    const railX = L.deckW * 0.46;
    const railZ = L.deckD * 0.46;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 1.9, L.railH + 0.04 * S, L.rPost * 1.9, 0.018 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`rail_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matSteel);
            cp.position.set(sx * railX, deckTopY + L.railH * 0.5 - 0.01 * S, sz * railZ);
            animGroup.add(cp);
        }
    }
    const balGeo = makeRoundedBox(L.rPost * 1.2, L.railH, L.rPost * 1.2, 0.012 * S, 1, 2.5);
    for (const off of [-0.46 * S, 0.46 * S]) {
        for (const [tag, bx, bz] of [
            [`f_${off > 0 ? 'l' : 'r'}`, off, railZ],
            [`b_${off > 0 ? 'l' : 'r'}`, off, -railZ],
            [`l_${off > 0 ? 'f' : 'b'}`, railX, off]
        ]) {
            const bal = makeMesh(`rail_baluster_${tag}`, balGeo, matSteel);
            bal.position.set(bx, deckTopY + L.railH * 0.5 - 0.01 * S, bz);
            animGroup.add(bal);
        }
    }
    if (!hasPerimeterGear) {
        for (const off of [-0.46 * S, 0.46 * S]) {
            const bal = makeMesh(`rail_baluster_r_${off > 0 ? 'f' : 'b'}`, balGeo, matSteel);
            bal.position.set(-railX, deckTopY + L.railH * 0.5 - 0.01 * S, off);
            animGroup.add(bal);
        }
    } else {
        const bal = makeMesh('rail_baluster_r_f', balGeo, matSteel);
        bal.position.set(-railX, deckTopY + L.railH * 0.5 - 0.01 * S, 0.16 * S);
        animGroup.add(bal);
    }
    postGeo.dispose(); balGeo.dispose();

    for (const [tierTag, yFrac] of [['top', 0.94], ['mid', 0.50]]) {
        const ry = deckTopY + L.railH * yFrac;
        makeStrutBetween(`rail_front_${tierTag}`, [-railX, ry, railZ], [railX, ry, railZ], L.rRail, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rail_back_${tierTag}`, [-railX, ry, -railZ], [railX, ry, -railZ], L.rRail, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`rail_left_${tierTag}`, [railX, ry, -railZ], [railX, ry, railZ], L.rRail, matSteel, { parent: animGroup, embed: 0.02 * S });
        if (!hasPerimeterGear) {
            makeStrutBetween(`rail_right_${tierTag}`, [-railX, ry, -railZ], [-railX, ry, railZ], L.rRail, matSteel, { parent: animGroup, embed: 0.02 * S });
        } else {
            makeStrutBetween(`rail_right_${tierTag}`, [-railX, ry, 0.16 * S], [-railX, ry, railZ], L.rRail, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 3. Elevated Armored Guardhouse Cab & Panoramic Windows
    const guardCab = markNamedPart(makeMesh('tower_guard_cab', makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.06 * S, 2, 2.45, L.cabTaper), matArmor));
    guardCab.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(guardCab);

    const cabSkirt = makeMesh('tower_cab_skirt', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, 0.46 * S, L.cabD + 0.08 * S, 0.04 * S, 2, 2.5)), matTrim);
    cabSkirt.position.set(0, L.cabBaseY + 0.23 * S, 0);
    animGroup.add(cabSkirt);

    const emblemMat = makeCanvasDecal('mat_tower_outpost_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.decalBg, primaryColor: '#E6B84C', accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('tower_cab_emblem', cabSkirt, emblemMat, [0.34 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.010 * S, parent: animGroup
    });

    const winY = L.cabBaseY + L.cabH * 0.58;
    const taperWin = 1 - (1 - L.cabTaper) * ((winY - L.cabBaseY) / L.cabH);
    const slopeCab = Math.atan2(L.cabD * 0.5 * (1 - L.cabTaper), L.cabH);
    const winFrameGeo = makeRecessedPanel(1.38 * S, 0.64 * S, 0.16 * S, 0.075 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(1.18 * S, 0.46 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    const winGlassGeo = makeRoundedBox(1.20 * S, 0.48 * S, 0.025 * S, 0.008 * S, 1, 2.6);
    const mullionGeo = makeRoundedBox(0.055 * S, 0.50 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const winDist = L.cabD * 0.5 * taperWin + 0.025 * S;
    for (const [wi, ry] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
        const sx = Math.sin(ry), cz = Math.cos(ry);
        const wf = makeMesh(`cab_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(sx * winDist, winY, cz * winDist);
        wf.rotation.set(0, ry, 0); wf.rotateX(-slopeCab);
        const wGlow = makeMesh(`cab_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wGlow.position.set(sx * (winDist - 0.01 * S), winY, cz * (winDist - 0.01 * S));
        wGlow.rotation.set(0, ry, 0); wGlow.rotateX(-slopeCab);
        const wGlass = makeMesh(`cab_win_glass_${wi}`, winGlassGeo, matGlass, false);
        wGlass.position.set(sx * (winDist + 0.025 * S), winY, cz * (winDist + 0.025 * S));
        wGlass.rotation.set(0, ry, 0); wGlass.rotateX(-slopeCab);
        animGroup.add(wf, wGlow, wGlass);
        for (const mx of [-0.36 * S, 0.36 * S]) {
            const mul = makeMesh(`cab_win_mullion_${wi}_${mx > 0 ? 'l' : 'r'}`, mullionGeo, matSteel);
            mul.position.set(sx * (winDist + 0.042 * S) + cz * mx, winY, cz * (winDist + 0.042 * S) - sx * mx);
            mul.rotation.set(0, ry, 0); mul.rotateX(-slopeCab);
            animGroup.add(mul);
        }
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); winGlassGeo.dispose(); mullionGeo.dispose();

    // 4. Roof Structure (Flat Overhang vs Pitched Bunker)
    let roofMain;
    if (roofStyle === 'overhang_flat') {
        roofMain = markNamedPart(makeMesh('tower_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofFlatH, L.roofD, 0.05 * S, 2, 2.4)), matArmor));
        roofMain.position.set(0, L.roofBaseY + L.roofFlatH * 0.5, 0);
        animGroup.add(roofMain);

        const paraH = 0.14 * S;
        const paraY = L.roofBaseY + L.roofFlatH + paraH * 0.5 - 0.01 * S;
        const pLong = makeRoundedBox(L.roofW - 0.16 * S, paraH, 0.14 * S, 0.025 * S, 1, 2.5);
        const pShort = makeRoundedBox(0.14 * S, paraH, L.roofD - 0.44 * S, 0.025 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const pb = makeMesh(`roof_parapet_${sz > 0 ? 'f' : 'b'}`, pLong, matTrim);
            pb.position.set(0, paraY, sz * (L.roofD * 0.5 - 0.12 * S));
            animGroup.add(pb);
        }
        for (const sx of [-1, 1]) {
            const ps = makeMesh(`roof_parapet_${sx > 0 ? 'l' : 'r'}`, pShort, matTrim);
            ps.position.set(sx * (L.roofW * 0.5 - 0.12 * S), paraY, 0);
            animGroup.add(ps);
        }
        pLong.dispose(); pShort.dispose();

        const acUnit = makeMesh('roof_ac_unit', makeRecessedPanel(0.56 * S, 0.20 * S, 0.44 * S, 0.05 * S, 0.06 * S, 0.014 * S, { upAxis: '+y' }), matSteel);
        acUnit.position.set(L.roofW * 0.30, L.roofBaseY + L.roofFlatH + 0.08 * S, -L.roofD * 0.28);
        animGroup.add(acUnit);
    } else {
        const pitchW = L.roofW + 0.16 * S;
        const pitchD = L.roofD + 0.16 * S;
        roofMain = markNamedPart(makeMesh('tower_pitched_roof', makeFlaredRoof(pitchW, L.roofPitchH, pitchD, 0.14 * S, 0.04 * S, { ridgeAxis: 'x' }), matArmor));
        roofMain.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMain);

        const gHalfD = L.cabD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.cabW * 0.45, gz, pitchW, L.roofPitchH, pitchD, 0.04 * S, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTrim);
            g.position.set(sgn * (L.cabW * 0.44), L.roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const capPad = makeMesh('roof_turret_pad', makeRoundedBox(1.16 * S, 0.14 * S, 1.16 * S, 0.03 * S, 2, 2.5), matTrim);
        capPad.position.set(0, L.turretBaseY - 0.04 * S, 0);
        animGroup.add(capPad);
    }

    // 5. Rotating Roof Searchlight Turret (360° Sweep-Clear)
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.08, 0.08 * S],
        [L.rSlew * 0.96, 0.12 * S], [L.rSlew * 0.92, 0.24 * S], [0, 0.24 * S]
    ], 18);
    const turretPedestal = markNamedPart(makeMesh('turret_pedestal', pedGeo, matTrim));
    turretPedestal.position.set(0, L.turretBaseY - 0.02 * S, 0);
    animGroup.add(turretPedestal);

    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
    });

    const tableGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.88, -0.02 * S], [L.rSlew * 0.92, 0.04 * S],
        [L.rSlew * 0.84, 0.09 * S], [0, 0.09 * S]
    ], 18);
    const turretTable = markNamedPart(makeMesh('turret_turntable', tableGeo, matArmor));
    turretYawPivot.add(turretTable);

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.36 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const yoke = makeMesh(`turret_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matSteel);
        yoke.position.set(sx * (L.rLight + 0.07 * S), 0.22 * S, 0);
        turretYawPivot.add(yoke);
    }
    yokeGeo.dispose();

    const battPack = makeMesh('turret_battery_pack', makeRoundedBox(0.36 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.5), matTrim);
    battPack.position.set(0, 0.18 * S, -0.28 * S);
    turretYawPivot.add(battPack);

    const beaconCap = makeMesh('turret_beacon_light', makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.06 * S], [0.045 * S, 0.11 * S], [0, 0.12 * S]
    ], 12), matBeacon);
    beaconCap.position.set(0.10 * S, 0.29 * S, -0.28 * S);
    turretYawPivot.add(beaconCap);

    makeStrutBetween('turret_comms_whip', [-0.14 * S, 0.28 * S, -0.32 * S], [-0.18 * S, 1.02 * S, -0.38 * S], [0.018 * S, 0.008 * S], matSteel, { parent: turretYawPivot, embed: 0.03 * S });

    const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.34 * S, 0], {
        role: 'turret_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 15] }
    });

    const drumGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rLight * 0.72, -0.26 * S], [L.rLight * 0.96, -0.18 * S],
        [L.rLight, 0.16 * S], [L.rLight * 1.06, 0.24 * S], [L.rLight * 0.86, 0.24 * S],
        [L.rLight * 0.82, 0.14 * S], [0, 0.14 * S]
    ], 20);
    const searchlightDrum = markNamedPart(makeMesh('searchlight_drum', drumGeo, matArmor));
    searchlightDrum.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(searchlightDrum);

    const bezelGeo = makeLatheProfile([
        [L.rLight * 0.86, 0.18 * S], [L.rLight * 1.10, 0.18 * S],
        [L.rLight * 1.12, 0.27 * S], [L.rLight * 0.88, 0.27 * S], [L.rLight * 0.86, 0.18 * S]
    ], 20);
    const searchlightBezel = makeMesh('searchlight_bezel', bezelGeo, matBrass);
    searchlightBezel.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(searchlightBezel);

    const lensCore = makeMesh('searchlight_lens_core', makeLatheProfile([
        [0, 0.13 * S], [L.rLight * 0.80, 0.13 * S], [L.rLight * 0.78, 0.18 * S], [0, 0.21 * S]
    ], 16), matGlow, false);
    lensCore.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(lensCore);

    const lensGlass = makeMesh('searchlight_lens_glass', makeLatheProfile([
        [0, 0.21 * S], [L.rLight * 0.84, 0.21 * S], [L.rLight * 0.76, 0.25 * S], [0, 0.28 * S]
    ], 16), matGlass, false);
    lensGlass.rotation.x = Math.PI * 0.5;
    barrelPitchPivot.add(lensGlass);

    const opticPod = makeMesh('searchlight_optic_pod', makeRoundedBox(0.14 * S, 0.14 * S, 0.28 * S, 0.025 * S, 1, 2.5), matTrim);
    opticPod.position.set(-(L.rLight + 0.04 * S), 0.06 * S, 0.02 * S);
    barrelPitchPivot.add(opticPod);

    // 6. Toggleable Perimeter Gear (Caged Ladder, Junction Box, Sandbag Barricade, Bollards)
    if (hasPerimeterGear) {
        const ladX = -(L.deckW * 0.5 + 0.04 * S);
        const ladZ = -0.32 * S;
        const ladHalfW = 0.22 * S;
        const ladTopY = deckTopY + 0.24 * S;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `ladder_rail_${sz > 0 ? 'f' : 'b'}`,
                [ladX, L.plinthTopY, ladZ + sz * ladHalfW],
                [ladX, ladTopY, ladZ + sz * ladHalfW],
                0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
            );
        }
        const rungCount = Math.max(6, Math.floor((ladTopY - L.plinthTopY - 0.35 * S) / (0.36 * S)));
        for (let r = 0; r < rungCount; r++) {
            const ry = L.plinthTopY + 0.28 * S + r * ((ladTopY - L.plinthTopY - 0.52 * S) / Math.max(1, rungCount - 1));
            makeStrutBetween(`ladder_rung_${r + 1}`, [ladX, ry, ladZ - ladHalfW], [ladX, ry, ladZ + ladHalfW], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        }
        makeStrutBetween('ladder_tie_bot', [ladX, L.plinthTopY + 0.35 * S, ladZ], [-(L.baseW * 0.45), L.plinthTopY + 0.35 * S, ladZ], 0.024 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('ladder_tie_top', [ladX, L.deckY + 0.08 * S, ladZ], [-(L.deckW * 0.45), L.deckY + 0.08 * S, ladZ], 0.026 * S, matTrim, { parent: animGroup, embed: 0.03 * S });

        const cageCount = 3;
        for (let c = 0; c < cageCount; c++) {
            const cy = L.plinthTopY + 1.35 * S + c * ((L.deckY - L.plinthTopY - 1.35 * S) / Math.max(1, cageCount - 1));
            const hoopPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = -Math.PI * 0.5 + (k / 8) * Math.PI;
                hoopPts.push([ladX - Math.cos(ang) * 0.32 * S, cy, ladZ + Math.sin(ang) * (ladHalfW + 0.06 * S)]);
            }
            const hoop = makeMesh(`ladder_cage_hoop_${c + 1}`, makeTaperedTube(hoopPts, 0.016 * S, 10, 6), matSteel);
            animGroup.add(hoop);
        }

        const juncY = L.plinthTopY + L.baseH * 0.46;
        const xWallJunc = L.baseW * 0.5 * (1 - (1 - L.baseTaper) * ((juncY - 0.30 * S - shaftBotY) / L.baseH));
        const juncBox = markNamedPart(makeMesh('tower_junction_box', makeRecessedPanel(0.22 * S, 0.62 * S, 0.52 * S, 0.05 * S, 0.06 * S, 0.015 * S, { upAxis: '+x' }), matTrim));
        juncBox.position.set(xWallJunc + 0.06 * S, juncY, 0.22 * S);
        animGroup.add(juncBox);
        makeStrutBetween('tower_conduit_pipe', [xWallJunc + 0.08 * S, juncY + 0.28 * S, 0.22 * S], [xWallJunc + 0.08 * S, L.deckY + 0.04 * S, 0.22 * S], 0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const bagGeo = makeRoundedBox(0.52 * S, 0.18 * S, 0.28 * S, 0.06 * S, 2, 2.35);
        const bagCoords = [
            [1.06 * S, L.plinthTopY + 0.08 * S, 1.46 * S, 0.04],
            [1.42 * S, L.plinthTopY + 0.08 * S, 1.18 * S, -0.72],
            [1.46 * S, L.plinthTopY + 0.08 * S, 0.72 * S, -1.52],
            [1.24 * S, L.plinthTopY + 0.24 * S, 1.34 * S, -0.36],
            [1.44 * S, L.plinthTopY + 0.24 * S, 0.94 * S, -1.24]
        ];
        for (const [idx, [bx, by, bz, ry]] of bagCoords.entries()) {
            const bag = makeMesh(`perimeter_sandbag_${idx + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.y = ry;
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const bolGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.095 * S, 0.42 * S], [0.075 * S, 0.48 * S], [0, 0.49 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const bol = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}`, bolGeo, matBrass);
            bol.position.set(sx * 0.72 * S, L.plinthTopY - 0.01 * S, L.plinthD * 0.5 - 0.24 * S);
            animGroup.add(bol);
        }
        bolGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.baseD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.turretBaseY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, 0.30 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('mount_point_1', animGroup, [L.deckW * 0.44, deckTopY + L.railH, L.deckD * 0.36], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider([plinth, baseShaft], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([watchDeck, guardCab, roofMain], { name: 'col_tower_cab', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_tower_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}