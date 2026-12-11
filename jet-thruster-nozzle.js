// Asset: jet_thruster_nozzle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Grounded aerospace vectoring jet thruster nozzle with spinning turbine rotor & afterburner core

export const meta = {
    id: 'jet_thruster_nozzle',
    name: 'Vectoring Jet Thruster Nozzle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['jet', 'thruster', 'nozzle', 'turbine', 'afterburner', 'propulsion', 'aerospace', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_cobalt', options: ['titanium_cobalt', 'carbon_amber', 'nasa_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasExternalManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Cobalt Vectoring', values: { colorway: 'titanium_cobalt', accentColor: '', petalCount: 12, hasExternalManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Petal Thruster', values: { colorway: 'carbon_amber', accentColor: '', petalCount: 8, hasExternalManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Petal Booster', values: { colorway: 'nasa_ceramic', accentColor: '', petalCount: 16, hasExternalManifold: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Full Afterburner Ignition', values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', petalCount: 14, hasExternalManifold: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stealth Carbon Nozzle', values: { colorway: 'carbon_amber', accentColor: '#FF9E2C', petalCount: 10, hasExternalManifold: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cryo_fuel_tank_skid', 'orbital_radar_dish', 'mech_reactor_core', 'aerospace_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_cobalt', 'carbon_amber', 'nasa_ceramic'], 'titanium_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 8, 16, 12);
    const hasExternalManifold = options.hasExternalManifold !== undefined ? Boolean(options.hasExternalManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasExternalManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_cobalt: { casing: '#465466', trim: '#2A303A', petal: '#B8C4D0', brass: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        carbon_amber: { casing: '#343A44', trim: '#20242B', petal: '#8F9AA8', brass: '#C88D3E', base: '#1E2229', glow: '#FF9E2C' },
        nasa_ceramic: { casing: '#D8DEE6', trim: '#38404C', petal: '#A6B4C4', brass: '#D4A24C', base: '#282E38', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalCount,
        hasExternalManifold,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.26 * S,
        axleY: 0.74 * S,
        rCasing: 0.44 * S,
        rInner: 0.34 * S,
        rThroat: 0.36 * S,
        rExit: 0.31 * S,
        rHub: 0.12 * S,
        rFlange: 0.50 * S,
        rManifold: 0.49 * S,
        rGauge: 0.095 * S,
        casingRearZ: -0.66 * S,
        casingFrontZ: 0.16 * S,
        nozzleExitZ: 0.78 * S,
        portX: 0.62 * S,
        portZ: -0.22 * S
    });

    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matCasing = makeMat('mat_thruster_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_thruster_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'carbon_weave'
    });
    const matPetal = makeMat('mat_thruster_petal', 'metal_hardware', {
        color: pal.petal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_thruster_rotor', 'metal_hardware', {
        color: pal.petal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_thruster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_thruster_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_casing) matByName.mat_thruster_casing.color.set(p.casing);
        if (matByName.mat_thruster_trim) matByName.mat_thruster_trim.color.set(p.trim);
        if (matByName.mat_thruster_petal) matByName.mat_thruster_petal.color.set(p.petal);
        if (matByName.mat_thruster_rotor) matByName.mat_thruster_rotor.color.set(p.petal);
        if (matByName.mat_thruster_brass) matByName.mat_thruster_brass.color.set(p.brass);
        if (matByName.mat_thruster_base) matByName.mat_thruster_base.color.set(p.base);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(g);
            setDayEmissive(matByName.mat_thruster_core, g, 0.42);
            setNightEmissive(matByName.mat_thruster_core, g, 1.75);
        }
    });

    // 1. Grounded Test-Stand Plinth & Twin Saddle Cradles
    const baseSlab = markNamedPart(makeMesh(
        'thruster_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, -0.14 * S);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, -0.14 * S + sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradleShape = [
        [-0.46 * S, 0],
        [0.46 * S, 0],
        [0.42 * S, 0.34 * S],
        [0.32 * S, 0.34 * S],
        [0.24 * S, 0.21 * S],
        [0, 0.16 * S],
        [-0.24 * S, 0.21 * S],
        [-0.32 * S, 0.34 * S],
        [-0.42 * S, 0.34 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleShape, 0.14 * S, 0.016 * S, { axis: 'z', bevelSegments: 1 }));
    for (const [idx, zPos] of [-0.46 * S, 0.02 * S].entries()) {
        const cradle = markNamedPart(makeMesh(idx === 0 ? 'thruster_cradle_rear' : 'thruster_cradle_front', cradleGeo, matTrim));
        cradle.position.set(0, L.baseH - 0.018 * S, zPos);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const gussetGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.56 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const gusset = makeMesh(`thruster_side_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
        gusset.position.set(sgn * 0.48 * S, L.baseH + 0.075 * S, -0.22 * S);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Asymmetric Focal Accent: Right-side Diagnostic Telemetry Console + Circular Pressure Gauge + Status Beacon
    const consoleHost = markNamedPart(makeMesh(
        'thruster_diag_console',
        makeRecessedPanel(0.28 * S, 0.36 * S, 0.26 * S, 0.032 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' }),
        matTrim
    ));
    consoleHost.position.set(-0.54 * S, L.baseH + 0.26 * S, 0.22 * S);
    animGroup.add(consoleHost);

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5A36';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.25, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('thruster_pressure_gauge', consoleHost, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.026 * S,
        surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.012 * S, 8, 18);
    const gaugeRim = makeMesh('thruster_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(-0.54 * S, L.baseH + 0.26 * S, 0.336 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const beaconBase = makeMesh('thruster_beacon_base', makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
    ], 12), matBrass);
    beaconBase.position.set(-0.54 * S, L.baseH + 0.43 * S, 0.22 * S);
    const beaconDome = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 8), matCore, false);
    beaconDome.position.set(-0.54 * S, L.baseH + 0.49 * S, 0.22 * S);
    animGroup.add(beaconBase, beaconDome);

    // 2. Main Thick-Walled Aerospace Engine Casing & Rear Intake Flange
    const casingProfile = [
        [L.rInner, L.casingRearZ],
        [L.rCasing * 0.96, L.casingRearZ],
        [L.rCasing, L.casingRearZ + 0.06 * S],
        [L.rCasing, -0.44 * S],
        [L.rCasing + 0.035 * S, -0.42 * S],
        [L.rCasing + 0.035 * S, -0.34 * S],
        [L.rCasing, -0.32 * S],
        [L.rCasing, -0.06 * S],
        [L.rCasing + 0.045 * S, -0.03 * S],
        [L.rCasing + 0.045 * S, 0.08 * S],
        [L.rThroat + 0.04 * S, L.casingFrontZ],
        [L.rInner * 0.94, L.casingFrontZ],
        [L.rInner * 0.92, -0.10 * S],
        [L.rInner, L.casingRearZ]
    ];
    const casingGeo = bakeConvexEdgeHighlight(makeLatheProfile(casingProfile, lodSeg(22, 16)));
    casingGeo.rotateX(Math.PI * 0.5);
    const mainCasing = markNamedPart(makeMesh('thruster_main_casing', casingGeo, matCasing));
    mainCasing.position.set(0, L.axleY, 0);
    animGroup.add(mainCasing);

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner * 0.96, -0.06 * S],
        [L.rFlange, -0.06 * S],
        [L.rFlange, 0.05 * S],
        [L.rCasing * 0.94, 0.05 * S],
        [L.rInner * 0.96, 0.02 * S],
        [L.rInner * 0.96, -0.06 * S]
    ], lodSeg(20, 14)));
    flangeGeo.rotateX(Math.PI * 0.5);
    const intakeFlange = markNamedPart(makeMesh('thruster_intake_flange', flangeGeo, matTrim));
    intakeFlange.position.set(0, L.axleY, L.casingRearZ + 0.02 * S);
    animGroup.add(intakeFlange);

    const flBoltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.04 * S, 6);
    flBoltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const fBolt = makeMesh(`thruster_flange_bolt_${i + 1}`, flBoltGeo, matBrass);
        fBolt.position.set(Math.cos(ang) * (L.rFlange - 0.036 * S), L.axleY + Math.sin(ang) * (L.rFlange - 0.036 * S), L.casingRearZ - 0.042 * S);
        animGroup.add(fBolt);
    }
    flBoltGeo.dispose();

    // Actuation Sync Ring & Twin Side Pipe Ports
    const syncRingGeo = new THREE.TorusGeometry(L.rCasing + 0.045 * S, 0.034 * S, 10, lodSeg(22, 16));
    const syncRing = markNamedPart(makeMesh('thruster_actuation_ring', syncRingGeo, matTrim));
    syncRing.position.set(0, L.axleY, L.casingFrontZ - 0.02 * S);
    animGroup.add(syncRing);
    syncRingGeo.dispose();

    const portGeo = makeLatheProfile([
        [0.075 * S, 0], [0.14 * S, 0], [0.14 * S, 0.035 * S],
        [0.105 * S, 0.035 * S], [0.105 * S, 0.20 * S], [0.075 * S, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`thruster_port_flange_${sgn > 0 ? 'l' : 'r'}`, portGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rCasing - 0.02 * S), L.axleY, L.portZ);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Top-Down Hero Detail: Dorsal Spine, Heat-Dissipation Fins & Aerospace Stencil Plate
    const dorsalSpine = markNamedPart(makeMesh(
        'thruster_dorsal_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.64 * S, 0.016 * S, 2, 2.5)),
        matTrim
    ));
    dorsalSpine.position.set(0, L.axleY + L.rCasing + 0.02 * S, -0.24 * S);
    animGroup.add(dorsalSpine);

    const finGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`thruster_cooling_fin_${f + 1}`, finGeo, matPetal);
        fin.position.set(0, L.axleY + L.rCasing + 0.042 * S, -0.46 * S + f * 0.14 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A838';
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TVN-07 VECTOR', w * 0.5, h * 0.56, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25 });
    mountSurfaceDecal('thruster_dorsal_stencil', dorsalSpine, matStencil, [0.20 * S, 0.10 * S], {
        face: '+y', offsetUV: [0, -0.22 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Convergent-Divergent Vectoring Nozzle Petals & Hydraulic Actuator Pushrods
    const petalLen = L.nozzleExitZ - L.casingFrontZ;
    const petalBaseW = (2 * Math.PI * L.rThroat / petalCount) * 0.86;
    const petalTipW = (2 * Math.PI * L.rExit / petalCount) * 0.84;
    const petalPts = [
        [-petalBaseW * 0.5, 0],
        [petalBaseW * 0.5, 0],
        [petalTipW * 0.5, petalLen],
        [-petalTipW * 0.5, petalLen]
    ];
    const petalOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.032 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    petalOuterGeo.rotateX(Math.PI * 0.5);
    const petalInnerGeo = makeBeveledExtrude([
        [-petalBaseW * 0.42, 0.02 * S],
        [petalBaseW * 0.42, 0.02 * S],
        [petalTipW * 0.40, petalLen - 0.02 * S],
        [-petalTipW * 0.40, petalLen - 0.02 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    petalInnerGeo.rotateX(Math.PI * 0.5);

    const conePitch = Math.atan2(L.rThroat - L.rExit, petalLen);
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const petalGrp = new THREE.Group();
        petalGrp.name = `thruster_petal_grp_${i + 1}`;
        petalGrp.position.set(cosA * L.rThroat, L.axleY + sinA * L.rThroat, L.casingFrontZ - 0.015 * S);
        petalGrp.rotation.z = ang - Math.PI * 0.5;

        const pOuter = makeMesh(`thruster_petal_${i + 1}`, petalOuterGeo, matPetal);
        pOuter.rotation.x = conePitch;
        pOuter.position.set(0, 0.016 * S, 0);
        const pInner = makeMesh(`thruster_petal_liner_${i + 1}`, petalInnerGeo, matTrim);
        pInner.rotation.x = conePitch;
        pInner.position.set(0, -0.014 * S, 0);
        petalGrp.add(pOuter, pInner);
        animGroup.add(petalGrp);

        const rMount = L.rCasing + 0.045 * S;
        const rMidPetal = L.rThroat - (L.rThroat - L.rExit) * 0.52 + 0.022 * S;
        const zMidPetal = L.casingFrontZ + petalLen * 0.52;
        makeStrutBetween(
            `thruster_actuator_rod_${i + 1}`,
            [cosA * rMount, L.axleY + sinA * rMount, L.casingFrontZ - 0.04 * S],
            [cosA * rMidPetal, L.axleY + sinA * rMidPetal, zMidPetal],
            [0.018 * S, 0.012 * S],
            i % 2 === 0 ? matBrass : matPetal,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }
    petalOuterGeo.dispose();
    petalInnerGeo.dispose();

    // 4. Spinning Turbine Rotor Assembly (Centered at local [0, 0, 0] with radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.62 * S], [L.rHub * 0.85, -0.62 * S], [L.rHub, -0.48 * S],
        [L.rHub, 0.14 * S], [L.rHub * 0.78, 0.22 * S], [0, 0.22 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_rotor_shaft', shaftGeo, matTrim)));
    shaftGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, -0.78 * S], [0.045 * S, -0.72 * S], [L.rHub * 0.92, -0.60 * S], [0, -0.60 * S]
    ], 14);
    coneGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_intake_spinner', coneGeo, matRotor)));
    coneGeo.dispose();

    const bladeGeo = makeRoundedBox(0.056 * S, L.rInner - L.rHub + 0.03 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const bladeCount = 10;
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const rMid = (L.rHub + L.rInner) * 0.5;
        const compBlade = makeMesh(`thruster_comp_blade_${b + 1}`, bladeGeo, matRotor);
        compBlade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, -0.56 * S);
        compBlade.rotation.z = ang - Math.PI * 0.5;
        compBlade.rotation.y = 0.42;
        rotorPivot.add(compBlade);

        const turbBlade = makeMesh(`thruster_turb_blade_${b + 1}`, bladeGeo, matRotor);
        turbBlade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.08 * S);
        turbBlade.rotation.z = ang - Math.PI * 0.5;
        turbBlade.rotation.y = -0.38;
        rotorPivot.add(turbBlade);
    }
    bladeGeo.dispose();

    // 5. Afterburner Flameholder & Localized Energy Core (Standard core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, 0.24 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flameRingGeo = new THREE.TorusGeometry(L.rInner * 0.62, 0.024 * S, 10, lodSeg(20, 14));
    corePivot.add(markNamedPart(makeMesh('thruster_flameholder_ring', flameRingGeo, matCore, false)));
    flameRingGeo.dispose();

    const corePlugGeo = makeLatheProfile([
        [0, -0.04 * S], [0.09 * S, -0.02 * S], [0.065 * S, 0.14 * S], [0, 0.18 * S]
    ], 12);
    corePlugGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('thruster_afterburner_core', corePlugGeo, matCore, false)));
    corePlugGeo.dispose();

    const spokeGeo = makeRoundedBox(0.024 * S, L.rInner * 0.64, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2;
        const sp = makeMesh(`thruster_flameholder_spoke_${s + 1}`, spokeGeo, matTrim);
        sp.position.set(Math.cos(ang) * (L.rInner * 0.31), Math.sin(ang) * (L.rInner * 0.31), -0.01 * S);
        sp.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(sp);
    }
    spokeGeo.dispose();

    // 6. Optional External Cryogenic Fuel Manifold, Braided Lines & Sensor Mast
    if (hasExternalManifold) {
        const arcPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -Math.PI * 0.12 + (i / 10) * Math.PI * 1.24;
            arcPts.push([Math.cos(a) * L.rManifold, L.axleY + Math.sin(a) * L.rManifold, L.portZ]);
        }
        const maniGeo = makeTaperedTube(arcPts, 0.032 * S, 20, 10);
        animGroup.add(markNamedPart(makeMesh('thruster_fuel_manifold', maniGeo, matBrass)));
        maniGeo.dispose();

        for (const sgn of [-1, 1]) {
            const feedPts = [
                [sgn * (L.rCasing + 0.06 * S), L.axleY + 0.02 * S, L.portZ],
                [sgn * (L.rCasing + 0.11 * S), L.axleY + 0.14 * S, -0.04 * S],
                [sgn * (L.rCasing + 0.05 * S), L.axleY + 0.10 * S, L.casingFrontZ - 0.02 * S]
            ];
            const feedGeo = makeTaperedTube(feedPts, 0.022 * S, 12, 8);
            animGroup.add(makeMesh(`thruster_fuel_line_${sgn > 0 ? 'l' : 'r'}`, feedGeo, matPetal));
            feedGeo.dispose();
        }

        const clampGeo = makeRoundedBox(0.065 * S, 0.065 * S, 0.075 * S, 0.012 * S, 1, 2.5);
        for (const [idx, angDeg] of [35, 90, 145].entries()) {
            const a = (angDeg * Math.PI) / 180;
            const clampMesh = makeMesh(`thruster_manifold_clamp_${idx + 1}`, clampGeo, matTrim);
            clampMesh.position.set(Math.cos(a) * (L.rManifold - 0.015 * S), L.axleY + Math.sin(a) * (L.rManifold - 0.015 * S), L.portZ);
            clampMesh.rotation.z = a - Math.PI * 0.5;
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const mastBase = makeMesh('thruster_sensor_mast', makeRoundedBox(0.052 * S, 0.24 * S, 0.052 * S, 0.01 * S, 1, 2.5), matTrim);
        mastBase.position.set(0.24 * S, L.axleY + L.rCasing + 0.11 * S, -0.46 * S);
        const mastTip = makeMesh('thruster_sensor_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matBrass);
        mastTip.position.set(0.24 * S, L.axleY + L.rCasing + 0.24 * S, -0.46 * S);
        animGroup.add(mastBase, mastTip);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.nozzleExitZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_thruster_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mainCasing, { name: 'col_thruster_casing', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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