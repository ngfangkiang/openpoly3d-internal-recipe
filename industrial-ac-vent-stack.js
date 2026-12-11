// Asset: industrial_ac_vent_stack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'industrial_ac_vent_stack',
    name: 'Industrial AC Vent Stack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_exhaust'],
    sceneTags: ['hvac', 'ac_unit', 'vent', 'exhaust_stack', 'fan', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_yellow', 'rust_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        stackHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.35, step: 0.1 },
        hasRainCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Galvanized HVAC Stack', values: { colorway: 'galvanized_steel', accentColor: '', bladeCount: 6, stackHeight: 1.05, hasRainCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low-Profile Vent', values: { colorway: 'rust_industrial', accentColor: '', bladeCount: 4, stackHeight: 0.85, hasRainCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Exhaust Stack', values: { colorway: 'hazard_yellow', accentColor: '', bladeCount: 8, stackHeight: 1.35, hasRainCap: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Condenser', values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', bladeCount: 6, stackHeight: 1.15, hasRainCap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Stack Industrial Unit', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bladeCount: 5, stackHeight: 1.25, hasRainCap: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['factory_cooling_tower', 'industrial_exhaust_duct', 'rooftop_chiller_unit', 'heavy_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_yellow', 'rust_industrial'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const stackHeight = clamp(options.stackHeight, 0.85, 1.35, 1.05);
    const hasRainCap = options.hasRainCap !== undefined ? Boolean(options.hasRainCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, stackHeight, hasRainCap, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: {
            housing: '#5A6573', duct: '#B8C4D0', trim: '#38404A',
            blade: '#D4A24C', copper: '#C4794A', base: '#464C54', rubber: '#23272E', glow: '#00E5FF'
        },
        hazard_yellow: {
            housing: '#D99B26', duct: '#AEB8C2', trim: '#2E343D',
            blade: '#4A5462', copper: '#D4A24C', base: '#3D424A', rubber: '#1F2329', glow: '#FF9E2C'
        },
        rust_industrial: {
            housing: '#7B4D3A', duct: '#8D959C', trim: '#3A3837',
            blade: '#C89246', copper: '#A8623B', base: '#454341', rubber: '#242220', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.14 * S;
    const skidH = 0.08 * S;
    const cabW = 1.18 * S;
    const cabH = 0.84 * S;
    const cabD = 0.86 * S;
    const cabY = baseH + skidH + cabH * 0.5;
    const roofY = baseH + skidH + cabH;
    const hoodH = 0.24 * S;
    const stackH = stackHeight * S;
    const rStack = 0.24 * S;
    const stackX = 0.12 * S;
    const stackZ = -0.04 * S;
    const stackBaseY = roofY + hoodH;
    const stackTopY = stackBaseY + stackH;

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH,
        baseD: 1.10 * S,
        skidH,
        cabW,
        cabH,
        cabD,
        cabY,
        roofY,
        fanY: cabY + 0.02 * S,
        fanZ: cabD * 0.5 + 0.04 * S,
        rFan: 0.30 * S,
        hoodH,
        stackH,
        rStack,
        stackX,
        stackZ,
        stackBaseY,
        stackTopY,
        ctrlW: 0.24 * S,
        ctrlH: 0.44 * S,
        ctrlD: 0.34 * S,
        rGauge: 0.068 * S,
        rPort: 0.125 * S
    });

    const matBase = makeMat('mat_ac_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matRubber = makeMat('mat_ac_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matHousing = makeMat('mat_ac_housing', 'primary_surface', { color: pal.housing, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matDuct = makeMat('mat_ac_duct', 'metal_hardware', { color: pal.duct, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_ac_trim', 'secondary_trim', { color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBladeZ = makeMat('mat_ac_blade_z', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matBladeY = makeMat('mat_ac_blade_y', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matCopper = makeMat('mat_ac_copper', 'metal_hardware', { color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_ac_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ac_base) matByName.mat_ac_base.color.set(p.base);
        if (matByName.mat_ac_rubber) matByName.mat_ac_rubber.color.set(p.rubber);
        if (matByName.mat_ac_housing) matByName.mat_ac_housing.color.set(p.housing);
        if (matByName.mat_ac_duct) matByName.mat_ac_duct.color.set(p.duct);
        if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
        if (matByName.mat_ac_blade_z) matByName.mat_ac_blade_z.color.set(p.blade);
        if (matByName.mat_ac_blade_y) matByName.mat_ac_blade_y.color.set(p.blade);
        if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.copper);
        if (matByName.mat_ac_beacon) {
            matByName.mat_ac_beacon.color.set(g);
            setDayEmissive(matByName.mat_ac_beacon, g, 0.28);
            setNightEmissive(matByName.mat_ac_beacon, g, 1.55);
        }
    });

    // 1. Concrete Plinth, Vibration Isolators & Skid Rails
    const plinth = markNamedPart(makeMesh('ac_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5), matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);

    const skidGeo = makeRoundedBox(L.cabW + 0.14 * S, L.skidH, 0.11 * S, 0.014 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.010 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 6);
    for (const sz of [-1, 1]) {
        const skid = makeMesh(`ac_skid_rail_${sz > 0 ? 'f' : 'b'}`, skidGeo, matTrim);
        skid.position.set(0, L.baseH + L.skidH * 0.5 - 0.008 * S, sz * (L.cabD * 0.38));
        animGroup.add(skid);
        for (const sx of [-1, 1]) {
            const pad = makeMesh(`ac_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.012 * S, sz * (L.baseD * 0.38));
            const bolt = makeMesh(`ac_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matDuct);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.024 * S, sz * (L.baseD * 0.38));
            animGroup.add(pad, bolt);
        }
    }
    skidGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Main AC Condenser Plenum Cabinet
    const plenum = markNamedPart(makeMesh('ac_plenum_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.042 * S, 2, 2.5)), matHousing));
    plenum.position.set(0, L.cabY, 0);
    animGroup.add(plenum);

    const roofRim = makeMesh('ac_plenum_roof_rim', makeRoundedBox(L.cabW + 0.04 * S, 0.055 * S, L.cabD + 0.04 * S, 0.016 * S, 2, 2.5), matTrim);
    roofRim.position.set(0, L.roofY - 0.018 * S, 0);
    animGroup.add(roofRim);

    const matStencil = makeCanvasDecal('mat_ac_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 22, 46);
            ctx2d.lineTo(i - 44, 46);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 54, w - 16, h - 62);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HVAC-04', w * 0.5, 118, w - 36);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HIGH AIRFLOW', w * 0.5, 158, w - 36);
    }, { width: 256, height: 192 });
    mountSurfaceDecal('ac_front_nameplate', plenum, matStencil, [0.24 * S, 0.16 * S], {
        face: '+z', offsetUV: [-0.41 * S, -0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Front Fan Shroud, Spinning Z-Axis Rotor & Protective Wire Grille
    const shroudBack = makeMesh('ac_fan_recess_back', makeLatheProfile([[0, 0], [L.rFan * 1.04, 0], [L.rFan * 1.04, 0.025 * S], [0, 0.025 * S]], 20), matRubber);
    shroudBack.rotation.x = Math.PI * 0.5;
    shroudBack.position.set(0, L.fanY, L.cabD * 0.5 - 0.015 * S);
    animGroup.add(shroudBack);

    const shroudGeo = makeLatheProfile([
        [L.rFan * 1.02, -0.02 * S], [L.rFan * 1.18, -0.02 * S],
        [L.rFan * 1.18, 0.09 * S], [L.rFan * 1.12, 0.13 * S],
        [L.rFan * 1.02, 0.13 * S], [L.rFan * 1.02, -0.02 * S]
    ], 24);
    const fanShroud = markNamedPart(makeMesh('ac_fan_shroud', shroudGeo, matTrim));
    fanShroud.rotation.x = Math.PI * 0.5;
    fanShroud.position.set(0, L.fanY, L.cabD * 0.5 - 0.01 * S);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.088 * S, -0.04 * S], [0.088 * S, 0.03 * S],
        [0.056 * S, 0.065 * S], [0, 0.072 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ac_rotor_hub', hubGeo, matTrim)));
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFan * 0.72, 0.095 * S, 0.018 * S, 0.007 * S, 1, 2.5));
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bHolder = makeGroup(`ac_fan_blade_holder_${i + 1}`);
        bHolder.rotation.z = ang;
        const blade = makeMesh(`ac_fan_blade_${i + 1}`, bladeGeo, matBladeZ);
        blade.position.set(L.rFan * 0.54, 0, 0);
        blade.rotation.x = 0.44;
        bHolder.add(blade);
        rotorPivot.add(bHolder);
    }
    bladeGeo.dispose();

    const grilleZ = L.cabD * 0.5 + 0.115 * S;
    for (let r = 0; r < 3; r++) {
        const rRing = L.rFan * (0.34 + r * 0.30);
        const ringGeo = new THREE.TorusGeometry(rRing, 0.009 * S, 6, 20);
        const ring = makeMesh(`ac_grille_ring_${r + 1}`, ringGeo, matDuct);
        ring.position.set(0, L.fanY, grilleZ);
        animGroup.add(ring);
        ringGeo.dispose();
    }
    const barGeo = makeRoundedBox(L.rFan * 2.12, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    for (let k = 0; k < 2; k++) {
        const bar = makeMesh(`ac_grille_bar_${k + 1}`, barGeo, matDuct);
        bar.position.set(0, L.fanY, grilleZ);
        bar.rotation.z = k * Math.PI * 0.5;
        animGroup.add(bar);
    }
    barGeo.dispose();

    // 4. Back Face Condenser Louver Bay & Refrigerant Manifold (back_34 detail)
    const backBay = makeMesh('ac_back_louver_bay', makeRecessedPanel(0.84 * S, 0.52 * S, 0.08 * S, 0.05 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    backBay.position.set(0, L.cabY + 0.04 * S, -L.cabD * 0.5 - 0.01 * S);
    animGroup.add(backBay);

    const slatGeo = makeRoundedBox(0.72 * S, 0.045 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (let s = 0; s < 5; s++) {
        const slat = makeMesh(`ac_back_louver_${s + 1}`, slatGeo, matDuct);
        slat.position.set(0, L.cabY - 0.12 * S + s * 0.082 * S, -L.cabD * 0.5 - 0.028 * S);
        slat.rotation.x = 0.38;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const coilPipeGeo = makeTaperedTube([
        [-0.36 * S, L.baseH + L.skidH + 0.12 * S, -L.cabD * 0.5 + 0.02 * S],
        [-0.36 * S, L.baseH + L.skidH + 0.12 * S, -L.cabD * 0.5 - 0.09 * S],
        [0.32 * S, L.baseH + L.skidH + 0.12 * S, -L.cabD * 0.5 - 0.09 * S],
        [0.32 * S, L.baseH + L.skidH + 0.12 * S, -L.cabD * 0.5 + 0.02 * S]
    ], 0.028 * S, 14, 8);
    animGroup.add(makeMesh('ac_refrigerant_line', coilPipeGeo, matCopper));
    coilPipeGeo.dispose();

    // 5. Left Side Intake Louver & Flanged Pipe Port A (+X)
    const sideBay = makeMesh('ac_left_louver_bay', makeRecessedPanel(0.08 * S, 0.42 * S, 0.52 * S, 0.045 * S, 0.038 * S, 0.010 * S, { upAxis: '+x' }), matTrim);
    sideBay.position.set(L.cabW * 0.5 + 0.01 * S, L.cabY + 0.08 * S, 0);
    animGroup.add(sideBay);

    const sideSlatGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.42 * S, 0.005 * S, 1, 2.5);
    for (let s = 0; s < 4; s++) {
        const sl = makeMesh(`ac_left_louver_${s + 1}`, sideSlatGeo, matDuct);
        sl.position.set(L.cabW * 0.5 + 0.026 * S, L.cabY - 0.04 * S + s * 0.08 * S, 0);
        sl.rotation.z = -0.35;
        animGroup.add(sl);
    }
    sideSlatGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.082 * S, -0.02 * S], [L.rPort * 1.24, -0.02 * S], [L.rPort * 1.24, 0.035 * S],
        [L.rPort, 0.035 * S], [L.rPort, 0.14 * S], [L.rPort * 1.28, 0.14 * S],
        [L.rPort * 1.28, 0.18 * S], [0.082 * S, 0.18 * S], [0.082 * S, -0.02 * S]
    ], 16);
    const portA = markNamedPart(makeMesh('ac_pipe_port_a', flangeGeo, matDuct));
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(L.cabW * 0.5 - 0.01 * S, L.baseH + L.skidH + 0.19 * S, -0.14 * S);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('ac_pipe_port_b', flangeGeo, matDuct));
    portB.rotation.z = Math.PI * 0.5;
    portB.position.set(-L.cabW * 0.5 + 0.01 * S, L.baseH + L.skidH + 0.19 * S, -0.18 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 6. Right-Side Asymmetric Electrical Control Box, Pressure Gauge, Conduit & Status Beacon (-X)
    const ctrlX = -L.cabW * 0.5 - L.ctrlW * 0.5 + 0.02 * S;
    const ctrlY = L.cabY + 0.06 * S;
    const ctrlZ = 0.14 * S;
    const ctrlBox = markNamedPart(makeMesh('ac_control_box', bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.ctrlD, 0.022 * S, 2, 2.5)), matTrim));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.036 * S],
        [L.rGauge * 0.96, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gaugeBody = makeMesh('ac_pressure_gauge_body', gaugeBodyGeo, matCopper);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(ctrlX, ctrlY + 0.08 * S, ctrlZ + L.ctrlD * 0.5 - 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ac_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E5A924';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('ac_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const switchLever = makeMesh('ac_disconnect_switch', makeRoundedBox(0.032 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.5), matCopper);
    switchLever.position.set(ctrlX - L.ctrlW * 0.5 - 0.01 * S, ctrlY - 0.04 * S, ctrlZ);
    animGroup.add(switchLever);

    const conduitGeo = makeTaperedTube([
        [ctrlX, ctrlY + L.ctrlH * 0.46, ctrlZ - 0.04 * S],
        [ctrlX, L.roofY + 0.06 * S, ctrlZ - 0.04 * S],
        [-L.cabW * 0.32, L.roofY + 0.06 * S, ctrlZ - 0.04 * S],
        [-L.cabW * 0.32, L.roofY - 0.02 * S, ctrlZ - 0.04 * S]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('ac_power_conduit', conduitGeo, matDuct));
    conduitGeo.dispose();

    const beaconBase = makeMesh('ac_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 12), matTrim);
    beaconBase.position.set(-L.cabW * 0.38, L.roofY + 0.004 * S, 0.24 * S);
    const beaconDome = markNamedPart(makeMesh('ac_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 8), matGlow, false));
    beaconDome.position.set(-L.cabW * 0.38, L.roofY + 0.072 * S, 0.24 * S);
    animGroup.add(beaconBase, beaconDome);

    // 7. Vertical Exhaust Vent Stack, Transition Hood, Flanges & Gusset Struts
    const hoodGeo = makeLoftSurface(
        [[0, 0, 0], [0, L.hoodH, 0]],
        [
            { t: 0, profile: 'rect', scaleX: L.rStack * 2.25, scaleY: L.rStack * 2.25 },
            { t: 1, profile: 'circle', scaleX: L.rStack * 1.06, scaleY: L.rStack * 1.06 }
        ],
        { tubularSeg: 8, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const transHood = markNamedPart(makeMesh('ac_stack_transition_hood', bakeConvexEdgeHighlight(hoodGeo), matDuct));
    transHood.position.set(L.stackX, L.roofY - 0.01 * S, L.stackZ);
    animGroup.add(transHood);
    hoodGeo.dispose();

    const stackWallGeo = makeLatheProfile([
        [L.rStack * 0.88, -0.02 * S],
        [L.rStack * 1.24, -0.02 * S],
        [L.rStack * 1.24, 0.045 * S],
        [L.rStack, 0.045 * S],
        [L.rStack, L.stackH * 0.50 - 0.025 * S],
        [L.rStack * 1.16, L.stackH * 0.50 - 0.025 * S],
        [L.rStack * 1.16, L.stackH * 0.50 + 0.025 * S],
        [L.rStack, L.stackH * 0.50 + 0.025 * S],
        [L.rStack, L.stackH - 0.045 * S],
        [L.rStack * 1.18, L.stackH - 0.045 * S],
        [L.rStack * 1.18, L.stackH],
        [L.rStack * 0.88, L.stackH],
        [L.rStack * 0.88, -0.02 * S]
    ], 22);
    const ventStack = markNamedPart(makeMesh('ac_vent_stack_duct', stackWallGeo, matDuct));
    ventStack.position.set(L.stackX, L.stackBaseY, L.stackZ);
    animGroup.add(ventStack);
    stackWallGeo.dispose();

    const stackFloorGeo = makeLatheProfile([[0, 0], [L.rStack * 0.90, 0], [L.rStack * 0.90, 0.03 * S], [0, 0.03 * S]], 16);
    const stackFloor = makeMesh('ac_stack_inner_baffle', stackFloorGeo, matRubber);
    stackFloor.position.set(L.stackX, L.stackTopY - 0.24 * S, L.stackZ);
    animGroup.add(stackFloor);
    stackFloorGeo.dispose();

    const flangeBoltGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2;
        const fb = makeMesh(`ac_flange_bolt_${b + 1}`, flangeBoltGeo, matTrim);
        fb.position.set(
            L.stackX + Math.cos(ang) * L.rStack * 1.14,
            L.stackBaseY + 0.036 * S,
            L.stackZ + Math.sin(ang) * L.rStack * 1.14
        );
        animGroup.add(fb);
    }
    flangeBoltGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ac_stack_gusset_${sx > 0 ? 'l' : 'r'}`,
            [L.stackX + sx * L.rStack * 0.96, L.stackBaseY + L.stackH * 0.42, L.stackZ],
            [L.stackX + sx * (L.cabW * 0.36), L.roofY + 0.01 * S, L.stackZ],
            0.020 * S, matTrim, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 8. Secondary Top-Down Y-Axis Exhaust Impeller (radial_y AO)
    const topRotorPivot = markNamedPart(mountPivotAtLocal('rotor_top_pivot', animGroup, [L.stackX, L.stackTopY - 0.13 * S, L.stackZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const topHubGeo = makeLatheProfile([[0, -0.05 * S], [0.062 * S, -0.05 * S], [0.062 * S, 0.03 * S], [0.036 * S, 0.06 * S], [0, 0.065 * S]], 12);
    topRotorPivot.add(makeMesh('ac_top_impeller_hub', topHubGeo, matTrim));
    topHubGeo.dispose();

    const topBladeCount = Math.max(4, bladeCount - 1);
    const topBladeGeo = makeRoundedBox(L.rStack * 0.66, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < topBladeCount; i++) {
        const ang = (i / topBladeCount) * Math.PI * 2;
        const holder = makeGroup(`ac_top_blade_holder_${i + 1}`);
        holder.rotation.y = ang;
        const tb = makeMesh(`ac_top_blade_${i + 1}`, topBladeGeo, matBladeY);
        tb.position.set(L.rStack * 0.46, 0, 0);
        tb.rotation.x = 0.36;
        holder.add(tb);
        topRotorPivot.add(holder);
    }
    topBladeGeo.dispose();

    // 9. Optional Conical Weather Rain Cap (structure knob)
    if (hasRainCap) {
        const capY = L.stackTopY + 0.13 * S;
        const capGeo = makeLatheProfile([
            [0, 0.02 * S],
            [L.rStack * 1.44, 0],
            [L.rStack * 1.44, 0.028 * S],
            [L.rStack * 0.32, 0.16 * S],
            [0, 0.18 * S]
        ], 20);
        const rainCap = markNamedPart(makeMesh('ac_stack_rain_cap', capGeo, matTrim));
        rainCap.position.set(L.stackX, capY, L.stackZ);
        animGroup.add(rainCap);
        capGeo.dispose();

        for (let s = 0; s < 4; s++) {
            const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `ac_rain_cap_strut_${s + 1}`,
                [L.stackX + Math.cos(ang) * L.rStack * 1.04, L.stackTopY - 0.03 * S, L.stackZ + Math.sin(ang) * L.rStack * 1.04],
                [L.stackX + Math.cos(ang) * L.rStack * 1.12, capY + 0.035 * S, L.stackZ + Math.sin(ang) * L.rStack * 1.12],
                0.014 * S, matDuct, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.cabW * 0.5 + 0.17 * S, L.baseH + L.skidH + 0.19 * S, -0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.cabW * 0.5 - 0.17 * S, L.baseH + L.skidH + 0.19 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.stackX, hasRainCap ? L.stackTopY + 0.10 * S : L.stackTopY + 0.02 * S, L.stackZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider([plinth, plenum, fanShroud, ctrlBox], { name: 'col_ac_plenum', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([transHood, ventStack], { name: 'col_ac_vent_stack', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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