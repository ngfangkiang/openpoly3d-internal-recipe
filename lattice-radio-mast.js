// Asset: lattice_radio_mast | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 27m ICAO steel lattice broadcast mast, asymmetric comms shelter, microwave dishes & aviation beacon.
export const meta = {
    id: 'lattice_radio_mast',
    name: 'Lattice Radio Mast',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'telecom_relay'],
    sceneTags: ['landmark', 'tower', 'radio', 'mast', 'lattice', 'telecom', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_red_white', options: ['aviation_red_white', 'galvanized_steel', 'industrial_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasDishArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aviation Broadcast Mast', values: { colorway: 'aviation_red_white', accentColor: '', spireRatio: 1.0, tierSegments: 5, hasDishArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Utility Relay Tower', values: { colorway: 'galvanized_steel', accentColor: '', spireRatio: 0.85, tierSegments: 4, hasDishArray: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Telecom Spire', values: { colorway: 'aviation_red_white', accentColor: '', spireRatio: 1.15, tierSegments: 6, hasDishArray: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Aviation Beacon', values: { colorway: 'galvanized_steel', accentColor: '#FF3B30', spireRatio: 1.05, tierSegments: 5, hasDishArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Warning Mast', values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 5, hasDishArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_transformer_substation', 'rooftop_satellite_array', 'telecom_utility_van', 'emergency_broadcast_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_red_white', 'galvanized_steel', 'industrial_yellow'], 'aviation_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 4, 6, 5);
    const hasDishArray = options.hasDishArray !== undefined ? Boolean(options.hasDishArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasDishArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_red_white: { primary: '#C93B4B', secondary: '#E8EEF2', steel: '#B8C4D0', dark: '#3A414A', concrete: '#7A828E', radome: '#F2F5F8', beacon: '#FF3B30', lamp: '#FF9E2C' },
        galvanized_steel: { primary: '#8F9CA8', secondary: '#B8C4D0', steel: '#C2CDD8', dark: '#353C45', concrete: '#6F7782', radome: '#E4EAEF', beacon: '#00E5FF', lamp: '#8FD3F4' },
        industrial_yellow: { primary: '#D4A24C', secondary: '#3A414A', steel: '#A8B4C0', dark: '#2E333B', concrete: '#787E86', radome: '#EDE9DF', beacon: '#FF9E2C', lamp: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_red_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        tierSegments,
        slabW: 8.6 * S,
        slabH: 0.44 * S,
        plinthW: 7.5 * S,
        plinthH: 0.72 * S,
        plinthTopY: 1.12 * S,
        footingW: 0.92 * S,
        footingH: 0.72 * S,
        baseHalfW: 2.65 * S,
        topHalfW: 0.62 * S,
        towerBaseY: 1.76 * S,
        towerH: 18.8 * S * spireRatio,
        towerTopY: 1.76 * S + 18.8 * S * spireRatio,
        spireH: 6.8 * S * spireRatio,
        shelterW: 2.65 * S,
        shelterH: 2.35 * S,
        shelterD: 2.35 * S,
        shelterX: 0.58 * S,
        shelterZ: 0.62 * S,
        rLegBase: 0.175 * S,
        rLegTop: 0.095 * S,
        rGirtBase: 0.092 * S,
        rGirtTop: 0.058 * S,
        rBraceBase: 0.068 * S,
        rBraceTop: 0.044 * S
    });

    const evalHalfW = (t) => L.topHalfW + (L.baseHalfW - L.topHalfW) * Math.pow(1 - t, 1.38);

    const matConcrete = makeMat('mat_mast_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_mast_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_mast_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_mast_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_mast_dark_iron', 'metal_hardware', {
        color: pal.dark, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.68
    });
    const matRadome = makeMat('mat_mast_radome', 'secondary_trim', {
        color: pal.radome, roughness: 0.36, metalness: 0.04
    });
    const matBeacon = makeMat('mat_mast_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matLamp = makeMat('mat_mast_worklight', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_red_white;
        const bHex = rHex(applied.accentColor, p.beacon);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_mast_primary) matByName.mat_mast_primary.color.set(p.primary);
        if (matByName.mat_mast_secondary) matByName.mat_mast_secondary.color.set(p.secondary);
        if (matByName.mat_mast_steel) matByName.mat_mast_steel.color.set(p.steel);
        if (matByName.mat_mast_dark_iron) matByName.mat_mast_dark_iron.color.set(p.dark);
        if (matByName.mat_mast_concrete) matByName.mat_mast_concrete.color.set(p.concrete);
        if (matByName.mat_mast_radome) matByName.mat_mast_radome.color.set(p.radome);
        if (matByName.mat_mast_beacon) {
            matByName.mat_mast_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_mast_beacon, bHex, 0.45);
            setNightEmissive(matByName.mat_mast_beacon, bHex, 1.85);
        }
        if (matByName.mat_mast_worklight) {
            matByName.mat_mast_worklight.color.set(lHex);
            setDayEmissive(matByName.mat_mast_worklight, lHex, 0.22);
            setNightEmissive(matByName.mat_mast_worklight, lHex, 1.45);
        }
    });

    // 1. Concrete Foundation Plinth, Corner Footings & Safety Bollards
    const baseSlab = markNamedPart(makeMesh(
        'mast_foundation_slab',
        makeRoundedBox(L.slabW, L.slabH, L.slabW, 0.10 * S, 2, 2.4),
        matDarkIron
    ));
    baseSlab.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(baseSlab);

    const plinth = markNamedPart(makeMesh(
        'mast_concrete_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.12 * S, 2, 2.4, 0.96),
        matConcrete
    ));
    plinth.position.set(0, L.slabH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const footingGeo = makeRoundedBox(L.footingW, L.footingH, L.footingW, 0.08 * S, 1, 2.4, 0.84);
    const anchorPlateGeo = makeRoundedBox(L.footingW * 0.78, 0.12 * S, L.footingW * 0.78, 0.03 * S, 1, 2.4);
    const boltGeo = new THREE.CylinderGeometry(0.045 * S, 0.045 * S, 0.14 * S, 6);
    const bollardGeo = makeRoundedBox(0.28 * S, 0.88 * S, 0.28 * S, 0.05 * S, 1, 2.4);
    const bollardCapGeo = makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.03 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.baseHalfW;
            const fz = sz * L.baseHalfW;

            const footing = makeMesh(`mast_pier_footing_${tag}`, footingGeo, matConcrete);
            footing.position.set(fx, L.plinthTopY + L.footingH * 0.5 - 0.04 * S, fz);
            animGroup.add(footing);

            const plate = makeMesh(`mast_anchor_plate_${tag}`, anchorPlateGeo, matDarkIron);
            plate.position.set(fx, L.towerBaseY + 0.02 * S, fz);
            animGroup.add(plate);

            const bolt = makeMesh(`mast_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(fx + sx * 0.22 * S, L.towerBaseY + 0.08 * S, fz + sz * 0.22 * S);
            animGroup.add(bolt);

            const bol = makeMesh(`mast_plinth_bollard_${tag}`, bollardGeo, matPrimary);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.86, zRatio: sz * 0.86, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(bol);

            const bCap = makeMesh(`mast_bollard_cap_${tag}`, bollardCapGeo, matSecondary);
            bCap.position.set(bol.position.x, bol.position.y + 0.46 * S, bol.position.z);
            animGroup.add(bCap);
        }
    }
    footingGeo.dispose(); anchorPlateGeo.dispose(); boltGeo.dispose(); bollardGeo.dispose(); bollardCapGeo.dispose();

    // 2. Hero Asymmetry: Base Communications Shelter, Recessed Entry Door, HVAC & 512px RF Signage
    const shelter = markNamedPart(makeMesh(
        'mast_comms_shelter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW, L.shelterH, L.shelterD, 0.10 * S, 2, 2.45)),
        matSecondary
    ));
    shelter.position.set(L.shelterX, L.plinthTopY + L.shelterH * 0.5 - 0.04 * S, L.shelterZ);
    animGroup.add(shelter);

    const shelterRoof = markNamedPart(makeMesh(
        'mast_shelter_roof',
        makeRoundedBox(L.shelterW + 0.24 * S, 0.20 * S, L.shelterD + 0.24 * S, 0.06 * S, 1, 2.4),
        matDarkIron
    ));
    shelterRoof.position.set(L.shelterX, L.plinthTopY + L.shelterH + 0.04 * S, L.shelterZ);
    animGroup.add(shelterRoof);

    const shelterDoor = markNamedPart(makeMesh(
        'mast_shelter_entry_door',
        makeRecessedPanel(1.06 * S, 1.78 * S, 0.34 * S, 0.14 * S, 0.22 * S, 0.03 * S),
        matDarkIron
    ));
    shelterDoor.position.set(L.shelterX - 0.42 * S, L.plinthTopY + 0.90 * S, L.shelterZ + L.shelterD * 0.5 + 0.04 * S);
    animGroup.add(shelterDoor);

    const doorHandle = makeMesh(
        'mast_shelter_door_handle',
        makeRoundedBox(0.06 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.2),
        matSteel
    );
    doorHandle.position.set(L.shelterX - 0.12 * S, L.plinthTopY + 0.94 * S, L.shelterZ + L.shelterD * 0.5 + 0.14 * S);
    animGroup.add(doorHandle);

    const shelterLamp = makeMesh(
        'mast_shelter_status_lamp',
        makeRoundedBox(0.76 * S, 0.12 * S, 0.10 * S, 0.03 * S, 1, 2.2),
        matLamp,
        false
    );
    shelterLamp.position.set(L.shelterX - 0.42 * S, L.plinthTopY + 1.96 * S, L.shelterZ + L.shelterD * 0.5 + 0.06 * S);
    animGroup.add(shelterLamp);

    const shelterHvac = markNamedPart(makeMesh(
        'mast_shelter_hvac_unit',
        makeRecessedPanel(0.42 * S, 0.88 * S, 1.04 * S, 0.12 * S, 0.18 * S, 0.04 * S, { upAxis: '+x' }),
        matSteel
    ));
    shelterHvac.position.set(L.shelterX + L.shelterW * 0.5 + 0.16 * S, L.plinthTopY + 0.92 * S, L.shelterZ);
    animGroup.add(shelterHvac);

    const matRfSign = makeCanvasDecal('mat_mast_rf_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(14, 14, w - 28, 76);
        ctx2d.strokeStyle = '#EAEFF4';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION: RF TOWER', w * 0.5, 66, w - 48);
        ctx2d.fillStyle = '#EAEFF4';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.fillText('TX-04 RELAY', w * 0.5, 152, w - 48);
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(64, 178, w - 128, 18);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.12, dayEmissive: lampHex, dayEmissiveIntensity: 0.12, nightEmissive: lampHex, nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('mast_shelter_sign_decal', shelter, matRfSign, [1.05 * S, 0.48 * S], {
        face: '+z', offsetUV: [0.58 * S, 0.24 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Overhead waveguide cable bridge linking shelter roof to central tower spine
    const spineX = -0.32 * S;
    const spineZ = -0.32 * S;
    const bridgeY = L.plinthTopY + L.shelterH + 0.28 * S;
    animGroup.add(makeStrutBetween('mast_waveguide_bridge_a', [L.shelterX - 0.15 * S, bridgeY, L.shelterZ - 0.25 * S], [spineX, bridgeY, spineZ], 0.09 * S, matDarkIron, { embed: 0.06 * S, radialSeg: 6 }));
    animGroup.add(makeStrutBetween('mast_waveguide_bridge_b', [L.shelterX - 0.15 * S, L.plinthTopY + L.shelterH + 0.06 * S, L.shelterZ - 0.25 * S], [L.shelterX - 0.15 * S, bridgeY + 0.04 * S, L.shelterZ - 0.25 * S], 0.075 * S, matSteel, { embed: 0.04 * S, radialSeg: 6 }));

    // 3. Tapered 4-Legged Steel Lattice Tower Bays (Primary -> Secondary Structure)
    const collarGeo = makeRoundedBox(1, 0.24 * S, 1, 0.04 * S, 1, 2.3);
    const midDeckTier = Math.max(2, Math.floor(L.tierSegments * 0.58));
    let midDeckY = L.towerBaseY + L.towerH * 0.55;
    let midDeckHalfW = evalHalfW(0.55);

    for (let bi = 0; bi < L.tierSegments; bi++) {
        const t0 = bi / L.tierSegments;
        const t1 = (bi + 1) / L.tierSegments;
        const y0 = L.towerBaseY + L.towerH * t0;
        const y1 = L.towerBaseY + L.towerH * t1;
        const hw0 = evalHalfW(t0);
        const hw1 = evalHalfW(t1);
        const rLeg0 = L.rLegBase + (L.rLegTop - L.rLegBase) * t0;
        const rLeg1 = L.rLegBase + (L.rLegTop - L.rLegBase) * t1;
        const rGirt = L.rGirtBase + (L.rGirtTop - L.rGirtBase) * t1;
        const rBrace = L.rBraceBase + (L.rBraceTop - L.rBraceBase) * ((t0 + t1) * 0.5);
        const bayMat = (bi % 2 === 0) ? matPrimary : matSecondary;

        if (bi + 1 === midDeckTier) {
            midDeckY = y1;
            midDeckHalfW = hw1;
        }

        // 4 corner structural legs + splice collars
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${bi + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                animGroup.add(makeStrutBetween(
                    `mast_leg_${tag}`,
                    [sx * hw0, y0, sz * hw0],
                    [sx * hw1, y1, sz * hw1],
                    [rLeg0, rLeg1],
                    bayMat,
                    { embed: 0.05 * S, radialSeg: 8 }
                ));

                const collar = makeMesh(`mast_leg_collar_${tag}`, collarGeo, matDarkIron);
                const cw = rLeg1 * 2.55;
                collar.scale.set(cw, 1, cw);
                collar.position.set(sx * hw1, y1, sz * hw1);
                animGroup.add(collar);
            }
        }

        // 4 horizontal perimeter girts at bay top
        const faces = [
            { tag: 'f', a0: [-hw0, y0, hw0], b0: [hw0, y0, hw0], a1: [-hw1, y1, hw1], b1: [hw1, y1, hw1], n: [0, 0, 1] },
            { tag: 'b', a0: [hw0, y0, -hw0], b0: [-hw0, y0, -hw0], a1: [hw1, y1, -hw1], b1: [-hw1, y1, -hw1], n: [0, 0, -1] },
            { tag: 'l', a0: [hw0, y0, hw0], b0: [hw0, y0, -hw0], a1: [hw1, y1, hw1], b1: [hw1, y1, -hw1], n: [1, 0, 0] },
            { tag: 'r', a0: [-hw0, y0, -hw0], b0: [-hw0, y0, hw0], a1: [-hw1, y1, -hw1], b1: [-hw1, y1, hw1], n: [-1, 0, 0] }
        ];

        for (const f of faces) {
            animGroup.add(makeStrutBetween(
                `mast_girt_${bi + 1}_${f.tag}`,
                f.a1, f.b1, rGirt, bayMat, { embed: 0.04 * S, radialSeg: 6 }
            ));

            // Cross X-bracing with normal offset on second diagonal to prevent coplanar Z-fighting
            const off = 0.028 * S;
            const d2A = [f.b0[0] + f.n[0] * off, f.b0[1], f.b0[2] + f.n[2] * off];
            const d2B = [f.a1[0] + f.n[0] * off, f.a1[1], f.a1[2] + f.n[2] * off];

            animGroup.add(makeStrutBetween(`mast_brace_a_${bi + 1}_${f.tag}`, f.a0, f.b1, rBrace, bayMat, { embed: 0.03 * S, radialSeg: 6 }));
            animGroup.add(makeStrutBetween(`mast_brace_b_${bi + 1}_${f.tag}`, d2A, d2B, rBrace, bayMat, { embed: 0.03 * S, radialSeg: 6 }));
        }
    }
    collarGeo.dispose();

    // Central vertical coaxial cable spine & maintenance ladder (back-left interior detail)
    animGroup.add(makeStrutBetween('mast_cable_spine_main', [spineX, L.plinthTopY, spineZ], [spineX * 0.45, L.towerTopY, spineZ * 0.45], 0.11 * S, matDarkIron, { embed: 0.06 * S, radialSeg: 8 }));
    animGroup.add(makeStrutBetween('mast_ladder_rail_l', [spineX - 0.18 * S, L.plinthTopY, spineZ + 0.14 * S], [spineX * 0.45 - 0.14 * S, L.towerTopY, spineZ * 0.45 + 0.12 * S], 0.035 * S, matSteel, { embed: 0.04 * S, radialSeg: 6 }));
    animGroup.add(makeStrutBetween('mast_ladder_rail_r', [spineX + 0.18 * S, L.plinthTopY, spineZ + 0.14 * S], [spineX * 0.45 + 0.14 * S, L.towerTopY, spineZ * 0.45 + 0.12 * S], 0.035 * S, matSteel, { embed: 0.04 * S, radialSeg: 6 }));

    // 4. Mid-Tower & Upper Crown Maintenance Platforms + Safety Handrails
    const buildDeckWithRails = (prefix, deckY, deckW, hasCornerBeacons) => {
        const deck = markNamedPart(makeMesh(
            `${prefix}_deck`,
            bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.24 * S, deckW, 0.05 * S, 1, 2.4)),
            matSteel
        ));
        deck.position.set(0, deckY + 0.10 * S, 0);
        animGroup.add(deck);

        const deckTrim = makeMesh(
            `${prefix}_deck_rim`,
            makeRoundedBox(deckW + 0.14 * S, 0.12 * S, deckW + 0.14 * S, 0.03 * S, 1, 2.4),
            matDarkIron
        );
        deckTrim.position.set(0, deckY + 0.18 * S, 0);
        animGroup.add(deckTrim);

        const railHalf = deckW * 0.47;
        const railH = 1.02 * S;
        const rPost = 0.042 * S;
        const corners = [
            [-railHalf, deckY + 0.20 * S, railHalf],
            [railHalf, deckY + 0.20 * S, railHalf],
            [railHalf, deckY + 0.20 * S, -railHalf],
            [-railHalf, deckY + 0.20 * S, -railHalf]
        ];

        for (let ci = 0; ci < 4; ci++) {
            const cA = corners[ci];
            const cB = corners[(ci + 1) % 4];
            animGroup.add(makeStrutBetween(`${prefix}_post_${ci + 1}`, cA, [cA[0], cA[1] + railH, cA[2]], rPost, matSteel, { embed: 0.04 * S, radialSeg: 6 }));
            animGroup.add(makeStrutBetween(`${prefix}_rail_top_${ci + 1}`, [cA[0], cA[1] + railH, cA[2]], [cB[0], cB[1] + railH, cB[2]], 0.036 * S, matPrimary, { embed: 0.02 * S, radialSeg: 6 }));
            animGroup.add(makeStrutBetween(`${prefix}_rail_mid_${ci + 1}`, [cA[0], cA[1] + railH * 0.52, cA[2]], [cB[0], cB[1] + railH * 0.52, cB[2]], 0.028 * S, matSteel, { embed: 0.02 * S, radialSeg: 6 }));
        }

        if (hasCornerBeacons) {
            const bGlobeGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
            const bBaseGeo = new THREE.CylinderGeometry(0.10 * S, 0.13 * S, 0.22 * S, 8);
            for (const [bi, bx, bz] of [[1, railHalf, railHalf], [2, -railHalf, -railHalf]]) {
                const bBase = makeMesh(`${prefix}_beacon_base_${bi}`, bBaseGeo, matDarkIron);
                bBase.position.set(bx, deckY + 0.20 * S + railH + 0.10 * S, bz);
                animGroup.add(bBase);
                const bGlobe = makeMesh(`${prefix}_beacon_globe_${bi}`, bGlobeGeo, matBeacon, false);
                bGlobe.position.set(bx, deckY + 0.20 * S + railH + 0.28 * S, bz);
                animGroup.add(bGlobe);
            }
            bGlobeGeo.dispose(); bBaseGeo.dispose();
        }
    };

    const midDeckW = midDeckHalfW * 2 + 1.35 * S;
    const crownDeckW = L.topHalfW * 2 + 1.55 * S;
    buildDeckWithRails('mast_mid', midDeckY, midDeckW, false);
    buildDeckWithRails('mast_crown', L.towerTopY, crownDeckW, true);

    // Mid-deck worklight pods (front + back)
    const podGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.24 * S, 0.04 * S, 1, 2.3);
    for (const sz of [-1, 1]) {
        const pod = makeMesh(`mast_mid_worklight_${sz > 0 ? 'f' : 'b'}`, podGeo, matLamp, false);
        pod.position.set(0, midDeckY - 0.04 * S, sz * (midDeckW * 0.42));
        animGroup.add(pod);
    }
    podGeo.dispose();

    // 5. Microwave Relay Dish Array & Sector Antenna Panels (Controlled by hasDishArray)
    if (hasDishArray) {
        const dishLatheGeo = makeLatheProfile([
            [0, -0.26 * S],
            [0.24 * S, -0.26 * S],
            [0.44 * S, -0.18 * S],
            [0.62 * S, -0.02 * S],
            [0.66 * S, 0.12 * S],
            [0.64 * S, 0.34 * S],
            [0.58 * S, 0.36 * S],
            [0.54 * S, 0.10 * S],
            [0.14 * S, -0.04 * S],
            [0, -0.04 * S]
        ], 14);
        const radomeGeo = makeLatheProfile([
            [0, 0.28 * S],
            [0.56 * S, 0.28 * S],
            [0.58 * S, 0.34 * S],
            [0.44 * S, 0.39 * S],
            [0, 0.42 * S]
        ], 14);

        const dishSpecs = [
            { tag: 'mid_front', pos: [0.62 * S, midDeckY + 0.78 * S, midDeckW * 0.5 + 0.32 * S], anchor: [0.62 * S, midDeckY + 0.65 * S, midDeckHalfW * 0.92], rot: [Math.PI * 0.5, 0, 0], sc: 1.0 },
            { tag: 'mid_side', pos: [midDeckW * 0.5 + 0.32 * S, midDeckY + 0.72 * S, -0.42 * S], anchor: [midDeckHalfW * 0.92, midDeckY + 0.62 * S, -0.42 * S], rot: [0, 0, -Math.PI * 0.5], sc: 0.88 },
            { tag: 'crown_rear', pos: [-crownDeckW * 0.5 - 0.36 * S, L.towerTopY + 0.82 * S, -0.28 * S], anchor: [-L.topHalfW * 0.92, L.towerTopY + 0.68 * S, -0.28 * S], rot: [0, 0, Math.PI * 0.5], sc: 1.12 }
        ];

        for (const ds of dishSpecs) {
            const dish = markNamedPart(makeMesh(`mast_microwave_dish_${ds.tag}`, dishLatheGeo, matSteel));
            dish.position.set(ds.pos[0], ds.pos[1], ds.pos[2]);
            dish.rotation.set(ds.rot[0], ds.rot[1], ds.rot[2]);
            dish.scale.set(ds.sc, ds.sc, ds.sc);
            animGroup.add(dish);

            const radome = makeMesh(`mast_dish_radome_${ds.tag}`, radomeGeo, matRadome);
            radome.position.set(ds.pos[0], ds.pos[1], ds.pos[2]);
            radome.rotation.set(ds.rot[0], ds.rot[1], ds.rot[2]);
            radome.scale.set(ds.sc, ds.sc, ds.sc);
            animGroup.add(radome);

            animGroup.add(makeStrutBetween(`mast_dish_mount_${ds.tag}`, ds.anchor, ds.pos, 0.085 * S, matDarkIron, { embed: 0.06 * S, radialSeg: 6 }));
        }
        dishLatheGeo.dispose(); radomeGeo.dispose();

        // 4 Cellular Sector Panels around crown platform
        const sectorGeo = makeRoundedBox(0.28 * S, 1.48 * S, 0.16 * S, 0.04 * S, 1, 2.4);
        for (const [si, sx, sz, ry] of [
            [1, 0, crownDeckW * 0.5 + 0.24 * S, 0],
            [2, 0, -crownDeckW * 0.5 - 0.24 * S, Math.PI],
            [3, crownDeckW * 0.5 + 0.24 * S, 0, Math.PI * 0.5],
            [4, -crownDeckW * 0.5 - 0.24 * S, 0, -Math.PI * 0.5]
        ]) {
            const panel = makeMesh(`mast_sector_panel_${si}`, sectorGeo, matRadome);
            panel.position.set(sx, L.towerTopY + 1.05 * S, sz);
            panel.rotation.y = ry;
            animGroup.add(panel);

            animGroup.add(makeStrutBetween(
                `mast_sector_boom_${si}`,
                [sx * 0.65, L.towerTopY + 0.92 * S, sz * 0.65],
                [sx, L.towerTopY + 0.92 * S, sz],
                0.045 * S,
                matDarkIron,
                { embed: 0.04 * S, radialSeg: 6 }
            ));
        }
        sectorGeo.dispose();
    }

    // 6. Upper Broadcast Spire, Coaxial Helical Wrap, VHF Dipoles & Top Aviation Beacon
    const spireBaseY = L.towerTopY + 0.20 * S;
    const spirePedestalGeo = makeLatheProfile([
        [0, 0],
        [0.54 * S, 0],
        [0.52 * S, 0.32 * S],
        [0.38 * S, 0.56 * S],
        [0.34 * S, 0.78 * S],
        [0, 0.78 * S]
    ], 12);
    const spirePedestal = markNamedPart(makeMesh('mast_spire_pedestal', spirePedestalGeo, matDarkIron));
    spirePedestal.position.set(0, spireBaseY - 0.04 * S, 0);
    animGroup.add(spirePedestal);
    spirePedestalGeo.dispose();

    const mastPoleGeo = makeLatheProfile([
        [0, 0],
        [0.28 * S, 0],
        [0.24 * S, L.spireH * 0.35],
        [0.16 * S, L.spireH * 0.72],
        [0.10 * S, L.spireH * 0.94],
        [0.04 * S, L.spireH],
        [0, L.spireH]
    ], 12);
    const mastPole = markNamedPart(makeMesh('mast_broadcast_spire', mastPoleGeo, matPrimary));
    mastPole.position.set(0, spireBaseY + 0.68 * S, 0);
    animGroup.add(mastPole);
    mastPoleGeo.dispose();

    const coaxWrapGeo = wrapRibbonOnSurface(
        (y, t) => (0.28 - 0.11 * t) * S + 0.025 * S,
        spireBaseY + 0.85 * S,
        spireBaseY + L.spireH * 0.68,
        { turns: 2.5, samples: 30, thickness: 0.055 * S, width: 0.11 * S, embed: 0.015 * S }
    );
    animGroup.add(markNamedPart(makeMesh('mast_spire_coax_wrap', coaxWrapGeo, matDarkIron)));
    coaxWrapGeo.dispose();

    // 3 Tiers of VHF/UHF Cross-Dipole Booms
    const tipBallGeo = new THREE.SphereGeometry(0.08 * S, 6, 6);
    for (let di = 0; di < 3; di++) {
        const dy = spireBaseY + 1.55 * S + di * (L.spireH * 0.22);
        const span = (1.18 - di * 0.24) * S;
        const rBoom = (0.048 - di * 0.008) * S;
        animGroup.add(makeStrutBetween(`mast_dipole_x_${di + 1}`, [-span, dy, 0], [span, dy, 0], rBoom, matSteel, { embed: 0.02 * S, radialSeg: 6 }));
        animGroup.add(makeStrutBetween(`mast_dipole_z_${di + 1}`, [0, dy + 0.07 * S, -span], [0, dy + 0.07 * S, span], rBoom, matSteel, { embed: 0.02 * S, radialSeg: 6 }));

        for (const [ti, tx, ty, tz] of [
            ['px', span, dy, 0], ['nx', -span, dy, 0],
            ['pz', 0, dy + 0.07 * S, span], ['nz', 0, dy + 0.07 * S, -span]
        ]) {
            const ball = makeMesh(`mast_dipole_tip_${di + 1}_${ti}`, tipBallGeo, matSecondary);
            ball.position.set(tx, ty, tz);
            animGroup.add(ball);
        }
    }
    tipBallGeo.dispose();

    // Top ICAO Aviation Obstruction Beacon & Lightning Rod
    const topBeaconY = spireBaseY + 0.68 * S + L.spireH;
    const topBeaconBase = makeMesh('mast_top_beacon_collar', new THREE.CylinderGeometry(0.16 * S, 0.20 * S, 0.26 * S, 8), matDarkIron);
    topBeaconBase.position.set(0, topBeaconY - 0.04 * S, 0);
    animGroup.add(topBeaconBase);

    const topBeacon = markNamedPart(makeMesh('mast_top_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeacon, false));
    topBeacon.position.set(0, topBeaconY + 0.24 * S, 0);
    animGroup.add(topBeacon);

    const lightningRod = makeMesh('mast_lightning_arrester', new THREE.CylinderGeometry(0.015 * S, 0.04 * S, 1.15 * S, 6), matSteel);
    lightningRod.position.set(0, topBeaconY + 0.96 * S, 0);
    animGroup.add(lightningRod);

    // 7. Strongly-Bound Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [L.shelterX - 0.42 * S, L.plinthTopY, L.shelterZ + L.shelterD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topBeaconY + 1.56 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [L.shelterX + 0.58 * S, L.plinthTopY + 1.38 * S, L.shelterZ + L.shelterD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_mast_plinth_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthTopY + L.shelterH) * 0.5, 0],
        halfExtents: [L.slabW * 0.5, (L.plinthTopY + L.shelterH) * 0.5, L.slabW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_mast_lattice_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.towerBaseY + L.towerH * 0.5, 0],
        halfExtents: [L.baseHalfW * 0.72, L.towerH * 0.5, L.baseHalfW * 0.72],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_mast_upper_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, spireBaseY + L.spireH * 0.55, 0],
        halfExtents: [crownDeckW * 0.5, L.spireH * 0.58, crownDeckW * 0.5],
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