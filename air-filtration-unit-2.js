// Asset: air_filtration_unit | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: Z-axis intake impeller, pleated HEPA bay, Y-axis exhaust stack, side cyclonic canister, AQI telemetry

export const meta = {
    id: 'air_filtration_unit',
    name: 'Industrial Air Filtration Unit',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['air_filter', 'filtration', 'hvac', 'hepa', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'hazard_amber', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasTopExhaust: { type: 'boolean', group: 'structure', default: true },
        hasSideFilterBank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Teal Unit', values: { colorway: 'industrial_teal', accentColor: '', bladeCount: 6, hasTopExhaust: true, hasSideFilterBank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cleanroom Core', values: { colorway: 'cleanroom_white', accentColor: '', bladeCount: 4, hasTopExhaust: false, hasSideFilterBank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Scrubber', values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 8, hasTopExhaust: true, hasSideFilterBank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Filtration', values: { colorway: 'industrial_teal', accentColor: '#00E5FF', bladeCount: 6, hasTopExhaust: true, hasSideFilterBank: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Side-Bank Low Stack', values: { colorway: 'hazard_amber', accentColor: '#3FB950', bladeCount: 8, hasTopExhaust: false, hasSideFilterBank: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['industrial_exhaust_duct', 'pressure_manifold_valve', 'factory_generator_core', 'cleanroom_airlock_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'hazard_amber', 'cleanroom_white'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasTopExhaust = options.hasTopExhaust !== undefined ? Boolean(options.hasTopExhaust) : true;
    const hasSideFilterBank = options.hasSideFilterBank !== undefined ? Boolean(options.hasSideFilterBank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasTopExhaust, hasSideFilterBank, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_teal: { body: '#2E6F78', frame: '#3A414A', rotor: '#D4A24C', steel: '#B8C4D0', base: '#252932', filter: '#EFE8D8', glow: '#00E5FF' },
        hazard_amber: { body: '#D48A2C', frame: '#323842', rotor: '#B8C4D0', steel: '#C8D2DC', base: '#20242C', filter: '#E8DFCF', glow: '#FF9E2C' },
        cleanroom_white: { body: '#DCE4EC', frame: '#4A5462', rotor: '#2F6FD6', steel: '#B8C4D0', base: '#2B313B', filter: '#F5F7FA', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 1.04 * S,
        bodyW: 1.08 * S,
        bodyH: 1.18 * S,
        bodyD: 0.82 * S,
        bodyCenterY: (0.16 + 0.575) * S,
        bodyTopY: (0.16 + 1.165) * S,
        fanY: (0.16 + 0.72) * S,
        rFanShroud: 0.33 * S,
        rFanBlade: 0.255 * S,
        rCanister: 0.16 * S,
        rExhaust: 0.23 * S,
        bladeCount,
        hasTopExhaust,
        hasSideFilterBank
    });

    const matBody = makeMat('mat_afu_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_afu_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matSteel = makeMat('mat_afu_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorZ = makeMat('mat_afu_rotor_z', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotorY = makeMat('mat_afu_rotor_y', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_afu_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFilter = makeMat('mat_afu_filter', 'cloth_accent', {
        color: pal.filter, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_afu_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_afu_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_afu_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('HEPA H14', 28, 56, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('AQI 012  OK', 28, 96, w - 56);
        for (let b = 0; b < 7; b++) {
            const barH = 22 + b * 10;
            ctx2d.fillStyle = b < 5 ? '#3FB950' : glowHex;
            ctx2d.fillRect(28 + b * 44, h - 26 - barH, 30, barH);
        }
    }, {
        width: 384, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_afu_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 18, h);
            ctx2d.lineTo(i + 48, 0);
            ctx2d.lineTo(i + 30, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(76, 18, w - 152, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AIR INTAKE', w * 0.5, h * 0.62, w - 168);
    }, { width: 384, height: 96, transparent: false, roughness: 0.65 });

    const matGauge = makeCanvasDecal('mat_afu_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.6);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_afu_body) matByName.mat_afu_body.color.set(p.body);
        if (matByName.mat_afu_frame) matByName.mat_afu_frame.color.set(p.frame);
        if (matByName.mat_afu_rotor_z) matByName.mat_afu_rotor_z.color.set(p.rotor);
        if (matByName.mat_afu_steel) matByName.mat_afu_steel.color.set(p.steel);
        if (matByName.mat_afu_base) matByName.mat_afu_base.color.set(p.base);
        if (matByName.mat_afu_filter) matByName.mat_afu_filter.color.set(p.filter);
        if (matByName.mat_afu_beacon) {
            matByName.mat_afu_beacon.color.set(g);
            setDayEmissive(matByName.mat_afu_beacon, g, 0.30);
            setNightEmissive(matByName.mat_afu_beacon, g, 1.55);
        }
        if (matByName.mat_afu_screen) {
            setDayEmissive(matByName.mat_afu_screen, g, 0.25);
            setNightEmissive(matByName.mat_afu_screen, g, 1.20);
        }
        if (matByName.mat_afu_gauge) {
            setDayEmissive(matByName.mat_afu_gauge, g, 0.20);
            setNightEmissive(matByName.mat_afu_gauge, g, 1.10);
        }
    });

    // Primary Base Plinth & Anti-Vibration Isolation Feet
    const baseSlab = markNamedPart(makeMesh('afu_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    baseSlab.position.set(0, L.baseH * 0.5 + 0.025 * S, 0);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`afu_iso_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.40), 0.0225 * S, sz * (L.baseD * 0.38));
            animGroup.add(foot);
            const bolt = makeMesh(`afu_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.036 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    mountSurfaceDecal('afu_hazard_strip', baseSlab, matHazard, [0.76 * S, 0.095 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Main Filtration Cabinet & Stepped Crown Cap
    const cabinet = markNamedPart(makeMesh(
        'afu_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.05 * S, 2, 2.55)),
        matBody
    ));
    cabinet.position.set(0, L.bodyCenterY + 0.025 * S, 0);
    animGroup.add(cabinet);

    const crownCap = markNamedPart(makeMesh(
        'afu_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.08 * S, 0.075 * S, L.bodyD - 0.08 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    crownCap.position.set(0, L.bodyTopY + 0.052 * S, 0);
    animGroup.add(crownCap);

    // Front Hero Intake Bell-Mouth Shroud & Dark Plenum
    const frontZ = L.bodyD * 0.5;
    const shroudGeo = makeLatheProfile([
        [L.rFanShroud * 0.86, 0],
        [L.rFanShroud * 1.08, 0],
        [L.rFanShroud * 1.08, 0.045 * S],
        [L.rFanShroud * 0.98, 0.125 * S],
        [L.rFanShroud * 0.86, 0.125 * S],
        [L.rFanShroud * 0.86, 0]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const intakeShroud = markNamedPart(makeMesh('afu_intake_shroud', shroudGeo, matFrame));
    intakeShroud.position.set(0, L.fanY + 0.025 * S, frontZ - 0.015 * S);
    animGroup.add(intakeShroud);
    shroudGeo.dispose();

    const plenumGeo = makeLatheProfile([
        [0, 0], [L.rFanShroud * 0.85, 0], [L.rFanShroud * 0.85, 0.03 * S], [0, 0.03 * S]
    ], 20);
    plenumGeo.rotateX(Math.PI * 0.5);
    const intakePlenum = makeMesh('afu_intake_plenum', plenumGeo, matBase);
    intakePlenum.position.set(0, L.fanY + 0.025 * S, frontZ - 0.01 * S);
    animGroup.add(intakePlenum);
    plenumGeo.dispose();

    // Concentric Z-Axis Rotating Intake Impeller (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY + 0.025 * S, frontZ + 0.052 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const noseGeo = makeLatheProfile([
        [0, -0.035 * S], [0.095 * S, -0.035 * S], [0.095 * S, 0.015 * S], [0.068 * S, 0.055 * S], [0, 0.068 * S]
    ], 16);
    noseGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('afu_impeller_hub', noseGeo, matSteel)));
    noseGeo.dispose();

    const bladeGeo = makeRoundedBox(0.088 * S, L.rFanBlade - 0.055 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`afu_blade_arm_${i + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`afu_impeller_blade_${i + 1}`, bladeGeo, matRotorZ);
        blade.position.set(0, 0.065 * S + (L.rFanBlade - 0.055 * S) * 0.45, 0);
        blade.rotation.y = 0.46;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Protective Front Fan Safety Grille (strictly outside rotor sweep)
    const grilleRingGeo = new THREE.TorusGeometry(L.rFanShroud * 0.90, 0.014 * S, 8, 24);
    const grilleRing = makeMesh('afu_grille_ring', grilleRingGeo, matSteel);
    grilleRing.position.set(0, L.fanY + 0.025 * S, frontZ + 0.115 * S);
    animGroup.add(grilleRing);
    grilleRingGeo.dispose();

    const innerGrilleGeo = new THREE.TorusGeometry(L.rFanShroud * 0.48, 0.010 * S, 8, 18);
    const innerGrille = makeMesh('afu_grille_inner_ring', innerGrilleGeo, matSteel);
    innerGrille.position.set(0, L.fanY + 0.025 * S, frontZ + 0.122 * S);
    animGroup.add(innerGrille);
    innerGrilleGeo.dispose();

    const strutBarGeo = makeRoundedBox(L.rFanShroud * 1.82, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    for (let g = 0; g < 2; g++) {
        const bar = makeMesh(`afu_grille_bar_${g + 1}`, strutBarGeo, matSteel);
        bar.position.set(0, L.fanY + 0.025 * S, frontZ + 0.118 * S);
        bar.rotation.z = g * Math.PI * 0.5 + Math.PI * 0.25;
        animGroup.add(bar);
    }
    strutBarGeo.dispose();

    // Lower Front Recessed HEPA Filter Cartridge Bay
    const filterBay = markNamedPart(makeMesh(
        'afu_hepa_bay',
        makeRecessedPanel(0.76 * S, 0.25 * S, 0.075 * S, 0.038 * S, 0.048 * S, 0.012 * S),
        matFrame
    ));
    filterBay.position.set(0, L.baseH + 0.21 * S, frontZ + 0.015 * S);
    animGroup.add(filterBay);

    const pleatGeo = makeRoundedBox(0.65 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.4);
    for (let p = 0; p < 5; p++) {
        const pleat = makeMesh(`afu_hepa_pleat_${p + 1}`, pleatGeo, matFilter);
        pleat.position.set(0, L.baseH + 0.145 * S + p * 0.032 * S, frontZ + 0.022 * S);
        animGroup.add(pleat);
    }
    pleatGeo.dispose();

    const handleBar = makeMesh('afu_drawer_handle', makeRoundedBox(0.24 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.5), matSteel);
    handleBar.position.set(0, L.baseH + 0.21 * S, frontZ + 0.068 * S);
    animGroup.add(handleBar);

    // Asymmetric Top-Left Telemetry Console + Status Beacon on Top-Right
    const consoleBox = markNamedPart(makeMesh(
        'afu_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.08 * S, 0.018 * S, 2, 2.5)),
        matFrame
    ));
    consoleBox.position.set(-0.33 * S, L.bodyTopY - 0.13 * S, frontZ + 0.022 * S);
    animGroup.add(consoleBox);

    mountSurfaceDecal('afu_aqi_display', consoleBox, matScreen, [0.25 * S, 0.145 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const screenGlass = makeMesh('afu_screen_glass', makeRoundedBox(0.26 * S, 0.155 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(-0.33 * S, L.bodyTopY - 0.13 * S, frontZ + 0.068 * S);
    animGroup.add(screenGlass);

    const beaconBase = makeMesh(
        'afu_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.042 * S], [0.056 * S, 0.062 * S], [0, 0.062 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0.36 * S, L.bodyTopY + 0.075 * S, 0.18 * S);
    const beaconDome = makeMesh('afu_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.36 * S, L.bodyTopY + 0.148 * S, 0.18 * S);
    const beaconCageGeo = new THREE.TorusGeometry(0.070 * S, 0.009 * S, 6, 16);
    beaconCageGeo.rotateX(Math.PI * 0.5);
    const beaconCage = makeMesh('afu_beacon_guard', beaconCageGeo, matSteel);
    beaconCage.position.set(0.36 * S, L.bodyTopY + 0.155 * S, 0.18 * S);
    animGroup.add(beaconBase, beaconDome, beaconCage);
    beaconCageGeo.dispose();

    // Left (+X) & Rear (-Z) Flanged Pipe Ports
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.155 * S, 0], [0.155 * S, 0.038 * S],
        [0.120 * S, 0.038 * S], [0.120 * S, 0.165 * S], [0.085 * S, 0.165 * S], [0.085 * S, 0]
    ], 16);
    const leftPort = markNamedPart(makeMesh('afu_pipe_port_left', flangeGeo, matFrame));
    leftPort.rotation.z = -Math.PI * 0.5;
    leftPort.position.set(L.bodyW * 0.5 - 0.01 * S, L.baseH + 0.54 * S, -0.04 * S);
    animGroup.add(leftPort);

    const rearPort = markNamedPart(makeMesh('afu_pipe_port_rear', flangeGeo, matFrame));
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(-0.20 * S, L.baseH + 0.44 * S, -frontZ + 0.01 * S);
    animGroup.add(rearPort);
    flangeGeo.dispose();

    // Back-3/4 Polish: Rear Maintenance Hatch, Heatsink Fins & Power Conduit
    const rearHatch = markNamedPart(makeMesh(
        'afu_rear_hatch',
        makeRoundedBox(0.46 * S, 0.54 * S, 0.045 * S, 0.015 * S, 1, 2.5),
        matFrame
    ));
    rearHatch.position.set(0.22 * S, L.baseH + 0.46 * S, -frontZ - 0.012 * S);
    animGroup.add(rearHatch);

    const rearHandle = makeMesh('afu_rear_latch', makeRoundedBox(0.036 * S, 0.14 * S, 0.035 * S, 0.008 * S, 1, 2.5), matSteel);
    rearHandle.position.set(0.05 * S, L.baseH + 0.46 * S, -frontZ - 0.040 * S);
    animGroup.add(rearHandle);

    const rearFinGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.065 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`afu_rear_heatsink_${f + 1}`, rearFinGeo, matFrame);
        fin.position.set(-0.22 * S, L.baseH + 0.78 * S + f * 0.085 * S, -frontZ - 0.022 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const powerBox = makeMesh('afu_power_junction', makeRoundedBox(0.16 * S, 0.18 * S, 0.09 * S, 0.014 * S, 1, 2.5), matSteel);
    powerBox.position.set(0.34 * S, L.baseH + 0.88 * S, -frontZ - 0.035 * S);
    animGroup.add(powerBox);

    const cableGeo = makeTaperedTube([
        [0.34 * S, L.baseH + 0.80 * S, -frontZ - 0.04 * S],
        [0.42 * S, L.baseH + 0.52 * S, -frontZ - 0.09 * S],
        [0.44 * S, L.baseH + 0.22 * S, -frontZ - 0.08 * S],
        [0.40 * S, L.baseH + 0.02 * S, -frontZ - 0.02 * S]
    ], 0.024 * S, 14, 8);
    animGroup.add(makeMesh('afu_power_conduit', cableGeo, matBase));
    cableGeo.dispose();

    // Structure Knob 1: Top Cyclonic Exhaust Stack OR Low-Profile Louvered Vent
    let exhaustGroup = null;
    if (L.hasTopExhaust) {
        exhaustGroup = makeGroup('afu_top_exhaust_asm');
        animGroup.add(exhaustGroup);

        const stackGeo = makeLatheProfile([
            [0, 0], [L.rExhaust * 1.18, 0], [L.rExhaust * 1.18, 0.05 * S],
            [L.rExhaust * 0.96, 0.10 * S], [L.rExhaust * 0.96, 0.34 * S],
            [L.rExhaust * 1.06, 0.37 * S], [0, 0.37 * S]
        ], 20);
        const exhaustStack = markNamedPart(makeMesh('afu_exhaust_stack', stackGeo, matFrame));
        exhaustStack.position.set(-0.06 * S, L.bodyTopY + 0.075 * S, -0.04 * S);
        exhaustGroup.add(exhaustStack);
        stackGeo.dispose();

        // Secondary Y-axis exhaust damper rotor (radial_y AO)
        const topRotorPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', exhaustGroup, [-0.06 * S, L.bodyTopY + 0.455 * S, -0.04 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const topHubGeo = makeLatheProfile([[0, -0.03 * S], [0.065 * S, -0.03 * S], [0.065 * S, 0.035 * S], [0, 0.048 * S]], 12);
        topRotorPivot.add(makeMesh('afu_exhaust_hub', topHubGeo, matSteel));
        topHubGeo.dispose();

        const topFinGeo = makeRoundedBox(L.rExhaust * 0.85, 0.018 * S, 0.055 * S, 0.005 * S, 1, 2.4);
        for (let t = 0; t < 4; t++) {
            const ang = (t / 4) * Math.PI * 2;
            const arm = makeGroup(`afu_exhaust_vane_arm_${t + 1}`);
            arm.rotation.y = ang;
            const vane = makeMesh(`afu_exhaust_vane_${t + 1}`, topFinGeo, matRotorY);
            vane.position.set(L.rExhaust * 0.44, 0, 0);
            vane.rotation.x = 0.42;
            arm.add(vane);
            topRotorPivot.add(arm);
        }
        topFinGeo.dispose();

        // Standoffs & Weather Rain Cap above exhaust stack
        const capY = L.bodyTopY + 0.56 * S;
        for (let s = 0; s < 4; s++) {
            const a = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sx = -0.06 * S + Math.cos(a) * (L.rExhaust * 0.92);
            const sz = -0.04 * S + Math.sin(a) * (L.rExhaust * 0.92);
            makeStrutBetween(
                `afu_cap_post_${s + 1}`,
                [sx, L.bodyTopY + 0.43 * S, sz],
                [sx, capY + 0.02 * S, sz],
                0.015 * S, matSteel, { embed: 0.018 * S, parent: exhaustGroup }
            );
        }

        const rainCapGeo = makeLatheProfile([
            [0, 0], [L.rExhaust * 1.24, 0], [L.rExhaust * 1.22, 0.035 * S],
            [L.rExhaust * 0.42, 0.115 * S], [0, 0.13 * S]
        ], 20);
        const rainCap = markNamedPart(makeMesh('afu_exhaust_raincap', rainCapGeo, matBody));
        rainCap.position.set(-0.06 * S, capY, -0.04 * S);
        exhaustGroup.add(rainCap);
        rainCapGeo.dispose();
    } else {
        const ventFrame = markNamedPart(makeMesh(
            'afu_top_vent_frame',
            makeRecessedPanel(0.56 * S, 0.065 * S, 0.48 * S, 0.045 * S, 0.038 * S, 0.012 * S, { upAxis: '+y' }),
            matSteel
        ));
        ventFrame.position.set(-0.06 * S, L.bodyTopY + 0.105 * S, -0.04 * S);
        animGroup.add(ventFrame);

        const louverGeo = makeRoundedBox(0.45 * S, 0.016 * S, 0.065 * S, 0.005 * S, 1, 2.4);
        for (let v = 0; v < 4; v++) {
            const louver = makeMesh(`afu_top_louver_${v + 1}`, louverGeo, matFrame);
            louver.position.set(-0.06 * S, L.bodyTopY + 0.115 * S, -0.18 * S + v * 0.092 * S);
            louver.rotation.x = 0.28;
            animGroup.add(louver);
        }
        louverGeo.dispose();
    }

    // Structure Knob 2: Asymmetric Right-Side (-X) Cyclonic HEPA Pre-Filter Canister + Pressure Gauge
    let canisterGroup = null;
    if (L.hasSideFilterBank) {
        canisterGroup = makeGroup('afu_side_canister_asm');
        animGroup.add(canisterGroup);

        const canX = -L.bodyW * 0.5 - L.rCanister - 0.09 * S;
        const canZ = -0.02 * S;
        const canBotY = L.baseH + 0.14 * S;
        const canH = 0.78 * S;

        const canGeo = makeLatheProfile([
            [0, 0], [L.rCanister * 0.85, 0], [L.rCanister, 0.05 * S],
            [L.rCanister, canH - 0.06 * S], [L.rCanister * 1.08, canH - 0.04 * S],
            [L.rCanister * 1.08, canH], [0, canH]
        ], 18);
        const canister = markNamedPart(makeMesh('afu_hepa_canister', canGeo, matSteel));
        canister.position.set(canX, canBotY, canZ);
        canisterGroup.add(canister);
        canGeo.dispose();

        // Clamp bands & mounting struts to cabinet
        const bandGeo = new THREE.TorusGeometry(L.rCanister * 1.04, 0.016 * S, 8, 18);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const [idx, yFrac] of [0.24, 0.72].entries()) {
            const bandY = canBotY + canH * yFrac;
            const band = makeMesh(`afu_canister_band_${idx + 1}`, bandGeo, matFrame);
            band.position.set(canX, bandY, canZ);
            canisterGroup.add(band);
            makeStrutBetween(
                `afu_canister_brace_${idx + 1}`,
                [-L.bodyW * 0.5 + 0.02 * S, bandY, canZ],
                [canX + L.rCanister * 0.90, bandY, canZ],
                0.024 * S, matFrame, { embed: 0.02 * S, parent: canisterGroup }
            );
        }
        bandGeo.dispose();

        // Curved U-manifold pipe feeding top of canister into cabinet
        const pipeGeo = makeTaperedTube([
            [canX, canBotY + canH - 0.02 * S, canZ],
            [canX, canBotY + canH + 0.13 * S, canZ],
            [canX + 0.14 * S, canBotY + canH + 0.16 * S, canZ],
            [-L.bodyW * 0.5 + 0.04 * S, canBotY + canH + 0.08 * S, canZ]
        ], 0.042 * S, 14, 10);
        canisterGroup.add(makeMesh('afu_canister_manifold', pipeGeo, matFrame));
        pipeGeo.dispose();

        // Circular Pressure Gauge Dial on front of canister
        const dialBodyGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.082 * S, 0.055 * S], [0, 0.055 * S]
        ], 18);
        dialBodyGeo.rotateX(Math.PI * 0.5);
        const dialBody = markNamedPart(makeMesh('afu_pressure_dial', dialBodyGeo, matFrame));
        dialBody.position.set(canX, canBotY + canH * 0.54, canZ + L.rCanister - 0.015 * S);
        canisterGroup.add(dialBody);
        dialBodyGeo.dispose();

        mountSurfaceDecal('afu_pressure_gauge_face', dialBody, matGauge, [0.145 * S, 0.145 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: canisterGroup
        });
    }

    // Standard Pipe Port Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.bodyW * 0.5 + 0.155 * S, L.baseH + 0.54 * S, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.20 * S, L.baseH + 0.44 * S, -frontZ - 0.155 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, cabinet, crownCap], { name: 'col_afu_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (exhaustGroup) {
        addAutoCollider(exhaustGroup, { name: 'col_afu_exhaust', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }
    if (canisterGroup) {
        addAutoCollider(canisterGroup, { name: 'col_afu_canister', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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