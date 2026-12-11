// Asset: water_cannon_turret | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360° yaw turret, -40°/+12° pitch cradle, telescoping hydraulic actuator, recoil barrel, dual boosters & splash shield

export const meta = {
    id: 'water_cannon_turret',
    name: 'Industrial Water Cannon Turret',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports', 'water_suppression'],
    sceneTags: ['water_cannon', 'turret', 'firefighting', 'factory', 'machinery', 'industrial', 'hydrant', 'nozzle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_crimson', options: ['rescue_crimson', 'hazard_amber', 'marine_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasSplashShield: { type: 'boolean', group: 'structure', default: true },
        hasDualBooster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Crimson Monitor',
            values: { colorway: 'rescue_crimson', accentColor: '', barrelLength: 1.0, hasSplashShield: true, hasDualBooster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Deck Nozzle',
            values: { colorway: 'marine_cobalt', accentColor: '', barrelLength: 0.8, hasSplashShield: false, hasDualBooster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Long-Range Monitor',
            values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 1.3, hasSplashShield: true, hasDualBooster: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Floodlight',
            values: { colorway: 'rescue_crimson', accentColor: '#00E5FF', barrelLength: 1.1, hasSplashShield: true, hasDualBooster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Marine Unshielded Twin-Tank',
            values: { colorway: 'marine_cobalt', accentColor: '#FF9E2C', barrelLength: 1.2, hasSplashShield: false, hasDualBooster: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pressurized_water_tank', 'industrial_hose_reel', 'foam_pump_manifold', 'emergency_alarm_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_crimson', 'hazard_amber', 'marine_cobalt'], 'rescue_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.3, 1.0);
    const hasSplashShield = options.hasSplashShield !== undefined ? Boolean(options.hasSplashShield) : true;
    const hasDualBooster = options.hasDualBooster !== undefined ? Boolean(options.hasDualBooster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasSplashShield, hasDualBooster, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rescue_crimson: { body: '#C93B4B', frame: '#3A414A', brass: '#D4A24C', steel: '#B8C4D0', base: '#252932', glow: '#00E5FF' },
        hazard_amber: { body: '#D9822B', frame: '#343A44', brass: '#D4A24C', steel: '#C0CCD8', base: '#22262E', glow: '#FF9E2C' },
        marine_cobalt: { body: '#2F6FD6', frame: '#384250', brass: '#D4A24C', steel: '#C4D0DC', base: '#242A32', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        portY: 0.34 * S,
        portTipX: 0.62 * S,
        slewY: 0.58 * S,
        rPedestal: 0.32 * S,
        rSlew: 0.40 * S,
        rFlange: 0.145 * S,
        trunnionX: 0.25 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.04 * S,
        breechW: 0.34 * S,
        breechH: 0.26 * S,
        breechD: 0.42 * S,
        recoilLocalZ: 0.22 * S,
        barrelLen: 0.82 * barrelLength * S,
        rBarrelBase: 0.088 * S,
        rBarrelTip: 0.064 * S,
        nozzleLen: 0.24 * S,
        muzzleLocalZ: (0.82 * barrelLength + 0.24) * S,
        rTank: 0.115 * S,
        rGauge: 0.105 * S,
        rRotor: 0.095 * S
    });

    const matBase = makeMat('mat_wct_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_wct_rubber', 'secondary_trim', { color: '#20242B', roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matBody = makeMat('mat_wct_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_wct_frame', 'metal_hardware', { color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78 });
    const matSteel = makeMat('mat_wct_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_wct_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSlew = makeMat('mat_wct_slew_gear', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matRotor = makeMat('mat_wct_flow_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_wct_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_wct_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wct_body) matByName.mat_wct_body.color.set(p.body);
        if (matByName.mat_wct_frame) matByName.mat_wct_frame.color.set(p.frame);
        if (matByName.mat_wct_glow) {
            matByName.mat_wct_glow.color.set(g);
            setDayEmissive(matByName.mat_wct_glow, g, 0.28);
            setNightEmissive(matByName.mat_wct_glow, g, 1.55);
        }
        if (matByName.mat_wct_gauge_decal) {
            setDayEmissive(matByName.mat_wct_gauge_decal, g, 0.20);
            setNightEmissive(matByName.mat_wct_gauge_decal, g, 1.15);
        }
    });

    // ---- 1. Static Plinth & Intake Manifold Base ----
    const baseSlab = markNamedPart(makeMesh('wct_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const anchorPlateGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.034 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    const padGeo = makeRoundedBox(0.20 * S, 0.024 * S, 0.20 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const plate = makeMesh(`wct_anchor_plate_${tag}`, anchorPlateGeo, matFrame);
            plate.position.set(sx * 0.48 * S, L.baseH + 0.014 * S, sz * 0.48 * S);
            const bolt = makeMesh(`wct_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.48 * S, L.baseH + 0.028 * S, sz * 0.48 * S);
            const pad = makeMesh(`wct_damper_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * 0.48 * S, 0.012 * S, sz * 0.48 * S);
            animGroup.add(plate, bolt, pad);
        }
    }
    anchorPlateGeo.dispose();
    boltGeo.dispose();
    padGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.06 * S], [0.36 * S, 0.11 * S],
        [L.rPedestal, 0.15 * S], [L.rPedestal, 0.34 * S], [0.38 * S, 0.38 * S],
        [0.38 * S, 0.43 * S], [0, 0.43 * S]
    ], 18);
    const pedestal = markNamedPart(makeMesh('wct_manifold_pedestal', pedestalGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48), 0.056 * S, 0.009 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('wct_slew_ring_gear', slewGearGeo, matSlew));
    slewGear.position.set(0, L.slewY - 0.028 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const intakeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.24 * S], [L.rFlange, 0.24 * S],
        [L.rFlange, 0.285 * S], [0.105 * S, 0.285 * S], [0.105 * S, 0.31 * S], [0, 0.31 * S]
    ], 14);
    const cuffGeo = makeLatheProfile([
        [0, 0], [0.112 * S, 0], [0.112 * S, 0.06 * S], [0, 0.06 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const port = markNamedPart(makeMesh(`wct_intake_flange_${side}`, intakeGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.31 * S, L.portY, 0);
        const cuff = makeMesh(`wct_intake_cuff_${side}`, cuffGeo, matRubber);
        cuff.rotation.z = -sgn * Math.PI * 0.5;
        cuff.position.set(sgn * 0.33 * S, L.portY, 0);
        animGroup.add(port, cuff);
    }
    intakeGeo.dispose();
    cuffGeo.dispose();

    const junctionBox = markNamedPart(makeMesh('wct_pump_junction_box', makeRoundedBox(0.36 * S, 0.24 * S, 0.22 * S, 0.022 * S, 2, 2.5), matFrame));
    junctionBox.position.set(0, L.baseH + 0.13 * S, -0.44 * S);
    animGroup.add(junctionBox);

    const junctionPanel = makeMesh('wct_junction_recess', makeRecessedPanel(0.24 * S, 0.14 * S, 0.04 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }), matSteel);
    junctionPanel.position.set(0, L.baseH + 0.14 * S, -0.555 * S);
    animGroup.add(junctionPanel);

    // ---- 2. Yaw Turret Carriage (360° Rotary) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [0.43 * S, 0], [0.43 * S, 0.065 * S], [0.39 * S, 0.095 * S], [0, 0.095 * S]
    ], 18);
    const turntableDeck = markNamedPart(makeMesh('wct_turntable_deck', deckGeo, matFrame));
    turntableDeck.position.set(0, 0, 0);
    turretYawPivot.add(turntableDeck);
    deckGeo.dispose();

    const carriageBody = markNamedPart(makeMesh('wct_turret_carriage', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.66 * S, 0.036 * S, 2, 2.5)), matBody));
    carriageBody.position.set(0, 0.18 * S, -0.04 * S);
    turretYawPivot.add(carriageBody);

    const rearBustle = markNamedPart(makeMesh('wct_accumulator_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.32 * S, 0.035 * S, 2, 2.5)), matBody));
    rearBustle.position.set(0, 0.30 * S, -0.44 * S);
    turretYawPivot.add(rearBustle);

    const finGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`wct_bustle_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.19 * S + i * 0.068 * S, -0.605 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_wct_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 22, h);
            ctx2d.lineTo(i - 44, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(28, 22, w - 56, h - 44);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRO-04', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 128, transparent: false, roughness: 0.48 });

    mountSurfaceDecal('wct_bustle_stencil', rearBustle, matStencil, [0.40 * S, 0.10 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    const cheekPts = [
        [-0.22 * S, 0], [0.24 * S, 0], [0.16 * S, 0.34 * S],
        [0.06 * S, 0.42 * S], [-0.08 * S, 0.42 * S], [-0.20 * S, 0.30 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`wct_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.trunnionX, 0.14 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Asymmetric Left (+X): Pressure Gauge & Spinning Hydro-Flow Rotor
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.92, 0.062 * S], [0, 0.062 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('wct_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.rotation.z = -Math.PI * 0.5;
    gaugeBody.position.set(0.32 * S, 0.28 * S, -0.18 * S);
    turretYawPivot.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_wct_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const gaugeCapDia = L.rGauge * 1.80;
    mountSurfaceDecal('wct_pressure_gauge_dial', gaugeBody, matGaugeDecal, [gaugeCapDia, gaugeCapDia], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.37 * S, 0.22 * S, 0.08 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = makeBeveledExtrude(makeCogPoints(10, L.rRotor, L.rRotor * 0.72, 0.45), 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 });
    rotorPivot.add(markNamedPart(makeMesh('wct_flow_turbine_wheel', rotorCogGeo, matRotor)));
    rotorCogGeo.dispose();

    // Asymmetric Right (-X): Tactical Floodlight & Status Beacon Mast
    const lightStalk = makeStrutBetween('wct_floodlight_stalk', [-0.26 * S, 0.42 * S, -0.06 * S], [-0.36 * S, 0.64 * S, -0.04 * S], [0.026 * S, 0.022 * S], matFrame, { embed: 0.02 * S, parent: turretYawPivot });
    const lightHousing = markNamedPart(makeMesh('wct_floodlight_housing', makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.5), matFrame));
    lightHousing.position.set(-0.36 * S, 0.68 * S, -0.02 * S);
    const lightCore = makeMesh('wct_floodlight_core', makeRoundedBox(0.11 * S, 0.09 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlow, false);
    lightCore.position.set(-0.36 * S, 0.68 * S, 0.068 * S);
    const lightGlass = makeMesh('wct_floodlight_lens', makeRoundedBox(0.125 * S, 0.105 * S, 0.016 * S, 0.006 * S, 1, 2.5), matGlass, false);
    lightGlass.position.set(-0.36 * S, 0.68 * S, 0.084 * S);
    const beaconDome = makeMesh('wct_status_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.36 * S, 0.77 * S, -0.02 * S);
    turretYawPivot.add(lightStalk, lightHousing, lightCore, lightGlass, beaconDome);

    // Optional Dual Pressurized Hydro-Booster Tanks
    if (hasDualBooster) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.72, 0.012 * S], [L.rTank, 0.055 * S],
            [L.rTank, 0.36 * S], [L.rTank * 0.72, 0.41 * S], [0, 0.425 * S]
        ], 16);
        const bandGeo = makeLatheProfile([
            [0, 0], [L.rTank + 0.012 * S, 0], [L.rTank + 0.012 * S, 0.032 * S], [0, 0.032 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const tx = sgn * 0.39 * S;
            const tz = -0.40 * S;
            const tank = markNamedPart(makeMesh(`wct_booster_tank_${side}`, tankGeo, matSteel));
            tank.position.set(tx, 0.12 * S, tz);
            const bandBot = makeMesh(`wct_tank_band_bot_${side}`, bandGeo, matBrass);
            bandBot.position.set(tx, 0.21 * S, tz);
            const bandTop = makeMesh(`wct_tank_band_top_${side}`, bandGeo, matBrass);
            bandTop.position.set(tx, 0.39 * S, tz);
            const brace = makeStrutBetween(`wct_tank_brace_${side}`, [sgn * 0.26 * S, 0.30 * S, tz], [tx, 0.30 * S, tz], 0.028 * S, matFrame, { embed: 0.02 * S, parent: turretYawPivot });
            const hoseGeo = makeTaperedTube([
                [tx, 0.52 * S, tz],
                [tx * 0.92, 0.59 * S, tz + 0.08 * S],
                [sgn * 0.18 * S, 0.52 * S, -0.24 * S],
                [sgn * 0.12 * S, 0.36 * S, -0.22 * S]
            ], 0.024 * S, 12, 8);
            const hose = makeMesh(`wct_booster_hose_${side}`, hoseGeo, matRubber);
            hoseGeo.dispose();
            turretYawPivot.add(tank, bandBot, bandTop, brace, hose);
        }
        tankGeo.dispose();
        bandGeo.dispose();
    }

    // ---- 3. Pitch Cannon Cradle (-40° Up / +12° Down) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 12] }
    }));

    const trunnionPinGeo = makeLatheProfile([
        [0, -0.32 * S], [0.056 * S, -0.32 * S], [0.056 * S, 0.32 * S], [0, 0.32 * S]
    ], 12);
    trunnionPinGeo.rotateZ(Math.PI * 0.5);
    barrelPitchPivot.add(makeMesh('wct_trunnion_axle', trunnionPinGeo, matBrass));
    trunnionPinGeo.dispose();

    const breechBlock = markNamedPart(makeMesh('wct_cannon_breech', bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.032 * S, 2, 2.5)), matBody));
    breechBlock.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(breechBlock);

    const gooseneckGeo = makeTaperedTube([
        [0, -0.02 * S, -0.14 * S],
        [0, -0.04 * S, -0.30 * S],
        [0, -0.18 * S, -0.34 * S],
        [0, -0.26 * S, -0.24 * S]
    ], [0.072 * S, 0.068 * S, 0.066 * S, 0.064 * S], 14, 10);
    barrelPitchPivot.add(markNamedPart(makeMesh('wct_swivel_elbow', gooseneckGeo, matFrame)));
    gooseneckGeo.dispose();

    buildTelescopingPiston(
        'wct_elev_piston',
        turretYawPivot, [0, 0.11 * S, 0.38 * S],
        barrelPitchPivot, [0, -0.11 * S, 0.22 * S],
        [0.036 * S, 0.021 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.02 * S, maxStrokeRatio: 1.55 }
    );

    if (hasSplashShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.76 * S, 0.44 * S, 0.032 * S, 0.28, 0.08, { segX: 12, segY: 8, oval: 0.12 }));
        const splashShield = markNamedPart(makeMesh('wct_splash_shield', shieldGeo, matBody));
        splashShield.position.set(0, 0.06 * S, 0.32 * S);
        barrelPitchPivot.add(splashShield);
        shieldGeo.dispose();

        const visorGeo = makeRoundedBox(0.56 * S, 0.055 * S, 0.14 * S, 0.014 * S, 1, 2.5);
        const shieldVisor = makeMesh('wct_shield_brow', visorGeo, matFrame);
        shieldVisor.position.set(0, 0.26 * S, 0.36 * S);
        shieldVisor.rotation.x = 0.22;
        barrelPitchPivot.add(shieldVisor);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`wct_shield_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.15 * S, 0.02 * S, 0.16 * S], [sgn * 0.22 * S, 0.04 * S, 0.31 * S], 0.022 * S, matFrame, { embed: 0.02 * S, parent: barrelPitchPivot });
        }

        mountSurfaceDecal('wct_shield_stencil', splashShield, matStencil, [0.36 * S, 0.09 * S], {
            face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: barrelPitchPivot
        });
    }

    // ---- 4. Recoil Barrel & High-Pressure Hydro Nozzle ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'turret_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.14 * S, 0] }, slideAxis: [0, 0, 1]
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rBarrelBase * 1.15, -0.06 * S],
        [L.rBarrelBase * 1.15, 0.08 * S],
        [L.rBarrelBase, 0.12 * S],
        [L.rBarrelTip, L.barrelLen],
        [0, L.barrelLen]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('wct_main_barrel', barrelGeo, matSteel)));
    barrelGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.32, 0], [L.rBarrelBase * 1.32, 0.075 * S], [0, 0.075 * S]
    ], 14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarRear = makeMesh('wct_barrel_collar_rear', collarGeo, matBrass);
    collarRear.position.set(0, 0, 0.16 * S);
    const collarMid = makeMesh('wct_barrel_collar_mid', collarGeo, matBrass);
    collarMid.position.set(0, 0, L.barrelLen * 0.62);
    recoilPivot.add(collarRear, collarMid);
    collarGeo.dispose();

    const guideGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, L.barrelLen * 0.72], [0, L.barrelLen * 0.72]], 10);
    guideGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const guide = makeMesh(`wct_recoil_damper_${sy > 0 ? 'top' : 'bot'}`, guideGeo, matFrame);
        guide.position.set(0, sy * 0.105 * S, 0.02 * S);
        recoilPivot.add(guide);
    }
    guideGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelTip * 1.15, 0],
        [L.rBarrelTip * 1.48, 0.05 * S],
        [L.rBarrelTip * 1.56, 0.13 * S],
        [L.rBarrelTip * 1.25, L.nozzleLen],
        [L.rBarrelTip * 0.78, L.nozzleLen],
        [L.rBarrelTip * 0.78, L.nozzleLen - 0.05 * S],
        [0, L.nozzleLen - 0.05 * S]
    ], 16);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('wct_hydro_nozzle', nozzleGeo, matBrass));
    nozzleMesh.position.set(0, 0, L.barrelLen - 0.02 * S);
    recoilPivot.add(nozzleMesh);
    nozzleGeo.dispose();

    const gripRingGeo = makeLatheProfile([
        [0, 0], [L.rBarrelTip * 1.66, 0], [L.rBarrelTip * 1.66, 0.068 * S], [0, 0.068 * S]
    ], 16);
    gripRingGeo.rotateX(Math.PI * 0.5);
    const gripRing = makeMesh('wct_nozzle_grip_ring', gripRingGeo, matRubber);
    gripRing.position.set(0, 0, L.barrelLen + 0.045 * S);
    recoilPivot.add(gripRing);
    gripRingGeo.dispose();

    const nozzleGlowGeo = new THREE.TorusGeometry(L.rBarrelTip * 1.38, 0.011 * S, 8, 16);
    const nozzleGlow = makeMesh('wct_nozzle_status_ring', nozzleGlowGeo, matGlow, false);
    nozzleGlow.position.set(0, 0, L.barrelLen + 0.15 * S);
    recoilPivot.add(nozzleGlow);
    nozzleGlowGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portTipX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portTipX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, pedestal, junctionBox], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntableDeck, carriageBody, rearBustle], { name: 'col_turret_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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