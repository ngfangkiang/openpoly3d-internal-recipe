// Asset: mars_sample_drill | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Mars planetary coring drill rig with prismatic carriage, spinning helical auger, RTG fins, solar wing & sample carousel

export const meta = {
    id: 'mars_sample_drill',
    name: 'Mars Sample Drill',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'sample_extraction'],
    sceneTags: ['mars', 'drill', 'space', 'machinery', 'scifi', 'core_sampler', 'planetary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'mars_ochre', 'orbital_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.90, step: 0.05 },
        hasSolarWing: { type: 'boolean', group: 'structure', default: true },
        hasCoreCarousel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'NASA White Coring Rig',
            values: { colorway: 'nasa_white', accentColor: '', mastHeight: 1.55, hasSolarWing: true, hasCoreCarousel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Auger',
            values: { colorway: 'mars_ochre', accentColor: '', mastHeight: 1.25, hasSolarWing: false, hasCoreCarousel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Core Titanium Tower',
            values: { colorway: 'orbital_titanium', accentColor: '', mastHeight: 1.90, hasSolarWing: true, hasCoreCarousel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Coring Mode',
            values: { colorway: 'nasa_white', accentColor: '#00E5FF', mastHeight: 1.60, hasSolarWing: true, hasCoreCarousel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ochre Sampler No-Wing',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', mastHeight: 1.45, hasSolarWing: false, hasCoreCarousel: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mars_exploration_rover', 'orbital_comm_relay_tower', 'planetary_hab_airlock', 'regolith_ore_extractor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'mars_ochre', 'orbital_titanium'], 'nasa_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 1.25, 1.90, 1.55);
    const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
    const hasCoreCarousel = options.hasCoreCarousel !== undefined ? Boolean(options.hasCoreCarousel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasSolarWing, hasCoreCarousel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_white: { chassis: '#E6EAEF', frame: '#3A414A', foil: '#D4A24C', auger: '#B8C4D0', regolith: '#A0523A', solar: '#1E3A64', glow: '#00E5FF' },
        mars_ochre: { chassis: '#D47B42', frame: '#343A42', foil: '#C9973E', auger: '#C2CCD6', regolith: '#8E442F', solar: '#1B3458', glow: '#FF9E2C' },
        orbital_titanium: { chassis: '#7D8794', frame: '#2A3038', foil: '#DFB15B', auger: '#D0DAE4', regolith: '#964B35', solar: '#172E52', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.07 * S,
        padW: 0.24 * S,
        footX: 0.64 * S,
        footZ: 0.56 * S,
        deckY: 0.34 * S,
        deckW: 0.88 * S,
        deckH: 0.14 * S,
        deckD: 0.84 * S,
        drillZ: 0.24 * S,
        chassisZ: -0.18 * S,
        rCollar: 0.22 * S,
        collarH: 0.14 * S,
        mastH: mastHeight * S,
        mastTopY: (0.34 + mastHeight) * S,
        railX: 0.18 * S,
        carriageY: (0.34 + mastHeight * 0.54) * S,
        augerLen: (0.34 + mastHeight * 0.54 - 0.14 - 0.05) * S,
        rAuger: 0.042 * S,
        rFlute: 0.088 * S,
        rDial: 0.078 * S,
        rCarousel: 0.145 * S,
        rTube: 0.026 * S,
        rDish: 0.18 * S,
        rBeacon: 0.055 * S,
        portX: 0.56 * S,
        hasSolarWing,
        hasCoreCarousel
    });

    const matChassis = makeMat('mat_drill_chassis', 'primary_surface', { color: pal.chassis, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_drill_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal' });
    const matFoil = makeMat('mat_drill_foil', 'metal_hardware', { color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matAuger = makeMat('mat_drill_auger', 'metal_hardware', { color: pal.auger, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRubber = makeMat('mat_drill_rubber', 'secondary_trim', { color: '#262A32', roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matRegolith = makeMat('mat_drill_regolith', 'stone_mineral', { color: pal.regolith, roughness: 0.90, metalness: 0.02 });
    const matSolar = makeMat('mat_drill_solar', 'secondary_trim', { color: pal.solar, roughness: 0.24, metalness: 0.36, hdrMetalness: 0.65, microKind: 'panel_lines' });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_drill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_chassis) matByName.mat_drill_chassis.color.set(p.chassis);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_foil) matByName.mat_drill_foil.color.set(p.foil);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.auger);
        if (matByName.mat_drill_regolith) matByName.mat_drill_regolith.color.set(p.regolith);
        if (matByName.mat_drill_solar) matByName.mat_drill_solar.color.set(p.solar);
        if (matByName.mat_drill_glow) {
            matByName.mat_drill_glow.color.set(g);
            setDayEmissive(matByName.mat_drill_glow, g, 0.35);
            setNightEmissive(matByName.mat_drill_glow, g, 1.60);
        }
    });

    // 1. Grounded Bore Collar & Martian Regolith Mound
    const regolithRing = markNamedPart(makeMesh('drill_regolith_mound', makeLatheProfile([
        [0, 0], [L.rCollar * 1.48, 0], [L.rCollar * 1.32, 0.045 * S], [L.rCollar * 1.02, 0.065 * S], [0, 0.03 * S]
    ], 16), matRegolith));
    regolithRing.position.set(0, 0, L.drillZ);
    animGroup.add(regolithRing);

    const boreCollar = markNamedPart(makeMesh('drill_bore_collar', makeLatheProfile([
        [0, 0], [L.rCollar * 1.05, 0], [L.rCollar * 1.05, 0.04 * S], [L.rCollar * 0.90, 0.05 * S],
        [L.rCollar * 0.86, L.collarH], [L.rCollar * 0.62, L.collarH], [L.rCollar * 0.56, 0.04 * S], [0, 0.04 * S]
    ], 16), matFrame));
    boreCollar.position.set(0, 0, L.drillZ);
    animGroup.add(boreCollar);

    // 2. Four Stabilizer Outrigger Legs & Footpads
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padW, 0.022 * S, 2, 2.5));
    const clevisGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.015 * S, 1, 2.6);
    const jackGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.10 * S], [0.034 * S, 0.12 * S], [0, 0.12 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.footX;
            const fz = sz * L.footZ;
            const pad = makeMesh(`drill_footpad_${tag}`, padGeo, matRubber);
            pad.position.set(fx, L.padH * 0.5, fz);
            const clevis = makeMesh(`drill_clevis_${tag}`, clevisGeo, matFrame);
            clevis.position.set(fx, L.padH + 0.035 * S, fz);
            const jack = makeMesh(`drill_jack_cap_${tag}`, jackGeo, matFoil);
            jack.position.set(fx, L.padH + 0.06 * S, fz);
            animGroup.add(pad, clevis, jack);
            makeStrutBetween(
                `drill_outrigger_${tag}`,
                [fx, L.padH + 0.04 * S, fz],
                [sx * L.deckW * 0.42, L.deckY, sz * L.deckD * 0.36],
                [0.036 * S, 0.042 * S], matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    padGeo.dispose();
    clevisGeo.dispose();
    jackGeo.dispose();

    // 3. Main Avionics Deck & Rear RTG Power Housing
    const mainDeck = markNamedPart(makeMesh('drill_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, 2.55)), matChassis));
    mainDeck.position.set(0, L.deckY, 0);
    animGroup.add(mainDeck);

    const deckCollar = makeMesh('drill_deck_guide_collar', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.13 * S, 0.09 * S], [0, 0.09 * S]
    ], 14), matFoil);
    deckCollar.position.set(0, L.deckY + L.deckH * 0.45, L.drillZ);
    animGroup.add(deckCollar);

    const laserRingGeo = new THREE.TorusGeometry(0.145 * S, 0.012 * S, 8, 18);
    laserRingGeo.rotateX(Math.PI * 0.5);
    const laserRing = makeMesh('drill_laser_ring', laserRingGeo, matGlow, false);
    laserRing.position.set(0, L.deckY - L.deckH * 0.52, L.drillZ);
    animGroup.add(laserRing);
    laserRingGeo.dispose();

    const rtgBody = markNamedPart(makeMesh('drill_rtg_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.46 * S, 0.42 * S, 0.035 * S, 2, 2.5)), matChassis));
    rtgBody.position.set(0, L.deckY + L.deckH * 0.5 + 0.22 * S, L.chassisZ);
    animGroup.add(rtgBody);

    const rtgThermalWrap = makeMesh('drill_rtg_foil_cap', makeRoundedBox(0.62 * S, 0.06 * S, 0.36 * S, 0.016 * S, 1, 2.5), matFoil);
    rtgThermalWrap.position.set(0, L.deckY + L.deckH * 0.5 + 0.455 * S, L.chassisZ);
    animGroup.add(rtgThermalWrap);

    const rtgRecess = makeMesh('drill_rtg_vent_bay', makeRecessedPanel(0.48 * S, 0.28 * S, 0.05 * S, 0.035 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rtgRecess.position.set(0, L.deckY + L.deckH * 0.5 + 0.22 * S, L.chassisZ - 0.22 * S);
    animGroup.add(rtgRecess);

    const finGeo = makeRoundedBox(0.42 * S, 0.022 * S, 0.06 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`drill_rtg_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.deckY + L.deckH * 0.5 + 0.13 * S + i * 0.06 * S, L.chassisZ - 0.24 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_drill_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let x = -h; x < w + h; x += 40) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h); ctx2d.lineTo(x + 20, h); ctx2d.lineTo(x + 36, h - 26); ctx2d.lineTo(x + 16, h - 26);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MARS-CORE 09', w * 0.5, h * 0.44, w - 24);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('drill_rear_plate', rtgBody, matHazardDecal, [0.38 * S, 0.14 * S], { face: '+y', offsetUV: [0, 0], surfaceOffset: 0.036 * S, parent: animGroup });

    // Side Pneumatic / Sample-Transfer Flanged Pipe Ports
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.088 * S, 0.032 * S], [0.088 * S, 0.14 * S], [0.065 * S, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`drill_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.deckW * 0.48), L.deckY, L.chassisZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Twin Vertical Gantry Mast, Crown Bridge, A-Frame Braces & Umbilicals
    const railGeo = makeRoundedBox(0.065 * S, L.mastH, 0.075 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`drill_mast_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame));
        rail.position.set(sgn * L.railX, L.deckY + L.mastH * 0.5, L.drillZ);
        animGroup.add(rail);
        makeStrutBetween(
            `drill_mast_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.railX, L.mastTopY - 0.10 * S, L.drillZ - 0.02 * S],
            [sgn * 0.28 * S, L.deckY + L.deckH * 0.4, L.chassisZ - 0.14 * S],
            0.028 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    railGeo.dispose();

    const crownBridge = markNamedPart(makeMesh('drill_mast_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.13 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matChassis));
    crownBridge.position.set(0, L.mastTopY, L.drillZ);
    animGroup.add(crownBridge);

    const hoistDrum = makeMesh('drill_hoist_drum', makeLatheProfile([[0, -0.09 * S], [0.08 * S, -0.09 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]], 12), matFoil);
    hoistDrum.rotation.z = Math.PI * 0.5;
    hoistDrum.position.set(-0.08 * S, L.mastTopY + 0.09 * S, L.drillZ);
    animGroup.add(hoistDrum);

    const beaconBase = makeMesh('drill_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.050 * S, 0.055 * S], [0, 0.055 * S]], 10), matFrame);
    beaconBase.position.set(0.16 * S, L.mastTopY + 0.06 * S, L.drillZ);
    const beaconBulb = makeMesh('drill_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    beaconBulb.position.set(0.16 * S, L.mastTopY + 0.125 * S, L.drillZ);
    animGroup.add(beaconBase, beaconBulb);

    const cableGeo = makeTaperedTube([
        [-0.22 * S, L.deckY + 0.50 * S, L.chassisZ + 0.06 * S],
        [-0.26 * S, L.deckY + L.mastH * 0.34, L.chassisZ + 0.16 * S],
        [-0.22 * S, L.carriageY + 0.06 * S, L.drillZ - 0.05 * S]
    ], 0.020 * S, 12, 8);
    animGroup.add(makeMesh('drill_umbilical_cable', cableGeo, matRubber));
    cableGeo.dispose();

    // 5. Prismatic Drill Carriage & Continuous Rotary Helical Auger
    const carriagePivot = markNamedPart(mountPivotAtLocal('drill_carriage_pivot', animGroup, [0, L.carriageY, L.drillZ], {
        role: 'drill_carriage', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.26 * S, 0.18 * S] }, slideAxis: [0, 1, 0], defaultOpenRatio: 0
    }));

    const gearbox = markNamedPart(makeMesh('drill_gearbox_head', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matChassis));
    carriagePivot.add(gearbox);

    const bushingGeo = makeRoundedBox(0.105 * S, 0.18 * S, 0.115 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bush = makeMesh(`drill_rail_bushing_${sgn > 0 ? 'l' : 'r'}`, bushingGeo, matFrame);
        bush.position.set(sgn * L.railX, 0, 0);
        carriagePivot.add(bush);
    }
    bushingGeo.dispose();

    const matTelemetry = makeCanvasDecal('mat_drill_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RPM: 420', 22, 48, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('DEPTH 1.4M', 22, 86, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(22, 100, (w - 44) * 0.72, 14);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('drill_telemetry_screen', gearbox, matTelemetry, [0.22 * S, 0.11 * S], { face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: carriagePivot });

    const dialCapGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.032 * S], [0, 0.032 * S]], 14);
    dialCapGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('drill_torque_dial_housing', dialCapGeo, matFoil);
    dialBezel.position.set(0, -0.065 * S, 0.135 * S);
    carriagePivot.add(dialBezel);
    dialCapGeo.dispose();

    const matDial = makeCanvasDecal('mat_drill_torque_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6EAEF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('drill_torque_dial_face', dialBezel, matDial, [L.rDial * 1.75, L.rDial * 1.75], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: carriagePivot });

    // Rotary Drill Spindle (Centered Strictly at Local [0, 0, 0] around Y-axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', carriagePivot, [0, -0.14 * S, 0], {
        role: 'drill_auger', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chuckGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, -0.055 * S], [0.072 * S, -0.095 * S], [0, -0.095 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('drill_chuck_collar', chuckGeo, matAuger)));
    chuckGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.08 * S], [L.rAuger, -0.08 * S], [L.rAuger, -L.augerLen + 0.04 * S], [L.rAuger * 0.65, -L.augerLen], [0, -L.augerLen]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_shaft', shaftGeo, matAuger)));
    shaftGeo.dispose();

    const helixPts = [];
    const helixSteps = 26;
    const helixTurns = 4.0;
    const yTopHelix = -0.12 * S;
    const yBotHelix = -L.augerLen + 0.05 * S;
    for (let i = 0; i <= helixSteps; i++) {
        const t = i / helixSteps;
        const ang = t * Math.PI * 2 * helixTurns;
        const r = L.rFlute * (1.0 - 0.12 * t);
        helixPts.push([Math.cos(ang) * r, yTopHelix + (yBotHelix - yTopHelix) * t, Math.sin(ang) * r]);
    }
    const fluteGeo = makeTaperedTube(helixPts, 0.018 * S, 36, 6, { profile: 'ribbon', aspect: 1.5 });
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_flute', fluteGeo, matAuger)));
    fluteGeo.dispose();

    const crownBitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(6, L.rFlute * 0.92, L.rAuger * 1.08, 0.45), 0.06 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const crownBit = makeMesh('drill_coring_crown', crownBitGeo, matAuger);
    crownBit.position.set(0, -L.augerLen + 0.035 * S, 0);
    rotorPivot.add(crownBit);
    crownBitGeo.dispose();

    // 6. Optional Structure: Asymmetric Solar Wing & High-Gain Dish (-X Flank)
    if (L.hasSolarWing) {
        const wingBoom = makeMesh('drill_solar_boom', makeRoundedBox(0.32 * S, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.5), matFrame);
        wingBoom.position.set(-0.46 * S, L.deckY + 0.44 * S, L.chassisZ);
        animGroup.add(wingBoom);

        const solarPanel = markNamedPart(makeMesh('drill_solar_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.036 * S, 0.38 * S, 0.012 * S, 1, 2.5)), matFrame));
        solarPanel.position.set(-0.76 * S, L.deckY + 0.50 * S, L.chassisZ);
        solarPanel.rotation.z = 0.28;
        const solarCells = makeMesh('drill_solar_cells', makeRoundedBox(0.50 * S, 0.020 * S, 0.32 * S, 0.004 * S, 1, 2.6), matSolar);
        solarCells.position.set(0, 0.016 * S, 0);
        const solarGlass = makeMesh('drill_solar_glass', makeRoundedBox(0.51 * S, 0.008 * S, 0.33 * S, 0.002 * S, 1, 2.6), matGlass, false);
        solarGlass.position.set(0, 0.028 * S, 0);
        solarPanel.add(solarCells, solarGlass);
        animGroup.add(solarPanel);

        const dishMast = makeMesh('drill_dish_mast', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.24 * S], [0, 0.24 * S]], 8), matFrame);
        dishMast.position.set(-0.24 * S, L.deckY + 0.51 * S, L.chassisZ - 0.10 * S);
        animGroup.add(dishMast);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0.006 * S], [0.12 * S, 0.028 * S], [L.rDish, 0.068 * S],
            [L.rDish * 0.96, 0.078 * S], [0.11 * S, 0.038 * S], [0, 0.014 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('drill_comm_dish', dishGeo, matChassis));
        dishMesh.position.set(-0.24 * S, L.deckY + 0.76 * S, L.chassisZ - 0.10 * S);
        dishMesh.rotation.set(0.52, 0.35, 0.25);
        const feedHorn = makeMesh('drill_dish_feed', makeLatheProfile([[0, 0.01 * S], [0.014 * S, 0.01 * S], [0.014 * S, 0.09 * S], [0.024 * S, 0.11 * S], [0, 0.11 * S]], 8), matFoil);
        dishMesh.add(feedHorn);
        animGroup.add(dishMesh);
        dishGeo.dispose();
    }

    // 7. Optional Structure: Rotary 4-Tube Martian Sample Canister Carousel (+X Flank)
    if (L.hasCoreCarousel) {
        const pedestal = makeMesh('drill_carousel_pedestal', makeRoundedBox(0.28 * S, 0.12 * S, 0.28 * S, 0.02 * S, 1, 2.5), matFrame);
        pedestal.position.set(0.46 * S, L.deckY + 0.12 * S, L.chassisZ + 0.14 * S);
        animGroup.add(pedestal);

        const carouselPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.46 * S, L.deckY + 0.22 * S, L.chassisZ + 0.14 * S], {
            role: 'sample_carousel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCarousel, L.rCarousel * 0.84, 0.44), 0.042 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
        carouselPivot.add(markNamedPart(makeMesh('drill_carousel_wheel', wheelGeo, matAuger)));
        wheelGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.02 * S], [0.048 * S, -0.02 * S], [0.048 * S, 0.20 * S], [0, 0.20 * S]], 10);
        carouselPivot.add(makeMesh('drill_carousel_hub', hubGeo, matFrame));
        hubGeo.dispose();

        const tubeGlassGeo = makeLatheProfile([[0, 0], [L.rTube, 0], [L.rTube, 0.17 * S], [0, 0.17 * S]], 10);
        const corePlugGeo = makeLatheProfile([[0, 0.015 * S], [L.rTube * 0.72, 0.015 * S], [L.rTube * 0.72, 0.115 * S], [0, 0.115 * S]], 8);
        const capGeo = makeLatheProfile([[0, 0.165 * S], [L.rTube * 1.15, 0.165 * S], [L.rTube * 1.15, 0.195 * S], [0, 0.195 * S]], 10);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const tx = Math.cos(ang) * L.rCarousel * 0.60;
            const tz = Math.sin(ang) * L.rCarousel * 0.60;
            const plug = makeMesh(`drill_core_sample_${i + 1}`, corePlugGeo, matRegolith);
            plug.position.set(tx, 0.02 * S, tz);
            const tube = makeMesh(`drill_sample_tube_${i + 1}`, tubeGlassGeo, matGlass, false);
            tube.position.set(tx, 0.02 * S, tz);
            const cap = makeMesh(`drill_sample_cap_${i + 1}`, capGeo, matFoil);
            cap.position.set(tx, 0.02 * S, tz);
            carouselPivot.add(plug, tube, cap);
        }
        tubeGlassGeo.dispose();
        corePlugGeo.dispose();
        capGeo.dispose();
    }

    // 8. Sockets & Analytical Physics Colliders
    addSocket('port_a', animGroup, [-L.portX, L.deckY, L.chassisZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.deckY, L.chassisZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('drill_tip', rotorPivot, [0, -L.augerLen, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([mainDeck, rtgBody, boreCollar], { name: 'col_drill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownBridge], { name: 'col_drill_mast_top', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(carriagePivot, { name: 'col_drill_carriage', type: 'box', parentNode: carriagePivot, layer: 'mechanism' });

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