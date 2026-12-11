// Asset: holo_dome | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Vinyl Chibi Sci-Fi Diorama

export const meta = {
    id: 'holo_dome',
    name: 'Holo Dome',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_emitter', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'scifi', 'holo_dome', 'biodome', 'rts_base', 'hologram', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_cyan', options: ['orbital_cyan', 'solar_amber', 'crimson_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        hasCommArray: { type: 'boolean', group: 'structure', default: true },
        hasShieldPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Command Dome', values: { colorway: 'orbital_cyan', accentColor: '', domeRadius: 1.85, hasCommArray: true, hasShieldPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Mini Dome', values: { colorway: 'orbital_cyan', accentColor: '', domeRadius: 1.55, hasCommArray: false, hasShieldPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Nexus Dome', values: { colorway: 'solar_amber', accentColor: '', domeRadius: 2.15, hasCommArray: true, hasShieldPylons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Holo Overdrive', values: { colorway: 'orbital_cyan', accentColor: '#00E5FF', domeRadius: 1.85, hasCommArray: true, hasShieldPylons: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bastion Shield Dome', values: { colorway: 'crimson_citadel', accentColor: '#FF3B6B', domeRadius: 2.0, hasCommArray: false, hasShieldPylons: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'plasma_defense_turret', 'orbital_relay_tower', 'colony_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_cyan', 'solar_amber', 'crimson_citadel'], 'orbital_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 1.55, 2.15, 1.85);
    const hasCommArray = options.hasCommArray !== undefined ? Boolean(options.hasCommArray) : true;
    const hasShieldPylons = options.hasShieldPylons !== undefined ? Boolean(options.hasShieldPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, hasCommArray, hasShieldPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_cyan: { hull: '#DDE5EE', trim: '#39424E', plinth: '#565F6B', metal: '#A9B7C6', glass: '#7CE3FF', glow: '#00E5FF' },
        solar_amber: { hull: '#EAE2D2', trim: '#433C36', plinth: '#5C5852', metal: '#C9A86A', glass: '#FFD98E', glow: '#FF9E2C' },
        crimson_citadel: { hull: '#D8D4D8', trim: '#382B36', plinth: '#4B454F', metal: '#9EA8B5', glass: '#FF99B4', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDomeVal = domeRadius * S;
    const L = strictLayout({
        S,
        rDome: rDomeVal,
        rDrum: rDomeVal + 0.14 * S,
        rDeck: rDomeVal + 0.62 * S,
        rPlinth: rDomeVal + 0.80 * S,
        plinthH: 0.28 * S,
        deckH: 0.30 * S,
        drumH: 0.86 * S,
        domeH: rDomeVal * 0.94,
        rCrown: rDomeVal * 0.30,
        rOrbital: rDomeVal * 0.56,
        rCore: rDomeVal * 0.28,
        deckTopY: (0.28 + 0.28) * S,
        drumTopY: (0.28 + 0.28 + 0.83) * S,
        apexY: (0.28 + 0.28 + 0.83) * S + rDomeVal * 0.94 - 0.04 * S,
        coreY: (0.28 + 0.28 + 0.83) * S + rDomeVal * 0.36,
        rotorY: (0.28 + 0.28 + 0.83) * S + rDomeVal * 0.94 + 0.18 * S,
        airlockW: 1.32 * S,
        airlockH: 1.24 * S,
        airlockD: 0.54 * S
    });

    const matPlinth = makeMat('mat_dome_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_dome_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_dome_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.12
    });
    const matMetal = makeMat('mat_dome_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matEmissive = makeMat('mat_dome_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHoloRing = makeMat('mat_dome_holo_ring', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide, renderOrder: 5,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    registerMaterialEffect(matHoloRing, { pulseHz: 0.9, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_plinth) matByName.mat_dome_plinth.color.set(p.plinth);
        if (matByName.mat_dome_hull) matByName.mat_dome_hull.color.set(p.hull);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_metal) matByName.mat_dome_metal.color.set(p.metal);
        if (matByName.mat_dome_glass) matByName.mat_dome_glass.color.set(p.glass);
        for (const key of ['mat_dome_emissive', 'mat_dome_holo_ring']) {
            const m = matByName[key];
            if (m) {
                m.color.set(g);
                setDayEmissive(m, g, key === 'mat_dome_holo_ring' ? 0.45 : 0.38);
                setNightEmissive(m, g, key === 'mat_dome_holo_ring' ? 1.40 : 1.55);
            }
        }
    });

    // 1. Stepped Octagonal Foundation Plinth & Armored Deck
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthBase = markNamedPart(makeMesh(
        'holo_plinth_base',
        makeBeveledExtrude(octPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 }),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, L.deckH * 0.62],
        [L.rDeck - 0.09 * S, L.deckH],
        [0, L.deckH]
    ], lodSeg(16, 12));
    const plinthDeck = markNamedPart(makeMesh('holo_plinth_deck', deckGeo, matTrim));
    plinthDeck.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(plinthDeck);

    // 2. Tapered Armored Drum Wall & Collar Ring
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum, 0],
        [L.rDrum, L.drumH * 0.24],
        [L.rDrum - 0.08 * S, L.drumH * 0.88],
        [L.rDome + 0.04 * S, L.drumH],
        [0, L.drumH]
    ], lodSeg(24, 16));
    const drumWall = markNamedPart(makeMesh('holo_drum_wall', drumGeo, matHull));
    drumWall.position.set(0, L.deckTopY - 0.03 * S, 0);
    animGroup.add(drumWall);

    const collarGeo = makeLatheProfile([
        [L.rDome - 0.06 * S, 0],
        [L.rDome + 0.14 * S, 0],
        [L.rDome + 0.16 * S, 0.07 * S],
        [L.rDome + 0.10 * S, 0.14 * S],
        [L.rDome - 0.06 * S, 0.14 * S],
        [L.rDome - 0.06 * S, 0]
    ], lodSeg(24, 16));
    const drumCollar = markNamedPart(makeMesh('holo_drum_collar', collarGeo, matTrim));
    drumCollar.position.set(0, L.drumTopY - 0.06 * S, 0);
    animGroup.add(drumCollar);

    // 3. Translucent Geodesic Holo Dome Shell + 6 Chunky Armored Ribs + Tension Ring
    const domePts = [[0, 0], [L.rDome, 0]];
    const domeSteps = lodSeg(14, 10);
    for (let i = 1; i <= domeSteps; i++) {
        const theta = (i / domeSteps) * (Math.PI * 0.5);
        domePts.push([Math.cos(theta) * L.rDome, Math.sin(theta) * L.domeH]);
    }
    domePts[domePts.length - 1] = [0, L.domeH];
    const domeShell = markNamedPart(makeMesh('holo_dome_shell', makeLatheProfile(domePts, lodSeg(28, 18)), matGlass, false));
    domeShell.position.set(0, L.drumTopY - 0.04 * S, 0);
    animGroup.add(domeShell);

    const ribCount = 6;
    const ribPts = [];
    for (let j = 0; j <= 10; j++) {
        const t = j / 10;
        const theta = t * (Math.PI * 0.44);
        const rr = Math.cos(theta) * (L.rDome + 0.045 * S);
        const yy = L.drumTopY - 0.05 * S + Math.sin(theta) * (L.domeH + 0.03 * S);
        ribPts.push([rr, yy, 0]);
    }
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.085 * S, 0.068 * S, 0.055 * S], lodSeg(14, 10), lodSeg(8, 6), {
        profile: 'd_trim', normalHint: [0, 1, 0]
    }));
    for (let i = 0; i < ribCount; i++) {
        const ang = (i * Math.PI * 2) / ribCount + Math.PI / 6;
        const rib = makeMesh(`dome_rib_${i}`, ribGeo, matMetal);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const midTheta = Math.PI * 0.22;
    const rMidRing = Math.cos(midTheta) * (L.rDome + 0.055 * S);
    const yMidRing = L.drumTopY - 0.04 * S + Math.sin(midTheta) * L.domeH;
    const midRingGeo = makeLatheProfile([
        [rMidRing - 0.03 * S, -0.04 * S],
        [rMidRing + 0.04 * S, -0.03 * S],
        [rMidRing + 0.04 * S, 0.03 * S],
        [rMidRing - 0.03 * S, 0.04 * S],
        [rMidRing - 0.03 * S, -0.04 * S]
    ], lodSeg(24, 16));
    const eqRing = makeMesh('holo_equator_ring', midRingGeo, matTrim);
    eqRing.position.set(0, yMidRing, 0);
    animGroup.add(eqRing);

    // 4. Apex Emitter Crown & Rotary Orbital Ring (rotor_pivot)
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rCrown + 0.08 * S, 0],
        [L.rCrown + 0.06 * S, 0.14 * S],
        [L.rCrown * 0.72, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(20, 14));
    const apexCrown = markNamedPart(makeMesh('holo_apex_crown', crownGeo, matTrim));
    apexCrown.position.set(0, L.apexY - 0.06 * S, 0);
    animGroup.add(apexCrown);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const rotorSpindle = makeMesh('rotor_spindle', makeLatheProfile([
        [0, -0.10 * S], [0.14 * S, -0.10 * S], [0.18 * S, 0.04 * S], [0.12 * S, 0.16 * S], [0, 0.18 * S]
    ], lodSeg(14, 10)), matMetal);
    rotorPivot.add(rotorSpindle);

    const orbitalBandGeo = makeLatheProfile([
        [L.rOrbital - 0.04 * S, -0.035 * S],
        [L.rOrbital + 0.04 * S, -0.035 * S],
        [L.rOrbital + 0.05 * S, 0],
        [L.rOrbital + 0.04 * S, 0.035 * S],
        [L.rOrbital - 0.04 * S, 0.035 * S],
        [L.rOrbital - 0.04 * S, -0.035 * S]
    ], lodSeg(24, 16));
    const orbitalRing = markNamedPart(makeMesh('holo_orbital_ring', orbitalBandGeo, matHoloRing, false));
    rotorPivot.add(orbitalRing);

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.26 * S, 0.025 * S, 2, 2.4));
    const nodeGeo = makeFaceted(makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.025 * S, 1, 2.2));
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        makeStrutBetween(
            `rotor_arm_${i}`,
            [cx * 0.12 * S, 0.02 * S, cz * 0.12 * S],
            [cx * L.rOrbital, 0, cz * L.rOrbital],
            0.032 * S,
            matMetal,
            { parent: rotorPivot, embed: 0.025 * S }
        );
        const vane = makeMesh(`rotor_vane_${i}`, vaneGeo, matHull);
        vane.position.set(cx * L.rOrbital, 0.02 * S, cz * L.rOrbital);
        vane.rotation.y = -ang + Math.PI * 0.5;
        const node = makeMesh(`rotor_node_${i}`, nodeGeo, matEmissive, false);
        node.position.set(cx * (L.rOrbital + 0.09 * S), 0.02 * S, cz * (L.rOrbital + 0.09 * S));
        rotorPivot.add(vane, node);
    }
    vaneGeo.dispose();
    nodeGeo.dispose();

    // 5. Interior Holographic Command Core (core_pivot & ring_inner_pivot)
    const daisGeo = makeLatheProfile([
        [0, 0], [L.rDome * 0.52, 0], [L.rDome * 0.44, 0.18 * S], [L.rDome * 0.26, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(18, 12));
    const innerDais = makeMesh('holo_inner_dais', daisGeo, matTrim);
    innerDais.position.set(0, L.drumTopY - 0.04 * S, 0);
    animGroup.add(innerDais);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.85 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.15],
        [L.rCore * 0.88, 0],
        [0, L.rCore * 1.15]
    ], 8)));
    const coreCrystal = markNamedPart(makeMesh('holo_core_crystal', coreGeo, matEmissive, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.36, 0, 0.22] });
    const innerBandR = L.rCore * 1.65;
    const innerRingMesh = makeMesh('holo_inner_ring', makeLatheProfile([
        [innerBandR - 0.025 * S, -0.025 * S],
        [innerBandR + 0.025 * S, -0.025 * S],
        [innerBandR + 0.025 * S, 0.025 * S],
        [innerBandR - 0.025 * S, 0.025 * S],
        [innerBandR - 0.025 * S, -0.025 * S]
    ], lodSeg(22, 14)), matHoloRing, false);
    innerRingMesh.userData.allowFloat = true;
    ringInnerOffset.add(innerRingMesh);

    // 6. Front Recessed Airlock Vestibule (+Z) & Sector Signage
    const airlockZ = L.rDrum + 0.14 * S;
    const airlockFrame = markNamedPart(makeMesh(
        'holo_airlock_frame',
        makeRecessedPanel(L.airlockW, L.airlockH, L.airlockD, 0.15 * S, 0.22 * S, 0.03 * S),
        matHull
    ));
    airlockFrame.position.set(0, L.deckTopY + L.airlockH * 0.5 - 0.02 * S, airlockZ);
    animGroup.add(airlockFrame);

    const blastDoor = makeMesh('holo_blast_door', bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW - 0.34 * S, L.airlockH - 0.32 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matTrim);
    blastDoor.position.set(0, L.deckTopY + L.airlockH * 0.5 - 0.02 * S, airlockZ + L.airlockD * 0.5 - 0.16 * S);
    animGroup.add(blastDoor);

    const visorCanopy = makeMesh('holo_airlock_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW + 0.20 * S, 0.14 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matTrim);
    visorCanopy.position.set(0, L.deckTopY + L.airlockH + 0.02 * S, airlockZ + 0.16 * S);
    visorCanopy.rotation.x = 0.18;
    animGroup.add(visorCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `airlock_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.airlockW * 0.46), L.deckTopY + L.airlockH * 0.62, airlockZ + 0.10 * S],
            [sgn * (L.airlockW * 0.46), L.deckTopY + L.airlockH - 0.02 * S, airlockZ + 0.40 * S],
            0.035 * S,
            matMetal,
            { parent: animGroup, embed: 0.025 * S }
        );
        const strip = makeMesh(`airlock_strip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.56 * S, 0.04 * S, 0.012 * S, 1, 2.5), matEmissive, false);
        strip.position.set(sgn * (L.airlockW * 0.43), L.deckTopY + L.airlockH * 0.46, airlockZ + L.airlockD * 0.5 + 0.015 * S);
        animGroup.add(strip);
    }

    const entryRamp = makeMesh('holo_entry_ramp', makeRoundedBox(L.airlockW + 0.16 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.4), matPlinth);
    entryRamp.position.set(0, L.plinthH + 0.08 * S, airlockZ + 0.28 * S);
    entryRamp.rotation.x = 0.20;
    animGroup.add(entryRamp);

    const badgeMat = makeCanvasDecal('mat_holo_sector_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1E2530', primaryColor: glowHex, accentColor: '#FFFFFF' });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOLO-01', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.26, metalness: 0.12, emissive: glowHex, emissiveIntensity: nightMode ? 0.9 : 0.25 });
    mountSurfaceDecal('holo_lintel_badge', visorCanopy, badgeMat, [0.76 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Rear Heat-Sink Reactor Pack (-Z) & Side Conduit Ports (±X)
    const rearPack = markNamedPart(makeMesh(
        'holo_rear_reactor',
        makeRecessedPanel(1.16 * S, 0.82 * S, 0.48 * S, 0.12 * S, 0.16 * S, 0.03 * S),
        matTrim
    ));
    rearPack.position.set(0, L.deckTopY + 0.40 * S, -(L.rDrum + 0.10 * S));
    rearPack.rotation.y = Math.PI;
    animGroup.add(rearPack);

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.36 * S, L.deckTopY + 0.66 * S, -(L.rDrum + 0.20 * S)],
            [sgn * 0.42 * S, L.deckTopY + 0.82 * S, -(L.rDrum + 0.12 * S)],
            [sgn * 0.36 * S, L.drumTopY - 0.04 * S, -(L.rDome - 0.04 * S)]
        ];
        const pipe = makeMesh(`rear_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.055 * S, 10, 8), matMetal);
        animGroup.add(pipe);

        const portCollar = makeMesh(`side_port_collar_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.22 * S, 0.18 * S], [0.16 * S, 0.24 * S], [0, 0.24 * S]
        ], 12), matMetal);
        portCollar.position.set(sgn * (L.rDrum - 0.04 * S), L.deckTopY + 0.36 * S, 0);
        portCollar.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(portCollar);
    }

    // 8. Structure Knob A: 4 Perimeter Shield Pylons (Clamped Strictly Inside Plinth)
    if (hasShieldPylons) {
        const rPylon = L.rPlinth * 0.78;
        const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.76 * S, 0.32 * S, 0.05 * S, 2, 2.4, 0.82));
        const pylonHeadGeo = makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.15 * S, 0.16 * S], [0.09 * S, 0.28 * S], [0, 0.30 * S]
        ], 12);
        const pylonAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (const [pi, ang] of pylonAngles.entries()) {
            const px = Math.cos(ang) * rPylon;
            const pz = Math.sin(ang) * rPylon;
            const pBase = makeMesh(`shield_pylon_base_${pi}`, pylonBaseGeo, matHull);
            pBase.position.set(px, L.plinthH + 0.36 * S, pz);
            pBase.rotation.y = -ang;
            const pHead = makeMesh(`shield_pylon_tip_${pi}`, pylonHeadGeo, matEmissive, false);
            pHead.position.set(px, L.plinthH + 0.72 * S, pz);
            animGroup.add(pBase, pHead);
            makeStrutBetween(
                `pylon_conduit_${pi}`,
                [px, L.plinthH + 0.20 * S, pz],
                [Math.cos(ang) * (L.rDrum - 0.06 * S), L.deckTopY + 0.16 * S, Math.sin(ang) * (L.rDrum - 0.06 * S)],
                0.045 * S,
                matMetal,
                { parent: animGroup, embed: 0.03 * S }
            );
        }
        pylonBaseGeo.dispose();
        pylonHeadGeo.dispose();
    }

    // 9. Structure Knob B: Hero Asymmetric Comm Array (+X,-Z) & Diagnostic Kiosk (-X,+Z)
    if (hasCommArray) {
        const mastX = L.rDrum * 0.86;
        const mastZ = -L.rDrum * 0.62;
        const mastH = L.drumH + L.domeH * 0.88;
        const mastPed = markNamedPart(makeMesh('holo_comm_pedestal', makeRoundedBox(0.44 * S, 0.42 * S, 0.44 * S, 0.05 * S, 2, 2.4), matTrim));
        mastPed.position.set(mastX, L.plinthH + 0.19 * S, mastZ);
        const mastPole = makeMesh('holo_comm_mast', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.06 * S, mastH], [0, mastH + 0.04 * S]
        ], 10), matMetal);
        mastPole.position.set(mastX, L.plinthH + 0.36 * S, mastZ);
        const dishMesh = markNamedPart(makeMesh('holo_comm_dish', makeLatheProfile([
            [0, 0], [0.28 * S, 0.09 * S], [0.32 * S, 0.15 * S], [0.27 * S, 0.17 * S], [0, 0.04 * S]
        ], 14), matHull));
        dishMesh.position.set(mastX, L.plinthH + 0.36 * S + mastH * 0.72, mastZ);
        dishMesh.rotation.set(0.75, 0.55, -0.35);
        const beacon = makeMesh('holo_comm_beacon', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.03 * S, 1, 2.4), matEmissive, false);
        beacon.position.set(mastX, L.plinthH + 0.38 * S + mastH, mastZ);
        animGroup.add(mastPed, mastPole, dishMesh, beacon);
        makeStrutBetween(
            'comm_mast_tie',
            [mastX, L.deckTopY + 0.58 * S, mastZ],
            [mastX * 0.78, L.deckTopY + 0.58 * S, mastZ * 0.78],
            0.035 * S,
            matMetal,
            { parent: animGroup, embed: 0.04 * S }
        );

        const kioskX = -L.rDrum * 0.86;
        const kioskZ = L.rDrum * 0.56;
        const kioskBody = markNamedPart(makeMesh('holo_diag_kiosk', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.88 * S, 0.34 * S, 0.05 * S, 2, 2.4, 0.90)), matHull));
        kioskBody.position.set(kioskX, L.plinthH + 0.42 * S, kioskZ);
        kioskBody.rotation.y = -0.52;
        animGroup.add(kioskBody);

        const screenMat = makeCanvasDecal('mat_holo_kiosk_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E1722';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(36, 130, 38, 86);
            ctx2d.fillRect(96, 94, 38, 122);
            ctx2d.fillRect(156, 62, 38, 154);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('SYNC OK', 34, 52, w - 68);
        }, { width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.05, emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45 });
        mountSurfaceDecal('holo_kiosk_screen', kioskBody, screenMat, [0.30 * S, 0.30 * S], {
            face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.006 * S, parent: animGroup
        });
        makeStrutBetween(
            'kiosk_cable',
            [kioskX, L.plinthH + 0.18 * S, kioskZ],
            [kioskX * 0.72, L.deckTopY + 0.16 * S, kioskZ * 0.72],
            0.032 * S,
            matTrim,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, airlockZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.rotorY + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.rDrum + 0.20 * S, L.deckTopY + 0.36 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.rDrum + 0.20 * S), L.deckTopY + 0.36 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_holo_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.deckH) * 0.5, 0],
        halfExtents: [L.rPlinth * 0.94, (L.plinthH + L.deckH) * 0.5, L.rPlinth * 0.94],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_holo_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.drumTopY + L.domeH * 0.38, 0],
        radius: L.rDome + 0.12 * S,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_holo_airlock',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY + L.airlockH * 0.5, airlockZ],
        halfExtents: [L.airlockW * 0.52, L.airlockH * 0.52, L.airlockD * 0.6],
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