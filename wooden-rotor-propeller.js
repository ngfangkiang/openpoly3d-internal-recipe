// Asset: wooden_rotor_propeller | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (+Z)

export const meta = {
    id: 'wooden_rotor_propeller',
    name: 'Wooden Rotor Propeller',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['propeller', 'rotor', 'wooden', 'steampunk', 'aviation', 'airship', 'machinery', 'brass'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'walnut_iron', 'cedar_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSpinner: { type: 'boolean', group: 'structure', default: true },
        hasShroudRing: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany 3-Blade Aero', values: { colorway: 'mahogany_brass', accentColor: '', bladeCount: 3, hasSpinner: true, hasShroudRing: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vintage 2-Blade Exposed', values: { colorway: 'walnut_iron', accentColor: '', bladeCount: 2, hasSpinner: false, hasShroudRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Blade Shrouded', values: { colorway: 'cedar_copper', accentColor: '', bladeCount: 4, hasSpinner: true, hasShroudRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Airship Drive', values: { colorway: 'mahogany_brass', accentColor: '#00E5FF', bladeCount: 3, hasSpinner: true, hasShroudRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrouded 2-Blade Scout', values: { colorway: 'walnut_iron', accentColor: '#FF9E2C', bladeCount: 2, hasSpinner: true, hasShroudRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_brass_airship_rudder', 'steampunk_steam_pressure_manifold', 'steampunk_aether_gyro_compass', 'steampunk_riveted_boiler_nacelle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'walnut_iron', 'cedar_copper'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const hasSpinner = options.hasSpinner !== undefined ? Boolean(options.hasSpinner) : true;
    const hasShroudRing = options.hasShroudRing !== undefined ? Boolean(options.hasShroudRing) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSpinner, hasShroudRing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#8B4A2B', stripe: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', rubber: '#262A30', glow: '#FF9E2C' },
        walnut_iron: { wood: '#5E3A22', stripe: '#C93B4B', brass: '#B8C4D0', iron: '#2F353E', rubber: '#22262C', glow: '#FF3B6B' },
        cedar_copper: { wood: '#A8663A', stripe: '#2F6FD6', brass: '#C87846', iron: '#434A54', rubber: '#282C32', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasSpinner,
        hasShroudRing,
        rHub: 0.165 * S,
        hubDepth: 0.20 * S,
        rShaft: 0.072 * S,
        rCollar: 0.175 * S,
        collarLen: 0.26 * S,
        collarZ: -0.28 * S,
        rFlange: 0.235 * S,
        rearFlangeZ: -0.45 * S,
        rBladeTip: 0.94 * S,
        rShroudIn: 1.00 * S,
        rShroudOut: 1.065 * S,
        rGauge: 0.088 * S,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matWoodSpin = makeMat('mat_prop_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03,
        aoAxis: 'radial_z', microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matStripeSpin = makeMat('mat_prop_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.78, metalness: 0.02, aoAxis: 'radial_z'
    });
    const matBrassSpin = makeMat('mat_prop_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matIronSpin = makeMat('mat_prop_iron_spin', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_z'
    });
    const matHousing = makeMat('mat_prop_housing', 'primary_surface', {
        color: pal.iron, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBrassStatic = makeMat('mat_prop_brass_static', 'secondary_trim', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_prop_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_prop_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prop_wood) matByName.mat_prop_wood.color.set(p.wood);
        if (matByName.mat_prop_stripe) matByName.mat_prop_stripe.color.set(p.stripe);
        if (matByName.mat_prop_brass_spin) matByName.mat_prop_brass_spin.color.set(p.brass);
        if (matByName.mat_prop_iron_spin) matByName.mat_prop_iron_spin.color.set(p.iron);
        if (matByName.mat_prop_housing) matByName.mat_prop_housing.color.set(p.iron);
        if (matByName.mat_prop_brass_static) matByName.mat_prop_brass_static.color.set(p.brass);
        if (matByName.mat_prop_beacon) {
            matByName.mat_prop_beacon.color.set(g);
            setDayEmissive(matByName.mat_prop_beacon, g, 0.28);
            setNightEmissive(matByName.mat_prop_beacon, g, 1.55);
        }
    });

    const housingGroup = makeGroup('prop_static_housing_grp');
    animGroup.add(housingGroup);

    const collarGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rCollar * 0.94, -0.14 * S], [L.rCollar, -0.11 * S],
        [L.rCollar, 0.08 * S], [L.rCollar * 0.84, 0.12 * S], [L.rCollar * 0.84, 0.14 * S], [0, 0.14 * S]
    ], 18);
    collarGeo.rotateX(Math.PI * 0.5);
    const bearingCollar = markNamedPart(makeMesh('prop_bearing_housing', bakeConvexEdgeHighlight(collarGeo), matHousing));
    bearingCollar.position.set(0, 0, L.collarZ);
    housingGroup.add(bearingCollar);
    collarGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rFlange, -0.03 * S], [L.rFlange, 0.018 * S],
        [L.rCollar * 0.96, 0.032 * S], [0, 0.032 * S]
    ], 20);
    flangeGeo.rotateX(Math.PI * 0.5);
    const rearFlange = markNamedPart(makeMesh('prop_rear_mount_flange', bakeConvexEdgeHighlight(flangeGeo), matHousing));
    rearFlange.position.set(0, 0, L.rearFlangeZ + 0.04 * S);
    housingGroup.add(rearFlange);
    flangeGeo.dispose();

    const gasketGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rFlange * 0.96, -0.015 * S], [L.rFlange * 0.96, 0.015 * S], [0, 0.015 * S]
    ], 20);
    gasketGeo.rotateX(Math.PI * 0.5);
    const rearGasket = makeMesh('prop_rear_rubber_gasket', gasketGeo, matRubber);
    rearGasket.position.set(0, 0, L.rearFlangeZ);
    housingGroup.add(rearGasket);
    gasketGeo.dispose();

    const flangeBoltGeo = makeLatheProfile([
        [0, -0.022 * S], [0.020 * S, -0.022 * S], [0.020 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 6);
    flangeBoltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rBolt = L.rFlange * 0.82;
        const fBolt = makeMesh(`prop_flange_bolt_${i + 1}`, flangeBoltGeo, matBrassStatic);
        fBolt.position.set(Math.cos(ang) * rBolt, Math.sin(ang) * rBolt, L.rearFlangeZ + 0.056 * S);
        housingGroup.add(fBolt);
    }
    flangeBoltGeo.dispose();

    const ribGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.21 * S, 0.008 * S, 1, L.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`prop_housing_rib_${i + 1}`, ribGeo, matHousing);
        rib.position.set(Math.cos(ang) * (L.rCollar - 0.006 * S), Math.sin(ang) * (L.rCollar - 0.006 * S), L.collarZ - 0.01 * S);
        rib.rotation.z = ang - Math.PI * 0.5;
        housingGroup.add(rib);
    }
    ribGeo.dispose();

    const oilCupGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.025 * S], [0.040 * S, 0.035 * S],
        [0.040 * S, 0.068 * S], [0.032 * S, 0.076 * S], [0, 0.076 * S]
    ], 10);
    const oilCup = markNamedPart(makeMesh('prop_brass_oiler', oilCupGeo, matBrassStatic));
    oilCup.position.set(-L.rCollar * 0.88, 0.04 * S, L.collarZ);
    oilCup.rotation.z = Math.PI * 0.5;
    housingGroup.add(oilCup);
    oilCupGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.026 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const beaconBase = makeMesh('prop_beacon_base', beaconBaseGeo, matBrassStatic);
    beaconBase.position.set(0, L.rCollar - 0.012 * S, L.collarZ - 0.02 * S);
    const beaconLamp = markNamedPart(makeMesh('prop_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false));
    beaconLamp.position.set(0, L.rCollar + 0.042 * S, L.collarZ - 0.02 * S);
    housingGroup.add(beaconBase, beaconLamp);
    beaconBaseGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge, 0.038 * S],
        [L.rGauge * 0.90, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('prop_tach_gauge_pod', gaugePodGeo, matBrassStatic));
    gaugePod.position.set(L.rCollar + L.rGauge * 0.55, 0.02 * S, L.collarZ + 0.01 * S);
    housingGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const gaugeBracket = makeMesh('prop_tach_bracket', makeRoundedBox(0.09 * S, 0.055 * S, 0.065 * S, 0.01 * S, 1, L.smoothness), matHousing);
    gaugeBracket.position.set(L.rCollar - 0.01 * S, 0.02 * S, L.collarZ + 0.005 * S);
    housingGroup.add(gaugeBracket);

    const matTachDecal = makeCanvasDecal('mat_prop_tach_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0.75 * Math.PI, 2.25 * Math.PI); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 1.92 * Math.PI, 2.25 * Math.PI); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = (0.75 + (t / 8) * 1.5) * Math.PI;
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + h * 0.26, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('prop_tach_dial_decal', gaugePod, matTachDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: housingGroup
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rShaft, -0.22 * S], [L.rShaft, -0.05 * S], [0, -0.05 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('prop_drive_shaft', shaftGeo, matIronSpin));
    shaftGeo.dispose();

    const hubBarrelGeo = makeLatheProfile([
        [0, -L.hubDepth * 0.5], [L.rHub * 0.92, -L.hubDepth * 0.5], [L.rHub, -L.hubDepth * 0.36],
        [L.rHub, L.hubDepth * 0.36], [L.rHub * 0.92, L.hubDepth * 0.5], [0, L.hubDepth * 0.5]
    ], 20);
    hubBarrelGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('prop_hub_barrel', bakeConvexEdgeHighlight(hubBarrelGeo), matIronSpin)));
    hubBarrelGeo.dispose();

    const facePlateGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.86, 0], [L.rHub * 0.86, 0.022 * S], [L.rHub * 0.78, 0.030 * S], [0, 0.030 * S]
    ], 18);
    facePlateGeo.rotateX(Math.PI * 0.5);
    const frontPlate = markNamedPart(makeMesh('prop_hub_faceplate', facePlateGeo, matBrassSpin));
    frontPlate.position.set(0, 0, L.hubDepth * 0.46);
    const backPlate = makeMesh('prop_hub_backplate', facePlateGeo, matBrassSpin);
    backPlate.rotation.y = Math.PI;
    backPlate.position.set(0, 0, -L.hubDepth * 0.46);
    rotorPivot.add(frontPlate, backPlate);
    facePlateGeo.dispose();

    const hubBoltGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.017 * S, 0.016 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], 6);
    hubBoltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rB = L.rHub * 0.62;
        const hBolt = makeMesh(`prop_hub_bolt_${i + 1}`, hubBoltGeo, matIronSpin);
        hBolt.position.set(Math.cos(ang) * rB, Math.sin(ang) * rB, L.hubDepth * 0.58);
        rotorPivot.add(hBolt);
    }
    hubBoltGeo.dispose();

    if (hasSpinner) {
        const spinnerGeo = makeLatheProfile([
            [0, 0], [L.rHub * 0.74, 0], [L.rHub * 0.72, 0.05 * S], [L.rHub * 0.60, 0.13 * S],
            [L.rHub * 0.40, 0.21 * S], [L.rHub * 0.16, 0.26 * S], [0, 0.28 * S]
        ], 20);
        spinnerGeo.rotateX(Math.PI * 0.5);
        const spinner = markNamedPart(makeMesh('prop_nose_spinner', spinnerGeo, matBrassSpin));
        spinner.position.set(0, 0, L.hubDepth * 0.52);
        rotorPivot.add(spinner);
        spinnerGeo.dispose();

        const spinnerTipGeo = makeLatheProfile([
            [0, 0], [L.rHub * 0.20, 0], [L.rHub * 0.14, 0.032 * S], [0, 0.044 * S]
        ], 12);
        spinnerTipGeo.rotateX(Math.PI * 0.5);
        const spinnerTip = makeMesh('prop_spinner_cap', spinnerTipGeo, matIronSpin);
        spinnerTip.position.set(0, 0, L.hubDepth * 0.52 + 0.245 * S);
        rotorPivot.add(spinnerTip);
        spinnerTipGeo.dispose();
    } else {
        const castleNutGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.042 * S], [0.044 * S, 0.052 * S],
            [0.030 * S, 0.052 * S], [0.030 * S, 0.072 * S], [0, 0.078 * S]
        ], 6);
        castleNutGeo.rotateX(Math.PI * 0.5);
        const castleNut = markNamedPart(makeMesh('prop_center_castle_nut', castleNutGeo, matIronSpin));
        castleNut.position.set(0, 0, L.hubDepth * 0.56);
        rotorPivot.add(castleNut);
        castleNutGeo.dispose();
    }

    const bladeGeo = makeLoftSurface(
        [[0, L.rHub * 0.72, 0], [0, L.rBladeTip * 0.30, 0], [0, L.rBladeTip * 0.62, 0], [0, L.rBladeTip * 0.88, 0], [0, L.rBladeTip, 0]],
        [
            { t: 0.00, profile: 'airfoil', chord: 0.105 * S, thickness: 0.056 * S, twistDeg: 34 },
            { t: 0.24, profile: 'airfoil', chord: 0.175 * S, thickness: 0.044 * S, twistDeg: 27 },
            { t: 0.58, profile: 'airfoil', chord: 0.215 * S, thickness: 0.032 * S, twistDeg: 18 },
            { t: 0.86, profile: 'airfoil', chord: 0.165 * S, thickness: 0.022 * S, twistDeg: 12 },
            { t: 1.00, profile: 'airfoil', chord: 0.078 * S, thickness: 0.015 * S, twistDeg: 9 }
        ],
        { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );

    const stripeGeo = makeLoftSurface(
        [[0, L.rBladeTip * 0.71, 0], [0, L.rBladeTip * 0.75, 0], [0, L.rBladeTip * 0.79, 0]],
        [
            { t: 0.0, profile: 'airfoil', chord: 0.205 * S, thickness: 0.036 * S, twistDeg: 16 },
            { t: 0.5, profile: 'airfoil', chord: 0.197 * S, thickness: 0.034 * S, twistDeg: 15 },
            { t: 1.0, profile: 'airfoil', chord: 0.188 * S, thickness: 0.032 * S, twistDeg: 14 }
        ],
        { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );

    const tipSheathGeo = makeLoftSurface(
        [[0, L.rBladeTip * 0.805, 0], [0, L.rBladeTip * 0.91, 0], [0, L.rBladeTip * 1.01, 0]],
        [
            { t: 0.0, profile: 'airfoil', chord: 0.186 * S, thickness: 0.033 * S, twistDeg: 13.5 },
            { t: 0.55, profile: 'airfoil', chord: 0.150 * S, thickness: 0.028 * S, twistDeg: 11 },
            { t: 1.0, profile: 'airfoil', chord: 0.088 * S, thickness: 0.023 * S, twistDeg: 9 }
        ],
        { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );

    const rootFerruleGeo = makeLatheProfile([
        [0, L.rHub * 0.76], [0.064 * S, L.rHub * 0.76], [0.068 * S, L.rHub * 0.98],
        [0.056 * S, L.rHub * 1.38], [0, L.rHub * 1.38]
    ], 12);

    for (let i = 0; i < bladeCount; i++) {
        const bladeGrp = makeGroup(`prop_blade_grp_${i + 1}`);
        bladeGrp.rotation.z = (i / bladeCount) * Math.PI * 2;
        bladeGrp.add(
            markNamedPart(makeMesh(`prop_blade_wood_${i + 1}`, bladeGeo, matWoodSpin)),
            makeMesh(`prop_blade_stripe_${i + 1}`, stripeGeo, matStripeSpin),
            makeMesh(`prop_blade_tip_sheath_${i + 1}`, tipSheathGeo, matBrassSpin),
            makeMesh(`prop_blade_ferrule_${i + 1}`, rootFerruleGeo, matBrassSpin)
        );
        rotorPivot.add(bladeGrp);
    }
    bladeGeo.dispose();
    stripeGeo.dispose();
    tipSheathGeo.dispose();
    rootFerruleGeo.dispose();

    if (hasShroudRing) {
        const shroudGeo = makeLatheProfile([
            [L.rShroudIn, -0.075 * S], [L.rShroudOut, -0.068 * S], [L.rShroudOut, 0.068 * S],
            [L.rShroudIn, 0.075 * S], [L.rShroudIn, -0.075 * S]
        ], 36);
        shroudGeo.rotateX(Math.PI * 0.5);
        housingGroup.add(markNamedPart(makeMesh('prop_safety_shroud_ring', bakeConvexEdgeHighlight(shroudGeo), matBrassStatic)));
        shroudGeo.dispose();

        const bossGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.012 * S, 1, L.smoothness);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const pCollar = [Math.cos(ang) * (L.rCollar * 0.90), Math.sin(ang) * (L.rCollar * 0.90), L.collarZ - 0.03 * S];
            const pRing = [Math.cos(ang) * (L.rShroudIn + 0.032 * S), Math.sin(ang) * (L.rShroudIn + 0.032 * S), -0.062 * S];
            makeStrutBetween(`prop_shroud_strut_${i + 1}`, pCollar, pRing, [0.024 * S, 0.018 * S], matHousing, { embed: 0.02 * S, parent: housingGroup });

            const boss = makeMesh(`prop_shroud_boss_${i + 1}`, bossGeo, matHousing);
            boss.position.set(pRing[0], pRing[1], -0.055 * S);
            boss.rotation.z = ang;
            housingGroup.add(boss);
        }
        bossGeo.dispose();
    }

    addSocket('port_a', animGroup, [0, 0, L.rearFlangeZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.rCollar - 0.04 * S, 0.04 * S, L.collarZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(rotorPivot, { name: 'col_prop_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider(housingGroup, { name: 'col_prop_housing', type: 'box', parentNode: housingGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}