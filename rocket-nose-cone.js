// Asset: rocket_nose_cone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_nose_cone',
    name: 'Rocket Nose Cone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_fairing'],
    sceneTags: ['rocket', 'nose_cone', 'space', 'fairing', 'aerospace', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'agency_crimson', 'titanium_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneHeight: { type: 'number', group: 'proportion', default: 1.95, min: 1.5, max: 2.4, step: 0.15 },
        hasCanardFins: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Fairing',
            values: { colorway: 'orbital_white', accentColor: '', coneHeight: 1.95, hasCanardFins: true, hasTelemetryMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Capsule',
            values: { colorway: 'titanium_stealth', accentColor: '', coneHeight: 1.5, hasCanardFins: false, hasTelemetryMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Crimson Booster Nose',
            values: { colorway: 'agency_crimson', accentColor: '', coneHeight: 2.4, hasCanardFins: true, hasTelemetryMast: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Launch Telemetry',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', coneHeight: 2.1, hasCanardFins: true, hasTelemetryMast: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slick Finless Payload Cone',
            values: { colorway: 'agency_crimson', accentColor: '#FF9E2C', coneHeight: 1.8, hasCanardFins: false, hasTelemetryMast: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rocket_booster_stage', 'launch_gantry_tower', 'orbital_docking_ring', 'cryo_fuel_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'agency_crimson', 'titanium_stealth'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneHeight = clamp(options.coneHeight, 1.5, 2.4, 1.95);
    const hasCanardFins = options.hasCanardFins !== undefined ? Boolean(options.hasCanardFins) : true;
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coneHeight, hasCanardFins, hasTelemetryMast, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#EAEFF5', stripe: '#C93B4B', frame: '#3A414A', metal: '#B8C4D0', ablative: '#272C34', glow: '#00E5FF' },
        agency_crimson: { hull: '#C93B4B', stripe: '#FFF6E5', frame: '#323842', metal: '#D4A24C', ablative: '#23272F', glow: '#FF9E2C' },
        titanium_stealth: { hull: '#525964', stripe: '#D4A24C', frame: '#2E333B', metal: '#9AA7B4', ablative: '#1E2228', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.22 * S;
    const drumH = 0.46 * S;
    const ogiveH = (coneHeight - 0.68) * S;
    const tipH = 0.26 * S;
    const rBase = 0.64 * S;
    const rDrum = 0.56 * S;
    const collarY = baseH + drumH + ogiveH * 0.42;
    const rCollar = rDrum * 0.72;
    const tipBaseY = baseH + drumH + ogiveH;
    const tipTopY = tipBaseY + tipH;
    const mastH = 0.42 * S;

    const L = strictLayout({
        S,
        baseH,
        drumH,
        ogiveH,
        tipH,
        rBase,
        rDrum,
        collarY,
        rCollar,
        tipBaseY,
        tipTopY,
        mastH,
        rTipBase: rDrum * 0.34,
        rGauge: 0.095 * S,
        umbilicalY: baseH + drumH * 0.52,
        umbilicalX: rDrum + 0.08 * S
    });

    const evalOgiveRadius = (y) => {
        if (y <= L.baseH + L.drumH) return L.rDrum;
        const u = Math.max(0, Math.min(1, (y - (L.baseH + L.drumH)) / L.ogiveH));
        return L.rTipBase + (L.rDrum - L.rTipBase) * Math.pow(1 - u * u, 0.78);
    };

    const matHull = makeMat('mat_nose_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_nose_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.06
    });
    const matFrame = makeMat('mat_nose_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_nose_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_nose_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matAblative = makeMat('mat_nose_ablative', 'stone_mineral', {
        color: pal.ablative, roughness: 0.88, metalness: 0.04
    });
    const matLens = makeMat('mat_nose_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.25, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_nose_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nose_hull) matByName.mat_nose_hull.color.set(p.hull);
        if (matByName.mat_nose_stripe) matByName.mat_nose_stripe.color.set(p.stripe);
        if (matByName.mat_nose_frame) matByName.mat_nose_frame.color.set(p.frame);
        if (matByName.mat_nose_hardware) matByName.mat_nose_hardware.color.set(p.metal);
        if (matByName.mat_nose_rotor) matByName.mat_nose_rotor.color.set(p.metal);
        if (matByName.mat_nose_ablative) matByName.mat_nose_ablative.color.set(p.ablative);
        if (matByName.mat_nose_beacon) {
            matByName.mat_nose_beacon.color.set(g);
            setDayEmissive(matByName.mat_nose_beacon, g, 0.30);
            setNightEmissive(matByName.mat_nose_beacon, g, 1.55);
        }
    });

    // 1. Primary Base Interstage Flange & Rubber Gasket Plinth
    const gasketGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.03, 0],
        [L.rBase * 1.03, 0.045 * S],
        [L.rBase * 0.98, 0.06 * S],
        [0, 0.06 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('nose_base_gasket', gasketGeo, matAblative)));
    gasketGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0.05 * S],
        [L.rBase, 0.05 * S],
        [L.rBase, 0.14 * S],
        [L.rBase * 0.95, 0.17 * S],
        [L.rDrum * 1.04, 0.17 * S],
        [L.rDrum * 1.01, L.baseH + 0.02 * S],
        [0, L.baseH + 0.02 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('nose_interstage_flange', bakeConvexEdgeHighlight(flangeGeo), matFrame)));
    flangeGeo.dispose();

    // 12 Perimeter Separation Bolts
    const boltGeo = makeRoundedBox(0.046 * S, 0.038 * S, 0.046 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rBolt = L.rBase * 0.90;
        const bolt = makeMesh(`nose_flange_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.cos(ang) * rBolt, 0.165 * S, Math.sin(ang) * rBolt);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4 Heavy Tie-Down Gusset Brackets
    const gussetGeo = makeRoundedBox(0.065 * S, 0.13 * S, 0.12 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const gusset = makeMesh(`nose_base_gusset_${i + 1}`, gussetGeo, matFrame);
        gusset.position.set(Math.cos(ang) * (L.rDrum + 0.03 * S), L.baseH - 0.01 * S, Math.sin(ang) * (L.rDrum + 0.03 * S));
        gusset.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 2. Main Cylindrical Payload Drum & Tangent-Ogive Fairing Body
    const fairingPts = [
        [0, L.baseH],
        [L.rDrum, L.baseH],
        [L.rDrum, L.baseH + L.drumH * 0.35],
        [L.rDrum * 0.992, L.baseH + L.drumH * 0.37],
        [L.rDrum, L.baseH + L.drumH * 0.39],
        [L.rDrum, L.baseH + L.drumH]
    ];
    const ogiveSteps = 12;
    for (let i = 1; i <= ogiveSteps; i++) {
        const u = i / ogiveSteps;
        const y = L.baseH + L.drumH + u * L.ogiveH;
        fairingPts.push([evalOgiveRadius(y), y]);
    }
    fairingPts.push([0, L.tipBaseY]);
    const fairingGeo = makeLatheProfile(fairingPts, 28);
    const fairingMesh = markNamedPart(makeMesh('nose_ogive_fairing', fairingGeo, matHull));
    animGroup.add(fairingMesh);
    fairingGeo.dispose();

    // Accent Band Collar Ring at Drum-to-Ogive Shoulder
    const bandY = L.baseH + L.drumH;
    const bandGeo = makeLatheProfile([
        [0, bandY - 0.045 * S],
        [L.rDrum + 0.014 * S, bandY - 0.045 * S],
        [L.rDrum + 0.018 * S, bandY],
        [L.rDrum + 0.012 * S, bandY + 0.045 * S],
        [0, bandY + 0.045 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('nose_shoulder_band', bandGeo, matStripe)));
    bandGeo.dispose();

    // 3. Ablative Carbon-Ceramic Thermal Nose Tip & Thermal Transition Ring
    const thermalRingGeo = makeLatheProfile([
        [0, L.tipBaseY - 0.03 * S],
        [L.rTipBase + 0.018 * S, L.tipBaseY - 0.03 * S],
        [L.rTipBase + 0.022 * S, L.tipBaseY + 0.025 * S],
        [0, L.tipBaseY + 0.025 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('nose_thermal_ring', thermalRingGeo, matHardware)));
    thermalRingGeo.dispose();

    const tipPts = [[0, L.tipBaseY]];
    const tipSteps = 8;
    for (let i = 0; i <= tipSteps; i++) {
        const u = i / tipSteps;
        const y = L.tipBaseY + u * L.tipH;
        const r = L.rTipBase * Math.pow(Math.max(0, 1 - u * u), 0.62);
        tipPts.push([r, y]);
    }
    tipPts.push([0, L.tipTopY]);
    const tipGeo = makeLatheProfile(tipPts, 24);
    animGroup.add(markNamedPart(makeMesh('nose_ablative_tip', tipGeo, matAblative)));
    tipGeo.dispose();

    // 4. Clamshell Fairing Separation Seam Rails (+X and -X) & Pyrotechnic Clamps
    const clampGeo = makeRoundedBox(0.055 * S, 0.068 * S, 0.095 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seamPts = [];
        for (let i = 0; i <= 8; i++) {
            const y = L.baseH + 0.04 * S + (i / 8) * (L.drumH + L.ogiveH * 0.92);
            const r = evalOgiveRadius(y) + 0.004 * S;
            seamPts.push([sgn * r, y, 0]);
        }
        const railGeo = makeTaperedTube(seamPts, 0.018 * S, 14, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        animGroup.add(makeMesh(`nose_seam_rail_${tag}`, railGeo, matFrame));
        railGeo.dispose();

        for (let c = 0; c < 2; c++) {
            const cy = L.baseH + L.drumH * (0.28 + c * 0.48);
            const cl = makeMesh(`nose_pyro_clamp_${tag}_${c + 1}`, clampGeo, matHardware);
            cl.position.set(sgn * (L.rDrum + 0.012 * S), cy, 0);
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    // 5. Rotating Telemetry & Orbital Docking Collar (`rotor_pivot` — Mandatory Rotary Mechanism)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.collarY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rCollarActual = evalOgiveRadius(L.collarY);
    const rotorRingGeo = makeLatheProfile([
        [0, -0.055 * S],
        [rCollarActual + 0.048 * S, -0.055 * S],
        [rCollarActual + 0.062 * S, -0.025 * S],
        [rCollarActual + 0.062 * S, 0.025 * S],
        [rCollarActual + 0.048 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('nose_telemetry_collar', bakeConvexEdgeHighlight(rotorRingGeo), matRotor)));
    rotorRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.052 * S, 0.064 * S, 0.078 * S, 0.010 * S, 1, 2.5);
    const lensGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const lug = makeMesh(`nose_collar_lug_${i + 1}`, lugGeo, matRotor);
        lug.position.set(Math.cos(ang) * (rCollarActual + 0.056 * S), 0, Math.sin(ang) * (rCollarActual + 0.056 * S));
        lug.rotation.y = -ang + Math.PI * 0.5;
        rotorPivot.add(lug);

        const lensAng = ang + Math.PI * 0.25;
        const lens = makeMesh(`nose_lidar_lens_${i + 1}`, lensGeo, matLens);
        lens.position.set(Math.cos(lensAng) * (rCollarActual + 0.058 * S), 0, Math.sin(lensAng) * (rCollarActual + 0.058 * S));
        rotorPivot.add(lens);
    }
    lugGeo.dispose();
    lensGeo.dispose();

    // 6. RCS Attitude Control Thruster Pods (4x on Lower Ogive below Rotary Collar)
    const rcsY = L.baseH + L.drumH + L.ogiveH * 0.16;
    const rRcs = evalOgiveRadius(rcsY);
    const rcsHousingGeo = makeRoundedBox(0.09 * S, 0.14 * S, 0.08 * S, 0.016 * S, 2, 2.5);
    const rcsNozzleGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.030 * S, 0.048 * S],
        [0.018 * S, 0.048 * S],
        [0, 0.012 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const pod = makeMesh(`nose_rcs_pod_${i + 1}`, rcsHousingGeo, matFrame);
        pod.position.set(Math.cos(ang) * (rRcs + 0.012 * S), rcsY, Math.sin(ang) * (rRcs + 0.012 * S));
        pod.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pod);

        const noz = makeMesh(`nose_rcs_nozzle_${i + 1}`, rcsNozzleGeo, matHardware);
        noz.position.set(Math.cos(ang) * (rRcs + 0.048 * S), rcsY, Math.sin(ang) * (rRcs + 0.048 * S));
        noz.rotation.y = -ang + Math.PI * 0.5;
        noz.rotation.x = Math.PI * 0.5;
        animGroup.add(noz);
    }
    rcsHousingGeo.dispose();
    rcsNozzleGeo.dispose();

    // 7. Structural Knob: 4 Aerodynamic Stabilization Canard Fins (at 45° Diagonals)
    if (hasCanardFins) {
        const finPts = [
            [-0.04 * S, 0],
            [0.34 * S, 0.04 * S],
            [0.30 * S, 0.16 * S],
            [-0.04 * S, 0.30 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
        const finRootGeo = makeRoundedBox(0.08 * S, 0.32 * S, 0.075 * S, 0.012 * S, 1, 2.5);
        const finY = L.baseH + 0.08 * S;
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const fin = makeMesh(`nose_canard_fin_${i + 1}`, finGeo, matStripe);
            fin.position.set(Math.cos(ang) * (L.rDrum - 0.02 * S), finY, Math.sin(ang) * (L.rDrum - 0.02 * S));
            fin.rotation.y = -ang;
            animGroup.add(fin);

            const rootFair = makeMesh(`nose_canard_root_${i + 1}`, finRootGeo, matFrame);
            rootFair.position.set(Math.cos(ang) * (L.rDrum + 0.008 * S), finY + 0.15 * S, Math.sin(ang) * (L.rDrum + 0.008 * S));
            rootFair.rotation.y = -ang;
            animGroup.add(rootFair);
        }
        finGeo.dispose();
        finRootGeo.dispose();
    }

    // 8. Hero Asymmetry: Side Cryogenic Umbilical Box (-X) & Braided Conduit Hose
    const umbBoxGeo = makeRecessedPanel(0.11 * S, 0.24 * S, 0.18 * S, 0.022 * S, 0.028 * S, 0.010 * S, { upAxis: '-x' });
    const umbBox = markNamedPart(makeMesh('nose_umbilical_box', umbBoxGeo, matFrame));
    umbBox.position.set(-(L.rDrum + 0.025 * S), L.umbilicalY, 0.14 * S);
    animGroup.add(umbBox);
    umbBoxGeo.dispose();

    const hosePts = [
        [-(L.rDrum + 0.055 * S), L.umbilicalY - 0.08 * S, 0.14 * S],
        [-(L.rDrum + 0.105 * S), L.umbilicalY - 0.16 * S, 0.18 * S],
        [-(L.rDrum + 0.085 * S), L.baseH + 0.04 * S, 0.20 * S],
        [-(L.rDrum + 0.02 * S), L.baseH - 0.04 * S, 0.16 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.024 * S, 12, 8);
    animGroup.add(makeMesh('nose_cryo_hose', hoseGeo, matAblative));
    hoseGeo.dispose();

    // 9. Back-3/4 Polish (-Z): Pressurization Manifold, Circular Pressure Gauge & Status Beacon
    const rearManifoldGeo = makeRoundedBox(0.32 * S, 0.28 * S, 0.11 * S, 0.018 * S, 2, 2.5);
    const rearManifold = markNamedPart(makeMesh('nose_rear_manifold', rearManifoldGeo, matFrame));
    rearManifold.position.set(0, L.baseH + L.drumH * 0.50, -(L.rDrum + 0.018 * S));
    animGroup.add(rearManifold);
    rearManifoldGeo.dispose();

    const gaugeHostGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.045 * S],
        [0, 0.045 * S]
    ], 20);
    gaugeHostGeo.rotateX(-Math.PI * 0.5);
    const gaugeHost = makeMesh('nose_gauge_housing', gaugeHostGeo, matHardware);
    gaugeHost.position.set(0, L.baseH + L.drumH * 0.52, -(L.rDrum + 0.068 * S));
    animGroup.add(gaugeHost);
    gaugeHostGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 20);
    const gaugeRim = makeMesh('nose_gauge_rim', gaugeRimGeo, matHardware);
    gaugeRim.position.set(0, L.baseH + L.drumH * 0.52, -(L.rDrum + 0.113 * S));
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_nose_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.6);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const gaugeDiam = L.rGauge * 1.78;
    mountSurfaceDecal('nose_pressure_gauge_face', gaugeHost, matGaugeDecal, [gaugeDiam, gaugeDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front (+Z) Mission Stencil Decal & Avionics Status Beacon
    const matMissionDecal = makeCanvasDecal('mat_nose_mission_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(16, 18, w - 32, 34);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 62, w - 32, 16);
        ctx2d.fillStyle = '#232830';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP-01', w * 0.5, 174, w - 48);
        ctx2d.fillStyle = '#525964';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FAIRING STAGE', w * 0.5, 224, w - 48);
    }, { width: 512, height: 256, transparent: true });
    mountSurfaceDecal('nose_mission_decal', fairingMesh, matMissionDecal, [0.46 * S, 0.23 * S], {
        face: '+z', offsetUV: [0, -(L.ogiveH * 0.5 + L.drumH * 0.08)], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const frontBeacon = markNamedPart(makeMesh('nose_front_status_beacon', makeRoundedBox(0.14 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.5), matGlow, false));
    frontBeacon.position.set(0, L.baseH + L.drumH + 0.08 * S, evalOgiveRadius(L.baseH + L.drumH + 0.08 * S) + 0.008 * S);
    animGroup.add(frontBeacon);

    // 10. Structural Knob: Apex Pitot-Static & Telemetry Probe Spire
    if (hasTelemetryMast) {
        const mastGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.052 * S, 0.05 * S],
            [0.026 * S, 0.08 * S],
            [0.022 * S, L.mastH * 0.55],
            [0.034 * S, L.mastH * 0.58],
            [0.034 * S, L.mastH * 0.64],
            [0.016 * S, L.mastH * 0.68],
            [0.012 * S, L.mastH - 0.04 * S],
            [0, L.mastH - 0.04 * S]
        ], 16);
        const mastMesh = markNamedPart(makeMesh('nose_telemetry_mast', mastGeo, matHardware));
        mastMesh.position.set(0, L.tipTopY - 0.02 * S, 0);
        animGroup.add(mastMesh);
        mastGeo.dispose();

        const tipBeacon = makeMesh('nose_mast_tip_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        tipBeacon.position.set(0, L.tipTopY + L.mastH - 0.035 * S, 0);
        animGroup.add(tipBeacon);
    }

    // 11. Sockets & Colliders
    addSocket('port_a', animGroup, [0, 0.02 * S, 0], [Math.PI, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.umbilicalX, L.umbilicalY, 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.tipTopY + (hasTelemetryMast ? L.mastH : 0.02 * S), 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([fairingMesh], { name: 'col_nose_cone_hull', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    addAutoCollider([rotorPivot], { name: 'col_nose_telemetry_collar', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });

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