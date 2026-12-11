// Asset: rocket_reaction_wheel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_reaction_wheel',
    name: 'Rocket Reaction Wheel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rocket', 'reaction_wheel', 'gyroscope', 'spacecraft', 'aerospace', 'machinery', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_flight', 'gold_foil_sat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasProtectiveShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Flight Unit', values: { colorway: 'orbital_white', accentColor: '', spokeCount: 6, hasProtectiveShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Spoke Open', values: { colorway: 'titanium_flight', accentColor: '', spokeCount: 4, hasProtectiveShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Spoke Gold', values: { colorway: 'gold_foil_sat', accentColor: '', spokeCount: 8, hasProtectiveShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', spokeCount: 6, hasProtectiveShroud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Gold Flywheel', values: { colorway: 'gold_foil_sat', accentColor: '#FF9E2C', spokeCount: 6, hasProtectiveShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_star_tracker', 'spacecraft_rcs_thruster', 'satellite_solar_drive', 'lunar_gyro_compass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_flight', 'gold_foil_sat'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasProtectiveShroud = options.hasProtectiveShroud !== undefined ? Boolean(options.hasProtectiveShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasProtectiveShroud, nightMode, scale: S });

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
        orbital_white: { housing: '#DCE4EC', stator: '#3A414A', rotor: '#B8C4D0', brass: '#D4A24C', rubber: '#262B33', glow: '#00E5FF' },
        titanium_flight: { housing: '#6E7A8A', stator: '#2F3640', rotor: '#CBD5E1', brass: '#C98A3A', rubber: '#1F242B', glow: '#38BDF8' },
        gold_foil_sat: { housing: '#4A5260', stator: '#2B313B', rotor: '#D4A24C', brass: '#E8BC66', rubber: '#22262E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spokeCount,
        hasProtectiveShroud,
        footH: 0.05 * S,
        plinthY0: 0.04 * S,
        plinthH: 0.11 * S,
        plinthTopY: 0.15 * S,
        rPlinth: 0.64 * S,
        rStator: 0.34 * S,
        statorTopY: 0.44 * S,
        rotorY: 0.56 * S,
        rRotor: 0.48 * S,
        rRotorInner: 0.34 * S,
        rHub: 0.15 * S,
        rShroud: 0.55 * S,
        shroudTopY: 0.72 * S,
        portY: 0.30 * S,
        portOuterX: 0.56 * S,
        avionicsX: 0.16 * S,
        avionicsY: 0.28 * S,
        avionicsZ: 0.57 * S,
        avionicsW: 0.38 * S,
        avionicsH: 0.26 * S,
        avionicsD: 0.18 * S
    });

    const matRubber = makeMat('mat_rwa_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_rwa_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.45, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matStator = makeMat('mat_rwa_stator', 'metal_hardware', {
        color: pal.stator, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_rwa_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_rwa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrassStatic = makeMat('mat_rwa_brass_static', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_rwa_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rwa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rwa_rubber) matByName.mat_rwa_rubber.color.set(p.rubber);
        if (matByName.mat_rwa_housing) matByName.mat_rwa_housing.color.set(p.housing);
        if (matByName.mat_rwa_stator) matByName.mat_rwa_stator.color.set(p.stator);
        if (matByName.mat_rwa_rotor) matByName.mat_rwa_rotor.color.set(p.rotor);
        if (matByName.mat_rwa_brass) matByName.mat_rwa_brass.color.set(p.brass);
        if (matByName.mat_rwa_brass_static) matByName.mat_rwa_brass_static.color.set(p.brass);
        if (matByName.mat_rwa_glow) {
            matByName.mat_rwa_glow.color.set(g);
            setDayEmissive(matByName.mat_rwa_glow, g, 0.32);
            setNightEmissive(matByName.mat_rwa_glow, g, 1.60);
        }
    });

    // 1. Vibration-isolation feet & octagonal aerospace mounting plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.022 * S], [0.085 * S, 0.032 * S], [0.092 * S, L.footH], [0, L.footH]
    ], 12);
    const footCoords = [
        [-0.46 * S, 0.46 * S, 'fl'], [0.46 * S, 0.46 * S, 'fr'],
        [-0.46 * S, -0.46 * S, 'bl'], [0.46 * S, -0.46 * S, 'br']
    ];
    for (const [fx, fz, tag] of footCoords) {
        const foot = makeMesh(`rwa_iso_foot_${tag}`, footGeo, matRubber);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('rwa_base_plinth', plinthGeo, matStator));
    basePlinth.position.set(0, L.plinthY0 + L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const deckPlateGeo = makeLatheProfile([
        [0, 0], [0.50 * S, 0], [0.50 * S, 0.020 * S], [0.46 * S, 0.032 * S], [0, 0.032 * S]
    ], 24);
    const deckPlate = makeMesh('rwa_deck_plate', deckPlateGeo, matHousing);
    deckPlate.position.set(0, L.plinthTopY - 0.004 * S, 0);
    animGroup.add(deckPlate);
    deckPlateGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]
    ], 6);
    for (const [bx, bz, tag] of footCoords) {
        const bolt = makeMesh(`rwa_anchor_bolt_${tag}`, boltGeo, matBrassStatic);
        bolt.position.set(bx, L.plinthTopY - 0.004 * S, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Central brushless torque-motor stator drum & cooling rings
    const statorGeo = makeLatheProfile([
        [0, 0],
        [L.rStator + 0.04 * S, 0],
        [L.rStator + 0.04 * S, 0.045 * S],
        [L.rStator, 0.065 * S],
        [L.rStator, 0.21 * S],
        [L.rStator - 0.05 * S, 0.24 * S],
        [L.rStator - 0.05 * S, 0.285 * S],
        [0.19 * S, 0.305 * S],
        [0, 0.305 * S]
    ], 24);
    const statorDrum = markNamedPart(makeMesh('rwa_stator_drum', statorGeo, matStator));
    statorDrum.position.set(0, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(statorDrum);
    statorGeo.dispose();

    const statorFinGeo = new THREE.TorusGeometry(L.rStator + 0.008 * S, 0.014 * S, 8, 24);
    statorFinGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const finRing = makeMesh(`rwa_stator_rib_${i + 1}`, statorFinGeo, matHousing);
        finRing.position.set(0, L.plinthTopY + (0.105 + i * 0.075) * S, 0);
        animGroup.add(finRing);
    }
    statorFinGeo.dispose();

    // Side umbilical / thermal-loop pipe flanges
    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S],
        [0.088 * S, 0.036 * S], [0.088 * S, 0.20 * S],
        [0.118 * S, 0.20 * S], [0.118 * S, 0.24 * S], [0.06 * S, 0.24 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`rwa_umbilical_port_${sgn < 0 ? 'l' : 'r'}`, flangeGeo, matHousing));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rStator - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Front-right asymmetric avionics telemetry console (strictly below rotorY sweep & outside rRotor)
    const avionicsApron = makeMesh('rwa_avionics_apron', makeRoundedBox(0.44 * S, 0.08 * S, 0.24 * S, 0.018 * S, 2, 2.5), matStator);
    avionicsApron.position.set(L.avionicsX, L.plinthY0 + 0.04 * S, L.avionicsZ);
    animGroup.add(avionicsApron);

    const avionicsBox = markNamedPart(makeMesh('rwa_avionics_console', bakeConvexEdgeHighlight(makeRoundedBox(L.avionicsW, L.avionicsH, L.avionicsD, 0.024 * S, 2, 2.55)), matHousing));
    avionicsBox.position.set(L.avionicsX, L.avionicsY, L.avionicsZ);
    animGroup.add(avionicsBox);

    const matTelemetry = makeCanvasDecal('mat_rwa_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3B52';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('RWA-03 ATTITUDE', 26, 48, w - 52);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('4200 RPM  LOCK', 26, 82, w - 52);
        for (let b = 0; b < 7; b++) {
            const bh = 28 + ((b * 19 + 14) % 72);
            ctx2d.fillStyle = b >= 5 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(28 + b * 32, h - 26 - bh, 22, bh);
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath(); ctx2d.arc(w - 92, h - 92, 54, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w - 156, h - 92); ctx2d.lineTo(w - 28, h - 92); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w - 92, h - 156); ctx2d.lineTo(w - 92, h - 28); ctx2d.stroke();
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rwa_telemetry_screen', avionicsBox, matTelemetry, [0.30 * S, 0.16 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Proud perimeter bezel strips framing the telemetry screen (zero decal occlusion)
    const hTrimGeo = makeRoundedBox(0.32 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const vTrimGeo = makeRoundedBox(0.014 * S, 0.175 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const frontZ = L.avionicsZ + L.avionicsD * 0.5 + 0.008 * S;
    for (const sy of [-1, 1]) {
        const bar = makeMesh(`rwa_screen_trim_h_${sy > 0 ? 't' : 'b'}`, hTrimGeo, matStator);
        bar.position.set(L.avionicsX, L.avionicsY + sy * 0.092 * S, frontZ);
        animGroup.add(bar);
    }
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`rwa_screen_trim_v_${sx > 0 ? 'l' : 'r'}`, vTrimGeo, matStator);
        bar.position.set(L.avionicsX + sx * 0.162 * S, L.avionicsY, frontZ);
        animGroup.add(bar);
    }
    hTrimGeo.dispose();
    vTrimGeo.dispose();

    // Circular analog torque/RPM dial mounted on front-left stator bracket
    const dialHousingGeo = makeLatheProfile([
        [0, -0.05 * S], [0.095 * S, -0.05 * S], [0.095 * S, 0.03 * S], [0.086 * S, 0.04 * S], [0, 0.04 * S]
    ], 18);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const rpmDialCap = markNamedPart(makeMesh('rwa_rpm_dial_housing', dialHousingGeo, matStator));
    rpmDialCap.position.set(-0.22 * S, 0.28 * S, 0.34 * S);
    animGroup.add(rpmDialCap);
    dialHousingGeo.dispose();

    const dialRimGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 20);
    const dialRim = makeMesh('rwa_rpm_dial_rim', dialRimGeo, matBrassStatic);
    dialRim.position.set(-0.22 * S, 0.28 * S, 0.382 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    const matRpmGauge = makeCanvasDecal('mat_rwa_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NM', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('rwa_rpm_gauge_face', rpmDialCap, matRpmGauge, [0.155 * S, 0.155 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Braided power conduit linking avionics console to stator drum
    const conduitGeo = makeTaperedTube([
        [L.avionicsX - 0.12 * S, L.avionicsY - 0.02 * S, L.avionicsZ - 0.06 * S],
        [L.avionicsX - 0.18 * S, L.avionicsY - 0.06 * S, 0.42 * S],
        [0.06 * S, 0.24 * S, 0.32 * S]
    ], 0.024 * S, 14, 8);
    animGroup.add(makeMesh('rwa_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 4. Rear thermal radiator manifold, cooling fins, caution stencil & offset beacon mast (back_34 detail)
    const rearManifold = markNamedPart(makeMesh('rwa_rear_radiator', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.16 * S, 0.020 * S, 2, 2.5)), matStator));
    rearManifold.position.set(0, 0.27 * S, -0.46 * S);
    animGroup.add(rearManifold);

    const coolFinGeo = makeRoundedBox(0.34 * S, 0.018 * S, 0.055 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rwa_rear_fin_${f + 1}`, coolFinGeo, matHousing);
        fin.position.set(0, 0.19 * S + f * 0.052 * S, -0.555 * S);
        animGroup.add(fin);
    }
    coolFinGeo.dispose();

    const matCaution = makeCanvasDecal('mat_rwa_caution', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        for (let i = -h; i < w; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 18, 0);
            ctx2d.lineTo(i - 22, h); ctx2d.lineTo(i - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(16, 26, w - 32, h - 52);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH TORQUE', w * 0.5, h * 0.62, w - 48);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('rwa_rear_caution', rearManifold, matCaution, [0.28 * S, 0.10 * S], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Offset telemetry status beacon mast (outside rotor & shroud sweep cylinder)
    const mastX = -0.46 * S;
    const mastZ = -0.44 * S;
    const mastPostGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.042 * S, 0.05 * S], [0.026 * S, 0.07 * S],
        [0.024 * S, 0.48 * S], [0.045 * S, 0.50 * S], [0.045 * S, 0.53 * S], [0, 0.53 * S]
    ], 12);
    const mastPost = markNamedPart(makeMesh('rwa_beacon_mast', mastPostGeo, matStator));
    mastPost.position.set(mastX, L.plinthTopY - 0.01 * S, mastZ);
    animGroup.add(mastPost);
    mastPostGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('rwa_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
    beaconDome.position.set(mastX, L.plinthTopY + 0.55 * S, mastZ);
    animGroup.add(beaconDome);

    // 5. Primary Spinning Reaction Flywheel (rotor_pivot, centered at [0, 0, 0], radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'flywheel_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.15 * S],
        [0.11 * S, -0.15 * S],
        [0.11 * S, -0.08 * S],
        [L.rHub, -0.065 * S],
        [L.rHub, 0.065 * S],
        [0.115 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('rwa_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    // Closed watertight flywheel inertia rim ring
    const rimH = 0.082 * S;
    const rimGeo = makeLatheProfile([
        [L.rRotorInner, -rimH * 0.72],
        [L.rRotorInner + 0.025 * S, -rimH],
        [L.rRotor - 0.022 * S, -rimH],
        [L.rRotor, -rimH * 0.75],
        [L.rRotor, rimH * 0.75],
        [L.rRotor - 0.022 * S, rimH],
        [L.rRotorInner + 0.025 * S, rimH],
        [L.rRotorInner, rimH * 0.72],
        [L.rRotorInner, -rimH * 0.72]
    ], 32);
    rotorPivot.add(markNamedPart(makeMesh('rwa_flywheel_rim', rimGeo, matRotor)));
    rimGeo.dispose();

    // Heavy brass/tungsten outer inertia band embedded into flywheel rim
    const inertiaBandGeo = makeLatheProfile([
        [L.rRotor - 0.008 * S, -rimH * 0.42],
        [L.rRotor + 0.014 * S, -rimH * 0.34],
        [L.rRotor + 0.014 * S, rimH * 0.34],
        [L.rRotor - 0.008 * S, rimH * 0.42],
        [L.rRotor - 0.008 * S, -rimH * 0.42]
    ], 32);
    rotorPivot.add(makeMesh('rwa_inertia_band', inertiaBandGeo, matBrass));
    inertiaBandGeo.dispose();

    // Optical tachometer encoder glow ring on hub shoulder
    const encoderRingGeo = new THREE.TorusGeometry(0.132 * S, 0.011 * S, 8, 24);
    encoderRingGeo.rotateX(Math.PI * 0.5);
    const encoderRing = makeMesh('rwa_encoder_glow_ring', encoderRingGeo, matGlow, false);
    encoderRing.position.set(0, 0.082 * S, 0);
    rotorPivot.add(encoderRing);
    encoderRingGeo.dispose();

    // Radial spokes & rim balance weights driven by spokeCount knob
    const spokeLen = (L.rRotorInner - 0.09 * S) + 0.04 * S;
    const spokeMidR = 0.09 * S + spokeLen * 0.5 - 0.01 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.042 * S, 0.052 * S, 0.010 * S, 1, 2.5));
    const weightGeo = makeRoundedBox(0.062 * S, 0.028 * S, 0.085 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`rwa_spoke_${i + 1}`, spokeGeo, matStator);
        spoke.position.set(Math.cos(ang) * spokeMidR, 0, Math.sin(ang) * spokeMidR);
        spoke.rotation.y = -ang;
        rotorPivot.add(spoke);

        const weight = makeMesh(`rwa_balance_weight_${i + 1}`, weightGeo, matBrass);
        const wR = (L.rRotorInner + L.rRotor) * 0.5;
        weight.position.set(Math.cos(ang) * wR, rimH + 0.006 * S, Math.sin(ang) * wR);
        weight.rotation.y = -ang;
        rotorPivot.add(weight);
    }
    spokeGeo.dispose();
    weightGeo.dispose();

    // 6. Concentric counter-rotating inner magnetic encoder cap (ring_inner_pivot)
    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.rotorY + 0.098 * S, 0], {
        role: 'encoder_cap', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const capGeo = makeLatheProfile([
        [0, -0.015 * S], [0.086 * S, -0.015 * S], [0.086 * S, 0.020 * S], [0.068 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    innerRingPivot.add(makeMesh('rwa_magnetic_cap', capGeo, matBrass));
    capGeo.dispose();
    const capPinGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.5);
    const capPin = makeMesh('rwa_cap_index_bar', capPinGeo, matStator);
    capPin.position.set(0, 0.034 * S, 0);
    innerRingPivot.add(capPin);
    capPinGeo.dispose();

    // 7. Structural Toggle: Semi-Open Aerospace Containment Shroud & Glass Inspection Dome
    if (L.hasProtectiveShroud) {
        const shroudRingGeo = new THREE.TorusGeometry(L.rShroud, 0.026 * S, 10, 32);
        shroudRingGeo.rotateX(Math.PI * 0.5);
        const shroudRing = markNamedPart(makeMesh('rwa_shroud_ring', shroudRingGeo, matHousing));
        shroudRing.position.set(0, L.shroudTopY, 0);
        animGroup.add(shroudRing);
        shroudRingGeo.dispose();

        const pylonAngles = [Math.PI / 6, Math.PI * 5 / 6, Math.PI * 3 / 2];
        for (let p = 0; p < pylonAngles.length; p++) {
            const a = pylonAngles[p];
            const px = Math.cos(a) * L.rShroud;
            const pz = Math.sin(a) * L.rShroud;
            makeStrutBetween(
                `rwa_shroud_pylon_${p + 1}`,
                [px * 1.03, L.plinthTopY - 0.01 * S, pz * 1.03],
                [px, L.shroudTopY, pz],
                [0.028 * S, 0.022 * S],
                matStator,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `rwa_shroud_arch_${p + 1}`,
                [px, L.shroudTopY, pz],
                [Math.cos(a) * 0.11 * S, L.shroudTopY + 0.075 * S, Math.sin(a) * 0.11 * S],
                [0.020 * S, 0.016 * S],
                matHousing,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const tachCollarGeo = makeLatheProfile([
            [0, 0], [0.125 * S, 0], [0.125 * S, 0.032 * S], [0.095 * S, 0.052 * S], [0, 0.052 * S]
        ], 18);
        const tachCollar = markNamedPart(makeMesh('rwa_laser_tach_hub', tachCollarGeo, matStator));
        tachCollar.position.set(0, L.shroudTopY + 0.056 * S, 0);
        animGroup.add(tachCollar);
        tachCollarGeo.dispose();

        const tachLed = makeMesh('rwa_tach_led', new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
        tachLed.position.set(0, L.shroudTopY + 0.115 * S, 0);
        animGroup.add(tachLed);

        // Shallow polycarbonate inspection viewport dome (FrontSide, depthWrite: false)
        const domeGeo = makeLatheProfile([
            [0.115 * S, 0.058 * S],
            [0.24 * S, 0.052 * S],
            [0.38 * S, 0.036 * S],
            [0.50 * S, 0.014 * S],
            [L.rShroud - 0.01 * S, 0]
        ], 28);
        const viewportDome = markNamedPart(makeMesh('rwa_viewport_dome', domeGeo, matGlass, false));
        viewportDome.position.set(0, L.shroudTopY, 0);
        animGroup.add(viewportDome);
        domeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portOuterX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portOuterX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, statorDrum, rearManifold], { name: 'col_rwa_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_rwa_rotor', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(avionicsBox, { name: 'col_rwa_avionics', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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