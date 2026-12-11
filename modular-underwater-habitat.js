// Asset: modular_underwater_habitat | Pack: underwater | OpenPoly3D V1.0 Recipe
// Modular seabed research habitat with pressurized observation dome, side docking ports, and life-support rack.
// Rig: static_diorama | Pivot: bottom-center | Archetype: nature_structure

export const meta = {
    id: 'modular_underwater_habitat',
    name: 'Modular Underwater Habitat',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'modular_docking'],
    sceneTags: ['underwater', 'habitat', 'modular', 'scifi', 'seabed', 'research_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_white', options: ['abyssal_white', 'rescue_amber', 'teal_research'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podDiameter: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        deckLevels: { type: 'number', group: 'proportion', default: 1, min: 1, max: 2, step: 1 },
        hasSonarAndTanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Research Pod', values: { colorway: 'abyssal_white', accentColor: '', podDiameter: 4.4, deckLevels: 1, hasSonarAndTanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'teal_research', accentColor: '', podDiameter: 3.8, deckLevels: 1, hasSonarAndTanks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Sea Command Tower', values: { colorway: 'rescue_amber', accentColor: '', podDiameter: 5.2, deckLevels: 2, hasSonarAndTanks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Night Station', values: { colorway: 'abyssal_white', accentColor: '#00E5FF', podDiameter: 4.6, deckLevels: 2, hasSonarAndTanks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stacked Bare Habitat', values: { colorway: 'teal_research', accentColor: '#FF9E2C', podDiameter: 4.8, deckLevels: 2, hasSonarAndTanks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['subsea_docking_corridor', 'deep_sea_research_sub', 'bioluminescent_coral_reef', 'underwater_diving_bell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_white', 'rescue_amber', 'teal_research'], 'abyssal_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podDiameter = clamp(options.podDiameter, 3.8, 5.2, 4.4);
    const deckLevels = clampInt(options.deckLevels, 1, 2, 1);
    const hasSonarAndTanks = options.hasSonarAndTanks !== undefined ? Boolean(options.hasSonarAndTanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podDiameter, deckLevels, hasSonarAndTanks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_white: { hull: '#E6EEF2', trim: '#2E3C48', band: '#2F6FD6', coral: '#E86A7A', glow: '#00E5FF' },
        rescue_amber: { hull: '#E8A838', trim: '#2E343D', band: '#C93B4B', coral: '#56A846', glow: '#FF9E2C' },
        teal_research: { hull: '#388C8E', trim: '#273640', band: '#E2C285', coral: '#D97B48', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPodVal = podDiameter * 0.5 * S;
    const plinthHVal = 0.28 * S;
    const legLiftVal = 0.42 * S;
    const deckHVal = 1.92 * S;
    const collarStepHVal = 0.24 * S;
    const hullBaseYVal = plinthHVal + legLiftVal;
    const totalHullHVal = deckLevels === 2 ? deckHVal * 2 + collarStepHVal : deckHVal;
    const hullTopYVal = hullBaseYVal + totalHullHVal;
    const rDomeVal = rPodVal * 0.74;
    const domeHVal = rDomeVal * 0.62;
    const airlockDVal = 0.92 * S;

    const L = strictLayout({
        S,
        rPod: rPodVal,
        plinthW: (podDiameter + 1.55) * S,
        plinthH: plinthHVal,
        plinthD: (podDiameter + 1.65) * S,
        legLift: legLiftVal,
        deckH: deckHVal,
        collarStepH: collarStepHVal,
        hullBaseY: hullBaseYVal,
        deck1MidY: hullBaseYVal + deckHVal * 0.5,
        deck2BaseY: hullBaseYVal + deckHVal + collarStepHVal,
        deck2MidY: hullBaseYVal + deckHVal + collarStepHVal + deckHVal * 0.5,
        hullTopY: hullTopYVal,
        rDome: rDomeVal,
        domeH: domeHVal,
        domeTopY: hullTopYVal + domeHVal,
        airlockW: 1.54 * S,
        airlockH: 1.64 * S,
        airlockD: airlockDVal,
        airlockFrontZ: rPodVal + airlockDVal - 0.16 * S,
        rDock: 0.64 * S,
        dockLen: 0.48 * S,
        dockPortX: rPodVal + 0.38 * S,
        deckLevels,
        hasSonarAndTanks
    });

    const matHull = makeMat('mat_hab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_hab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'rubber'
    });
    const matBand = makeMat('mat_hab_band', 'cloth_accent', {
        color: pal.band, roughness: 0.48, metalness: 0.10
    });
    const matMetal = makeMat('mat_hab_metal', 'metal_hardware', {
        color: '#9BA8B5', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_hab_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSeabed = makeMat('mat_hab_seabed', 'stone_mineral', {
        color: '#636D75', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matCoral = makeMat('mat_hab_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.74, metalness: 0.02
    });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_hull) matByName.mat_hab_hull.color.set(p.hull);
        if (matByName.mat_hab_trim) matByName.mat_hab_trim.color.set(p.trim);
        if (matByName.mat_hab_band) matByName.mat_hab_band.color.set(p.band);
        if (matByName.mat_hab_coral) matByName.mat_hab_coral.color.set(p.coral);
        if (matByName.mat_hab_glow) {
            matByName.mat_hab_glow.color.set(g);
            setDayEmissive(matByName.mat_hab_glow, g, 0.28);
            setNightEmissive(matByName.mat_hab_glow, g, 1.55);
        }
    });

    // 1. Seabed Foundation Plinth & Stabilizer Legs
    const plinth = markNamedPart(makeMesh(
        'habitat_seabed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35),
        matSeabed
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPad = makeMesh(
        'habitat_anchor_ring',
        makeLatheProfile([
            [0, 0], [L.rPod * 0.96, 0], [L.rPod * 0.94, 0.07 * S],
            [L.rPod * 0.86, 0.09 * S], [0, 0.09 * S]
        ], 20),
        matTrim
    );
    plinthPad.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(plinthPad);

    const hullGroup = makeGroup('habitat_hull_assembly');
    animGroup.add(hullGroup);

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.56 * S, 0.04 * S, 2, 2.4));
    const collarGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.20 * S, 0.05 * S], [0.18 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const footR = Math.min(L.rPod + 0.36 * S, Math.min(L.plinthW, L.plinthD) * 0.5 - 0.36 * S);
        const fx = Math.cos(ang) * footR;
        const fz = Math.sin(ang) * footR;
        const hx = Math.cos(ang) * (L.rPod * 0.78);
        const hz = Math.sin(ang) * (L.rPod * 0.78);

        const pad = makeMesh(`stabilizer_pad_${i + 1}`, padGeo, matTrim);
        pad.position.set(fx, L.plinthH + 0.05 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        makeStrutBetween(
            `stabilizer_leg_${i + 1}`,
            [fx, L.plinthH + 0.08 * S, fz],
            [hx, L.hullBaseY + 0.18 * S, hz],
            [0.12 * S, 0.14 * S],
            matMetal,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 10 }
        );

        const collar = makeMesh(`stabilizer_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set((fx + hx) * 0.5, L.plinthH + L.legLift * 0.45, (fz + hz) * 0.5);
        animGroup.add(collar);
    }
    padGeo.dispose();
    collarGeo.dispose();

    // 2. Primary Modular Pressure Hull Drum(s)
    const buildDeckModule = (deckIdx, baseY, rDeck, hDeck) => {
        const drumGeo = makeLatheProfile([
            [0, 0],
            [rDeck * 0.86, 0],
            [rDeck * 0.98, 0.14 * S],
            [rDeck, 0.30 * S],
            [rDeck, hDeck - 0.30 * S],
            [rDeck * 0.98, hDeck - 0.14 * S],
            [rDeck * 0.86, hDeck],
            [0, hDeck]
        ], 24);
        const drum = markNamedPart(makeMesh(`habitat_deck_${deckIdx}_hull`, drumGeo, matHull));
        drum.position.set(0, baseY, 0);
        hullGroup.add(drum);

        const bandGeo = makeLatheProfile([
            [0, 0],
            [rDeck + 0.045 * S, 0],
            [rDeck + 0.065 * S, 0.06 * S],
            [rDeck + 0.065 * S, 0.22 * S],
            [rDeck + 0.045 * S, 0.28 * S],
            [0, 0.28 * S]
        ], 24);
        const band = makeMesh(`habitat_deck_${deckIdx}_band`, bandGeo, matBand);
        band.position.set(0, baseY + hDeck * 0.5 - 0.14 * S, 0);
        hullGroup.add(band);

        const rimGeo = makeLatheProfile([
            [0, 0], [rDeck * 0.94, 0], [rDeck * 0.95, 0.08 * S], [0, 0.08 * S]
        ], 24);
        const botRim = makeMesh(`habitat_deck_${deckIdx}_bot_rim`, rimGeo, matTrim);
        botRim.position.set(0, baseY + 0.02 * S, 0);
        const topRim = makeMesh(`habitat_deck_${deckIdx}_top_rim`, rimGeo, matTrim);
        topRim.position.set(0, baseY + hDeck - 0.10 * S, 0);
        hullGroup.add(botRim, topRim);
        rimGeo.dispose();

        // Diagonal & Rear Panoramic Portholes (ensuring back_34 and 360-degree detail)
        const portFrameGeo = makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.44 * S, 0.05 * S], [0.39 * S, 0.14 * S], [0, 0.14 * S]
        ], 16);
        const portGlassGeo = makeLatheProfile([
            [0, 0], [0.31 * S, 0], [0.31 * S, 0.04 * S], [0.24 * S, 0.07 * S], [0, 0.07 * S]
        ], 16);

        const portAngles = deckIdx === 1
            ? [Math.PI * 0.26, -Math.PI * 0.26, Math.PI * 0.74, -Math.PI * 0.74, Math.PI]
            : [0, Math.PI * 0.35, -Math.PI * 0.35, Math.PI * 0.72, -Math.PI * 0.72, Math.PI];

        portAngles.forEach((az, pi) => {
            const px = Math.sin(az) * (rDeck - 0.03 * S);
            const pz = Math.cos(az) * (rDeck - 0.03 * S);
            const py = baseY + hDeck * 0.52;

            const pFrame = makeMesh(`deck${deckIdx}_porthole_frame_${pi + 1}`, portFrameGeo, matMetal);
            pFrame.position.set(px, py, pz);
            pFrame.rotation.set(0, az, 0);
            pFrame.rotateX(Math.PI * 0.5);
            hullGroup.add(pFrame);

            const pGlass = makeMesh(`deck${deckIdx}_porthole_glow_${pi + 1}`, portGlassGeo, matGlow, false);
            pGlass.position.set(px + Math.sin(az) * 0.09 * S, py, pz + Math.cos(az) * 0.09 * S);
            pGlass.rotation.set(0, az, 0);
            pGlass.rotateX(Math.PI * 0.5);
            hullGroup.add(pGlass);
        });
        portFrameGeo.dispose();
        portGlassGeo.dispose();
    };

    buildDeckModule(1, L.hullBaseY, L.rPod, L.deckH);

    if (L.deckLevels === 2) {
        const couplerGeo = makeLatheProfile([
            [0, 0],
            [L.rPod * 0.82, 0],
            [L.rPod * 0.86, 0.06 * S],
            [L.rPod * 0.86, L.collarStepH + 0.06 * S],
            [L.rPod * 0.82, L.collarStepH + 0.12 * S],
            [0, L.collarStepH + 0.12 * S]
        ], 20);
        const coupler = markNamedPart(makeMesh('habitat_interdeck_coupler', couplerGeo, matTrim));
        coupler.position.set(0, L.hullBaseY + L.deckH - 0.06 * S, 0);
        hullGroup.add(coupler);

        buildDeckModule(2, L.deck2BaseY, L.rPod * 0.92, L.deckH);

        // External inter-deck structural ladder rails on left-front quadrant
        const ladAng = Math.PI * 0.16;
        for (const dAng of [-0.055, 0.055]) {
            const a = ladAng + dAng;
            makeStrutBetween(
                `interdeck_rail_${dAng > 0 ? 'l' : 'r'}`,
                [Math.sin(a) * (L.rPod + 0.08 * S), L.hullBaseY + 0.35 * S, Math.cos(a) * (L.rPod + 0.08 * S)],
                [Math.sin(a) * (L.rPod * 0.92 + 0.08 * S), L.deck2BaseY + L.deckH - 0.30 * S, Math.cos(a) * (L.rPod * 0.92 + 0.08 * S)],
                0.028 * S,
                matBrass,
                { parent: hullGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }
    }

    // 3. Pressurized Panoramic Top Observation Dome
    const domeBaseR = L.deckLevels === 2 ? L.rDome * 0.92 : L.rDome;
    const domeCollar = markNamedPart(makeMesh(
        'habitat_dome_collar',
        makeLatheProfile([
            [0, 0], [domeBaseR + 0.14 * S, 0], [domeBaseR + 0.16 * S, 0.12 * S],
            [domeBaseR + 0.08 * S, 0.20 * S], [0, 0.20 * S]
        ], 24),
        matMetal
    ));
    domeCollar.position.set(0, L.hullTopY - 0.06 * S, 0);
    hullGroup.add(domeCollar);

    const innerConsole = makeMesh(
        'habitat_dome_console',
        makeLatheProfile([
            [0, 0], [domeBaseR * 0.42, 0], [domeBaseR * 0.36, 0.28 * S],
            [domeBaseR * 0.22, 0.38 * S], [0, 0.38 * S]
        ], 14),
        matTrim
    );
    innerConsole.position.set(0, L.hullTopY + 0.06 * S, 0);
    hullGroup.add(innerConsole);

    const consoleRing = makeMesh(
        'habitat_dome_holo_ring',
        makeLatheProfile([
            [0, 0], [domeBaseR * 0.28, 0], [domeBaseR * 0.28, 0.06 * S], [0, 0.06 * S]
        ], 14),
        matGlow,
        false
    );
    consoleRing.position.set(0, L.hullTopY + 0.40 * S, 0);
    hullGroup.add(consoleRing);

    const domePts = [];
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const th = t * Math.PI * 0.5;
        domePts.push([Math.cos(th) * domeBaseR, Math.sin(th) * L.domeH]);
    }
    domePts.unshift([0, 0]);
    domePts.push([0, L.domeH]);
    const domeGlass = markNamedPart(makeMesh('habitat_observation_dome', makeLatheProfile(domePts, 24), matGlass, false));
    domeGlass.position.set(0, L.hullTopY + 0.10 * S, 0);
    hullGroup.add(domeGlass);

    for (let ri = 0; ri < 4; ri++) {
        const az = ri * Math.PI * 0.5 + Math.PI * 0.25;
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const th = (k / 6) * Math.PI * 0.48;
            const rr = Math.cos(th) * (domeBaseR + 0.03 * S);
            const ry = Math.sin(th) * (L.domeH + 0.03 * S);
            ribPts.push([Math.cos(az) * rr, L.hullTopY + 0.10 * S + ry, Math.sin(az) * rr]);
        }
        const ribMesh = makeMesh(`dome_frame_rib_${ri + 1}`, makeTaperedTube(ribPts, 0.042 * S, 10, 8), matMetal);
        hullGroup.add(ribMesh);
    }

    const domeApexCap = makeMesh(
        'habitat_dome_apex_cap',
        makeLatheProfile([[0, 0], [0.24 * S, 0], [0.22 * S, 0.08 * S], [0, 0.10 * S]], 14),
        matMetal
    );
    domeApexCap.position.set(0, L.hullTopY + 0.08 * S + L.domeH - 0.02 * S, 0);
    hullGroup.add(domeApexCap);

    // 4. Front Pressurized Airlock Vestibule & Bulkhead Hatch (+Z)
    const airlockBody = markNamedPart(makeMesh(
        'habitat_front_airlock',
        makeRoundedBox(L.airlockW, L.airlockH, L.airlockD, 0.10 * S, 2, 2.35),
        matHull
    ));
    airlockBody.position.set(0, L.hullBaseY + L.airlockH * 0.5 + 0.06 * S, L.airlockFrontZ - L.airlockD * 0.5);
    hullGroup.add(airlockBody);

    const airlockFlange = makeMesh(
        'habitat_airlock_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW + 0.16 * S, L.airlockH + 0.14 * S, 0.16 * S, 0.05 * S, 2, 2.4)),
        matTrim
    );
    airlockFlange.position.set(0, L.hullBaseY + L.airlockH * 0.5 + 0.06 * S, L.airlockFrontZ - 0.06 * S);
    hullGroup.add(airlockFlange);

    const hatchPanel = markNamedPart(makeMesh(
        'habitat_airlock_hatch',
        makeRecessedPanel(1.08 * S, 1.32 * S, 0.22 * S, 0.11 * S, 0.16 * S, 0.022 * S),
        matMetal
    ));
    hatchPanel.position.set(0, L.hullBaseY + L.airlockH * 0.48 + 0.04 * S, L.airlockFrontZ + 0.06 * S);
    hullGroup.add(hatchPanel);

    const hatchWheelZ = L.airlockFrontZ + 0.14 * S;
    const hatchWheelY = L.hullBaseY + L.airlockH * 0.48 + 0.04 * S;
    const hatchHub = makeMesh(
        'airlock_wheel_hub',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.24 * S, 0.05 * S], [0.18 * S, 0.10 * S], [0, 0.10 * S]], 14),
        matBrass
    );
    hatchHub.position.set(0, hatchWheelY, hatchWheelZ - 0.06 * S);
    hatchHub.rotation.x = Math.PI * 0.5;
    hullGroup.add(hatchHub);

    for (let si = 0; si < 3; si++) {
        const sa = (si / 3) * Math.PI;
        makeStrutBetween(
            `airlock_wheel_spoke_${si + 1}`,
            [Math.cos(sa) * 0.24 * S, hatchWheelY + Math.sin(sa) * 0.24 * S, hatchWheelZ + 0.01 * S],
            [-Math.cos(sa) * 0.24 * S, hatchWheelY - Math.sin(sa) * 0.24 * S, hatchWheelZ + 0.01 * S],
            0.024 * S,
            matBrass,
            { parent: hullGroup, embed: 0.01 * S, radialSeg: 8 }
        );
    }

    const floodlightHood = makeMesh(
        'airlock_floodlight_hood',
        makeRoundedBox(0.76 * S, 0.12 * S, 0.24 * S, 0.03 * S, 2, 2.4),
        matTrim
    );
    floodlightHood.position.set(0, L.hullBaseY + L.airlockH + 0.06 * S, L.airlockFrontZ + 0.04 * S);
    hullGroup.add(floodlightHood);

    const floodlightBar = makeMesh(
        'airlock_floodlight_glow',
        makeRoundedBox(0.58 * S, 0.07 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matGlow,
        false
    );
    floodlightBar.position.set(0, L.hullBaseY + L.airlockH - 0.02 * S, L.airlockFrontZ + 0.08 * S);
    hullGroup.add(floodlightBar);

    // Boarding Steps from Plinth to Airlock Sill (non-overlapping tiers, strictly inside plinth)
    const stepBaseZ = Math.min(L.airlockFrontZ + 0.22 * S, L.plinthD * 0.5 - 0.34 * S);
    for (let st = 0; st < 3; st++) {
        const sh = (L.legLift + 0.04 * S) / 3;
        const stepMesh = makeMesh(
            `airlock_step_${st + 1}`,
            makeRoundedBox((1.16 - st * 0.06) * S, sh, 0.22 * S, 0.02 * S, 1, 2.4),
            matMetal
        );
        stepMesh.position.set(0, L.plinthH + sh * (st + 0.5) - 0.01 * S, stepBaseZ - st * 0.18 * S);
        animGroup.add(stepMesh);
    }

    // 512px Maritime Habitat Station Badge mounted on Airlock Brow
    const badgeMat = makeCanvasDecal('mat_hab_station_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.trim, primaryColor: '#E8EEF2', accentColor: pal.band
        });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAB-04', w * 0.5, h * 0.84, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20, clipCircle: true });
    mountSurfaceDecal('habitat_station_badge', hatchPanel, badgeMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.44 * S], surfaceOffset: 0.006 * S, parent: hullGroup
    });

    // 5. Modular Left & Right Interlocking Docking Collars (+X / -X)
    const dockTunnelGeo = makeLatheProfile([
        [0, 0], [L.rDock, 0], [L.rDock * 0.96, L.dockLen * 0.72],
        [L.rDock * 1.12, L.dockLen * 0.82], [L.rDock * 1.12, L.dockLen], [0, L.dockLen]
    ], 18);
    const dockPlugGeo = makeLatheProfile([
        [0, 0], [L.rDock * 0.84, 0], [L.rDock * 0.80, 0.09 * S], [0, 0.09 * S]
    ], 16);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const dockMesh = markNamedPart(makeMesh(`modular_dock_port_${sideTag}`, dockTunnelGeo, matTrim));
        dockMesh.position.set(sgn * (L.rPod - 0.10 * S), L.deck1MidY, 0);
        dockMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hullGroup.add(dockMesh);

        const plugMesh = makeMesh(`modular_dock_bulkhead_${sideTag}`, dockPlugGeo, matMetal);
        plugMesh.position.set(sgn * (L.rPod + L.dockLen - 0.12 * S), L.deck1MidY, 0);
        plugMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hullGroup.add(plugMesh);

        const dockBeacon = makeMesh(
            `modular_dock_beacon_${sideTag}`,
            makeRoundedBox(0.08 * S, 0.14 * S, 0.22 * S, 0.02 * S, 1, 2.4),
            matGlow,
            false
        );
        dockBeacon.position.set(sgn * (L.rPod + L.dockLen - 0.16 * S), L.deck1MidY + L.rDock + 0.08 * S, 0);
        hullGroup.add(dockBeacon);
    }
    dockTunnelGeo.dispose();
    dockPlugGeo.dispose();

    // 6. Seabed Coral Outcrops (clamped inside plinth)
    const coralA = makeMesh(
        'seabed_coral_cluster_l',
        makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.06 * S, 0.42 * S, 0.04 * S], r: [0.16 * S, 0.11 * S] },
            { op: 'add', a: [0.04 * S, 0.14 * S, 0], b: [0.28 * S, 0.38 * S, 0.12 * S], r: [0.12 * S, 0.08 * S] },
            { op: 'add', a: [-0.04 * S, 0.10 * S, 0], b: [-0.22 * S, 0.34 * S, -0.10 * S], r: [0.11 * S, 0.08 * S] },
            { op: 'sub', pos: [0.08 * S, 0.24 * S, 0.12 * S], r: 0.07 * S }
        ], { resolution: 18, blend: 0.12, noiseAmp: 0.02, seed: 41 }),
        matCoral
    );
    coralA.position.set(L.plinthW * 0.5 - 0.62 * S, L.plinthH - 0.03 * S, L.plinthD * 0.5 - 0.62 * S);
    animGroup.add(coralA);

    const coralB = makeMesh(
        'seabed_coral_cluster_r',
        makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [-0.05 * S, 0.36 * S, -0.04 * S], r: [0.15 * S, 0.10 * S] },
            { op: 'add', a: [-0.04 * S, 0.12 * S, 0], b: [-0.24 * S, 0.30 * S, 0.10 * S], r: [0.10 * S, 0.07 * S] }
        ], { resolution: 16, blend: 0.12, noiseAmp: 0.02, seed: 73 }),
        matCoral
    );
    coralB.position.set(-(L.plinthW * 0.5 - 0.58 * S), L.plinthH - 0.03 * S, L.plinthD * 0.5 - 0.68 * S);
    animGroup.add(coralB);

    // 7. Hero Asymmetric Structure: Life-Support O2 Tank Rack, Dorsal Sonar Mast & Subsea Junction
    if (L.hasSonarAndTanks) {
        // Right-rear external O2 / Ballast Tank Rack (-X, -Z)
        const rackAz = -Math.PI * 0.72;
        const rRack = L.rPod + 0.32 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.18 * S, 0.08 * S], [0.18 * S, 0.88 * S],
            [0.14 * S, 0.98 * S], [0.06 * S, 1.04 * S], [0.06 * S, 1.12 * S], [0, 1.12 * S]
        ], 14);
        for (let ti = -1; ti <= 1; ti++) {
            const ta = rackAz + ti * 0.17;
            const tx = Math.sin(ta) * rRack;
            const tz = Math.cos(ta) * rRack;
            const tank = makeMesh(`oxygen_ballast_tank_${ti + 2}`, tankGeo, ti === 0 ? matBrass : matBand);
            tank.position.set(tx, L.hullBaseY + 0.34 * S, tz);
            hullGroup.add(tank);

            makeStrutBetween(
                `tank_mount_brace_${ti + 2}`,
                [Math.sin(ta) * (L.rPod - 0.05 * S), L.hullBaseY + 0.82 * S, Math.cos(ta) * (L.rPod - 0.05 * S)],
                [tx, L.hullBaseY + 0.82 * S, tz],
                0.036 * S,
                matMetal,
                { parent: hullGroup, embed: 0.02 * S, radialSeg: 8 }
            );
        }
        tankGeo.dispose();

        // Flexible pressure hose feeding into hull
        const hoseA = rackAz;
        const hoseMesh = makeMesh(
            'oxygen_manifold_conduit',
            makeTaperedTube([
                [Math.sin(hoseA) * rRack, L.hullBaseY + 1.42 * S, Math.cos(hoseA) * rRack],
                [Math.sin(hoseA) * (rRack + 0.14 * S), L.hullBaseY + 1.62 * S, Math.cos(hoseA) * (rRack + 0.14 * S)],
                [Math.sin(hoseA) * (L.rPod - 0.06 * S), L.hullBaseY + 1.56 * S, Math.cos(hoseA) * (L.rPod - 0.06 * S)]
            ], 0.048 * S, 10, 8),
            matTrim
        );
        hullGroup.add(hoseMesh);

        // Left-top asymmetric Dorsal Sonar & Telemetry Mast (+X, -Z)
        const mastX = (L.deckLevels === 2 ? L.rPod * 0.62 : L.rPod * 0.68);
        const mastZ = -0.52 * S;
        const mastBaseY = L.hullTopY - 0.06 * S;
        const mastH = 1.48 * S;

        const mastPole = markNamedPart(makeMesh(
            'sonar_telemetry_mast',
            makeLatheProfile([
                [0, 0], [0.16 * S, 0], [0.14 * S, 0.18 * S], [0.08 * S, mastH * 0.65],
                [0.06 * S, mastH], [0, mastH]
            ], 12),
            matMetal
        ));
        mastPole.position.set(mastX, mastBaseY, mastZ);
        hullGroup.add(mastPole);

        const dishMesh = markNamedPart(makeMesh(
            'sonar_parabolic_dish',
            makeLatheProfile([
                [0, 0], [0.08 * S, 0], [0.36 * S, 0.10 * S], [0.44 * S, 0.18 * S],
                [0.39 * S, 0.19 * S], [0.08 * S, 0.06 * S], [0, 0.06 * S]
            ], 16),
            matHull
        ));
        dishMesh.position.set(mastX, mastBaseY + mastH * 0.72, mastZ + 0.08 * S);
        dishMesh.rotation.set(Math.PI * 0.38, 0.35, 0);
        hullGroup.add(dishMesh);

        const mastBeacon = makeMesh(
            'sonar_mast_beacon',
            makeLatheProfile([[0, 0], [0.09 * S, 0], [0.10 * S, 0.12 * S], [0.05 * S, 0.18 * S], [0, 0.18 * S]], 12),
            matGlow,
            false
        );
        mastBeacon.position.set(mastX, mastBaseY + mastH - 0.02 * S, mastZ);
        hullGroup.add(mastBeacon);

        // Front-left Seabed Power Junction Box + Armored Cable on Plinth
        const juncX = Math.min(L.rPod * 0.85, L.plinthW * 0.5 - 0.55 * S);
        const juncZ = Math.min(L.rPod * 0.72, L.plinthD * 0.5 - 0.55 * S);
        const juncBox = makeMesh(
            'seabed_power_junction',
            makeRoundedBox(0.46 * S, 0.38 * S, 0.42 * S, 0.04 * S, 2, 2.4),
            matBrass
        );
        juncBox.position.set(juncX, L.plinthH + 0.17 * S, juncZ);
        animGroup.add(juncBox);

        const powerCable = makeMesh(
            'seabed_power_cable',
            makeTaperedTube([
                [juncX, L.plinthH + 0.32 * S, juncZ],
                [juncX * 0.92, L.plinthH + 0.52 * S, juncZ * 0.88],
                [juncX * 0.78, L.hullBaseY + 0.24 * S, juncZ * 0.78]
            ], 0.044 * S, 10, 8),
            matTrim
        );
        animGroup.add(powerCable);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.airlockFrontZ + 0.28 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.domeTopY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('snap_left', animGroup, [L.dockPortX, L.deck1MidY, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port'], provides: 'pipe_port'
    });
    addSocket('snap_right', animGroup, [-L.dockPortX, L.deck1MidY, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port'], provides: 'pipe_port'
    });

    addAutoCollider(plinth, { name: 'col_habitat_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hullGroup, { name: 'col_habitat_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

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