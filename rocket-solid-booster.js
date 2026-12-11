// Asset: rocket_solid_booster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Vertical solid rocket booster on blast-deflector cradle with rotary TVC collar, gimbaled bell nozzle & hydraulic pistons.

export const meta = {
    id: 'rocket_solid_booster',
    name: 'Rocket Solid Booster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thruster_fx'],
    sceneTags: ['rocket', 'solid_booster', 'srb', 'space', 'aerospace', 'thruster', 'machinery', 'propulsion'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'orbital_orange', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        segmentCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSeparationMotors: { type: 'boolean', group: 'structure', default: true },
        hasUmbilicalRaceway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White SRB',
            values: { colorway: 'nasa_white', accentColor: '', segmentCount: 3, hasSeparationMotors: true, hasUmbilicalRaceway: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Stage Test',
            values: { colorway: 'stealth_carbon', accentColor: '', segmentCount: 2, hasSeparationMotors: false, hasUmbilicalRaceway: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Stage Booster',
            values: { colorway: 'orbital_orange', accentColor: '', segmentCount: 4, hasSeparationMotors: true, hasUmbilicalRaceway: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ignition Ready',
            values: { colorway: 'nasa_white', accentColor: '#FF9E2C', segmentCount: 3, hasSeparationMotors: true, hasUmbilicalRaceway: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Orbital Core',
            values: { colorway: 'orbital_orange', accentColor: '#00E5FF', segmentCount: 3, hasSeparationMotors: false, hasUmbilicalRaceway: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_launch_gantry', 'liquid_fuel_tank_core', 'cryo_umbilical_tower', 'deep_space_payload_fairing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'orbital_orange', 'stealth_carbon'], 'nasa_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const segmentCount = clampInt(options.segmentCount, 2, 4, 3);
    const hasSeparationMotors = options.hasSeparationMotors !== undefined ? Boolean(options.hasSeparationMotors) : true;
    const hasUmbilicalRaceway = options.hasUmbilicalRaceway !== undefined ? Boolean(options.hasUmbilicalRaceway) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, segmentCount, hasSeparationMotors, hasUmbilicalRaceway, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_white: { casing: '#EEF2F6', stripe: '#D64531', frame: '#3A414A', nozzle: '#687382', turbine: '#D4A24C', base: '#2C313A', glow: '#FF9E2C' },
        orbital_orange: { casing: '#D86A2E', stripe: '#252B36', frame: '#363D47', nozzle: '#737E8C', turbine: '#E0B058', base: '#282D36', glow: '#00E5FF' },
        stealth_carbon: { casing: '#3B424E', stripe: '#E09A34', frame: '#262B34', nozzle: '#5C6674', turbine: '#B8C4D0', base: '#1E222A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const segH = 0.62 * S;
    const plinthH = 0.18 * S;
    const cradleY = plinthH + 0.36 * S;
    const skirtH = 0.54 * S;
    const bodyBotY = cradleY + skirtH;
    const stackH = segmentCount * segH;
    const bodyTopY = bodyBotY + stackH;
    const frustumH = 0.44 * S;
    const noseH = 0.42 * S;

    const L = strictLayout({
        S, segmentCount, hasSeparationMotors, hasUmbilicalRaceway,
        plinthW: 1.62 * S, plinthH, plinthD: 1.62 * S,
        cradleY, skirtH, bodyBotY, segH, stackH, bodyTopY, frustumH, noseH,
        rBody: 0.42 * S, rSkirtBot: 0.56 * S, rFrustumTop: 0.24 * S,
        rTvcRing: 0.52 * S, tvcY: cradleY + 0.25 * S,
        nozzlePivotY: cradleY + 0.15 * S, nozzleDropH: 0.38 * S,
        rNozzleThroat: 0.16 * S, rNozzleExit: 0.35 * S,
        rGauge: 0.085 * S
    });

    const matBase = makeMat('mat_srb_plinth', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matCasing = makeMat('mat_srb_casing', 'primary_surface', { color: pal.casing, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines' });
    const matStripe = makeMat('mat_srb_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.52, metalness: 0.06 });
    const matFrame = makeMat('mat_srb_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal' });
    const matNozzle = makeMat('mat_srb_nozzle', 'metal_hardware', { color: pal.nozzle, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matTurbine = makeMat('mat_srb_tvc_ring', 'metal_hardware', { color: pal.turbine, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRubber = makeMat('mat_srb_seal', 'secondary_trim', { color: '#22262E', roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_srb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_srb_casing) matByName.mat_srb_casing.color.set(p.casing);
        if (matByName.mat_srb_stripe) matByName.mat_srb_stripe.color.set(p.stripe);
        if (matByName.mat_srb_frame) matByName.mat_srb_frame.color.set(p.frame);
        if (matByName.mat_srb_nozzle) matByName.mat_srb_nozzle.color.set(p.nozzle);
        if (matByName.mat_srb_tvc_ring) matByName.mat_srb_tvc_ring.color.set(p.turbine);
        if (matByName.mat_srb_plinth) matByName.mat_srb_plinth.color.set(p.base);
        if (matByName.mat_srb_glow) {
            matByName.mat_srb_glow.color.set(g);
            setDayEmissive(matByName.mat_srb_glow, g, 0.32);
            setNightEmissive(matByName.mat_srb_glow, g, 1.65);
        }
    });

    const radSeg = lodSeg(24, 14);
    const smSeg = lodSeg(14, 10);

    // 1. Blast-Deflector Launch Plinth & Flame Trench
    const plinth = markNamedPart(makeMesh('srb_launch_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, 2.5), matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const blastDeck = makeMesh('srb_blast_deck', bakeConvexEdgeHighlight(makeRecessedPanel(1.18 * S, 0.055 * S, 1.18 * S, 0.14 * S, 0.032 * S, 0.012 * S, { upAxis: '+y' })), matFrame);
    blastDeck.position.set(0, L.plinthH + 0.022 * S, 0);
    animGroup.add(blastDeck);

    const deflectorCone = makeMesh('srb_flame_deflector', makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.36 * S, 0.04 * S], [0.16 * S, 0.11 * S], [0, 0.13 * S]
    ], radSeg), matNozzle);
    deflectorCone.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(deflectorCone);

    const anchorBoltGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`srb_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matTurbine);
            bolt.position.set(sx * 0.68 * S, L.plinthH + 0.018 * S, sz * 0.68 * S);
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // Cryo / Umbilical Pipe Flanges on Plinth Sides (+X / -X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]
    ], smSeg);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`srb_cryo_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.plinthW * 0.48), L.plinthH * 0.52, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 2. Four Hold-Down Posts & Structural Cradle Shoes (strictly below TVC ring sweep)
    const postH = L.cradleY - L.plinthH + 0.06 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.022 * S, 2, 2.4));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.22 * S, 0.018 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rPost = L.rSkirtBot + 0.05 * S;
        const px = Math.cos(ang) * rPost;
        const pz = Math.sin(ang) * rPost;
        const post = markNamedPart(makeMesh(`srb_holddown_post_${i + 1}`, postGeo, matFrame));
        post.position.set(px, L.plinthH + postH * 0.5 - 0.02 * S, pz);
        post.rotation.y = -ang;
        animGroup.add(post);

        const shoe = makeMesh(`srb_holddown_shoe_${i + 1}`, shoeGeo, matTurbine);
        shoe.position.set(Math.cos(ang) * (L.rSkirtBot - 0.02 * S), L.cradleY + 0.04 * S, Math.sin(ang) * (L.rSkirtBot - 0.02 * S));
        shoe.rotation.y = -ang;
        animGroup.add(shoe);

        const rOuter = 0.72 * S;
        makeStrutBetween(
            `srb_cradle_brace_${i + 1}`,
            [Math.cos(ang) * rOuter, L.plinthH + 0.02 * S, Math.sin(ang) * rOuter],
            [px, L.cradleY + 0.02 * S, pz],
            [0.032 * S, 0.028 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }
    postGeo.dispose();
    shoeGeo.dispose();

    // 3. Flared Aft Skirt + Front/Rear Inspection Bays
    const skirtProfile = [
        [0, 0],
        [L.rSkirtBot + 0.025 * S, 0],
        [L.rSkirtBot + 0.025 * S, 0.06 * S],
        [L.rSkirtBot, 0.075 * S],
        [L.rBody + 0.02 * S, L.skirtH - 0.05 * S],
        [L.rBody + 0.03 * S, L.skirtH - 0.04 * S],
        [L.rBody + 0.03 * S, L.skirtH],
        [0, L.skirtH]
    ];
    const aftSkirt = markNamedPart(makeMesh('srb_aft_skirt', bakeConvexEdgeHighlight(makeLatheProfile(skirtProfile, radSeg)), matCasing));
    aftSkirt.position.set(0, L.cradleY, 0);
    animGroup.add(aftSkirt);

    const hatchGeo = makeRecessedPanel(0.24 * S, 0.16 * S, 0.06 * S, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
    const hatchFront = makeMesh('srb_skirt_hatch_front', hatchGeo, matFrame);
    hatchFront.position.set(0, L.cradleY + L.skirtH * 0.74, L.rBody + 0.035 * S);
    const hatchRear = makeMesh('srb_skirt_hatch_rear', hatchGeo, matFrame);
    hatchRear.position.set(0, L.cradleY + L.skirtH * 0.74, -(L.rBody + 0.035 * S));
    hatchRear.rotation.y = Math.PI;
    animGroup.add(hatchFront, hatchRear);
    hatchGeo.dispose();

    // 4. Rotary TVC Hydraulic Actuator Collar (Mandatory rotary_mechanism rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.tvcY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rTvcRing + 0.045 * S, L.rTvcRing - 0.008 * S, 0.45),
        0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    cogGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('srb_tvc_gear_ring', cogGeo, matTurbine)));
    cogGeo.dispose();

    const manifoldGeo = makeRoundedBox(0.08 * S, 0.09 * S, 0.095 * S, 0.016 * S, 2, 2.5);
    for (let m = 0; m < 6; m++) {
        const ang = (m / 6) * Math.PI * 2;
        const block = makeMesh(`srb_tvc_manifold_${m + 1}`, manifoldGeo, matNozzle);
        block.position.set(Math.cos(ang) * (L.rTvcRing - 0.01 * S), 0, Math.sin(ang) * (L.rTvcRing - 0.01 * S));
        block.rotation.y = -ang;
        rotorPivot.add(block);
    }
    manifoldGeo.dispose();

    // 5. Gimbaled Bell Nozzle + Flex-Seal + Ignition Core + Telescoping TVC Pistons
    const nozzleGimbalPivot = markNamedPart(mountPivotAtLocal('nozzle_gimbal_pivot', animGroup, [0, L.nozzlePivotY, 0], {
        role: 'nozzle_gimbal', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const sealGeo = makeLatheProfile([
        [0, 0.08 * S], [L.rNozzleThroat + 0.09 * S, 0.08 * S], [L.rNozzleThroat + 0.11 * S, 0.02 * S],
        [L.rNozzleThroat + 0.08 * S, -0.04 * S], [0, -0.04 * S]
    ], smSeg);
    nozzleGimbalPivot.add(makeMesh('srb_nozzle_flex_seal', sealGeo, matRubber));
    sealGeo.dispose();

    const nozzleBellProfile = [
        [0, 0.04 * S],
        [L.rNozzleThroat + 0.06 * S, 0.04 * S],
        [L.rNozzleThroat, -0.04 * S],
        [L.rNozzleThroat + 0.08 * S, -0.14 * S],
        [L.rNozzleExit - 0.04 * S, -0.28 * S],
        [L.rNozzleExit, -L.nozzleDropH],
        [L.rNozzleExit - 0.032 * S, -L.nozzleDropH],
        [L.rNozzleThroat - 0.025 * S, -0.06 * S],
        [0, -0.06 * S]
    ];
    const nozzleBell = markNamedPart(makeMesh('srb_bell_nozzle', bakeConvexEdgeHighlight(makeLatheProfile(nozzleBellProfile, radSeg)), matNozzle));
    nozzleGimbalPivot.add(nozzleBell);

    const nozzleReinforceRing = makeMesh('srb_nozzle_stiffener', new THREE.TorusGeometry(L.rNozzleExit - 0.022 * S, 0.020 * S, 8, radSeg), matTurbine);
    nozzleReinforceRing.rotation.x = Math.PI * 0.5;
    nozzleReinforceRing.position.set(0, -L.nozzleDropH + 0.05 * S, 0);
    nozzleGimbalPivot.add(nozzleReinforceRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', nozzleGimbalPivot, [0, -0.10 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const throatCoreGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rNozzleThroat * 0.88, 0.04 * S], [L.rNozzleThroat * 0.96, -0.04 * S], [0, -0.09 * S]
    ], smSeg);
    corePivot.add(makeMesh('srb_throat_ignition_core', throatCoreGeo, matGlow, false));
    throatCoreGeo.dispose();

    // Twin Coupled Hydraulic TVC Actuators (look_at_pair)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `srb_tvc_piston_${sgn > 0 ? 'l' : 'r'}`,
            animGroup, [sgn * (L.rSkirtBot - 0.14 * S), L.cradleY + 0.08 * S, 0.14 * S],
            nozzleGimbalPivot, [sgn * (L.rNozzleExit - 0.06 * S), -L.nozzleDropH + 0.11 * S, 0.08 * S],
            [0.028 * S, 0.016 * S],
            { cylinder: matFrame, rod: matTurbine },
            { embed: 0.02 * S, maxStrokeRatio: 1.4 }
        );
    }

    // 6. Stacked Solid Propellant Casing Segments + Bolted Field Joints + Roll Bands
    const jointRingGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rBody + 0.026 * S, -0.032 * S], [L.rBody + 0.032 * S, -0.018 * S],
        [L.rBody + 0.032 * S, 0.018 * S], [L.rBody + 0.026 * S, 0.032 * S], [0, 0.032 * S]
    ], radSeg);
    const pinGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const segProfile = [
        [0, 0], [L.rBody - 0.01 * S, 0], [L.rBody, 0.02 * S],
        [L.rBody, L.segH - 0.02 * S], [L.rBody - 0.01 * S, L.segH], [0, L.segH]
    ];
    const segGeo = makeLatheProfile(segProfile, radSeg);

    let midSegMesh = null;
    for (let s = 0; s < L.segmentCount; s++) {
        const y0 = L.bodyBotY + s * L.segH;
        const segMesh = markNamedPart(makeMesh(`srb_casing_seg_${s + 1}`, segGeo, matCasing));
        segMesh.position.set(0, y0, 0);
        animGroup.add(segMesh);
        if (s === Math.floor(L.segmentCount * 0.5)) midSegMesh = segMesh;

        const jointRing = makeMesh(`srb_field_joint_${s + 1}`, jointRingGeo, matNozzle);
        jointRing.position.set(0, y0, 0);
        animGroup.add(jointRing);

        for (let p = 0; p < 8; p++) {
            const pAng = (p / 8) * Math.PI * 2;
            const pin = makeMesh(`srb_joint_pin_${s + 1}_${p + 1}`, pinGeo, matTurbine);
            pin.position.set(Math.cos(pAng) * (L.rBody + 0.026 * S), y0, Math.sin(pAng) * (L.rBody + 0.026 * S));
            pin.rotation.y = -pAng;
            animGroup.add(pin);
        }
    }
    const topJointRing = makeMesh('srb_field_joint_top', jointRingGeo, matNozzle);
    topJointRing.position.set(0, L.bodyTopY, 0);
    animGroup.add(topJointRing);
    segGeo.dispose();
    jointRingGeo.dispose();
    pinGeo.dispose();

    // High-Visibility Roll Pattern Bands (stepped outward >= 0.008*S to prevent coplanar Z-fighting)
    const bandGeo = makeLatheProfile([
        [0, 0], [L.rBody + 0.009 * S, 0], [L.rBody + 0.011 * S, 0.015 * S],
        [L.rBody + 0.011 * S, 0.105 * S], [L.rBody + 0.009 * S, 0.12 * S], [0, 0.12 * S]
    ], radSeg);
    const lowerBand = makeMesh('srb_roll_band_lower', bandGeo, matStripe);
    lowerBand.position.set(0, L.bodyBotY + 0.10 * S, 0);
    const upperBand = makeMesh('srb_roll_band_upper', bandGeo, matStripe);
    upperBand.position.set(0, L.bodyTopY - 0.22 * S, 0);
    animGroup.add(lowerBand, upperBand);
    bandGeo.dispose();

    // Rear (-Z) External Tank Attach Rings & Thrust Strut Brackets (Back-3/4 Hero Silhouette)
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.18 * S, 0.024 * S, 2, 2.5));
    const ballGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
    for (const [tag, bY] of [['lower', L.bodyBotY + 0.24 * S], ['upper', L.bodyTopY - 0.16 * S]]) {
        const br = markNamedPart(makeMesh(`srb_et_bracket_${tag}`, bracketGeo, matFrame));
        br.position.set(0, bY, -(L.rBody + 0.07 * S));
        animGroup.add(br);

        const ball = makeMesh(`srb_et_thrust_ball_${tag}`, ballGeo, matTurbine);
        ball.position.set(0, bY, -(L.rBody + 0.17 * S));
        animGroup.add(ball);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `srb_et_strut_${tag}_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.24 * S, bY - 0.12 * S, -(L.rBody - 0.02 * S)],
                [sx * 0.09 * S, bY, -(L.rBody + 0.14 * S)],
                [0.024 * S, 0.020 * S],
                matNozzle,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    bracketGeo.dispose();
    ballGeo.dispose();

    // 7. Forward Frustum, Parachute Recovery Bay & Ogive Nose Cone
    const frustumProfile = [
        [0, 0],
        [L.rBody + 0.012 * S, 0],
        [L.rBody, 0.04 * S],
        [L.rFrustumTop + 0.02 * S, L.frustumH - 0.05 * S],
        [L.rFrustumTop + 0.028 * S, L.frustumH - 0.03 * S],
        [L.rFrustumTop + 0.028 * S, L.frustumH],
        [0, L.frustumH]
    ];
    const frustum = markNamedPart(makeMesh('srb_forward_frustum', bakeConvexEdgeHighlight(makeLatheProfile(frustumProfile, radSeg)), matCasing));
    frustum.position.set(0, L.bodyTopY, 0);
    animGroup.add(frustum);

    const noseProfile = [
        [0, 0],
        [L.rFrustumTop, 0],
        [L.rFrustumTop * 0.94, L.noseH * 0.28],
        [L.rFrustumTop * 0.72, L.noseH * 0.62],
        [L.rFrustumTop * 0.36, L.noseH * 0.88],
        [0.028 * S, L.noseH],
        [0, L.noseH]
    ];
    const noseCone = markNamedPart(makeMesh('srb_nose_cone', bakeConvexEdgeHighlight(makeLatheProfile(noseProfile, radSeg)), matStripe));
    noseCone.position.set(0, L.bodyTopY + L.frustumH, 0);
    animGroup.add(noseCone);

    const probeGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.022 * S, 0.14 * S], [0.010 * S, 0.24 * S], [0, 0.26 * S]
    ], smSeg);
    const tipProbe = makeMesh('srb_nose_probe', probeGeo, matTurbine);
    tipProbe.position.set(0, L.bodyTopY + L.frustumH + L.noseH - 0.015 * S, 0);
    animGroup.add(tipProbe);
    probeGeo.dispose();

    // Forward Telemetry Beacons (Localized Emissive)
    const beaconGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.040 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sz of [-1, 1]) {
        const bY = L.bodyTopY + L.frustumH - 0.01 * S;
        const bZ = sz * (L.rFrustumTop + 0.015 * S);
        const bBase = makeMesh(`srb_beacon_base_${sz > 0 ? 'f' : 'b'}`, beaconBaseGeo, matFrame);
        bBase.position.set(0, bY, bZ);
        bBase.rotation.x = sz * Math.PI * 0.5;
        const bOrb = makeMesh(`srb_status_beacon_${sz > 0 ? 'f' : 'b'}`, beaconGeo, matGlow, false);
        bOrb.position.set(0, bY, sz * (L.rFrustumTop + 0.042 * S));
        animGroup.add(bBase, bOrb);
    }
    beaconGeo.dispose();
    beaconBaseGeo.dispose();

    // 8. Optional Structure Knob: Booster Separation Motors (BSM Pods)
    if (L.hasSeparationMotors) {
        const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.11 * S, 0.024 * S, 2, 2.4));
        const miniNozzleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.024 * S, 0.04 * S], [0.046 * S, 0.09 * S], [0, 0.09 * S]], 10);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            // Forward frustum BSM pods (pointing upward-outward)
            const rFwd = L.rFrustumTop + 0.09 * S;
            const fwdPod = makeMesh(`srb_bsm_fwd_${i + 1}`, podHousingGeo, matFrame);
            fwdPod.position.set(Math.cos(ang) * rFwd, L.bodyTopY + L.frustumH * 0.52, Math.sin(ang) * rFwd);
            fwdPod.rotation.y = -ang;
            fwdPod.rotation.z = 0.24;
            animGroup.add(fwdPod);

            const fwdNoz = makeMesh(`srb_bsm_fwd_nozzle_${i + 1}`, miniNozzleGeo, matTurbine);
            fwdNoz.position.set(Math.cos(ang) * (rFwd + 0.04 * S), L.bodyTopY + L.frustumH * 0.72, Math.sin(ang) * (rFwd + 0.04 * S));
            fwdNoz.rotation.y = -ang;
            fwdNoz.rotation.z = -0.32;
            animGroup.add(fwdNoz);

            // Aft upper-skirt BSM pods (strictly above rotor_pivot sweep)
            const rAft = L.rBody + 0.055 * S;
            const aftPod = makeMesh(`srb_bsm_aft_${i + 1}`, podHousingGeo, matFrame);
            aftPod.position.set(Math.cos(ang) * rAft, L.bodyBotY - 0.12 * S, Math.sin(ang) * rAft);
            aftPod.rotation.y = -ang;
            animGroup.add(aftPod);
        }
        podHousingGeo.dispose();
        miniNozzleGeo.dispose();
    }

    // 9. Optional Structure Knob: Asymmetric +X Avionics Systems Tunnel & Cryo Gauge
    if (L.hasUmbilicalRaceway) {
        const tunnelH = L.stackH + L.frustumH * 0.42;
        const tunnel = markNamedPart(makeMesh(
            'srb_avionics_raceway',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, tunnelH, 0.14 * S, 0.022 * S, 2, 2.5)),
            matFrame
        ));
        tunnel.position.set(L.rBody + 0.032 * S, L.bodyBotY + tunnelH * 0.5 - 0.02 * S, 0);
        animGroup.add(tunnel);

        const clampGeo = makeRoundedBox(0.14 * S, 0.048 * S, 0.175 * S, 0.010 * S, 1, 2.5);
        for (let c = 0; c < L.segmentCount + 1; c++) {
            const cl = makeMesh(`srb_raceway_clamp_${c + 1}`, clampGeo, matTurbine);
            cl.position.set(L.rBody + 0.036 * S, L.bodyBotY + 0.18 * S + c * (L.segH * 0.88), 0);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        // Circular Cryo-Pressure Gauge Bezel on +Z face of Telemetry Box
        const teleBox = markNamedPart(makeMesh('srb_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matFrame));
        teleBox.position.set(L.rBody + 0.06 * S, L.bodyBotY + 0.36 * S, 0.02 * S);
        animGroup.add(teleBox);

        const dialBezelGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.024 * S], [L.rGauge * 0.88, 0.032 * S], [0, 0.032 * S]], smSeg);
        dialBezelGeo.rotateX(Math.PI * 0.5);
        const dialBezel = makeMesh('srb_pressure_dial_bezel', dialBezelGeo, matTurbine);
        dialBezel.position.set(L.rBody + 0.06 * S, L.bodyBotY + 0.36 * S, 0.125 * S);
        animGroup.add(dialBezel);
        dialBezelGeo.dispose();

        const matGaugeDecal = makeCanvasDecal('mat_srb_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#D64531';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.20); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#EEF2F6';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('srb_pressure_gauge_face', dialBezel, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Asymmetric S-Band Telemetry Blade Antenna on Upper Frustum (+X)
        const antMast = makeMesh('srb_telemetry_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.036 * S, 0.010 * S, 1, 2.4)), matTurbine);
        antMast.position.set(L.rFrustumTop + 0.09 * S, L.bodyTopY + L.frustumH * 0.78, 0);
        antMast.rotation.z = -0.35;
        animGroup.add(antMast);
    }

    // 10. Mission Stencil & Warning Decals (+Z Hero Face & -Z Aft Bay)
    const matMissionDecal = makeCanvasDecal('mat_srb_mission_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(16, 22, w - 32, h - 44);
        ctx2d.fillStyle = '#D64531';
        ctx2d.fillRect(16, 22, w - 32, 26);
        ctx2d.fillRect(16, h - 48, w - 32, 26);
        ctx2d.fillStyle = '#EEF2F6';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SRB-01', w * 0.5, h * 0.52, w - 64);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('SOLID PROPELLANT', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 256, roughness: 0.48 });

    if (midSegMesh) {
        mountSurfaceDecal('srb_mission_decal', midSegMesh, matMissionDecal, [0.40 * S, 0.20 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    const matHazardDecal = makeCanvasDecal('mat_srb_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 14, 34);
            ctx2d.lineTo(i * 44 - 36, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF2F6';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION: BLAST', w * 0.5, h * 0.68, w - 28);
    }, { width: 256, height: 128, roughness: 0.55 });

    mountSurfaceDecal('srb_rear_hazard_decal', hatchRear, matHazardDecal, [0.16 * S, 0.08 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.plinthW * 0.48 + 0.16 * S), L.plinthH * 0.52, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthW * 0.48 + 0.16 * S, L.plinthH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', nozzleGimbalPivot, [0, -L.nozzleDropH, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(plinth, { name: 'col_srb_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([aftSkirt, frustum, noseCone], { name: 'col_srb_body', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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