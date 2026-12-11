// Asset: space_cupola_observation_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// ISS-inspired 6-pane panoramic orbital cupola observation pod with articulated micrometeoroid shutters,
// hinged zenith hatch, concentric Y-axis star-tracker scanner collar, umbilical pipe ports, and EVA kit.

export const meta = {
    id: 'space_cupola_observation_pod',
    name: 'Space Cupola Observation Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'openable_shutters', 'observation_pod'],
    sceneTags: ['cupola', 'observation_pod', 'space_station', 'orbital', 'dome', 'scifi', 'space_pack'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        shutterOpen: { type: 'number', group: 'state', default: 0.72, min: 0.0, max: 1.0, step: 0.05 },
        hasEvaKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Panoramic',
            values: { colorway: 'orbital_white', accentColor: '', domeHeightRatio: 1.0, shutterOpen: 0.72, hasEvaKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Docking Pod',
            values: { colorway: 'titanium_slate', accentColor: '', domeHeightRatio: 0.85, shutterOpen: 0.15, hasEvaKit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Tall Observatory',
            values: { colorway: 'deep_space_gold', accentColor: '', domeHeightRatio: 1.2, shutterOpen: 0.95, hasEvaKit: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Orbital Eclipse Night Ops',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', domeHeightRatio: 1.05, shutterOpen: 0.85, hasEvaKit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Storm-Sealed Armored Dome',
            values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', domeHeightRatio: 0.95, shutterOpen: 0.0, hasEvaKit: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['space_orbital_airlock_module', 'space_solar_truss_array', 'space_eva_workstation_arm', 'space_docking_node_hub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeightRatio = clamp(options.domeHeightRatio, 0.85, 1.2, 1.0);
    const shutterOpen = clamp(options.shutterOpen, 0.0, 1.0, 0.72);
    const hasEvaKit = options.hasEvaKit !== undefined ? Boolean(options.hasEvaKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, domeHeightRatio, shutterOpen, hasEvaKit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E8EDF2',
            frame: '#9BA6B2',
            shutter: '#5A6470',
            foil: '#D4A24C',
            gasket: '#2B3038',
            cabin: '#232832',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        titanium_slate: {
            hull: '#6B7482',
            frame: '#B8C4D0',
            shutter: '#3A414A',
            foil: '#C98A3A',
            gasket: '#1E2229',
            cabin: '#1B2028',
            glass: '#7CC6E8',
            glow: '#FF9E2C'
        },
        deep_space_gold: {
            hull: '#DCE2E8',
            frame: '#495260',
            shutter: '#C8983C',
            foil: '#E0B44C',
            gasket: '#242830',
            cabin: '#1F242E',
            glass: '#96DCF8',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.24 * S;
    const skirtH = 0.36 * S;
    const domeBaseY = baseH + skirtH - 0.02 * S;
    const domeH = 0.92 * S * domeHeightRatio;
    const domeTopY = domeBaseY + domeH;
    const rBase = 1.28 * S;
    const rSkirt = 1.15 * S;
    const rDomeBot = 1.10 * S;
    const rDomeTop = 0.72 * S;
    const cos30 = Math.cos(Math.PI / 6);
    const aBot = rDomeBot * cos30;
    const aTop = rDomeTop * cos30;
    const slopeRad = Math.atan2(aBot - aTop, domeH);
    const slantL = Math.hypot(aBot - aTop, domeH);

    const L = strictLayout({
        S,
        domeHeightRatio,
        shutterOpen,
        hasEvaKit: hasEvaKit ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.45,
        rBase,
        baseH,
        rSkirt,
        skirtH,
        domeBaseY,
        domeH,
        domeTopY,
        rDomeBot,
        rDomeTop,
        aBot,
        aTop,
        slopeRad,
        slantL,
        zenithBezelH: 0.14 * S,
        rZenithOuter: 0.54 * S,
        rZenithInner: 0.42 * S,
        ringY: domeTopY + 0.03 * S,
        rRingInner: 0.58 * S,
        rRingOuter: 0.70 * S,
        portY: baseH + skirtH * 0.48,
        portX: rSkirt + 0.16 * S
    });

    const matHull = makeMat('mat_cupola_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_cupola_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_cupola_rotor', 'metal_hardware', {
        color: pal.frame, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matShutter = makeMat('mat_cupola_shutter', 'secondary_trim', {
        color: pal.shutter, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_cupola_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'cloth_fold'
    });
    const matGasket = makeMat('mat_cupola_gasket', 'stone_mineral', {
        color: pal.gasket, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matCabin = makeMat('mat_cupola_cabin', 'secondary_trim', {
        color: pal.cabin, roughness: 0.74, metalness: 0.06
    });
    const matGlass = makeMat('mat_cupola_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cupola_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cupola_hull) matByName.mat_cupola_hull.color.set(p.hull);
        if (matByName.mat_cupola_frame) matByName.mat_cupola_frame.color.set(p.frame);
        if (matByName.mat_cupola_rotor) matByName.mat_cupola_rotor.color.set(p.frame);
        if (matByName.mat_cupola_shutter) matByName.mat_cupola_shutter.color.set(p.shutter);
        if (matByName.mat_cupola_foil) matByName.mat_cupola_foil.color.set(p.foil);
        if (matByName.mat_cupola_gasket) matByName.mat_cupola_gasket.color.set(p.gasket);
        if (matByName.mat_cupola_cabin) matByName.mat_cupola_cabin.color.set(p.cabin);
        if (matByName.mat_cupola_glass) matByName.mat_cupola_glass.color.set(p.glass);
        if (matByName.mat_cupola_glow) {
            matByName.mat_cupola_glow.color.set(g);
            setDayEmissive(matByName.mat_cupola_glow, g, 0.32);
            setNightEmissive(matByName.mat_cupola_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('cupola_base_assembly');
    animGroup.add(baseGroup);

    const segRadial = lodSeg(24, 14);
    const gasketGeo = makeLatheProfile([
        [0, 0],
        [L.rBase - 0.03 * S, 0],
        [L.rBase, 0.025 * S],
        [L.rBase, 0.08 * S],
        [L.rBase - 0.05 * S, 0.10 * S],
        [0, 0.10 * S]
    ], segRadial);
    const baseGasket = markNamedPart(makeMesh('cupola_docking_gasket', gasketGeo, matGasket));
    baseGroup.add(baseGasket);

    const flangeGeo = makeLatheProfile([
        [0, 0.09 * S],
        [L.rBase - 0.04 * S, 0.09 * S],
        [L.rBase - 0.02 * S, 0.12 * S],
        [L.rBase - 0.02 * S, L.baseH - 0.02 * S],
        [L.rBase - 0.07 * S, L.baseH],
        [0, L.baseH]
    ], segRadial);
    const baseFlange = markNamedPart(makeMesh('cupola_berthing_flange', bakeConvexEdgeHighlight(flangeGeo), matFrame));
    baseGroup.add(baseFlange);

    const latchGeo = makeRoundedBox(0.11 * S, 0.10 * S, 0.13 * S, 0.018 * S, 1, L.smoothness);
    for (let i = 0; i < 12; i++) {
        const ang = (i * Math.PI * 2) / 12 + Math.PI / 12;
        const latch = makeMesh(`cupola_berthing_latch_${i + 1}`, latchGeo, i % 2 === 0 ? matShutter : matFoil);
        latch.position.set(Math.sin(ang) * (L.rBase - 0.04 * S), L.baseH * 0.56, Math.cos(ang) * (L.rBase - 0.04 * S));
        latch.rotation.y = ang;
        baseGroup.add(latch);
    }
    latchGeo.dispose();

    const skirtGeo = makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rSkirt, L.baseH - 0.02 * S],
        [L.rSkirt + 0.02 * S, L.baseH + 0.04 * S],
        [L.rSkirt + 0.02 * S, L.domeBaseY - 0.04 * S],
        [L.rSkirt - 0.03 * S, L.domeBaseY + 0.01 * S],
        [0, L.domeBaseY + 0.01 * S]
    ], segRadial);
    const lowerSkirt = markNamedPart(makeMesh('cupola_pressurized_skirt', bakeConvexEdgeHighlight(skirtGeo), matHull));
    baseGroup.add(lowerSkirt);

    const nameplateMount = markNamedPart(makeMesh(
        'cupola_id_plate_mount',
        makeRoundedBox(0.46 * S, 0.16 * S, 0.08 * S, 0.014 * S, 1, L.smoothness),
        matShutter
    ));
    nameplateMount.position.set(0, L.baseH + L.skirtH * 0.50, L.rSkirt + 0.015 * S);
    baseGroup.add(nameplateMount);

    const matNameDecal = makeCanvasDecal('mat_cupola_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CUPOLA-07', w * 0.5, h * 0.40, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ORBITAL OBS POD', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('cupola_nameplate_decal', nameplateMount, matNameDecal, [0.40 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.18 * S],
        [0.125 * S, 0.18 * S],
        [0.125 * S, 0.21 * S],
        [0, 0.21 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const portMesh = markNamedPart(makeMesh(`cupola_umbilical_port_${tag}`, portFlangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rSkirt - 0.04 * S), L.portY, 0);
        baseGroup.add(portMesh);

        const conduitPts = [
            [sgn * (L.rSkirt + 0.04 * S), L.portY + 0.09 * S, -0.05 * S],
            [sgn * (L.rSkirt + 0.09 * S), L.portY + 0.14 * S, -0.14 * S],
            [sgn * (L.rSkirt - 0.01 * S), L.domeBaseY - 0.04 * S, -0.22 * S]
        ];
        const conduit = makeMesh(`cupola_umbilical_conduit_${tag}`, makeTaperedTube(conduitPts, 0.024 * S, 10, 8), matFoil);
        baseGroup.add(conduit);
    }
    portFlangeGeo.dispose();

    const domeGroup = makeGroup('cupola_dome_assembly');
    animGroup.add(domeGroup);

    const cabinGeo = makeLatheProfile([
        [0, L.domeBaseY - 0.02 * S],
        [L.aBot - 0.16 * S, L.domeBaseY - 0.02 * S],
        [L.aBot - 0.18 * S, L.domeBaseY + 0.16 * S],
        [L.aTop - 0.14 * S, L.domeTopY - 0.14 * S],
        [0, L.domeTopY - 0.14 * S]
    ], 12);
    const cabinCore = markNamedPart(makeMesh('cupola_interior_cabin', cabinGeo, matCabin));
    domeGroup.add(cabinCore);

    const consoleDeck = markNamedPart(makeMesh(
        'cupola_interior_console',
        makeRoundedBox(0.56 * S, 0.24 * S, 0.34 * S, 0.03 * S, 1, L.smoothness),
        matShutter
    ));
    consoleDeck.position.set(0, L.domeBaseY + 0.22 * S, 0.34 * S);
    domeGroup.add(consoleDeck);

    const matHudDecal = makeCanvasDecal('mat_cupola_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#091521';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.55, h * 0.32, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(24, h * 0.55);
        ctx2d.lineTo(w - 24, h * 0.55);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORBIT 408 KM', w * 0.5, 34, w - 32);
    }, { width: 256, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true });
    mountSurfaceDecal('cupola_hud_screen_decal', consoleDeck, matHudDecal, [0.44 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: domeGroup
    });

    const cabinRingGeo = new THREE.TorusGeometry(L.aTop - 0.12 * S, 0.022 * S, 8, 18);
    cabinRingGeo.rotateX(Math.PI * 0.5);
    const cabinRing = makeMesh('cupola_interior_light_ring', cabinRingGeo, matGlow, false);
    cabinRing.position.set(0, L.domeTopY - 0.18 * S, 0);
    domeGroup.add(cabinRing);
    cabinRingGeo.dispose();

    const sillRingGeo = makeLatheProfile([
        [L.rDomeBot - 0.14 * S, L.domeBaseY - 0.03 * S],
        [L.rDomeBot + 0.02 * S, L.domeBaseY - 0.03 * S],
        [L.rDomeBot + 0.04 * S, L.domeBaseY + 0.02 * S],
        [L.rDomeBot + 0.01 * S, L.domeBaseY + 0.08 * S],
        [L.rDomeBot - 0.14 * S, L.domeBaseY + 0.08 * S],
        [L.rDomeBot - 0.14 * S, L.domeBaseY - 0.03 * S]
    ], 6);
    sillRingGeo.rotateY(Math.PI / 6);
    const sillRing = markNamedPart(makeMesh('cupola_sill_ring', bakeConvexEdgeHighlight(sillRingGeo), matFrame));
    domeGroup.add(sillRing);

    const crownRingGeo = makeLatheProfile([
        [L.rDomeTop - 0.12 * S, L.domeTopY - 0.06 * S],
        [L.rDomeTop + 0.02 * S, L.domeTopY - 0.06 * S],
        [L.rDomeTop + 0.04 * S, L.domeTopY - 0.01 * S],
        [L.rDomeTop, L.domeTopY + 0.04 * S],
        [L.rDomeTop - 0.12 * S, L.domeTopY + 0.04 * S],
        [L.rDomeTop - 0.12 * S, L.domeTopY - 0.06 * S]
    ], 6);
    crownRingGeo.rotateY(Math.PI / 6);
    const crownRing = markNamedPart(makeMesh('cupola_crown_ring', bakeConvexEdgeHighlight(crownRingGeo), matFrame));
    domeGroup.add(crownRing);

    for (let i = 0; i < 6; i++) {
        const cornerAng = i * (Math.PI / 3) + Math.PI / 6;
        const pBot = [Math.sin(cornerAng) * (L.rDomeBot - 0.02 * S), L.domeBaseY + 0.01 * S, Math.cos(cornerAng) * (L.rDomeBot - 0.02 * S)];
        const pTop = [Math.sin(cornerAng) * (L.rDomeTop - 0.02 * S), L.domeTopY - 0.01 * S, Math.cos(cornerAng) * (L.rDomeTop - 0.02 * S)];
        makeStrutBetween(`cupola_mullion_rib_${i + 1}`, pBot, pTop, [0.068 * S, 0.056 * S], matHull, {
            embed: 0.03 * S, radialSeg: 8, parent: domeGroup
        });
    }

    const wBotWin = L.rDomeBot * 0.72;
    const wTopWin = L.rDomeTop * 0.68;
    const hWin = L.slantL * 0.78;
    const glassPts = [
        [-wBotWin * 0.5, -hWin * 0.5],
        [wBotWin * 0.5, -hWin * 0.5],
        [wTopWin * 0.5, hWin * 0.5],
        [-wTopWin * 0.5, hWin * 0.5]
    ];
    const glassGeo = makeBeveledExtrude(glassPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.03 * S });

    const frameOuterPts = [
        [-(wBotWin * 0.5 + 0.065 * S), -(hWin * 0.5 + 0.055 * S)],
        [wBotWin * 0.5 + 0.065 * S, -(hWin * 0.5 + 0.055 * S)],
        [wTopWin * 0.5 + 0.055 * S, hWin * 0.5 + 0.055 * S],
        [-(wTopWin * 0.5 + 0.055 * S), hWin * 0.5 + 0.055 * S]
    ];
    const frameHolePts = [
        [-(wBotWin * 0.48), -(hWin * 0.46)],
        [-(wTopWin * 0.48), hWin * 0.46],
        [wTopWin * 0.48, hWin * 0.46],
        [wBotWin * 0.48, -(hWin * 0.46)]
    ];
    const winFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuterPts, 0.075 * S, 0.012 * S, {
        axis: 'z', bevelSegments: 1, cornerRadius: 0.04 * S, holes: [frameHolePts]
    }));

    const shutterPts = [
        [-(wBotWin * 0.5 + 0.03 * S), 0.02 * S],
        [wBotWin * 0.5 + 0.03 * S, 0.02 * S],
        [wTopWin * 0.5 + 0.02 * S, hWin + 0.04 * S],
        [-(wTopWin * 0.5 + 0.02 * S), hWin + 0.04 * S]
    ];
    const shutterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shutterPts, 0.042 * S, 0.010 * S, {
        axis: 'z', bevelSegments: 1, cornerRadius: 0.03 * S
    }));
    const knuckleGeo = makeRoundedBox(0.075 * S, 0.055 * S, 0.075 * S, 0.012 * S, 1, L.smoothness);
    const ribBarGeo = makeRoundedBox(wTopWin * 0.72, 0.032 * S, 0.028 * S, 0.008 * S, 1, L.smoothness);

    const openAngleRad = -L.slopeRad + L.shutterOpen * (L.slopeRad + 1.18);
    for (let i = 0; i < 6; i++) {
        const theta = i * (Math.PI / 3);
        const faceGroup = makeGroup(`cupola_window_bay_${i + 1}`);
        faceGroup.position.set(
            Math.sin(theta) * ((L.aBot + L.aTop) * 0.5),
            L.domeBaseY + L.domeH * 0.5,
            Math.cos(theta) * ((L.aBot + L.aTop) * 0.5)
        );
        faceGroup.rotation.order = 'YXZ';
        faceGroup.rotation.y = theta;
        faceGroup.rotation.x = -L.slopeRad;
        domeGroup.add(faceGroup);

        const winFrame = makeMesh(`cupola_window_frame_${i + 1}`, winFrameGeo, matFrame);
        if (i === 0) markNamedPart(winFrame);
        faceGroup.add(winFrame);

        const winGlass = makeMesh(`cupola_window_glass_${i + 1}`, glassGeo, matGlass, false);
        winGlass.position.z = -0.012 * S;
        if (i === 0) markNamedPart(winGlass);
        faceGroup.add(winGlass);

        const hingeMount = makeGroup(`cupola_shutter_mount_${i + 1}`);
        hingeMount.position.set(
            Math.sin(theta) * (L.aBot + 0.038 * S),
            L.domeBaseY + 0.045 * S,
            Math.cos(theta) * (L.aBot + 0.038 * S)
        );
        hingeMount.rotation.y = theta;
        domeGroup.add(hingeMount);

        for (const sx of [-1, 1]) {
            const knuckle = makeMesh(`cupola_shutter_hinge_${i + 1}_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matFrame);
            knuckle.position.set(sx * (wBotWin * 0.34), 0, -0.018 * S);
            hingeMount.add(knuckle);
        }

        const shutterPivot = mountPivotAtLocal(`shutter_${i + 1}_pivot`, hingeMount, [0, 0, 0], {
            role: 'shutter_hinge', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-30, 95] }, defaultOpenRatio: L.shutterOpen
        });
        if (i === 0) markNamedPart(shutterPivot);

        const shutterOffset = makeOffsetGroup(shutterPivot, `shutter_${i + 1}_offset`, { rot: [openAngleRad, 0, 0] });
        const shutterPanel = makeMesh(`cupola_shutter_panel_${i + 1}`, shutterGeo, matShutter);
        shutterPanel.position.z = 0.015 * S;
        shutterOffset.add(shutterPanel);

        const stiffener = makeMesh(`cupola_shutter_rib_${i + 1}`, ribBarGeo, matHull);
        stiffener.position.set(0, hWin * 0.52, 0.042 * S);
        shutterOffset.add(stiffener);
    }
    glassGeo.dispose();
    winFrameGeo.dispose();
    shutterGeo.dispose();
    knuckleGeo.dispose();
    ribBarGeo.dispose();

    const zenithBezelGeo = makeLatheProfile([
        [L.rZenithInner, L.domeTopY - 0.02 * S],
        [L.rZenithOuter, L.domeTopY - 0.02 * S],
        [L.rZenithOuter + 0.02 * S, L.domeTopY + 0.04 * S],
        [L.rZenithOuter - 0.02 * S, L.domeTopY + L.zenithBezelH],
        [L.rZenithInner, L.domeTopY + L.zenithBezelH],
        [L.rZenithInner, L.domeTopY - 0.02 * S]
    ], segRadial);
    const zenithBezel = markNamedPart(makeMesh('cupola_zenith_bezel', bakeConvexEdgeHighlight(zenithBezelGeo), matHull));
    domeGroup.add(zenithBezel);

    const zenithGlassGeo = makeLatheProfile([
        [0, L.domeTopY + 0.06 * S],
        [L.rZenithInner + 0.02 * S, L.domeTopY + 0.06 * S],
        [L.rZenithInner + 0.02 * S, L.domeTopY + 0.10 * S],
        [L.rZenithInner * 0.60, L.domeTopY + 0.135 * S],
        [0, L.domeTopY + 0.145 * S]
    ], segRadial);
    const zenithGlass = markNamedPart(makeMesh('cupola_zenith_glass', zenithGlassGeo, matGlass, false));
    domeGroup.add(zenithGlass);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', domeGroup, [0, L.domeTopY + L.zenithBezelH + 0.015 * S, -(L.rZenithOuter - 0.03 * S)], {
        role: 'zenith_shutter', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: L.shutterOpen
    }));
    const lidHingeBlock = makeMesh('cupola_zenith_lid_hinge', makeRoundedBox(0.22 * S, 0.065 * S, 0.09 * S, 0.014 * S, 1, L.smoothness), matFrame);
    lidHingeBlock.position.set(0, -0.015 * S, 0);
    domeGroup.add(lidHingeBlock);
    lidHingeBlock.position.add(lidPivot.position);

    const lidOffset = makeOffsetGroup(lidPivot, 'zenith_lid_offset', { rot: [-L.shutterOpen * 1.62, 0, 0] });
    const lidDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rZenithOuter - 0.02 * S, 0],
        [L.rZenithOuter - 0.01 * S, 0.035 * S],
        [L.rZenithOuter - 0.07 * S, 0.065 * S],
        [0, 0.072 * S]
    ], segRadial);
    const lidDisc = markNamedPart(makeMesh('cupola_zenith_shutter_lid', bakeConvexEdgeHighlight(lidDiscGeo), matShutter));
    lidDisc.position.set(0, 0.006 * S, L.rZenithOuter - 0.03 * S);
    lidOffset.add(lidDisc);

    const lidHandle = makeMesh('cupola_zenith_lid_handle', makeRoundedBox(0.22 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, L.smoothness), matFoil);
    lidHandle.position.set(0, 0.076 * S, L.rZenithOuter + 0.24 * S);
    lidOffset.add(lidHandle);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', domeGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = makeLatheProfile([
        [L.rRingInner, -0.032 * S],
        [L.rRingOuter, -0.032 * S],
        [L.rRingOuter + 0.015 * S, 0],
        [L.rRingOuter - 0.01 * S, 0.036 * S],
        [L.rRingInner, 0.036 * S],
        [L.rRingInner, -0.032 * S]
    ], segRadial);
    const rotorRing = markNamedPart(makeMesh('cupola_star_tracker_ring', bakeConvexEdgeHighlight(rotorRingGeo), matRotor));
    ringOuterPivot.add(rotorRing);

    const podGeo = makeRoundedBox(0.14 * S, 0.09 * S, 0.16 * S, 0.02 * S, 1, L.smoothness);
    const lensGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`cupola_optical_sensor_${tag}`, podGeo, matShutter);
        pod.position.set(sgn * (L.rRingOuter + 0.02 * S), 0.015 * S, 0);
        ringOuterPivot.add(pod);

        const lens = makeMesh(`cupola_optical_lens_${tag}`, lensGeo, matGlow, false);
        lens.position.set(sgn * (L.rRingOuter + 0.08 * S), 0.015 * S, 0.02 * S);
        ringOuterPivot.add(lens);
    }
    podGeo.dispose();
    lensGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const beacon = makeMesh(`cupola_nav_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matGlow, false);
        beacon.position.set(sgn * (L.rSkirt + 0.02 * S), L.domeBaseY - 0.06 * S, 0.36 * S);
        baseGroup.add(beacon);
    }
    beaconGeo.dispose();

    if (hasEvaKit) {
        const evaGroup = makeGroup('cupola_eva_kit');
        animGroup.add(evaGroup);

        const grapplePlateGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.14 * S, 0.045 * S],
            [0.11 * S, 0.055 * S],
            [0, 0.055 * S]
        ], 16);
        grapplePlateGeo.rotateX(Math.PI * 0.5);
        const grapplePlate = markNamedPart(makeMesh('cupola_eva_grapple_plate', grapplePlateGeo, matFrame));
        const grapAng = Math.PI * 0.72;
        grapplePlate.position.set(Math.sin(grapAng) * (L.rSkirt + 0.01 * S), L.portY, Math.cos(grapAng) * (L.rSkirt + 0.01 * S));
        grapplePlate.rotation.y = grapAng;
        evaGroup.add(grapplePlate);

        const grapplePin = makeMesh('cupola_eva_grapple_pin', makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.14 * S], [0.042 * S, 0.16 * S], [0, 0.175 * S]
        ], 10), matFoil);
        grapplePin.rotation.x = Math.PI * 0.5;
        grapplePin.position.set(0, 0, 0.035 * S);
        grapplePlate.add(grapplePin);

        const matTargetDecal = makeCanvasDecal('mat_cupola_grapple_target', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2F5F8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E242E';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, 24); ctx2d.lineTo(w * 0.5, h - 24);
            ctx2d.moveTo(24, h * 0.5); ctx2d.lineTo(w - 24, h * 0.5);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true });
        mountSurfaceDecal('cupola_grapple_target_decal', grapplePlate, matTargetDecal, [0.20 * S, 0.20 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: grapplePlate
        });

        const dishAng = -Math.PI * 0.72;
        const dishAnchor = [Math.sin(dishAng) * (L.rSkirt - 0.02 * S), L.portY, Math.cos(dishAng) * (L.rSkirt - 0.02 * S)];
        const dishTip = [Math.sin(dishAng) * (L.rSkirt + 0.26 * S), L.portY + 0.10 * S, Math.cos(dishAng) * (L.rSkirt + 0.26 * S)];
        makeStrutBetween('cupola_comm_mast', dishAnchor, dishTip, [0.034 * S, 0.026 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: evaGroup });

        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.08 * S, 0.015 * S],
            [0.18 * S, 0.055 * S],
            [0.22 * S, 0.095 * S],
            [0.205 * S, 0.105 * S],
            [0.06 * S, 0.035 * S],
            [0, 0.025 * S]
        ], 16);
        const commDish = markNamedPart(makeMesh('cupola_sband_comm_dish', dishGeo, matHull));
        commDish.position.set(dishTip[0], dishTip[1], dishTip[2]);
        commDish.rotation.order = 'YXZ';
        commDish.rotation.y = dishAng;
        commDish.rotation.x = Math.PI * 0.42;
        evaGroup.add(commDish);

        const radBox = markNamedPart(makeMesh(
            'cupola_thermal_radiator_bay',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 0.12 * S, 0.018 * S, 1, L.smoothness)),
            matShutter
        ));
        radBox.position.set(0, L.portY, -(L.rSkirt + 0.02 * S));
        evaGroup.add(radBox);

        const finGeo = makeRoundedBox(0.46 * S, 0.018 * S, 0.045 * S, 0.005 * S, 1, L.smoothness);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`cupola_radiator_fin_${f + 1}`, finGeo, matFoil);
            fin.position.set(0, L.portY - 0.065 * S + f * 0.044 * S, -(L.rSkirt + 0.085 * S));
            evaGroup.add(fin);
        }
        finGeo.dispose();

        for (const railAng of [Math.PI * 0.5, -Math.PI * 0.5, Math.PI * 0.833, -Math.PI * 0.833]) {
            const p0 = [Math.sin(railAng) * (L.rDomeBot + 0.02 * S), L.domeBaseY + 0.14 * S, Math.cos(railAng) * (L.rDomeBot + 0.02 * S)];
            const p1 = [Math.sin(railAng) * (L.rDomeBot + 0.09 * S), L.domeBaseY + 0.18 * S, Math.cos(railAng) * (L.rDomeBot + 0.09 * S)];
            const p2 = [Math.sin(railAng) * (L.rDomeTop + 0.11 * S), L.domeTopY - 0.16 * S, Math.cos(railAng) * (L.rDomeTop + 0.11 * S)];
            const p3 = [Math.sin(railAng) * (L.rDomeTop + 0.01 * S), L.domeTopY - 0.12 * S, Math.cos(railAng) * (L.rDomeTop + 0.01 * S)];
            const rail = makeMesh(`cupola_eva_handrail_${Math.round((railAng + Math.PI) * 10)}`, makeTaperedTube([p0, p1, p2, p3], 0.018 * S, 12, 8), matFoil);
            evaGroup.add(rail);
        }
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.baseH + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });

    addAutoCollider(baseGroup, { name: 'col_cupola_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(domeGroup, { name: 'col_cupola_dome', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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