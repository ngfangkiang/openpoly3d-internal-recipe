// Asset: mech_cooling_vent | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only

export const meta = {
    id: 'mech_cooling_vent',
    name: 'Mech Cooling Vent',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.05,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'exhaust_vent'],
    sceneTags: ['mech', 'cooling', 'vent', 'turbine', 'fan', 'factory', 'industrial', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mecha_slate', options: ['mecha_slate', 'hazard_amber', 'arctic_coolant'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        louverCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasCoolantManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mecha Slate 6-Blade',
            values: { colorway: 'mecha_slate', accentColor: '', bladeCount: 6, louverCount: 4, hasCoolantManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Aux Vent',
            values: { colorway: 'hazard_amber', accentColor: '', bladeCount: 4, louverCount: 3, hasCoolantManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic Exchanger',
            values: { colorway: 'arctic_coolant', accentColor: '', bladeCount: 8, louverCount: 5, hasCoolantManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Overdrive Thermal Vent',
            values: { colorway: 'mecha_slate', accentColor: '#00E5FF', bladeCount: 6, louverCount: 5, hasCoolantManifold: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Hazard Shroud Unit',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bladeCount: 5, louverCount: 4, hasCoolantManifold: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_hydraulic_gantry', 'factory_coolant_tank', 'industrial_exhaust_stack', 'mech_charging_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mecha_slate', 'hazard_amber', 'arctic_coolant'], 'mecha_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const louverCount = clampInt(options.louverCount, 3, 5, 4);
    const hasCoolantManifold = options.hasCoolantManifold !== undefined ? Boolean(options.hasCoolantManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, louverCount, hasCoolantManifold, nightMode, scale: S });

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
        mecha_slate: { armor: '#4B5563', frame: '#2E343E', rotor: '#B8C4D0', brass: '#D4A24C', base: '#242830', glow: '#00E5FF' },
        hazard_amber: { armor: '#C98A2C', frame: '#323842', rotor: '#C4CDD6', brass: '#E2B45A', base: '#22262E', glow: '#FF9E2C' },
        arctic_coolant: { armor: '#C8D6E5', frame: '#3A4656', rotor: '#8FA2B8', brass: '#5BA4CF', base: '#27303B', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.mecha_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.5,
        baseW: 1.46 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        houseW: 1.14 * S,
        houseH: 1.02 * S,
        houseD: 0.62 * S,
        houseCenterY: 0.16 * S + 0.50 * S,
        houseCenterZ: -0.06 * S,
        houseFrontZ: 0.25 * S,
        houseBackZ: -0.37 * S,
        houseTopY: 1.17 * S,
        shroudW: 0.90 * S,
        shroudH: 0.84 * S,
        shroudD: 0.24 * S,
        shroudBorder: 0.075 * S,
        shroudRecess: 0.18 * S,
        shroudZ: 0.33 * S,
        axleY: 0.67 * S,
        coreZ: 0.295 * S,
        rotorZ: 0.355 * S,
        louverZ: 0.438 * S,
        rFan: 0.315 * S,
        rHub: 0.095 * S,
        rCore: 0.255 * S,
        rPipe: 0.055 * S,
        rGauge: 0.095 * S,
        rValve: 0.145 * S,
        bladeCount,
        louverCount,
        hasCoolantManifold
    });

    const matArmor = makeMat('mat_vent_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_vent_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.54,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'metal'
    });
    const matRotor = makeMat('mat_vent_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_vent_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_vent_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_vent_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E2EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#94A3B8';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.28, h * 0.5 + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_vent_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - 44, 44);
            ctx2d.lineTo(x - 44, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXHAUST-04', w * 0.5, h * 0.66, w * 0.84);
        ctx2d.fillStyle = '#94A3B8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH THERMAL FLOW', w * 0.5, h * 0.88, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mecha_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_armor) matByName.mat_vent_armor.color.set(p.armor);
        if (matByName.mat_vent_frame) matByName.mat_vent_frame.color.set(p.frame);
        if (matByName.mat_vent_rotor) matByName.mat_vent_rotor.color.set(p.rotor);
        if (matByName.mat_vent_brass) matByName.mat_vent_brass.color.set(p.brass);
        if (matByName.mat_vent_base) matByName.mat_vent_base.color.set(p.base);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.35);
            setNightEmissive(matByName.mat_vent_glow, g, 1.65);
        }
        if (matByName.mat_vent_gauge_decal) {
            setDayEmissive(matByName.mat_vent_gauge_decal, g, 0.22);
            setNightEmissive(matByName.mat_vent_gauge_decal, g, 1.25);
        }
    });

    const baseGroup = makeGroup('vent_base_group');
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh(
        'vent_skid_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.24 * S, 0.06 * S, 0.22 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.028 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`vent_corner_pad_${tag}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.42), L.baseH + 0.015 * S, sz * (L.baseD * 0.39));
            baseGroup.add(foot);
            const bolt = makeMesh(`vent_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.042 * S, sz * (L.baseD * 0.39));
            baseGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const housingGroup = makeGroup('vent_housing_group');
    animGroup.add(housingGroup);

    const mainHousing = markNamedPart(makeMesh(
        'vent_main_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.045 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 })),
        matArmor
    ));
    mainHousing.position.set(0, L.houseCenterY, L.houseCenterZ);
    housingGroup.add(mainHousing);

    const shroudPanel = markNamedPart(makeMesh(
        'vent_front_shroud',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.shroudW, L.shroudH, L.shroudD, L.shroudBorder, L.shroudRecess, 0.014 * S, { face: '+z' })),
        matFrame
    ));
    shroudPanel.position.set(0, L.axleY, L.shroudZ);
    housingGroup.add(shroudPanel);

    const blastHood = markNamedPart(makeMesh(
        'vent_blast_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW + 0.08 * S, 0.11 * S, 0.32 * S, 0.022 * S, 2, 2.55)),
        matArmor
    ));
    blastHood.position.set(0, L.axleY + L.shroudH * 0.5 + 0.025 * S, L.shroudZ + 0.06 * S);
    blastHood.rotation.x = 0.14;
    housingGroup.add(blastHood);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.72 * S, 0.46 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`vent_side_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * (L.houseW * 0.5 + 0.02 * S), L.axleY, L.houseCenterZ + 0.02 * S);
        housingGroup.add(cheek);
    }
    cheekGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.122 * S, 0.042 * S], [0.122 * S, 0.18 * S],
        [0.142 * S, 0.18 * S], [0.142 * S, 0.215 * S], [0, 0.215 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`vent_coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.houseW * 0.5 + 0.055 * S), L.axleY - 0.10 * S, L.houseCenterZ);
        housingGroup.add(port);
    }
    flangeGeo.dispose();

    const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.78 * S, 0.12 * S, 0.010 * S, 1, 2.6));
    for (let i = 0; i < 6; i++) {
        const xOff = (-0.40 + i * 0.16) * S;
        const fin = makeMesh(`vent_rear_heatsink_fin_${i + 1}`, rearFinGeo, matFrame);
        fin.position.set(xOff, L.axleY + 0.02 * S, L.houseBackZ - 0.045 * S);
        housingGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearHatch = markNamedPart(makeMesh(
        'vent_rear_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.34 * S, 0.055 * S, 0.014 * S, 2, 2.5)),
        matArmor
    ));
    rearHatch.position.set(0, L.axleY - 0.18 * S, L.houseBackZ - 0.09 * S);
    housingGroup.add(rearHatch);

    const hatchHandle = makeMesh(
        'vent_rear_hatch_handle',
        makeRoundedBox(0.22 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5),
        matBrass
    );
    hatchHandle.position.set(0, L.axleY - 0.18 * S, L.houseBackZ - 0.125 * S);
    housingGroup.add(hatchHandle);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore, 0.018 * S, 8, 24);
    corePivot.add(markNamedPart(makeMesh('vent_thermal_core_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rHub, -0.055 * S], [L.rHub, 0.025 * S],
        [L.rHub * 0.62, 0.062 * S], [0, 0.072 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('vent_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.rFan - L.rHub * 0.65, 0.018 * S, 0.005 * S, 1, 2.5));
    for (let b = 0; b < L.bladeCount; b++) {
        const theta = (b / L.bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`vent_blade_mount_${b + 1}`);
        bladeHolder.rotation.z = theta;
        const blade = makeMesh(`vent_fan_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rHub * 0.72 + (L.rFan - L.rHub * 0.65) * 0.5, 0);
        blade.rotation.y = 0.44;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const guardRailGeo = makeRoundedBox(0.036 * S, L.shroudH - 0.12 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`vent_louver_rail_${sgn > 0 ? 'l' : 'r'}`, guardRailGeo, matArmor);
        rail.position.set(sgn * (L.shroudW * 0.5 - 0.055 * S), L.axleY, L.louverZ - 0.012 * S);
        housingGroup.add(rail);
    }
    guardRailGeo.dispose();

    const louverSpanY = L.shroudH - 0.24 * S;
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW - 0.12 * S, 0.028 * S, 0.062 * S, 0.007 * S, 1, 2.5));
    for (let k = 0; k < L.louverCount; k++) {
        const t = L.louverCount > 1 ? k / (L.louverCount - 1) - 0.5 : 0;
        const slat = makeMesh(`vent_exhaust_louver_${k + 1}`, louverGeo, matArmor);
        slat.position.set(0, L.axleY + t * louverSpanY, L.louverZ);
        slat.rotation.x = 0.34;
        housingGroup.add(slat);
    }
    louverGeo.dispose();

    const beaconBase = makeMesh(
        'vent_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0.38 * S, L.houseTopY - 0.015 * S, L.houseCenterZ + 0.08 * S);
    const beaconDome = markNamedPart(makeMesh('vent_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.38 * S, L.houseTopY + 0.058 * S, L.houseCenterZ + 0.08 * S);
    housingGroup.add(beaconBase, beaconDome);

    const gaugePedestal = makeMesh(
        'vent_gauge_pedestal',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.085 * S], [0, 0.085 * S]], 10),
        matFrame
    );
    gaugePedestal.position.set(-0.36 * S, L.houseTopY - 0.015 * S, L.houseCenterZ + 0.12 * S);
    housingGroup.add(gaugePedestal);

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.038 * S], [L.rGauge, -0.038 * S], [L.rGauge, 0.032 * S],
        [L.rGauge * 0.90, 0.038 * S], [0, 0.038 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('vent_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.36 * S, L.houseTopY + 0.135 * S, L.houseCenterZ + 0.12 * S);
    housingGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('vent_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: housingGroup
    });

    mountSurfaceDecal('vent_front_stencil', blastHood, matStencilDecal, [0.58 * S, 0.085 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: housingGroup
    });

    if (L.hasCoolantManifold) {
        const manifoldBlock = markNamedPart(makeMesh(
            'vent_coolant_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.15 * S, 0.28 * S, 0.028 * S, 2, 2.5)),
            matFrame
        ));
        manifoldBlock.position.set(0, L.houseTopY + 0.06 * S, L.houseCenterZ - 0.06 * S);
        housingGroup.add(manifoldBlock);

        const canisterGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.24 * S],
            [0.072 * S, 0.275 * S], [0, 0.275 * S]
        ], 14);
        const canister = markNamedPart(makeMesh('vent_expansion_canister', canisterGeo, matArmor));
        canister.position.set(-0.36 * S, L.houseTopY - 0.015 * S, L.houseCenterZ - 0.14 * S);
        housingGroup.add(canister);
        canisterGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pipeGeo = makeTaperedTube([
                [sgn * 0.20 * S, L.houseTopY + 0.07 * S, L.houseCenterZ - 0.06 * S],
                [sgn * 0.44 * S, L.houseTopY + 0.08 * S, L.houseCenterZ - 0.06 * S],
                [sgn * 0.56 * S, L.houseTopY - 0.04 * S, L.houseCenterZ - 0.04 * S],
                [sgn * 0.58 * S, L.axleY + 0.14 * S, L.houseCenterZ - 0.02 * S]
            ], L.rPipe, 14, 10);
            housingGroup.add(makeMesh(`vent_bypass_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
            pipeGeo.dispose();
        }

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.houseTopY + 0.21 * S, L.houseCenterZ - 0.06 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const valveStem = makeMesh('vent_valve_stem', makeLatheProfile([[0, -0.09 * S], [0.028 * S, -0.09 * S], [0.028 * S, 0.02 * S], [0, 0.02 * S]], 10), matFrame);
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 18);
        valveRimGeo.rotateX(Math.PI * 0.5);
        const valveRim = makeMesh('vent_valve_rim', valveRimGeo, matBrass);
        valveRimGeo.dispose();
        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('vent_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('vent_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.y = Math.PI * 0.5;
        spokeGeo.dispose();
        valvePivot.add(valveStem, valveRim, sp1, sp2);
    }

    addSocket('port_a', animGroup, [-(L.houseW * 0.5 + 0.27 * S), L.axleY - 0.10 * S, L.houseCenterZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.houseW * 0.5 + 0.27 * S, L.axleY - 0.10 * S, L.houseCenterZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.axleY, L.louverZ + 0.05 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseGroup, { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(housingGroup, { name: 'col_vent_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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