// Asset: binocular_rangefinder | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Tactical laser binocular rangefinder with dual roof-prism barrels, central ballistic OLED pod, rotary focus wheel, and optional showcase plinth & objective sunshades.
export const meta = {
    id: 'binocular_rangefinder',
    name: 'Tactical Laser Binocular Rangefinder',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_rangefinder', 'laser_telemetry'],
    sceneTags: ['optics', 'binoculars', 'rangefinder', 'laser', 'product', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'stealth_graphite', 'alpine_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.04, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasSunshades: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Field Showcase',
            values: { colorway: 'ranger_olive', accentColor: '', barrelLength: 0.86, hasPedestal: true, hasSunshades: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Unit',
            values: { colorway: 'stealth_graphite', accentColor: '', barrelLength: 0.72, hasPedestal: false, hasSunshades: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpine Long-Range Pro',
            values: { colorway: 'alpine_sand', accentColor: '', barrelLength: 1.04, hasPedestal: true, hasSunshades: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night LRF Active',
            values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', barrelLength: 0.90, hasPedestal: true, hasSunshades: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Bare Shrouded',
            values: { colorway: 'alpine_sand', accentColor: '#FF9E2C', barrelLength: 0.82, hasPedestal: false, hasSunshades: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['compact_spotting_scope', 'tactical_gps_handheld', 'rugged_field_compass', 'carbon_camera_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'stealth_graphite', 'alpine_sand'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.72, 1.04, 0.86);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasSunshades = options.hasSunshades !== undefined ? Boolean(options.hasSunshades) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasPedestal, hasSunshades, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { armor: '#4B5B44', grip: '#24292E', metal: '#555E68', brass: '#D4A24C', plinth: '#232830', lens: '#38B2AC', glow: '#00E5FF' },
        stealth_graphite: { armor: '#383F48', grip: '#1E2228', metal: '#74808E', brass: '#C69546', plinth: '#1E222A', lens: '#3B82F6', glow: '#00E5FF' },
        alpine_sand: { armor: '#C4AF8A', grip: '#2D2926', metal: '#4D555E', brass: '#D99B3E', plinth: '#2B2622', lens: '#38A169', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const halfLen = barrelLength * 0.5 * S;
    const rObj = 0.162 * S;
    const rMid = 0.128 * S;
    const rOcular = 0.104 * S;
    const plinthH = 0.145 * S;
    const bodyY = hasPedestal ? (plinthH + 0.255 * S + rObj) : (rObj + 0.03 * S);

    const L = strictLayout({
        S,
        halfLen,
        barrelLen: barrelLength * S,
        barrelX: 0.198 * S,
        bodyY,
        rObj,
        rMid,
        rOcular,
        rWheel: 0.068 * S,
        plinthW: 0.84 * S,
        plinthH,
        plinthD: 0.64 * S,
        podW: 0.25 * S,
        podH: 0.145 * S,
        podD: halfLen * 0.92,
        podY: bodyY + 0.148 * S,
        podZ: halfLen * 0.12,
        sunshadeLen: 0.135 * S,
        smooth: Math.min(2.6, Math.max(2.35, roleProfile.smoothness || 2.5))
    });

    const matArmor = makeMat('mat_bino_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.84, metalness: 0.04, microKind: 'rubber', aoMode: 'warm'
    });
    const matGrip = makeMat('mat_bino_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.88, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_bino_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bino_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.23, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_bino_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBaffle = makeMat('mat_bino_baffle', 'secondary_trim', {
        color: '#111922', roughness: 0.18, metalness: 0.34
    });
    const matLens = makeMat('mat_bino_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.72,
        depthWrite: false, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
    });
    const matLaserCore = makeMat('mat_bino_laser_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bino_armor) matByName.mat_bino_armor.color.set(p.armor);
        if (matByName.mat_bino_grip) matByName.mat_bino_grip.color.set(p.grip);
        if (matByName.mat_bino_metal) matByName.mat_bino_metal.color.set(p.metal);
        if (matByName.mat_bino_brass) matByName.mat_bino_brass.color.set(p.brass);
        if (matByName.mat_bino_plinth) matByName.mat_bino_plinth.color.set(p.plinth);
        if (matByName.mat_bino_lens) matByName.mat_bino_lens.color.set(p.lens);
        if (matByName.mat_bino_laser_core) {
            matByName.mat_bino_laser_core.color.set(g);
            setDayEmissive(matByName.mat_bino_laser_core, g, 0.35);
            setNightEmissive(matByName.mat_bino_laser_core, g, 1.55);
        }
    });

    const binoGroup = markNamedPart(mountPivotAtLocal('rangefinder_body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'showcase_body', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-25, 25] }
    }));

    const barrelProfile = [
        [0, -L.halfLen * 0.92],
        [L.rOcular * 0.86, -L.halfLen * 0.92],
        [L.rOcular * 1.02, -L.halfLen * 0.78],
        [L.rMid * 0.96, -L.halfLen * 0.56],
        [L.rMid * 1.03, -L.halfLen * 0.10],
        [L.rMid * 1.08, L.halfLen * 0.24],
        [L.rObj * 0.97, L.halfLen * 0.58],
        [L.rObj * 1.02, L.halfLen * 0.94],
        [L.rObj * 0.93, L.halfLen],
        [0, L.halfLen]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 24, null, 38);

    const gripSleeveProfile = [
        [0, -L.halfLen * 0.44],
        [L.rMid * 1.07, -L.halfLen * 0.44],
        [L.rMid * 1.11, -L.halfLen * 0.36],
        [L.rMid * 1.09, -L.halfLen * 0.14],
        [L.rMid * 1.13, 0.04 * S],
        [L.rMid * 1.11, L.halfLen * 0.36],
        [L.rMid * 1.06, L.halfLen * 0.42],
        [0, L.halfLen * 0.42]
    ];
    const gripSleeveGeo = makeLatheProfile(gripSleeveProfile, 22, null, 34);

    const objBezelProfile = [
        [0, L.halfLen * 0.90],
        [L.rObj * 1.06, L.halfLen * 0.90],
        [L.rObj * 1.08, L.halfLen * 1.02],
        [L.rObj * 0.92, L.halfLen * 1.05],
        [L.rObj * 0.84, L.halfLen * 0.97],
        [0, L.halfLen * 0.94]
    ];
    const objBezelGeo = makeLatheProfile(objBezelProfile, 24, null, 36);

    const objLensGeo = makeLatheProfile([
        [0, 0],
        [L.rObj * 0.82, 0],
        [L.rObj * 0.78, 0.018 * S],
        [L.rObj * 0.52, 0.034 * S],
        [0, 0.040 * S]
    ], 20, null, 45);

    const eyecupProfile = [
        [0, -L.halfLen * 0.88],
        [L.rOcular * 0.94, -L.halfLen * 0.88],
        [L.rOcular * 1.04, -L.halfLen * 0.98],
        [L.rOcular * 0.98, -L.halfLen * 1.18],
        [L.rOcular * 0.74, -L.halfLen * 1.21],
        [L.rOcular * 0.66, -L.halfLen * 1.08],
        [0, -L.halfLen * 1.06]
    ];
    const eyecupGeo = makeLatheProfile(eyecupProfile, 22, null, 34);

    const ocularLensGeo = makeLatheProfile([
        [0, 0],
        [L.rOcular * 0.66, 0],
        [L.rOcular * 0.55, -0.018 * S],
        [0, -0.024 * S]
    ], 18, null, 45);

    const sunshadeGeo = hasSunshades ? makeLatheProfile([
        [0, 0],
        [L.rObj * 1.06, 0],
        [L.rObj * 1.09, L.sunshadeLen * 0.85],
        [L.rObj * 1.01, L.sunshadeLen],
        [L.rObj * 0.90, L.sunshadeLen * 0.92],
        [L.rObj * 0.90, 0.015 * S],
        [0, 0.015 * S]
    ], 24, null, 32) : null;

    const capLidGeo = hasSunshades ? makeLatheProfile([
        [0, 0],
        [L.rObj * 1.04, 0],
        [L.rObj * 1.04, 0.032 * S],
        [L.rObj * 0.94, 0.044 * S],
        [0, 0.044 * S]
    ], 20, null, 34) : null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bx = sgn * L.barrelX;

        const barrel = markNamedPart(makeMesh(`optical_barrel_${side}`, barrelGeo, matArmor));
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(bx, 0, 0);
        binoGroup.add(barrel);

        const sleeve = makeMesh(`barrel_grip_sleeve_${side}`, gripSleeveGeo, matGrip);
        sleeve.rotation.x = Math.PI * 0.5;
        sleeve.position.set(bx, 0, 0);
        binoGroup.add(sleeve);

        const objBezel = makeMesh(`objective_bezel_${side}`, objBezelGeo, matMetal);
        objBezel.rotation.x = Math.PI * 0.5;
        objBezel.position.set(bx, 0, 0);
        binoGroup.add(objBezel);

        const objBaffle = makeMesh(`objective_baffle_${side}`, makeLatheProfile([
            [0, 0], [L.rObj * 0.84, 0], [L.rObj * 0.84, 0.022 * S], [0, 0.022 * S]
        ], 18), matBaffle);
        objBaffle.rotation.x = Math.PI * 0.5;
        objBaffle.position.set(bx, 0, L.halfLen * 0.92);
        binoGroup.add(objBaffle);

        const objLens = makeMesh(`objective_lens_${side}`, objLensGeo, matLens, false);
        objLens.rotation.x = Math.PI * 0.5;
        objLens.position.set(bx, 0, L.halfLen * 0.955);
        binoGroup.add(objLens);

        const eyecup = markNamedPart(makeMesh(`ocular_eyecup_${side}`, eyecupGeo, matGrip));
        eyecup.rotation.x = Math.PI * 0.5;
        eyecup.position.set(bx, 0, 0);
        binoGroup.add(eyecup);

        const ocularBaffle = makeMesh(`ocular_baffle_${side}`, makeLatheProfile([
            [0, 0], [L.rOcular * 0.68, 0], [L.rOcular * 0.68, -0.016 * S], [0, -0.016 * S]
        ], 16), matBaffle);
        ocularBaffle.rotation.x = Math.PI * 0.5;
        ocularBaffle.position.set(bx, 0, -L.halfLen * 1.05);
        binoGroup.add(ocularBaffle);

        const ocularLens = makeMesh(`ocular_lens_${side}`, ocularLensGeo, matLens, false);
        ocularLens.rotation.x = Math.PI * 0.5;
        ocularLens.position.set(bx, 0, -L.halfLen * 1.07);
        binoGroup.add(ocularLens);

        const strapBoss = makeMesh(`strap_lug_boss_${side}`, makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.010 * S, 2, L.smooth), matMetal);
        strapBoss.position.set(bx + sgn * (L.rMid * 1.02), 0.018 * S, -L.halfLen * 0.42);
        binoGroup.add(strapBoss);

        const strapLoop = makeMesh(`strap_ring_${side}`, makeTaperedTube([
            [0, 0.016 * S, -0.018 * S],
            [sgn * 0.032 * S, 0.014 * S, -0.016 * S],
            [sgn * 0.038 * S, 0, 0],
            [sgn * 0.032 * S, -0.014 * S, 0.016 * S],
            [0, -0.016 * S, 0.018 * S]
        ], 0.0085 * S, 12, 8), matBrass);
        strapLoop.position.set(bx + sgn * (L.rMid * 1.08), 0.018 * S, -L.halfLen * 0.42);
        binoGroup.add(strapLoop);

        if (hasSunshades && sunshadeGeo && capLidGeo) {
            const shade = makeMesh(`objective_sunshade_${side}`, sunshadeGeo, matArmor);
            shade.rotation.x = Math.PI * 0.5;
            shade.position.set(bx, 0, L.halfLen * 0.96);
            binoGroup.add(shade);

            const capZ = L.halfLen * 0.96 + L.sunshadeLen;
            const capHinge = makeMesh(`lens_cap_hinge_${side}`, makeRoundedBox(0.052 * S, 0.032 * S, 0.038 * S, 0.008 * S, 2, L.smooth), matMetal);
            capHinge.position.set(bx, -L.rObj * 1.04, capZ - 0.012 * S);
            binoGroup.add(capHinge);

            const capPivot = markNamedPart(mountPivotAtLocal(`lens_cap_${side}_pivot`, binoGroup, [bx, -L.rObj * 1.05, capZ], {
                role: 'lens_cap_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 140] }, defaultOpenRatio: 0.72
            }));
            const capOffset = makeOffsetGroup(capPivot, `lens_cap_${side}_offset`, { rot: [1.65, 0, 0] });
            const capLid = makeMesh(`lens_cap_lid_${side}`, capLidGeo, matGrip);
            capLid.rotation.x = Math.PI * 0.5;
            capLid.position.set(0, L.rObj * 1.05, 0);
            capOffset.add(capLid);
        }
    }

    const diopterRing = makeMesh('diopter_ring_r', makeBeveledExtrude(makeCogPoints(20, L.rOcular * 1.12, L.rOcular * 1.02, 0.45), 0.038 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matBrass);
    diopterRing.position.set(-L.barrelX, 0, -L.halfLen * 0.85);
    binoGroup.add(diopterRing);

    if (hasSunshades) {
        const railBase = makeMesh('side_picatinny_rail', makeRoundedBox(0.036 * S, 0.052 * S, L.halfLen * 0.78, 0.008 * S, 2, L.smooth), matMetal);
        railBase.position.set(L.barrelX + L.rMid * 1.08, 0.025 * S, L.halfLen * 0.16);
        binoGroup.add(railBase);
        const slotGeo = makeRoundedBox(0.042 * S, 0.058 * S, 0.024 * S, 0.004 * S, 2, L.smooth);
        for (let i = 0; i < 4; i++) {
            const rib = makeMesh(`rail_rib_${i + 1}`, slotGeo, matGrip);
            rib.position.set(L.barrelX + L.rMid * 1.12, 0.025 * S, L.halfLen * (-0.06 + i * 0.14));
            binoGroup.add(rib);
        }
        slotGeo.dispose();
    }

    const frontBridge = markNamedPart(makeMesh('bridge_chassis_front', makeRoundedBox(L.barrelX * 2.02, 0.135 * S, L.halfLen * 0.72, 0.026 * S, 3, L.smooth), matArmor));
    frontBridge.position.set(0, -0.015 * S, L.halfLen * 0.22);
    const rearBridge = makeMesh('bridge_chassis_rear', makeRoundedBox(L.barrelX * 1.92, 0.095 * S, L.halfLen * 0.42, 0.022 * S, 2, L.smooth), matMetal);
    rearBridge.position.set(0, -0.015 * S, -L.halfLen * 0.44);
    binoGroup.add(frontBridge, rearBridge);

    const hingeShaft = makeMesh('ipd_hinge_shaft', makeLatheProfile([
        [0, -L.halfLen * 0.68], [0.044 * S, -L.halfLen * 0.68], [0.048 * S, L.halfLen * 0.66], [0, L.halfLen * 0.66]
    ], 16), matMetal);
    hingeShaft.rotation.x = Math.PI * 0.5;
    hingeShaft.position.set(0, -0.015 * S, 0);
    binoGroup.add(hingeShaft);

    const tripodBoss = makeMesh('tripod_mount_boss', makeLatheProfile([
        [0, -0.052 * S], [0.058 * S, -0.052 * S], [0.064 * S, 0], [0, 0]
    ], 18), matMetal);
    tripodBoss.position.set(0, -0.075 * S, L.halfLen * 0.22);
    binoGroup.add(tripodBoss);

    const batteryCap = makeMesh('battery_compartment_cap', makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, -0.030 * S], [0.040 * S, -0.036 * S], [0, -0.036 * S]
    ], 16), matBrass);
    batteryCap.rotation.x = Math.PI * 0.5;
    batteryCap.position.set(0, -0.015 * S, -L.halfLen * 0.65);
    binoGroup.add(batteryCap);

    const focusPivot = markNamedPart(mountPivotAtLocal('focus_wheel_pivot', binoGroup, [0, 0.068 * S, -L.halfLen * 0.36], {
        role: 'focus_dial', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const focusWheel = makeMesh('focus_wheel_knurl', makeBeveledExtrude(makeCogPoints(18, L.rWheel, L.rWheel * 0.87, 0.46), 0.115 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }), matGrip);
    const focusTrim = makeMesh('focus_wheel_trim', makeLatheProfile([
        [0, -0.064 * S], [L.rWheel * 0.76, -0.064 * S], [L.rWheel * 0.76, 0.064 * S], [0, 0.064 * S]
    ], 18), matBrass);
    focusTrim.rotation.x = Math.PI * 0.5;
    focusPivot.add(focusWheel, focusTrim);

    const podYLocal = L.podY - L.bodyY;
    const lrfPod = markNamedPart(makeMesh('lrf_sensor_pod', makeRoundedBox(L.podW, L.podH, L.podD, 0.032 * S, 3, L.smooth), matArmor));
    lrfPod.position.set(0, podYLocal, L.podZ);
    binoGroup.add(lrfPod);

    const podFrontZ = L.podZ + L.podD * 0.5;
    const laserBay = makeMesh('lrf_emitter_bay', makeRecessedPanel(L.podW * 0.76, L.podH * 0.62, 0.044 * S, 0.022 * S, 0.026 * S, 0.006 * S), matGrip);
    laserBay.position.set(0, podYLocal, podFrontZ - 0.010 * S);
    binoGroup.add(laserBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', binoGroup, [0, podYLocal, podFrontZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emitterCore = makeMesh('lrf_laser_diode', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 1))), matLaserCore, false);
    emitterCore.scale.set(1.0, 1.0, 0.55);
    corePivot.add(emitterCore);

    for (const sx of [-1, 1]) {
        const sensorBezel = makeMesh(`lrf_receiver_ring_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]
        ], 14), matMetal);
        sensorBezel.rotation.x = Math.PI * 0.5;
        sensorBezel.position.set(sx * 0.062 * S, podYLocal, podFrontZ + 0.002 * S);
        binoGroup.add(sensorBezel);

        const sensorGlass = makeMesh(`lrf_receiver_glass_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0], [0.017 * S, 0], [0, 0.012 * S]
        ], 12), matLens, false);
        sensorGlass.rotation.x = Math.PI * 0.5;
        sensorGlass.position.set(sx * 0.062 * S, podYLocal, podFrontZ + 0.015 * S);
        binoGroup.add(sensorGlass);
    }

    const oledBezel = makeMesh('lrf_oled_bezel', makeRecessedPanel(L.podW * 0.72, 0.032 * S, L.podD * 0.46, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matMetal);
    oledBezel.position.set(0, podYLocal + L.podH * 0.5 + 0.004 * S, L.podZ - L.podD * 0.08);
    binoGroup.add(oledBezel);

    const matOled = makeCanvasDecal('mat_bino_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#091118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 112px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('842 M', w * 0.5, h * 0.54, w - 64);
        ctx2d.fillStyle = '#E2F1F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('LRF +12°  LOCK', w * 0.5, h * 0.84, w - 64);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('lrf_oled_screen', oledBezel, matOled, [L.podW * 0.56, L.podD * 0.32], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: binoGroup
    });

    const btnRange = makeMesh('lrf_btn_range', makeRoundedBox(0.056 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, L.smooth), matBrass);
    btnRange.position.set(-0.048 * S, podYLocal + L.podH * 0.5 + 0.008 * S, L.podZ + L.podD * 0.28);
    const btnMode = makeMesh('lrf_btn_mode', makeRoundedBox(0.046 * S, 0.022 * S, 0.048 * S, 0.008 * S, 2, L.smooth), matGrip);
    btnMode.position.set(0.052 * S, podYLocal + L.podH * 0.5 + 0.006 * S, L.podZ + L.podD * 0.28);
    const statusLed = makeMesh('lrf_status_led', new THREE.SphereGeometry(0.013 * S, 10, 8), matLaserCore, false);
    statusLed.position.set(0, podYLocal + L.podH * 0.5 + 0.006 * S, L.podZ - L.podD * 0.38);
    binoGroup.add(btnRange, btnMode, statusLed);

    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.40, 0.014 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stemCollar = makeMesh('pedestal_base_collar', makeRoundedBox(0.28 * S, 0.042 * S, 0.26 * S, 0.014 * S, 2, L.smooth), matMetal);
        stemCollar.position.set(0, L.plinthH + 0.018 * S, L.halfLen * 0.12);
        animGroup.add(stemCollar);

        makeStrutBetween('pedestal_center_post', [0, L.plinthH, L.halfLen * 0.18], [0, L.bodyY - 0.08 * S, L.halfLen * 0.22], [0.048 * S, 0.038 * S], matMetal, { embed: 0.024 * S, parent: animGroup });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`pedestal_cradle_arm_${side}`, [sgn * 0.055 * S, L.plinthH + 0.06 * S, 0.02 * S], [sgn * L.barrelX, L.bodyY - L.rMid * 0.88, 0.02 * S], [0.026 * S, 0.022 * S], matBrass, { embed: 0.024 * S, parent: animGroup });
        }

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.38 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_bino_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LRF-10X42 PRO', 36, h * 0.48, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px monospace';
            ctx2d.fillText('OPTICAL RANGEFINDER', 36, h * 0.80, w - 72);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    barrelGeo.dispose();
    gripSleeveGeo.dispose();
    objBezelGeo.dispose();
    objLensGeo.dispose();
    eyecupGeo.dispose();
    ocularLensGeo.dispose();
    if (sunshadeGeo) sunshadeGeo.dispose();
    if (capLidGeo) capLidGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.podY + L.podH * 0.5 + 0.16 * S, L.podZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', binoGroup, [0, podYLocal, podFrontZ + 0.035 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('tripod_mount', binoGroup, [0, -0.125 * S, L.halfLen * 0.22], [Math.PI, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(binoGroup, { name: 'col_rangefinder_body', type: 'box', parentNode: binoGroup, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}