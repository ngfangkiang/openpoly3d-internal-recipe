// Asset: dough_mixer | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Commercial spiral dough mixer with planetary hook, hinged bowl guard, dial gauge & lift wheel

export const meta = {
    id: 'dough_mixer',
    name: 'Industrial Dough Mixer',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'food_processing', 'safety_guard'],
    sceneTags: ['dough_mixer', 'bakery', 'factory', 'machinery', 'industrial', 'kitchen', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bakery_cream', options: ['bakery_cream', 'cherry_enamel', 'factory_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        hasDoughBatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Cream Mixer',
            values: { colorway: 'bakery_cream', accentColor: '', bowlSize: 1.0, hasSafetyGuard: true, hasDoughBatch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cherry Bench',
            values: { colorway: 'cherry_enamel', accentColor: '', bowlSize: 0.85, hasSafetyGuard: false, hasDoughBatch: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Factory Batch',
            values: { colorway: 'factory_steel', accentColor: '', bowlSize: 1.2, hasSafetyGuard: true, hasDoughBatch: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'bakery_cream', accentColor: '#00E5FF', bowlSize: 1.05, hasSafetyGuard: true, hasDoughBatch: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Bowl Cherry Pro',
            values: { colorway: 'cherry_enamel', accentColor: '#FF9E2C', bowlSize: 1.1, hasSafetyGuard: false, hasDoughBatch: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['artisan_deck_oven', 'bakery_proofing_rack', 'flour_silo_hopper', 'dough_sheeter_press'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bakery_cream', 'cherry_enamel', 'factory_steel'], 'bakery_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlSize = clamp(options.bowlSize, 0.85, 1.2, 1.0);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const hasDoughBatch = options.hasDoughBatch !== undefined ? Boolean(options.hasDoughBatch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowlSize, hasSafetyGuard, hasDoughBatch, nightMode, scale: S });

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
        bakery_cream: { enamel: '#EFE5D1', castIron: '#3A414A', steel: '#CFD8E2', brass: '#D4A24C', rubber: '#252930', dough: '#F2D6A2', glow: '#FF9E2C' },
        cherry_enamel: { enamel: '#C93B4B', castIron: '#343A42', steel: '#D6DFE8', brass: '#D4A24C', rubber: '#22262C', dough: '#F5DCB0', glow: '#FF9E2C' },
        factory_steel: { enamel: '#4B5B6B', castIron: '#2F353E', steel: '#C2CDD8', brass: '#CFA049', rubber: '#20242A', dough: '#EED29E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.bakery_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.4;
    const footH = 0.055 * S;
    const plinthH = 0.14 * S;
    const plinthTopY = footH + plinthH;
    const rBowl = 0.255 * S * bowlSize;
    const rBowlInner = rBowl - 0.024 * S;
    const bowlH = 0.38 * S * (0.90 + 0.10 * bowlSize);
    const turntableTopY = plinthTopY + 0.048 * S;
    const bowlBotY = turntableTopY - 0.008 * S;
    const bowlTopY = bowlBotY + bowlH;
    const headBotY = 0.96 * S;
    const headH = 0.30 * S;
    const headTopY = headBotY + headH;

    const L = strictLayout({
        S,
        bowlSize,
        footH,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 1.06 * S,
        plinthZ: 0.04 * S,
        plinthTopY,
        colW: 0.44 * S,
        colH: 0.92 * S,
        colD: 0.32 * S,
        colZ: -0.28 * S,
        headW: 0.48 * S,
        headH,
        headD: 0.94 * S,
        headZ: 0.03 * S,
        headBotY,
        headTopY,
        bowlZ: 0.23 * S,
        rBowl,
        rBowlInner,
        bowlH,
        turntableTopY,
        bowlBotY,
        bowlTopY,
        rHook: rBowlInner * 0.40,
        rGuard: rBowl + 0.028 * S,
        rWheel: 0.13 * S,
        wheelY: 0.66 * S,
        rGauge: 0.088 * S,
        rFoot: 0.052 * S,
        rBeacon: 0.042 * S
    });

    const matEnamel = makeMat('mat_mixer_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCastIron = makeMat('mat_mixer_cast_iron', 'secondary_trim', {
        color: pal.castIron, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteelSpin = makeMat('mat_mixer_hook_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matWheelSpin = makeMat('mat_mixer_wheel_spin', 'metal_hardware', {
        color: pal.castIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_mixer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mixer_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matDough = makeMat('mat_mixer_dough', 'organic_skin', {
        color: pal.dough, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matEstop = makeMat('mat_mixer_estop', 'cloth_accent', {
        color: '#D9383A', roughness: 0.32, metalness: 0.06
    });
    const matStartBtn = makeMat('mat_mixer_start', 'cloth_accent', {
        color: '#2F9E5B', roughness: 0.32, metalness: 0.06
    });
    const matGlow = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_mixer_gauge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#181E27';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const r0 = rad * 0.66;
            const r1 = rad * 0.84;
            ctx2d.strokeStyle = i >= 6 ? '#FF5A5F' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + rad * 0.48, rad * 0.9);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });

    const matSpecPlate = makeCanvasDecal('mat_mixer_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2E7D0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAKERY PRO', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SPIRAL-40L · 3PH', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bakery_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_enamel) matByName.mat_mixer_enamel.color.set(p.enamel);
        if (matByName.mat_mixer_cast_iron) matByName.mat_mixer_cast_iron.color.set(p.castIron);
        if (matByName.mat_mixer_steel) matByName.mat_mixer_steel.color.set(p.steel);
        if (matByName.mat_mixer_hook_spin) matByName.mat_mixer_hook_spin.color.set(p.steel);
        if (matByName.mat_mixer_wheel_spin) matByName.mat_mixer_wheel_spin.color.set(p.castIron);
        if (matByName.mat_mixer_dough) matByName.mat_mixer_dough.color.set(p.dough);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.30);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.55);
        }
        if (matByName.mat_mixer_gauge) {
            setDayEmissive(matByName.mat_mixer_gauge, g, 0.22);
            setNightEmissive(matByName.mat_mixer_gauge, g, 1.20);
        }
    });

    // 1. Primary Structure: Rubber Leveling Feet & Cast-Iron Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, 0.024 * S], [L.rFoot * 0.72, 0.036 * S],
        [L.rFoot * 0.72, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
    ], 12);
    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const foot = makeMesh(`mixer_foot_${ix}_${iz}`, footGeo, matRubber);
            foot.position.set(sx * (L.plinthW * 0.38), 0, L.plinthZ + sz * (L.plinthD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, smooth));
    const plinth = markNamedPart(makeMesh('mixer_plinth_base', plinthGeo, matCastIron));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, L.plinthZ);
    animGroup.add(plinth);
    plinthGeo.dispose();

    // Front bowl-cradle accent deck pad (stepped inward to avoid coplanar overlap)
    const deckPadGeo = makeRoundedBox(L.plinthW * 0.84, 0.022 * S, L.plinthD * 0.54, 0.014 * S, 2, smooth);
    const deckPad = makeMesh('mixer_drip_deck', deckPadGeo, matSteel);
    deckPad.position.set(0, L.plinthTopY + 0.008 * S, L.bowlZ);
    animGroup.add(deckPad);
    deckPadGeo.dispose();

    // Rear structural enamel column
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.038 * S, { segments: 2, smoothness: smooth, taper: 0.92 }));
    const column = markNamedPart(makeMesh('mixer_rear_column', colGeo, matEnamel));
    column.position.set(0, L.plinthTopY - 0.02 * S + L.colH * 0.5, L.colZ);
    animGroup.add(column);
    colGeo.dispose();

    // Side structural buttress gussets linking column to plinth
    const gussetGeo = makeRoundedBox(0.06 * S, 0.24 * S, 0.34 * S, 0.016 * S, { segments: 2, smoothness: smooth, taper: 0.72 });
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`mixer_column_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matCastIron);
        gusset.position.set(sx * (L.colW * 0.5 + 0.015 * S), L.plinthTopY + 0.10 * S, L.colZ + 0.08 * S);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Overhanging sculpted motor head
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.048 * S, { segments: 2, smoothness: 2.35 }));
    const motorHead = markNamedPart(makeMesh('mixer_motor_head', headGeo, matEnamel));
    motorHead.position.set(0, L.headBotY + L.headH * 0.5, L.headZ);
    animGroup.add(motorHead);
    headGeo.dispose();

    // Recessed top ventilation grille on motor head (top-down polish)
    const topVentGeo = makeRecessedPanel(L.headW * 0.66, 0.036 * S, L.headD * 0.44, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' });
    const topVent = markNamedPart(makeMesh('mixer_top_vent_frame', topVentGeo, matCastIron));
    topVent.position.set(0, L.headTopY + 0.008 * S, L.headZ - 0.10 * S);
    animGroup.add(topVent);
    topVentGeo.dispose();

    const ventSlatGeo = makeRoundedBox(L.headW * 0.52, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    for (let v = 0; v < 5; v++) {
        const slat = makeMesh(`mixer_top_vent_slat_${v + 1}`, ventSlatGeo, matSteel);
        slat.position.set(0, L.headTopY + 0.012 * S, L.headZ - 0.24 * S + v * 0.07 * S);
        animGroup.add(slat);
    }
    ventSlatGeo.dispose();

    // Twin chrome trim bands along motor head flanks
    const trimBandGeo = makeRoundedBox(0.026 * S, 0.052 * S, L.headD * 0.84, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const band = makeMesh(`mixer_head_trim_${sx > 0 ? 'l' : 'r'}`, trimBandGeo, matSteel);
        band.position.set(sx * (L.headW * 0.5 + 0.004 * S), L.headBotY + L.headH * 0.52, L.headZ + 0.01 * S);
        animGroup.add(band);
    }
    trimBandGeo.dispose();

    // Front circular RPM dial gauge + brass bezel on motor head front face
    mountSurfaceDecal('mixer_rpm_gauge_decal', motorHead, matGauge, [L.rGauge * 1.84, L.rGauge * 1.84], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.012 * S, 8, 20);
    const gaugeRim = markNamedPart(makeMesh('mixer_gauge_bezel', gaugeRimGeo, matBrass));
    gaugeRim.position.set(0, L.headBotY + L.headH * 0.5 + 0.01 * S, L.headZ + L.headD * 0.5 + 0.006 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    // Top status beacon (localized night emissive accent)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.25, 0.028 * S], [L.rBeacon * 0.90, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const beaconBase = makeMesh('mixer_beacon_collar', beaconBaseGeo, matCastIron);
    beaconBase.position.set(-0.14 * S, L.headTopY - 0.008 * S, L.headZ + 0.28 * S);
    const beaconDome = markNamedPart(makeMesh('mixer_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconDome.position.set(-0.14 * S, L.headTopY + 0.048 * S, L.headZ + 0.28 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 2. Asymmetric Right-Side Control Console Pod (-X side — hero asymmetry)
    const podW = 0.14 * S;
    const podH = 0.22 * S;
    const podD = 0.24 * S;
    const podX = -(L.headW * 0.5 + podW * 0.5 - 0.02 * S);
    const podY = L.headBotY + L.headH * 0.48;
    const podZ = L.headZ + 0.18 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.020 * S, 2, smooth));
    const controlPod = markNamedPart(makeMesh('mixer_control_pod', podGeo, matCastIron));
    controlPod.position.set(podX, podY, podZ);
    animGroup.add(controlPod);
    podGeo.dispose();

    // Mushroom Emergency Stop button on top of control pod
    const estopGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.026 * S], [0.042 * S, 0.030 * S],
        [0.042 * S, 0.052 * S], [0.026 * S, 0.062 * S], [0, 0.064 * S]
    ], 14);
    const estopBtn = markNamedPart(makeMesh('mixer_estop_button', estopGeo, matEstop));
    estopBtn.position.set(podX - 0.005 * S, podY + podH * 0.5 - 0.006 * S, podZ + 0.03 * S);
    animGroup.add(estopBtn);
    estopGeo.dispose();

    // Green Start button & Brass speed selector knob on -X face of control pod
    const startBtnGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.024 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]], 12);
    startBtnGeo.rotateZ(Math.PI * 0.5);
    const startBtn = makeMesh('mixer_start_button', startBtnGeo, matStartBtn);
    startBtn.position.set(podX - podW * 0.5 + 0.006 * S, podY + 0.042 * S, podZ + 0.042 * S);
    animGroup.add(startBtn);
    startBtnGeo.dispose();

    const dialKnobGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]], 12);
    dialKnobGeo.rotateZ(Math.PI * 0.5);
    const speedKnob = makeMesh('mixer_speed_dial', dialKnobGeo, matBrass);
    speedKnob.position.set(podX - podW * 0.5 + 0.006 * S, podY - 0.042 * S, podZ - 0.025 * S);
    animGroup.add(speedKnob);
    dialKnobGeo.dispose();

    // 3. Back-3/4 Polish: Rear Cooling Louvers, Electrical Junction Box, Conduit & Spec Plate
    const finGeo = makeRoundedBox(L.colW * 0.72, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mixer_rear_fin_${f + 1}`, finGeo, matCastIron);
        fin.position.set(0, L.plinthTopY + 0.16 * S + f * 0.105 * S, L.colZ - L.colD * 0.5 - 0.012 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    mountSurfaceDecal('mixer_rear_spec_plate', column, matSpecPlate, [0.22 * S, 0.11 * S], {
        face: '-z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const jboxGeo = makeRoundedBox(0.16 * S, 0.16 * S, 0.08 * S, 0.014 * S, 2, smooth);
    const jbox = makeMesh('mixer_junction_box', jboxGeo, matCastIron);
    jbox.position.set(0.08 * S, L.plinthTopY + 0.10 * S, L.colZ - L.colD * 0.5 - 0.03 * S);
    animGroup.add(jbox);
    jboxGeo.dispose();

    const cableGeo = makeTaperedTube([
        [0.08 * S, L.plinthTopY + 0.06 * S, L.colZ - L.colD * 0.5 - 0.06 * S],
        [0.08 * S, L.plinthTopY - 0.02 * S, L.colZ - L.colD * 0.5 - 0.11 * S],
        [0.02 * S, L.footH + 0.04 * S, L.plinthZ - L.plinthD * 0.5 + 0.03 * S]
    ], 0.018 * S, 12, 8);
    const cable = makeMesh('mixer_power_conduit', cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();

    // 4. Stainless Steel Mixing Bowl, Turntable Collar, Handles & Rising Dough Batch
    const turntableGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 0.80, 0], [L.rBowl * 0.80, 0.036 * S], [L.rBowl * 0.72, 0.056 * S], [0, 0.056 * S]
    ], 20);
    const turntable = markNamedPart(makeMesh('mixer_bowl_turntable', turntableGeo, matCastIron));
    turntable.position.set(0, L.plinthTopY - 0.008 * S, L.bowlZ);
    animGroup.add(turntable);
    turntableGeo.dispose();

    const rBot = L.rBowl * 0.66;
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [rBot, 0],
        [L.rBowl * 0.86, L.bowlH * 0.16],
        [L.rBowl, L.bowlH * 0.44],
        [L.rBowl, L.bowlH - 0.028 * S],
        [L.rBowl + 0.022 * S, L.bowlH - 0.006 * S],
        [L.rBowl + 0.022 * S, L.bowlH + 0.014 * S],
        [L.rBowl - 0.008 * S, L.bowlH + 0.018 * S],
        [L.rBowlInner, L.bowlH - 0.014 * S],
        [L.rBowlInner, L.bowlH * 0.44],
        [L.rBowlInner * 0.84, L.bowlH * 0.18],
        [rBot - 0.024 * S, 0.048 * S],
        [0, 0.042 * S]
    ], 24);
    const mixingBowl = markNamedPart(makeMesh('mixer_stainless_bowl', bowlGeo, matSteel));
    mixingBowl.position.set(0, L.bowlBotY, L.bowlZ);
    animGroup.add(mixingBowl);
    bowlGeo.dispose();

    // Twin heavy-duty stainless bowl lift handles
    for (const sx of [-1, 1]) {
        const handleGeo = makeTaperedTube([
            [sx * (L.rBowl - 0.006 * S), L.bowlBotY + L.bowlH * 0.72, L.bowlZ - 0.055 * S],
            [sx * (L.rBowl + 0.052 * S), L.bowlBotY + L.bowlH * 0.72, L.bowlZ - 0.042 * S],
            [sx * (L.rBowl + 0.052 * S), L.bowlBotY + L.bowlH * 0.72, L.bowlZ + 0.042 * S],
            [sx * (L.rBowl - 0.006 * S), L.bowlBotY + L.bowlH * 0.72, L.bowlZ + 0.055 * S]
        ], 0.015 * S, 12, 8);
        animGroup.add(makeMesh(`mixer_bowl_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel));
        handleGeo.dispose();
    }

    // Front bowl locking clamp
    const clampGeo = makeRoundedBox(0.08 * S, 0.065 * S, 0.07 * S, 0.012 * S, 2, smooth);
    const bowlLatch = makeMesh('mixer_bowl_latch', clampGeo, matBrass);
    bowlLatch.position.set(0, L.turntableTopY + 0.016 * S, L.bowlZ + L.rBowl * 0.78);
    animGroup.add(bowlLatch);
    clampGeo.dispose();

    // Optional plump rising dough batch inside the bowl
    if (hasDoughBatch) {
        const doughGeo = makeSmoothBlob(L.rBowlInner * 0.76, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 42
        });
        const doughMound = markNamedPart(makeMesh('mixer_dough_batch', doughGeo, matDough));
        doughMound.position.set(0, L.bowlBotY + 0.042 * S + L.rBowlInner * 0.36, L.bowlZ);
        animGroup.add(doughMound);
        doughGeo.dispose();

        // Docked stainless flour scoop clipped to the +X plinth flange
        const scoopPts = [
            [L.plinthW * 0.44, L.plinthTopY + 0.05 * S, L.bowlZ - 0.14 * S],
            [L.plinthW * 0.44, L.plinthTopY + 0.05 * S, L.bowlZ - 0.02 * S]
        ];
        const scoopHandleGeo = makeTaperedTube(scoopPts, 0.014 * S, 6, 8);
        const scoopCupGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.11 * S], [0.040 * S, 0.11 * S], [0.036 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        scoopCupGeo.rotateX(Math.PI * 0.5);
        const scoopCup = makeMesh('mixer_flour_scoop', scoopCupGeo, matSteel);
        scoopCup.position.set(L.plinthW * 0.44, L.plinthTopY + 0.05 * S, L.bowlZ - 0.01 * S);
        animGroup.add(makeMesh('mixer_scoop_handle', scoopHandleGeo, matBrass), scoopCup);
        scoopHandleGeo.dispose();
        scoopCupGeo.dispose();
    }

    // 5. Primary Rotary Drive (`rotor_pivot`) & Concentric Spiral Dough Hook
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.headBotY + 0.01 * S, L.bowlZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.065 * S], [0.115 * S, -0.065 * S], [0.135 * S, -0.032 * S], [0.135 * S, 0.02 * S], [0, 0.02 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('mixer_planetary_hub', hubGeo, matSteelSpin)));
    hubGeo.dispose();

    const shaftDrop = (L.headBotY - L.bowlBotY) - 0.14 * S;
    const spiralPts = [];
    const spiralSteps = 22;
    for (let i = 0; i <= spiralSteps; i++) {
        const t = i / spiralSteps;
        const y = -0.055 * S - t * shaftDrop;
        let rad = 0;
        if (t > 0.28) {
            const u = (t - 0.28) / 0.72;
            rad = L.rHook * Math.sin(u * Math.PI * 0.85);
        }
        const theta = t * Math.PI * 4.0;
        spiralPts.push([Math.cos(theta) * rad, y, Math.sin(theta) * rad]);
    }
    const spiralGeo = makeTaperedTube(spiralPts, [0.026 * S, 0.022 * S, 0.020 * S, 0.018 * S], 28, 10);
    rotorPivot.add(markNamedPart(makeMesh('mixer_spiral_hook', spiralGeo, matSteelSpin)));
    spiralGeo.dispose();

    // 6. Optional Articulated Safety Bowl Guard (`guard_pivot`, hinged on -X)
    if (hasSafetyGuard) {
        const guardPivotY = L.headBotY - 0.02 * S;
        const guardPivotZ = L.bowlZ - L.rBowl * 0.72;
        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, guardPivotY, guardPivotZ], {
            role: 'safety_guard', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        }));
        const guardOffset = makeOffsetGroup(guardPivot, 'guard_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const localBowlZ = L.bowlZ - guardPivotZ;
        const localRimY = (L.bowlTopY + 0.045 * S) - guardPivotY;
        const ringPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = -Math.PI * 0.35 + (i / 16) * Math.PI * 1.70;
            ringPts.push([Math.cos(ang) * L.rGuard, localRimY, localBowlZ + Math.sin(ang) * L.rGuard]);
        }
        const guardRingGeo = makeTaperedTube(ringPts, 0.011 * S, 20, 8);
        guardOffset.add(markNamedPart(makeMesh('mixer_guard_ring', guardRingGeo, matSteel)));
        guardRingGeo.dispose();

        // 5 arched stainless safety ribs bridging hinge collar to front guard ring
        for (let r = -2; r <= 2; r++) {
            const ang = Math.PI * 0.5 + r * 0.44;
            const endX = Math.cos(ang) * L.rGuard;
            const endZ = localBowlZ + Math.sin(ang) * L.rGuard;
            const midX = endX * 0.72;
            const midZ = localBowlZ * 0.48 + endZ * 0.52;
            const ribGeo = makeTaperedTube([
                [r * 0.055 * S, 0.01 * S, -0.01 * S],
                [midX, localRimY * 0.38, midZ],
                [endX, localRimY, endZ]
            ], 0.0085 * S, 10, 6);
            guardOffset.add(makeMesh(`mixer_guard_rib_${r + 3}`, ribGeo, matSteel));
            ribGeo.dispose();
        }

        // Front brass lift handle tab on safety guard
        const guardHandleGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.5);
        const guardHandle = makeMesh('mixer_guard_handle', guardHandleGeo, matBrass);
        guardHandle.position.set(0, localRimY, localBowlZ + L.rGuard + 0.020 * S);
        guardOffset.add(guardHandle);
        guardHandleGeo.dispose();

        // Hinge knuckle collars anchored cleanly into motor head underside
        const knuckleGeo = makeRoundedBox(0.28 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.5);
        const knuckle = makeMesh('mixer_guard_hinge_block', knuckleGeo, matCastIron);
        knuckle.position.set(0, guardPivotY + 0.018 * S, guardPivotZ);
        animGroup.add(knuckle);
        knuckleGeo.dispose();
    }

    // 7. Secondary Rotary Handwheel (`gear_pivot` on +X side of column)
    const wheelX = L.colW * 0.5 + 0.068 * S;
    const axleBridge = makeStrutBetween(
        'mixer_wheel_axle',
        [L.colW * 0.5 - 0.02 * S, L.wheelY, L.colZ],
        [wheelX, L.wheelY, L.colZ],
        0.024 * S,
        matCastIron,
        { parent: animGroup }
    );
    axleBridge.castShadow = true;

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [wheelX, L.wheelY, L.colZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.018 * S, 8, 18);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('mixer_lift_wheel_rim', wheelRimGeo, matWheelSpin)));
    wheelRimGeo.dispose();

    const wheelHubGeo = makeLatheProfile([[0, -0.028 * S], [0.036 * S, -0.028 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 10);
    wheelHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('mixer_lift_wheel_hub', wheelHubGeo, matBrass));
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 1.9, 0.020 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 3; s++) {
        const spoke = makeMesh(`mixer_lift_wheel_spoke_${s + 1}`, spokeGeo, matWheelSpin);
        spoke.rotation.x = (s / 3) * Math.PI;
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    const crankKnobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.055 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]], 10);
    crankKnobGeo.rotateZ(-Math.PI * 0.5);
    const crankKnob = makeMesh('mixer_wheel_crank_handle', crankKnobGeo, matBrass);
    crankKnob.position.set(0.012 * S, L.rWheel * 0.92, 0);
    gearPivot.add(crankKnob);
    crankKnobGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.08 * S, L.plinthTopY + 0.10 * S, L.colZ - L.colD * 0.5 - 0.07 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.headW * 0.5 + 0.02 * S, L.headBotY + L.headH * 0.5, L.headZ - 0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.bowlBotY + 0.06 * S, L.bowlZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, mixingBowl], { name: 'col_mixer_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([column, motorHead, controlPod], { name: 'col_mixer_upper', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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