// Asset: mech_ammo_feed_chute | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_ammo_feed_chute',
    name: 'Mech Ammo Feed Chute',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ammo_feed'],
    sceneTags: ['mech', 'ammo', 'feed', 'chute', 'machinery', 'industrial', 'hangar', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_industrial', 'arctic_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sprocketTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasAmmoBelt: { type: 'boolean', group: 'structure', default: true },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Loaded Feed',
            values: { colorway: 'tactical_olive', accentColor: '', sprocketTeeth: 12, hasAmmoBelt: true, hasBlastShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Top Feed',
            values: { colorway: 'hazard_industrial', accentColor: '', sprocketTeeth: 8, hasAmmoBelt: true, hasBlastShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 16-Tooth Armored',
            values: { colorway: 'arctic_titanium', accentColor: '', sprocketTeeth: 16, hasAmmoBelt: true, hasBlastShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Loader',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', sprocketTeeth: 14, hasAmmoBelt: true, hasBlastShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Empty Maintenance Track',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', sprocketTeeth: 10, hasAmmoBelt: false, hasBlastShield: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_rotary_autocannon', 'mech_ammo_drum_rack', 'mech_hangar_gantry_crane', 'mech_hydraulic_loader_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_industrial', 'arctic_titanium'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sprocketTeeth = clampInt(options.sprocketTeeth, 8, 16, 12);
    const hasAmmoBelt = options.hasAmmoBelt !== undefined ? Boolean(options.hasAmmoBelt) : true;
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, sprocketTeeth, hasAmmoBelt, hasBlastShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#4B5846', frame: '#363D47', sprocket: '#B8C4D0', brass: '#D4A24C', tip: '#C96A3B', base: '#262B33', glow: '#FF9E2C', stripe: '#E0A82E' },
        hazard_industrial: { armor: '#C98A2B', frame: '#323842', sprocket: '#C4CFD9', brass: '#D9A74A', tip: '#B84A39', base: '#22262E', glow: '#FF3B6B', stripe: '#1E222A' },
        arctic_titanium: { armor: '#BCC8D4', frame: '#3C4654', sprocket: '#DCE4EC', brass: '#D4A24C', tip: '#2F6FD6', base: '#2A3038', glow: '#00E5FF', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.50 * S,
        baseH: 0.16 * S,
        baseD: 0.96 * S,
        housW: 0.86 * S,
        housH: 0.68 * S,
        housD: 0.54 * S,
        housY: 0.49 * S,
        housZ: -0.07 * S,
        axleY: 0.46 * S,
        axleZ: 0.29 * S,
        rSprocket: 0.21 * S,
        rRoller: 0.085 * S,
        rollerX: 0.36 * S,
        rollerY: 1.03 * S,
        rollerZ: 0.25 * S,
        inletX: -0.82 * S,
        inletY: 0.46 * S,
        outletX: 0.82 * S,
        outletY: 1.06 * S,
        chuteZ: 0.25 * S,
        rGauge: 0.098 * S,
        rBeacon: 0.056 * S,
        rShell: 0.022 * S,
        bevelSeg: roleProfile.bevelSegments || 2,
        smooth: roleProfile.smoothness || 2.5
    });

    const matArmor = makeMat('mat_chute_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_chute_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSprocket = makeMat('mat_chute_sprocket', 'metal_hardware', {
        color: pal.sprocket, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRoller = makeMat('mat_chute_roller', 'metal_hardware', {
        color: pal.sprocket, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_chute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWarhead = makeMat('mat_chute_warhead', 'secondary_trim', {
        color: pal.tip, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.80
    });
    const matBase = makeMat('mat_chute_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_chute_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chute_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chute_armor) matByName.mat_chute_armor.color.set(p.armor);
        if (matByName.mat_chute_frame) matByName.mat_chute_frame.color.set(p.frame);
        if (matByName.mat_chute_sprocket) matByName.mat_chute_sprocket.color.set(p.sprocket);
        if (matByName.mat_chute_roller) matByName.mat_chute_roller.color.set(p.sprocket);
        if (matByName.mat_chute_brass) matByName.mat_chute_brass.color.set(p.brass);
        if (matByName.mat_chute_warhead) matByName.mat_chute_warhead.color.set(p.tip);
        if (matByName.mat_chute_beacon) {
            matByName.mat_chute_beacon.color.set(g);
            setDayEmissive(matByName.mat_chute_beacon, g, 0.30);
            setNightEmissive(matByName.mat_chute_beacon, g, 1.55);
        }
    });

    const evalChutePoint = (t) => {
        const u = clamp(t, 0, 1, 0);
        const x = L.inletX + (L.outletX - L.inletX) * u;
        const sCurve = 3 * u * u - 2 * u * u * u;
        const y = L.inletY + (L.outletY - L.inletY) * sCurve + Math.sin(u * Math.PI) * 0.08 * S;
        const z = L.chuteZ + Math.sin(u * Math.PI) * 0.03 * S;
        return [x, y, z];
    };

    // 1. Base plinth, anchor bolts & tie-down brackets
    const basePlinth = markNamedPart(makeMesh(
        'chute_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, L.bevelSeg, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`chute_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const tieGeo = makeRoundedBox(0.16 * S, 0.06 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tie = makeMesh(`chute_tie_bracket_${sx > 0 ? 'l' : 'r'}`, tieGeo, matFrame);
        tie.position.set(sx * 0.52 * S, L.baseH + 0.024 * S, L.housZ);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 2. Main armored drive housing, stanchions, rear cooling fins & asymmetric motor pod
    const housing = markNamedPart(makeMesh(
        'chute_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housW, L.housH, L.housD, 0.038 * S, L.bevelSeg, L.smooth, 0.96)),
        matArmor
    ));
    housing.position.set(0, L.housY, L.housZ);
    animGroup.add(housing);

    const topCap = makeMesh(
        'chute_housing_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housW * 0.86, 0.06 * S, L.housD * 0.86, 0.016 * S, 1, 2.5)),
        matFrame
    );
    topCap.position.set(0, L.housY + L.housH * 0.5 + 0.02 * S, L.housZ);
    animGroup.add(topCap);

    const recessBay = makeMesh(
        'chute_front_telemetry_bay',
        makeRecessedPanel(0.32 * S, 0.14 * S, 0.04 * S, 0.024 * S, 0.022 * S, 0.008 * S, { face: '+z' }),
        matFrame
    );
    recessBay.position.set(0.18 * S, L.housY + 0.20 * S, L.housZ + L.housD * 0.5 + 0.012 * S);
    animGroup.add(recessBay);

    const ledBar = makeMesh('chute_telemetry_led_bar', makeRoundedBox(0.22 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5), matGlow, false);
    ledBar.position.set(0.18 * S, L.housY + 0.20 * S, L.housZ + L.housD * 0.5 + 0.018 * S);
    animGroup.add(ledBar);

    const finGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`chute_rear_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.14 * S + f * 0.13 * S, L.housZ - L.housD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const motorGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.16 * S, 0.04 * S], [0.16 * S, 0.22 * S], [0.12 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorPod = markNamedPart(makeMesh('chute_drive_motor_pod', motorGeo, matFrame));
    motorPod.position.set(L.housW * 0.5 - 0.03 * S, L.axleY, L.housZ);
    animGroup.add(motorPod);
    motorGeo.dispose();

    const accumGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.10 * S, 0.04 * S], [0.10 * S, 0.34 * S], [0.07 * S, 0.38 * S], [0, 0.38 * S]
    ], 12);
    const accumCan = makeMesh('chute_hydraulic_accumulator', accumGeo, matArmor);
    accumCan.position.set(-L.housW * 0.5 - 0.07 * S, L.baseH + 0.06 * S, L.housZ - 0.08 * S);
    animGroup.add(accumCan);
    accumGeo.dispose();

    const beaconMast = makeStrutBetween(
        'chute_beacon_mast',
        [L.housW * 0.5 + 0.10 * S, L.axleY + 0.12 * S, L.housZ],
        [L.housW * 0.5 + 0.10 * S, L.housY + L.housH * 0.5 + 0.12 * S, L.housZ],
        0.024 * S, matFrame, { embed: 0.02 * S, parent: animGroup }
    );
    const beaconBase = makeMesh(
        'chute_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.052 * S, 0.048 * S], [0, 0.048 * S]], 10),
        matFrame
    );
    beaconBase.position.set(L.housW * 0.5 + 0.10 * S, L.housY + L.housH * 0.5 + 0.10 * S, L.housZ);
    const beaconDome = markNamedPart(makeMesh('chute_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beaconDome.position.set(L.housW * 0.5 + 0.10 * S, L.housY + L.housH * 0.5 + 0.165 * S, L.housZ);
    animGroup.add(beaconBase, beaconDome);

    // 3. Circular pressure gauge + front caliber stencil decals
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.062 * S], [0, 0.062 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('chute_pressure_gauge_housing', gaugeBodyGeo, matFrame));
    gaugeHousing.position.set(-0.24 * S, L.housY + 0.20 * S, L.housZ + L.housD * 0.5 - 0.012 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_chute_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('chute_pressure_gauge_dial', gaugeHousing, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_chute_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillStyle = '#181C24';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 + 4, h * 0.24);
            ctx2d.lineTo(i * 48 - 20, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, h * 0.24, w, h * 0.76);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('30MM FEED', w * 0.5, h * 0.64, w * 0.88);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MK-IV AUTO-CHUTE', w * 0.5, h * 0.88, w * 0.88);
    }, { width: 512, height: 256 });
    mountSurfaceDecal('chute_rear_stencil', housing, matStencil, [0.46 * S, 0.22 * S], {
        face: '-z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Rotary mechanisms: central feed sprocket (gear_pivot) & upper belt tensioner (rotor_pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(sprocketTeeth, L.rSprocket, L.rSprocket * 0.76, 0.44),
        0.13 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('chute_feed_sprocket', cogGeo, matSprocket)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.10 * S], [0.088 * S, -0.10 * S], [0.095 * S, -0.07 * S],
        [0.095 * S, 0.085 * S], [0.068 * S, 0.105 * S], [0, 0.105 * S]
    ], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('chute_sprocket_hub', hubGeo, matFrame));
    hubGeo.dispose();

    makeStrutBetween(
        'chute_sprocket_drive_shaft',
        [0, L.axleY, L.housZ + L.housD * 0.45],
        [0, L.axleY, L.axleZ],
        0.056 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
    );

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rollerX, L.rollerY, L.rollerZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rollerGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rRoller * 1.12, -0.095 * S], [L.rRoller * 1.12, -0.072 * S],
        [L.rRoller * 0.86, -0.068 * S], [L.rRoller * 0.86, 0.068 * S],
        [L.rRoller * 1.12, 0.072 * S], [L.rRoller * 1.12, 0.095 * S], [0, 0.095 * S]
    ], 14);
    rollerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('chute_tensioner_roller', rollerGeo, matRoller)));
    rollerGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `chute_tensioner_arm_${sz > 0 ? 'f' : 'b'}`,
            [L.rollerX - 0.16 * S, L.housY + L.housH * 0.48, L.housZ + sz * 0.12 * S],
            [L.rollerX, L.rollerY, L.rollerZ + sz * 0.088 * S],
            0.022 * S, matFrame, { embed: 0.02 * S, parent: animGroup }
        );
    }

    // 5. Sweeping S-curve armored ammo chute track, modular rib collars & flanged ports
    const chutePathPts = [];
    for (let i = 0; i <= 14; i++) {
        chutePathPts.push(evalChutePoint(i / 14));
    }
    const trackGeo = makeLoftSurface(
        chutePathPts,
        [
            { t: 0.0, profile: 'rect', scaleX: 0.078 * S, scaleY: 0.19 * S },
            { t: 0.5, profile: 'rect', scaleX: 0.082 * S, scaleY: 0.20 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.078 * S, scaleY: 0.19 * S }
        ],
        { tubularSeg: 18, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    animGroup.add(markNamedPart(makeMesh('chute_guide_channel', trackGeo, matRubber)));
    trackGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.125 * S, 0.235 * S, 0.012 * S, 1, 2.5));
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const u = 0.08 + (i / (ribCount - 1)) * 0.84;
        const p0 = evalChutePoint(Math.max(0, u - 0.02));
        const p1 = evalChutePoint(Math.min(1, u + 0.02));
        const pm = evalChutePoint(u);
        const rib = makeMesh(`chute_armor_rib_${i + 1}`, ribGeo, matArmor);
        rib.position.set(pm[0], pm[1], pm[2]);
        rib.rotation.z = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S], [0.118 * S, 0.042 * S],
        [0.118 * S, 0.135 * S], [0.085 * S, 0.135 * S], [0, 0.135 * S]
    ], 14);
    const inletFlange = markNamedPart(makeMesh('chute_inlet_port_flange', portFlangeGeo, matFrame));
    inletFlange.rotation.z = -Math.PI * 0.5;
    inletFlange.position.set(L.inletX - 0.11 * S, L.inletY, L.chuteZ);
    animGroup.add(inletFlange);

    const outletFlange = markNamedPart(makeMesh('chute_outlet_port_flange', portFlangeGeo, matFrame));
    outletFlange.rotation.z = Math.PI * 0.5;
    outletFlange.position.set(L.outletX + 0.11 * S, L.outletY, L.chuteZ);
    animGroup.add(outletFlange);
    portFlangeGeo.dispose();

    makeStrutBetween(
        'chute_inlet_pedestal_strut',
        [L.inletX + 0.14 * S, L.baseH, L.chuteZ - 0.04 * S],
        [L.inletX + 0.02 * S, L.inletY - 0.04 * S, L.chuteZ],
        0.042 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
    );
    makeStrutBetween(
        'chute_outlet_brace_strut',
        [L.housW * 0.42, L.housY + 0.16 * S, L.housZ + 0.14 * S],
        [L.outletX - 0.08 * S, L.outletY - 0.05 * S, L.chuteZ],
        0.036 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
    );

    // 6. Optional loaded brass 30mm autocannon ammo belt (structure knob)
    if (hasAmmoBelt) {
        const casingGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rShell * 1.10, -0.095 * S], [L.rShell * 1.10, -0.082 * S],
            [L.rShell, -0.075 * S], [L.rShell, 0.032 * S], [L.rShell * 0.72, 0.052 * S], [0, 0.052 * S]
        ], 10);
        casingGeo.rotateX(Math.PI * 0.5);

        const tipGeo = makeLatheProfile([
            [0, 0.046 * S], [L.rShell * 0.70, 0.046 * S], [L.rShell * 0.64, 0.082 * S],
            [L.rShell * 0.30, 0.118 * S], [0, 0.132 * S]
        ], 10);
        tipGeo.rotateX(Math.PI * 0.5);

        const linkGeo = makeRoundedBox(0.052 * S, 0.030 * S, 0.082 * S, 0.006 * S, 1, 2.5);
        const shellCount = 11;
        for (let i = 0; i < shellCount; i++) {
            const u = 0.05 + (i / (shellCount - 1)) * 0.90;
            const p0 = evalChutePoint(Math.max(0, u - 0.015));
            const p1 = evalChutePoint(Math.min(1, u + 0.015));
            const pm = evalChutePoint(u);
            const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
            const nx = -Math.sin(ang);
            const ny = Math.cos(ang);
            const sx = pm[0] + nx * 0.068 * S;
            const sy = pm[1] + ny * 0.068 * S;

            const casing = makeMesh(`chute_ammo_casing_${i + 1}`, casingGeo, matBrass);
            casing.position.set(sx, sy, pm[2]);
            casing.rotation.z = ang;
            const warhead = makeMesh(`chute_ammo_warhead_${i + 1}`, tipGeo, matWarhead);
            warhead.position.set(sx, sy, pm[2]);
            warhead.rotation.z = ang;
            const link = makeMesh(`chute_ammo_link_${i + 1}`, linkGeo, matFrame);
            link.position.set(pm[0] + nx * 0.054 * S, pm[1] + ny * 0.054 * S, pm[2] - 0.012 * S);
            link.rotation.z = ang;
            animGroup.add(casing, warhead, link);
        }
        casingGeo.dispose();
        tipGeo.dispose();
        linkGeo.dispose();
    }

    // 7. Optional heavy top blast shield & reinforcement struts (structure knob)
    if (hasBlastShield) {
        const shieldPts = [];
        for (let i = 0; i <= 8; i++) {
            const u = 0.18 + (i / 8) * 0.62;
            const pt = evalChutePoint(u);
            shieldPts.push([pt[0], pt[1] + 0.165 * S, pt[2] + 0.01 * S]);
        }
        const shieldGeo = makeLoftSurface(
            shieldPts,
            [
                { t: 0.0, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.24 * S },
                { t: 0.5, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.26 * S },
                { t: 1.0, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.24 * S }
            ],
            { tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        animGroup.add(markNamedPart(makeMesh('chute_blast_shield', bakeConvexEdgeHighlight(shieldGeo), matArmor)));
        shieldGeo.dispose();

        for (const u of [0.22, 0.74]) {
            const pt = evalChutePoint(u);
            makeStrutBetween(
                `chute_shield_strut_${u < 0.5 ? 'l' : 'r'}`,
                [pt[0], pt[1] + 0.02 * S, pt[2] - 0.09 * S],
                [pt[0], pt[1] + 0.16 * S, pt[2] - 0.08 * S],
                0.020 * S, matFrame, { embed: 0.018 * S, parent: animGroup }
            );
        }
    }

    // 8. Standard sockets & analytical colliders
    addSocket('port_a', animGroup, [L.inletX - 0.12 * S, L.inletY, L.chuteZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.outletX + 0.12 * S, L.outletY, L.chuteZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, housing, motorPod], { name: 'col_chute_base_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([inletFlange, outletFlange, gearPivot, rotorPivot], { name: 'col_chute_feed_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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