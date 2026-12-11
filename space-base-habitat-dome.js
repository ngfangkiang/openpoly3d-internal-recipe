// Asset: space_base_habitat_dome | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Pressurized Biosphere Habitat
// Features: Geodesic glass dome, hydroponic interior core, recessed airlock, rear cryo bay, optional comms dish & solar wings

export const meta = {
    id: 'space_base_habitat_dome',
    name: 'Space Base Habitat Dome',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['space', 'habitat', 'dome', 'colony', 'scifi', 'landmark', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasCommsArrayAndSolar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar White Biosphere', values: { colorway: 'lunar_white', accentColor: '', domeHeightRatio: 1.0, hasCommsArrayAndSolar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mars Outpost Dome', values: { colorway: 'mars_ochre', accentColor: '', domeHeightRatio: 0.9, hasCommsArrayAndSolar: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Colony Citadel', values: { colorway: 'lunar_white', accentColor: '', domeHeightRatio: 1.12, hasCommsArrayAndSolar: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Orbital Night Beacon', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', domeHeightRatio: 1.05, hasCommsArrayAndSolar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Slate Dome', values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', domeHeightRatio: 1.1, hasCommsArrayAndSolar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_surface_rover', 'orbital_comms_relay_tower', 'colony_solar_reactor_pad', 'space_cargo_lander_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeightRatio = clamp(options.domeHeightRatio, 0.9, 1.15, 1.0);
    const hasCommsArrayAndSolar = options.hasCommsArrayAndSolar !== undefined ? Boolean(options.hasCommsArrayAndSolar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeHeightRatio, hasCommsArrayAndSolar, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { hull: '#EAEFF5', frame: '#3C4554', hardware: '#C4CCD6', plinth: '#545B66', glass: '#8FD3F4', foliage: '#4AA85B', glow: '#00E5FF' },
        mars_ochre: { hull: '#E2C8A8', frame: '#4C3D34', hardware: '#D4A24C', plinth: '#7C4D38', glass: '#9AD4EA', foliage: '#54A24C', glow: '#FF9E2C' },
        orbital_slate: { hull: '#586475', frame: '#29303B', hardware: '#B8C4D0', plinth: '#363D48', glass: '#7CC6EB', foliage: '#3D9668', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stepW: 17.8 * S, stepH: 0.48 * S,
        plinthW: 16.4 * S, plinthH: 1.40 * S,
        rRing: 6.75 * S, ringH: 4.80 * S,
        rComp: 6.98 * S, compH: 0.90 * S,
        rDome: 6.25 * S, domeH: 7.20 * S * domeHeightRatio,
        rOculus: 1.85 * S, oculusH: 2.30 * S * domeHeightRatio,
        spireH: 11.90 * S * domeHeightRatio,
        rSpireBase: 0.88 * S, rSpireTop: 0.24 * S,
        airlockW: 3.60 * S, airlockH: 3.45 * S, airlockD: 3.10 * S,
        rTank: 1.18 * S,
        rDish: 1.95 * S,
        hasCommsArrayAndSolar: hasCommsArrayAndSolar ? 1 : 0
    });

    const matHull = makeMat('mat_hab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_hab_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.82
    });
    const matHardware = makeMat('mat_hab_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_hab_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02
    });
    const matFoliage = makeMat('mat_hab_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matBark = makeMat('mat_hab_bark', 'wood_natural', {
        color: '#6E4A2E', roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_hull) matByName.mat_hab_hull.color.set(p.hull);
        if (matByName.mat_hab_frame) matByName.mat_hab_frame.color.set(p.frame);
        if (matByName.mat_hab_hardware) matByName.mat_hab_hardware.color.set(p.hardware);
        if (matByName.mat_hab_plinth) matByName.mat_hab_plinth.color.set(p.plinth);
        if (matByName.mat_hab_foliage) matByName.mat_hab_foliage.color.set(p.foliage);
        if (matByName.mat_hab_glass) matByName.mat_hab_glass.color.set(p.glass);
        if (matByName.mat_hab_glow) {
            matByName.mat_hab_glow.color.set(g);
            setDayEmissive(matByName.mat_hab_glow, g, 0.32);
            setNightEmissive(matByName.mat_hab_glow, g, 1.65);
        }
    });

    // 1. Stepped Foundation Plinth & Landing Pads
    const baseStep = makeMesh('hab_base_step', makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.18 * S, 2, 2.5), matPlinth);
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('hab_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.22 * S, 2, 2.5, 0.96), matFrame));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(2.2 * S, 0.42 * S, 2.2 * S, 0.10 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`hab_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matPlinth);
            pad.position.set(sx * (L.plinthW * 0.41), L.plinthH + 0.15 * S, sz * (L.plinthW * 0.41));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    // 2. Pressurized Lower Ring Hull & Compression Collar
    const ringBaseY = L.plinthH - 0.04 * S;
    const ringProfile = [
        [0, 0],
        [L.rRing + 0.22 * S, 0],
        [L.rRing + 0.22 * S, 0.55 * S],
        [L.rRing, 0.95 * S],
        [L.rRing * 0.97, L.ringH - 0.35 * S],
        [L.rRing * 0.95, L.ringH],
        [0, L.ringH]
    ];
    const ringHull = markNamedPart(makeMesh('hab_pressure_ring', makeLatheProfile(ringProfile, 24), matHull));
    ringHull.position.set(0, ringBaseY, 0);
    animGroup.add(ringHull);

    const compBaseY = ringBaseY + L.ringH - 0.06 * S;
    const compProfile = [
        [0, 0],
        [L.rComp, 0],
        [L.rComp + 0.12 * S, L.compH * 0.35],
        [L.rComp + 0.12 * S, L.compH * 0.72],
        [L.rComp - 0.22 * S, L.compH],
        [0, L.compH]
    ];
    const compRing = markNamedPart(makeMesh('hab_compression_collar', bakeConvexEdgeHighlight(makeLatheProfile(compProfile, 24)), matFrame));
    compRing.position.set(0, compBaseY, 0);
    animGroup.add(compRing);

    // 8 Radial Armored Buttresses around Pressure Ring
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, L.ringH + 0.35 * S, 1.25 * S, 0.10 * S, 2, 2.5, 0.78));
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / 8);
        const bx = Math.sin(ang) * (L.rRing + 0.26 * S);
        const bz = Math.cos(ang) * (L.rRing + 0.26 * S);
        const but = makeMesh(`hab_buttress_${i + 1}`, buttressGeo, matFrame);
        but.position.set(bx, ringBaseY + L.ringH * 0.5, bz);
        but.rotation.y = ang;
        animGroup.add(but);
    }
    buttressGeo.dispose();

    // 6 Observation Viewports on Ring Hull (skipping +Z airlock and -Z cryo bay)
    const vpFrameGeo = makeRecessedPanel(1.38 * S, 1.05 * S, 0.34 * S, 0.14 * S, 0.18 * S, 0.04 * S);
    const vpGlowGeo = makeRoundedBox(1.06 * S, 0.74 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const vpAngles = [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.5, -Math.PI * 0.75];
    for (const [idx, ang] of vpAngles.entries()) {
        const vx = Math.sin(ang) * (L.rRing - 0.04 * S);
        const vz = Math.cos(ang) * (L.rRing - 0.04 * S);
        const vy = ringBaseY + L.ringH * 0.56;
        const vpf = makeMesh(`hab_viewport_frame_${idx + 1}`, vpFrameGeo, matHardware);
        vpf.position.set(vx, vy, vz);
        vpf.rotation.y = ang;
        const vpg = makeMesh(`hab_viewport_glow_${idx + 1}`, vpGlowGeo, matGlow, false);
        vpg.position.set(Math.sin(ang) * (L.rRing + 0.05 * S), vy, Math.cos(ang) * (L.rRing + 0.05 * S));
        vpg.rotation.y = ang;
        animGroup.add(vpf, vpg);
    }
    vpFrameGeo.dispose(); vpGlowGeo.dispose();

    // 3. Front Pressurized Airlock Vestibule (+Z) & Boarding Ramp
    const airlockZ = L.rRing + L.airlockD * 0.42;
    const airlockTunnel = markNamedPart(makeMesh('hab_airlock_tunnel', bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW, L.airlockH, L.airlockD, 0.16 * S, 2, 2.5, 0.92)), matHull));
    airlockTunnel.position.set(0, ringBaseY + L.airlockH * 0.5, airlockZ);
    animGroup.add(airlockTunnel);

    const airlockAwning = makeMesh('hab_airlock_awning', makeRoundedBox(L.airlockW + 0.42 * S, 0.34 * S, L.airlockD + 0.36 * S, 0.08 * S, 1, 2.5), matFrame);
    airlockAwning.position.set(0, ringBaseY + L.airlockH + 0.08 * S, airlockZ + 0.05 * S);
    animGroup.add(airlockAwning);

    const airlockDoor = markNamedPart(makeMesh('hab_airlock_portal', makeRecessedPanel(2.15 * S, 2.45 * S, 0.52 * S, 0.24 * S, 0.38 * S, 0.05 * S), matFrame));
    airlockDoor.position.set(0, ringBaseY + 1.24 * S, airlockZ + L.airlockD * 0.5 - 0.06 * S);
    animGroup.add(airlockDoor);

    const doorSeal = makeMesh('hab_airlock_seal', makeRoundedBox(1.58 * S, 1.92 * S, 0.14 * S, 0.04 * S, 1, 2.5), matHardware);
    doorSeal.position.set(0, ringBaseY + 1.24 * S, airlockZ + L.airlockD * 0.5 - 0.12 * S);
    animGroup.add(doorSeal);

    const rampPts = [[0, 0], [1.95 * S, 0], [0, L.plinthH - 0.04 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, 2.45 * S, 0.05 * S, { axis: 'x', cornerRadius: 0.04 * S });
    const entryRamp = markNamedPart(makeMesh('hab_entry_ramp', rampGeo, matPlinth));
    entryRamp.position.set(0, 0.02 * S, L.plinthW * 0.5 - 0.18 * S);
    animGroup.add(entryRamp);
    rampGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_hab_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 30, 18, h - 60);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('HAB-01 BIODOME', 66, 86, w - 92);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SECTOR ALPHA · O2 NOMINAL', 66, 134, w - 92);
    }, { width: 512, height: 176, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('hab_sector_plaque', airlockTunnel, matPlaque, [2.45 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 1.24 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 4. Biosphere Interior (Visible Through Glass Dome)
    const domeBaseY = compBaseY + L.compH - 0.08 * S;
    const innerDeck = makeMesh('hab_biosphere_deck', makeLatheProfile([[0, 0], [L.rDome - 0.18 * S, 0], [L.rDome - 0.18 * S, 0.42 * S], [0, 0.42 * S]], 20), matPlinth);
    innerDeck.position.set(0, domeBaseY - 0.10 * S, 0);
    animGroup.add(innerDeck);

    const hydroH = L.domeH * 0.74;
    const hydroTower = markNamedPart(makeMesh('hab_hydro_core_tower', makeLatheProfile([
        [0, 0], [1.65 * S, 0], [1.45 * S, hydroH * 0.55], [1.22 * S, hydroH], [0, hydroH]
    ], 16), matHardware));
    hydroTower.position.set(0, domeBaseY + 0.25 * S, 0);
    animGroup.add(hydroTower);

    const growRingGeo = new THREE.TorusGeometry(1.52 * S, 0.12 * S, 8, 20);
    growRingGeo.rotateX(Math.PI * 0.5);
    for (const [gi, frac] of [[1, 0.34], [2, 0.66]]) {
        const gr = makeMesh(`hab_hydro_glow_ring_${gi}`, growRingGeo, matGlow, false);
        gr.position.set(0, domeBaseY + 0.35 * S + hydroH * frac, 0);
        animGroup.add(gr);
    }
    growRingGeo.dispose();

    const trunkGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.14 * S, 1.35 * S], [0, 1.35 * S]], 8);
    const canopyGeo = makeSmoothBlob(1.02 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.12 });
    const treePlacements = [
        [1, 2.95 * S, 1.85 * S, 1.0],
        [2, -2.85 * S, 1.75 * S, 0.92],
        [3, 0.15 * S, -3.15 * S, 1.08]
    ];
    for (const [ti, tx, tz, ts] of treePlacements) {
        const tr = makeMesh(`hab_bio_trunk_${ti}`, trunkGeo, matBark);
        tr.position.set(tx, domeBaseY + 0.26 * S, tz);
        tr.scale.setScalar(ts);
        const ca = makeMesh(`hab_bio_canopy_${ti}`, canopyGeo, matFoliage);
        ca.position.set(tx, domeBaseY + (0.26 + 1.52 * ts) * S, tz);
        ca.scale.setScalar(ts);
        animGroup.add(tr, ca);
    }
    trunkGeo.dispose(); canopyGeo.dispose();

    // 5. Geodesic Glass Biosphere Dome & Structural Meridian Ribs
    const domePts = [];
    const domeSteps = 12;
    for (let k = 0; k <= domeSteps; k++) {
        const phi = (k / domeSteps) * (Math.PI * 0.48);
        const rx = Math.max(0.01, Math.cos(phi) * L.rDome);
        const ry = Math.sin(phi) * L.domeH;
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH]);
    const domeGlassGeo = makeLatheProfile(domePts, 24);
    const domeGlass = markNamedPart(makeMesh('hab_biodome_glass', domeGlassGeo, matGlass, false));
    domeGlass.position.set(0, domeBaseY, 0);
    animGroup.add(domeGlass);

    for (let ri = 0; ri < 8; ri++) {
        const ang = ri * (Math.PI * 2 / 8);
        const ribCurve = [];
        for (let s = 0; s <= 7; s++) {
            const phi = (s / 7) * (Math.PI * 0.44);
            const rr = Math.cos(phi) * (L.rDome + 0.14 * S);
            const ry = domeBaseY + Math.sin(phi) * (L.domeH + 0.08 * S);
            ribCurve.push([Math.sin(ang) * rr, ry, Math.cos(ang) * rr]);
        }
        const ribGeo = makeTaperedTube(ribCurve, [0.22 * S, 0.16 * S], 10, 6, { profile: 'rect', aspect: 1.35, capEnds: true });
        animGroup.add(makeMesh(`hab_dome_rib_${ri + 1}`, ribGeo, matFrame));
        ribGeo.dispose();
    }

    for (const [li, phiFrac] of [[1, 0.24], [2, 0.48]]) {
        const phi = phiFrac * Math.PI * 0.5;
        const rLat = Math.cos(phi) * (L.rDome + 0.12 * S);
        const yLat = domeBaseY + Math.sin(phi) * L.domeH;
        const latGeo = new THREE.TorusGeometry(rLat, 0.15 * S, 8, 24);
        latGeo.rotateX(Math.PI * 0.5);
        const latRing = makeMesh(`hab_dome_lat_ring_${li}`, latGeo, matHardware);
        latRing.position.set(0, yLat, 0);
        animGroup.add(latRing);
        latGeo.dispose();
    }

    // 6. Apex Oculus Cupola & Central Telemetry Spire (Reaches 24-34m Landmark Skyline)
    const oculusBaseY = domeBaseY + L.domeH - 0.35 * S;
    const oculusProfile = [
        [0, 0],
        [L.rOculus + 0.35 * S, 0],
        [L.rOculus + 0.35 * S, 0.48 * S],
        [L.rOculus, 0.85 * S],
        [L.rOculus * 0.78, L.oculusH],
        [0, L.oculusH]
    ];
    const oculusCupola = markNamedPart(makeMesh('hab_apex_oculus', bakeConvexEdgeHighlight(makeLatheProfile(oculusProfile, 18)), matHull));
    oculusCupola.position.set(0, oculusBaseY, 0);
    animGroup.add(oculusCupola);

    const spireBaseY = oculusBaseY + L.oculusH - 0.15 * S;
    const spireProfile = [
        [0, 0],
        [L.rSpireBase, 0],
        [L.rSpireBase * 0.82, L.spireH * 0.35],
        [L.rSpireBase * 0.52, L.spireH * 0.72],
        [L.rSpireTop, L.spireH],
        [0, L.spireH]
    ];
    const centralSpire = markNamedPart(makeMesh('hab_central_spire', bakeConvexEdgeHighlight(makeLatheProfile(spireProfile, 14)), matHardware));
    centralSpire.position.set(0, spireBaseY, 0);
    animGroup.add(centralSpire);

    const spireConduitGeo = wrapRibbonOnSurface(
        (_y, t) => (L.rSpireBase * (1 - 0.65 * t)) + 0.08 * S,
        spireBaseY + 0.75 * S, spireBaseY + L.spireH * 0.78,
        { turns: 2.0, samples: 24, thickness: 0.10 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    animGroup.add(makeMesh('hab_spire_conduit', spireConduitGeo, matFrame));
    spireConduitGeo.dispose();

    const obsRingY = spireBaseY + L.spireH * 0.34;
    const obsRingGeo = new THREE.TorusGeometry(1.55 * S, 0.20 * S, 8, 20);
    obsRingGeo.rotateX(Math.PI * 0.5);
    const obsRing = markNamedPart(makeMesh('hab_spire_obs_ring', obsRingGeo, matFrame));
    obsRing.position.set(0, obsRingY, 0);
    animGroup.add(obsRing);
    obsRingGeo.dispose();

    const finPts = [[0, 0], [1.45 * S, 0.45 * S], [1.22 * S, 2.85 * S], [0, 3.60 * S]];
    const finGeo = makeBeveledExtrude(finPts, 0.18 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S });
    for (let fi = 0; fi < 3; fi++) {
        const ang = fi * (Math.PI * 2 / 3) + Math.PI * 0.16;
        const fin = makeMesh(`hab_spire_fin_${fi + 1}`, finGeo, matFrame);
        fin.position.set(0, spireBaseY + L.spireH * 0.14, 0);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const spireTipY = spireBaseY + L.spireH;
    const beaconMesh = markNamedPart(makeMesh('hab_aviation_beacon', new THREE.SphereGeometry(0.42 * S, 12, 8), matGlow, false));
    beaconMesh.position.set(0, spireTipY + 0.24 * S, 0);
    animGroup.add(beaconMesh);

    // 7. Rear Life-Support Cryo Bay & Radiators (-Z for Back-3/4 Polish)
    const rearManifold = markNamedPart(makeMesh('hab_rear_manifold', makeRoundedBox(4.4 * S, 2.8 * S, 2.1 * S, 0.14 * S, 2, 2.5), matFrame));
    rearManifold.position.set(0, ringBaseY + 1.40 * S, -(L.rRing + 0.72 * S));
    animGroup.add(rearManifold);

    const tankGeo = makeSmoothBlob(L.rTank, { wSeg: 12, hSeg: 10, amp: 0.015, scaleX: 1.0, scaleY: 1.05, scaleZ: 1.0 });
    const cradleGeo = makeRoundedBox(1.75 * S, 1.10 * S, 1.75 * S, 0.10 * S, 1, 2.5);
    for (const [ci, sx] of [[1, -1], [2, 1]]) {
        const tx = sx * 2.65 * S;
        const tz = -(L.rRing + 0.92 * S);
        const cr = makeMesh(`hab_cryo_cradle_${ci}`, cradleGeo, matPlinth);
        cr.position.set(tx, ringBaseY + 0.55 * S, tz);
        const tk = markNamedPart(makeMesh(`hab_cryo_tank_${ci}`, tankGeo, matHull));
        tk.position.set(tx, ringBaseY + 1.92 * S, tz);
        animGroup.add(cr, tk);
        makeStrutBetween(
            `hab_coolant_pipe_${ci}`,
            [tx, ringBaseY + 2.45 * S, tz + 0.65 * S],
            [tx * 0.72, ringBaseY + 3.25 * S, -(L.rRing - 0.20 * S)],
            0.18 * S, matHardware, { parent: animGroup, embed: 0.10 * S }
        );
    }
    tankGeo.dispose(); cradleGeo.dispose();

    const radFinGeo = makeRoundedBox(0.14 * S, 2.15 * S, 1.15 * S, 0.03 * S, 1, 2.5);
    for (let rfi = -1; rfi <= 1; rfi++) {
        const rf = makeMesh(`hab_radiator_fin_${rfi + 2}`, radFinGeo, matHardware);
        rf.position.set(rfi * 0.92 * S, ringBaseY + 3.65 * S, -(L.rRing + 1.05 * S));
        animGroup.add(rf);
    }
    radFinGeo.dispose();

    // 8. Optional Asymmetric Deep-Space Comms Dish (+X), Solar Wings (-X) & Perimeter Landing Beacons
    if (hasCommsArrayAndSolar) {
        // Left (+X): Asymmetric Deep-Space Comms Tower & Parabolic Dish
        const commsX = L.rRing + 1.45 * S;
        const commsZ = 0.85 * S;
        const commsSponson = markNamedPart(makeMesh('hab_comms_sponson', makeRoundedBox(2.45 * S, 3.10 * S, 2.65 * S, 0.14 * S, 2, 2.5), matFrame));
        commsSponson.position.set(commsX, ringBaseY + 1.55 * S, commsZ);
        animGroup.add(commsSponson);

        const mastBaseY = ringBaseY + 3.0 * S;
        const mastH = 6.20 * S;
        const commsMast = makeMesh('hab_comms_mast', makeLatheProfile([[0, 0], [0.46 * S, 0], [0.28 * S, mastH], [0, mastH]], 10), matHardware);
        commsMast.position.set(commsX + 0.15 * S, mastBaseY, commsZ);
        animGroup.add(commsMast);

        const dishProfile = [
            [0, 0],
            [0.35 * S, 0.05 * S],
            [L.rDish * 0.62, 0.34 * S],
            [L.rDish, 0.88 * S],
            [L.rDish - 0.14 * S, 0.94 * S],
            [0, 0.18 * S]
        ];
        const dishGeo = makeLatheProfile(dishProfile, 18);
        const dishMesh = markNamedPart(makeMesh('hab_comms_dish', dishGeo, matHull));
        dishMesh.position.set(commsX + 0.15 * S, mastBaseY + mastH - 0.15 * S, commsZ);
        dishMesh.rotation.set(0.58, 0.42, -0.35);
        animGroup.add(dishMesh);

        const feedPos = [commsX + 0.72 * S, mastBaseY + mastH + 1.02 * S, commsZ + 0.68 * S];
        const feedHead = makeMesh('hab_comms_feed_horn', new THREE.SphereGeometry(0.24 * S, 8, 6), matGlow, false);
        feedHead.position.set(feedPos[0], feedPos[1], feedPos[2]);
        animGroup.add(feedHead);
        makeStrutBetween('hab_comms_feed_strut_1', [commsX + 0.15 * S, mastBaseY + mastH, commsZ], feedPos, 0.06 * S, matFrame, { parent: animGroup, embed: 0.08 * S });
        makeStrutBetween('hab_comms_feed_strut_2', [commsX + 0.95 * S, mastBaseY + mastH + 0.25 * S, commsZ - 0.45 * S], feedPos, 0.05 * S, matFrame, { parent: animGroup, embed: 0.08 * S });

        // Right (-X): Twin Cantilevered Solar Wing Arrays
        const solarX = -(L.rRing + 1.25 * S);
        const solarPylon = markNamedPart(makeMesh('hab_solar_pylon', makeRoundedBox(2.15 * S, 3.60 * S, 2.40 * S, 0.14 * S, 2, 2.5), matFrame));
        solarPylon.position.set(solarX, ringBaseY + 1.80 * S, -0.45 * S);
        animGroup.add(solarPylon);

        const matSolarCell = makeCanvasDecal('mat_hab_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14294A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#5FA8E6';
            ctx2d.lineWidth = 4;
            for (let gx = 1; gx < 8; gx++) {
                ctx2d.beginPath(); ctx2d.moveTo((w / 8) * gx, 0); ctx2d.lineTo((w / 8) * gx, h); ctx2d.stroke();
            }
            for (let gy = 1; gy < 4; gy++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 4) * gy); ctx2d.lineTo(w, (h / 4) * gy); ctx2d.stroke();
            }
        }, { width: 512, height: 256, roughness: 0.18, metalness: 0.35, transparent: false });

        const panelGeo = makeRoundedBox(4.85 * S, 0.14 * S, 2.05 * S, 0.04 * S, 1, 2.5);
        for (const [si, dz] of [[1, -1.35 * S], [2, 1.35 * S]]) {
            const py = ringBaseY + 3.25 * S;
            const px = solarX - 2.95 * S;
            const pz = -0.45 * S + dz;
            makeStrutBetween(`hab_solar_boom_${si}`, [solarX, py - 0.10 * S, pz], [px - 1.95 * S, py - 0.10 * S, pz], 0.12 * S, matHardware, { parent: animGroup, embed: 0.12 * S });
            const panel = markNamedPart(makeMesh(`hab_solar_panel_${si}`, panelGeo, matFrame));
            panel.position.set(px, py, pz);
            panel.rotation.x = 0.22;
            animGroup.add(panel);
            mountSurfaceDecal(`hab_solar_cells_${si}`, panel, matSolarCell, [4.55 * S, 1.80 * S], {
                face: '+y', surfaceOffset: 0.016 * S, parent: animGroup
            });
        }
        panelGeo.dispose();

        // 4 Perimeter Plinth Landing Beacons (strictly inside plinth bounds)
        const bPostGeo = makeRoundedBox(0.58 * S, 1.05 * S, 0.58 * S, 0.08 * S, 1, 2.5);
        const bLensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [bi, fx, fz] of [[1, -0.82, 0.82], [2, 0.82, 0.82], [3, -0.82, -0.82], [4, 0.82, -0.82]]) {
            const post = makeMesh(`hab_landing_beacon_${bi}`, bPostGeo, matFrame);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.45 * S, embed: 0.06 * S });
            animGroup.add(post);
            const lens = makeMesh(`hab_landing_lens_${bi}`, bLensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            animGroup.add(lens);
        }
        bPostGeo.dispose(); bLensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthW * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + 0.68 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [L.airlockW * 0.5 + 0.06 * S, ringBaseY + 1.85 * S, airlockZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_hab_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_hab_dome_hull',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, ringBaseY + (L.ringH + L.domeH) * 0.5, 0],
        radius: L.rRing + 0.35 * S,
        height: L.ringH + L.domeH,
        axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hab_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, spireBaseY + L.spireH * 0.5, 0],
        radius: L.rOculus * 0.85,
        height: L.spireH,
        axis: 'y',
        layer: 'architecture'
    });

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