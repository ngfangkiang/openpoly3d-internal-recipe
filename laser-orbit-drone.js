// Asset: laser_orbit_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Autonomous orbital laser drone with radial-Y gyro ring, dual-axis laser turret, and tripod skids.

export const meta = {
    id: 'laser_orbit_drone',
    name: 'Laser Orbit Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['drone', 'laser', 'orbit', 'space', 'scifi', 'turret', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'stealth_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        emitterCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasSensorArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Tri-Pod',
            values: { colorway: 'orbital_white', accentColor: '', emitterCount: 3, hasArmorShroud: true, hasSensorArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Twin-Emitter Scout',
            values: { colorway: 'stealth_cobalt', accentColor: '', emitterCount: 2, hasArmorShroud: false, hasSensorArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Quad-Laser Sentinel',
            values: { colorway: 'hazard_amber', accentColor: '', emitterCount: 4, hasArmorShroud: true, hasSensorArray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Laser Array',
            values: { colorway: 'stealth_cobalt', accentColor: '#00E5FF', emitterCount: 3, hasArmorShroud: true, hasSensorArray: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Frame Quad-Orbiter',
            values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', emitterCount: 4, hasArmorShroud: false, hasSensorArray: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_relay_beacon', 'plasma_defense_turret', 'docking_charge_pad', 'recon_hover_probe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'stealth_cobalt', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const emitterCount = clampInt(options.emitterCount, 2, 4, 3);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasSensorArray = options.hasSensorArray !== undefined ? Boolean(options.hasSensorArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, emitterCount, hasArmorShroud, hasSensorArray, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', ring: '#9AA8B8', rubber: '#252932', glow: '#00E5FF', glass: '#8FD3F4' },
        stealth_cobalt: { armor: '#2D4870', frame: '#242A34', metal: '#98A8BC', ring: '#4D6A92', rubber: '#1E222A', glow: '#FF3B6B', glass: '#7CC6F2' },
        hazard_amber: { armor: '#D98E2B', frame: '#323842', metal: '#C4CCD4', ring: '#D4A24C', rubber: '#23272F', glow: '#FF9E2C', glass: '#9CE0F6' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        emitterCount,
        hasArmorShroud,
        hasSensorArray,
        coreY: 0.68 * S,
        rCore: 0.34 * S,
        rOrbit: 0.68 * S,
        rRingTube: 0.044 * S,
        rFootSpread: 0.46 * S,
        rFoot: 0.095 * S,
        footH: 0.065 * S,
        turretBaseY: 0.98 * S,
        trunnionY: 0.13 * S,
        rTurret: 0.20 * S,
        rBarrel: 0.048 * S,
        rOptic: 0.145 * S,
        recoilStroke: 0.09 * S
    });

    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.62, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matOrbitRing = makeMat('mat_drone_orbit_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_drone_telemetry_dial', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.75, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORB-01', w * 0.5, h * 0.52, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_drone_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LASER ARRAY', w * 0.5, h * 0.38, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CLASS IV · MK-II', w * 0.5, h * 0.70, w * 0.82);
    }, {
        width: 256, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_orbit_ring) matByName.mat_drone_orbit_ring.color.set(p.ring);
        if (matByName.mat_drone_glass) matByName.mat_drone_glass.color.set(p.glass);
        if (matByName.mat_drone_emissive) {
            matByName.mat_drone_emissive.color.set(g);
            setDayEmissive(matByName.mat_drone_emissive, g, 0.35);
            setNightEmissive(matByName.mat_drone_emissive, g, 1.60);
        }
    });

    // Primary single-root chassis pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    // Central armored spherical-faceted drone hull (watertight lathe)
    const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.29 * S],
        [0.16 * S, -0.28 * S],
        [0.27 * S, -0.21 * S],
        [0.33 * S, -0.09 * S],
        [0.31 * S, -0.05 * S],
        [0.31 * S, 0.05 * S],
        [0.34 * S, 0.10 * S],
        [0.29 * S, 0.22 * S],
        [0.21 * S, 0.29 * S],
        [0, 0.31 * S]
    ], lodSeg(24, 16)));
    const coreHull = markNamedPart(makeMesh('drone_core_hull', hullGeo, matArmor));
    coreHull.position.set(0, L.coreY, 0);
    chassisPivot.add(coreHull);
    hullGeo.dispose();

    // Equatorial stator bearing raceway (stationary inner track for orbital ring)
    const statorGeo = makeLatheProfile([
        [0, -0.062 * S],
        [0.345 * S, -0.062 * S],
        [0.365 * S, -0.045 * S],
        [0.365 * S, 0.045 * S],
        [0.345 * S, 0.062 * S],
        [0, 0.062 * S]
    ], lodSeg(24, 16));
    const statorCollar = makeMesh('drone_stator_collar', statorGeo, matFrame);
    statorCollar.position.set(0, L.coreY, 0);
    chassisPivot.add(statorCollar);
    statorGeo.dispose();

    // Upper crown collar supporting the turret slew ring
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.23 * S, 0.04 * S],
        [0.205 * S, 0.065 * S],
        [0, 0.065 * S]
    ], lodSeg(20, 14)));
    const crownCap = makeMesh('drone_crown_cap', crownGeo, matFrame);
    crownCap.position.set(0, L.coreY + 0.255 * S, 0);
    chassisPivot.add(crownCap);
    crownGeo.dispose();

    // Ventral hover thruster bell + recessed plasma glow core
    const thrusterGeo = makeLatheProfile([
        [0, 0.09 * S],
        [0.14 * S, 0.09 * S],
        [0.11 * S, 0.03 * S],
        [0.16 * S, -0.08 * S],
        [0.14 * S, -0.08 * S],
        [0.095 * S, 0.01 * S],
        [0, 0.01 * S]
    ], lodSeg(18, 12));
    const ventralThruster = markNamedPart(makeMesh('drone_ventral_thruster', thrusterGeo, matFrame));
    ventralThruster.position.set(0, L.coreY - 0.31 * S, 0);
    chassisPivot.add(ventralThruster);
    thrusterGeo.dispose();

    const thrusterCoreGeo = new THREE.SphereGeometry(0.085 * S, lodSeg(14, 10), lodSeg(10, 8));
    thrusterCoreGeo.scale(1, 0.45, 1);
    const thrusterGlow = makeMesh('drone_thruster_glow', thrusterCoreGeo, matGlow, false);
    thrusterGlow.position.set(0, L.coreY - 0.32 * S, 0);
    chassisPivot.add(thrusterGlow);
    thrusterCoreGeo.dispose();

    // Front recessed optic housing + energy core pivot (+Z front)
    const opticBezelGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rOptic + 0.025 * S, -0.04 * S],
        [L.rOptic + 0.025 * S, 0.045 * S],
        [L.rOptic, 0.065 * S],
        [L.rOptic * 0.78, 0.065 * S],
        [L.rOptic * 0.78, 0.015 * S],
        [0, 0.015 * S]
    ], lodSeg(20, 14));
    opticBezelGeo.rotateX(Math.PI * 0.5);
    const opticBezel = markNamedPart(makeMesh('drone_optic_bezel', opticBezelGeo, matFrame));
    opticBezel.position.set(0, L.coreY + 0.135 * S, 0.285 * S);
    opticBezel.rotation.x = -0.22;
    chassisPivot.add(opticBezel);
    opticBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.coreY + 0.135 * S, 0.315 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreCrystalGeo = new THREE.SphereGeometry(L.rOptic * 0.62, lodSeg(14, 10), lodSeg(10, 8));
    coreCrystalGeo.scale(1, 1, 0.62);
    corePivot.add(makeMesh('drone_energy_core', coreCrystalGeo, matGlow, false));
    coreCrystalGeo.dispose();

    const opticGlassGeo = new THREE.SphereGeometry(L.rOptic * 0.80, lodSeg(16, 12), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.55);
    opticGlassGeo.rotateX(Math.PI * 0.5);
    const opticGlass = makeMesh('drone_optic_glass', opticGlassGeo, matGlass, false);
    opticGlass.position.set(0, L.coreY + 0.14 * S, 0.305 * S);
    opticGlass.rotation.x = -0.22;
    chassisPivot.add(opticGlass);
    opticGlassGeo.dispose();

    // Rear recessed cooling manifold & ID stencil (-Z back-3/4 detail)
    const rearBlockGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.16 * S, 0.09 * S, 0.025 * S, 0.022 * S, 0.012 * S, { face: '-z' }));
    const rearManifold = markNamedPart(makeMesh('drone_rear_manifold', rearBlockGeo, matFrame));
    rearManifold.position.set(0, L.coreY - 0.145 * S, -0.285 * S);
    chassisPivot.add(rearManifold);
    rearBlockGeo.dispose();

    mountSurfaceDecal('drone_rear_id_decal', rearManifold, matStencilDecal, [0.21 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.022 * S, parent: chassisPivot
    });

    // Side docking / power ports (-X / +X below orbital ring sweep)
    const portGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.028 * S],
        [0.052 * S, 0.028 * S],
        [0.052 * S, 0.085 * S],
        [0.036 * S, 0.085 * S],
        [0.036 * S, 0.055 * S],
        [0, 0.055 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`drone_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.275 * S, L.coreY - 0.155 * S, 0);
        chassisPivot.add(portMesh);
    }
    portGeo.dispose();

    // Tripod landing skids (120-deg spread, solid mechanical bridges to y=0)
    const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 0.94, L.footH * 0.45],
        [L.rFoot * 0.68, L.footH],
        [0, L.footH]
    ], lodSeg(16, 12)));
    const jointGeo = new THREE.SphereGeometry(0.044 * S, lodSeg(12, 8), lodSeg(10, 8));
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pHip = [cosA * 0.21 * S, L.coreY - 0.22 * S, sinA * 0.21 * S];
        const pKnee = [cosA * 0.37 * S, L.coreY - 0.39 * S, sinA * 0.37 * S];
        const pFoot = [cosA * L.rFootSpread, L.footH * 0.65, sinA * L.rFootSpread];

        makeStrutBetween(`drone_leg_upper_${i + 1}`, pHip, pKnee, [0.036 * S, 0.028 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: chassisPivot });
        makeStrutBetween(`drone_leg_lower_${i + 1}`, pKnee, pFoot, [0.026 * S, 0.022 * S], matMetal, { embed: 0.025 * S, radialSeg: 10, parent: chassisPivot });

        const kneeMesh = makeMesh(`drone_leg_joint_${i + 1}`, jointGeo, matArmor);
        kneeMesh.position.set(pKnee[0], pKnee[1], pKnee[2]);
        chassisPivot.add(kneeMesh);

        const padMesh = makeMesh(`drone_foot_pad_${i + 1}`, footPadGeo, matRubber);
        padMesh.position.set(pFoot[0], 0, pFoot[2]);
        chassisPivot.add(padMesh);
    }
    footPadGeo.dispose();
    jointGeo.dispose();

    // Optional Structure Knob 1: Segmented armored hull shroud + cooling fins
    if (hasArmorShroud) {
        const cheekGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.17 * S, 0.036 * S, 1.35, 0.85, { segX: 8, segY: 6, oval: 0.28 }));
        for (const sgn of [-1, 1]) {
            const cheek = markNamedPart(makeMesh(`drone_armor_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
            cheek.position.set(sgn * 0.295 * S, L.coreY + 0.145 * S, 0.04 * S);
            cheek.rotation.y = sgn * Math.PI * 0.5;
            cheek.rotation.x = -0.18;
            chassisPivot.add(cheek);
        }
        cheekGeo.dispose();

        const finGeo = makeRoundedBox(0.22 * S, 0.022 * S, 0.065 * S, 0.006 * S, 1, 2.5);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`drone_rear_fin_${f + 1}`, finGeo, matMetal);
            fin.position.set(0, L.coreY + 0.115 * S + f * 0.052 * S, -0.315 * S + f * 0.022 * S);
            chassisPivot.add(fin);
        }
        finGeo.dispose();
    }

    // Optional Structure Knob 2: Asymmetric lower-flank telemetry transceiver + status beacon (strictly below orbital ring sweep)
    if (hasSensorArray) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.15 * S, 0.022 * S, 2, 2.5));
        const sensorPod = markNamedPart(makeMesh('drone_telemetry_pod', podGeo, matFrame));
        sensorPod.position.set(0.28 * S, L.coreY - 0.17 * S, -0.16 * S);
        sensorPod.rotation.y = 0.52;
        chassisPivot.add(sensorPod);
        podGeo.dispose();

        makeStrutBetween('drone_telemetry_mast', [0.29 * S, L.coreY - 0.21 * S, -0.19 * S], [0.43 * S, L.coreY - 0.34 * S, -0.29 * S], [0.016 * S, 0.009 * S], matMetal, { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot });

        const beaconMesh = makeMesh('drone_telemetry_beacon', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        beaconMesh.position.set(0.43 * S, L.coreY - 0.34 * S, -0.29 * S);
        chassisPivot.add(beaconMesh);

        const dialCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0, 0.018 * S]], 16);
        dialCapGeo.rotateZ(-Math.PI * 0.5);
        const dialCap = makeMesh('drone_telemetry_dial_cap', dialCapGeo, matMetal);
        dialCap.position.set(0.325 * S, L.coreY - 0.17 * S, -0.135 * S);
        dialCap.rotation.y = 0.52;
        chassisPivot.add(dialCap);
        dialCapGeo.dispose();

        mountSurfaceDecal('drone_telemetry_dial_face', dialCap, matDialDecal, [0.112 * S, 0.112 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
        });
    }

    // Concentric Orbital Laser Ring Assembly (centered at [0, 0, 0] on ring_outer_pivot, aoAxis: 'radial_y')
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', chassisPivot, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const orbitCollarGeo = makeLatheProfile([
        [0.33 * S, -0.036 * S],
        [0.395 * S, -0.036 * S],
        [0.41 * S, -0.024 * S],
        [0.41 * S, 0.024 * S],
        [0.395 * S, 0.036 * S],
        [0.33 * S, 0.036 * S]
    ], lodSeg(24, 16));
    ringOuterPivot.add(makeMesh('drone_orbit_collar', orbitCollarGeo, matOrbitRing));
    orbitCollarGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rOrbit, L.rRingTube, lodSeg(12, 8), lodSeg(36, 24));
    ringGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('drone_orbit_ring', ringGeo, matOrbitRing)));
    ringGeo.dispose();

    // Accent trim band on top of orbital ring (stepped cleanly in Y to prevent Z-fighting)
    const ringTrimGeo = new THREE.TorusGeometry(L.rOrbit, L.rRingTube * 0.42, 8, lodSeg(32, 20));
    ringTrimGeo.rotateX(Math.PI * 0.5);
    const ringTrim = makeMesh('drone_orbit_trim', ringTrimGeo, matFrame);
    ringTrim.position.y = L.rRingTube * 0.85;
    ringOuterPivot.add(ringTrim);
    ringTrimGeo.dispose();

    // Symmetrically spaced radial spokes + orbital laser emitter pods (0% centroid eccentricity)
    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.115 * S, 0.18 * S, 0.024 * S, 2, 2.5));
    const podLensGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.025 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]], 12);
    podLensGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < emitterCount; i++) {
        const ang = (i * Math.PI * 2) / emitterCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        makeStrutBetween(
            `drone_orbit_spoke_${i + 1}`,
            [cosA * 0.37 * S, 0, sinA * 0.37 * S],
            [cosA * (L.rOrbit - 0.015 * S), 0, sinA * (L.rOrbit - 0.015 * S)],
            [0.028 * S, 0.022 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: ringOuterPivot }
        );

        const podX = cosA * (L.rOrbit + 0.04 * S);
        const podZ = sinA * (L.rOrbit + 0.04 * S);
        const pod = makeMesh(`drone_orbit_pod_${i + 1}`, podHousingGeo, matArmor);
        pod.position.set(podX, 0, podZ);
        pod.rotation.y = Math.atan2(cosA, sinA);
        ringOuterPivot.add(pod);

        const lens = makeMesh(`drone_orbit_lens_${i + 1}`, podLensGeo, matGlow, false);
        lens.position.set(cosA * (L.rOrbit + 0.125 * S), 0, sinA * (L.rOrbit + 0.125 * S));
        lens.rotation.y = Math.atan2(cosA, sinA);
        ringOuterPivot.add(lens);
    }
    podHousingGeo.dispose();
    podLensGeo.dispose();

    // Dorsal Dual-Axis Pulse Laser Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretBaseY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTurret, 0],
        [L.rTurret * 0.94, 0.055 * S],
        [L.rTurret * 0.80, 0.075 * S],
        [0, 0.075 * S]
    ], lodSeg(20, 14)));
    turretYawPivot.add(makeMesh('drone_turret_slew', slewGeo, matMetal));
    slewGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.145 * S, 0.155 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`drone_turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.115 * S, 0.095 * S, -0.01 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.135 * S, 0.28 * S, 0.026 * S, 2, 2.5));
    const receiverMesh = markNamedPart(makeMesh('drone_cannon_receiver', receiverGeo, matArmor));
    receiverMesh.position.set(0, 0.015 * S, 0.02 * S);
    barrelPitchPivot.add(receiverMesh);
    receiverGeo.dispose();

    // Rear power cell on receiver (counterweight balance)
    const capCellGeo = makeRoundedBox(0.115 * S, 0.09 * S, 0.09 * S, 0.018 * S, 2, 2.5);
    const capCell = makeMesh('drone_cannon_capacitor', capCellGeo, matFrame);
    capCell.position.set(0, 0.02 * S, -0.155 * S);
    barrelPitchPivot.add(capCell);
    capCellGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.015 * S, 0.15 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rBarrel * 1.15, -0.04 * S],
        [L.rBarrel * 1.15, 0.12 * S],
        [L.rBarrel * 0.85, 0.14 * S],
        [L.rBarrel * 0.85, 0.27 * S],
        [L.rBarrel * 1.25, 0.28 * S],
        [L.rBarrel * 1.25, 0.34 * S],
        [L.rBarrel * 0.90, 0.36 * S],
        [0, 0.36 * S]
    ], lodSeg(16, 12));
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('drone_cannon_barrel', barrelGeo, matMetal)));
    barrelGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.12, 0.012 * S, 8, 16);
    for (let c = 0; c < 2; c++) {
        const coil = makeMesh(`drone_cannon_coil_${c + 1}`, coilGeo, matGlow, false);
        coil.position.set(0, 0, 0.175 * S + c * 0.065 * S);
        recoilPivot.add(coil);
    }
    coilGeo.dispose();

    const muzzleTipGeo = new THREE.SphereGeometry(L.rBarrel * 0.62, 12, 8);
    muzzleTipGeo.scale(1, 1, 0.5);
    const muzzleTip = makeMesh('drone_cannon_muzzle_glow', muzzleTipGeo, matGlow, false);
    muzzleTip.position.set(0, 0, 0.355 * S);
    recoilPivot.add(muzzleTip);
    muzzleTipGeo.dispose();

    // Standard Sockets (rotary_mechanism + space_pack)
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.375 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', chassisPivot, [-0.36 * S, L.coreY - 0.155 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0.36 * S, L.coreY - 0.155 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', chassisPivot, [0, L.coreY - 0.39 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // Analytical Physics Colliders (1–6 total)
    addAutoCollider(coreHull, { name: 'col_drone_chassis', type: 'sphere', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(ringOuterPivot, { name: 'col_orbit_ring', type: 'box', parentNode: ringOuterPivot, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_laser_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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