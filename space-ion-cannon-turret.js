// Asset: space_ion_cannon_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Orbital defense ion cannon turret with 360-deg yaw, pitch pistons, recoil barrel, and spinning plasma core.

export const meta = {
    id: 'space_ion_cannon_turret',
    name: 'Orbital Ion Cannon Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['ion_cannon', 'turret', 'sci_fi', 'space', 'artillery', 'plasma', 'defense', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'vanguard_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        hasShieldFin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Hero',
            values: { colorway: 'orbital_white', accentColor: '', coilCount: 4, hasSensorPod: true, hasShieldFin: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Emplacement',
            values: { colorway: 'tactical_slate', accentColor: '', coilCount: 3, hasSensorPod: false, hasShieldFin: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Coil Siege Cannon',
            values: { colorway: 'vanguard_navy', accentColor: '', coilCount: 6, hasSensorPod: true, hasShieldFin: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overcharge Mode',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', coilCount: 5, hasSensorPod: true, hasShieldFin: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Shielded Battery',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', coilCount: 4, hasSensorPod: false, hasShieldFin: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['space_plasma_generator', 'space_defense_radar_array', 'space_power_conduit_hub', 'space_ammo_capacitor_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'vanguard_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 3, 6, 4);
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const hasShieldFin = options.hasShieldFin !== undefined ? Boolean(options.hasShieldFin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasSensorPod, hasShieldFin, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', base: '#2E333B', glow: '#00E5FF', stripe: '#2F6FD6' },
        tactical_slate: { armor: '#525964', frame: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C', base: '#242930', glow: '#FF9E2C', stripe: '#C93B4B' },
        vanguard_navy: { armor: '#2F527A', frame: '#29303A', metal: '#C6D2DE', brass: '#D4A24C', base: '#232830', glow: '#00E5FF', stripe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasSensorPod,
        hasShieldFin,
        smooth: roleProfile.smoothness || 2.45,
        rBase: 1.06 * S,
        baseH: 0.22 * S,
        rPedestalBot: 0.68 * S,
        rPedestalTop: 0.56 * S,
        pedestalH: 0.42 * S,
        turretY: 0.62 * S,
        rSlew: 0.60 * S,
        portY: 0.34 * S,
        portX: 0.76 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.04 * S,
        trunnionHalfX: 0.40 * S,
        recoilLocalZ: 0.46 * S,
        recoilStroke: 0.22 * S,
        barrelLen: 1.32 * S,
        rBarrel: 0.115 * S,
        rCoil: 0.175 * S,
        rCore: 0.125 * S,
        rCap: 0.145 * S,
        rRotor: 0.19 * S,
        rDish: 0.16 * S,
        muzzleZ: 1.44 * S
    });

    const matBase = makeMat('mat_ion_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_ion_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_ion_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.26,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ion_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matMetal = makeMat('mat_ion_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSlewGear = makeMat('mat_ion_slew_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_ion_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_ion_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_ion_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_ion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_ion_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ion_armor) matByName.mat_ion_armor.color.set(p.armor);
        if (matByName.mat_ion_frame) matByName.mat_ion_frame.color.set(p.frame);
        if (matByName.mat_ion_metal) matByName.mat_ion_metal.color.set(p.metal);
        if (matByName.mat_ion_base) matByName.mat_ion_base.color.set(p.base);
        if (matByName.mat_ion_glow) {
            matByName.mat_ion_glow.color.set(g);
            setDayEmissive(matByName.mat_ion_glow, g, 0.35);
            setNightEmissive(matByName.mat_ion_glow, g, 1.65);
        }
        if (matByName.mat_ion_core_glow) {
            matByName.mat_ion_core_glow.color.set(g);
            setDayEmissive(matByName.mat_ion_core_glow, g, 0.40);
            setNightEmissive(matByName.mat_ion_core_glow, g, 1.75);
        }
    });

    // ---- 1. Static Armored Base & Slew Pedestal (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.rBase, Math.sin(ang) * L.rBase]);
    }
    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.025 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('ion_base_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.42 * S, 0.028 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.026 * S, 0.048 * S], [0, 0.048 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const foot = makeMesh(`ion_base_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(Math.cos(ang) * 0.94 * S, 0.07 * S, Math.sin(ang) * 0.94 * S);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
        const bolt = makeMesh(`ion_anchor_bolt_${i + 1}`, boltGeo, matSlewGear);
        bolt.position.set(Math.cos(ang) * 1.02 * S, 0.13 * S, Math.sin(ang) * 1.02 * S);
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot, 0.08 * S],
        [L.rPedestalTop + 0.04 * S, 0.30 * S],
        [L.rPedestalTop, 0.34 * S],
        [L.rPedestalTop, L.pedestalH],
        [0, L.pedestalH]
    ], 24);
    const pedestal = markNamedPart(makeMesh('ion_slew_pedestal', pedGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.90, 0.45), 0.07 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('ion_slew_ring', slewGearGeo, matSlewGear));
    slewGear.position.set(0, L.turretY - 0.045 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.125 * S, 0.042 * S], [0.125 * S, 0.18 * S], [0.095 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`ion_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.16 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Front pedestal charge-pressure gauge (strictly below turretY sweep)
    const gaugeBoxGeo = makeRoundedBox(0.30 * S, 0.24 * S, 0.14 * S, 0.022 * S, 2, L.smooth);
    const gaugeBox = makeMesh('ion_pedestal_gauge_box', gaugeBoxGeo, matArmor);
    gaugeBox.position.set(0, L.portY + 0.02 * S, 0.60 * S);
    animGroup.add(gaugeBox);
    gaugeBoxGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ion_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.8, Math.PI * 2.05); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ION PSI', w * 0.5, h * 0.78, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('ion_charge_gauge', gaugeBox, matGauge, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });
    const gaugeRimGeo = new THREE.TorusGeometry(0.095 * S, 0.014 * S, 8, 18);
    const gaugeRim = makeMesh('ion_gauge_bezel', gaugeRimGeo, matSlewGear);
    gaugeRim.position.set(0, L.portY + 0.02 * S, 0.674 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    // ---- 2. Rotating Turret Hull (`turret_yaw_pivot`) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeckGeo = makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.66 * S, 0.06 * S], [0.60 * S, 0.12 * S], [0, 0.12 * S]
    ], 20);
    const turretDeck = markNamedPart(makeMesh('ion_turret_deck', turretDeckGeo, matFrame));
    turretYawPivot.add(turretDeck);
    turretDeckGeo.dispose();

    const turretHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.96 * S, 0.055 * S, 2, L.smooth));
    const turretHull = markNamedPart(makeMesh('ion_turret_hull', turretHullGeo, matArmor));
    turretHull.position.set(0, 0.24 * S, -0.08 * S);
    turretYawPivot.add(turretHull);
    turretHullGeo.dispose();

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.54 * S, 0.05 * S, 2, L.smooth));
    const turretBustle = markNamedPart(makeMesh('ion_turret_bustle', bustleGeo, matArmor));
    turretBustle.position.set(0, 0.28 * S, -0.54 * S);
    turretYawPivot.add(turretBustle);
    bustleGeo.dispose();

    const matStencil = makeCanvasDecal('mat_ion_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(24, 24, w - 48, 34);
        ctx2d.fillRect(24, h - 58, w - 48, 34);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ION-09', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, transparent: true });
    mountSurfaceDecal('ion_bustle_stencil', turretBustle, matStencil, [0.48 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Side recessed armor panels on turret hull
    for (const sgn of [-1, 1]) {
        const panelGeo = makeRecessedPanel(0.08 * S, 0.20 * S, 0.52 * S, 0.028 * S, 0.032 * S, 0.01 * S, {
            upAxis: sgn > 0 ? '+x' : '-x'
        });
        const sidePanel = makeMesh(`ion_hull_recess_${sgn > 0 ? 'l' : 'r'}`, panelGeo, matFrame);
        sidePanel.position.set(sgn * 0.45 * S, 0.24 * S, -0.06 * S);
        turretYawPivot.add(sidePanel);
        panelGeo.dispose();
    }

    // Twin U-cradle trunnion cheeks supporting barrel_pitch_pivot
    const cheekPts = [
        [-0.34 * S, 0.08 * S], [0.34 * S, 0.08 * S], [0.28 * S, 0.52 * S],
        [0.14 * S, 0.58 * S], [-0.12 * S, 0.58 * S], [-0.30 * S, 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.12 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.085 * S, 0.052 * S], [0, 0.052 * S]], 14);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`ion_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.trunnionHalfX, 0, L.trunnionLocalZ);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`ion_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfX + 0.065 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Twin rear ion capacitor drums + localized charge glow strips
    const capDrumGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rCap * 0.85, -0.24 * S], [L.rCap, -0.20 * S],
        [L.rCap, 0.20 * S], [L.rCap * 0.85, 0.24 * S], [0, 0.24 * S]
    ], 16);
    const capGlowGeo = makeRoundedBox(0.038 * S, 0.28 * S, 0.055 * S, 0.01 * S, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const drum = markNamedPart(makeMesh(`ion_capacitor_drum_${sgn > 0 ? 'l' : 'r'}`, capDrumGeo, matMetal));
        drum.position.set(sgn * 0.44 * S, 0.30 * S, -0.52 * S);
        turretYawPivot.add(drum);

        const strip = makeMesh(`ion_capacitor_glow_${sgn > 0 ? 'l' : 'r'}`, capGlowGeo, matGlow, false);
        strip.position.set(sgn * (0.44 * S + L.rCap - 0.006 * S), 0.30 * S, -0.52 * S);
        turretYawPivot.add(strip);
    }
    capDrumGeo.dispose();
    capGlowGeo.dispose();

    // Rear cooling fins (back_34 detail)
    const rearFinGeo = makeRoundedBox(0.56 * S, 0.026 * S, 0.08 * S, 0.007 * S, 1, L.smooth);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ion_rear_radiator_fin_${f + 1}`, rearFinGeo, matFrame);
        fin.position.set(0, 0.14 * S + f * 0.082 * S, -0.80 * S);
        turretYawPivot.add(fin);
    }
    rearFinGeo.dispose();

    // Rear concentric spinning reactor cooling rotor (`rotor_pivot` + radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, 0.28 * S, -0.835 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rRotor, L.rRotor * 0.62, 0.44), 0.045 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('ion_cooling_impeller', rotorCogGeo, matRotor)));
    rotorCogGeo.dispose();
    const rotorHubGeo = makeLatheProfile([[0, -0.036 * S], [0.065 * S, -0.036 * S], [0.065 * S, 0.042 * S], [0, 0.042 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('ion_cooling_hub', rotorHubGeo, matFrame));
    rotorHubGeo.dispose();

    // Top hatch & status beacon (top_down & night detail)
    const hatchGeo = makeRoundedBox(0.32 * S, 0.055 * S, 0.28 * S, 0.015 * S, 2, L.smooth);
    const topHatch = makeMesh('ion_top_hatch', hatchGeo, matFrame);
    topHatch.position.set(0, 0.48 * S, -0.52 * S);
    turretYawPivot.add(topHatch);
    hatchGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.048 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const beaconBase = makeMesh('ion_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.26 * S, 0.465 * S, -0.64 * S);
    const beaconDome = makeMesh('ion_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.26 * S, 0.525 * S, -0.64 * S);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Asymmetric Left Targeting Sensor Pod (`hasSensorPod`)
    if (L.hasSensorPod) {
        const podMount = makeStrutBetween('ion_sensor_strut', [0.42 * S, 0.34 * S, -0.18 * S], [0.62 * S, 0.42 * S, -0.18 * S], 0.042 * S, matFrame, { parent: turretYawPivot });
        markNamedPart(podMount);
        const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.34 * S, 0.032 * S, 2, L.smooth));
        const podHousing = markNamedPart(makeMesh('ion_sensor_pod', podHousingGeo, matArmor));
        podHousing.position.set(0.64 * S, 0.44 * S, -0.16 * S);
        turretYawPivot.add(podHousing);
        podHousingGeo.dispose();

        const lensRimGeo = new THREE.TorusGeometry(0.068 * S, 0.015 * S, 8, 16);
        const lensRim = makeMesh('ion_sensor_lens_rim', lensRimGeo, matMetal);
        lensRim.position.set(0.64 * S, 0.44 * S, 0.016 * S);
        const lensGlass = makeMesh('ion_sensor_lens', new THREE.SphereGeometry(0.062 * S, 12, 8), matGlow, false);
        lensGlass.scale.set(1, 1, 0.45);
        lensGlass.position.set(0.64 * S, 0.44 * S, 0.012 * S);
        turretYawPivot.add(lensRim, lensGlass);
        lensRimGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0.01 * S], [L.rDish * 0.72, 0.035 * S],
            [L.rDish, 0.075 * S], [L.rDish - 0.015 * S, 0.08 * S], [0, 0.025 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.5);
        const sensorDish = markNamedPart(makeMesh('ion_sensor_dish', dishGeo, matMetal));
        sensorDish.position.set(0.64 * S, 0.66 * S, -0.20 * S);
        sensorDish.rotation.x = -0.22;
        turretYawPivot.add(sensorDish);
        dishGeo.dispose();

        makeStrutBetween('ion_dish_mast', [0.64 * S, 0.54 * S, -0.20 * S], [0.64 * S, 0.67 * S, -0.20 * S], 0.022 * S, matFrame, { parent: turretYawPivot });
        makeStrutBetween('ion_comms_whip', [0.70 * S, 0.54 * S, -0.28 * S], [0.72 * S, 0.96 * S, -0.32 * S], [0.014 * S, 0.006 * S], matMetal, { parent: turretYawPivot });
    }

    // Optional Blast-Shield Cheek Plates & Dorsal Bustle Fin (`hasShieldFin`)
    if (L.hasShieldFin) {
        const shieldPts = [
            [-0.22 * S, -0.18 * S], [0.24 * S, -0.22 * S], [0.32 * S, 0.14 * S],
            [0.10 * S, 0.24 * S], [-0.20 * S, 0.16 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.055 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`ion_blast_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.trunnionHalfX + 0.12 * S), 0.36 * S, 0.16 * S);
            shield.rotation.y = sgn * 0.14;
            turretYawPivot.add(shield);
        }
        shieldGeo.dispose();

        const dorsalPts = [[-0.22 * S, 0], [0.20 * S, 0], [0.04 * S, 0.22 * S], [-0.18 * S, 0.22 * S]];
        const dorsalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dorsalPts, 0.05 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
        const dorsalFin = markNamedPart(makeMesh('ion_bustle_fin', dorsalGeo, matFrame));
        dorsalFin.position.set(0, 0.47 * S, -0.58 * S);
        turretYawPivot.add(dorsalFin);
        dorsalGeo.dispose();
    }

    // ---- 3. Elevating Breech & Plasma Core (`barrel_pitch_pivot`) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 10] }
    }));

    // Coupled twin hydraulic elevation pistons bridging turretYawPivot -> barrelPitchPivot
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `ion_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sgn * 0.25 * S, 0.12 * S, 0.36 * S],
            barrelPitchPivot, [sgn * 0.25 * S, -0.11 * S, 0.48 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { maxStrokeRatio: 0.75, embed: 0.018 * S }
        );
    }

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.72 * S, 0.045 * S, 2, L.smooth));
    const breech = markNamedPart(makeMesh('ion_breech_receiver', breechGeo, matArmor));
    breech.position.set(0, 0, -0.02 * S);
    barrelPitchPivot.add(breech);
    breechGeo.dispose();

    const breechCapGeo = makeRoundedBox(0.46 * S, 0.26 * S, 0.14 * S, 0.026 * S, 2, L.smooth);
    const breechCap = makeMesh('ion_breech_rear_cap', breechCapGeo, matFrame);
    breechCap.position.set(0, 0, -0.40 * S);
    barrelPitchPivot.add(breechCap);
    breechCapGeo.dispose();

    const collarGeo = makeRoundedBox(0.46 * S, 0.28 * S, 0.22 * S, 0.032 * S, 2, L.smooth);
    const frontCollar = makeMesh('ion_breech_collar', collarGeo, matFrame);
    frontCollar.position.set(0, 0, 0.42 * S);
    barrelPitchPivot.add(frontCollar);
    collarGeo.dispose();

    // Standard `core_pivot` energy core chamber inside receiver forward bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0, 0.28 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rCore * 0.72, -0.14 * S], [L.rCore, -0.06 * S],
        [L.rCore, 0.06 * S], [L.rCore * 0.72, 0.14 * S], [0, 0.14 * S]
    ], 12);
    coreGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('ion_plasma_core', coreGeo, matCoreGlow, false)));
    coreGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCore + 0.025 * S, 0.016 * S, 8, 16);
    corePivot.add(makeMesh('ion_core_cage_ring', cageRingGeo, matRotor));
    cageRingGeo.dispose();

    const coreGlassGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rCore + 0.048 * S, -0.15 * S], [L.rCore + 0.048 * S, 0.15 * S], [0, 0.15 * S]
    ], 16);
    coreGlassGeo.rotateX(Math.PI * 0.5);
    const coreGlass = makeMesh('ion_core_containment_glass', coreGlassGeo, matGlass, false);
    coreGlass.position.set(0, 0, 0.28 * S);
    barrelPitchPivot.add(coreGlass);
    coreGlassGeo.dispose();

    // ---- 4. Prismatic Recoil Barrel & Accelerator Coils (`recoil_pivot`) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const innerTubeGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, 0.16 * S],
        [L.rBarrel, 0.20 * S], [L.rBarrel * 0.92, L.barrelLen], [0, L.barrelLen]
    ], 16);
    innerTubeGeo.rotateX(Math.PI * 0.5);
    const innerBarrel = markNamedPart(makeMesh('ion_inner_barrel', innerTubeGeo, matFrame));
    recoilPivot.add(innerBarrel);
    innerTubeGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 1.24 * S, 0.016 * S, 2, L.smooth));
    for (const sgnY of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`ion_accel_rail_${sgnY > 0 ? 'top' : 'bot'}`, railGeo, matArmor));
        rail.position.set(0, sgnY * 0.165 * S, 0.64 * S);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    const sideConduitGeo = makeRoundedBox(0.048 * S, 0.056 * S, 1.06 * S, 0.012 * S, 1, L.smooth);
    for (const sgnX of [-1, 1]) {
        const conduit = makeMesh(`ion_side_conduit_${sgnX > 0 ? 'l' : 'r'}`, sideConduitGeo, matRubber);
        conduit.position.set(sgnX * 0.155 * S, 0, 0.54 * S);
        recoilPivot.add(conduit);
    }
    sideConduitGeo.dispose();

    // Parametric magnetic accelerator coils + localized ion glow rings
    const coilCollarGeo = new THREE.TorusGeometry(L.rCoil, 0.032 * S, 8, 18);
    const coilGlowGeo = new THREE.TorusGeometry(L.rCoil - 0.012 * S, 0.014 * S, 8, 18);
    const zStart = 0.16 * S;
    const zEnd = 1.04 * S;
    for (let i = 0; i < L.coilCount; i++) {
        const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const zPos = zStart + t * (zEnd - zStart);
        const coilMesh = makeMesh(`ion_accel_coil_${i + 1}`, coilCollarGeo, matMetal);
        coilMesh.position.set(0, 0, zPos);
        const coilGlow = makeMesh(`ion_coil_ring_glow_${i + 1}`, coilGlowGeo, matGlow, false);
        coilGlow.position.set(0, 0, zPos + 0.034 * S);
        recoilPivot.add(coilMesh, coilGlow);
    }
    coilCollarGeo.dispose();
    coilGlowGeo.dispose();

    // Sculpted flared muzzle focusing crown + 4 radial prongs
    const muzzleGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.05, 0], [L.rBarrel * 1.48, 0.06 * S],
        [L.rBarrel * 1.38, 0.18 * S], [L.rBarrel * 0.85, 0.20 * S], [0, 0.20 * S]
    ], 16);
    muzzleGeo.rotateX(Math.PI * 0.5);
    const muzzleCrown = markNamedPart(makeMesh('ion_muzzle_crown', muzzleGeo, matMetal));
    muzzleCrown.position.set(0, 0, L.barrelLen - 0.08 * S);
    recoilPivot.add(muzzleCrown);
    muzzleGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.24 * S, 0.01 * S, 1, L.smooth));
    for (let p = 0; p < 4; p++) {
        const ang = (p + 0.5) * (Math.PI * 0.5);
        const prong = makeMesh(`ion_muzzle_prong_${p + 1}`, prongGeo, matFrame);
        prong.position.set(Math.cos(ang) * 0.155 * S, Math.sin(ang) * 0.155 * S, L.barrelLen + 0.04 * S);
        prong.rotation.z = ang;
        recoilPivot.add(prong);
    }
    prongGeo.dispose();

    const muzzleGlowGeo = new THREE.TorusGeometry(L.rBarrel * 0.72, 0.016 * S, 8, 16);
    const muzzleGlow = makeMesh('ion_muzzle_glow_ring', muzzleGlowGeo, matGlow, false);
    muzzleGlow.position.set(0, 0, L.barrelLen + 0.11 * S);
    recoilPivot.add(muzzleGlow);
    muzzleGlowGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_ion_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretHull, turretBustle], { name: 'col_ion_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([breech, innerBarrel, muzzleCrown], { name: 'col_ion_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitchPivot, layer: 'mechanism' });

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