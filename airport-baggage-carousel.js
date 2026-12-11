// Asset: airport_baggage_carousel | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'airport_baggage_carousel',
    name: 'Airport Baggage Carousel',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'conveyor_belt', 'pipe_ports'],
    sceneTags: ['airport', 'baggage', 'carousel', 'conveyor', 'terminal', 'luggage', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'terminal_chrome',
            options: ['terminal_chrome', 'aviation_blue', 'cargo_amber']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        luggageCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasInfeedChute: { type: 'boolean', group: 'structure', default: true },
        hasGuardBumpers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terminal Chrome Claim',
            values: {
                colorway: 'terminal_chrome',
                accentColor: '',
                luggageCount: 3,
                hasInfeedChute: true,
                hasGuardBumpers: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Island Carousel',
            values: {
                colorway: 'aviation_blue',
                accentColor: '',
                luggageCount: 2,
                hasInfeedChute: false,
                hasGuardBumpers: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'International Heavy Claim',
            values: {
                colorway: 'cargo_amber',
                accentColor: '',
                luggageCount: 4,
                hasInfeedChute: true,
                hasGuardBumpers: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Arrivals Active',
            values: {
                colorway: 'terminal_chrome',
                accentColor: '#00E5FF',
                luggageCount: 3,
                hasInfeedChute: true,
                hasGuardBumpers: false,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Terminal Ring',
            values: {
                colorway: 'aviation_blue',
                accentColor: '#FF9E2C',
                luggageCount: 4,
                hasInfeedChute: false,
                hasGuardBumpers: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'airport_check_in_counter',
        'airport_luggage_trolley',
        'airport_security_scanner',
        'airport_boarding_gate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terminal_chrome', 'aviation_blue', 'cargo_amber'], 'terminal_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const luggageCount = clampInt(options.luggageCount, 2, 4, 3);
    const hasInfeedChute = options.hasInfeedChute !== undefined ? Boolean(options.hasInfeedChute) : true;
    const hasGuardBumpers = options.hasGuardBumpers !== undefined ? Boolean(options.hasGuardBumpers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        luggageCount,
        hasInfeedChute,
        hasGuardBumpers,
        nightMode,
        scale: S
    });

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
        terminal_chrome: {
            housing: '#4A5564',
            steel: '#C4CFD9',
            frame: '#2D343E',
            hazard: '#E5A93B',
            belt: '#2B3038',
            lugA: '#2F6FD6',
            lugB: '#C93B4B',
            glow: '#FF9E2C'
        },
        aviation_blue: {
            housing: '#274C77',
            steel: '#D0DBE5',
            frame: '#222A36',
            hazard: '#F2B84B',
            belt: '#282E36',
            lugA: '#E59A38',
            lugB: '#3B8C5A',
            glow: '#00E5FF'
        },
        cargo_amber: {
            housing: '#444B54',
            steel: '#B8C2CC',
            frame: '#252A30',
            hazard: '#D9822B',
            belt: '#272B31',
            lugA: '#C93B4B',
            lugB: '#2F6FD6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terminal_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: 1.56 * S,
        rBeltOuter: 1.48 * S,
        rBeltInner: 0.72 * S,
        rBeltMid: 1.10 * S,
        rIsland: 0.64 * S,
        baseH: 0.24 * S,
        deckY: 0.34 * S,
        beltH: 0.14 * S,
        islandH: 1.56 * S,
        signY: 1.78 * S,
        signW: 1.06 * S,
        signH: 0.44 * S,
        signD: 0.30 * S,
        chuteZ: -1.62 * S,
        chuteW: 0.88 * S,
        chuteH: 1.02 * S,
        chuteD: 0.82 * S,
        luggageCount,
        hasInfeedChute,
        hasGuardBumpers
    });

    const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;
    const metalRough = roleProfile && roleProfile.roughnessLadder ? Math.min(0.26, roleProfile.roughnessLadder.chromePiston + 0.06) : 0.24;

    const matSteel = makeMat('mat_carousel_steel', 'metal_hardware', {
        color: pal.steel, roughness: metalRough, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHousing = makeMat('mat_carousel_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_carousel_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.76
    });
    const matHazard = makeMat('mat_carousel_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.12
    });
    const matRubber = makeMat('mat_carousel_rubber', 'stone_mineral', {
        color: '#22262C', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matBelt = makeMat('mat_carousel_belt', 'stone_mineral', {
        color: pal.belt, roughness: 0.86, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matSlat = makeMat('mat_carousel_slat', 'secondary_trim', {
        color: '#3B424D', roughness: 0.72, metalness: 0.12, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matLugA = makeMat('mat_carousel_lug_a', 'cloth_accent', {
        color: pal.lugA, roughness: 0.36, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matLugB = makeMat('mat_carousel_lug_b', 'cloth_accent', {
        color: pal.lugB, roughness: 0.38, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matLugTrim = makeMat('mat_carousel_lug_trim', 'metal_hardware', {
        color: '#D8DFE8', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matEStop = makeMat('mat_carousel_estop', 'cloth_accent', {
        color: '#D9383A', roughness: 0.34, metalness: 0.08
    });
    const matBeacon = makeMat('mat_carousel_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terminal_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carousel_housing) matByName.mat_carousel_housing.color.set(p.housing);
        if (matByName.mat_carousel_steel) matByName.mat_carousel_steel.color.set(p.steel);
        if (matByName.mat_carousel_frame) matByName.mat_carousel_frame.color.set(p.frame);
        if (matByName.mat_carousel_hazard) matByName.mat_carousel_hazard.color.set(p.hazard);
        if (matByName.mat_carousel_belt) matByName.mat_carousel_belt.color.set(p.belt);
        if (matByName.mat_carousel_lug_a) matByName.mat_carousel_lug_a.color.set(p.lugA);
        if (matByName.mat_carousel_lug_b) matByName.mat_carousel_lug_b.color.set(p.lugB);
        if (matByName.mat_carousel_beacon) {
            matByName.mat_carousel_beacon.color.set(g);
            setDayEmissive(matByName.mat_carousel_beacon, g, 0.32);
            setNightEmissive(matByName.mat_carousel_beacon, g, 1.55);
        }
    });

    // 1. Stationary Floor Plinth & Stainless Bumper Skirt
    const baseSkirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rOuter + 0.04 * S, 0],
        [L.rOuter + 0.04 * S, 0.06 * S],
        [L.rOuter, 0.09 * S],
        [L.rOuter, L.baseH],
        [L.rBeltOuter + 0.02 * S, L.baseH + 0.06 * S],
        [L.rBeltInner - 0.02 * S, L.baseH + 0.06 * S],
        [L.rIsland, L.baseH],
        [0, L.baseH]
    ], 32));
    const baseSkirt = markNamedPart(makeMesh('carousel_base_skirt', baseSkirtGeo, matSteel));
    animGroup.add(baseSkirt);
    baseSkirtGeo.dispose();

    const hazardRingGeo = makeLatheProfile([
        [L.rOuter - 0.01 * S, 0.12 * S],
        [L.rOuter + 0.032 * S, 0.13 * S],
        [L.rOuter + 0.032 * S, 0.20 * S],
        [L.rOuter - 0.01 * S, 0.21 * S],
        [L.rOuter - 0.01 * S, 0.12 * S]
    ], 32);
    const hazardRing = markNamedPart(makeMesh('carousel_hazard_bumper', hazardRingGeo, matHazard));
    animGroup.add(hazardRing);
    hazardRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.055 * S, 0.035 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`carousel_base_bolt_${i + 1}`, boltGeo, matFrame);
        bolt.position.set(Math.cos(ang) * (L.rOuter + 0.015 * S), 0.068 * S, Math.sin(ang) * (L.rOuter + 0.015 * S));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Rotary Conveyor Deck & Balanced Luggage (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckY, 0], {
        role: 'conveyor_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const beltRingGeo = makeLatheProfile([
        [L.rBeltInner, -0.04 * S],
        [L.rBeltOuter, -0.04 * S],
        [L.rBeltOuter, 0.035 * S],
        [L.rBeltInner, 0.095 * S],
        [L.rBeltInner, -0.04 * S]
    ], 36);
    const beltRing = markNamedPart(makeMesh('carousel_conveyor_belt', beltRingGeo, matBelt));
    rotorPivot.add(beltRing);
    beltRingGeo.dispose();

    const slatCount = 18;
    const slatLen = (L.rBeltOuter - L.rBeltInner) * 0.94;
    const slatGeo = makeRoundedBox(slatLen, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.5);
    const beltSlope = Math.atan2(0.06 * S, L.rBeltOuter - L.rBeltInner);
    for (let i = 0; i < slatCount; i++) {
        const ang = (i / slatCount) * Math.PI * 2;
        const slat = makeMesh(`carousel_belt_slat_${i + 1}`, slatGeo, matSlat);
        slat.position.set(Math.cos(ang) * L.rBeltMid, 0.066 * S, Math.sin(ang) * L.rBeltMid);
        slat.rotation.order = 'YXZ';
        slat.rotation.y = -ang;
        slat.rotation.z = -beltSlope;
        rotorPivot.add(slat);
    }
    slatGeo.dispose();

    // Balanced suitcases evenly spaced around rotor_pivot (centroid eccentricity ~ 0%)
    const lugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.46 * S, 0.038 * S, 2, smoothVal));
    const lugStrapGeo = makeRoundedBox(0.338 * S, 0.234 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    const lugHandleGeo = makeTaperedTube(
        [[0, 0, -0.08 * S], [0, 0.055 * S, -0.07 * S], [0, 0.055 * S, 0.07 * S], [0, 0, 0.08 * S]],
        0.016 * S, 10, 6
    );
    const lugTagGeo = makeRoundedBox(0.05 * S, 0.014 * S, 0.09 * S, 0.004 * S, 1, 2.4);

    for (let i = 0; i < L.luggageCount; i++) {
        const ang = (i / L.luggageCount) * Math.PI * 2 + 0.35;
        const lugGroup = makeGroup(`carousel_luggage_${i + 1}`);
        lugGroup.position.set(Math.cos(ang) * L.rBeltMid, 0.165 * S, Math.sin(ang) * L.rBeltMid);
        lugGroup.rotation.order = 'YXZ';
        lugGroup.rotation.y = -ang;
        lugGroup.rotation.z = -beltSlope;

        const bodyMat = i % 2 === 0 ? matLugA : matLugB;
        const lugBody = makeMesh(`carousel_luggage_body_${i + 1}`, lugBodyGeo, bodyMat);
        lugGroup.add(lugBody);

        for (const sz of [-0.11 * S, 0.11 * S]) {
            const strap = makeMesh(`carousel_luggage_strap_${i + 1}_${sz > 0 ? 'f' : 'b'}`, lugStrapGeo, matLugTrim);
            strap.position.set(0, 0, sz);
            lugGroup.add(strap);
        }

        const handle = makeMesh(`carousel_luggage_handle_${i + 1}`, lugHandleGeo, matLugTrim);
        handle.position.set(0, 0.105 * S, 0);
        lugGroup.add(handle);

        const tag = makeMesh(`carousel_luggage_tag_${i + 1}`, lugTagGeo, matHazard);
        tag.position.set(0.04 * S, 0.116 * S, 0.14 * S);
        tag.rotation.y = 0.25;
        lugGroup.add(tag);

        rotorPivot.add(lugGroup);
    }
    lugBodyGeo.dispose();
    lugStrapGeo.dispose();
    lugHandleGeo.dispose();
    lugTagGeo.dispose();

    // 3. Central Island Column & Overhead Flight Info Kiosk
    const islandColGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rIsland, L.baseH - 0.02 * S],
        [L.rIsland, L.baseH + 0.24 * S],
        [L.rIsland * 0.86, L.baseH + 0.32 * S],
        [L.rIsland * 0.62, L.baseH + 0.36 * S],
        [L.rIsland * 0.56, L.islandH],
        [0, L.islandH]
    ], 24));
    const islandCol = markNamedPart(makeMesh('carousel_island_column', islandColGeo, matHousing));
    animGroup.add(islandCol);
    islandColGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rIsland * 0.54, L.baseH + 0.24 * S],
        [L.rIsland + 0.025 * S, L.baseH + 0.24 * S],
        [L.rIsland + 0.025 * S, L.baseH + 0.31 * S],
        [L.rIsland * 0.54, L.baseH + 0.31 * S],
        [L.rIsland * 0.54, L.baseH + 0.24 * S]
    ], 24);
    const islandCollar = makeMesh('carousel_island_collar', collarGeo, matSteel);
    animGroup.add(islandCollar);
    collarGeo.dispose();

    const ventGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.04 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(`carousel_column_vent_${v + 1}`, ventGeo, matFrame);
        vent.position.set(0, 0.88 * S + v * 0.11 * S, -(L.rIsland * 0.57));
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.04 * S, 2, smoothVal));
    const signBox = markNamedPart(makeMesh('carousel_flight_sign_box', signBoxGeo, matFrame));
    signBox.position.set(0, L.signY, 0);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    const signCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.08 * S, 0.065 * S, L.signD + 0.06 * S, 0.02 * S, 2, 2.5));
    const signCap = makeMesh('carousel_flight_sign_cap', signCapGeo, matSteel);
    signCap.position.set(0, L.signY + L.signH * 0.5 + 0.025 * S, 0);
    animGroup.add(signCap);
    signCapGeo.dispose();

    const matFlightScreen = makeCanvasDecal('mat_carousel_flight_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#334155';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);

        ctx2d.fillStyle = '#F2B84B';
        ctx2d.fillRect(18, 18, 130, h - 36);
        ctx2d.fillStyle = '#0E1520';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', 83, h * 0.54, 118);

        ctx2d.textAlign = 'left';
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BAGGAGE CLAIM', 168, 62, w - 190);
        ctx2d.fillStyle = '#38BDF8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('FLT AK-712  SIN', 168, 134, w - 190);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('ON BELT  ●  ACTIVE', 168, 202, w - 190);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.16,
        metalness: 0.08,
        dayEmissive: '#38BDF8',
        dayEmissiveIntensity: 0.35,
        nightEmissive: '#38BDF8',
        nightEmissiveIntensity: 1.15
    });

    mountSurfaceDecal('carousel_flight_screen_front', signBox, matFlightScreen, [L.signW * 0.88, L.signH * 0.78], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('carousel_flight_screen_back', signBox, matFlightScreen, [L.signW * 0.88, L.signH * 0.78], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]
    ], 14);
    const beaconBase = makeMesh('carousel_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0, L.signY + L.signH * 0.5 + 0.055 * S, 0);
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.078 * S, 0.08 * S], [0.062 * S, 0.13 * S], [0, 0.15 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('carousel_status_beacon', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0, L.signY + L.signH * 0.5 + 0.13 * S, 0);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // 4. Asymmetric Side Emergency Stop & Control Console (-X side, clear of belt sweep)
    const consoleBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.28 * S, 0.025 * S, 2, 2.5));
    const consoleBox = markNamedPart(makeMesh('carousel_control_console', consoleBoxGeo, matHousing));
    consoleBox.position.set(-(L.rOuter + 0.11 * S), 0.17 * S, 0.22 * S);
    animGroup.add(consoleBox);
    consoleBoxGeo.dispose();

    const estopCollarGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0, 0.03 * S]], 12);
    const estopCollar = makeMesh('carousel_estop_collar', estopCollarGeo, matHazard);
    estopCollar.position.set(-(L.rOuter + 0.11 * S), 0.335 * S, 0.22 * S);
    const estopBtnGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.035 * S], [0, 0.045 * S]], 12);
    const estopBtn = makeMesh('carousel_estop_button', estopBtnGeo, matEStop);
    estopBtn.position.set(-(L.rOuter + 0.11 * S), 0.362 * S, 0.22 * S);
    animGroup.add(estopCollar, estopBtn);
    estopCollarGeo.dispose();
    estopBtnGeo.dispose();

    const matConsoleDecal = makeCanvasDecal('mat_carousel_console_panel', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(12, 12, w - 24, 52);
        ctx2d.fillStyle = '#141820';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('E-STOP', w * 0.5, 48, w - 36);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.beginPath(); ctx2d.arc(w * 0.32, h * 0.62, 24, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#F87171';
        ctx2d.beginPath(); ctx2d.arc(w * 0.68, h * 0.62, 24, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, transparent: false, roughness: 0.24, metalness: 0.10 });
    mountSurfaceDecal('carousel_console_decal', consoleBox, matConsoleDecal, [0.22 * S, 0.24 * S], {
        face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Optional Rear Baggage Infeed Chute Tunnel (outside 360-deg rotor sweep)
    let chuteGroup = null;
    if (L.hasInfeedChute) {
        chuteGroup = makeGroup('carousel_infeed_chute_group');
        const chuteCenterZ = L.chuteZ - L.chuteD * 0.5;

        const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.chuteH, L.chuteD, 0.022 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const wall = makeMesh(`carousel_chute_wall_${sgn > 0 ? 'l' : 'r'}`, wallGeo, matHousing);
            wall.position.set(sgn * (L.chuteW * 0.5 - 0.055 * S), L.chuteH * 0.5, chuteCenterZ);
            chuteGroup.add(wall);
        }
        wallGeo.dispose();

        const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW + 0.06 * S, 0.14 * S, L.chuteD + 0.08 * S, 0.028 * S, 2, 2.5));
        const chuteRoof = markNamedPart(makeMesh('carousel_chute_roof', roofGeo, matSteel));
        chuteRoof.position.set(0, L.chuteH + 0.05 * S, chuteCenterZ);
        chuteGroup.add(chuteRoof);
        roofGeo.dispose();

        const backPlateGeo = makeRoundedBox(L.chuteW - 0.16 * S, L.chuteH - 0.06 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        const backPlate = makeMesh('carousel_chute_backplate', backPlateGeo, matFrame);
        backPlate.position.set(0, L.chuteH * 0.5, chuteCenterZ - L.chuteD * 0.5 + 0.04 * S);
        chuteGroup.add(backPlate);
        backPlateGeo.dispose();

        const slideDeckGeo = makeRoundedBox(L.chuteW - 0.20 * S, 0.08 * S, L.chuteD + 0.16 * S, 0.016 * S, 1, 2.5);
        const slideDeck = makeMesh('carousel_chute_slide', slideDeckGeo, matSteel);
        slideDeck.position.set(0, L.deckY + 0.04 * S, chuteCenterZ + 0.04 * S);
        slideDeck.rotation.x = 0.16;
        chuteGroup.add(slideDeck);
        slideDeckGeo.dispose();

        const flapGeo = makeRoundedBox(0.11 * S, 0.52 * S, 0.018 * S, 0.004 * S, 1, 2.4);
        for (let f = 0; f < 5; f++) {
            const fx = (-2 + f) * 0.132 * S;
            const flap = makeMesh(`carousel_curtain_flap_${f + 1}`, flapGeo, matRubber);
            flap.position.set(fx, L.chuteH - 0.27 * S, L.chuteZ - 0.03 * S);
            flap.rotation.x = -0.05;
            chuteGroup.add(flap);
        }
        flapGeo.dispose();

        const matChuteStripe = makeCanvasDecal('mat_carousel_chute_hazard', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E5A93B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1A1F26';
            for (let x = -h; x < w + h; x += 64) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, 0);
                ctx2d.lineTo(x + 32, 0);
                ctx2d.lineTo(x - 16, h);
                ctx2d.lineTo(x - 48, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }, { width: 512, height: 128, transparent: false, roughness: 0.45, metalness: 0.08 });
        mountSurfaceDecal('carousel_chute_hazard_stripe', chuteRoof, matChuteStripe, [L.chuteW * 0.92, 0.10 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: chuteGroup
        });

        animGroup.add(chuteGroup);
    }

    // 6. Optional Perimeter Stainless Guard Bumpers
    if (L.hasGuardBumpers) {
        const postGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.042 * S, 0.06 * S],
            [0.042 * S, 0.46 * S], [0.052 * S, 0.50 * S], [0, 0.52 * S]
        ], 12);
        const bumperAngles = [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.22, -Math.PI * 0.78];
        const rPost = L.rOuter + 0.20 * S;
        for (let i = 0; i < bumperAngles.length; i++) {
            const ang = bumperAngles[i];
            const post = makeMesh(`carousel_guard_bumper_${i + 1}`, postGeo, matSteel);
            post.position.set(Math.cos(ang) * rPost, 0, Math.sin(ang) * rPost);
            animGroup.add(post);
        }
        postGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.deckY + 0.04 * S, L.chuteZ - (L.hasInfeedChute ? L.chuteD : 0)], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.rOuter + 0.04 * S, L.deckY, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.9;
        addSocket(`cargo_slot_${i + 1}`, rotorPivot, [Math.cos(ang) * L.rBeltMid, 0.08 * S, Math.sin(ang) * L.rBeltMid], [0, -ang, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(baseSkirt, { name: 'col_carousel_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([islandCol, signBox], { name: 'col_carousel_island', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (chuteGroup) {
        addAutoCollider(chuteGroup, { name: 'col_carousel_chute', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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