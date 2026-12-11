// Asset: crystal_harvester_rig | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Outrigger Plinth + Gantry + Crystal Core | Rotary: Y-Auger + Z-Flywheel + Hydraulic Boom

export const meta = {
    id: 'crystal_harvester_rig',
    name: 'Crystal Harvester Rig',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['crystal', 'harvester', 'mining', 'rig', 'machinery', 'space', 'sci-fi', 'extractor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_amber', options: ['orbital_amber', 'cobalt_corp', 'hazard_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasCollectorCrane: { type: 'boolean', group: 'structure', default: true },
        hasSolarVanes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Amber Rig',
            values: { colorway: 'orbital_amber', accentColor: '', bladeCount: 4, hasCollectorCrane: true, hasSolarVanes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Extractor',
            values: { colorway: 'cobalt_corp', accentColor: '', bladeCount: 3, hasCollectorCrane: false, hasSolarVanes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Flute Harvester',
            values: { colorway: 'hazard_slate', accentColor: '', bladeCount: 6, hasCollectorCrane: true, hasSolarVanes: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Extraction',
            values: { colorway: 'orbital_amber', accentColor: '#FF3B6B', bladeCount: 4, hasCollectorCrane: true, hasSolarVanes: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Solar Array Relay Rig',
            values: { colorway: 'cobalt_corp', accentColor: '#FF9E2C', bladeCount: 5, hasCollectorCrane: false, hasSolarVanes: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_crystal_silo', 'orbital_ore_crusher', 'exoplanet_survey_drone', 'plasma_conduit_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_amber', 'cobalt_corp', 'hazard_slate'], 'orbital_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasCollectorCrane = options.hasCollectorCrane !== undefined ? Boolean(options.hasCollectorCrane) : true;
    const hasSolarVanes = options.hasSolarVanes !== undefined ? Boolean(options.hasSolarVanes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasCollectorCrane, hasSolarVanes, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_amber: { armor: '#D69438', frame: '#383F4B', steel: '#BCC8D4', rubber: '#262A32', glow: '#00E5FF', glass: '#8FD3F4' },
        cobalt_corp: { armor: '#346EC4', frame: '#2E3644', steel: '#C6D2DE', rubber: '#232830', glow: '#38F2AF', glass: '#A2E2FA' },
        hazard_slate: { armor: '#5A6472', frame: '#2C313A', steel: '#D4A24C', rubber: '#20242B', glow: '#FF9E2C', glass: '#9AC6DC' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_amber;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        S,
        bladeCount,
        hasCollectorCrane,
        hasSolarVanes,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.24 * S,
        plinthH: 0.12 * S,
        gantryX: 0.56 * S,
        gantryH: 1.44 * S,
        crownY: 1.66 * S,
        rotorY: 1.22 * S,
        rRotor: 0.34 * S,
        coreY: 0.34 * S,
        rCore: 0.24 * S,
        gearX: 0.34 * S,
        gearY: 0.74 * S,
        gearZ: 0.38 * S,
        rGear: 0.22 * S,
        manifoldZ: -0.38 * S,
        portY: 0.56 * S,
        rGauge: 0.11 * S,
        rBeacon: 0.058 * S
    });

    const matArmor = makeMat('mat_rig_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.45, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rig_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.68
    });
    const matSteel = makeMat('mat_rig_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rig_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_rig_gear', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_rig_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rig_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCrystal = makeMat('mat_rig_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_rig_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = Math.PI * 0.75 + (i / 7) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF4D4F' : '#8FA3B8';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.31, h * 0.5 + Math.sin(ang) * h * 0.31);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matConsole = makeCanvasDecal('mat_rig_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CRYSTAL RIG 04', 28, 56, w - 56);
        const bars = [0.68, 0.92, 0.54, 0.84, 0.76, 0.42];
        bars.forEach((b, idx) => {
            const bx = 30 + idx * 74;
            const bh = Math.round(b * 110);
            ctx2d.fillStyle = idx === 1 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(bx, h - 28 - bh, 46, bh);
        });
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rig_armor) matByName.mat_rig_armor.color.set(p.armor);
        if (matByName.mat_rig_frame) matByName.mat_rig_frame.color.set(p.frame);
        if (matByName.mat_rig_steel) matByName.mat_rig_steel.color.set(p.steel);
        if (matByName.mat_rig_rotor) matByName.mat_rig_rotor.color.set(p.steel);
        if (matByName.mat_rig_gear) matByName.mat_rig_gear.color.set(p.steel);
        if (matByName.mat_rig_rubber) matByName.mat_rig_rubber.color.set(p.rubber);
        if (matByName.mat_rig_glass) matByName.mat_rig_glass.color.set(p.glass);
        if (matByName.mat_rig_crystal) {
            matByName.mat_rig_crystal.color.set(g);
            setDayEmissive(matByName.mat_rig_crystal, g, 0.38);
            setNightEmissive(matByName.mat_rig_crystal, g, 1.55);
        }
        if (matByName.mat_rig_gauge) {
            setDayEmissive(matByName.mat_rig_gauge, g, 0.22);
            setNightEmissive(matByName.mat_rig_gauge, g, 1.15);
        }
        if (matByName.mat_rig_console) {
            setDayEmissive(matByName.mat_rig_console, g, 0.28);
            setNightEmissive(matByName.mat_rig_console, g, 1.25);
        }
    });

    // ---- 1. Base Plinth & 4 Stabilizer Outriggers ----
    const baseGroup = makeGroup('rig_base_group');
    animGroup.add(baseGroup);

    const lowerDeck = markNamedPart(makeMesh(
        'rig_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smoothVal)),
        matFrame
    ));
    lowerDeck.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(lowerDeck);

    const upperPlinth = makeMesh(
        'rig_upper_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.16 * S, L.plinthH, L.baseD - 0.16 * S, 0.024 * S, 2, smoothVal)),
        matArmor
    );
    upperPlinth.position.set(0, L.baseH + L.plinthH * 0.5 - 0.01 * S, 0);
    baseGroup.add(upperPlinth);

    const padGeo = makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.022 * S, 2, 2.4);
    const capGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const ox = sx * (L.baseW * 0.5 + 0.14 * S);
            const oz = sz * (L.baseD * 0.5 + 0.10 * S);
            const pad = makeMesh(`rig_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(ox, 0.04 * S, oz);
            baseGroup.add(pad);

            const cap = makeMesh(`rig_outrigger_cap_${tag}`, capGeo, matSteel);
            cap.position.set(ox, 0.095 * S, oz);
            baseGroup.add(cap);

            makeStrutBetween(
                `rig_outrigger_leg_${tag}`,
                [sx * (L.baseW * 0.40), L.baseH + 0.05 * S, sz * (L.baseD * 0.38)],
                [ox, 0.09 * S, oz],
                [0.058 * S, 0.044 * S],
                matFrame,
                { embed: 0.024 * S, radialSeg: 8, parent: baseGroup }
            );

            const bolt = makeMesh(`rig_deck_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.41));
            baseGroup.add(bolt);
        }
    }
    padGeo.dispose();
    capGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Central Gantry Frame, Rear Manifold & Side Louvers ----
    const gantryGroup = makeGroup('rig_gantry_group');
    animGroup.add(gantryGroup);

    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.gantryH, 0.42 * S, 0.028 * S, 2, smoothVal));
    const colBaseGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.48 * S, 0.020 * S, 2, 2.5);
    const sideLouverL = makeRecessedPanel(0.05 * S, 0.54 * S, 0.26 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
    const sideLouverR = makeRecessedPanel(0.05 * S, 0.54 * S, 0.26 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`rig_gantry_col_${sideTag}`, colGeo, matArmor));
        col.position.set(sx * L.gantryX, L.baseH + L.plinthH + L.gantryH * 0.5 - 0.03 * S, -0.02 * S);
        gantryGroup.add(col);

        const colBase = makeMesh(`rig_gantry_foot_${sideTag}`, colBaseGeo, matFrame);
        colBase.position.set(sx * L.gantryX, L.baseH + L.plinthH + 0.04 * S, -0.02 * S);
        gantryGroup.add(colBase);

        const louver = makeMesh(`rig_side_louver_${sideTag}`, sx > 0 ? sideLouverL : sideLouverR, matFrame);
        louver.position.set(sx * (L.gantryX + 0.12 * S), L.baseH + L.plinthH + 0.68 * S, -0.02 * S);
        gantryGroup.add(louver);
    }
    colGeo.dispose();
    colBaseGeo.dispose();
    sideLouverL.dispose();
    sideLouverR.dispose();

    const crownBridge = markNamedPart(makeMesh(
        'rig_crown_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.24 * S, 0.54 * S, 0.034 * S, 2, smoothVal)),
        matArmor
    ));
    crownBridge.position.set(0, L.crownY, -0.02 * S);
    gantryGroup.add(crownBridge);

    const crownCap = makeMesh(
        'rig_crown_cap',
        makeRoundedBox(1.12 * S, 0.08 * S, 0.38 * S, 0.020 * S, 2, 2.5),
        matFrame
    );
    crownCap.position.set(0, L.crownY + 0.14 * S, -0.02 * S);
    gantryGroup.add(crownCap);

    // Rear Manifold Bulkhead & Cooling Fins
    const manifold = markNamedPart(makeMesh(
        'rig_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.84 * S, 0.34 * S, 0.030 * S, 2, smoothVal)),
        matFrame
    ));
    manifold.position.set(0, L.baseH + L.plinthH + 0.40 * S, L.manifoldZ);
    gantryGroup.add(manifold);

    const finGeo = makeRoundedBox(0.76 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rig_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.baseH + L.plinthH + 0.18 * S + f * 0.14 * S, L.manifoldZ - 0.19 * S);
        gantryGroup.add(fin);
    }
    finGeo.dispose();

    // Twin Flanged Pipe Ports (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S],
        [0.115 * S, 0.04 * S], [0.115 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`rig_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.52 * S, L.portY, L.manifoldZ);
        gantryGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric Top-Right Status Beacon
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.08 * S, 0.045 * S], [0.058 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const beaconBase = makeMesh('rig_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.42 * S, L.crownY + 0.11 * S, 0.08 * S);
    const beaconLens = makeMesh('rig_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matCrystal, false);
    beaconLens.position.set(0.42 * S, L.crownY + 0.21 * S, 0.08 * S);
    gantryGroup.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();

    // ---- 3. Front Control Console & Circular Pressure Gauge ----
    const consoleBox = markNamedPart(makeMesh(
        'rig_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.36 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    consoleBox.position.set(-0.24 * S, L.baseH + L.plinthH + 0.20 * S, 0.42 * S);
    gantryGroup.add(consoleBox);

    mountSurfaceDecal('rig_console_screen', consoleBox, matConsole, [0.38 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: gantryGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.05 * S], [L.rGauge * 0.88, 0.058 * S], [0, 0.058 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('rig_gauge_body', dialGeo, matSteel));
    gaugeBody.position.set(0.18 * S, L.baseH + L.plinthH + 0.24 * S, 0.42 * S);
    gantryGroup.add(gaugeBody);
    dialGeo.dispose();

    mountSurfaceDecal('rig_pressure_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gantryGroup
    });

    // ---- 4. Crystal Core Containment Chamber & Core Pivot ----
    const chamberCollarGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.05 * S], [0.30 * S, 0.08 * S], [0, 0.08 * S]
    ], 18);
    const chamberBot = makeMesh('rig_chamber_collar_bot', chamberCollarGeo, matFrame);
    chamberBot.position.set(0, L.baseH + L.plinthH - 0.01 * S, 0);
    gantryGroup.add(chamberBot);
    chamberCollarGeo.dispose();

    const chamberRingGeo = new THREE.TorusGeometry(0.32 * S, 0.028 * S, 8, 20);
    chamberRingGeo.rotateX(Math.PI * 0.5);
    const chamberTopRing = makeMesh('rig_chamber_ring_top', chamberRingGeo, matSteel);
    chamberTopRing.position.set(0, 0.96 * S, 0);
    gantryGroup.add(chamberTopRing);
    chamberRingGeo.dispose();

    const glassCylGeo = new THREE.CylinderGeometry(0.295 * S, 0.295 * S, 0.64 * S, 18, 1, true);
    const glassSleeve = makeMesh('rig_containment_glass', glassCylGeo, matGlass, false);
    glassSleeve.position.set(0, 0.64 * S, 0);
    gantryGroup.add(glassSleeve);
    glassCylGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + (i * Math.PI) * 0.5;
        const cx = Math.cos(ang) * 0.32 * S;
        const cz = Math.sin(ang) * 0.32 * S;
        makeStrutBetween(
            `rig_cage_rod_${i + 1}`,
            [cx, L.baseH + L.plinthH + 0.04 * S, cz],
            [cx, 0.96 * S, cz],
            0.018 * S,
            matSteel,
            { embed: 0.016 * S, radialSeg: 8, parent: gantryGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));

    const shardSpecs = [
        { pos: [0, 0.24 * S, 0], r: 0.095 * S, h: 0.46 * S, rot: [0.04, 0.2, -0.03] },
        { pos: [0.11 * S, 0.16 * S, 0.07 * S], r: 0.068 * S, h: 0.32 * S, rot: [0.22, 0.8, -0.26] },
        { pos: [-0.11 * S, 0.15 * S, 0.06 * S], r: 0.064 * S, h: 0.29 * S, rot: [0.18, -0.5, 0.28] },
        { pos: [0.06 * S, 0.14 * S, -0.11 * S], r: 0.060 * S, h: 0.28 * S, rot: [-0.26, 0.4, -0.18] },
        { pos: [-0.08 * S, 0.13 * S, -0.09 * S], r: 0.056 * S, h: 0.25 * S, rot: [-0.22, -0.9, 0.24] }
    ];
    shardSpecs.forEach((sp, idx) => {
        const rawShard = new THREE.CylinderGeometry(sp.r * 0.14, sp.r, sp.h, 6, 1);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard));
        const shard = makeMesh(`rig_crystal_shard_${idx + 1}`, shardGeo, matCrystal);
        shard.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        shard.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        corePivot.add(shard);
        shardGeo.dispose();
    });

    // ---- 5. Vertical Rotary Drill / Extractor Rotor (radial_y AO, concentric) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, -0.34 * S], [0.045 * S, -0.28 * S], [0.095 * S, -0.14 * S],
        [0.145 * S, -0.06 * S], [0.145 * S, 0.16 * S], [0.11 * S, 0.24 * S],
        [0.11 * S, 0.40 * S], [0, 0.40 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('rig_rotor_spindle', spindleGeo, matRotor)));
    spindleGeo.dispose();

    const rotorCollarGeo = new THREE.TorusGeometry(L.rRotor * 0.72, 0.032 * S, 8, 20);
    rotorCollarGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rig_rotor_ring', rotorCollarGeo, matRotor));
    rotorCollarGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.30 * S, 0.14 * S, 0.010 * S, 1, 2.5));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bx = Math.cos(ang) * (L.rRotor * 0.78);
        const bz = Math.sin(ang) * (L.rRotor * 0.78);
        const blade = makeMesh(`rig_rotor_flute_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(bx, -0.04 * S, bz);
        blade.rotation.set(0.18, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 6. Front-Right Z-Axis Drive Flywheel Gear (radial_z AO, concentric) ----
    const gearbox = makeMesh(
        'rig_gearbox_housing',
        makeRoundedBox(0.32 * S, 0.34 * S, 0.26 * S, 0.022 * S, 2, 2.5),
        matFrame
    );
    gearbox.position.set(L.gearX, L.gearY, L.gearZ - 0.16 * S);
    gantryGroup.add(gearbox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('rig_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.078 * S, -0.055 * S], [0.078 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('rig_drive_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // ---- 7. Optional Articulated Collector Crane (Nested Chain + Telescoping Piston) ----
    let craneColGroup = null;
    if (L.hasCollectorCrane) {
        const craneMount = makeMesh(
            'rig_crane_shoulder_mount',
            makeRoundedBox(0.18 * S, 0.24 * S, 0.24 * S, 0.020 * S, 2, 2.5),
            matFrame
        );
        craneMount.position.set(-L.gantryX - 0.14 * S, 1.16 * S, 0.04 * S);
        gantryGroup.add(craneMount);

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [-L.gantryX - 0.20 * S, 1.18 * S, 0.04 * S], {
            role: 'crane_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
        }));
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-0.26, 0, 0], pos: [0, 0, 0] });
        craneColGroup = boomPivot;

        const upperBoom = makeMesh(
            'rig_crane_upper_boom',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.56 * S, 0.13 * S, 0.018 * S, 2, 2.5)),
            matArmor
        );
        upperBoom.position.set(0, 0.26 * S, 0);
        boomOffset.add(upperBoom);

        const elbowHubGeo = makeLatheProfile([
            [0, -0.08 * S], [0.075 * S, -0.08 * S], [0.075 * S, 0.08 * S], [0, 0.08 * S]
        ], 12);
        elbowHubGeo.rotateZ(Math.PI * 0.5);
        const elbowHub = makeMesh('rig_crane_elbow_hub', elbowHubGeo, matSteel);
        elbowHub.position.set(0, 0.52 * S, 0);
        boomOffset.add(elbowHub);
        elbowHubGeo.dispose();

        const forearmPivot = markNamedPart(mountPivotAtLocal('forearm_pivot', boomOffset, [0, 0.52 * S, 0], {
            role: 'crane_forearm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 45] }
        }));
        const forearmOffset = makeOffsetGroup(forearmPivot, 'forearm_offset', { rot: [1.18, 0, 0], pos: [0, 0, 0] });

        const forearmBar = makeMesh(
            'rig_crane_forearm',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.44 * S, 0.095 * S, 0.014 * S, 2, 2.5)),
            matSteel
        );
        forearmBar.position.set(0, 0.21 * S, 0);
        forearmOffset.add(forearmBar);

        const wristCollar = makeMesh(
            'rig_crane_wrist',
            makeRoundedBox(0.12 * S, 0.08 * S, 0.12 * S, 0.016 * S, 1, 2.5),
            matFrame
        );
        wristCollar.position.set(0, 0.43 * S, 0);
        forearmOffset.add(wristCollar);

        const prongGeo = makeRoundedBox(0.028 * S, 0.15 * S, 0.036 * S, 0.006 * S, 1, 2.5);
        for (let p = 0; p < 3; p++) {
            const pang = (p / 3) * Math.PI * 2;
            const prong = makeMesh(`rig_claw_prong_${p + 1}`, prongGeo, matSteel);
            prong.position.set(Math.cos(pang) * 0.055 * S, 0.50 * S, Math.sin(pang) * 0.055 * S);
            prong.rotation.set(Math.sin(pang) * 0.28, 0, -Math.cos(pang) * 0.28);
            forearmOffset.add(prong);
        }
        prongGeo.dispose();

        buildTelescopingPiston(
            'boom_piston',
            animGroup, [-L.gantryX - 0.20 * S, 0.72 * S, 0.18 * S],
            boomOffset, [0, 0.28 * S, 0.07 * S],
            [0.034 * S, 0.020 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.018 * S, maxStrokeRatio: 1.5 }
        );

        addSocket('claw_tip', forearmOffset, [0, 0.56 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    // ---- 8. Optional Rear Solar / Radiator Vanes & Power Conduits ----
    if (L.hasSolarVanes) {
        const vaneFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.64 * S, 0.052 * S, 0.014 * S, 2, 2.5));
        const vaneCellGeo = makeRoundedBox(0.38 * S, 0.56 * S, 0.024 * S, 0.006 * S, 1, 2.6);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const vaneGrp = makeGroup(`rig_solar_vane_${sideTag}`);
            vaneGrp.position.set(sx * 0.44 * S, L.crownY - 0.12 * S, L.manifoldZ - 0.24 * S);
            vaneGrp.rotation.set(-0.22, sx * 0.36, -sx * 0.14);
            gantryGroup.add(vaneGrp);

            vaneGrp.add(makeMesh(`rig_vane_frame_${sideTag}`, vaneFrameGeo, matFrame));
            const cell = makeMesh(`rig_vane_cell_${sideTag}`, vaneCellGeo, matArmor);
            cell.position.set(0, 0, -0.024 * S);
            vaneGrp.add(cell);

            makeStrutBetween(
                `rig_vane_strut_${sideTag}`,
                [sx * 0.34 * S, L.crownY - 0.18 * S, L.manifoldZ - 0.12 * S],
                [sx * 0.44 * S, L.crownY - 0.12 * S, L.manifoldZ - 0.24 * S],
                0.028 * S,
                matSteel,
                { embed: 0.020 * S, radialSeg: 8, parent: gantryGroup }
            );

            const conduitPts = [
                [sx * 0.38 * S, L.crownY - 0.22 * S, L.manifoldZ - 0.20 * S],
                [sx * 0.42 * S, L.portY + 0.36 * S, L.manifoldZ - 0.26 * S],
                [sx * 0.36 * S, L.portY + 0.14 * S, L.manifoldZ - 0.14 * S]
            ];
            const conduitGeo = makeTaperedTube(conduitPts, 0.024 * S, 10, 8);
            gantryGroup.add(makeMesh(`rig_power_conduit_${sideTag}`, conduitGeo, matRubber));
            conduitGeo.dispose();
        }
        vaneFrameGeo.dispose();
        vaneCellGeo.dispose();
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.68 * S, L.portY, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.68 * S, L.portY, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0.26 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_rig_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gantryGroup, { name: 'col_rig_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (craneColGroup) {
        addAutoCollider(craneColGroup, { name: 'col_rig_crane', type: 'box', parentNode: craneColGroup, layer: 'mechanism' });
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