// Asset: small_dome_shelter | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Geodesic outpost dome shelter with airlock vestibule, 8 structural ribs, portholes, crown variants & asymmetric comms/tank rig.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'small_dome_shelter',
    name: 'Small Dome Shelter',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shelter', 'dome', 'outpost', 'habitat', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_white', options: ['arctic_white', 'desert_ochre', 'moss_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.15, step: 0.15 },
        hasCommsAndTanks: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'skylight', options: ['skylight', 'solar_crown', 'vent_cupola'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arctic Skylight Shelter',
            values: { colorway: 'arctic_white', accentColor: '', domeRadius: 1.85, hasCommsAndTanks: true, roofStyle: 'skylight', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Pod',
            values: { colorway: 'desert_ochre', accentColor: '', domeRadius: 1.55, hasCommsAndTanks: false, roofStyle: 'vent_cupola', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Solar Habitat',
            values: { colorway: 'moss_outpost', accentColor: '', domeRadius: 2.15, hasCommsAndTanks: true, roofStyle: 'solar_crown', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Outpost',
            values: { colorway: 'arctic_white', accentColor: '#00E5FF', domeRadius: 2.0, hasCommsAndTanks: true, roofStyle: 'solar_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Solar Dome',
            values: { colorway: 'desert_ochre', accentColor: '#FF9E2C', domeRadius: 2.0, hasCommsAndTanks: false, roofStyle: 'solar_crown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['outpost_solar_generator', 'modular_cargo_crate_stack', 'portable_comms_relay', 'field_supply_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_white', 'desert_ochre', 'moss_outpost'], 'arctic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 1.55, 2.15, 1.85);
    const hasCommsAndTanks = options.hasCommsAndTanks !== undefined ? Boolean(options.hasCommsAndTanks) : true;
    const roofStyle = pick(options.roofStyle, ['skylight', 'solar_crown', 'vent_cupola'], 'skylight');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, hasCommsAndTanks, roofStyle, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_white: { hull: '#E8EEF2', trim: '#4A5666', plinth: '#6B7480', tank: '#D97B38', glow: '#FF9E2C' },
        desert_ochre: { hull: '#DFC59B', trim: '#5B493C', plinth: '#7B6D5F', tank: '#C8523B', glow: '#FFBE42' },
        moss_outpost: { hull: '#C7D3C2', trim: '#3D5247', plinth: '#5F6964', tank: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const plinthH = 0.22 * S;
    const domeBaseY = plinthH - 0.02 * S;
    const skirtH = 0.34 * S;
    const domeCapH = rDome * 0.92;
    const rPlinth = rDome + 0.66 * S;
    const rCrown = rDome * 0.36;
    const crownBaseY = domeBaseY + skirtH + domeCapH * 0.88;
    const crownTopY = crownBaseY + (roofStyle === 'vent_cupola' ? 0.50 : 0.42) * S;
    const vestW = 1.24 * S;
    const vestH = 1.48 * S;
    const vestD = 0.86 * S;
    const vestCenterZ = rDome * 0.88 + vestD * 0.26;
    const vestFrontZ = vestCenterZ + vestD * 0.5;

    const L = strictLayout({
        S, rDome, rPlinth, plinthH, domeBaseY, skirtH, domeCapH,
        rCrown, crownBaseY, crownTopY, vestW, vestH, vestD, vestCenterZ, vestFrontZ
    });

    const matPlinth = makeMat('mat_dome_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matHull = makeMat('mat_dome_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_dome_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.14 });
    const matMetal = makeMat('mat_dome_metal', 'metal_hardware', { color: '#9BA8B5', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_dome_dark_iron', 'metal_hardware', { color: '#38404A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matTank = makeMat('mat_dome_tank', 'cloth_accent', { color: pal.tank, roughness: 0.42, metalness: 0.12 });
    const matSolar = makeMat('mat_dome_solar', 'secondary_trim', { color: '#1F3A5F', roughness: 0.20, metalness: 0.46, hdrMetalness: 0.78 });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_dome_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_hull) matByName.mat_dome_hull.color.set(p.hull);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_plinth) matByName.mat_dome_plinth.color.set(p.plinth);
        if (matByName.mat_dome_tank) matByName.mat_dome_tank.color.set(p.tank);
        if (matByName.mat_dome_glow) {
            matByName.mat_dome_glow.color.set(g);
            setDayEmissive(matByName.mat_dome_glow, g, 0.24);
            setNightEmissive(matByName.mat_dome_glow, g, 1.45);
        }
    });

    // 1. Stepped Foundation Plinth & Dome Base Collar
    const plinthPts = [
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth - 0.08 * S, L.plinthH], [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('shelter_plinth', makeLatheProfile(plinthPts, 16), matPlinth));
    animGroup.add(plinthMesh);

    const collarPts = [
        [0, 0], [L.rDome + 0.10 * S, 0], [L.rDome + 0.10 * S, 0.10 * S],
        [L.rDome + 0.04 * S, 0.18 * S], [0, 0.18 * S]
    ];
    const baseCollar = markNamedPart(makeMesh('shelter_base_collar', makeLatheProfile(collarPts, 24), matTrim));
    baseCollar.position.y = L.domeBaseY;
    animGroup.add(baseCollar);

    // 2. Primary Geodesic Dome Hull
    const domePts = [
        [0, 0],
        [L.rDome, 0],
        [L.rDome, L.skirtH * 0.45],
        [L.rDome * 0.985, L.skirtH]
    ];
    const domeSteps = 14;
    for (let k = 1; k <= domeSteps; k++) {
        const theta = (k / domeSteps) * Math.PI * 0.5;
        const r = Math.max(0, L.rDome * 0.985 * Math.cos(theta));
        const y = L.skirtH + L.domeCapH * Math.sin(theta);
        domePts.push([k === domeSteps ? 0 : r, y]);
    }
    const domeHull = markNamedPart(makeMesh('shelter_dome_hull', makeLatheProfile(domePts, 28), matHull));
    domeHull.position.y = L.domeBaseY;
    animGroup.add(domeHull);

    // Beltline Trim Ring
    const beltY = L.domeBaseY + L.skirtH - 0.02 * S;
    const beltPts = [
        [L.rDome * 0.95, 0], [L.rDome + 0.045 * S, 0.015 * S],
        [L.rDome + 0.045 * S, 0.085 * S], [L.rDome * 0.95, 0.10 * S]
    ];
    const beltRing = makeMesh('shelter_belt_ring', makeLatheProfile(beltPts, 28), matTrim);
    beltRing.position.y = beltY;
    animGroup.add(beltRing);

    // 3. Eight Radial Structural Ribs & Anchor Foot Clamps
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.30 * S, 0.03 * S, 2, 2.4));
    for (let i = 0; i < 8; i++) {
        const ang = (Math.PI / 8) + i * (Math.PI / 4);
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const ribPts = [];
        ribPts.push([sx * (L.rDome + 0.02 * S), L.domeBaseY + 0.04 * S, cz * (L.rDome + 0.02 * S)]);
        ribPts.push([sx * (L.rDome + 0.015 * S), L.domeBaseY + L.skirtH, cz * (L.rDome + 0.015 * S)]);
        const ribSegs = 8;
        for (let k = 1; k <= ribSegs; k++) {
            const theta = (k / ribSegs) * (Math.PI * 0.40);
            const r = L.rDome * 0.985 * Math.cos(theta) + 0.018 * S;
            const y = L.domeBaseY + L.skirtH + L.domeCapH * Math.sin(theta) + 0.018 * S;
            ribPts.push([sx * r, y, cz * r]);
        }
        const ribMesh = makeMesh(`shelter_rib_${i + 1}`, makeTaperedTube(ribPts, 0.052 * S, 10, 6, { profile: 'd_trim' }), matTrim);
        animGroup.add(ribMesh);

        const foot = makeMesh(`shelter_anchor_foot_${i + 1}`, footGeo, matDarkIron);
        foot.position.set(sx * (L.rDome + 0.08 * S), L.plinthH + 0.08 * S, cz * (L.rDome + 0.08 * S));
        foot.rotation.y = ang;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 4. Top Crown Collar & Structure-Driven Roof Variant
    const crownCollarPts = [
        [0, 0], [L.rCrown + 0.08 * S, 0], [L.rCrown + 0.06 * S, 0.14 * S],
        [L.rCrown - 0.04 * S, 0.22 * S], [0, 0.22 * S]
    ];
    const crownCollar = markNamedPart(makeMesh('shelter_crown_collar', makeLatheProfile(crownCollarPts, 20), matTrim));
    crownCollar.position.y = L.crownBaseY;
    animGroup.add(crownCollar);

    if (roofStyle === 'skylight') {
        const skyCorePts = [[0, 0], [L.rCrown * 0.72, 0], [L.rCrown * 0.62, 0.14 * S], [0, 0.18 * S]];
        const skyCore = makeMesh('skylight_glow_core', makeLatheProfile(skyCorePts, 16), matGlow, false);
        skyCore.position.y = L.crownBaseY + 0.14 * S;
        animGroup.add(skyCore);

        const skyBubblePts = [[0, 0], [L.rCrown * 0.84, 0], [L.rCrown * 0.78, 0.12 * S], [L.rCrown * 0.48, 0.24 * S], [0, 0.28 * S]];
        const skyBubble = markNamedPart(makeMesh('skylight_glass_dome', makeLatheProfile(skyBubblePts, 18), matGlass, false));
        skyBubble.position.y = L.crownBaseY + 0.16 * S;
        animGroup.add(skyBubble);

        for (let b = 0; b < 4; b++) {
            const ba = b * (Math.PI * 0.5) + Math.PI * 0.25;
            const barPts = [
                [Math.sin(ba) * L.rCrown * 0.88, L.crownBaseY + 0.16 * S, Math.cos(ba) * L.rCrown * 0.88],
                [Math.sin(ba) * L.rCrown * 0.45, L.crownBaseY + 0.40 * S, Math.cos(ba) * L.rCrown * 0.45],
                [0, L.crownBaseY + 0.44 * S, 0]
            ];
            animGroup.add(makeMesh(`skylight_guard_${b + 1}`, makeTaperedTube(barPts, 0.026 * S, 6, 6), matMetal));
        }
    } else if (roofStyle === 'solar_crown') {
        const hubPts = [[0, 0], [L.rCrown * 0.72, 0], [L.rCrown * 0.64, 0.20 * S], [0, 0.22 * S]];
        const solarHub = markNamedPart(makeMesh('solar_crown_hub', makeLatheProfile(hubPts, 16), matMetal));
        solarHub.position.y = L.crownBaseY + 0.18 * S;
        animGroup.add(solarHub);

        const panelFrameGeo = makeRoundedBox(0.68 * S, 0.055 * S, 0.46 * S, 0.014 * S, 1, 2.4);
        const panelCellGeo = makeRoundedBox(0.60 * S, 0.03 * S, 0.38 * S, 0.008 * S, 1, 2.5);
        for (let p = 0; p < 4; p++) {
            const pa = p * (Math.PI * 0.5) + Math.PI * 0.25;
            const px = Math.sin(pa) * (L.rCrown + 0.24 * S);
            const pz = Math.cos(pa) * (L.rCrown + 0.24 * S);
            const py = L.crownBaseY + 0.24 * S;
            const pf = makeMesh(`solar_wing_frame_${p + 1}`, panelFrameGeo, matTrim);
            pf.position.set(px, py, pz);
            pf.rotation.set(0, pa, 0);
            pf.rotateX(0.32);
            const pc = makeMesh(`solar_wing_cell_${p + 1}`, panelCellGeo, matSolar);
            pc.position.set(px + Math.sin(pa) * 0.01 * S, py + 0.022 * S, pz + Math.cos(pa) * 0.01 * S);
            pc.rotation.set(0, pa, 0);
            pc.rotateX(0.32);
            animGroup.add(pf, pc);
            makeStrutBetween(
                `solar_wing_arm_${p + 1}`,
                [Math.sin(pa) * L.rCrown * 0.55, L.crownBaseY + 0.24 * S, Math.cos(pa) * L.rCrown * 0.55],
                [px, py - 0.02 * S, pz],
                0.028 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S }
            );
        }
        panelFrameGeo.dispose();
        panelCellGeo.dispose();
    } else {
        for (let v = 0; v < 3; v++) {
            const rLouv = L.rCrown * (0.86 - v * 0.12);
            const louvPts = [[0, 0], [rLouv, 0], [rLouv - 0.04 * S, 0.08 * S], [0, 0.08 * S]];
            const louv = makeMesh(`vent_louver_tier_${v + 1}`, makeLatheProfile(louvPts, 16), v % 2 === 0 ? matMetal : matDarkIron);
            louv.position.y = L.crownBaseY + (0.18 + v * 0.095) * S;
            animGroup.add(louv);
        }
        const beaconOrb = markNamedPart(makeMesh('vent_crown_beacon', makeLatheProfile([[0, 0], [0.10 * S, 0.04 * S], [0.09 * S, 0.11 * S], [0, 0.14 * S]], 12), matGlow, false));
        beaconOrb.position.y = L.crownBaseY + 0.44 * S;
        animGroup.add(beaconOrb);
    }

    // 5. Front Airlock Entry Vestibule (+Z Hero Facade)
    const vestHull = markNamedPart(makeMesh('airlock_vestibule', makeRoundedBox(L.vestW, L.vestH, L.vestD, 0.07 * S, 2, 2.45, 0.94), matHull));
    vestHull.position.set(0, L.domeBaseY + L.vestH * 0.5, L.vestCenterZ);
    animGroup.add(vestHull);

    const vestCollar = makeMesh('airlock_collar_trim', makeRoundedBox(L.vestW + 0.08 * S, L.vestH + 0.06 * S, 0.16 * S, 0.04 * S, 2, 2.4), matTrim);
    vestCollar.position.set(0, L.domeBaseY + L.vestH * 0.5, L.vestCenterZ - L.vestD * 0.30);
    animGroup.add(vestCollar);

    const hatchFrame = markNamedPart(makeMesh('airlock_hatch_frame', makeRecessedPanel(0.84 * S, 1.16 * S, 0.18 * S, 0.09 * S, 0.12 * S, 0.02 * S), matTrim));
    hatchFrame.position.set(0, L.domeBaseY + 0.64 * S, L.vestFrontZ + 0.02 * S);
    animGroup.add(hatchFrame);

    const hatchDoor = makeMesh('airlock_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.96 * S, 0.07 * S, 0.02 * S, 2, 2.5)), matMetal);
    hatchDoor.position.set(0, L.domeBaseY + 0.64 * S, L.vestFrontZ + 0.01 * S);
    animGroup.add(hatchDoor);

    const hatchHandle = makeMesh('airlock_hatch_handle', makeRoundedBox(0.06 * S, 0.24 * S, 0.07 * S, 0.015 * S, 1, 2.5), matDarkIron);
    hatchHandle.position.set(0.20 * S, L.domeBaseY + 0.64 * S, L.vestFrontZ + 0.06 * S);
    animGroup.add(hatchHandle);

    const doorLamp = makeMesh('airlock_status_lamp', makeRoundedBox(0.36 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    doorLamp.position.set(0, L.domeBaseY + 1.32 * S, L.vestFrontZ + 0.03 * S);
    animGroup.add(doorLamp);

    const awningMesh = makeMesh('airlock_awning', makeRoundedBox(L.vestW + 0.14 * S, 0.10 * S, 0.42 * S, 0.03 * S, 2, 2.4), matTrim);
    awningMesh.position.set(0, L.domeBaseY + L.vestH + 0.02 * S, L.vestFrontZ + 0.14 * S);
    awningMesh.rotation.x = 0.22;
    animGroup.add(awningMesh);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `airlock_awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.vestW * 0.44), L.domeBaseY + L.vestH - 0.28 * S, L.vestFrontZ - 0.02 * S],
            [sgn * (L.vestW * 0.44), L.domeBaseY + L.vestH - 0.02 * S, L.vestFrontZ + 0.30 * S],
            0.026 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // Entry Ramp Steps (clamped strictly inside plinth radius)
    const step1Z = Math.min(L.vestFrontZ + 0.16 * S, L.rPlinth - 0.28 * S);
    const step1 = makeMesh('airlock_step_top', makeRoundedBox(0.96 * S, 0.12 * S, 0.26 * S, 0.02 * S, 1, 2.5), matDarkIron);
    step1.position.set(0, L.plinthH + 0.05 * S, step1Z);
    animGroup.add(step1);

    // Front Airlock 512px Designation Badge Decal
    const badgeMat = makeCanvasDecal('mat_shelter_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: '#E8EEF2', accentColor: glowHex });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAB-04', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('airlock_door_emblem', hatchDoor, badgeMat, [0.36 * S, 0.36 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.04 * S, 0.14 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 6. Left & Right Recessed Porthole Windows (+X / -X Bays)
    const portTheta = 0.42;
    const rAtPort = L.rDome * 0.985 * Math.cos(portTheta);
    const portY = L.domeBaseY + L.skirtH + L.domeCapH * Math.sin(portTheta);
    const rPort = 0.32 * S;
    const bezelPts = [
        [rPort * 0.72, -0.06 * S], [rPort + 0.07 * S, -0.06 * S],
        [rPort + 0.07 * S, 0.06 * S], [rPort * 0.84, 0.10 * S],
        [rPort * 0.72, 0.08 * S]
    ];
    const portBezelGeo = makeLatheProfile(bezelPts, 18);
    const portGlowGeo = makeLatheProfile([[0, 0], [rPort * 0.76, 0], [rPort * 0.76, 0.04 * S], [0, 0.04 * S]], 16);
    const portGlassGeo = makeLatheProfile([[0, 0], [rPort * 0.82, 0], [rPort * 0.74, 0.05 * S], [0, 0.065 * S]], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (rAtPort - 0.01 * S);
        const rotZ = -sgn * (Math.PI * 0.5 - portTheta);
        const bezel = markNamedPart(makeMesh(`porthole_bezel_${tag}`, portBezelGeo, matTrim));
        bezel.position.set(px, portY, 0);
        bezel.rotation.z = rotZ;

        const pGlow = makeMesh(`porthole_glow_${tag}`, portGlowGeo, matGlow, false);
        pGlow.position.set(px + sgn * 0.02 * Math.cos(portTheta) * S, portY + 0.02 * Math.sin(portTheta) * S, 0);
        pGlow.rotation.z = rotZ;

        const pGlass = makeMesh(`porthole_glass_${tag}`, portGlassGeo, matGlass, false);
        pGlass.position.set(px + sgn * 0.065 * Math.cos(portTheta) * S, portY + 0.065 * Math.sin(portTheta) * S, 0);
        pGlass.rotation.z = rotZ;

        animGroup.add(bezel, pGlow, pGlass);
    }
    portBezelGeo.dispose();
    portGlowGeo.dispose();
    portGlassGeo.dispose();

    // 7. Rear Life-Support / HVAC Module (-Z Back-3/4 Polish)
    const hvacW = 1.04 * S;
    const hvacH = 0.86 * S;
    const hvacD = 0.50 * S;
    const hvacZ = -(L.rDome * 0.88 + hvacD * 0.24);
    const hvacBody = markNamedPart(makeMesh('rear_hvac_unit', makeRoundedBox(hvacW, hvacH, hvacD, 0.05 * S, 2, 2.45), matTrim));
    hvacBody.position.set(0, L.domeBaseY + hvacH * 0.5 + 0.02 * S, hvacZ);
    animGroup.add(hvacBody);

    const hvacVent = makeMesh('rear_hvac_vent', makeRecessedPanel(0.76 * S, 0.46 * S, 0.12 * S, 0.07 * S, 0.07 * S, 0.015 * S, { face: '-z' }), matDarkIron);
    hvacVent.position.set(0, L.domeBaseY + hvacH * 0.54 + 0.02 * S, hvacZ - hvacD * 0.5 - 0.02 * S);
    animGroup.add(hvacVent);

    const hvacStrip = makeMesh('rear_hvac_telemetry', makeRoundedBox(0.42 * S, 0.06 * S, 0.05 * S, 0.012 * S, 1, 2.5), matGlow, false);
    hvacStrip.position.set(0, L.domeBaseY + hvacH - 0.08 * S, hvacZ - hvacD * 0.5 - 0.02 * S);
    animGroup.add(hvacStrip);

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.30 * S, L.domeBaseY + hvacH - 0.02 * S, hvacZ],
            [sgn * 0.30 * S, L.domeBaseY + hvacH + 0.26 * S, hvacZ + 0.08 * S],
            [sgn * 0.30 * S, L.domeBaseY + hvacH + 0.22 * S, hvacZ + 0.42 * S]
        ];
        animGroup.add(makeMesh(`rear_hvac_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.045 * S, 8, 8), matMetal));
    }

    // 8. Hero Asymmetric Accents: Comms Mast + Dish (-X, -Z) & Twin Utility Tanks (+X, -Z)
    if (hasCommsAndTanks) {
        const rProp = L.rDome + 0.28 * S;
        const diag = Math.SQRT1_2;

        // Right-Rear Comms Mast & Parabolic Dish
        const mastX = -rProp * diag;
        const mastZ = -rProp * diag;
        const mastH = 2.05 * S;
        const commsPad = makeMesh('comms_mast_pad', makeRoundedBox(0.36 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.4), matDarkIron);
        commsPad.position.set(mastX, L.plinthH + 0.05 * S, mastZ);
        animGroup.add(commsPad);

        const mastPts = [
            [0, 0], [0.075 * S, 0], [0.065 * S, mastH * 0.45],
            [0.045 * S, mastH * 0.48], [0.040 * S, mastH], [0, mastH]
        ];
        const commsMast = markNamedPart(makeMesh('comms_antenna_mast', makeLatheProfile(mastPts, 10), matMetal));
        commsMast.position.set(mastX, L.plinthH + 0.08 * S, mastZ);
        animGroup.add(commsMast);

        makeStrutBetween(
            'comms_mast_brace',
            [mastX, L.plinthH + 0.78 * S, mastZ],
            [mastX * 0.76, L.plinthH + 0.78 * S, mastZ * 0.76],
            0.028 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S }
        );

        const dishPts = [
            [0, 0], [0.06 * S, 0.01 * S], [0.22 * S, 0.06 * S],
            [0.34 * S, 0.16 * S], [0.32 * S, 0.18 * S], [0.18 * S, 0.09 * S], [0, 0.04 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('comms_parabolic_dish', makeLatheProfile(dishPts, 16), matHull));
        dishMesh.position.set(mastX + 0.05 * S, L.plinthH + mastH * 0.78, mastZ + 0.05 * S);
        dishMesh.rotation.set(0.62, Math.PI * 0.25, 0);
        animGroup.add(dishMesh);

        const mastBeacon = makeMesh('comms_mast_beacon', makeLatheProfile([[0, 0], [0.055 * S, 0.03 * S], [0.055 * S, 0.08 * S], [0, 0.11 * S]], 10), matGlow, false);
        mastBeacon.position.set(mastX, L.plinthH + mastH + 0.06 * S, mastZ);
        animGroup.add(mastBeacon);

        // Left-Rear Twin Pressurized Utility Tanks & Conduits
        const tankCenterX = rProp * diag;
        const tankCenterZ = -rProp * diag;
        const tankSkid = makeMesh('utility_tank_skid', makeRoundedBox(0.58 * S, 0.10 * S, 0.34 * S, 0.025 * S, 1, 2.4), matDarkIron);
        tankSkid.position.set(tankCenterX, L.plinthH + 0.04 * S, tankCenterZ);
        tankSkid.rotation.y = Math.PI * 0.25;
        animGroup.add(tankSkid);

        const rTank = 0.13 * S;
        const tankH = 0.86 * S;
        const tankPts = [
            [0, 0], [rTank * 0.82, 0.03 * S], [rTank, 0.10 * S],
            [rTank, tankH - 0.10 * S], [rTank * 0.78, tankH - 0.02 * S], [0, tankH]
        ];
        const tankGeo = makeLatheProfile(tankPts, 14);
        const strapGeo = makeLatheProfile([[rTank * 0.96, 0], [rTank + 0.018 * S, 0.008 * S], [rTank + 0.018 * S, 0.042 * S], [rTank * 0.96, 0.05 * S]], 14);
        for (const [ti, offset] of [-0.14 * S, 0.14 * S].entries()) {
            const tx = tankCenterX + offset * diag;
            const tz = tankCenterZ + offset * diag;
            const tank = markNamedPart(makeMesh(`utility_tank_${ti + 1}`, tankGeo, matTank));
            tank.position.set(tx, L.plinthH + 0.07 * S, tz);
            const strapBot = makeMesh(`utility_tank_strap_${ti + 1}_b`, strapGeo, matDarkIron);
            strapBot.position.set(tx, L.plinthH + 0.26 * S, tz);
            const strapTop = makeMesh(`utility_tank_strap_${ti + 1}_t`, strapGeo, matDarkIron);
            strapTop.position.set(tx, L.plinthH + 0.62 * S, tz);
            animGroup.add(tank, strapBot, strapTop);

            const conduitPts = [
                [tx, L.plinthH + tankH + 0.02 * S, tz],
                [tx, L.plinthH + tankH + 0.18 * S, tz],
                [tx * 0.74, L.plinthH + tankH + 0.14 * S, tz * 0.74]
            ];
            animGroup.add(makeMesh(`utility_tank_conduit_${ti + 1}`, makeTaperedTube(conduitPts, 0.026 * S, 8, 6), matMetal));
        }
        tankGeo.dispose();
        strapGeo.dispose();
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.vestFrontZ + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.vestW * 0.5 + 0.04 * S, L.domeBaseY + 0.96 * S, L.vestCenterZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider([plinthMesh, domeHull, crownCollar], { name: 'col_shelter_dome', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([vestHull, hatchFrame], { name: 'col_shelter_airlock', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}