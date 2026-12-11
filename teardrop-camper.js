// Asset: teardrop_camper | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle
// Streamlined retro teardrop travel trailer with hinged cabin door, openable rear galley hatch, telescoping struts, and roof rack.

export const meta = {
    id: 'teardrop_camper',
    name: 'Teardrop Camper',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'openable_doors', 'camp_galley'],
    sceneTags: ['vehicle', 'camper', 'trailer', 'teardrop', 'camping', 'retro'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_mint', options: ['retro_mint', 'canyon_amber', 'alpine_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Mint', values: { colorway: 'retro_mint', accentColor: '', cabinLength: 3.2, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver', values: { colorway: 'alpine_silver', accentColor: '', cabinLength: 2.8, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Canyon Open', values: { colorway: 'canyon_amber', accentColor: '', cabinLength: 3.6, hasRoofRack: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Campfire Night', values: { colorway: 'retro_mint', accentColor: '#FF9E2C', cabinLength: 3.4, hasRoofRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Touring Open', values: { colorway: 'canyon_amber', accentColor: '#00E5FF', cabinLength: 3.2, hasRoofRack: false, openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['overland_pickup_truck', 'retro_camping_lantern', 'folding_camp_chair', 'portable_fire_pit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildVehicleWheel, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_mint', 'canyon_amber', 'alpine_silver'], 'retro_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinLength = clamp(options.cabinLength, 2.8, 3.6, 3.2);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_mint: { body: '#7CC6B2', stripe: '#FFF6E5', awning: '#D9534F', rim: '#D4A24C', caliper: '#C93B4B', light: '#FF9E2C' },
        canyon_amber: { body: '#D97736', stripe: '#FFF6E5', awning: '#2E6F40', rim: '#C2CDD8', caliper: '#E63946', light: '#FFB74D' },
        alpine_silver: { body: '#C4D0DC', stripe: '#2F6FD6', awning: '#2F6FD6', rim: '#B8C4D0', caliper: '#2F6FD6', light: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_mint;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        cabinL: cabinLength * S,
        cabinW: 1.78 * S,
        halfW: 0.89 * S,
        cabinH: 1.38 * S,
        floorY: 0.38 * S,
        roofTopY: 1.76 * S,
        cabinRearZ: -cabinLength * 0.54 * S,
        cabinFrontZ: cabinLength * 0.46 * S,
        tongueTipZ: cabinLength * 0.46 * S + 0.98 * S,
        rWheel: 0.38 * S,
        tireW: 0.24 * S,
        axleZ: -0.26 * S,
        trackHalfW: 1.03 * S,
        rJockey: 0.085 * S,
        rTank: 0.145 * S,
        rPort: 0.16 * S,
        doorW: 0.72 * S,
        doorH: 0.94 * S,
        doorFrontZ: cabinLength * 0.46 * S - 0.56 * S,
        doorBotY: 0.46 * S,
        galleyHingeY: 1.56 * S,
        galleyHingeZ: -cabinLength * 0.54 * S + 0.62 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_camper_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.76 });
    const matAluminum = makeMat('mat_camper_aluminum', 'metal_hardware', { color: '#C8D3DE', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines' });
    const matChrome = makeMat('mat_camper_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matChassis = makeMat('mat_camper_chassis', 'secondary_trim', { color: '#282E38', roughness: 0.76, metalness: 0.14, microKind: 'metal' });
    const matWood = makeMat('mat_camper_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_camper_wood_dark', 'wood_natural', { color: '#5E3B1E', roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matAwning = makeMat('mat_camper_awning', 'cloth_accent', { color: pal.awning, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripe = makeMat('mat_camper_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.46, metalness: 0.04 });
    const matBrass = makeMat('mat_camper_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matTire = makeMat('mat_camper_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_camper_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_camper_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_camper_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_camper_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matSolar = makeMat('mat_camper_solar', 'glass_clear', { color: '#1B3A63', roughness: 0.16, metalness: 0.35, hdrClearcoat: 0.65 });
    const matLight = makeMat('mat_camper_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.04,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_camper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideBadgeDecal = makeCanvasDecal('decal_camper_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.roundRect(16, 48, w - 32, h - 96, 48);
        ctx.fill();
        ctx.strokeStyle = '#282E38';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = pal.awning;
        ctx.beginPath();
        ctx.moveTo(76, h - 82);
        ctx.lineTo(150, 96);
        ctx.lineTo(205, 168);
        ctx.lineTo(260, 82);
        ctx.lineTo(340, h - 82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#282E38';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOMAD 66', w * 0.68, h * 0.56, w * 0.44);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06, transparent: true });

    const plateDecal = makeCanvasDecal('decal_camper_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D9534F';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OPENPOLY', w * 0.5, 58, w - 48);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 84px monospace';
        ctx.fillText('CAMP-66', w * 0.5, 152, w - 44);
    }, { width: 512, height: 210, roughness: 0.32, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_camper_body) matByName.mat_camper_body.color.set(p.body);
        if (matByName.mat_camper_awning) matByName.mat_camper_awning.color.set(p.awning);
        if (matByName.mat_camper_stripe) matByName.mat_camper_stripe.color.set(p.stripe);
        if (matByName.mat_camper_rim) matByName.mat_camper_rim.color.set(p.rim);
        if (matByName.mat_camper_caliper) matByName.mat_camper_caliper.color.set(p.caliper);
        if (matByName.mat_camper_light) {
            matByName.mat_camper_light.color.set(lx);
            setDayEmissive(matByName.mat_camper_light, lx, 0.28);
            setNightEmissive(matByName.mat_camper_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Teardrop Main Body Shell (axis: 'x' maps 2D (u, v) -> 3D (-x, y, z))
    const rearZ = L.cabinRearZ;
    const frontZ = L.cabinFrontZ;
    const fY = L.floorY;
    const hC = L.cabinH;
    const bodyPts = [
        [rearZ + 0.04 * S, fY],
        [frontZ - 0.18 * S, fY],
        [frontZ - 0.02 * S, fY + 0.16 * hC],
        [frontZ, fY + 0.50 * hC],
        [frontZ - 0.12 * S, fY + 0.80 * hC],
        [frontZ - 0.44 * S, fY + 0.97 * hC],
        [frontZ - 0.34 * L.cabinL, fY + hC],
        [rearZ + 0.88 * S, fY + 0.94 * hC],
        [rearZ + 0.56 * S, fY + 0.84 * hC],
        [rearZ + 0.54 * S, fY + 0.12 * hC],
        [rearZ + 0.04 * S, fY + 0.12 * hC]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.cabinW, 0.055 * S, { axis: 'x', cornerRadius: 0.06 * S, bevelSegments: 3 }));
    const mainBody = markNamedPart(makeMesh('teardrop_shell', bodyGeo, matBody));
    chassisPivot.add(mainBody);
    bodyGeo.dispose();

    // Lower Brushed-Aluminum Rock Guard & Skirt Wrap
    const skirtPts = [
        [rearZ + 0.03 * S, fY - 0.01 * S],
        [frontZ - 0.18 * S, fY - 0.01 * S],
        [frontZ + 0.012 * S, fY + 0.16 * hC],
        [frontZ + 0.012 * S, fY + 0.34 * hC],
        [frontZ - 0.05 * S, fY + 0.34 * hC],
        [rearZ + 0.56 * S, fY + 0.34 * hC],
        [rearZ + 0.56 * S, fY + 0.11 * hC],
        [rearZ + 0.03 * S, fY + 0.11 * hC]
    ];
    const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, L.cabinW + 0.020 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    chassisPivot.add(makeMesh('aluminum_lower_skirt', skirtGeo, matAluminum));
    skirtGeo.dispose();

    // Side Chrome Beltline Trim Moldings
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trimBar = makeMesh(`beltline_trim_${tag}`, makeRoundedBox(0.022 * S, 0.036 * S, L.cabinL * 0.78, 0.008 * S, 2, 2.4), matChrome);
        trimBar.position.set(sgn * (L.halfW + 0.014 * S), fY + 0.35 * hC, (frontZ + rearZ + 0.52 * S) * 0.5);
        chassisPivot.add(trimBar);
    }

    // 2. Underbody Steel Ladder Frame, A-Frame Tow Tongue & Hitch Assembly
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`frame_rail_${tag}`, makeRoundedBox(0.075 * S, 0.095 * S, L.cabinL * 0.96, 0.012 * S, 2, 2.4), matChassis);
        rail.position.set(sgn * (L.halfW - 0.16 * S), fY - 0.045 * S, (frontZ + rearZ) * 0.5);
        chassisPivot.add(rail);
        makeStrutBetween(`tongue_beam_${tag}`, [sgn * (L.halfW - 0.22 * S), fY - 0.045 * S, frontZ - 0.14 * S], [sgn * 0.045 * S, fY - 0.045 * S, L.tongueTipZ - 0.08 * S], 0.036 * S, matChassis, { parent: chassisPivot, embed: 0.02 * S });
    }
    const hitchCoupler = markNamedPart(makeMesh('hitch_coupler', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matChrome));
    hitchCoupler.position.set(0, fY - 0.038 * S, L.tongueTipZ - 0.04 * S);
    const hitchLatch = makeMesh('hitch_latch_handle', makeRoundedBox(0.045 * S, 0.08 * S, 0.11 * S, 0.01 * S, 2, 2.4), matBrass);
    hitchLatch.position.set(0, fY + 0.045 * S, L.tongueTipZ - 0.05 * S);
    chassisPivot.add(hitchCoupler, hitchLatch);

    // Tongue Storage Box & Propane Cylinder
    const tongueDeck = makeMesh('tongue_deck_plate', makeRoundedBox(0.92 * S, 0.032 * S, 0.58 * S, 0.008 * S, 2, 2.4), matChassis);
    tongueDeck.position.set(0, fY + 0.008 * S, frontZ + 0.34 * S);
    const toolBox = markNamedPart(makeMesh('tongue_storage_box', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matAluminum));
    toolBox.position.set(-0.14 * S, fY + 0.19 * S, frontZ + 0.28 * S);
    const toolBoxLid = makeMesh('tongue_box_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.65 * S, 0.055 * S, 0.39 * S, 0.016 * S, 2, 2.5)), matChrome);
    toolBoxLid.position.set(-0.14 * S, fY + 0.37 * S, frontZ + 0.28 * S);
    chassisPivot.add(tongueDeck, toolBox, toolBoxLid);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.82, 0], [L.rTank, 0.04 * S], [L.rTank, 0.34 * S],
        [L.rTank * 0.82, 0.42 * S], [0.055 * S, 0.44 * S], [0.055 * S, 0.49 * S], [0, 0.49 * S]
    ], 14);
    const propaneTank = markNamedPart(makeMesh('propane_tank', tankGeo, matStripe));
    propaneTank.position.set(0.32 * S, fY + 0.018 * S, frontZ + 0.32 * S);
    const tankValve = makeMesh('propane_valve', makeRoundedBox(0.065 * S, 0.055 * S, 0.065 * S, 0.012 * S, 2, 2.4), matBrass);
    tankValve.position.set(0.32 * S, fY + 0.525 * S, frontZ + 0.32 * S);
    chassisPivot.add(propaneTank, tankValve);
    tankGeo.dispose();

    // Front Tongue Jack & Jockey Wheel
    const jackZ = L.tongueTipZ - 0.30 * S;
    const jackPost = makeMesh('tongue_jack_post', makeRoundedBox(0.068 * S, 0.48 * S, 0.068 * S, 0.018 * S, 2, 2.4), matChrome);
    jackPost.position.set(0, fY - 0.02 * S, jackZ);
    const jackCrank = makeMesh('tongue_jack_crank', makeRoundedBox(0.14 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.4), matChassis);
    jackCrank.position.set(0.06 * S, fY + 0.24 * S, jackZ);
    const jockeyPivot = mountPivotAtLocal('jockey_wheel_pivot', chassisPivot, [0, L.rJockey + 0.012 * S, jackZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    });
    const jockeyWheelGeo = makeLatheProfile([[0, -0.028 * S], [L.rJockey, -0.028 * S], [L.rJockey, 0.028 * S], [0, 0.028 * S]], 12);
    jockeyWheelGeo.rotateZ(Math.PI * 0.5);
    jockeyPivot.add(makeMesh('jockey_wheel_mesh', jockeyWheelGeo, matTire));
    jockeyWheelGeo.dispose();
    chassisPivot.add(jackPost, jackCrank);

    // 3. Recessed Left Cabin Doorway (+X) & Articulated Door (`door_l_pivot`)
    const doorCenterZ = L.doorFrontZ - L.doorW * 0.5;
    const doorCenterY = L.doorBotY + L.doorH * 0.5;
    const doorAlcove = makeMesh('cabin_door_alcove', makeRecessedPanel(0.18 * S, L.doorH, L.doorW, 0.034 * S, 0.14 * S, 0.010 * S, { upAxis: '+x' }), matChassis);
    doorAlcove.position.set(L.halfW - 0.072 * S, doorCenterY, doorCenterZ);
    const cabinBunk = makeMesh('cabin_interior_bunk', makeRoundedBox(0.32 * S, 0.16 * S, L.doorW * 0.86, 0.03 * S, 2, 2.5), matAwning);
    cabinBunk.position.set(L.halfW - 0.18 * S, L.doorBotY + 0.10 * S, doorCenterZ);
    const cabinWarmPanel = makeMesh('cabin_interior_lamp', makeRoundedBox(0.028 * S, 0.09 * S, 0.34 * S, 0.008 * S, 1, 2.4), matLight, false);
    cabinWarmPanel.position.set(L.halfW - 0.14 * S, doorCenterY + 0.24 * S, doorCenterZ);
    chassisPivot.add(doorAlcove, cabinBunk, cabinWarmPanel);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', chassisPivot, [L.halfW + 0.018 * S, doorCenterY, L.doorFrontZ], {
        role: 'door_hinge', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.18, 0] });
    const doorLeaf = makeMesh('door_l_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.doorH - 0.04 * S, L.doorW - 0.04 * S, 0.045 * S, 2, 2.5)), matBody);
    doorLeaf.position.set(0.012 * S, 0, -L.doorW * 0.5);
    const portholeRingGeo = new THREE.TorusGeometry(L.rPort, 0.022 * S, 8, 18);
    portholeRingGeo.rotateY(Math.PI * 0.5);
    const portholeFrame = makeMesh('door_porthole_frame', portholeRingGeo, matChrome);
    portholeFrame.position.set(0.036 * S, 0.14 * S, -L.doorW * 0.5);
    portholeRingGeo.dispose();
    const portGlassGeo = makeLatheProfile([[0, -0.01 * S], [L.rPort - 0.01 * S, -0.01 * S], [L.rPort - 0.01 * S, 0.01 * S], [0, 0.01 * S]], 16);
    portGlassGeo.rotateZ(Math.PI * 0.5);
    const portholeGlass = makeMesh('door_porthole_glass', portGlassGeo, matGlass, false);
    portholeGlass.position.set(0.034 * S, 0.14 * S, -L.doorW * 0.5);
    portGlassGeo.dispose();
    const doorHandle = makeMesh('door_l_handle', makeRoundedBox(0.042 * S, 0.036 * S, 0.12 * S, 0.01 * S, 2, 2.4), matChrome);
    doorHandle.position.set(0.048 * S, -0.08 * S, -L.doorW + 0.13 * S);
    doorLOffset.add(doorLeaf, portholeFrame, portholeGlass, doorHandle);

    // Asymmetric Brass Porch Lantern beside Cabin Door
    const porchBracket = makeMesh('porch_lantern_bracket', makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.012 * S, 2, 2.4), matBrass);
    porchBracket.position.set(L.halfW + 0.02 * S, doorCenterY + 0.26 * S, L.doorFrontZ + 0.14 * S);
    const porchGlobe = makeMesh('porch_lantern_globe', makeRoundedBox(0.068 * S, 0.095 * S, 0.068 * S, 0.024 * S, 2, 2.5), matLight, false);
    porchGlobe.position.set(L.halfW + 0.055 * S, doorCenterY + 0.22 * S, L.doorFrontZ + 0.14 * S);
    chassisPivot.add(porchBracket, porchGlobe);

    // 4. Right Side (-X) Panoramic Window & Roll-Up Striped Awning (Hero Asymmetry)
    const sideWinFrame = makeMesh('right_window_frame', makeRecessedPanel(0.10 * S, 0.44 * S, 0.78 * S, 0.034 * S, 0.065 * S, 0.010 * S, { upAxis: '-x' }), matChrome);
    sideWinFrame.position.set(-L.halfW + 0.028 * S, doorCenterY + 0.12 * S, doorCenterZ);
    const sideWinGlass = makeMesh('right_window_glass', makeRoundedBox(0.024 * S, 0.36 * S, 0.70 * S, 0.008 * S, 1, 2.4), matGlass, false);
    sideWinGlass.position.set(-L.halfW - 0.004 * S, doorCenterY + 0.12 * S, doorCenterZ);
    const awningCase = markNamedPart(makeMesh('side_awning_roll', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, 1.38 * S, 0.045 * S, 2, 2.6)), matAwning));
    awningCase.position.set(-L.halfW - 0.035 * S, fY + 0.84 * hC, doorCenterZ - 0.05 * S);
    chassisPivot.add(sideWinFrame, sideWinGlass, awningCase);

    // Mount 512px Retro Mountain Badges on Both Flanks
    mountSurfaceDecal('badge_decal_l', mainBody, sideBadgeDecal, [0.56 * S, 0.28 * S], { face: '+x', surfaceOffset: 0.006 * S, offsetUV: [-0.72 * S, 0.04 * S] });
    mountSurfaceDecal('badge_decal_r', mainBody, sideBadgeDecal, [0.56 * S, 0.28 * S], { face: '-x', surfaceOffset: 0.006 * S, offsetUV: [0.72 * S, 0.04 * S] });

    // 5. Rear Galley Kitchen Bay (Openable Hatch + Butcher Block + Stove + Sink + Cooler + Gas Struts)
    const galleyBackZ = rearZ + 0.56 * S;
    const galleyW = L.cabinW - 0.20 * S;
    const counterY = fY + 0.32 * S;
    const galleyCounter = markNamedPart(makeMesh('galley_countertop', bakeConvexEdgeHighlight(makeRoundedBox(galleyW, 0.065 * S, 0.52 * S, 0.014 * S, 2, 2.4)), matWood));
    galleyCounter.position.set(0, counterY, rearZ + 0.32 * S);
    const galleyCabinet = makeMesh('galley_lower_cabinet', makeRoundedBox(galleyW - 0.04 * S, 0.24 * S, 0.46 * S, 0.015 * S, 2, 2.4), matWoodDark);
    galleyCabinet.position.set(0, fY + 0.18 * S, rearZ + 0.34 * S);
    const galleyShelf = makeMesh('galley_upper_shelf', makeRoundedBox(galleyW - 0.08 * S, 0.16 * S, 0.22 * S, 0.014 * S, 2, 2.4), matWood);
    galleyShelf.position.set(0, fY + 0.88 * S, galleyBackZ - 0.10 * S);
    const galleyLed = makeMesh('galley_led_strip', makeRoundedBox(galleyW * 0.72, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.4), matLight, false);
    galleyLed.position.set(0, fY + 0.78 * S, galleyBackZ - 0.08 * S);

    // 2-Burner Camp Stove + Stainless Sink + Cooler
    const stoveBody = makeMesh('galley_camp_stove', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.065 * S, 0.32 * S, 0.012 * S, 2, 2.4)), matChassis);
    stoveBody.position.set(-0.34 * S, counterY + 0.06 * S, rearZ + 0.32 * S);
    for (const bx of [-0.46 * S, -0.22 * S]) {
        const burner = makeMesh(`stove_burner_${bx < -0.34 * S ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.022 * S, 0.16 * S, 0.03 * S, 2, 2.4), matChrome);
        burner.position.set(bx, counterY + 0.10 * S, rearZ + 0.32 * S);
        chassisPivot.add(burner);
    }
    const sinkBasin = makeMesh('galley_sink_basin', makeRecessedPanel(0.36 * S, 0.05 * S, 0.30 * S, 0.03 * S, 0.038 * S, 0.008 * S, { upAxis: '+y' }), matChrome);
    sinkBasin.position.set(0.18 * S, counterY + 0.038 * S, rearZ + 0.32 * S);
    const faucetStem = makeMesh('galley_faucet_stem', makeRoundedBox(0.024 * S, 0.16 * S, 0.024 * S, 0.008 * S, 2, 2.4), matChrome);
    faucetStem.position.set(0.18 * S, counterY + 0.12 * S, rearZ + 0.44 * S);
    const coolerBox = makeMesh('galley_cooler_box', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.30 * S, 0.025 * S, 2, 2.5)), matAwning);
    coolerBox.position.set(0.56 * S, counterY + 0.15 * S, rearZ + 0.32 * S);
    chassisPivot.add(galleyCounter, galleyCabinet, galleyShelf, galleyLed, stoveBody, sinkBasin, faucetStem, coolerBox);

    // Articulated Rear Galley Hatch (`galley_hatch_pivot`, +X rotates rear edge UPWARD)
    const hatchPivot = markNamedPart(mountPivotAtLocal('galley_hatch_pivot', chassisPivot, [0, L.galleyHingeY, L.galleyHingeZ], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [0, 78] }
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'galley_hatch_offset', { rot: [openAmount * 1.22, 0, 0] });
    const hatchPts = [
        [0, 0.02 * S],
        [-0.24 * S, -0.09 * S],
        [-0.46 * S, -0.34 * S],
        [-0.58 * S, -0.70 * S],
        [-0.58 * S, -0.96 * S],
        [-0.50 * S, -0.96 * S],
        [-0.50 * S, -0.68 * S],
        [-0.38 * S, -0.36 * S],
        [-0.18 * S, -0.14 * S],
        [0, -0.06 * S]
    ];
    const hatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hatchPts, L.cabinW - 0.02 * S, 0.028 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const hatchShell = markNamedPart(makeMesh('galley_hatch_shell', hatchGeo, matBody));
    const hatchHandle = makeMesh('galley_hatch_handle', makeRoundedBox(0.28 * S, 0.036 * S, 0.048 * S, 0.01 * S, 2, 2.4), matChrome);
    hatchHandle.position.set(0, -0.88 * S, -0.60 * S);
    hatchHost.add(hatchShell, hatchHandle);
    hatchGeo.dispose();

    // Coupled Hydraulic Gas Struts Bridging Chassis <-> Galley Hatch
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `galley_strut_${tag}`,
            chassisPivot, [sgn * (galleyW * 0.48), fY + 0.62 * S, rearZ + 0.36 * S],
            hatchHost, [sgn * (galleyW * 0.48), -0.44 * S, -0.42 * S],
            [0.016 * S, 0.010 * S],
            { cylinder: matChassis, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // 6. Rear Steel Bumper, Taillights, Amber Markers & 512px License Plate
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 1.02, 0.11 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matChassis);
    rearBumper.position.set(0, fY + 0.04 * S, rearZ - 0.03 * S);
    const plateBacking = makeMesh('rear_license_plate', makeRoundedBox(0.32 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.4), matAluminum);
    plateBacking.position.set(0, fY + 0.045 * S, rearZ - 0.105 * S);
    chassisPivot.add(rearBumper, plateBacking);
    mountSurfaceDecal('license_plate_decal', plateBacking, plateDecal, [0.30 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.004 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRoundedBox(0.16 * S, 0.12 * S, 0.055 * S, 0.018 * S, 2, 2.4), matChrome);
        tlBezel.position.set(sgn * (L.halfW - 0.18 * S), fY + 0.16 * S, rearZ - 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.08 * S, 0.032 * S, 0.012 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.halfW - 0.18 * S), fY + 0.16 * S, rearZ - 0.042 * S);
        const sideMarker = makeMesh(`side_marker_${tag}`, makeRoundedBox(0.024 * S, 0.048 * S, 0.11 * S, 0.010 * S, 1, 2.5), matLight, false);
        sideMarker.position.set(sgn * (L.halfW + 0.016 * S), fY + 0.22 * S, frontZ - 0.34 * S);
        chassisPivot.add(tlBezel, tlLens, sideMarker);
    }

    // 7. Roof Skylight Vent + Optional Roof Cargo Rack, Solar Panel & Strapped Duffel (`hasRoofRack`)
    const ventBase = makeMesh('roof_vent_frame', makeRoundedBox(0.46 * S, 0.065 * S, 0.46 * S, 0.018 * S, 2, 2.4), matChrome);
    ventBase.position.set(0, L.roofTopY + 0.015 * S, frontZ - 0.34 * L.cabinL);
    const ventDome = makeMesh('roof_vent_dome', makeRoundedBox(0.42 * S, 0.075 * S, 0.42 * S, 0.032 * S, 2, 2.6), matGlass, false);
    ventDome.position.set(0, L.roofTopY + 0.065 * S, frontZ - 0.34 * L.cabinL);
    chassisPivot.add(ventBase, ventDome);

    if (L.hasRoofRack) {
        const rackGroup = makeGroup('roof_rack_assembly');
        const rackY = L.roofTopY + 0.11 * S;
        const rackZ0 = frontZ - 0.34 * L.cabinL + 0.38 * S;
        const rackZ1 = frontZ - 0.34 * L.cabinL - 0.68 * S;
        const rackHalfW = L.halfW - 0.22 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_rail_${tag}`, [sgn * rackHalfW, rackY, rackZ1], [sgn * rackHalfW, rackY, rackZ0], 0.020 * S, matChassis, { parent: rackGroup });
            for (const fz of [rackZ0 - 0.12 * S, rackZ1 + 0.14 * S]) {
                makeStrutBetween(`rack_foot_${tag}_${fz > 0 ? 'f' : 'r'}`, [sgn * rackHalfW, L.roofTopY - 0.05 * S, fz], [sgn * rackHalfW, rackY, fz], 0.018 * S, matChassis, { parent: rackGroup });
            }
        }
        for (const cz of [rackZ0, (rackZ0 + rackZ1) * 0.5, rackZ1]) {
            makeStrutBetween(`rack_crossbar_${cz.toFixed(2)}`, [-rackHalfW, rackY, cz], [rackHalfW, rackY, cz], 0.018 * S, matChassis, { parent: rackGroup });
        }
        const solarPanel = markNamedPart(makeMesh('roof_solar_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.036 * S, 0.86 * S, 0.010 * S, 2, 2.4)), matSolar));
        solarPanel.position.set(-0.28 * S, rackY + 0.026 * S, (rackZ0 + rackZ1) * 0.5);
        const roofDuffel = makeMesh('roof_cargo_duffel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.78 * S, 0.095 * S, 2, 2.6)), matAwning);
        roofDuffel.position.set(0.32 * S, rackY + 0.13 * S, (rackZ0 + rackZ1) * 0.5);
        rackGroup.add(solarPanel, roofDuffel);
        chassisPivot.add(rackGroup);
    }

    // 8. Torsion Axle, Sculpted Teardrop Fenders & Outboard Wheels (`wheel_rl_pivot`, `wheel_rr_pivot`)
    makeStrutBetween('camper_axle_shaft', [-L.trackHalfW, L.rWheel, L.axleZ], [L.trackHalfW, L.rWheel, L.axleZ], 0.044 * S, matChassis, { parent: chassisPivot });
    const fenderArcGeo = new THREE.TorusGeometry(L.rWheel + 0.065 * S, 0.045 * S, 8, 18, Math.PI);
    fenderArcGeo.rotateY(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fenderArch = makeMesh(`fender_arch_${side}`, fenderArcGeo, matAluminum);
        fenderArch.scale.set(2.4, 1.0, 1.0);
        fenderArch.position.set(sgn * (L.halfW + 0.13 * S), L.rWheel, L.axleZ);
        const fenderBracket = makeMesh(`fender_bracket_${side}`, makeRoundedBox(0.18 * S, 0.05 * S, 0.24 * S, 0.012 * S, 2, 2.4), matChassis);
        fenderBracket.position.set(sgn * (L.halfW + 0.06 * S), L.rWheel + L.rWheel + 0.04 * S, L.axleZ);
        chassisPivot.add(fenderArch, fenderBracket);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }
    fenderArcGeo.dispose();

    // 9. Standard Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.34 * S, doorCenterZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('interior_socket', chassisPivot, [0.18 * S, counterY + 0.06 * S, rearZ + 0.32 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', chassisPivot, [0, L.roofTopY + (L.hasRoofRack ? 0.24 : 0.08) * S, frontZ - 0.34 * L.cabinL - 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'backpack'] });

    addAutoCollider(chassisPivot, { name: 'col_camper_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_camper_tongue', type: 'box', parentNode: chassisPivot,
        center: [0, L.floorY + 0.14 * S, frontZ + 0.46 * S],
        halfExtents: [0.48 * S, 0.26 * S, 0.52 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.tongueTipZ - L.axleZ).toFixed(4))
        }
    });
}