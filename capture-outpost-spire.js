// Asset: capture_outpost_spire | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'capture_outpost_spire',
    name: 'Capture Outpost Spire',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'capture_point'],
    sceneTags: ['outpost', 'spire', 'capture_point', 'beacon', 'tower', 'scifi', 'landmark', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'crimson_dominion', 'desert_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Outpost Spire',
            values: { colorway: 'vanguard_cobalt', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Recon Beacon',
            values: { colorway: 'desert_bastion', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.95 }
        },
        grand_max: {
            label: 'Citadel Command Spire',
            values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Contested Night Alert',
            values: { colorway: 'crimson_dominion', accentColor: '#FF3B6B', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Arid Relay Monolith',
            values: { colorway: 'desert_bastion', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_drop_pod', 'perimeter_shield_pylon', 'comms_radar_bunker', 'outpost_landing_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'crimson_dominion', 'desert_bastion'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_cobalt: {
            armor: '#D8E0E8',
            concrete: '#626B76',
            frame: '#333B46',
            hardware: '#B8C4D0',
            caution: '#2F6FD6',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        },
        crimson_dominion: {
            armor: '#4B505B',
            concrete: '#3B4048',
            frame: '#252930',
            hardware: '#D4A24C',
            caution: '#C93B4B',
            glow: '#FF3B6B',
            glass: '#F4A2B8'
        },
        desert_bastion: {
            armor: '#D6C3A1',
            concrete: '#7D7466',
            frame: '#433F3A',
            hardware: '#C79B52',
            caution: '#D97B29',
            glow: '#FF9E2C',
            glass: '#BCE4F5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        hasFloodlights,
        baseStepW: 11.4 * S,
        baseStepH: 0.42 * S,
        plinthW: 9.8 * S,
        plinthH: 1.20 * S,
        bunkerW: 6.8 * S,
        bunkerH: 3.20 * S,
        shaftW: 4.2 * S,
        shaftH: 17.8 * S * spireRatio,
        crownH: 4.1 * S * spireRatio,
        antennaH: 1.8 * S * spireRatio,
        rCore: 0.72 * S,
        rDome: 1.18 * S,
        rDish: 0.78 * S,
        rBeacon: 0.28 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_spire_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.34,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_spire_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_spire_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.74,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_spire_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCaution = makeMat('mat_spire_caution', 'cloth_accent', {
        color: pal.caution, roughness: 0.64, metalness: 0.04
    });
    const matGlass = makeMat('mat_spire_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_spire_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_armor) matByName.mat_spire_armor.color.set(p.armor);
        if (matByName.mat_spire_concrete) matByName.mat_spire_concrete.color.set(p.concrete);
        if (matByName.mat_spire_frame) matByName.mat_spire_frame.color.set(p.frame);
        if (matByName.mat_spire_hardware) matByName.mat_spire_hardware.color.set(p.hardware);
        if (matByName.mat_spire_caution) matByName.mat_spire_caution.color.set(p.caution);
        if (matByName.mat_spire_glass) matByName.mat_spire_glass.color.set(p.glass);
        if (matByName.mat_spire_beacon) {
            matByName.mat_spire_beacon.color.set(g);
            setDayEmissive(matByName.mat_spire_beacon, g, 0.45);
            setNightEmissive(matByName.mat_spire_beacon, g, 1.75);
        }
    });

    // Tier 0: Capture Zone Platform & Reinforced Blastcrete Plinth
    const baseStepGeo = makeRoundedBox(L.baseStepW, L.baseStepH, L.baseStepW, 0.12 * S, 2, sm);
    const baseStep = markNamedPart(makeMesh('spire_capture_pad', baseStepGeo, matFrame));
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);
    baseStepGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, sm, 0.96);
    const plinth = markNamedPart(makeMesh('spire_plinth_base', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const zoneBarGeo = makeRoundedBox(3.4 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, sm);
    for (const [zi, zx, zz, zry] of [
        [1, 0, L.baseStepW * 0.5 - 0.34 * S, 0],
        [2, 0, -(L.baseStepW * 0.5 - 0.34 * S), 0],
        [3, L.baseStepW * 0.5 - 0.34 * S, 0, Math.PI * 0.5],
        [4, -(L.baseStepW * 0.5 - 0.34 * S), 0, Math.PI * 0.5]
    ]) {
        const bar = makeMesh(`spire_zone_light_${zi}`, zoneBarGeo, matBeacon, false);
        bar.position.set(zx, L.baseStepH + 0.02 * S, zz);
        bar.rotation.y = zry;
        animGroup.add(bar);
    }
    zoneBarGeo.dispose();

    const rampGeo = makeRoundedBox(3.1 * S, 0.32 * S, 2.2 * S, 0.06 * S, 1, sm);
    const frontRamp = makeMesh('spire_front_ramp', rampGeo, matConcrete);
    frontRamp.position.set(0, 0.58 * S, L.plinthW * 0.5 + 0.62 * S);
    frontRamp.rotation.x = 0.44;
    animGroup.add(frontRamp);
    rampGeo.dispose();

    const curbGeo = makeRoundedBox(0.26 * S, 0.46 * S, 2.24 * S, 0.05 * S, 1, sm);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`spire_ramp_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matFrame);
        curb.position.set(sx * 1.62 * S, 0.68 * S, L.plinthW * 0.5 + 0.62 * S);
        curb.rotation.x = 0.44;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // Tier 1: Armored Outpost Command Bunker
    const bunkerBaseY = L.plinthH - 0.04 * S;
    const bunkerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerW, 0.18 * S, 2, sm, 0.88));
    const bunker = markNamedPart(makeMesh('spire_command_bunker', bunkerGeo, matArmor));
    bunker.position.set(0, bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunker);
    bunkerGeo.dispose();

    const bunkerDeckGeo = makeRoundedBox(L.bunkerW * 0.94, 0.34 * S, L.bunkerW * 0.94, 0.08 * S, 1, sm);
    const bunkerDeck = markNamedPart(makeMesh('spire_bunker_roof_deck', bunkerDeckGeo, matFrame));
    bunkerDeck.position.set(0, bunkerBaseY + L.bunkerH - 0.06 * S, 0);
    animGroup.add(bunkerDeck);
    bunkerDeckGeo.dispose();

    const portalGeo = makeRecessedPanel(2.6 * S, 2.3 * S, 0.74 * S, 0.30 * S, 0.48 * S, 0.06 * S, { face: '+z' });
    const entryPortal = markNamedPart(makeMesh('spire_entry_airlock', portalGeo, matFrame));
    entryPortal.position.set(0, L.plinthH + 1.14 * S, L.bunkerW * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);
    portalGeo.dispose();

    const doorGeo = makeRoundedBox(1.88 * S, 1.78 * S, 0.14 * S, 0.04 * S, 1, sm);
    const doorSlab = makeMesh('spire_airlock_door', doorGeo, matHardware);
    doorSlab.position.set(0, L.plinthH + 1.12 * S, L.bunkerW * 0.5 + 0.01 * S);
    animGroup.add(doorSlab);
    doorGeo.dispose();

    const headerGeo = makeRoundedBox(2.05 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, sm);
    const portalHeader = makeMesh('spire_airlock_status', headerGeo, matBeacon, false);
    portalHeader.position.set(0, L.plinthH + 2.38 * S, L.bunkerW * 0.5 + 0.30 * S);
    animGroup.add(portalHeader);
    headerGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_spire_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.caution;
        ctx2d.fillRect(28, 28, 36, h - 56);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OUTPOST 07', 86, h * 0.38, w - 116);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CAPTURE SECTOR ALPHA', 86, h * 0.72, w - 116);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('spire_sector_plaque', bunker, matPlaque, [2.7 * S, 0.76 * S], {
        face: '+z', offsetUV: [0, 1.06 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const rearBayGeo = makeRecessedPanel(2.8 * S, 1.9 * S, 0.56 * S, 0.26 * S, 0.32 * S, 0.05 * S, { face: '-z' });
    const rearBay = makeMesh('spire_rear_coolant_bay', rearBayGeo, matFrame);
    rearBay.position.set(0, L.plinthH + 1.40 * S, -(L.bunkerW * 0.5 + 0.02 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const exhaustGeo = makeRoundedBox(0.42 * S, 2.35 * S, 0.42 * S, 0.08 * S, 1, sm);
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`spire_rear_exhaust_${sx > 0 ? 'l' : 'r'}`, exhaustGeo, matHardware);
        stack.position.set(sx * 1.85 * S, L.plinthH + 1.55 * S, -(L.bunkerW * 0.48 + 0.14 * S));
        animGroup.add(stack);
    }
    exhaustGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideGeo = makeRecessedPanel(0.52 * S, 1.75 * S, 2.35 * S, 0.24 * S, 0.26 * S, 0.05 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const sideAlcove = makeMesh(`spire_side_alcove_${sx > 0 ? 'l' : 'r'}`, sideGeo, matFrame);
        sideAlcove.position.set(sx * (L.bunkerW * 0.5 + 0.02 * S), L.plinthH + 1.38 * S, 0);
        animGroup.add(sideAlcove);
        sideGeo.dispose();
    }

    const pylonGeo = makeRoundedBox(0.95 * S, L.bunkerH + 0.35 * S, 0.95 * S, 0.12 * S, 1, sm, 0.84);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pylon = makeMesh(`spire_corner_pylon_${tag}`, pylonGeo, matFrame);
            pylon.position.set(sx * (L.bunkerW * 0.46), bunkerBaseY + (L.bunkerH + 0.35 * S) * 0.5, sz * (L.bunkerW * 0.46));
            animGroup.add(pylon);

            makeStrutBetween(
                `spire_flying_buttress_${tag}`,
                [sx * (L.plinthW * 0.42), L.plinthH - 0.06 * S, sz * (L.plinthW * 0.42)],
                [sx * (L.bunkerW * 0.36), bunkerBaseY + L.bunkerH - 0.18 * S, sz * (L.bunkerW * 0.36)],
                [0.24 * S, 0.18 * S],
                matHardware,
                { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }
    pylonGeo.dispose();

    // Tier 2: Tapered Command Spire Shaft & Helical Energy Conduit
    const shaftBaseY = bunkerBaseY + L.bunkerH - 0.06 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.16 * S, 2, sm, 0.44));
    const shaft = markNamedPart(makeMesh('spire_main_shaft', shaftGeo, matArmor));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.shaftW * 0.54) * (1 - 0.56 * t) + 0.08 * S,
        shaftBaseY + 1.0 * S,
        shaftBaseY + L.shaftH - 1.1 * S,
        { turns: 1.5, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('spire_helical_conduit', ribbonGeo, matHardware)));
    ribbonGeo.dispose();

    const ribGeo = makeRoundedBox(0.36 * S, L.shaftH * 0.90, 0.30 * S, 0.05 * S, 1, sm, 0.50);
    for (const [ri, rx, rz, ry] of [
        [1, 0, L.shaftW * 0.38, 0],
        [2, 0, -L.shaftW * 0.38, Math.PI],
        [3, L.shaftW * 0.38, 0, Math.PI * 0.5],
        [4, -L.shaftW * 0.38, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`spire_shaft_spine_${ri}`, ribGeo, matFrame);
        rib.position.set(rx, shaftBaseY + L.shaftH * 0.48, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const matEmblem = makeCanvasDecal('mat_spire_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.caution;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 36);
        ctx2d.lineTo(w - 44, h * 0.42);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(44, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(72, h * 0.80, w - 144, 24);
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });

    mountSurfaceDecal('spire_emblem_front', shaft, matEmblem, [1.45 * S, 1.45 * S], {
        face: '+z', offsetUV: [0, -L.shaftH * 0.28], surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('spire_emblem_back', shaft, matEmblem, [1.45 * S, 1.45 * S], {
        face: '-z', offsetUV: [0, -L.shaftH * 0.28], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Modular Structural Collar Decks (driven by tierSegments: 2..4)
    const finGeo = makeRoundedBox(0.28 * S, 1.15 * S, 0.78 * S, 0.05 * S, 1, sm, 0.72);
    const stripGeo = makeRoundedBox(1.10 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, sm);
    for (let ti = 1; ti <= tierSegments; ti++) {
        const t = ti / (tierSegments + 1);
        const cy = shaftBaseY + L.shaftH * t;
        const cw = L.shaftW * (1 - 0.56 * t) + 0.56 * S;
        const collarGeo = makeRoundedBox(cw, 0.46 * S, cw, 0.08 * S, 1, sm);
        const collar = makeMesh(`spire_collar_deck_${ti}`, collarGeo, matFrame);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        for (const [fi, fx, fz, fry] of [
            [1, 0, cw * 0.50, 0],
            [2, 0, -cw * 0.50, Math.PI],
            [3, cw * 0.50, 0, Math.PI * 0.5],
            [4, -cw * 0.50, 0, -Math.PI * 0.5]
        ]) {
            const fin = makeMesh(`spire_collar_fin_${ti}_${fi}`, finGeo, matCaution);
            fin.position.set(fx, cy + 0.18 * S, fz);
            fin.rotation.y = fry;
            animGroup.add(fin);
        }

        for (const sz of [-1, 1]) {
            const strip = makeMesh(`spire_collar_glow_${ti}_${sz > 0 ? 'f' : 'b'}`, stripGeo, matBeacon, false);
            strip.position.set(0, cy, sz * (cw * 0.5 + 0.04 * S));
            animGroup.add(strip);
        }
    }
    finGeo.dispose();
    stripGeo.dispose();

    // Tier 3: Capture Beacon Crown, Containment Dome & Transceiver Mast
    const crownBaseY = shaftBaseY + L.shaftH - 0.06 * S;
    const crownDeckGeo = makeRoundedBox(2.95 * S, 0.56 * S, 2.95 * S, 0.10 * S, 1, sm);
    const crownDeck = markNamedPart(makeMesh('spire_crown_deck', crownDeckGeo, matFrame));
    crownDeck.position.set(0, crownBaseY + 0.28 * S, 0);
    animGroup.add(crownDeck);
    crownDeckGeo.dispose();

    const coreCenterY = crownBaseY + 0.56 * S + L.crownH * 0.46;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeacon, false));
    beaconCore.scale.set(0.85, 1.45, 0.85);
    beaconCore.position.set(0, coreCenterY, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.08 * S, 8, 18);
    for (const [ri, ryOff] of [[1, -0.58 * S], [2, 0.58 * S]]) {
        const eRing = makeMesh(`spire_core_ring_${ri}`, ringGeo, matHardware);
        eRing.rotation.x = Math.PI * 0.5;
        eRing.position.set(0, coreCenterY + ryOff, 0);
        animGroup.add(eRing);
    }
    ringGeo.dispose();

    const domeH = L.crownH * 0.78;
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDome * 0.86, 0.04 * S],
        [L.rDome, domeH * 0.30],
        [L.rDome * 0.94, domeH * 0.72],
        [L.rDome * 0.54, domeH * 0.96],
        [0, domeH]
    ], 16, null, 35);
    const glassDome = markNamedPart(makeMesh('spire_containment_dome', domeGeo, matGlass, false));
    glassDome.position.set(0, crownBaseY + 0.48 * S, 0);
    animGroup.add(glassDome);
    domeGeo.dispose();

    const prongGeo = makeRoundedBox(0.36 * S, L.crownH * 0.96, 0.48 * S, 0.06 * S, 1, sm, 0.66);
    for (const [pi, px, pz, pry] of [
        [1, 1.32 * S, 1.32 * S, Math.PI * 0.25],
        [2, -1.32 * S, 1.32 * S, -Math.PI * 0.25],
        [3, 1.32 * S, -1.32 * S, Math.PI * 0.75],
        [4, -1.32 * S, -1.32 * S, -Math.PI * 0.75]
    ]) {
        const prong = makeMesh(`spire_crown_prong_${pi}`, prongGeo, matArmor);
        prong.position.set(px, crownBaseY + L.crownH * 0.52, pz);
        prong.rotation.y = pry;
        animGroup.add(prong);

        makeStrutBetween(
            `spire_crown_brace_${pi}`,
            [px * 0.88, crownBaseY + L.crownH * 0.86, pz * 0.88],
            [0, crownBaseY + L.crownH - 0.14 * S, 0],
            [0.10 * S, 0.08 * S],
            matHardware,
            { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
        );
    }
    prongGeo.dispose();

    const crownCapY = crownBaseY + L.crownH;
    const crownCapGeo = makeRoundedBox(1.55 * S, 0.44 * S, 1.55 * S, 0.08 * S, 1, sm, 0.65);
    const crownCap = markNamedPart(makeMesh('spire_crown_cap', crownCapGeo, matFrame));
    crownCap.position.set(0, crownCapY - 0.10 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.16 * S, L.antennaH * 0.45],
        [0.09 * S, L.antennaH * 0.92],
        [0, L.antennaH]
    ], 10, null, 28);
    const antennaMast = markNamedPart(makeMesh('spire_transceiver_mast', mastGeo, matHardware));
    antennaMast.position.set(0, crownCapY + 0.06 * S, 0);
    animGroup.add(antennaMast);
    mastGeo.dispose();

    const antCollarGeo = new THREE.TorusGeometry(0.42 * S, 0.06 * S, 8, 16);
    const antCollar = makeMesh('spire_transceiver_ring', antCollarGeo, matCaution);
    antCollar.rotation.x = Math.PI * 0.5;
    antCollar.position.set(0, crownCapY + L.antennaH * 0.52, 0);
    animGroup.add(antCollar);
    antCollarGeo.dispose();

    const apexY = crownCapY + L.antennaH + 0.14 * S;
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
    const aviationBeacon = makeMesh('spire_aviation_beacon', beaconGeo, matBeacon, false);
    aviationBeacon.position.set(0, apexY, 0);
    animGroup.add(aviationBeacon);
    beaconGeo.dispose();

    // Hero Asymmetry: Left Comms Relay Mast (+X) & Right Power Generator Cluster (-X)
    const relayMastX = L.plinthW * 0.36;
    const relayMastZ = 0.65 * S;
    const relayMastH = 5.4 * S;
    const relayGeo = makeRoundedBox(0.32 * S, relayMastH, 0.32 * S, 0.05 * S, 1, sm, 0.72);
    const relayMast = markNamedPart(makeMesh('spire_asym_comms_mast', relayGeo, matFrame));
    relayMast.position.set(relayMastX, L.plinthH + relayMastH * 0.5 - 0.06 * S, relayMastZ);
    animGroup.add(relayMast);
    relayGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [L.rDish * 0.65, 0.12 * S],
        [L.rDish, 0.34 * S],
        [L.rDish * 0.92, 0.38 * S],
        [0, 0.10 * S]
    ], 14, null, 30);
    const relayDish = markNamedPart(makeMesh('spire_asym_comms_dish', dishGeo, matArmor));
    relayDish.position.set(relayMastX + 0.12 * S, L.plinthH + relayMastH - 0.55 * S, relayMastZ + 0.22 * S);
    relayDish.rotation.set(0.95, 0.42, 0);
    animGroup.add(relayDish);
    dishGeo.dispose();

    makeStrutBetween(
        'spire_asym_mast_brace',
        [relayMastX, L.plinthH + 3.4 * S, relayMastZ],
        [L.bunkerW * 0.44, bunkerBaseY + L.bunkerH - 0.25 * S, relayMastZ],
        [0.10 * S, 0.10 * S],
        matHardware,
        { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
    );

    const genGeo = makeRoundedBox(1.35 * S, 1.15 * S, 1.65 * S, 0.10 * S, 1, sm);
    const genBox = markNamedPart(makeMesh('spire_asym_generator', genGeo, matFrame));
    placeOnPlinth(genBox, plinth, { xRatio: -0.78, zRatio: -0.35, margin: 0.32 * S, embed: 0.05 * S });
    animGroup.add(genBox);
    genGeo.dispose();

    const crateGeo = makeRoundedBox(0.88 * S, 0.72 * S, 0.92 * S, 0.08 * S, 1, sm);
    const supplyCrate = makeMesh('spire_asym_supply_crate', crateGeo, matCaution);
    placeOnPlinth(supplyCrate, plinth, { xRatio: -0.78, zRatio: 0.34, margin: 0.32 * S, embed: 0.04 * S });
    animGroup.add(supplyCrate);
    crateGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [genBox.position.x + 0.45 * S, L.plinthH + 0.72 * S, genBox.position.z],
        [-(L.bunkerW * 0.5 + 0.42 * S), L.plinthH + 0.96 * S, genBox.position.z * 0.6],
        [-(L.bunkerW * 0.44), L.plinthH + 1.18 * S, genBox.position.z * 0.35]
    ], [0.12 * S, 0.11 * S, 0.12 * S], 12, 8);
    animGroup.add(makeMesh('spire_asym_power_conduit', conduitGeo, matHardware));
    conduitGeo.dispose();

    // Optional Perimeter Tactical Floodlight Pylons
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.46 * S, 1.45 * S, 0.46 * S, 0.06 * S, 1, sm, 0.82);
        const headGeo = makeRoundedBox(0.62 * S, 0.36 * S, 0.54 * S, 0.06 * S, 1, sm);
        const lensGeo = makeRoundedBox(0.48 * S, 0.22 * S, 0.10 * S, 0.03 * S, 1, sm);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`spire_flood_post_${tag}`, postGeo, matFrame);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.05 * S });
            animGroup.add(post);

            const yaw = Math.atan2(-post.position.x, -post.position.z);
            const head = makeMesh(`spire_flood_head_${tag}`, headGeo, matHardware);
            head.position.set(post.position.x, post.position.y + 0.78 * S, post.position.z);
            head.rotation.set(-0.42, yaw, 0);
            animGroup.add(head);

            const lens = makeMesh(`spire_flood_lens_${tag}`, lensGeo, matBeacon, false);
            lens.position.set(
                post.position.x + Math.sin(yaw) * 0.24 * S,
                post.position.y + 0.86 * S,
                post.position.z + Math.cos(yaw) * 0.24 * S
            );
            lens.rotation.set(-0.42, yaw, 0);
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerW * 0.5 + 0.68 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.36 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, coreCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([baseStep, plinth, bunker], { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, crownDeck], { name: 'col_spire_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([beaconCore, antennaMast], { name: 'col_spire_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}