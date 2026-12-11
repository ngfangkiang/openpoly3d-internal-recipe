// Asset: colossal_orbital_plasma_cannon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360° slew turret, hydraulic elevation pistons, prismatic recoil barrel, spinning plasma core & orbital radar

export const meta = {
    id: 'colossal_orbital_plasma_cannon',
    name: 'Colossal Orbital Plasma Cannon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'plasma_fire', 'pipe_ports'],
    sceneTags: ['orbital', 'plasma', 'cannon', 'turret', 'space', 'sci-fi', 'defense', 'battery', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'void_titanium', 'vanguard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasOrbitalRadar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Battery', values: { colorway: 'orbital_white', accentColor: '', coilRings: 4, hasArmorShroud: true, hasOrbitalRadar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stripped Battery', values: { colorway: 'vanguard_olive', accentColor: '', coilRings: 3, hasArmorShroud: false, hasOrbitalRadar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal 6-Coil Siege Cannon', values: { colorway: 'void_titanium', accentColor: '#FF9E2C', coilRings: 6, hasArmorShroud: true, hasOrbitalRadar: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overcharge Mode', values: { colorway: 'void_titanium', accentColor: '#00E5FF', coilRings: 5, hasArmorShroud: true, hasOrbitalRadar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Rail Recon Battery', values: { colorway: 'vanguard_olive', accentColor: '#FF3B6B', coilRings: 4, hasArmorShroud: false, hasOrbitalRadar: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_defense_radar', 'plasma_coolant_conduit', 'space_reactor_core', 'planetary_shield_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'void_titanium', 'vanguard_olive'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 6, 4);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasOrbitalRadar = options.hasOrbitalRadar !== undefined ? Boolean(options.hasOrbitalRadar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasArmorShroud, hasOrbitalRadar, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#D4A24C', base: '#2B303A', glow: '#00E5FF', stripe: '#2F6FD6' },
        void_titanium: { armor: '#464F5E', frame: '#252A34', metal: '#B8C4D0', base: '#1E222B', glow: '#FF9E2C', stripe: '#C93B4B' },
        vanguard_olive: { armor: '#4D5E4C', frame: '#323834', metal: '#C8A658', base: '#272C29', glow: '#FF3B6B', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 1.66 * S,
        rDeck: 1.22 * S,
        rSlew: 0.90 * S,
        deckTopY: 0.60 * S,
        slewY: 0.94 * S,
        trunnionHalfW: 0.68 * S,
        trunnionLocalY: 0.90 * S,
        rBarrel: 0.16 * S,
        rCoil: 0.25 * S,
        rCore: 0.21 * S,
        rDish: 0.34 * S,
        barrelTipZ: (1.58 + coilRings * 0.33) * S,
        recoilStroke: 0.34 * S,
        elevRad: 26 * (Math.PI / 180)
    });

    const matBase = makeMat('mat_cannon_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_cannon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cannon_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.50, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_cannon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_cannon_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_cannon_slew_gear', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRingSpin = makeMat('mat_cannon_spin_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_cannon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matPlasma = makeMat('mat_cannon_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_armor) matByName.mat_cannon_armor.color.set(p.armor);
        if (matByName.mat_cannon_frame) matByName.mat_cannon_frame.color.set(p.frame);
        if (matByName.mat_cannon_metal) matByName.mat_cannon_metal.color.set(p.metal);
        if (matByName.mat_cannon_slew_gear) matByName.mat_cannon_slew_gear.color.set(p.metal);
        if (matByName.mat_cannon_spin_ring) matByName.mat_cannon_spin_ring.color.set(p.metal);
        if (matByName.mat_cannon_base) matByName.mat_cannon_base.color.set(p.base);
        if (matByName.mat_cannon_plasma) {
            matByName.mat_cannon_plasma.color.set(g);
            setDayEmissive(matByName.mat_cannon_plasma, g, 0.45);
            setNightEmissive(matByName.mat_cannon_plasma, g, 1.75);
        }
    });

    // ---- 1. Static Bastion Base & Slew Pedestal (animGroup) ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.16 * S], [L.rBase * 0.90, 0.24 * S], [0, 0.24 * S]
    ], 8);
    const plinthBase = markNamedPart(makeMesh('bastion_plinth_base', plinthGeo, matBase));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.22 * S], [L.rDeck, 0.22 * S], [L.rDeck, 0.54 * S], [L.rDeck * 0.90, L.deckTopY], [0, L.deckTopY]
    ], 8);
    const bastionDeck = markNamedPart(makeMesh('bastion_armored_deck', bakeConvexEdgeHighlight(deckGeo), matArmor));
    animGroup.add(bastionDeck);
    deckGeo.dispose();

    // 4 Diagonal Blast-Shield Buttress Outriggers (strictly below slewY)
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.0], [0.76 * S, 0.0], [0.76 * S, 0.14 * S], [0.58 * S, 0.22 * S], [0.16 * S, 0.56 * S], [0.0, 0.56 * S]
    ], 0.34 * S, 0.02 * S, { axis: 'x', bevelSegments: 2 }));
    const footPadGeo = makeRoundedBox(0.46 * S, 0.10 * S, 0.36 * S, 0.02 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.075 * S, 0.045 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    const strobeGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const buttress = makeMesh(`bastion_buttress_${i + 1}`, buttressGeo, matFrame);
        buttress.position.set(sn * 0.96 * S, 0.04 * S, cs * 0.96 * S);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const pad = makeMesh(`bastion_foot_pad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(sn * 1.62 * S, 0.05 * S, cs * 1.62 * S);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const bolt = makeMesh(`bastion_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(sn * 1.62 * S, 0.115 * S, cs * 1.62 * S);
        bolt.rotation.y = ang;
        animGroup.add(bolt);

        const strobe = makeMesh(`bastion_perimeter_strobe_${i + 1}`, strobeGeo, matPlasma, false);
        strobe.position.set(sn * 1.38 * S, 0.33 * S, cs * 1.38 * S);
        animGroup.add(strobe);
    }
    buttressGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();
    strobeGeo.dispose();

    // Front Glacis Control Panel + Stencil Decal
    const frontBayGeo = makeRecessedPanel(0.76 * S, 0.32 * S, 0.16 * S, 0.05 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('bastion_front_glacis', frontBayGeo, matFrame));
    frontBay.position.set(0, 0.39 * S, 1.15 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const matStencil = makeCanvasDecal('mat_cannon_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORBITAL-01', w * 0.5, h * 0.58, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PLASMA BATTERY // HIGH VOLT', w * 0.5, h * 0.84, w * 0.88);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('bastion_serial_plate', frontBay, matStencil, [0.58 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Coolant Manifold & Round Pressure Gauge (Back-3/4 Polish)
    const rearManifold = markNamedPart(makeMesh('bastion_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.36 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matFrame));
    rearManifold.position.set(0, 0.40 * S, -1.16 * S);
    animGroup.add(rearManifold);

    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.05 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 16);
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('bastion_pressure_gauge_bezel', gaugeHousingGeo, matMetal);
    gaugeHousing.position.set(0.22 * S, 0.42 * S, -1.26 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_cannon_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bastion_pressure_dial', gaugeHousing, matGauge, [0.19 * S, 0.19 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Twin Heavy Coolant/Power Pipe Intake Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.19 * S, 0.05 * S], [0.145 * S, 0.05 * S], [0.145 * S, 0.24 * S], [0.105 * S, 0.24 * S], [0, 0.24 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`bastion_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 1.12 * S, 0.42 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Pedestal Drum & Toothed Slew Ring Gear
    const pedestalGeo = makeLatheProfile([
        [0, 0.56 * S], [L.rSlew, 0.56 * S], [L.rSlew, 0.72 * S], [L.rSlew * 0.90, 0.76 * S],
        [L.rSlew * 0.90, L.slewY + 0.02 * S], [0, L.slewY + 0.02 * S]
    ], 24);
    const pedestal = markNamedPart(makeMesh('bastion_slew_pedestal', pedestalGeo, matFrame));
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, 0.96 * S, 0.87 * S, 0.46), 0.11 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('bastion_slew_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.79 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // ---- 2. 360° Rotary Turret Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckDrumGeo = makeLatheProfile([
        [0, -0.02 * S], [0.96 * S, -0.02 * S], [0.96 * S, 0.14 * S], [0.88 * S, 0.20 * S], [0, 0.20 * S]
    ], 24);
    turretYaw.add(markNamedPart(makeMesh('turret_rotary_deck', deckDrumGeo, matArmor)));
    deckDrumGeo.dispose();

    // Aft Counterweight Capacitor Bustle & Heatsink Radiators
    const bustle = markNamedPart(makeMesh('turret_capacitor_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, 0.62 * S, 0.86 * S, 0.05 * S, 2, 2.4)), matArmor));
    bustle.position.set(0, 0.46 * S, -0.78 * S);
    turretYaw.add(bustle);

    const bustleSpine = makeMesh('turret_bustle_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.14 * S, 0.72 * S, 0.03 * S, 2, 2.5)), matFrame);
    bustleSpine.position.set(0, 0.80 * S, -0.78 * S);
    turretYaw.add(bustleSpine);

    const radFinGeo = makeRoundedBox(0.065 * S, 0.48 * S, 0.18 * S, 0.012 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`turret_radiator_fin_${f + 1}`, radFinGeo, matFrame);
        fin.position.set((-0.44 + f * 0.22) * S, 0.46 * S, -1.25 * S);
        turretYaw.add(fin);
    }
    radFinGeo.dispose();

    const bustleBeacon = makeMesh('turret_warning_beacon', new THREE.SphereGeometry(0.065 * S, 10, 8), matPlasma, false);
    bustleBeacon.position.set(0, 0.90 * S, -1.04 * S);
    turretYaw.add(bustleBeacon);

    // Twin Heavy Trunnion Cheek Towers
    const cheekProfile = [
        [-0.46 * S, 0.0], [0.46 * S, 0.0], [0.42 * S, 0.44 * S],
        [0.30 * S, L.trunnionLocalY + 0.16 * S], [-0.28 * S, L.trunnionLocalY + 0.16 * S], [-0.46 * S, 0.48 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, 0.24 * S, 0.025 * S, { axis: 'x', bevelSegments: 2 }));
    const bearingCapGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.09 * S], [0, 0.09 * S]], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.trunnionHalfW, 0.10 * S, 0.08 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${tag}`, bearingCapGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + 0.12 * S), L.trunnionLocalY, 0.08 * S);
        turretYaw.add(cap);

        const louverGeo = makeRecessedPanel(0.08 * S, 0.34 * S, 0.42 * S, 0.04 * S, 0.03 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const louver = makeMesh(`turret_cheek_louver_${tag}`, louverGeo, matFrame);
        louver.position.set(sgn * (L.trunnionHalfW + 0.11 * S), 0.44 * S, 0.08 * S);
        turretYaw.add(louver);
        louverGeo.dispose();
    }
    cheekGeo.dispose();
    bearingCapGeo.dispose();

    // Hero Asymmetry (Right -X): Armored Plasma Capacitor Feeder Conduits
    const conduitPts1 = [
        [-0.64 * S, 0.56 * S, -0.58 * S], [-0.88 * S, 0.62 * S, -0.44 * S],
        [-0.90 * S, 0.68 * S, -0.18 * S], [-0.74 * S, 0.66 * S, -0.02 * S]
    ];
    const conduitPts2 = [
        [-0.64 * S, 0.36 * S, -0.58 * S], [-0.88 * S, 0.38 * S, -0.44 * S],
        [-0.90 * S, 0.42 * S, -0.18 * S], [-0.74 * S, 0.42 * S, -0.02 * S]
    ];
    turretYaw.add(makeMesh('turret_feeder_conduit_upper', makeTaperedTube(conduitPts1, 0.048 * S, 14, 10), matFrame));
    turretYaw.add(makeMesh('turret_feeder_conduit_lower', makeTaperedTube(conduitPts2, 0.048 * S, 14, 10), matMetal));

    // Hero Asymmetry (Left +X, Structural Toggle): Orbital Targeting Radar Array
    if (hasOrbitalRadar) {
        const radarMount = makeMesh('radar_support_bracket', makeRoundedBox(0.22 * S, 0.20 * S, 0.24 * S, 0.02 * S, 1, 2.5), matFrame);
        radarMount.position.set(0.84 * S, 0.78 * S, -0.18 * S);
        turretYaw.add(radarMount);

        makeStrutBetween('radar_mast_strut', [0.88 * S, 0.80 * S, -0.18 * S], [0.94 * S, 1.44 * S, -0.22 * S], [0.055 * S, 0.045 * S], matFrame, { embed: 0.03 * S, parent: turretYaw });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.18 * S, 0.03 * S], [L.rDish, 0.13 * S],
            [L.rDish * 0.96, 0.16 * S], [0.16 * S, 0.07 * S], [0, 0.05 * S]
        ], 20);
        const radarDish = markNamedPart(makeMesh('orbital_radar_dish', dishGeo, matArmor));
        radarDish.position.set(0.94 * S, 1.46 * S, -0.22 * S);
        radarDish.rotation.set(Math.PI * 0.32, 0.12, 0);
        turretYaw.add(radarDish);
        dishGeo.dispose();

        const hornGeo = makeLatheProfile([[0, 0], [0.03 * S, 0], [0.045 * S, 0.16 * S], [0, 0.18 * S]], 10);
        const feedHorn = makeMesh('orbital_radar_horn', hornGeo, matMetal);
        feedHorn.position.set(0.94 * S, 1.54 * S, -0.06 * S);
        feedHorn.rotation.set(Math.PI * 0.32, 0.12, 0);
        turretYaw.add(feedHorn);
        hornGeo.dispose();

        const radarOptic = makeMesh('orbital_radar_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matPlasma, false);
        radarOptic.position.set(0.96 * S, 1.62 * S, 0.04 * S);
        turretYaw.add(radarOptic);
    }

    // ---- 3. Elevation Cradle & Plasma Reactor Core (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.08 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    // Solid Trunnion Axle Shaft bridging both cheek towers
    const axleGeo = makeLatheProfile([[0, -0.76 * S], [0.12 * S, -0.76 * S], [0.12 * S, 0.76 * S], [0, 0.76 * S]], 14);
    axleGeo.rotateZ(Math.PI * 0.5);
    barrelPitchOffset.add(makeMesh('cannon_trunnion_axle', axleGeo, matFrame));
    axleGeo.dispose();

    // Heavy Armored Breech Cradle
    const breechBlock = markNamedPart(makeMesh('cannon_breech_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.62 * S, 1.48 * S, 0.055 * S, 2, 2.4)), matArmor));
    breechBlock.position.set(0, 0, -0.14 * S);
    barrelPitchOffset.add(breechBlock);

    const railGuideGeo = makeRoundedBox(0.09 * S, 0.16 * S, 1.38 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const guide = makeMesh(`cannon_recoil_guide_${sgn > 0 ? 'l' : 'r'}`, railGuideGeo, matFrame);
        guide.position.set(sgn * 0.48 * S, 0, 0.06 * S);
        barrelPitchOffset.add(guide);
    }
    railGuideGeo.dispose();

    // Twin Telescoping Hydraulic Elevation Pistons (turretYaw -> barrelPitchOffset)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turretYaw, [sgn * 0.44 * S, 0.16 * S, 0.48 * S],
            barrelPitchOffset, [sgn * 0.44 * S, -0.28 * S, 0.48 * S],
            [0.068 * S, 0.042 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.025 * S, maxStrokeRatio: 1.55 }
        );
    }

    // Standard Energy Core (core_pivot) & Spinning Magnetic Containment Ring (ring_outer_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchOffset, [0, 0.24 * S, -0.44 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.34 * S], [L.rCore * 0.72, -0.34 * S], [L.rCore, -0.20 * S],
        [L.rCore * 0.85, 0], [L.rCore, 0.20 * S], [L.rCore * 0.72, 0.34 * S], [0, 0.34 * S]
    ], 16);
    coreGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('plasma_reactor_core', coreGeo, matPlasma, false)));
    coreGeo.dispose();

    const glassJacketGeo = makeLatheProfile([
        [0, -0.38 * S], [L.rCore * 1.18, -0.38 * S], [L.rCore * 1.18, 0.38 * S], [0, 0.38 * S]
    ], 16);
    glassJacketGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('plasma_core_glass', glassJacketGeo, matGlass, false));
    glassJacketGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', corePivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spinRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rCore * 1.48, L.rCore * 1.28, 0.42), 0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    ringOuterPivot.add(markNamedPart(makeMesh('plasma_containment_ring', spinRingGeo, matRingSpin)));
    spinRingGeo.dispose();

    // ---- 4. Prismatic Recoil Plasma Accelerator Barrel (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const barrelLen = L.barrelTipZ - 0.14 * S;
    const coreTubeGeo = makeLatheProfile([
        [0, 0.14 * S], [L.rBarrel * 1.16, 0.14 * S], [L.rBarrel * 1.16, 0.56 * S],
        [L.rBarrel, 0.62 * S], [L.rBarrel, L.barrelTipZ - 0.24 * S],
        [L.rBarrel * 0.90, L.barrelTipZ - 0.18 * S], [0, L.barrelTipZ - 0.18 * S]
    ], 16);
    coreTubeGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('cannon_accelerator_tube', coreTubeGeo, matFrame)));
    coreTubeGeo.dispose();

    // Upper & Lower Magnetic Rail Beams
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.13 * S, barrelLen - 0.16 * S, 0.025 * S, 2, 2.45));
    for (const sy of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`cannon_magnetic_rail_${sy > 0 ? 'top' : 'bot'}`, railGeo, matArmor));
        rail.position.set(0, sy * 0.22 * S, 0.18 * S + (barrelLen - 0.16 * S) * 0.5);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    // Recessed Localized Plasma Accelerator Channel Strips (<= 10% emissive rule)
    const plasmaStripGeo = makeRoundedBox(0.05 * S, 0.06 * S, barrelLen - 0.34 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`cannon_plasma_channel_${sx > 0 ? 'l' : 'r'}`, plasmaStripGeo, matPlasma, false);
        strip.position.set(sx * (L.rBarrel + 0.015 * S), 0, 0.34 * S + (barrelLen - 0.34 * S) * 0.5);
        recoilPivot.add(strip);
    }
    plasmaStripGeo.dispose();

    // Concentric Magnetic Induction Coil Rings (coilRings knob: 3..6)
    const coilGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rCoil, -0.06 * S], [L.rCoil * 1.12, -0.03 * S],
        [L.rCoil * 1.12, 0.03 * S], [L.rCoil, 0.06 * S], [0, 0.06 * S]
    ], 16);
    coilGeo.rotateX(Math.PI * 0.5);
    const coilStartZ = 0.78 * S;
    const coilEndZ = L.barrelTipZ - 0.42 * S;
    for (let c = 0; c < coilRings; c++) {
        const t = coilRings > 1 ? c / (coilRings - 1) : 0.5;
        const cz = coilStartZ + t * (coilEndZ - coilStartZ);
        const coil = makeMesh(`cannon_induction_coil_${c + 1}`, coilGeo, matMetal);
        coil.position.set(0, 0, cz);
        recoilPivot.add(coil);
    }
    coilGeo.dispose();

    // Optional Heavy Armor Blast Shrouds & Muzzle Stabilizer Fins (hasArmorShroud structure knob)
    if (hasArmorShroud) {
        const shroudLen = barrelLen * 0.62;
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.42 * S, shroudLen, 0.025 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const shroud = markNamedPart(makeMesh(`cannon_blast_shroud_${sx > 0 ? 'l' : 'r'}`, shroudGeo, matArmor));
            shroud.position.set(sx * 0.30 * S, 0, 0.32 * S + shroudLen * 0.5);
            recoilPivot.add(shroud);
        }
        shroudGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.44 * S, 0], [0.28 * S, 0.24 * S], [0.06 * S, 0.24 * S]
        ], 0.06 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
        for (const sy of [-1, 1]) {
            const fin = makeMesh(`cannon_muzzle_fin_${sy > 0 ? 'top' : 'bot'}`, finGeo, matFrame);
            fin.position.set(0, sy * 0.27 * S, L.barrelTipZ - 0.64 * S);
            if (sy < 0) fin.rotation.z = Math.PI;
            recoilPivot.add(fin);
        }
        finGeo.dispose();
    }

    // Heavy Multi-Baffle Plasma Emitter Muzzle Crown
    const muzzleGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.28 * S, 0.08 * S], [0.28 * S, 0.24 * S],
        [0.21 * S, 0.28 * S], [0.14 * S, 0.26 * S], [0, 0.22 * S]
    ], 16);
    muzzleGeo.rotateX(Math.PI * 0.5);
    const muzzleCrown = markNamedPart(makeMesh('cannon_muzzle_crown', muzzleGeo, matFrame));
    muzzleCrown.position.set(0, 0, L.barrelTipZ - 0.28 * S);
    recoilPivot.add(muzzleCrown);
    muzzleGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(0.15 * S, 0.026 * S, 8, 16);
    const emitterRing = makeMesh('cannon_muzzle_emitter', emitterRingGeo, matPlasma, false);
    emitterRing.position.set(0, 0, L.barrelTipZ - 0.02 * S);
    recoilPivot.add(emitterRing);
    emitterRingGeo.dispose();

    const prongGeo = makeRoundedBox(0.065 * S, 0.095 * S, 0.22 * S, 0.015 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const ang = p * Math.PI * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`cannon_muzzle_prong_${p + 1}`, prongGeo, matMetal);
        prong.position.set(Math.cos(ang) * 0.22 * S, Math.sin(ang) * 0.22 * S, L.barrelTipZ - 0.04 * S);
        prong.rotation.z = ang;
        recoilPivot.add(prong);
    }
    prongGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelTipZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-1.36 * S, 0.42 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [1.36 * S, 0.42 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, bastionDeck, pedestal], { name: 'col_bastion_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bustle], { name: 'col_turret_housing', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([breechBlock, muzzleCrown], { name: 'col_cannon_barrel', type: 'box', parentNode: barrelPitchOffset, layer: 'mechanism' });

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