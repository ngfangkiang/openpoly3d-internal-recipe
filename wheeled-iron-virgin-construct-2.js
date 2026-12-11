// Asset: wheeled_iron_virgin_construct | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'wheeled_iron_virgin_construct',
    name: 'Wheeled Iron Virgin Construct',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_hatch', 'articulated_arms'],
    sceneTags: ['iron_maiden', 'construct', 'wheeled', 'automaton', 'steampunk', 'gothic', 'siege'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'gilded_inquisitor', 'verdigris_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelSpokes: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasSickleArms: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Construct', values: { colorway: 'forged_iron', accentColor: '', wheelSpokes: 8, hasSickleArms: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sealed Reliquary', values: { colorway: 'verdigris_relic', accentColor: '', wheelSpokes: 6, hasSickleArms: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Inquisitor', values: { colorway: 'gilded_inquisitor', accentColor: '', wheelSpokes: 12, hasSickleArms: true, openAmount: 0.7, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Furnace Active', values: { colorway: 'forged_iron', accentColor: '#FF5A2C', wheelSpokes: 10, hasSickleArms: true, openAmount: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arcane Chariot Variant', values: { colorway: 'gilded_inquisitor', accentColor: '#00E5FF', wheelSpokes: 8, hasSickleArms: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clockwork_siege_ram', 'brass_furnace_automaton', 'spiked_war_pendulum', 'gothic_boiler_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'gilded_inquisitor', 'verdigris_relic'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelSpokes = clampInt(options.wheelSpokes, 6, 12, 8);
    const hasSickleArms = options.hasSickleArms !== undefined ? Boolean(options.hasSickleArms) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelSpokes, hasSickleArms, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forged_iron: { iron: '#3A404A', carriage: '#272C34', brass: '#C89B46', blade: '#B8C4D0', wood: '#5A3A24', velvet: '#4A1E24', glow: '#FF7A24' },
        gilded_inquisitor: { iron: '#433D46', carriage: '#2B2630', brass: '#DFB256', blade: '#CFD8E2', wood: '#4D3220', velvet: '#5E1B28', glow: '#FF9E2C' },
        verdigris_relic: { iron: '#3C4F4C', carriage: '#263231', brass: '#B69454', blade: '#A9B7B8', wood: '#4E3B2B', velvet: '#2E2B38', glow: '#32E6B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wheelSpokes,
        gearTeeth: wheelSpokes + 4,
        rWheel: 0.54 * S,
        rRearWheel: 0.24 * S,
        wheelW: 0.14 * S,
        wheelTrackX: 0.72 * S,
        frontAxleZ: 0.16 * S,
        rearAxleZ: -0.78 * S,
        chassisW: 1.12 * S,
        chassisH: 0.22 * S,
        chassisD: 1.48 * S,
        turretBaseY: 0.20 * S,
        turretZ: 0.04 * S,
        pedestalH: 0.28 * S,
        bodyW: 0.84 * S,
        bodyH: 1.18 * S,
        bodyD: 0.62 * S,
        bodyCenterY: 0.90 * S,
        doorW: 0.40 * S,
        doorH: 1.06 * S,
        doorT: 0.08 * S,
        doorHingeX: 0.41 * S,
        doorHingeZ: 0.30 * S,
        neckY: 1.54 * S,
        headH: 0.44 * S,
        rFlywheel: 0.34 * S,
        flywheelY: 0.96 * S,
        flywheelZ: -0.38 * S,
        shoulderX: 0.54 * S,
        shoulderY: 1.34 * S,
        upperArmLen: 0.56 * S,
        forearmLen: 0.62 * S
    });

    const matCarriage = makeMat('mat_virgin_carriage', 'metal_hardware', { color: pal.carriage, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matIron = makeMat('mat_virgin_iron', 'primary_surface', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_virgin_brass', 'secondary_trim', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBlade = makeMat('mat_virgin_blade', 'metal_hardware', { color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheel = makeMat('mat_virgin_wheel', 'metal_hardware', { color: pal.carriage, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matGear = makeMat('mat_virgin_gear', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matWood = makeMat('mat_virgin_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matVelvet = makeMat('mat_virgin_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_virgin_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_virgin_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191614';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E8DCC4';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E8DCC4';
        ctx2d.font = 'bold 26px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    const matCrest = makeCanvasDecal('mat_virgin_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.82, h * 0.26);
        ctx2d.lineTo(w * 0.74, h * 0.74);
        ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.lineTo(w * 0.26, h * 0.74);
        ctx2d.lineTo(w * 0.18, h * 0.26);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(w * 0.46, h * 0.22, w * 0.08, h * 0.54);
        ctx2d.fillRect(w * 0.30, h * 0.40, w * 0.40, h * 0.08);
    }, { width: 256, height: 256, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_virgin_iron) matByName.mat_virgin_iron.color.set(p.iron);
        if (matByName.mat_virgin_carriage) matByName.mat_virgin_carriage.color.set(p.carriage);
        if (matByName.mat_virgin_wheel) matByName.mat_virgin_wheel.color.set(p.carriage);
        if (matByName.mat_virgin_brass) matByName.mat_virgin_brass.color.set(p.brass);
        if (matByName.mat_virgin_gear) matByName.mat_virgin_gear.color.set(p.brass);
        if (matByName.mat_virgin_blade) matByName.mat_virgin_blade.color.set(p.blade);
        if (matByName.mat_virgin_wood) matByName.mat_virgin_wood.color.set(p.wood);
        if (matByName.mat_virgin_velvet) matByName.mat_virgin_velvet.color.set(p.velvet);
        if (matByName.mat_virgin_ember) {
            matByName.mat_virgin_ember.color.set(g);
            setDayEmissive(matByName.mat_virgin_ember, g, 0.35);
            setNightEmissive(matByName.mat_virgin_ember, g, 1.60);
        }
    });

    // ---- 1. Single-Root Carriage Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.rWheel, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-8, 8], y: [-180, 180], z: [-8, 8] }
    }));

    const carriageFrame = markNamedPart(makeMesh(
        'virgin_carriage_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.032 * S, 2, 2.55)),
        matCarriage
    ));
    carriageFrame.position.set(0, 0.04 * S, -0.14 * S);
    chassisPivot.add(carriageFrame);

    const woodDeck = makeMesh(
        'virgin_wood_deck',
        makeRoundedBox(L.chassisW - 0.14 * S, 0.05 * S, L.chassisD - 0.16 * S, 0.012 * S, 1, 2.4),
        matWood
    );
    woodDeck.position.set(0, 0.16 * S, -0.14 * S);
    chassisPivot.add(woodDeck);

    const frontBumper = makeMesh(
        'virgin_front_ram_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.96, 0.16 * S, 0.16 * S, 0.025 * S, 2, 2.4, 0.86)),
        matIron
    );
    frontBumper.position.set(0, 0.03 * S, 0.64 * S);
    chassisPivot.add(frontBumper);

    const bumperSpikeGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.016 * S, 0.14 * S], [0, 0.18 * S]], 8);
    bumperSpikeGeo.rotateX(Math.PI * 0.5);
    for (let i = -2; i <= 2; i++) {
        const sp = makeMesh(`virgin_bumper_spike_${i + 3}`, bumperSpikeGeo, matBlade);
        sp.position.set(i * 0.21 * S, 0.03 * S, 0.70 * S);
        chassisPivot.add(sp);
    }
    bumperSpikeGeo.dispose();

    // Rear counterweight boiler tank + brass gauge bezel & circular decal
    const boilerGeo = makeLatheProfile([[0, -0.34 * S], [0.22 * S, -0.34 * S], [0.24 * S, -0.28 * S], [0.24 * S, 0.28 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]], 16);
    boilerGeo.rotateZ(Math.PI * 0.5);
    const rearBoiler = markNamedPart(makeMesh('virgin_rear_boiler', boilerGeo, matIron));
    rearBoiler.position.set(0, 0.28 * S, -0.66 * S);
    chassisPivot.add(rearBoiler);
    boilerGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(0.246 * S, 0.018 * S, 8, 20);
    strapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-0.20, 0.20]) {
        const strap = makeMesh(`virgin_boiler_band_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
        strap.position.set(sx * S, 0.28 * S, -0.66 * S);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.05 * S], [0.095 * S, 0.06 * S], [0, 0.06 * S]], 16);
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('virgin_boiler_gauge_bezel', gaugeHousingGeo, matBrass);
    gaugeHousing.position.set(0.32 * S, 0.32 * S, -0.88 * S);
    chassisPivot.add(gaugeHousing);
    gaugeHousingGeo.dispose();
    mountSurfaceDecal('virgin_boiler_pressure_gauge', gaugeHousing, matGauge, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Asymmetric left-side brass steam whistle & curved exhaust conduit on rear carriage
    const whistleGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0.056 * S, 0.26 * S], [0, 0.29 * S]], 10);
    const steamWhistle = makeMesh('virgin_steam_whistle', whistleGeo, matBrass);
    steamWhistle.position.set(0.42 * S, 0.18 * S, -0.58 * S);
    chassisPivot.add(steamWhistle);
    whistleGeo.dispose();

    const conduitGeo = makeTaperedTube(
        [[0.36 * S, 0.32 * S, -0.62 * S], [0.46 * S, 0.26 * S, -0.42 * S], [0.44 * S, 0.18 * S, -0.18 * S]],
        0.026 * S, 12, 8
    );
    chassisPivot.add(makeMesh('virgin_side_steam_pipe', conduitGeo, matBrass));
    conduitGeo.dispose();

    // Mechanical bridge axle shaft & rear caster fork
    makeStrutBetween('virgin_main_axle', [-L.wheelTrackX - 0.04 * S, 0, L.frontAxleZ], [L.wheelTrackX + 0.04 * S, 0, L.frontAxleZ], 0.065 * S, matCarriage, { embed: 0.02 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `virgin_rear_fork_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.16 * S, 0.02 * S, -0.62 * S],
            [sgn * 0.11 * S, -(L.rWheel - L.rRearWheel), L.rearAxleZ],
            0.036 * S, matCarriage, { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    // ---- 2. Twin Spiked Iron Carriage Wheels + Rear Stabilizer Wheel ----
    const rimOuterPts = [];
    const rimInnerPts = [];
    const rimSegs = 24;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        rimOuterPts.push([Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel]);
        rimInnerPts.push([Math.cos(a) * (L.rWheel - 0.095 * S), Math.sin(a) * (L.rWheel - 0.095 * S)]);
    }
    const wheelRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.wheelW, 0.016 * S, { axis: 'x', bevelSegments: 1, holes: [rimInnerPts] }));
    const wheelHubGeo = makeLatheProfile([[0, -0.11 * S], [0.13 * S, -0.11 * S], [0.145 * S, -0.07 * S], [0.145 * S, 0.07 * S], [0.13 * S, 0.11 * S], [0, 0.11 * S]], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(0.055 * S, L.rWheel * 0.86, 0.048 * S, 0.01 * S, 1, 2.5);
    const lugGeo = makeRoundedBox(L.wheelW * 0.88, 0.045 * S, 0.065 * S, 0.01 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.wheelTrackX, 0, L.frontAxleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wheelPivot.add(makeMesh(`virgin_wheel_rim_${side}`, wheelRimGeo, matWheel));
        wheelPivot.add(makeMesh(`virgin_wheel_hub_${side}`, wheelHubGeo, matBrass));
        for (let k = 0; k < L.wheelSpokes; k++) {
            const ang = (k / L.wheelSpokes) * Math.PI * 2;
            const spoke = makeMesh(`virgin_wheel_spoke_${side}_${k + 1}`, spokeGeo, matWheel);
            spoke.rotation.x = ang;
            spoke.position.set(0, Math.cos(ang) * (L.rWheel * 0.44), Math.sin(ang) * (L.rWheel * 0.44));
            wheelPivot.add(spoke);

            const lug = makeMesh(`virgin_wheel_lug_${side}_${k + 1}`, lugGeo, matBrass);
            lug.rotation.x = ang;
            lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.005 * S), Math.sin(ang) * (L.rWheel - 0.005 * S));
            wheelPivot.add(lug);
        }
    }
    wheelRimGeo.dispose();
    wheelHubGeo.dispose();
    spokeGeo.dispose();
    lugGeo.dispose();

    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, -(L.rWheel - L.rRearWheel), L.rearAxleZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const rearRimOuter = [];
    const rearRimInner = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        rearRimOuter.push([Math.cos(a) * L.rRearWheel, Math.sin(a) * L.rRearWheel]);
        rearRimInner.push([Math.cos(a) * (L.rRearWheel * 0.56), Math.sin(a) * (L.rRearWheel * 0.56)]);
    }
    const rearWheelGeo = makeBeveledExtrude(rearRimOuter, 0.14 * S, 0.012 * S, { axis: 'x', bevelSegments: 1, holes: [rearRimInner] });
    rearWheelPivot.add(makeMesh('virgin_rear_wheel_rim', rearWheelGeo, matWheel));
    rearWheelGeo.dispose();
    const rearHubGeo = makeLatheProfile([[0, -0.09 * S], [0.11 * S, -0.09 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]], 12);
    rearHubGeo.rotateZ(Math.PI * 0.5);
    rearWheelPivot.add(makeMesh('virgin_rear_wheel_hub', rearHubGeo, matBrass));
    rearHubGeo.dispose();

    // ---- 3. Rotating Iron Maiden Upper Torso (`turret_yaw_pivot`) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Slew ring & waist pedestal
    const slewGeo = makeLatheProfile([
        [0, -0.04 * S], [0.46 * S, -0.04 * S], [0.48 * S, 0.06 * S],
        [0.40 * S, 0.12 * S], [0.36 * S, L.pedestalH], [0, L.pedestalH]
    ], 20);
    turretYaw.add(markNamedPart(makeMesh('virgin_slew_pedestal', slewGeo, matCarriage)));
    slewGeo.dispose();

    const slewRingTrim = makeMesh('virgin_slew_brass_ring', new THREE.TorusGeometry(0.45 * S, 0.026 * S, 8, 24), matBrass);
    slewRingTrim.rotation.x = Math.PI * 0.5;
    slewRingTrim.position.set(0, 0.06 * S, 0);
    turretYaw.add(slewRingTrim);

    // Flared iron maiden hip skirt plates (front/back/sides)
    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.06, 0.24 * S, L.bodyD * 1.08, 0.03 * S, 2, 2.5, 0.86));
    const hipSkirt = makeMesh('virgin_hip_skirt', skirtGeo, matIron);
    hipSkirt.position.set(0, L.pedestalH + 0.06 * S, 0);
    turretYaw.add(hipSkirt);
    skirtGeo.dispose();

    // Recessed hollow iron maiden chest sarcophagus
    const chestChamberGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.075 * S, 0.24 * S, 0.025 * S, { face: '+z' }));
    const chestChamber = markNamedPart(makeMesh('virgin_sarcophagus_body', chestChamberGeo, matIron));
    chestChamber.position.set(0, L.bodyCenterY, 0);
    turretYaw.add(chestChamber);
    chestChamberGeo.dispose();

    // Velvet interior backliner + localized furnace hearth glow + interior iron spikes
    const innerLiner = makeMesh('virgin_interior_velvet', makeRoundedBox(L.bodyW - 0.17 * S, L.bodyH - 0.18 * S, 0.04 * S, 0.008 * S, 1, 2.4), matVelvet);
    innerLiner.position.set(0, L.bodyCenterY, 0.08 * S);
    turretYaw.add(innerLiner);

    const hearthGlow = makeMesh('virgin_furnace_hearth_glow', makeRoundedBox(0.36 * S, 0.26 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlow, false);
    hearthGlow.position.set(0, L.bodyCenterY - 0.26 * S, 0.105 * S);
    turretYaw.add(hearthGlow);

    const grateBarGeo = makeRoundedBox(0.022 * S, 0.28 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    for (let g = -2; g <= 2; g++) {
        const bar = makeMesh(`virgin_hearth_grate_${g + 3}`, grateBarGeo, matCarriage);
        bar.position.set(g * 0.072 * S, L.bodyCenterY - 0.26 * S, 0.135 * S);
        turretYaw.add(bar);
    }
    grateBarGeo.dispose();

    const innerSpikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.006 * S, 0.11 * S], [0, 0.13 * S]], 6);
    innerSpikeGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-0.20, 0, 0.20]) {
        for (const sy of [0.16, 0.36]) {
            const sp = makeMesh(`virgin_inner_spike_${Math.round((sx + 0.3) * 10)}_${Math.round(sy * 10)}`, innerSpikeGeo, matBlade);
            sp.position.set(sx * S, L.bodyCenterY + sy * S, 0.095 * S);
            turretYaw.add(sp);
        }
    }
    innerSpikeGeo.dispose();

    // Upper chest collar arch & gothic shoulder mantel
    const collarMantel = makeMesh('virgin_shoulder_mantel', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.12, 0.18 * S, L.bodyD * 1.06, 0.03 * S, 2, 2.5, 0.90)), matBrass);
    collarMantel.position.set(0, L.bodyCenterY + L.bodyH * 0.50, 0);
    turretYaw.add(collarMantel);

    // ---- 4. Dual Hinged Iron Maiden Doors (`door_l_pivot`, `door_r_pivot`) ----
    const openRad = openAmount * (Math.PI * 0.52);
    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.022 * S, 2, 2.5));
    const doorRibGeo = makeRoundedBox(L.doorW * 0.88, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.5);
    const doorSpikeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.006 * S, 0.09 * S], [0, 0.11 * S]], 6);
    doorSpikeGeo.rotateX(-Math.PI * 0.5);
    const hingeKnuckleGeo = makeLatheProfile([[0, -0.055 * S], [0.032 * S, -0.055 * S], [0.032 * S, 0.055 * S], [0, 0.055 * S]], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, turretYaw, [sgn * L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
            role: 'maiden_door', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn > 0 ? -openRad : openRad, 0] });

        const panel = markNamedPart(makeMesh(`virgin_door_panel_${side}`, doorPanelGeo, matIron));
        panel.position.set(-sgn * (L.doorW * 0.50), 0, L.doorT * 0.52);
        doorOffset.add(panel);

        if (side === 'l') {
            mountSurfaceDecal('virgin_door_heraldry_l', panel, matCrest, [0.24 * S, 0.30 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: doorOffset });
        }

        for (const ry of [-0.34, 0, 0.34]) {
            const rib = makeMesh(`virgin_door_rib_${side}_${Math.round((ry + 0.4) * 10)}`, doorRibGeo, matBrass);
            rib.position.set(-sgn * (L.doorW * 0.50), ry * S, L.doorT + 0.008 * S);
            doorOffset.add(rib);
        }

        for (const hy of [-0.32, 0.32]) {
            const knuckle = makeMesh(`virgin_door_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matBrass);
            knuckle.position.set(0, hy * S, 0.02 * S);
            doorPivot.add(knuckle);
        }

        for (const sy of [-0.26, 0.02, 0.28]) {
            const dsp = makeMesh(`virgin_door_spike_${side}_${Math.round((sy + 0.4) * 10)}`, doorSpikeGeo, matBlade);
            dsp.position.set(-sgn * (L.doorW * 0.52), sy * S, 0.01 * S);
            doorOffset.add(dsp);
        }
    }
    doorPanelGeo.dispose();
    doorRibGeo.dispose();
    doorSpikeGeo.dispose();
    hingeKnuckleGeo.dispose();

    // ---- 5. Veiled Gothic Iron Maiden Head & Spiked Halo Crown (`head_pivot`) ----
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', turretYaw, [0, L.neckY, 0.02 * S], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-45, 45] }
    }));

    const neckCollarGeo = makeLatheProfile([[0, -0.05 * S], [0.20 * S, -0.05 * S], [0.16 * S, 0.08 * S], [0, 0.08 * S]], 14);
    headPivot.add(makeMesh('virgin_neck_collar', neckCollarGeo, matCarriage));
    neckCollarGeo.dispose();

    const cowlHood = markNamedPart(makeMesh(
        'virgin_veiled_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.headH, 0.40 * S, 0.06 * S, 2, 2.35, 0.84)),
        matIron
    ));
    cowlHood.position.set(0, L.headH * 0.50 + 0.04 * S, -0.02 * S);
    headPivot.add(cowlHood);

    const faceMask = markNamedPart(makeMesh(
        'virgin_face_mask',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.14 * S, 0.045 * S, 2, 2.2, 0.88)),
        matBrass
    ));
    faceMask.position.set(0, L.headH * 0.46 + 0.04 * S, 0.15 * S);
    headPivot.add(faceMask);

    const eyeVisor = makeMesh('virgin_eye_visor_glow', makeRoundedBox(0.18 * S, 0.036 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
    eyeVisor.position.set(0, L.headH * 0.54 + 0.04 * S, 0.215 * S);
    headPivot.add(eyeVisor);

    const haloRing = makeMesh('virgin_halo_ring', new THREE.TorusGeometry(0.32 * S, 0.022 * S, 8, 24), matBrass);
    haloRing.position.set(0, L.headH * 0.62 + 0.06 * S, -0.10 * S);
    headPivot.add(haloRing);

    const crownRayGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.008 * S, 0.18 * S], [0, 0.22 * S]], 6);
    for (let r = 0; r < 7; r++) {
        const ang = (-0.42 + (r / 6) * 0.84) * Math.PI;
        const ray = makeMesh(`virgin_halo_spike_${r + 1}`, crownRayGeo, matBrass);
        ray.position.set(Math.sin(ang) * 0.31 * S, L.headH * 0.62 + 0.06 * S + Math.cos(ang) * 0.31 * S, -0.10 * S);
        ray.rotation.z = -ang;
        headPivot.add(ray);
    }
    crownRayGeo.dispose();

    // ---- 6. Dorsal Spinning Clockwork Flywheel (`gear_pivot`) & Smokestacks ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [0, L.flywheelY, L.flywheelZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.gearTeeth, L.rFlywheel, L.rFlywheel * 0.80, 0.46), 0.085 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('virgin_dorsal_flywheel', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.08 * S], [0.11 * S, -0.08 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('virgin_flywheel_hub', gearHubGeo, matCarriage));
    gearHubGeo.dispose();

    const stackGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.46 * S], [0.082 * S, 0.52 * S], [0.062 * S, 0.56 * S], [0, 0.56 * S]], 12);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`virgin_exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matCarriage);
        stack.position.set(sgn * 0.30 * S, L.bodyCenterY + 0.32 * S, -0.26 * S);
        stack.rotation.x = -0.14;
        stack.rotation.z = -sgn * 0.10;
        turretYaw.add(stack);
    }
    stackGeo.dispose();

    // ---- 7. Twin Articulated Pendulum Sickle Arms (`hasSickleArms`) ----
    if (hasSickleArms) {
        const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.30 * S, 0.036 * S, 2, 2.4, 0.85));
        const upperArmGeo = makeRoundedBox(0.14 * S, L.upperArmLen, 0.14 * S, 0.025 * S, 1, 2.5);
        const elbowDrumGeo = makeLatheProfile([[0, -0.09 * S], [0.09 * S, -0.09 * S], [0.09 * S, 0.09 * S], [0, 0.09 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const forearmGeo = makeRoundedBox(0.12 * S, L.forearmLen * 0.82, 0.13 * S, 0.022 * S, 1, 2.5);

        // Crescent sickle blade 2D profile extruded along X
        const sicklePts = [
            [0.0, 0.02 * S], [0.10 * S, -0.04 * S], [0.28 * S, -0.10 * S],
            [0.44 * S, -0.02 * S], [0.54 * S, 0.14 * S], [0.46 * S, 0.22 * S],
            [0.34 * S, 0.08 * S], [0.18 * S, 0.04 * S], [0.0, 0.09 * S]
        ];
        const sickleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sicklePts, 0.038 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, turretYaw, [sgn * L.shoulderX, L.shoulderY, 0.02 * S], {
                role: 'pendulum_arm', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: side === 'l' ? { x: [-95, 55], z: [-10, 50] } : { x: [-95, 55], z: [-50, 10] }
            }));
            const armOffset = makeOffsetGroup(armPivot, `arm_${side}_offset`, { rot: [-0.20, 0, sgn * 0.18] });

            const pauldron = makeMesh(`virgin_pauldron_${side}`, pauldronGeo, matBrass);
            pauldron.position.set(sgn * 0.04 * S, 0.04 * S, 0);
            armOffset.add(pauldron);

            const upperArm = makeMesh(`virgin_upper_arm_${side}`, upperArmGeo, matIron);
            upperArm.position.set(0, -L.upperArmLen * 0.5, 0);
            armOffset.add(upperArm);

            // Telescoping hydraulic piston bridging torso rib to upper arm
            buildTelescopingPiston(
                `arm_piston_${side}`,
                turretYaw, [sgn * (L.bodyW * 0.48), L.bodyCenterY + 0.06 * S, 0.02 * S],
                armOffset, [-sgn * 0.04 * S, -L.upperArmLen * 0.58, 0.02 * S],
                [0.032 * S, 0.018 * S],
                { cylinder: matCarriage, rod: matBlade },
                { embed: 0.02 * S }
            );

            const forearmPivot = markNamedPart(mountPivotAtLocal(`forearm_${side}_pivot`, armOffset, [0, -L.upperArmLen, 0], {
                role: 'elbow_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-120, 10] }
            }));
            forearmPivot.add(makeMesh(`virgin_elbow_drum_${side}`, elbowDrumGeo, matBrass));

            const forearmOffset = makeOffsetGroup(forearmPivot, `forearm_${side}_offset`, { rot: [-0.48, 0, 0] });
            const forearm = makeMesh(`virgin_forearm_${side}`, forearmGeo, matCarriage);
            forearm.position.set(0, -L.forearmLen * 0.40, 0);
            forearmOffset.add(forearm);

            const sickle = markNamedPart(makeMesh(`virgin_sickle_blade_${side}`, sickleGeo, matBlade));
            sickle.position.set(0, -L.forearmLen * 0.78, 0.02 * S);
            forearmOffset.add(sickle);

            addSocket(`claw_tip_${side}`, forearmOffset, [0, -L.forearmLen * 0.80, 0.48 * S], [0, 0, 0], { accepts: ['vfx_trail'] });
        }

        pauldronGeo.dispose();
        upperArmGeo.dispose();
        elbowDrumGeo.dispose();
        forearmGeo.dispose();
        sickleGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', chassisPivot, [-L.chassisW * 0.50, 0.16 * S, -0.58 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [L.chassisW * 0.50, 0.16 * S, -0.58 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', turretYaw, [0, L.bodyCenterY + 0.88 * S, -0.34 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_virgin_carriage', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_virgin_torso', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(headPivot, { name: 'col_virgin_head', type: 'sphere', parentNode: headPivot, layer: 'mechanism' });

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