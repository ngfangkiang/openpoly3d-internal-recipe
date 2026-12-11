// Asset: rts_command_center | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi armored RTS Command Center with recessed blast vestibule, roof helipad,
// rear reactor bay, tiered wing pods, and 360-degree rotating tactical radar array (rotary_mechanism).

export const meta = {
    id: 'rts_command_center',
    name: 'RTS Command Center',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_radar', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'base', 'command', 'hq', 'scifi', 'military', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alliance_steel', options: ['alliance_steel', 'vanguard_olive', 'crimson_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        upgradeTier: { type: 'select', group: 'structure', default: 'tier2_radar', options: ['tier1_outpost', 'tier2_radar', 'tier3_citadel'] },
        hasHelipadAndCrates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alliance Command HQ',
            values: { colorway: 'alliance_steel', accentColor: '', footprintWidth: 4.6, upgradeTier: 'tier2_radar', hasHelipadAndCrates: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Outpost',
            values: { colorway: 'vanguard_olive', accentColor: '', footprintWidth: 4.0, upgradeTier: 'tier1_outpost', hasHelipadAndCrates: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tier-3 Citadel HQ',
            values: { colorway: 'alliance_steel', accentColor: '#00E5FF', footprintWidth: 5.2, upgradeTier: 'tier3_citadel', hasHelipadAndCrates: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Citadel',
            values: { colorway: 'crimson_syndicate', accentColor: '#FF3B6B', footprintWidth: 4.6, upgradeTier: 'tier3_citadel', hasHelipadAndCrates: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Command',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', footprintWidth: 4.9, upgradeTier: 'tier2_radar', hasHelipadAndCrates: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_barracks_depot', 'rts_resource_refinery', 'rts_laser_turret', 'rts_power_reactor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alliance_steel', 'vanguard_olive', 'crimson_syndicate'], 'alliance_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const upgradeTier = pick(options.upgradeTier, ['tier1_outpost', 'tier2_radar', 'tier3_citadel'], 'tier2_radar');
    const hasHelipadAndCrates = options.hasHelipadAndCrates !== undefined ? Boolean(options.hasHelipadAndCrates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, upgradeTier, hasHelipadAndCrates, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        alliance_steel: {
            armor: '#D3DCE6',
            trim: '#4A5564',
            concrete: '#77808C',
            faction: '#2F6FD6',
            metal: '#B2BECB',
            crate: '#9C6B3F',
            glow: '#00E5FF'
        },
        vanguard_olive: {
            armor: '#9AA38A',
            trim: '#495042',
            concrete: '#787C75',
            faction: '#D98A2B',
            metal: '#A6B0B8',
            crate: '#8C6239',
            glow: '#FF9E2C'
        },
        crimson_syndicate: {
            armor: '#59606B',
            trim: '#353A43',
            concrete: '#6B717A',
            faction: '#C93B4B',
            metal: '#9FAAB5',
            crate: '#7A5434',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alliance_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierNum = upgradeTier === 'tier3_citadel' ? 3 : upgradeTier === 'tier2_radar' ? 2 : 1;
    const hullW = footprintWidth * S;
    const hullH = (tierNum === 3 ? 2.18 : 1.98) * S;
    const hullD = 3.65 * S;
    const plinthW = (footprintWidth + 1.25) * S;
    const plinthH = 0.26 * S;
    const plinthD = 4.95 * S;
    const hullBaseY = plinthH - 0.02 * S;
    const roofDeckH = 0.22 * S;
    const roofDeckBaseY = hullBaseY + hullH - 0.04 * S;
    const roofDeckTopY = roofDeckBaseY + roofDeckH;
    const bridgeW = (tierNum === 3 ? 2.15 : 1.88) * S;
    const bridgeH = (tierNum === 1 ? 0.92 : tierNum === 2 ? 1.18 : 1.38) * S;
    const bridgeD = 1.72 * S;
    const bridgeX = 0.42 * S;
    const bridgeZ = -0.58 * S;
    const bridgeTopY = roofDeckTopY - 0.03 * S + bridgeH;
    const radarPedH = (tierNum === 1 ? 0.28 : 0.42) * S;
    const radarPivotY = bridgeTopY + 0.14 * S + radarPedH;

    const L = strictLayout({
        S,
        tierNum,
        plinthW,
        plinthH,
        plinthD,
        hullW,
        hullH,
        hullD,
        hullBaseY,
        roofDeckW: hullW * 0.88,
        roofDeckH,
        roofDeckD: hullD * 0.86,
        roofDeckBaseY,
        roofDeckTopY,
        bridgeW,
        bridgeH,
        bridgeD,
        bridgeX,
        bridgeZ,
        bridgeTopY,
        radarPedH,
        radarX: bridgeX + 0.12 * S,
        radarZ: bridgeZ - 0.06 * S,
        radarPivotY,
        padX: -hullW * 0.22,
        padZ: 0.46 * S,
        padDiam: 1.32 * S,
        rDish: (tierNum === 3 ? 0.62 : tierNum === 2 ? 0.54 : 0.42) * S
    });

    const matConcrete = makeMat('mat_cmd_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_cmd_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cmd_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.16,
        microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_cmd_faction', 'cloth_accent', {
        color: pal.faction,
        roughness: 0.46,
        metalness: 0.06
    });
    const matMetal = makeMat('mat_cmd_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_cmd_dark_iron', 'metal_hardware', {
        color: '#343B44',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matCrate = makeMat('mat_cmd_crate', 'wood_natural', {
        color: pal.crate,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'wood'
    });
    const matGlass = makeMat('mat_cmd_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.18,
        transparent: true,
        opacity: 0.68,
        depthWrite: false
    });
    const matGlow = makeMat('mat_cmd_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alliance_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cmd_armor) matByName.mat_cmd_armor.color.set(p.armor);
        if (matByName.mat_cmd_trim) matByName.mat_cmd_trim.color.set(p.trim);
        if (matByName.mat_cmd_concrete) matByName.mat_cmd_concrete.color.set(p.concrete);
        if (matByName.mat_cmd_faction) matByName.mat_cmd_faction.color.set(p.faction);
        if (matByName.mat_cmd_metal) matByName.mat_cmd_metal.color.set(p.metal);
        if (matByName.mat_cmd_crate) matByName.mat_cmd_crate.color.set(p.crate);
        if (matByName.mat_cmd_glow) {
            matByName.mat_cmd_glow.color.set(g);
            setDayEmissive(matByName.mat_cmd_glow, g, 0.26);
            setNightEmissive(matByName.mat_cmd_glow, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth & Entry Ramp
    const plinth = markNamedPart(makeMesh(
        'command_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronCollar = makeMesh(
        'plinth_apron_collar',
        makeRoundedBox(L.hullW + 0.36 * S, 0.14 * S, L.hullD + 0.36 * S, 0.06 * S, 2, 2.45),
        matTrim
    );
    apronCollar.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(apronCollar);

    const rampPts = [
        [-0.08 * S, 0],
        [0.58 * S, 0],
        [0.02 * S, L.plinthH - 0.02 * S],
        [-0.08 * S, L.plinthH - 0.02 * S]
    ];
    const entryRamp = markNamedPart(makeMesh(
        'command_entry_ramp',
        makeBeveledExtrude(rampPts, 1.56 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S }),
        matTrim
    ));
    entryRamp.position.set(0, 0.004 * S, L.plinthD * 0.5 - 0.04 * S);
    animGroup.add(entryRamp);

    // 2. Main Armored Bunker Hull + 4 Corner Buttresses + Belt Trim
    const mainHull = markNamedPart(makeMesh(
        'command_main_hull',
        makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.12 * S, 2, 2.45, 0.90),
        matArmor
    ));
    mainHull.position.set(0, L.hullBaseY + L.hullH * 0.5, 0);
    animGroup.add(mainHull);

    const beltTrim = makeMesh(
        'hull_belt_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.99, 0.18 * S, L.hullD * 0.99, 0.04 * S, 2, 2.5)),
        matFaction
    );
    beltTrim.position.set(0, L.hullBaseY + L.hullH * 0.62, 0);
    animGroup.add(beltTrim);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.hullH * 0.96, 0.56 * S, 0.07 * S, 2, 2.4, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hull_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(sx * (L.hullW * 0.45), L.hullBaseY + L.hullH * 0.48, sz * (L.hullD * 0.44));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Hangar / Blast Door Vestibule (Proud of Tapered Front Wall)
    const doorW = 1.54 * S;
    const doorH = 1.38 * S;
    const doorD = 0.34 * S;
    const doorRecess = 0.20 * S;
    const doorZ = L.hullD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh(
        'command_blast_door',
        makeRecessedPanel(doorW, doorH, doorD, 0.14 * S, doorRecess, 0.025 * S, { upAxis: '+z' }),
        matTrim
    ));
    doorFrame.position.set(0, L.hullBaseY + doorH * 0.5 + 0.04 * S, doorZ);
    animGroup.add(doorFrame);

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.39, doorH * 0.78, 0.08 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`blast_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matMetal);
        leaf.position.set(sgn * (doorW * 0.21), L.hullBaseY + doorH * 0.5 + 0.04 * S, doorZ + doorD * 0.5 - doorRecess + 0.05 * S);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const entryCanopy = markNamedPart(makeMesh(
        'entry_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.44 * S, 0.24 * S, 0.66 * S, 0.05 * S, 2, 2.4)),
        matArmor
    ));
    entryCanopy.position.set(0, L.hullBaseY + doorH + 0.18 * S, doorZ + 0.18 * S);
    animGroup.add(entryCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `entry_canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (doorW * 0.54), L.hullBaseY + doorH * 0.62, doorZ - 0.02 * S],
            [sgn * (doorW * 0.54), L.hullBaseY + doorH + 0.10 * S, doorZ + 0.42 * S],
            0.042 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    const insigniaMat = makeCanvasDecal('mat_cmd_insignia', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: pal.trim, primaryColor: pal.faction, accentColor: glowHex });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CMD-01', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('entry_canopy_badge', entryCanopy, insigniaMat, [0.86 * S, 0.18 * S], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // 4. Stepped Roof Command Deck & Helipad
    const roofDeck = markNamedPart(makeMesh(
        'command_roof_deck',
        makeRoundedBox(L.roofDeckW, L.roofDeckH, L.roofDeckD, 0.06 * S, 2, 2.45),
        matTrim
    ));
    roofDeck.position.set(0, L.roofDeckBaseY + L.roofDeckH * 0.5, 0);
    animGroup.add(roofDeck);

    const helipadMat = makeCanvasDecal('mat_cmd_helipad', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#363E49';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFBE42';
        ctx2d.lineWidth = 28;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.setLineDash([24, 18]);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 230px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.53, w * 0.56);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('roof_helipad_decal', roofDeck, helipadMat, [L.padDiam, L.padDiam], {
        face: '+y',
        shape: 'circle',
        offsetUV: [L.padX, -L.padZ],
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    const beaconPostGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.025 * S, 1, 2.5);
    const beaconTipGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const padHalf = L.padDiam * 0.52;
    let bIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            bIdx += 1;
            const bx = L.padX + sx * padHalf;
            const bz = L.padZ + sz * padHalf;
            const post = makeMesh(`pad_beacon_post_${bIdx}`, beaconPostGeo, matDarkIron);
            post.position.set(bx, L.roofDeckTopY + 0.05 * S, bz);
            const tip = makeMesh(`pad_beacon_tip_${bIdx}`, beaconTipGeo, matGlow, false);
            tip.position.set(bx, L.roofDeckTopY + 0.13 * S, bz);
            animGroup.add(post, tip);
        }
    }
    beaconPostGeo.dispose();
    beaconTipGeo.dispose();

    // 5. Rear Reactor Bay, Radiator Vents & Exhaust Stacks (Back-3/4 Polish)
    const rearZ = -(L.hullD * 0.5 + 0.05 * S);
    const reactorBay = markNamedPart(makeMesh(
        'rear_reactor_bay',
        makeRecessedPanel(1.42 * S, 1.06 * S, 0.30 * S, 0.14 * S, 0.16 * S, 0.025 * S, { upAxis: '-z' }),
        matTrim
    ));
    reactorBay.position.set(0, L.hullBaseY + 0.88 * S, rearZ);
    animGroup.add(reactorBay);

    const reactorCore = makeMesh(
        'rear_reactor_glow',
        makeRoundedBox(0.92 * S, 0.42 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    reactorCore.position.set(0, L.hullBaseY + 0.88 * S, rearZ - 0.01 * S);
    animGroup.add(reactorCore);

    const ventGeo = makeRecessedPanel(0.62 * S, 0.78 * S, 0.22 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' });
    const stackProfile = [
        [0, 0],
        [0.16 * S, 0],
        [0.16 * S, 0.16 * S],
        [0.12 * S, 0.24 * S],
        [0.12 * S, 1.32 * S],
        [0.15 * S, 1.40 * S],
        [0.15 * S, 1.54 * S],
        [0.09 * S, 1.54 * S],
        [0, 1.48 * S]
    ];
    const stackGeo = makeLatheProfile(stackProfile, 14);
    for (const sgn of [-1, 1]) {
        const vx = sgn * (L.hullW * 0.30);
        const vent = makeMesh(`rear_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matDarkIron);
        vent.position.set(vx, L.hullBaseY + 0.92 * S, rearZ + 0.02 * S);
        const stack = makeMesh(`rear_exhaust_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matMetal);
        stack.position.set(sgn * (L.hullW * 0.22), L.hullBaseY + 0.62 * S, rearZ - 0.14 * S);
        animGroup.add(vent, stack);
        makeStrutBetween(
            `rear_conduit_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.hullW * 0.22), L.hullBaseY + 1.38 * S, rearZ + 0.08 * S],
            [sgn * (L.hullW * 0.22), L.hullBaseY + 1.38 * S, rearZ - 0.14 * S],
            0.048 * S,
            matDarkIron,
            { parent: animGroup, embed: 0.025 * S }
        );
    }
    ventGeo.dispose();
    stackGeo.dispose();

    // 6. Upper Command Bridge Superstructure (Asymmetric Rear-Left/Right Hero Focal Mass)
    const bridgeTower = markNamedPart(makeMesh(
        'command_bridge_tower',
        makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.10 * S, 2, 2.4, 0.88),
        matArmor
    ));
    bridgeTower.position.set(L.bridgeX, L.roofDeckTopY - 0.03 * S + L.bridgeH * 0.5, L.bridgeZ);
    animGroup.add(bridgeTower);

    const bridgeCap = makeMesh(
        'bridge_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.92, 0.18 * S, L.bridgeD * 0.92, 0.05 * S, 2, 2.45)),
        matTrim
    );
    bridgeCap.position.set(L.bridgeX, L.bridgeTopY + 0.06 * S, L.bridgeZ);
    animGroup.add(bridgeCap);

    const visorZ = L.bridgeZ + L.bridgeD * 0.5 + 0.02 * S;
    const visorY = L.roofDeckTopY + L.bridgeH * 0.56;
    const visorFrame = markNamedPart(makeMesh(
        'bridge_visor_frame',
        makeRecessedPanel(L.bridgeW * 0.78, 0.40 * S, 0.20 * S, 0.06 * S, 0.12 * S, 0.018 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    visorFrame.position.set(L.bridgeX, visorY, visorZ);
    animGroup.add(visorFrame);

    const visorGlow = makeMesh(
        'bridge_visor_glow',
        makeRoundedBox(L.bridgeW * 0.62, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    visorGlow.position.set(L.bridgeX, visorY, visorZ - 0.01 * S);
    animGroup.add(visorGlow);

    const visorGlass = makeMesh(
        'bridge_visor_glass',
        makeRoundedBox(L.bridgeW * 0.66, 0.26 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    visorGlass.position.set(L.bridgeX, visorY, visorZ + 0.06 * S);
    animGroup.add(visorGlass);

    // 7. Tier-3 Armored Wing Pods & Flanking Reinforcements
    if (L.tierNum >= 2) {
        const crownBand = makeMesh(
            'bridge_faction_band',
            makeRoundedBox(L.bridgeW * 0.96, 0.12 * S, L.bridgeD * 0.96, 0.03 * S, 1, 2.5),
            matFaction
        );
        crownBand.position.set(L.bridgeX, L.bridgeTopY - 0.06 * S, L.bridgeZ);
        animGroup.add(crownBand);
    }

    if (L.tierNum === 3) {
        const podW = 0.68 * S;
        const podH = 1.24 * S;
        const podD = 2.08 * S;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.08 * S, 2, 2.4, 0.88));
        const louverGeoL = makeRecessedPanel(0.18 * S, 0.62 * S, 1.32 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '+x' });
        const louverGeoR = makeRecessedPanel(0.18 * S, 0.62 * S, 1.32 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-x' });
        for (const sgn of [-1, 1]) {
            const px = sgn * (L.hullW * 0.5 + podW * 0.34);
            const pod = markNamedPart(makeMesh(`wing_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matArmor));
            pod.position.set(px, L.hullBaseY + podH * 0.5 + 0.04 * S, -0.10 * S);
            const louver = makeMesh(`wing_pod_louver_${sgn > 0 ? 'l' : 'r'}`, sgn > 0 ? louverGeoL : louverGeoR, matTrim);
            louver.position.set(px + sgn * (podW * 0.44), L.hullBaseY + podH * 0.52 + 0.04 * S, -0.10 * S);
            const strip = makeMesh(`wing_pod_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.10 * S, 0.92 * S, 0.015 * S, 1, 2.5), matGlow, false);
            strip.position.set(px + sgn * (podW * 0.48), L.hullBaseY + podH * 0.82, -0.10 * S);
            animGroup.add(pod, louver, strip);
        }
        podGeo.dispose();
        louverGeoL.dispose();
        louverGeoR.dispose();
    }

    // 8. Asymmetric Side Generator & Comms Ancillary (Strictly Below Radar Sweep Y)
    const genW = 0.54 * S;
    const genH = 0.88 * S;
    const genD = 0.96 * S;
    const genX = -(L.hullW * 0.5 + genW * 0.36);
    const genZ = -0.72 * S;
    const clampedGenX = Math.max(-(L.plinthW * 0.5 - genW * 0.5 - 0.08 * S), genX);
    const sideGen = markNamedPart(makeMesh(
        'side_gen_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(genW, genH, genD, 0.06 * S, 2, 2.45)),
        matTrim
    ));
    sideGen.position.set(clampedGenX, L.plinthH + genH * 0.5 - 0.02 * S, genZ);
    animGroup.add(sideGen);

    for (const dz of [-0.22 * S, 0.22 * S]) {
        makeStrutBetween(
            `side_conduit_${dz > 0 ? 'f' : 'b'}`,
            [clampedGenX + genW * 0.35, L.plinthH + genH * 0.58, genZ + dz],
            [-(L.hullW * 0.45), L.plinthH + genH * 0.58, genZ + dz],
            0.045 * S,
            matMetal,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    if (hasHelipadAndCrates) {
        const mastTopY = Math.min(L.radarPivotY - 0.22 * S, L.plinthH + genH + 1.15 * S);
        makeStrutBetween(
            'side_comms_mast',
            [clampedGenX - 0.08 * S, L.plinthH + genH - 0.04 * S, genZ - 0.22 * S],
            [clampedGenX - 0.08 * S, mastTopY, genZ - 0.22 * S],
            [0.042 * S, 0.022 * S],
            matMetal,
            { parent: animGroup, embed: 0.03 * S }
        );
        const mastTip = makeMesh('side_comms_beacon', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.025 * S, 1, 2.4), matGlow, false);
        mastTip.position.set(clampedGenX - 0.08 * S, mastTopY + 0.03 * S, genZ - 0.22 * S);
        animGroup.add(mastTip);

        const crateSize = 0.48 * S;
        const crateX = Math.min(L.plinthW * 0.5 - crateSize * 0.5 - 0.14 * S, L.hullW * 0.34);
        const crateZ = Math.min(L.plinthD * 0.5 - crateSize * 0.5 - 0.14 * S, L.hullD * 0.5 + 0.34 * S);
        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateSize, crateSize * 0.88, crateSize, 0.04 * S, 2, 2.5));
        const crate1 = markNamedPart(makeMesh('supply_crate_1', crateGeo, matCrate));
        crate1.position.set(crateX, L.plinthH + crateSize * 0.42, crateZ);
        crate1.rotation.y = 0.14;
        const crate2 = makeMesh('supply_crate_2', crateGeo, matCrate);
        crate2.position.set(crateX - crateSize * 1.08, L.plinthH + crateSize * 0.42, crateZ + 0.04 * S);
        crate2.rotation.y = -0.08;
        animGroup.add(crate1, crate2);
        crateGeo.dispose();

        const barrier = makeMesh(
            'plinth_barrier_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.38 * S, 0.28 * S, 0.04 * S, 2, 2.45, 0.72)),
            matConcrete
        );
        barrier.position.set(-Math.min(L.plinthW * 0.5 - 0.58 * S, L.hullW * 0.34), L.plinthH + 0.17 * S, Math.min(L.plinthD * 0.5 - 0.24 * S, L.hullD * 0.5 + 0.38 * S));
        animGroup.add(barrier);
    }

    // 9. Static Radar Pedestal & 360-Degree Rotating Tactical Radar Array (rotary_mechanism)
    const pedPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.42 * S, 0.10 * S],
        [0.32 * S, L.radarPedH],
        [0, L.radarPedH]
    ];
    const radarPedestal = markNamedPart(makeMesh('radar_pedestal_base', makeLatheProfile(pedPts, 16), matTrim));
    radarPedestal.position.set(L.radarX, L.bridgeTopY + 0.14 * S, L.radarZ);
    animGroup.add(radarPedestal);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.radarX, L.radarPivotY, L.radarZ], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    markNamedPart(rotorPivot);

    const drumPts = [
        [0, -0.02 * S],
        [0.28 * S, -0.02 * S],
        [0.30 * S, 0.14 * S],
        [0.24 * S, 0.24 * S],
        [0, 0.24 * S]
    ];
    const radarDrum = markNamedPart(makeMesh('radar_drum', makeLatheProfile(drumPts, 16), matMetal));
    rotorPivot.add(radarDrum);

    const radarCounterweight = makeMesh(
        'radar_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.4)),
        matFaction
    );
    radarCounterweight.position.set(0, 0.18 * S, -0.22 * S);
    rotorPivot.add(radarCounterweight);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `radar_yoke_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.16 * S, 0.14 * S, 0],
            [sgn * 0.20 * S, 0.44 * S, 0.04 * S],
            0.036 * S,
            matDarkIron,
            { parent: rotorPivot, embed: 0.025 * S }
        );
    }

    const dishOffset = makeOffsetGroup(rotorPivot, 'radar_dish_offset', { rot: [-0.28, 0, 0], pos: [0, 0.46 * S, 0.06 * S] });
    const dishPts = [
        [0, -0.06 * S],
        [L.rDish * 0.35, -0.05 * S],
        [L.rDish * 0.78, 0.04 * S],
        [L.rDish, 0.16 * S],
        [L.rDish * 0.94, 0.19 * S],
        [L.rDish * 0.68, 0.08 * S],
        [0, 0.02 * S]
    ];
    const dishGeo = makeLatheProfile(dishPts, 20);
    dishGeo.rotateX(Math.PI * 0.5);
    const radarDish = markNamedPart(makeMesh('radar_dish', dishGeo, matArmor));
    dishOffset.add(radarDish);

    const feedHorn = makeMesh(
        'radar_feed_horn',
        makeRoundedBox(0.10 * S, 0.10 * S, 0.32 * S, 0.03 * S, 1, 2.5),
        matMetal
    );
    feedHorn.position.set(0, 0, 0.16 * S);
    const radarTip = makeMesh(
        'radar_beacon_tip',
        makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.03 * S, 1, 2.4),
        matGlow,
        false
    );
    radarTip.position.set(0, 0, 0.32 * S);
    dishOffset.add(feedHorn, radarTip);

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.hullD * 0.5 + 0.52 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.padX, L.roofDeckTopY, L.padZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [-(L.hullW * 0.5 + 0.04 * S), L.hullBaseY + 0.55 * S, 0.35 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('vfx_emitter', dishOffset, [0, 0, 0.36 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([plinth, mainHull], { name: 'col_command_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([bridgeTower, bridgeCap], { name: 'col_command_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([rotorPivot], { name: 'col_radar_array', type: 'sphere', parentNode: rotorPivot, layer: 'mechanism' });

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