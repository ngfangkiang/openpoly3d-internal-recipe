// Asset: floating_weapon_mod_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked)
// Modular hovering combat-support drone with ducted hover rotors, spinning core, and underslung weapon mod turret.

export const meta = {
    id: 'floating_weapon_mod_drone',
    name: 'Floating Weapon Mod Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'weapon_mod_platform', 'hover_drone'],
    sceneTags: ['drone', 'weapon_mod', 'sci_fi', 'hover', 'turret', 'space_pack', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'stealth_graphite', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorPodCount: { type: 'select', group: 'structure', default: 'quad', options: ['dual', 'quad'] },
        weaponModLoadout: { type: 'select', group: 'structure', default: 'rail_cannon', options: ['rail_cannon', 'dual_blaster', 'sensor_jammer'] },
        hasTopModRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Quad Rail Drone',
            values: { colorway: 'orbital_white', accentColor: '', rotorPodCount: 'quad', weaponModLoadout: 'rail_cannon', hasTopModRail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Dual Recon Jammer',
            values: { colorway: 'stealth_graphite', accentColor: '', rotorPodCount: 'dual', weaponModLoadout: 'sensor_jammer', hasTopModRail: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hazard Twin-Blaster',
            values: { colorway: 'hazard_amber', accentColor: '', rotorPodCount: 'quad', weaponModLoadout: 'dual_blaster', hasTopModRail: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Active Core',
            values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', rotorPodCount: 'quad', weaponModLoadout: 'rail_cannon', hasTopModRail: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Dual-Pod Assault Blaster',
            values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', rotorPodCount: 'dual', weaponModLoadout: 'dual_blaster', hasTopModRail: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['modular_weapon_workbench', 'orbital_ammo_supply_pod', 'autonomous_sentry_turret', 'tactical_holo_target_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'stealth_graphite', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorPodCount = pick(options.rotorPodCount, ['dual', 'quad'], 'quad');
    const weaponModLoadout = pick(options.weaponModLoadout, ['rail_cannon', 'dual_blaster', 'sensor_jammer'], 'rail_cannon');
    const hasTopModRail = options.hasTopModRail !== undefined ? Boolean(options.hasTopModRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorPodCount, weaponModLoadout, hasTopModRail, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', rubber: '#262B33', metal: '#B8C4D0', rotor: '#525964', brass: '#D4A24C', glow: '#00E5FF' },
        stealth_graphite: { armor: '#343B46', frame: '#20252E', rubber: '#181C22', metal: '#7E8A99', rotor: '#48505C', brass: '#B88940', glow: '#FF3B6B' },
        hazard_amber: { armor: '#E09A2B', frame: '#323842', rubber: '#22262D', metal: '#B4C0CC', rotor: '#444B56', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullW: 0.56 * S,
        hullH: 0.28 * S,
        hullL: 0.74 * S,
        rCore: 0.115 * S,
        rPod: 0.175 * S,
        rRotor: 0.138 * S,
        podH: 0.088 * S,
        podArmX: (rotorPodCount === 'quad' ? 0.44 : 0.48) * S,
        podArmZ: (rotorPodCount === 'quad' ? 0.31 : 0.02) * S,
        podY: 0.065 * S,
        turretY: -0.185 * S,
        turretZ: 0.05 * S,
        rTurret: 0.125 * S,
        cradleDrop: 0.082 * S,
        recoilStroke: 0.065 * S
    });

    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.66, metalness: 0.16, hdrMetalness: 0.38,
        microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.rotor);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.32);
            setNightEmissive(matByName.mat_drone_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'hover_chassis', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.045 * S, bobHz: 0.85 }
    }));

    // Primary sculpted fuselage via 6-station faceted loft along +Z
    const sHull = [
        [-0.22, -0.10], [0.22, -0.10], [0.28, -0.02], [0.24, 0.11],
        [0.14, 0.145], [-0.14, 0.145], [-0.24, 0.11], [-0.28, -0.02]
    ];
    const hullLoftGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, 0.01 * S, -0.37 * S],
            [0, 0.005 * S, -0.24 * S],
            [0, 0, 0.0 * S],
            [0, -0.005 * S, 0.22 * S],
            [0, -0.012 * S, 0.37 * S]
        ],
        [
            { t: 0.0, profile: sHull, scaleX: 0.68 * S, scaleY: 0.72 * S },
            { t: 0.22, profile: sHull, scaleX: 0.96 * S, scaleY: 0.95 * S },
            { t: 0.52, profile: sHull, scaleX: 1.05 * S, scaleY: 1.02 * S },
            { t: 0.80, profile: sHull, scaleX: 0.94 * S, scaleY: 0.92 * S },
            { t: 1.0, profile: sHull, scaleX: 0.62 * S, scaleY: 0.66 * S }
        ],
        { tubularSeg: lodSeg(14, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const mainHull = markNamedPart(makeMesh('drone_main_hull', hullLoftGeo, matArmor));
    chassisPivot.add(mainHull);

    // Dorsal armor carapace plate
    const carapace = markNamedPart(makeMesh(
        'drone_dorsal_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.055 * S, 0.52 * S, 0.016 * S, 2, 2.5)),
        matFrame
    ));
    carapace.position.set(0, 0.135 * S, -0.02 * S);
    chassisPivot.add(carapace);

    // Ventral armored belly pan & slew ring base
    const bellyPan = makeMesh(
        'drone_ventral_belly',
        makeRoundedBox(0.42 * S, 0.055 * S, 0.54 * S, 0.015 * S, 2, 2.5),
        matFrame
    );
    bellyPan.position.set(0, -0.105 * S, -0.01 * S);
    chassisPivot.add(bellyPan);

    const bumperGeo = makeRoundedBox(0.32 * S, 0.042 * S, 0.055 * S, 0.014 * S, 2, 2.4);
    const frontBumper = makeMesh('drone_front_bumper', bumperGeo, matRubber);
    frontBumper.position.set(0, -0.072 * S, 0.345 * S);
    const rearBumper = makeMesh('drone_rear_bumper', bumperGeo, matRubber);
    rearBumper.position.set(0, -0.055 * S, -0.345 * S);
    chassisPivot.add(frontBumper, rearBumper);
    bumperGeo.dispose();

    // Forward optical sensor bay (+Z face)
    const sensorBay = markNamedPart(makeMesh(
        'drone_front_sensor_bay',
        makeRecessedPanel(0.26 * S, 0.11 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    sensorBay.position.set(0, 0.002 * S, 0.34 * S);
    chassisPivot.add(sensorBay);

    const opticLens = makeMesh(
        'drone_optic_lens',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S], [0.026 * S, 0.032 * S], [0, 0.036 * S]], lodSeg(14, 10)),
        matGlass, false
    );
    opticLens.rotation.x = Math.PI * 0.5;
    opticLens.position.set(0, 0.002 * S, 0.355 * S);
    chassisPivot.add(opticLens);

    const opticRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, lodSeg(16, 10));
    const opticRing = makeMesh('drone_optic_glow_ring', opticRingGeo, matGlow, false);
    opticRing.position.set(0, 0.002 * S, 0.362 * S);
    chassisPivot.add(opticRing);
    opticRingGeo.dispose();

    const microLensGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0, 0.018 * S]], 10);
    for (const sx of [-1, 1]) {
        const ml = makeMesh(`drone_rangefinder_${sx > 0 ? 'l' : 'r'}`, microLensGeo, matMetal);
        ml.rotation.x = Math.PI * 0.5;
        ml.position.set(sx * 0.075 * S, 0.002 * S, 0.358 * S);
        chassisPivot.add(ml);
    }
    microLensGeo.dispose();

    // Recessed side weapon-mod bays (+X / -X)
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bay = makeMesh(
            `drone_side_bay_${sideTag}`,
            makeRecessedPanel(0.065 * S, 0.13 * S, 0.32 * S, 0.018 * S, 0.028 * S, 0.007 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matFrame
        );
        bay.position.set(sx * 0.258 * S, 0.008 * S, 0.0 * S);
        chassisPivot.add(bay);

        const strip = makeMesh(
            `drone_side_led_${sideTag}`,
            makeRoundedBox(0.016 * S, 0.018 * S, 0.16 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        strip.position.set(sx * 0.278 * S, 0.036 * S, 0.04 * S);
        chassisPivot.add(strip);
    }

    // Rear exhaust heat-sink louvers & docking port (-Z face)
    const finGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.055 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`drone_rear_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, -0.028 * S + i * 0.032 * S, -0.355 * S);
        fin.rotation.x = 0.18;
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const rearPort = makeMesh(
        'drone_rear_dock_port',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0.036 * S, 0.022 * S], [0.036 * S, 0.05 * S], [0, 0.05 * S]], 12),
        matBrass
    );
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(0, -0.055 * S, -0.345 * S);
    chassisPivot.add(rearPort);

    // Dorsal energy core bay + spinning core_pivot
    const coreRingBase = makeMesh(
        'drone_core_bezel',
        makeLatheProfile([[0, 0], [L.rCore * 1.18, 0], [L.rCore * 1.18, 0.034 * S], [L.rCore * 0.92, 0.044 * S], [0, 0.044 * S]], lodSeg(16, 12)),
        matMetal
    );
    coreRingBase.position.set(0, 0.145 * S, -0.04 * S);
    chassisPivot.add(coreRingBase);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, 0.195 * S, -0.04 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystal = markNamedPart(makeMesh(
        'drone_core_capacitor',
        makeLatheProfile([[0, -0.032 * S], [0.055 * S, -0.022 * S], [0.072 * S, 0], [0.055 * S, 0.028 * S], [0, 0.038 * S]], 10),
        matGlow, false
    ));
    corePivot.add(coreCrystal);

    const coreGyroGeo = new THREE.TorusGeometry(L.rCore * 0.86, 0.013 * S, 8, lodSeg(18, 12));
    coreGyroGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('drone_core_gyro_ring', coreGyroGeo, matBrass));
    coreGyroGeo.dispose();

    const coreFinGeo = makeRoundedBox(0.022 * S, 0.038 * S, 0.045 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const cf = makeMesh(`drone_core_vane_${i + 1}`, coreFinGeo, matRotor);
        cf.position.set(Math.sin(ang) * L.rCore * 0.78, 0.005 * S, Math.cos(ang) * L.rCore * 0.78);
        cf.rotation.y = ang;
        corePivot.add(cf);
    }
    coreFinGeo.dispose();

    // Hero Asymmetry: Left dorsal telemetry antenna (+X) & Right quick-swap weapon mod battery (-X)
    const antBase = makeMesh('drone_antenna_mount_l', makeRoundedBox(0.055 * S, 0.045 * S, 0.065 * S, 0.01 * S, 1, 2.5), matMetal);
    antBase.position.set(0.18 * S, 0.148 * S, -0.22 * S);
    chassisPivot.add(antBase);

    const antMast = makeStrutBetween('drone_antenna_mast_l', [0.18 * S, 0.155 * S, -0.22 * S], [0.21 * S, 0.375 * S, -0.27 * S], [0.012 * S, 0.006 * S], matMetal, { embed: 0.015 * S, parent: chassisPivot });
    void antMast;
    const antTip = makeMesh('drone_antenna_beacon_l', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    antTip.position.set(0.21 * S, 0.382 * S, -0.27 * S);
    chassisPivot.add(antTip);

    const modCell = markNamedPart(makeMesh(
        'drone_mod_battery_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.18 * S, 0.014 * S, 2, 2.4)),
        matBrass
    ));
    modCell.position.set(-0.295 * S, 0.045 * S, -0.10 * S);
    chassisPivot.add(modCell);
    const modCellLatch = makeMesh('drone_mod_battery_latch_r', makeRoundedBox(0.032 * S, 0.038 * S, 0.08 * S, 0.006 * S, 1, 2.5), matRubber);
    modCellLatch.position.set(-0.332 * S, 0.045 * S, -0.10 * S);
    chassisPivot.add(modCellLatch);

    // Optional dorsal tactical weapon-mod docking rail
    if (hasTopModRail) {
        const railBase = markNamedPart(makeMesh(
            'drone_top_mod_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.032 * S, 0.24 * S, 0.006 * S, 1, 2.6)),
            matMetal
        ));
        railBase.position.set(0, 0.175 * S, 0.17 * S);
        chassisPivot.add(railBase);

        const lugGeo = makeRoundedBox(0.106 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.6);
        for (let i = 0; i < 4; i++) {
            const lug = makeMesh(`drone_rail_lug_${i + 1}`, lugGeo, matFrame);
            lug.position.set(0, 0.194 * S, 0.095 * S + i * 0.05 * S);
            chassisPivot.add(lug);
        }
        lugGeo.dispose();

        const guardBarL = makeStrutBetween('drone_core_guard_l', [0.14 * S, 0.14 * S, -0.18 * S], [0.14 * S, 0.225 * S, 0.08 * S], 0.014 * S, matFrame, { embed: 0.018 * S, parent: chassisPivot });
        const guardBarR = makeStrutBetween('drone_core_guard_r', [-0.14 * S, 0.14 * S, -0.18 * S], [-0.14 * S, 0.225 * S, 0.08 * S], 0.014 * S, matFrame, { embed: 0.018 * S, parent: chassisPivot });
        void guardBarL; void guardBarR;
    }

    // Decals: Top-down ID stencil & rear circular status gauge
    const matTopStencil = makeCanvasDecal('mat_drone_id_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MOD-09', w * 0.5, h * 0.52, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('WEAPON DRONE', w * 0.5, h * 0.78, w - 80);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('drone_top_id_decal', carapace, matTopStencil, [0.22 * S, 0.11 * S], {
        face: '+y', offsetUV: [0, 0.17 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const matCoreGauge = makeCanvasDecal('mat_drone_status_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.8, Math.PI * 0.35); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('drone_rear_dial_decal', rearPort, matCoreGauge, [0.062 * S, 0.062 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // Ducted Hover Thruster Pods (2 or 4)
    const podCoords = rotorPodCount === 'quad'
        ? [
            { tag: 'fl', x: L.podArmX, z: L.podArmZ, spinDir: 1 },
            { tag: 'fr', x: -L.podArmX, z: L.podArmZ, spinDir: -1 },
            { tag: 'rl', x: L.podArmX, z: -L.podArmZ, spinDir: -1 },
            { tag: 'rr', x: -L.podArmX, z: -L.podArmZ, spinDir: 1 }
        ]
        : [
            { tag: 'l', x: L.podArmX, z: L.podArmZ, spinDir: 1 },
            { tag: 'r', x: -L.podArmX, z: L.podArmZ, spinDir: -1 }
        ];

    const shroudGeo = makeLatheProfile([
        [L.rPod * 0.84, -L.podH * 0.5],
        [L.rPod * 1.02, -L.podH * 0.42],
        [L.rPod * 1.06, 0],
        [L.rPod * 1.02, L.podH * 0.42],
        [L.rPod * 0.86, L.podH * 0.5],
        [L.rPod * 0.80, L.podH * 0.35],
        [L.rPod * 0.80, -L.podH * 0.35],
        [L.rPod * 0.84, -L.podH * 0.5]
    ], lodSeg(20, 12));
    const thrusterRingGeo = new THREE.TorusGeometry(L.rPod * 0.85, 0.011 * S, 8, lodSeg(18, 12));
    thrusterRingGeo.rotateX(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.028 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0.016 * S, 0.042 * S], [0, 0.046 * S]], 12);
    const bladeGeo = makeRoundedBox(L.rRotor * 0.88, 0.011 * S, 0.042 * S, 0.003 * S, 1, 2.6);
    const collarGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.014 * S, 1, 2.5);

    podCoords.forEach((pod, idx) => {
        const rootX = Math.sign(pod.x) * 0.21 * S;
        const rootZ = pod.z * 0.52;
        makeStrutBetween(
            `drone_boom_${pod.tag}`,
            [rootX, 0.025 * S, rootZ],
            [pod.x * 0.82, L.podY, pod.z * 0.88],
            [0.032 * S, 0.024 * S],
            matFrame,
            { embed: 0.03 * S, parent: chassisPivot }
        );

        const collar = makeMesh(`drone_boom_collar_${pod.tag}`, collarGeo, matMetal);
        collar.position.set(rootX, 0.028 * S, rootZ);
        chassisPivot.add(collar);

        const shroud = markNamedPart(makeMesh(`drone_duct_shroud_${pod.tag}`, shroudGeo, matArmor));
        shroud.position.set(pod.x, L.podY, pod.z);
        chassisPivot.add(shroud);

        const glowRing = makeMesh(`drone_thruster_glow_${pod.tag}`, thrusterRingGeo, matGlow, false);
        glowRing.position.set(pod.x, L.podY - L.podH * 0.44, pod.z);
        chassisPivot.add(glowRing);

        // 3 stator vanes bridging shroud to central rotor bearing
        for (let s = 0; s < 3; s++) {
            const a = (s * Math.PI * 2) / 3;
            makeStrutBetween(
                `drone_stator_${pod.tag}_${s + 1}`,
                [pod.x + Math.cos(a) * L.rPod * 0.84, L.podY - 0.022 * S, pod.z + Math.sin(a) * L.rPod * 0.84],
                [pod.x, L.podY - 0.022 * S, pod.z],
                0.009 * S,
                matFrame,
                { embed: 0.012 * S, parent: chassisPivot }
            );
        }

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${idx + 1}_pivot`, chassisPivot, [pod.x, L.podY + 0.004 * S, pod.z], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: pod.spinDir * 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rotorPivot.add(makeMesh(`drone_rotor_hub_${pod.tag}`, hubGeo, matRotor));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) / 2;
            const blade = makeMesh(`drone_rotor_blade_${pod.tag}_${b + 1}`, bladeGeo, matRotor);
            blade.position.set(Math.cos(ang) * L.rRotor * 0.48, 0, Math.sin(ang) * L.rRotor * 0.48);
            blade.rotation.set(0.28 * pod.spinDir, -ang, 0);
            rotorPivot.add(blade);
        }

        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [pod.x, L.podY - L.podH * 0.52, pod.z], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    });
    shroudGeo.dispose();
    thrusterRingGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    collarGeo.dispose();

    // Underslung 360-degree Weapon Mod Turret (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const slewBase = makeMesh(
        'drone_slew_ring',
        makeLatheProfile([[0, 0], [L.rTurret * 1.12, 0], [L.rTurret * 1.12, 0.042 * S], [L.rTurret * 0.96, 0.052 * S], [0, 0.052 * S]], 16),
        matMetal
    );
    slewBase.position.set(0, L.turretY + 0.025 * S, L.turretZ);
    chassisPivot.add(slewBase);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretCollar = makeMesh(
        'drone_turret_collar',
        makeLatheProfile([[0, -0.024 * S], [L.rTurret, -0.024 * S], [L.rTurret, 0.028 * S], [0, 0.028 * S]], 16),
        matFrame
    );
    turretYawPivot.add(turretCollar);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.052 * S, 0.015 * S], [0.056 * S, 0.015 * S], [0.042 * S, -L.cradleDrop - 0.025 * S], [-0.042 * S, -L.cradleDrop - 0.025 * S]],
        0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`drone_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sx * 0.095 * S, 0, 0.01 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, -L.cradleDrop, 0.015 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 15] }
    }));

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const receiver = markNamedPart(makeMesh(
        'drone_weapon_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.105 * S, 0.24 * S, 0.016 * S, 2, 2.5)),
        matFrame
    ));
    receiver.position.set(0, 0, 0.02 * S);
    recoilPivot.add(receiver);

    let muzzleZ = 0.44 * S;
    if (weaponModLoadout === 'rail_cannon') {
        const railGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.34 * S, 0.006 * S, 1, 2.6);
        const topRail = makeMesh('drone_rail_upper', railGeo, matMetal);
        topRail.position.set(0, 0.028 * S, 0.26 * S);
        const botRail = makeMesh('drone_rail_lower', railGeo, matMetal);
        botRail.position.set(0, -0.028 * S, 0.26 * S);
        recoilPivot.add(topRail, botRail);
        railGeo.dispose();

        const coilCore = makeMesh('drone_rail_plasma_core', makeRoundedBox(0.024 * S, 0.022 * S, 0.30 * S, 0.004 * S, 1, 2.5), matGlow, false);
        coilCore.position.set(0, 0, 0.25 * S);
        recoilPivot.add(coilCore);

        const brake = makeMesh('drone_rail_muzzle_brake', makeRoundedBox(0.064 * S, 0.072 * S, 0.068 * S, 0.01 * S, 1, 2.5), matBrass);
        brake.position.set(0, 0, 0.42 * S);
        recoilPivot.add(brake);
        muzzleZ = 0.46 * S;
    } else if (weaponModLoadout === 'dual_blaster') {
        const barrelGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.24 * S], [0.032 * S, 0.24 * S], [0.032 * S, 0.28 * S], [0, 0.28 * S]], 12);
        const tipGlowGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const bMesh = makeMesh(`drone_blaster_barrel_${side}`, barrelGeo, matMetal);
            bMesh.rotation.x = Math.PI * 0.5;
            bMesh.position.set(sx * 0.044 * S, 0, 0.12 * S);
            recoilPivot.add(bMesh);

            const tGlow = makeMesh(`drone_blaster_ring_${side}`, tipGlowGeo, matGlow, false);
            tGlow.position.set(sx * 0.044 * S, 0, 0.38 * S);
            recoilPivot.add(tGlow);
        }
        barrelGeo.dispose();
        tipGlowGeo.dispose();
        muzzleZ = 0.41 * S;
    } else {
        const dishGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.015 * S], [0.098 * S, 0.062 * S], [0.104 * S, 0.074 * S], [0.088 * S, 0.074 * S], [0.035 * S, 0.032 * S], [0, 0.024 * S]], 16);
        const dish = markNamedPart(makeMesh('drone_jammer_dish', dishGeo, matArmor));
        dish.rotation.x = Math.PI * 0.5;
        dish.position.set(0, 0, 0.13 * S);
        recoilPivot.add(dish);
        dishGeo.dispose();

        const emitter = makeMesh('drone_jammer_emitter', new THREE.SphereGeometry(0.034 * S, 12, 10), matGlow, false);
        emitter.position.set(0, 0, 0.22 * S);
        recoilPivot.add(emitter);
        muzzleZ = 0.26 * S;
    }

    // Chunky carapace bolts for tertiary mechanical detail
    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`drone_hull_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.145 * S, 0.158 * S, sz * 0.21 * S - 0.02 * S);
            chassisPivot.add(bolt);
        }
    }
    boltGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('underbarrel_slot', barrelPitchPivot, [0, -0.062 * S, 0.06 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'tool'] });
    addSocket('optic_rail', chassisPivot, [0, hasTopModRail ? 0.205 * S : 0.165 * S, 0.17 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('port_a', chassisPivot, [0, -0.055 * S, -0.40 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([mainHull, carapace, bellyPan], { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_drone_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(chassisPivot, { name: 'col_drone_envelope', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}