// Asset: solid_rocket_booster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Segmented SRB on Launch Hold-Down Plinth

export const meta = {
    id: 'solid_rocket_booster',
    name: 'Solid Rocket Booster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'thruster_mount'],
    sceneTags: ['rocket', 'booster', 'srb', 'space', 'launchpad', 'aerospace', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_heritage', options: ['nasa_heritage', 'orbital_slate', 'prototype_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        segmentCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasAttachStruts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage 4-Segment SRB', values: { colorway: 'nasa_heritage', accentColor: '', heightRatio: 1.0, segmentCount: 4, hasAttachStruts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Segment Test', values: { colorway: 'prototype_amber', accentColor: '', heightRatio: 0.9, segmentCount: 3, hasAttachStruts: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy 5-Segment SLS', values: { colorway: 'nasa_heritage', accentColor: '', heightRatio: 1.15, segmentCount: 5, hasAttachStruts: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Launch Standby', values: { colorway: 'orbital_slate', accentColor: '#00E5FF', heightRatio: 1.05, segmentCount: 4, hasAttachStruts: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Orbital Stack', values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', heightRatio: 1.0, segmentCount: 5, hasAttachStruts: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_launch_gantry', 'liquid_fuel_core_stage', 'cryogenic_propellant_tank', 'mission_control_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_heritage', 'orbital_slate', 'prototype_amber'], 'nasa_heritage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heightRatio = clamp(options.heightRatio, 0.9, 1.15, 1.0);
    const segmentCount = clampInt(options.segmentCount, 3, 5, 4);
    const hasAttachStruts = options.hasAttachStruts !== undefined ? Boolean(options.hasAttachStruts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, heightRatio, segmentCount, hasAttachStruts, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_heritage: { casing: '#EAEFF5', stripe: '#D9532F', steel: '#B8C4D0', dark: '#2E343E', plinth: '#525964', glow: '#FF9E2C' },
        orbital_slate: { casing: '#4A5362', stripe: '#2F6FD6', steel: '#C8D2DC', dark: '#20252E', plinth: '#3B424E', glow: '#00E5FF' },
        prototype_amber: { casing: '#E8E0CE', stripe: '#C93B4B', steel: '#D4A24C', dark: '#2B3038', plinth: '#4D525B', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_heritage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepH = 0.48 * S;
    const plinthH = 2.40 * S;
    const aftSkirtBaseY = plinthH + 1.85 * S;
    const aftSkirtH = 2.40 * S;
    const motorBaseY = aftSkirtBaseY + aftSkirtH;
    const motorH = 14.50 * S * heightRatio;
    const motorTopY = motorBaseY + motorH;
    const fwdSkirtH = 2.60 * S;
    const frustumBaseY = motorTopY + fwdSkirtH;
    const frustumH = 2.40 * S;
    const noseBaseY = frustumBaseY + frustumH;
    const noseH = 2.15 * S;
    const noseTipY = noseBaseY + noseH;

    const L = strictLayout({
        S, heightRatio, segmentCount, hasAttachStruts,
        stepH, plinthW: 8.60 * S, plinthH, plinthD: 8.60 * S,
        rMotor: 1.88 * S, rSkirtBot: 2.45 * S, rFrustumTop: 1.02 * S,
        rNozzleThroat: 0.78 * S, rNozzleExit: 1.68 * S,
        aftSkirtBaseY, aftSkirtH, motorBaseY, motorH, motorTopY,
        fwdSkirtH, frustumBaseY, frustumH, noseBaseY, noseH, noseTipY,
        nozzleExitY: plinthH + 0.42 * S,
        probeH: 1.10 * S
    });

    const matCasing = makeMat('mat_srb_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_srb_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.42, metalness: 0.08
    });
    const matSteel = makeMat('mat_srb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_srb_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_srb_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04
    });
    const matGlow = makeMat('mat_srb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_heritage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_srb_casing) matByName.mat_srb_casing.color.set(p.casing);
        if (matByName.mat_srb_stripe) matByName.mat_srb_stripe.color.set(p.stripe);
        if (matByName.mat_srb_steel) matByName.mat_srb_steel.color.set(p.steel);
        if (matByName.mat_srb_dark) matByName.mat_srb_dark.color.set(p.dark);
        if (matByName.mat_srb_plinth) matByName.mat_srb_plinth.color.set(p.plinth);
        if (matByName.mat_srb_beacon) {
            matByName.mat_srb_beacon.color.set(g);
            setDayEmissive(matByName.mat_srb_beacon, g, 0.32);
            setNightEmissive(matByName.mat_srb_beacon, g, 1.65);
        }
    });

    const radialMain = lodSeg(24, 14);
    const radialTrim = lodSeg(16, 10);

    // 1. Concrete Blast Plinth & Hold-Down Stand
    const baseApron = markNamedPart(makeMesh('srb_base_apron', makeRoundedBox(L.plinthW + 1.40 * S, L.stepH, L.plinthD + 1.40 * S, 0.12 * S, 1, 2.5), matPlinth));
    baseApron.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseApron);

    const plinthBodyH = L.plinthH - L.stepH + 0.04 * S;
    const plinth = markNamedPart(makeMesh('srb_blast_plinth', makeRoundedBox(L.plinthW, plinthBodyH, L.plinthD, 0.16 * S, 2, 2.5, 0.94), matPlinth));
    plinth.position.set(0, L.stepH + plinthBodyH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const entryPortal = markNamedPart(makeMesh('srb_entry_portal', makeRecessedPanel(2.10 * S, 1.45 * S, 0.58 * S, 0.24 * S, 0.38 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, L.stepH + 0.82 * S, L.plinthD * 0.485 + 0.10 * S);
    animGroup.add(entryPortal);

    const blastHood = markNamedPart(makeMesh('srb_blast_deflector_hood', makeRoundedBox(3.40 * S, 1.55 * S, 1.35 * S, 0.12 * S, 2, 2.4, 0.78), matDark));
    blastHood.position.set(0, L.stepH + 0.75 * S, -L.plinthD * 0.46 - 0.32 * S);
    animGroup.add(blastHood);

    const buttressGeo = makeRoundedBox(0.85 * S, plinthBodyH - 0.14 * S, 0.85 * S, 0.10 * S, 1, 2.5, 0.84);
    for (const [bi, bx, bz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const b = makeMesh(`srb_plinth_buttress_${bi}`, buttressGeo, matDark);
        b.position.set(bx * (L.plinthW * 0.46), L.stepH + (plinthBodyH - 0.14 * S) * 0.5, bz * (L.plinthD * 0.46));
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const deckRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSkirtBot + 1.05 * S, 0],
        [L.rSkirtBot + 1.05 * S, 0.34 * S],
        [L.rSkirtBot + 0.88 * S, 0.52 * S],
        [L.rNozzleExit + 0.42 * S, 0.52 * S],
        [L.rNozzleExit + 0.26 * S, 0.18 * S],
        [0, 0.18 * S]
    ], radialMain);
    const holdDownDeck = markNamedPart(makeMesh('srb_holddown_deck_ring', bakeConvexEdgeHighlight(deckRingGeo), matDark));
    holdDownDeck.position.set(0, L.plinthH - 0.04 * S, 0);
    animGroup.add(holdDownDeck);
    deckRingGeo.dispose();

    const postH = L.aftSkirtBaseY - L.plinthH + 0.32 * S;
    const postGeo = makeRoundedBox(0.68 * S, postH, 0.68 * S, 0.08 * S, 2, 2.5, 0.82);
    const gussetGeo = makeRoundedBox(0.28 * S, postH * 0.72, 0.92 * S, 0.05 * S, 1, 2.5, 0.68);
    for (let pi = 0; pi < 4; pi++) {
        const ang = (pi * Math.PI * 0.5) + Math.PI * 0.25;
        const rPost = L.rSkirtBot + 0.10 * S;
        const px = Math.cos(ang) * rPost;
        const pz = Math.sin(ang) * rPost;
        const post = markNamedPart(makeMesh(`srb_holddown_post_${pi + 1}`, postGeo, matSteel));
        post.position.set(px, L.plinthH + postH * 0.5 - 0.06 * S, pz);
        post.rotation.y = -ang;
        animGroup.add(post);

        const gus = makeMesh(`srb_holddown_gusset_${pi + 1}`, gussetGeo, matDark);
        gus.position.set(Math.cos(ang) * (rPost + 0.36 * S), L.plinthH + postH * 0.32, Math.sin(ang) * (rPost + 0.36 * S));
        gus.rotation.y = Math.atan2(px, pz);
        animGroup.add(gus);
    }
    postGeo.dispose();
    gussetGeo.dispose();

    const lampGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
    for (const [li, lx] of [[1, -1.35 * S], [2, 1.35 * S]]) {
        const lamp = makeMesh(`srb_pad_status_lamp_${li}`, lampGeo, matGlow, false);
        lamp.position.set(lx, L.stepH + 1.50 * S, L.plinthD * 0.495 + 0.04 * S);
        animGroup.add(lamp);
    }
    lampGeo.dispose();

    // 2. Gimbaled Carbon-Phenolic Exhaust Nozzle & TVC Actuators
    const nozH = (L.aftSkirtBaseY + 0.48 * S) - L.nozzleExitY;
    const nozzleGeo = makeLatheProfile([
        [0, nozH],
        [L.rNozzleThroat * 1.18, nozH],
        [L.rNozzleThroat, nozH * 0.78],
        [L.rNozzleExit * 0.78, nozH * 0.40],
        [L.rNozzleExit, 0.08 * S],
        [L.rNozzleExit - 0.06 * S, 0],
        [L.rNozzleExit - 0.22 * S, 0.04 * S],
        [L.rNozzleThroat * 0.82, nozH * 0.72],
        [0, nozH * 0.72]
    ], radialMain);
    const nozzle = markNamedPart(makeMesh('srb_exhaust_nozzle', bakeConvexEdgeHighlight(nozzleGeo), matDark));
    nozzle.position.set(0, L.nozzleExitY, 0);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const nozRingGeo = makeLatheProfile([
        [L.rNozzleExit * 0.80, 0],
        [L.rNozzleExit * 0.90, 0],
        [L.rNozzleExit * 0.90, 0.20 * S],
        [L.rNozzleExit * 0.80, 0.20 * S]
    ], radialMain);
    const nozRing = makeMesh('srb_nozzle_stiffener_ring', nozRingGeo, matSteel);
    nozRing.position.set(0, L.nozzleExitY + nozH * 0.34, 0);
    animGroup.add(nozRing);
    nozRingGeo.dispose();

    for (const [ti, ang] of [[1, 0.42], [2, -2.15]]) {
        const pTop = [Math.cos(ang) * (L.rSkirtBot * 0.76), L.aftSkirtBaseY + 0.25 * S, Math.sin(ang) * (L.rSkirtBot * 0.76)];
        const pBot = [Math.cos(ang) * (L.rNozzleExit * 0.86), L.nozzleExitY + nozH * 0.44, Math.sin(ang) * (L.rNozzleExit * 0.86)];
        makeStrutBetween(`srb_tvc_actuator_${ti}`, pTop, pBot, [0.11 * S, 0.085 * S], matSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
    }

    // 3. Flared Aft Skirt & Aft BSM Separation Pods
    const aftSkirtGeo = makeLatheProfile([
        [0, 0],
        [L.rSkirtBot, 0],
        [L.rSkirtBot, 0.28 * S],
        [L.rMotor + 0.06 * S, L.aftSkirtH - 0.16 * S],
        [L.rMotor, L.aftSkirtH],
        [0, L.aftSkirtH]
    ], radialMain);
    const aftSkirt = markNamedPart(makeMesh('srb_aft_skirt', bakeConvexEdgeHighlight(aftSkirtGeo), matCasing));
    aftSkirt.position.set(0, L.aftSkirtBaseY, 0);
    animGroup.add(aftSkirt);
    aftSkirtGeo.dispose();

    const aftFlangeGeo = makeLatheProfile([
        [L.rSkirtBot - 0.12 * S, 0],
        [L.rSkirtBot + 0.16 * S, 0],
        [L.rSkirtBot + 0.16 * S, 0.26 * S],
        [L.rSkirtBot - 0.08 * S, 0.26 * S]
    ], radialMain);
    const aftFlange = makeMesh('srb_aft_skirt_flange', aftFlangeGeo, matDark);
    aftFlange.position.set(0, L.aftSkirtBaseY - 0.02 * S, 0);
    animGroup.add(aftFlange);
    aftFlangeGeo.dispose();

    const bsmPodGeo = makeRoundedBox(0.36 * S, 0.92 * S, 0.34 * S, 0.08 * S, 1, 2.4, 0.72);
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5;
        const rBsm = (L.rSkirtBot + L.rMotor) * 0.5 + 0.06 * S;
        const pod = makeMesh(`srb_aft_bsm_${bi + 1}`, bsmPodGeo, matDark);
        pod.position.set(Math.cos(ang) * rBsm, L.aftSkirtBaseY + L.aftSkirtH * 0.54, Math.sin(ang) * rBsm);
        pod.rotation.y = -ang + Math.PI * 0.5;
        pod.rotation.x = 0.22;
        animGroup.add(pod);
    }
    bsmPodGeo.dispose();

    // 4. Segmented Solid Rocket Motor Casing, Field Joints & Roll-Pattern Bands
    const casingGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rMotor, -0.06 * S],
        [L.rMotor, L.motorH + 0.06 * S],
        [0, L.motorH + 0.06 * S]
    ], radialMain);
    const motorCasing = markNamedPart(makeMesh('srb_motor_casing', casingGeo, matCasing));
    motorCasing.position.set(0, L.motorBaseY, 0);
    animGroup.add(motorCasing);
    casingGeo.dispose();

    const jointRingGeo = makeLatheProfile([
        [L.rMotor - 0.04 * S, 0],
        [L.rMotor + 0.085 * S, 0.04 * S],
        [L.rMotor + 0.085 * S, 0.30 * S],
        [L.rMotor - 0.04 * S, 0.34 * S]
    ], radialMain);
    const pinBandGeo = makeLatheProfile([
        [L.rMotor + 0.065 * S, 0],
        [L.rMotor + 0.120 * S, 0.02 * S],
        [L.rMotor + 0.120 * S, 0.10 * S],
        [L.rMotor + 0.065 * S, 0.12 * S]
    ], radialMain);
    for (let ji = 1; ji < L.segmentCount; ji++) {
        const jy = L.motorBaseY + (L.motorH * ji) / L.segmentCount;
        const jRing = markNamedPart(makeMesh(`srb_field_joint_${ji}`, jointRingGeo, matSteel));
        jRing.position.set(0, jy - 0.17 * S, 0);
        const pBand = makeMesh(`srb_field_pin_band_${ji}`, pinBandGeo, matDark);
        pBand.position.set(0, jy - 0.06 * S, 0);
        animGroup.add(jRing, pBand);
    }
    jointRingGeo.dispose();
    pinBandGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rMotor - 0.02 * S, 0],
        [L.rMotor + 0.032 * S, 0.02 * S],
        [L.rMotor + 0.032 * S, 0.72 * S],
        [L.rMotor - 0.02 * S, 0.74 * S]
    ], radialMain);
    const lowerBand = markNamedPart(makeMesh('srb_roll_band_lower', bandGeo, matStripe));
    lowerBand.position.set(0, L.motorBaseY + L.motorH * 0.12, 0);
    const upperBand = markNamedPart(makeMesh('srb_roll_band_upper', bandGeo, matStripe));
    upperBand.position.set(0, L.motorBaseY + L.motorH * 0.84, 0);
    animGroup.add(lowerBand, upperBand);
    bandGeo.dispose();

    const stiffGeo = makeLatheProfile([
        [L.rMotor - 0.02 * S, 0],
        [L.rMotor + 0.075 * S, 0.02 * S],
        [L.rMotor + 0.075 * S, 0.14 * S],
        [L.rMotor - 0.02 * S, 0.16 * S]
    ], radialMain);
    for (let si = 0; si < 3; si++) {
        const sRing = makeMesh(`srb_stiffener_ring_${si + 1}`, stiffGeo, matDark);
        sRing.position.set(0, L.motorBaseY + 0.55 * S + si * 0.42 * S, 0);
        animGroup.add(sRing);
    }
    stiffGeo.dispose();

    // 5. Asymmetric +X Systems Tunnel & Cable Clamps
    const tunnelBotY = L.aftSkirtBaseY + L.aftSkirtH * 0.50;
    const tunnelTopY = L.motorTopY + L.fwdSkirtH * 0.85;
    const tunnelH = tunnelTopY - tunnelBotY;
    const systemsTunnel = markNamedPart(makeMesh('srb_systems_tunnel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, tunnelH, 0.42 * S, 0.07 * S, 2, 2.5)), matDark));
    systemsTunnel.position.set(L.rMotor + 0.10 * S, tunnelBotY + tunnelH * 0.5, 0);
    animGroup.add(systemsTunnel);

    const clampGeo = makeRoundedBox(0.44 * S, 0.24 * S, 0.54 * S, 0.05 * S, 1, 2.5);
    for (let ci = 0; ci < 4; ci++) {
        const cy = L.motorBaseY + L.motorH * (0.16 + ci * 0.22);
        const cl = makeMesh(`srb_tunnel_clamp_${ci + 1}`, clampGeo, matSteel);
        cl.position.set(L.rMotor + 0.11 * S, cy, 0);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const junctionBox = markNamedPart(makeMesh('srb_avionics_junction', makeRoundedBox(0.50 * S, 0.92 * S, 0.62 * S, 0.08 * S, 2, 2.5), matSteel));
    junctionBox.position.set(L.rMotor + 0.14 * S, L.motorTopY + L.fwdSkirtH * 0.46, 0);
    animGroup.add(junctionBox);

    // 6. Forward Skirt, Frustum, Forward BSM Pods & Ogive Nose Cap
    const fwdSkirtGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rMotor + 0.04 * S, -0.05 * S],
        [L.rMotor + 0.04 * S, 0.22 * S],
        [L.rMotor, 0.28 * S],
        [L.rMotor, L.fwdSkirtH + 0.04 * S],
        [0, L.fwdSkirtH + 0.04 * S]
    ], radialMain);
    const fwdSkirt = markNamedPart(makeMesh('srb_fwd_skirt', fwdSkirtGeo, matCasing));
    fwdSkirt.position.set(0, L.motorTopY, 0);
    animGroup.add(fwdSkirt);
    fwdSkirtGeo.dispose();

    const avionicsDoor = markNamedPart(makeMesh('srb_fwd_avionics_door', makeRecessedPanel(1.05 * S, 1.25 * S, 0.34 * S, 0.14 * S, 0.18 * S, 0.04 * S), matDark));
    avionicsDoor.position.set(0, L.motorTopY + L.fwdSkirtH * 0.52, L.rMotor - 0.02 * S);
    animGroup.add(avionicsDoor);

    const teleStrip = makeMesh('srb_telemetry_strip', makeRoundedBox(0.58 * S, 0.14 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlow, false);
    teleStrip.position.set(0, L.motorTopY + L.fwdSkirtH * 0.84, L.rMotor + 0.01 * S);
    animGroup.add(teleStrip);

    const frustumGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rMotor + 0.04 * S, -0.04 * S],
        [L.rMotor + 0.04 * S, 0.16 * S],
        [L.rMotor, 0.22 * S],
        [L.rFrustumTop, L.frustumH + 0.04 * S],
        [0, L.frustumH + 0.04 * S]
    ], radialMain);
    const frustum = markNamedPart(makeMesh('srb_frustum', bakeConvexEdgeHighlight(frustumGeo), matCasing));
    frustum.position.set(0, L.frustumBaseY, 0);
    animGroup.add(frustum);
    frustumGeo.dispose();

    const recBandGeo = makeLatheProfile([
        [L.rFrustumTop + 0.36 * S, 0],
        [L.rFrustumTop + 0.44 * S, 0.02 * S],
        [L.rFrustumTop + 0.22 * S, 0.52 * S],
        [L.rFrustumTop + 0.14 * S, 0.54 * S]
    ], radialMain);
    const recBand = makeMesh('srb_recovery_band', recBandGeo, matStripe);
    recBand.position.set(0, L.frustumBaseY + L.frustumH * 0.54, 0);
    animGroup.add(recBand);
    recBandGeo.dispose();

    const fwdBsmGeo = makeRoundedBox(0.28 * S, 0.68 * S, 0.26 * S, 0.06 * S, 1, 2.4, 0.72);
    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
        const rFbsm = (L.rMotor + L.rFrustumTop) * 0.5 + 0.05 * S;
        const fPod = makeMesh(`srb_fwd_bsm_${fi + 1}`, fwdBsmGeo, matDark);
        fPod.position.set(Math.cos(ang) * rFbsm, L.frustumBaseY + L.frustumH * 0.42, Math.sin(ang) * rFbsm);
        fPod.rotation.y = -ang + Math.PI * 0.5;
        fPod.rotation.x = -0.34;
        animGroup.add(fPod);
    }
    fwdBsmGeo.dispose();

    const noseCapGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rFrustumTop + 0.03 * S, -0.05 * S],
        [L.rFrustumTop + 0.03 * S, 0.14 * S],
        [L.rFrustumTop * 0.88, L.noseH * 0.36],
        [L.rFrustumTop * 0.58, L.noseH * 0.72],
        [L.rFrustumTop * 0.24, L.noseH * 0.94],
        [0, L.noseH]
    ], radialMain);
    const noseCap = markNamedPart(makeMesh('srb_nose_cap', bakeConvexEdgeHighlight(noseCapGeo), matCasing));
    noseCap.position.set(0, L.noseBaseY, 0);
    animGroup.add(noseCap);
    noseCapGeo.dispose();

    const probeGeo = makeLatheProfile([
        [0, -0.08 * S],
        [0.18 * S, -0.08 * S],
        [0.16 * S, 0.24 * S],
        [0.09 * S, L.probeH * 0.65],
        [0.045 * S, L.probeH],
        [0, L.probeH]
    ], radialTrim);
    const noseProbe = markNamedPart(makeMesh('srb_nose_probe', probeGeo, matSteel));
    noseProbe.position.set(0, L.noseTipY - 0.04 * S, 0);
    animGroup.add(noseProbe);
    probeGeo.dispose();

    const beacon = markNamedPart(makeMesh('srb_aviation_beacon', new THREE.SphereGeometry(0.19 * S, 10, 8), matGlow, false));
    beacon.position.set(0, L.noseTipY + L.probeH + 0.08 * S, 0);
    animGroup.add(beacon);

    // 7. Optional External Tank Attach Ring, Sway Struts & Pad Floodlights
    if (L.hasAttachStruts) {
        const etRingY = L.motorBaseY + 1.85 * S;
        const etRingGeo = makeLatheProfile([
            [L.rMotor - 0.03 * S, 0],
            [L.rMotor + 0.16 * S, 0.04 * S],
            [L.rMotor + 0.16 * S, 0.42 * S],
            [L.rMotor - 0.03 * S, 0.46 * S]
        ], radialMain);
        const etAftRing = markNamedPart(makeMesh('srb_et_aft_ring', etRingGeo, matSteel));
        etAftRing.position.set(0, etRingY, 0);
        animGroup.add(etAftRing);
        etRingGeo.dispose();

        const etTrussX = -(L.rMotor + 1.25 * S);
        const etBeam = markNamedPart(makeMesh('srb_et_attach_truss', makeRoundedBox(0.38 * S, 2.20 * S, 1.35 * S, 0.06 * S, 1, 2.5), matDark));
        etBeam.position.set(etTrussX, etRingY + 0.25 * S, 0);
        animGroup.add(etBeam);

        const strutPairs = [
            [[-L.rMotor - 0.04 * S, etRingY + 0.22 * S, 0.55 * S], [etTrussX + 0.10 * S, etRingY + 0.85 * S, 0.42 * S]],
            [[-L.rMotor - 0.04 * S, etRingY + 0.22 * S, -0.55 * S], [etTrussX + 0.10 * S, etRingY + 0.85 * S, -0.42 * S]],
            [[-L.rMotor - 0.04 * S, etRingY + 0.22 * S, 0], [etTrussX + 0.10 * S, etRingY - 0.55 * S, 0]]
        ];
        for (let si = 0; si < strutPairs.length; si++) {
            makeStrutBetween(`srb_et_sway_strut_${si + 1}`, strutPairs[si][0], strutPairs[si][1], [0.10 * S, 0.10 * S], matSteel, {
                embed: 0.08 * S, radialSeg: 8, parent: animGroup
            });
        }

        const fwdBracket = markNamedPart(makeMesh('srb_et_fwd_bracket', makeRoundedBox(0.95 * S, 0.68 * S, 0.72 * S, 0.08 * S, 2, 2.5), matSteel));
        fwdBracket.position.set(-(L.rMotor + 0.36 * S), L.motorTopY + L.fwdSkirtH * 0.42, 0);
        animGroup.add(fwdBracket);

        const floodPostGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.07 * S, 1, 2.5);
        const floodLensGeo = new THREE.SphereGeometry(0.19 * S, 8, 6);
        for (const [fi, fx, fz] of [[1, -0.82, 0.82], [2, 0.82, 0.82], [3, -0.82, -0.82], [4, 0.82, -0.82]]) {
            const fp = makeMesh(`srb_pad_floodlight_${fi}`, floodPostGeo, matDark);
            placeOnPlinth(fp, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.05 * S });
            animGroup.add(fp);
            const fl = makeMesh(`srb_pad_flood_lens_${fi}`, floodLensGeo, matGlow, false);
            fl.position.set(fp.position.x, fp.position.y + 0.60 * S, fp.position.z);
            animGroup.add(fl);
        }
        floodPostGeo.dispose();
        floodLensGeo.dispose();
    }

    // 8. 512px Mission Insignia & Launch Pad Hazard Decals
    const matMissionDecal = makeCanvasDecal('mat_srb_mission_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#EAEFF5';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SRB-01', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('SOLID BOOSTER', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('srb_mission_decal', motorCasing, matMissionDecal, [2.10 * S, 1.05 * S], {
        face: '+z', offsetUV: [0, L.motorH * 0.18], surfaceOffset: 0.026 * S, conformToSurface: 'auto', parent: animGroup
    });

    const matPadSign = makeCanvasDecal('mat_srb_pad_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#EAEFF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD 39A · SRB', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('srb_pad_sign', plinth, matPadSign, [2.40 * S, 0.64 * S], {
        face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.stepH, L.plinthD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.noseTipY + L.probeH + 0.40 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('thruster_fx', animGroup, [0, L.nozzleExitY - 0.08 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([baseApron, plinth, holdDownDeck], { name: 'col_srb_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([aftSkirt, motorCasing, fwdSkirt, frustum, noseCap], { name: 'col_srb_stack', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}