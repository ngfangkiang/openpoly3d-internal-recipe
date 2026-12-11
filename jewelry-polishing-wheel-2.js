// Asset: jewelry_polishing_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Dual-spindle benchtop jeweler's polishing lathe with concentric X-axis buffing wheels,
// optional sheet-metal dust collector hoods with acrylic eye shields, and articulated task lamp.

export const meta = {
    id: 'jewelry_polishing_wheel',
    name: 'Jewelry Polishing Wheel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['jewelry', 'polishing', 'wheel', 'bench_buffer', 'machinery', 'factory', 'craft'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atelier_teal', options: ['atelier_teal', 'cast_iron_brass', 'cream_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasDustHood: { type: 'boolean', group: 'structure', default: true },
        hasWorkLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Atelier Teal Dual Buffer',
            values: { colorway: 'atelier_teal', accentColor: '', wheelSize: 1.0, hasDustHood: true, hasWorkLamp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Open Benchtop Mini Lathe',
            values: { colorway: 'cast_iron_brass', accentColor: '', wheelSize: 0.85, hasDustHood: false, hasWorkLamp: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vintage Workshop Unit',
            values: { colorway: 'cream_vintage', accentColor: '', wheelSize: 1.2, hasDustHood: true, hasWorkLamp: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Bench Illumination',
            values: { colorway: 'atelier_teal', accentColor: '#FF9E2C', wheelSize: 1.05, hasDustHood: true, hasWorkLamp: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Wheel Cast Iron Pro',
            values: { colorway: 'cast_iron_brass', accentColor: '#00E5FF', wheelSize: 1.1, hasDustHood: false, hasWorkLamp: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['jeweler_magnifying_lamp', 'ultrasonic_jewelry_cleaner', 'goldsmith_rolling_mill', 'gemstone_faceting_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeFaceted,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atelier_teal', 'cast_iron_brass', 'cream_vintage'], 'atelier_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelSize = clamp(options.wheelSize, 0.8, 1.25, 1.0);
    const hasDustHood = options.hasDustHood !== undefined ? Boolean(options.hasDustHood) : true;
    const hasWorkLamp = options.hasWorkLamp !== undefined ? Boolean(options.hasWorkLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelSize, hasDustHood, hasWorkLamp, nightMode, scale: S });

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
        atelier_teal: { body: '#2E6B6E', iron: '#3A414A', hood: '#495462', brass: '#D4A24C', felt: '#E6C26E', cotton: '#F6F0E2', glow: '#FF9E2C' },
        cast_iron_brass: { body: '#3C434D', iron: '#2B3038', hood: '#525964', brass: '#D8A64E', felt: '#E0B85C', cotton: '#F2ECE0', glow: '#00E5FF' },
        cream_vintage: { body: '#E8DEC8', iron: '#4B4842', hood: '#5C646E', brass: '#C9963E', felt: '#D9AE54', cotton: '#FAF5EA', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.atelier_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.032 * S;
    const baseH = 0.092 * S;
    const baseTopY = footH + baseH;
    const pedestalH = 0.145 * S;
    const rMotor = 0.142 * S;
    const axleY = baseTopY + pedestalH + rMotor * 0.72;
    const rWheel = 0.132 * S * wheelSize;

    const L = strictLayout({
        S,
        W: wheelSize,
        footH,
        rFoot: 0.042 * S,
        baseW: 0.68 * S,
        baseH,
        baseD: 0.46 * S,
        baseTopY,
        pedestalW: 0.24 * S,
        pedestalH,
        pedestalD: 0.23 * S,
        rMotor,
        motorLen: 0.34 * S,
        axleY,
        axleZ: -0.04 * S,
        spindleSpanX: 0.35 * S,
        rSpindle: 0.019 * S,
        rFlange: 0.046 * S,
        rWheel,
        cottonThick: 0.068 * S,
        feltThick: 0.056 * S,
        rHoodInner: rWheel + 0.036 * S,
        rHoodOuter: rWheel + 0.056 * S,
        hoodWidth: 0.136 * S,
        consoleY: baseTopY + 0.066 * S,
        consoleZ: 0.072 * S,
        rGauge: 0.042 * S,
        trayZ: 0.176 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_pol_body', 'primary_surface', {
        color: pal.body, roughness: 0.40, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_pol_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matHood = makeMat('mat_pol_hood', 'secondary_trim', {
        color: pal.hood, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_pol_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_pol_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pol_shield_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matRouge = makeMat('mat_pol_rouge_bar', 'cloth_accent', {
        color: '#B63A3E', roughness: 0.62, metalness: 0.02
    });
    const matTripoli = makeMat('mat_pol_green_bar', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.62, metalness: 0.02
    });
    const matGem = makeMat('mat_pol_ring_gem', 'glass_clear', {
        color: '#5CE6FF', roughness: 0.08, metalness: 0.20, emissive: '#1888A8', emissiveIntensity: 0.18
    });
    const matSwitchRed = makeMat('mat_pol_switch_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.04
    });

    const matSpindleSteel = makeMat('mat_pol_spindle_steel', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matSpindleBrass = makeMat('mat_pol_spindle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matBuffCotton = makeMat('mat_pol_buff_cotton', 'cloth_accent', {
        color: pal.cotton, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoAxis: 'radial_x'
    });
    const matBuffFelt = makeMat('mat_pol_buff_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoAxis: 'radial_x'
    });
    const matLeatherHub = makeMat('mat_pol_leather_hub', 'wood_natural', {
        color: '#6E4726', roughness: 0.72, metalness: 0.02, microKind: 'leather', aoAxis: 'radial_x'
    });

    const matLed = makeMat('mat_pol_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLampLens = makeMat('mat_pol_lamp_lens', 'emissive_core', {
        color: '#FFF4DA', roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_pol_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#191E26';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const r0 = w * 0.32;
            const r1 = w * 0.40;
            ctx2d.strokeStyle = i >= 7 ? '#FF5A4E' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + w * 0.26, w * 0.44);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSpecPlate = makeCanvasDecal('mat_pol_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ATELIER POLISHER', w * 0.5, 68, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('MODEL JP-3200 | 350W', w * 0.5, 118, w - 48);
        ctx2d.fillText('1800-7000 RPM  240V', w * 0.5, 156, w - 48);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(28, 186, w - 56, 22);
    }, { width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atelier_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pol_body) matByName.mat_pol_body.color.set(p.body);
        if (matByName.mat_pol_iron) matByName.mat_pol_iron.color.set(p.iron);
        if (matByName.mat_pol_hood) matByName.mat_pol_hood.color.set(p.hood);
        if (matByName.mat_pol_brass) matByName.mat_pol_brass.color.set(p.brass);
        if (matByName.mat_pol_spindle_brass) matByName.mat_pol_spindle_brass.color.set(p.brass);
        if (matByName.mat_pol_buff_felt) matByName.mat_pol_buff_felt.color.set(p.felt);
        if (matByName.mat_pol_buff_cotton) matByName.mat_pol_buff_cotton.color.set(p.cotton);
        if (matByName.mat_pol_led) {
            matByName.mat_pol_led.color.set(g);
            setDayEmissive(matByName.mat_pol_led, g, 0.32);
            setNightEmissive(matByName.mat_pol_led, g, 1.65);
        }
        if (matByName.mat_pol_lamp_lens) {
            setDayEmissive(matByName.mat_pol_lamp_lens, '#FFE8B8', 0.25);
            setNightEmissive(matByName.mat_pol_lamp_lens, g, 1.75);
        }
        if (matByName.mat_pol_gauge_dial) {
            setDayEmissive(matByName.mat_pol_gauge_dial, g, 0.18);
            setNightEmissive(matByName.mat_pol_gauge_dial, g, 1.15);
        }
    });

    // --- 1. Cast-Iron Base Plinth & Anti-Vibration Rubber Feet ---
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.72], [L.rFoot * 0.76, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`pol_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePlinth = markNamedPart(makeMesh(
        'pol_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, L.smoothness, 0.94)),
        matIron
    ));
    basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pol_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseTopY - 0.004 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // --- 2. Front Jeweler's Compound Tray & Resting Ring ---
    const trayGeo = makeRecessedPanel(0.46 * S, 0.028 * S, 0.092 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
    const compoundTray = markNamedPart(makeMesh('pol_compound_tray', trayGeo, matBody));
    compoundTray.position.set(0, L.baseTopY + 0.006 * S, L.trayZ);
    animGroup.add(compoundTray);

    const rougeBar = makeMesh('pol_rouge_compound', makeRoundedBox(0.115 * S, 0.028 * S, 0.042 * S, 0.007 * S, 2, 2.3), matRouge);
    rougeBar.position.set(-0.145 * S, L.baseTopY + 0.018 * S, L.trayZ);
    rougeBar.rotation.y = (rand() - 0.5) * 0.10;
    const greenBar = makeMesh('pol_green_compound', makeRoundedBox(0.115 * S, 0.028 * S, 0.042 * S, 0.007 * S, 2, 2.3), matTripoli);
    greenBar.position.set(0.145 * S, L.baseTopY + 0.018 * S, L.trayZ);
    greenBar.rotation.y = (rand() - 0.5) * 0.10;
    animGroup.add(rougeBar, greenBar);

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 18);
    ringGeo.rotateX(Math.PI * 0.5);
    const goldRing = makeMesh('pol_sample_ring', ringGeo, matBrass);
    goldRing.position.set(0, L.baseTopY + 0.011 * S, L.trayZ + 0.004 * S);
    ringGeo.dispose();
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0));
    const ringGem = makeMesh('pol_sample_gem', gemGeo, matGem);
    ringGem.position.set(0, L.baseTopY + 0.016 * S, L.trayZ - 0.014 * S);
    gemGeo.dispose();
    animGroup.add(goldRing, ringGem);

    // --- 3. Pedestal Neck & Ribbed Electric Motor Housing ---
    const pedestal = markNamedPart(makeMesh(
        'pol_motor_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.022 * S, 2, 2.4, 0.86)),
        matBody
    ));
    pedestal.position.set(0, L.baseTopY + L.pedestalH * 0.5 - 0.010 * S, L.axleZ);
    animGroup.add(pedestal);

    const halfMotor = L.motorLen * 0.5;
    const motorGeo = makeLatheProfile([
        [0, -halfMotor],
        [L.rMotor * 0.72, -halfMotor],
        [L.rMotor * 0.96, -halfMotor + 0.032 * S],
        [L.rMotor, -halfMotor + 0.068 * S],
        [L.rMotor, halfMotor - 0.068 * S],
        [L.rMotor * 0.96, halfMotor - 0.032 * S],
        [L.rMotor * 0.72, halfMotor],
        [0, halfMotor]
    ], 24);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorHousing = markNamedPart(makeMesh('pol_motor_housing', motorGeo, matBody));
    motorHousing.position.set(0, L.axleY, L.axleZ);
    animGroup.add(motorHousing);

    const finGeo = makeLatheProfile([
        [0, -0.007 * S], [L.rMotor + 0.015 * S, -0.007 * S], [L.rMotor + 0.015 * S, 0.007 * S], [0, 0.007 * S]
    ], 24);
    finGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const fx = (-0.096 + i * 0.048) * S;
        const fin = makeMesh(`pol_motor_fin_${i + 1}`, finGeo, matIron);
        fin.position.set(fx, L.axleY, L.axleZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 0.70, 0], [L.rMotor * 0.58, 0.028 * S], [L.rSpindle * 1.9, 0.042 * S], [0, 0.042 * S]
    ], 18);
    for (const sgn of [-1, 1]) {
        const bell = makeMesh(`pol_end_bell_${sgn > 0 ? 'l' : 'r'}`, bellGeo, matIron);
        bell.rotation.z = -sgn * Math.PI * 0.5;
        bell.position.set(sgn * (halfMotor - 0.006 * S), L.axleY, L.axleZ);
        animGroup.add(bell);
    }
    bellGeo.dispose();

    // Top brass lifting eye-bolt for top_down silhouette
    const eyeCollar = makeMesh('pol_lift_collar', makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.022 * S, 0.020 * S], [0, 0.020 * S]
    ], 10), matBrass);
    eyeCollar.position.set(0.055 * S, L.axleY + L.rMotor - 0.006 * S, L.axleZ);
    const eyeRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 16);
    const eyeRing = makeMesh('pol_lift_eye', eyeRingGeo, matBrass);
    eyeRing.position.set(0.055 * S, L.axleY + L.rMotor + 0.028 * S, L.axleZ);
    eyeRingGeo.dispose();
    animGroup.add(eyeCollar, eyeRing);

    // Rear terminal junction box & manufacturer spec plate (back_34 detail)
    const rearBox = markNamedPart(makeMesh(
        'pol_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.125 * S, 0.068 * S, 0.012 * S, 2, 2.4)),
        matIron
    ));
    rearBox.position.set(0, L.axleY - 0.012 * S, L.axleZ - L.rMotor - 0.016 * S);
    animGroup.add(rearBox);

    mountSurfaceDecal('pol_spec_plate_decal', rearBox, matSpecPlate, [0.155 * S, 0.078 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const glandGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.015 * S, 0.024 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    glandGeo.rotateX(-Math.PI * 0.5);
    const cordGland = makeMesh('pol_cord_gland', glandGeo, matRubber);
    cordGland.position.set(-0.062 * S, L.baseTopY + 0.042 * S, -L.baseD * 0.5 + 0.006 * S);
    glandGeo.dispose();
    animGroup.add(cordGland);

    // --- 4. Front Control Console, Analog RPM Gauge, Dial & Pilot LED ---
    const consoleBox = markNamedPart(makeMesh(
        'pol_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.118 * S, 0.098 * S, 0.016 * S, 2, 2.4)),
        matIron
    ));
    consoleBox.position.set(0, L.consoleY, L.consoleZ);
    animGroup.add(consoleBox);

    const consoleFrontZ = L.consoleZ + 0.049 * S;
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.88, 0.026 * S], [0, 0.026 * S]
    ], 20);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('pol_rpm_gauge_housing', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.056 * S, L.consoleY + 0.004 * S, consoleFrontZ - 0.008 * S);
    animGroup.add(gaugeBody);

    mountSurfaceDecal('pol_rpm_gauge_decal', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const knobGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.019 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    knobGeo.rotateX(Math.PI * 0.5);
    const speedDial = markNamedPart(makeMesh('pol_speed_dial', knobGeo, matBrass));
    speedDial.position.set(0.036 * S, L.consoleY - 0.012 * S, consoleFrontZ - 0.004 * S);
    knobGeo.dispose();
    animGroup.add(speedDial);

    const rockerSwitch = makeMesh('pol_power_switch', makeRoundedBox(0.024 * S, 0.034 * S, 0.022 * S, 0.005 * S, 1, 2.4), matSwitchRed);
    rockerSwitch.position.set(0.086 * S, L.consoleY - 0.012 * S, consoleFrontZ + 0.002 * S);
    rockerSwitch.rotation.x = -0.18;
    const ledBezel = makeMesh('pol_led_bezel', makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.011 * S, 0.010 * S], [0, 0.010 * S]
    ], 10).rotateX(Math.PI * 0.5), matBrass);
    ledBezel.position.set(0.062 * S, L.consoleY + 0.032 * S, consoleFrontZ - 0.002 * S);
    const pilotLed = makeMesh('pol_status_led', new THREE.SphereGeometry(0.0095 * S, 10, 8), matLed, false);
    pilotLed.position.set(0.062 * S, L.consoleY + 0.032 * S, consoleFrontZ + 0.008 * S);
    animGroup.add(rockerSwitch, ledBezel, pilotLed);

    // --- 5. Concentric Rotary Spindle & Dual Buffing Wheels (`rotor_pivot`) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleHalfSpan = L.spindleSpanX + 0.088 * S;
    const spindleShaftGeo = makeLatheProfile([
        [0, -spindleHalfSpan],
        [L.rSpindle * 0.42, -spindleHalfSpan],
        [L.rSpindle, -L.spindleSpanX - 0.044 * S],
        [L.rSpindle, L.spindleSpanX + 0.044 * S],
        [L.rSpindle * 0.42, spindleHalfSpan],
        [0, spindleHalfSpan]
    ], 16);
    spindleShaftGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pol_spindle_shaft', spindleShaftGeo, matSpindleSteel)));
    spindleShaftGeo.dispose();

    // Left (+X) Stitched Cotton Muslin Buffing Wheel
    const cHalf = L.cottonThick * 0.5;
    const cottonGeo = makeLatheProfile([
        [0, -cHalf],
        [L.rWheel * 0.86, -cHalf],
        [L.rWheel, -cHalf * 0.72],
        [L.rWheel * 0.98, -cHalf * 0.25],
        [L.rWheel, 0],
        [L.rWheel * 0.98, cHalf * 0.25],
        [L.rWheel, cHalf * 0.72],
        [L.rWheel * 0.86, cHalf],
        [0, cHalf]
    ], 28);
    cottonGeo.rotateZ(-Math.PI * 0.5);
    const cottonWheel = markNamedPart(makeMesh('pol_wheel_cotton_l', cottonGeo, matBuffCotton));
    cottonWheel.position.set(L.spindleSpanX, 0, 0);
    rotorPivot.add(cottonWheel);
    cottonGeo.dispose();

    // Right (-X) Dense Yellow Felt Polishing Wheel
    const fHalf = L.feltThick * 0.5;
    const feltGeo = makeLatheProfile([
        [0, -fHalf],
        [L.rWheel * 0.90, -fHalf],
        [L.rWheel * 0.97, -fHalf * 0.78],
        [L.rWheel * 0.97, fHalf * 0.78],
        [L.rWheel * 0.90, fHalf],
        [0, fHalf]
    ], 28);
    feltGeo.rotateZ(-Math.PI * 0.5);
    const feltWheel = markNamedPart(makeMesh('pol_wheel_felt_r', feltGeo, matBuffFelt));
    feltWheel.position.set(-L.spindleSpanX, 0, 0);
    rotorPivot.add(feltWheel);
    feltGeo.dispose();

    // Leather hubs, brass clamping flanges & hex arbor nuts on both sides
    const hubGeo = makeLatheProfile([
        [0, -0.040 * S], [L.rFlange * 1.24, -0.040 * S], [L.rFlange * 1.24, 0.040 * S], [0, 0.040 * S]
    ], 18);
    hubGeo.rotateZ(-Math.PI * 0.5);
    const flangeGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rFlange, -0.008 * S], [L.rFlange * 0.88, 0.008 * S], [0, 0.008 * S]
    ], 18);
    flangeGeo.rotateZ(-Math.PI * 0.5);
    const nutGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rSpindle * 1.55, -0.012 * S], [L.rSpindle * 1.55, 0.012 * S], [0, 0.012 * S]
    ], 6);
    nutGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wHalf = sgn > 0 ? cHalf : fHalf;
        const hub = makeMesh(`pol_wheel_hub_${tag}`, hubGeo, matLeatherHub);
        hub.position.set(sgn * L.spindleSpanX, 0, 0);
        const flIn = makeMesh(`pol_flange_in_${tag}`, flangeGeo, matSpindleBrass);
        flIn.position.set(sgn * (L.spindleSpanX - wHalf - 0.007 * S), 0, 0);
        const flOut = makeMesh(`pol_flange_out_${tag}`, flangeGeo, matSpindleBrass);
        flOut.position.set(sgn * (L.spindleSpanX + wHalf + 0.007 * S), 0, 0);
        const nut = makeMesh(`pol_arbor_nut_${tag}`, nutGeo, matSpindleBrass);
        nut.position.set(sgn * (L.spindleSpanX + wHalf + 0.025 * S), 0, 0);
        rotorPivot.add(hub, flIn, flOut, nut);
    }
    hubGeo.dispose();
    flangeGeo.dispose();
    nutGeo.dispose();

    // --- 6. Optional Dual Dust Collector Hoods, Rear Exhaust Manifold & Acrylic Shields ---
    const hoodArcPts = [];
    const segArc = 14;
    const aStart = (74 * Math.PI) / 180;
    const aEnd = (254 * Math.PI) / 180;
    for (let i = 0; i <= segArc; i++) {
        const a = aStart + (i / segArc) * (aEnd - aStart);
        hoodArcPts.push([Math.cos(a) * L.rHoodOuter, Math.sin(a) * L.rHoodOuter]);
    }
    for (let i = segArc; i >= 0; i--) {
        const a = aStart + (i / segArc) * (aEnd - aStart);
        hoodArcPts.push([Math.cos(a) * L.rHoodInner, Math.sin(a) * L.rHoodInner]);
    }

    let portAPos = [-0.14 * S, L.baseTopY + 0.055 * S, -L.baseD * 0.5 - 0.036 * S];
    let portBPos = [0.14 * S, L.baseTopY + 0.055 * S, -L.baseD * 0.5 - 0.036 * S];

    if (hasDustHood) {
        const hoodShellGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(hoodArcPts, L.hoodWidth, 0.005 * S, { axis: 'x', bevelSegments: 1 })
        );
        const shieldGeo = makeRoundedBox(L.hoodWidth * 0.88, 0.092 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const hingeGeo = makeRoundedBox(L.hoodWidth * 0.62, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);

        const exhaustPortY = L.baseTopY + 0.088 * S;
        const exhaustPortZ = -L.baseD * 0.5 - 0.052 * S;
        portAPos = [-0.14 * S, exhaustPortY, exhaustPortZ];
        portBPos = [0.14 * S, exhaustPortY, exhaustPortZ];

        const manifoldBar = markNamedPart(makeMesh(
            'pol_exhaust_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.095 * S, 0.072 * S, 0.012 * S, 2, 2.4)),
            matIron
        ));
        manifoldBar.position.set(0, exhaustPortY, -L.baseD * 0.5 - 0.006 * S);
        animGroup.add(manifoldBar);

        const portCollarGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.038 * S, 0.014 * S], [0.030 * S, 0.014 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]
        ], 14);
        portCollarGeo.rotateX(-Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hx = sgn * L.spindleSpanX;
            const hood = markNamedPart(makeMesh(`pol_dust_hood_${tag}`, hoodShellGeo, matHood));
            hood.position.set(hx, L.axleY, L.axleZ);
            animGroup.add(hood);

            // Rigid support strut anchoring hood bottom-rear to base plinth
            makeStrutBetween(
                `pol_hood_strut_${tag}`,
                [sgn * (L.baseW * 0.38), L.baseTopY - 0.005 * S, L.axleZ - 0.09 * S],
                [hx, L.axleY - L.rHoodOuter * 0.86, L.axleZ - L.rHoodOuter * 0.34],
                0.016 * S,
                matIron,
                { embed: 0.018 * S, parent: animGroup }
            );

            // Swept dust suction duct from hood rear into exhaust manifold
            const ductPts = [
                [hx, L.axleY - 0.018 * S, L.axleZ - L.rHoodOuter + 0.012 * S],
                [hx * 0.84, L.axleY - 0.075 * S, L.axleZ - L.rHoodOuter - 0.032 * S],
                [sgn * 0.17 * S, exhaustPortY + 0.022 * S, -L.baseD * 0.5 - 0.012 * S],
                [sgn * 0.14 * S, exhaustPortY, -L.baseD * 0.5 + 0.008 * S]
            ];
            const duct = makeMesh(`pol_dust_duct_${tag}`, makeTaperedTube(ductPts, [0.036 * S, 0.034 * S, 0.032 * S, 0.030 * S], 14, 12), matHood);
            animGroup.add(duct);

            const portCollar = makeMesh(`pol_exhaust_port_${tag}`, portCollarGeo, matBrass);
            portCollar.position.set(sgn * 0.14 * S, exhaustPortY, -L.baseD * 0.5 - 0.012 * S);
            animGroup.add(portCollar);

            // Hinged clear acrylic safety eye shield at top lip of hood
            const lipY = L.axleY + Math.sin(aStart) * L.rHoodOuter;
            const lipZ = L.axleZ + Math.cos(aStart) * L.rHoodOuter;
            const hinge = makeMesh(`pol_shield_hinge_${tag}`, hingeGeo, matBrass);
            hinge.position.set(hx, lipY + 0.004 * S, lipZ);
            const shield = makeMesh(`pol_eye_shield_${tag}`, shieldGeo, matGlass, false);
            shield.position.set(hx, lipY + 0.022 * S, lipZ + 0.044 * S);
            shield.rotation.x = 0.82;
            animGroup.add(hinge, shield);
        }
        hoodShellGeo.dispose();
        shieldGeo.dispose();
        hingeGeo.dispose();
        portCollarGeo.dispose();
    } else {
        const rearPortGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
        ], 12);
        rearPortGeo.rotateX(-Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const p = makeMesh(`pol_rear_aux_port_${sgn > 0 ? 'l' : 'r'}`, rearPortGeo, matBrass);
            p.position.set(sgn * 0.14 * S, L.baseTopY + 0.055 * S, -L.baseD * 0.5 + 0.004 * S);
            animGroup.add(p);
        }
        rearPortGeo.dispose();
    }

    // --- 7. Optional Articulated Gooseneck Jeweler's Work Lamp (Asymmetric Hero Accent) ---
    if (hasWorkLamp) {
        const lampBaseX = -0.088 * S;
        const lampBaseY = L.axleY + L.rMotor * 0.84;
        const lampBaseZ = L.axleZ - 0.022 * S;

        const lampMount = makeMesh('pol_lamp_mount', makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
        ], 12), matBrass);
        lampMount.position.set(lampBaseX, lampBaseY - 0.008 * S, lampBaseZ);
        animGroup.add(lampMount);

        const neckPts = [
            [lampBaseX, lampBaseY + 0.012 * S, lampBaseZ],
            [lampBaseX - 0.048 * S, lampBaseY + 0.135 * S, lampBaseZ - 0.028 * S],
            [lampBaseX + 0.018 * S, lampBaseY + 0.215 * S, lampBaseZ + 0.115 * S],
            [lampBaseX + 0.048 * S, lampBaseY + 0.175 * S, lampBaseZ + 0.205 * S]
        ];
        const lampNeck = markNamedPart(makeMesh('pol_lamp_gooseneck', makeTaperedTube(neckPts, 0.0105 * S, 18, 10), matIron));
        animGroup.add(lampNeck);

        const shadeGeo = makeLatheProfile([
            [0, 0.056 * S],
            [0.018 * S, 0.056 * S],
            [0.028 * S, 0.040 * S],
            [0.058 * S, 0.006 * S],
            [0.062 * S, 0],
            [0.054 * S, 0],
            [0.048 * S, 0.010 * S],
            [0, 0.014 * S]
        ], 18);
        const lampShade = markNamedPart(makeMesh('pol_lamp_shade', shadeGeo, matBody));
        lampShade.position.set(lampBaseX + 0.048 * S, lampBaseY + 0.175 * S, lampBaseZ + 0.205 * S);
        lampShade.rotation.set(0.32, 0, -0.14);
        const lampLens = makeMesh('pol_lamp_lens', new THREE.SphereGeometry(0.034 * S, 12, 8), matLampLens, false);
        lampLens.scale.set(1, 0.55, 1);
        lampLens.position.set(0, 0.008 * S, 0);
        lampShade.add(lampLens);
        animGroup.add(lampShade);
        shadeGeo.dispose();
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, portAPos, [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, portBPos, [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, consoleBox, compoundTray], { name: 'col_polisher_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([motorHousing, rotorPivot], { name: 'col_polisher_spindle', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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