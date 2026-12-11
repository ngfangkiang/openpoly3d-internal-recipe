// Asset: sam_missile_pod | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Rotary Surface-to-Air Missile Pod (Base Outriggers -> Turret Yaw -> Elevation Pitch -> Multi-Cell Canisters + Acquisition Radar + FLIR)

export const meta = {
    id: 'sam_missile_pod',
    name: 'Surface-to-Air Missile Pod',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_launcher', 'pipe_ports'],
    sceneTags: ['military', 'missile', 'launcher', 'turret', 'radar', 'defense', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_grey', 'naval_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLayout: { type: 'select', group: 'structure', default: 'quad_2x2', options: ['twin_2x1', 'quad_2x2', 'hex_3x2'] },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        elevationDeg: { type: 'number', group: 'proportion', default: 28, min: 0, max: 60, step: 4 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Quad SAM',
            values: { colorway: 'olive_drab', accentColor: '', tubeLayout: 'quad_2x2', hasRadarDish: true, elevationDeg: 28, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Twin Desert Pod',
            values: { colorway: 'desert_tan', accentColor: '', tubeLayout: 'twin_2x1', hasRadarDish: false, elevationDeg: 16, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Cell Naval Battery',
            values: { colorway: 'naval_slate', accentColor: '', tubeLayout: 'hex_3x2', hasRadarDish: true, elevationDeg: 40, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Lock-On',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', tubeLayout: 'quad_2x2', hasRadarDish: true, elevationDeg: 36, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic 6-Cell No-Radar',
            values: { colorway: 'arctic_grey', accentColor: '#FF9E2C', tubeLayout: 'hex_3x2', hasRadarDish: false, elevationDeg: 24, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mobile_radar_truck', 'anti_air_autocannon_turret', 'tactical_ammo_crate_stack', 'guided_sam_missile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeCurvedPatch,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_grey', 'naval_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLayout = pick(options.tubeLayout, ['twin_2x1', 'quad_2x2', 'hex_3x2'], 'quad_2x2');
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const elevationDeg = clamp(options.elevationDeg, 0, 60, 28);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeLayout, hasRadarDish, elevationDeg, nightMode, scale: S });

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
        olive_drab: { armor: '#4E5D42', frame: '#2E343B', base: '#252930', missile: '#E8ECEF', stripe: '#D9A438', glow: '#3FB950' },
        desert_tan: { armor: '#B59B74', frame: '#3C3732', base: '#2D2926', missile: '#EFECE6', stripe: '#C94A38', glow: '#FF9E2C' },
        arctic_grey: { armor: '#B4C0CC', frame: '#37414D', base: '#262C34', missile: '#F4F7FA', stripe: '#2F6FD6', glow: '#00E5FF' },
        naval_slate: { armor: '#52606E', frame: '#29313B', base: '#1F252D', missile: '#E6ECF2', stripe: '#E07A2E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubeCols = tubeLayout === 'hex_3x2' ? 3 : 2;
    const tubeRows = tubeLayout === 'twin_2x1' ? 1 : 2;
    const cellPitch = 0.275 * S;
    const podW = (tubeCols * cellPitch) + 0.16 * S;
    const podH = (tubeRows * cellPitch) + 0.16 * S;
    const podD = 1.48 * S;
    const trunnionHalfX = podW * 0.5 + 0.085 * S;

    const L = strictLayout({
        S,
        tubeCols,
        tubeRows,
        cellPitch,
        baseH: 0.22 * S,
        rBase: 0.66 * S,
        outriggerReach: 1.06 * S,
        padH: 0.075 * S,
        slewY: 0.44 * S,
        rSlew: 0.56 * S,
        deckW: Math.max(1.06 * S, trunnionHalfX * 2 + 0.22 * S),
        deckH: 0.15 * S,
        deckD: 1.18 * S,
        trunnionHalfX,
        trunnionLocalY: 0.56 * S,
        trunnionLocalZ: -0.02 * S,
        podW,
        podH,
        podD,
        podFrontZ: podD * 0.5 + 0.12 * S,
        rTube: 0.112 * S,
        rMissile: 0.082 * S,
        radarX: trunnionHalfX + 0.22 * S,
        radarY: 0.86 * S,
        radarZ: -0.26 * S,
        rRadar: 0.28 * S,
        flirX: -(trunnionHalfX + 0.17 * S),
        flirY: 0.34 * S,
        flirZ: 0.22 * S,
        rFlir: 0.105 * S,
        rGauge: 0.082 * S,
        elevRad: THREE.MathUtils.degToRad(elevationDeg)
    });

    const matArmor = makeMat('mat_sam_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_sam_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_sam_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matChrome = makeMat('mat_sam_chrome', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRadar = makeMat('mat_sam_radar', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.44, hdrMetalness: 0.72,
        aoAxis: 'radial_y'
    });
    const matMissile = makeMat('mat_sam_missile', 'primary_surface', {
        color: pal.missile, roughness: 0.34, metalness: 0.08
    });
    const matStripe = makeMat('mat_sam_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.46, metalness: 0.10
    });
    const matGlass = makeMat('mat_sam_glass', 'glass_clear', {
        color: '#284C63', roughness: 0.10, metalness: 0.28,
        transparent: true, opacity: 0.82, depthWrite: false
    });
    const matGlow = makeMat('mat_sam_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sam_armor) matByName.mat_sam_armor.color.set(p.armor);
        if (matByName.mat_sam_radar) matByName.mat_sam_radar.color.set(p.armor);
        if (matByName.mat_sam_frame) matByName.mat_sam_frame.color.set(p.frame);
        if (matByName.mat_sam_base) matByName.mat_sam_base.color.set(p.base);
        if (matByName.mat_sam_missile) matByName.mat_sam_missile.color.set(p.missile);
        if (matByName.mat_sam_stripe) matByName.mat_sam_stripe.color.set(p.stripe);
        if (matByName.mat_sam_beacon) {
            matByName.mat_sam_beacon.color.set(g);
            setDayEmissive(matByName.mat_sam_beacon, g, 0.28);
            setNightEmissive(matByName.mat_sam_beacon, g, 1.55);
        }
    });

    // ---- 1. Static Ground Base & Stabilizer Outriggers ----
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.62],
        [L.rBase * 0.90, L.baseH],
        [L.rSlew * 1.04, L.baseH],
        [L.rSlew * 1.04, L.baseH + 0.08 * S],
        [L.rSlew * 0.94, L.slewY - 0.02 * S],
        [0, L.slewY - 0.02 * S]
    ], 12));
    const basePlinth = markNamedPart(makeMesh('sam_base_plinth', basePlinthGeo, matFrame));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 0.98, 0],
        [L.rSlew * 0.98, 0.06 * S],
        [L.rSlew * 0.88, 0.08 * S],
        [0, 0.08 * S]
    ], 20);
    const slewRing = markNamedPart(makeMesh('sam_slew_ring', slewRingGeo, matChrome));
    slewRing.position.set(0, L.slewY - 0.045 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const baseMeshes = [basePlinth, slewRing];
    const legArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.52 * S, 0.024 * S, 2, 2.4));
    const jackCylGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.24 * S], [0.085 * S, 0.24 * S], [0.085 * S, 0.29 * S], [0, 0.29 * S]
    ], 12);
    const padGeo = makeRoundedBox(0.30 * S, L.padH, 0.30 * S, 0.02 * S, 2, 2.4);

    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const dirX = Math.sin(ang);
        const dirZ = Math.cos(ang);
        const armMidR = L.rBase * 0.78 + 0.18 * S;

        const arm = makeMesh(`sam_outrigger_arm_${i + 1}`, legArmGeo, matArmor);
        arm.position.set(dirX * armMidR, L.baseH * 0.62, dirZ * armMidR);
        arm.rotation.y = ang;
        animGroup.add(arm);

        const jack = makeMesh(`sam_outrigger_jack_${i + 1}`, jackCylGeo, matChrome);
        jack.position.set(dirX * L.outriggerReach, L.padH * 0.75, dirZ * L.outriggerReach);
        animGroup.add(jack);

        const pad = makeMesh(`sam_outrigger_pad_${i + 1}`, padGeo, matBase);
        pad.position.set(dirX * L.outriggerReach, L.padH * 0.5, dirZ * L.outriggerReach);
        pad.rotation.y = ang;
        animGroup.add(pad);

        baseMeshes.push(arm, jack, pad);
    }
    legArmGeo.dispose();
    jackCylGeo.dispose();
    padGeo.dispose();

    const powerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.24 * S, 0.022 * S, 2, 2.4));
    const powerBox = markNamedPart(makeMesh('sam_base_power_box', powerBoxGeo, matArmor));
    powerBox.position.set(0, 0.14 * S, -(L.rBase + 0.05 * S));
    animGroup.add(powerBox);
    powerBoxGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.03 * S], [0.062 * S, 0.03 * S], [0.062 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const powerPort = makeMesh('sam_power_port', portFlangeGeo, matChrome);
    powerPort.rotation.x = -Math.PI * 0.5;
    powerPort.position.set(0, 0.14 * S, -(L.rBase + 0.15 * S));
    animGroup.add(powerPort);
    portFlangeGeo.dispose();
    baseMeshes.push(powerBox, powerPort);

    // ---- 2. Rotary Turret Yaw Assembly ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032 * S, 2, 2.45));
    const turntableDeck = markNamedPart(makeMesh('sam_turntable_deck', deckGeo, matArmor));
    turntableDeck.position.set(0, L.deckH * 0.5, -0.04 * S);
    turretYawPivot.add(turntableDeck);
    deckGeo.dispose();

    const deckTrimGeo = makeRoundedBox(L.deckW * 0.88, 0.045 * S, L.deckD * 0.86, 0.015 * S, 1, 2.5);
    const deckTrim = makeMesh('sam_turntable_subframe', deckTrimGeo, matFrame);
    deckTrim.position.set(0, L.deckH + 0.014 * S, -0.04 * S);
    turretYawPivot.add(deckTrim);
    deckTrimGeo.dispose();

    const trunnionH = L.trunnionLocalY - L.deckH * 0.5 + 0.14 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, trunnionH, 0.44 * S, 0.025 * S, 2, 2.45, 0.82));
    const capGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.082 * S, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const pinGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`sam_trunnion_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.trunnionHalfX, L.deckH * 0.72 + trunnionH * 0.5 - 0.04 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`sam_trunnion_cap_${tag}`, capGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfX + 0.045 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);

        const pin = makeMesh(`sam_trunnion_pin_${tag}`, pinGeo, matChrome);
        pin.rotation.z = sgn * Math.PI * 0.5;
        pin.position.set(sgn * (L.trunnionHalfX - 0.02 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(pin);
    }
    cheekGeo.dispose();
    capGeo.dispose();
    pinGeo.dispose();

    // Rear Counterweight Bustle & Cooling Louvers (Back-3/4 Polish)
    const bustleW = L.deckW * 0.78;
    const bustleH = 0.30 * S;
    const bustleD = 0.34 * S;
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(bustleW, bustleH, bustleD, 0.03 * S, 2, 2.45));
    const bustleBox = markNamedPart(makeMesh('sam_rear_bustle', bustleGeo, matArmor));
    bustleBox.position.set(0, L.deckH + bustleH * 0.45, -L.deckD * 0.5 - bustleD * 0.25);
    turretYawPivot.add(bustleBox);
    bustleGeo.dispose();

    const louverGeo = makeRoundedBox(bustleW * 0.48, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sam_bustle_louver_${f + 1}`, louverGeo, matFrame);
        fin.position.set(-bustleW * 0.18, L.deckH + 0.06 * S + f * 0.056 * S, -L.deckD * 0.5 - bustleD * 0.74);
        turretYawPivot.add(fin);
    }
    louverGeo.dispose();

    // Circular Pressure/Power Dial on Rear Bustle (+X side of rear face)
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const dialHousing = makeMesh('sam_bustle_dial_housing', dialBezelGeo, matChrome);
    dialHousing.rotation.x = -Math.PI * 0.5;
    dialHousing.position.set(bustleW * 0.26, L.deckH + bustleH * 0.48, -L.deckD * 0.5 - bustleD * 0.73);
    turretYawPivot.add(dialHousing);
    dialBezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_sam_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E07A2E';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('sam_bustle_dial_face', dialHousing, matDialDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: turretYawPivot
    });

    // Status Beacon on Rear Bustle Top
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.036 * S], [0.042 * S, 0.054 * S], [0, 0.054 * S]], 12);
    const beaconBase = makeMesh('sam_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-bustleW * 0.34, L.deckH + bustleH * 0.94, -L.deckD * 0.5 - bustleD * 0.25);
    turretYawPivot.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLens = makeMesh('sam_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false);
    beaconLens.position.set(-bustleW * 0.34, L.deckH + bustleH * 0.94 + 0.072 * S, -L.deckD * 0.5 - bustleD * 0.25);
    turretYawPivot.add(beaconLens);

    // Asymmetric Right-Side Electro-Optical FLIR Sensor Pod (-X)
    const flirBracket = makeStrutBetween(
        'sam_flir_bracket',
        [-(L.trunnionHalfX + 0.02 * S), L.flirY - 0.04 * S, L.flirZ - 0.04 * S],
        [L.flirX + 0.02 * S, L.flirY, L.flirZ],
        [0.044 * S, 0.036 * S],
        matFrame,
        { embed: 0.025 * S, parent: turretYawPivot }
    );
    const flirBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.30 * S, 0.032 * S, 2, 2.4));
    const flirBody = markNamedPart(makeMesh('sam_flir_pod', flirBodyGeo, matArmor));
    flirBody.position.set(L.flirX, L.flirY, L.flirZ);
    turretYawPivot.add(flirBody);
    flirBodyGeo.dispose();

    const flirShroudGeo = makeRecessedPanel(0.18 * S, 0.18 * S, 0.06 * S, 0.022 * S, 0.038 * S, 0.008 * S, { face: '+z' });
    const flirShroud = makeMesh('sam_flir_shroud', flirShroudGeo, matFrame);
    flirShroud.position.set(L.flirX, L.flirY, L.flirZ + 0.145 * S);
    turretYawPivot.add(flirShroud);
    flirShroudGeo.dispose();

    const flirLens = makeMesh('sam_flir_optic', new THREE.SphereGeometry(L.rFlir * 0.68, 14, 10), matGlass, false);
    flirLens.scale.set(1, 1, 0.55);
    flirLens.position.set(L.flirX, L.flirY, L.flirZ + 0.148 * S);
    turretYawPivot.add(flirLens);

    const flirLed = makeMesh('sam_flir_lock_led', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    flirLed.position.set(L.flirX - 0.068 * S, L.flirY + 0.068 * S, L.flirZ + 0.165 * S);
    turretYawPivot.add(flirLed);

    // Asymmetric Left-Side Rotating Acquisition Radar Array (+X, Controlled by hasRadarDish)
    if (hasRadarDish) {
        const mastBaseX = L.trunnionHalfX + 0.04 * S;
        const mastBaseY = L.deckH + 0.16 * S;
        makeStrutBetween(
            'sam_radar_mast_lower',
            [mastBaseX, mastBaseY, L.radarZ],
            [L.radarX, L.radarY - 0.24 * S, L.radarZ],
            [0.052 * S, 0.044 * S],
            matFrame,
            { embed: 0.03 * S, parent: turretYawPivot }
        );
        makeStrutBetween(
            'sam_radar_mast_upper',
            [L.radarX, L.radarY - 0.26 * S, L.radarZ],
            [L.radarX, L.radarY - 0.02 * S, L.radarZ],
            [0.046 * S, 0.042 * S],
            matFrame,
            { embed: 0.025 * S, parent: turretYawPivot }
        );

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [L.radarX, L.radarY, L.radarZ], {
            role: 'radar_scanner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const radarHubGeo = makeLatheProfile([
            [0, -0.04 * S], [0.095 * S, -0.04 * S], [0.095 * S, 0.08 * S], [0.072 * S, 0.11 * S], [0, 0.11 * S]
        ], 14);
        radarPivot.add(makeMesh('sam_radar_drive_hub', radarHubGeo, matRadar));
        radarHubGeo.dispose();

        const dishGeo = makeCurvedPatch(L.rRadar * 1.95, L.rRadar * 0.96, 0.036 * S, -0.58, -0.28, { segX: 12, segY: 8, oval: 0.35 });
        const dishMesh = markNamedPart(makeMesh('sam_radar_dish', dishGeo, matRadar));
        dishMesh.position.set(0, 0.19 * S, -0.02 * S);
        dishMesh.rotation.x = -0.14;
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const radarRibGeo = makeRoundedBox(L.rRadar * 1.65, 0.038 * S, 0.044 * S, 0.008 * S, 1, 2.5);
        const radarRib = makeMesh('sam_radar_rear_rib', radarRibGeo, matFrame);
        radarRib.position.set(0, 0.19 * S, -0.055 * S);
        radarPivot.add(radarRib);
        radarRibGeo.dispose();

        makeStrutBetween(
            'sam_radar_feed_arm',
            [0, 0.12 * S, 0.01 * S],
            [0, 0.19 * S, 0.14 * S],
            [0.018 * S, 0.014 * S],
            matChrome,
            { embed: 0.018 * S, parent: radarPivot }
        );
        const feedHorn = makeMesh('sam_radar_feed_horn', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.4), matChrome);
        feedHorn.position.set(0, 0.19 * S, 0.145 * S);
        radarPivot.add(feedHorn);
    }

    // ---- 3. Elevating Missile Pod Assembly ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'turret_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-65, 5] }
    }));

    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', {
        rot: [-L.elevRad, 0, 0]
    });

    const podCasingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.038 * S, 2, 2.45));
    const podCasing = markNamedPart(makeMesh('sam_launcher_pod_casing', podCasingGeo, matArmor));
    barrelPitchOffset.add(podCasing);
    podCasingGeo.dispose();

    // Armored Front Bezel & Rear Blast Shroud
    const frontBezelGeo = makeRecessedPanel(L.podW * 0.96, L.podH * 0.96, 0.08 * S, 0.045 * S, 0.045 * S, 0.012 * S, { face: '+z' });
    const frontBezel = makeMesh('sam_pod_front_bezel', frontBezelGeo, matFrame);
    frontBezel.position.set(0, 0, L.podD * 0.5 + 0.015 * S);
    barrelPitchOffset.add(frontBezel);
    frontBezelGeo.dispose();

    const rearShroudGeo = makeRecessedPanel(L.podW * 0.94, L.podH * 0.94, 0.10 * S, 0.048 * S, 0.055 * S, 0.012 * S, { face: '-z' });
    const rearShroud = markNamedPart(makeMesh('sam_pod_blast_shroud', rearShroudGeo, matFrame));
    rearShroud.position.set(0, 0, -L.podD * 0.5 - 0.025 * S);
    barrelPitchOffset.add(rearShroud);
    rearShroudGeo.dispose();

    // Side Armor Reinforcement Ribs & Top Lifting Lugs
    const sideRibGeo = makeRoundedBox(0.036 * S, L.podH * 0.86, 0.085 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (const zFrac of [-0.32, 0.32]) {
            const rib = makeMesh(`sam_pod_rib_${sgn > 0 ? 'l' : 'r'}_${zFrac > 0 ? 'f' : 'b'}`, sideRibGeo, matFrame);
            rib.position.set(sgn * (L.podW * 0.5 + 0.012 * S), 0, L.podD * zFrac);
            barrelPitchOffset.add(rib);
        }
    }
    sideRibGeo.dispose();

    const lugGeo = makeRoundedBox(0.065 * S, 0.065 * S, 0.14 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`sam_pod_lifting_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matFrame);
        lug.position.set(sx * (L.podW * 0.34), L.podH * 0.5 + 0.024 * S, 0.24 * S);
        barrelPitchOffset.add(lug);
    }
    lugGeo.dispose();

    // Multi-Cell Launch Canisters & Seated SAM Warhead Nosecones
    const tubeCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rTube, 0],
        [L.rTube, 0.10 * S],
        [L.rTube * 0.86, 0.12 * S],
        [0, 0.12 * S]
    ], 16);
    const missileNoseGeo = makeLatheProfile([
        [0, 0],
        [L.rMissile, 0],
        [L.rMissile, 0.09 * S],
        [L.rMissile * 0.84, 0.18 * S],
        [L.rMissile * 0.48, 0.27 * S],
        [0, 0.33 * S]
    ], 16);
    const warheadBandGeo = makeLatheProfile([
        [L.rMissile * 0.96, 0.05 * S],
        [L.rMissile * 1.03, 0.05 * S],
        [L.rMissile * 1.03, 0.10 * S],
        [L.rMissile * 0.94, 0.10 * S]
    ], 16);
    const rearNozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 0.72, 0],
        [L.rTube * 0.92, 0.08 * S],
        [L.rTube * 0.78, 0.08 * S],
        [0, 0.02 * S]
    ], 14);

    let cellIdx = 0;
    for (let r = 0; r < L.tubeRows; r++) {
        for (let c = 0; c < L.tubeCols; c++) {
            cellIdx += 1;
            const cx = (c - (L.tubeCols - 1) * 0.5) * L.cellPitch;
            const cy = (r - (L.tubeRows - 1) * 0.5) * L.cellPitch;

            const frontCollar = makeMesh(`sam_tube_collar_${cellIdx}`, tubeCollarGeo, matFrame);
            frontCollar.rotation.x = Math.PI * 0.5;
            frontCollar.position.set(cx, cy, L.podD * 0.5 + 0.01 * S);
            barrelPitchOffset.add(frontCollar);

            const nose = makeMesh(`sam_missile_nose_${cellIdx}`, missileNoseGeo, matMissile);
            nose.rotation.x = Math.PI * 0.5;
            nose.position.set(cx, cy, L.podD * 0.5 + 0.04 * S);
            barrelPitchOffset.add(nose);

            const band = makeMesh(`sam_missile_band_${cellIdx}`, warheadBandGeo, matStripe);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(cx, cy, L.podD * 0.5 + 0.04 * S);
            barrelPitchOffset.add(band);

            const nozzle = makeMesh(`sam_rear_nozzle_${cellIdx}`, rearNozzleGeo, matChrome);
            nozzle.rotation.x = -Math.PI * 0.5;
            nozzle.position.set(cx, cy, -L.podD * 0.5 - 0.02 * S);
            barrelPitchOffset.add(nozzle);

            addSocket(`muzzle_${cellIdx}`, barrelPitchOffset, [cx, cy, L.podD * 0.5 + 0.36 * S], [0, 0, 0], {
                accepts: ['vfx_muzzle']
            });
        }
    }
    tubeCollarGeo.dispose();
    missileNoseGeo.dispose();
    warheadBandGeo.dispose();
    rearNozzleGeo.dispose();

    // Tactical Flank & Top Stencil Decals
    const matSideStencil = makeCanvasDecal('mat_sam_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(28 + i * 38, h - 46);
            ctx2d.lineTo(52 + i * 38, h - 46);
            ctx2d.lineTo(36 + i * 38, h - 14);
            ctx2d.lineTo(12 + i * 38, h - 14);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.fillText(`SAM-0${cellIdx}`, 28, 112, w - 56);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CAUTION // BLAST ZONE', 28, 162, w - 56);
    }, { width: 512, height: 256, transparent: true });

    mountSurfaceDecal('sam_pod_stencil_l', podCasing, matSideStencil, [0.64 * S, 0.32 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: barrelPitchOffset
    });
    mountSurfaceDecal('sam_pod_stencil_r', podCasing, matSideStencil, [0.64 * S, 0.32 * S], {
        face: '-x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: barrelPitchOffset
    });

    const matTopStencil = makeCanvasDecal('mat_sam_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8ECEF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('NO STEP', 44, 118, w - 88);
        ctx2d.fillStyle = '#E8ECEF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HOIST POINT', 44, 174, w - 88);
    }, { width: 256, height: 256, transparent: true });

    mountSurfaceDecal('sam_pod_top_stencil', podCasing, matTopStencil, [0.38 * S, 0.38 * S], {
        face: '+y', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: barrelPitchOffset
    });

    // Twin Coupled Hydraulic Elevation Pistons (look_at_pair across turretYawPivot -> barrelPitchOffset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.podW * 0.36);
        buildTelescopingPiston(
            `sam_elev_piston_${tag}`,
            turretYawPivot,
            [px, L.deckH + 0.04 * S, 0.42 * S],
            barrelPitchOffset,
            [px, -L.podH * 0.46, 0.34 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.75 }
        );
    }

    // Recoil / Muzzle Pivot & Standard Hardware Sockets
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, L.podFrontZ], {
        role: 'launcher_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.08 * S, 0] }
    }));

    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', barrelPitchOffset, [0, 0, -L.podD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', animGroup, [0, 0.14 * S, -(L.rBase + 0.26 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    // Analytical Colliders
    addAutoCollider(baseMeshes, { name: 'col_sam_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntableDeck, bustleBox, flirBody], { name: 'col_sam_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(podCasing, { name: 'col_sam_pod', type: 'box', parentNode: barrelPitchOffset, layer: 'mechanism' });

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