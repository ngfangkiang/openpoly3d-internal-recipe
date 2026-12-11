// Asset: rocket_solar_wing | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Back-mounted aerospace rocket booster pack with 3-stage Z-fold photovoltaic solar wings.
// Rig: aquatic_flyer | Pivot: attach-point (locked) | Handedness: local -X = Left, +X = Right.

export const meta = {
    id: 'rocket_solar_wing',
    name: 'Rocket Solar Wing',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'rocket_boost', 'solar_recharge'],
    sceneTags: ['wings', 'wearable', 'scifi', 'space', 'rocket', 'solar', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cobalt_vanguard', 'helios_gold'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasBoosterPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Cruise',
            values: { colorway: 'orbital_white', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasBoosterPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Glider',
            values: { colorway: 'orbital_white', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasBoosterPods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Helios Max Thrust',
            values: { colorway: 'helios_gold', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasBoosterPods: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Burn',
            values: { colorway: 'cobalt_vanguard', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasBoosterPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Recon',
            values: { colorway: 'cobalt_vanguard', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasBoosterPods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['eva_space_helmet', 'orbital_jetpack', 'solar_lance_rifle', 'ion_thruster_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cobalt_vanguard', 'helios_gold'], 'orbital_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasBoosterPods = options.hasBoosterPods !== undefined ? Boolean(options.hasBoosterPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasBoosterPods, nightMode, scale: S });

    const PALETTES = {
        orbital_white: { hull: '#EEF5FB', frame: '#3A414A', metal: '#B8C4D0', foil: '#D4A24C', solar: '#1B3B7A', core: '#00E5FF' },
        cobalt_vanguard: { hull: '#2F6FD6', frame: '#2E333B', metal: '#B8C4D0', foil: '#D4A24C', solar: '#162A52', core: '#FF9E2C' },
        helios_gold: { hull: '#FFF6E5', frame: '#525964', metal: '#D4A24C', foil: '#C93B4B', solar: '#1E355C', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.062 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        hubW: 0.24 * S,
        hubH: 0.30 * S,
        hubD: 0.10 * S,
        humerusLen: 0.33 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.41 * S * spanRatio,
        rPod: 0.054 * S,
        rCore: 0.048 * S,
        podOffsetX: 0.155 * S,
        podOffsetY: -0.045 * S,
        podOffsetZ: 0.042 * S
    });

    const matHull = makeMat('mat_rocket_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rocket_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_rocket_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoil = makeMat('mat_rocket_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSolar = makeMat('mat_solar_cell', 'glass_clear', {
        color: pal.solar, roughness: 0.14, metalness: 0.30, hdrClearcoat: 0.85, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_solar_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_rocket_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E333B';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#00E5FF';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(26 + i * 26, 28, 18, 22);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOL-09', w - 24, h * 0.54, w * 0.42);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.10, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        if (matByName.mat_rocket_hull) matByName.mat_rocket_hull.color.set(p.hull);
        if (matByName.mat_rocket_frame) matByName.mat_rocket_frame.color.set(p.frame);
        if (matByName.mat_rocket_metal) matByName.mat_rocket_metal.color.set(p.metal);
        if (matByName.mat_rocket_foil) matByName.mat_rocket_foil.color.set(p.foil);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.solar);
        if (matByName.mat_solar_core) {
            matByName.mat_solar_core.color.set(p.core);
            setDayEmissive(matByName.mat_solar_core, p.core, 0.28);
            setNightEmissive(matByName.mat_solar_core, p.core, 1.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.022 * S, 2, 2.45), matHull));
    hubBone.add(hubPlate);

    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.17 * S, 0.21 * S, 0.024 * S, 0.008 * S, 2, 2.35), matFrame);
    hubMountPad.position.set(0, 0, -0.048 * S);

    const hubUpperCowl = makeMesh('harness_upper_cowl', makeRoundedBox(0.20 * S, 0.08 * S, 0.085 * S, 0.018 * S, 2, 2.4), matHull);
    hubUpperCowl.position.set(0, 0.155 * S, 0.005 * S);

    const hubVentBay = makeMesh('harness_radiator_vent', makeRecessedPanel(0.13 * S, 0.042 * S, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matFrame);
    hubVentBay.position.set(0, 0.155 * S, 0.052 * S);

    const hubLowerSkid = makeMesh('harness_lower_skid', makeRoundedBox(0.18 * S, 0.065 * S, 0.082 * S, 0.016 * S, 2, 2.4), matFrame);
    hubLowerSkid.position.set(0, -0.150 * S, 0.004 * S);

    const hubSpineRib = makeMesh('harness_spine_rib', makeRoundedBox(0.055 * S, 0.26 * S, 0.022 * S, 0.006 * S, 2, 2.4), matFoil);
    hubSpineRib.position.set(0, 0.01 * S, -0.050 * S);

    hubBone.add(hubMountPad, hubUpperCowl, hubVentBay, hubLowerSkid, hubSpineRib);

    mountSurfaceDecal('harness_telemetry_badge', hubPlate, matBadge, [0.13 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.082 * S], conformToSurface: 'auto', parent: hubBone
    });

    const antBase = makeMesh('harness_antenna_base', makeRoundedBox(0.036 * S, 0.034 * S, 0.036 * S, 0.008 * S, 2, 2.3), matFrame);
    antBase.position.set(-0.082 * S, 0.185 * S, 0.010 * S);
    const antMast = makeMesh('harness_antenna_mast', makeTaperedTube([
        [-0.082 * S, 0.182 * S, 0.010 * S],
        [-0.108 * S, 0.265 * S, 0.002 * S],
        [-0.122 * S, 0.325 * S, -0.006 * S]
    ], [0.010 * S, 0.007 * S, 0.005 * S], 8, 6), matMetal);
    const antDishGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.002 * S], [0.034 * S, 0.014 * S], [0.036 * S, 0.018 * S],
        [0.030 * S, 0.019 * S], [0.010 * S, 0.008 * S], [0, 0.006 * S]
    ], 14);
    const antDish = makeMesh('harness_antenna_dish', antDishGeo, matFoil);
    antDish.position.set(-0.122 * S, 0.325 * S, -0.006 * S);
    antDish.rotation.set(0.55, 0.0, 0.32);
    const antBeacon = makeMesh('harness_antenna_beacon', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
    antBeacon.position.set(-0.126 * S, 0.335 * S, 0.002 * S);
    hubBone.add(antBase, antMast, antDish, antBeacon);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.020 * S, L.hubD * 0.5 + 0.008 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [0.052 * S, -0.016 * S], [0.056 * S, 0.004 * S],
        [0.044 * S, 0.014 * S], [0.034 * S, 0.008 * S], [0, 0.004 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('solar_core_bezel', bezelGeo, matFoil);
    const coreGem = makeMesh('solar_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.016 * S);
    corePivot.add(coreBezel, coreGem);

    if (hasBoosterPods) {
        const tankGeo = makeLatheProfile([
            [0, -0.105 * S], [L.rPod * 0.72, -0.105 * S], [L.rPod, -0.082 * S],
            [L.rPod, 0.090 * S], [L.rPod * 0.78, 0.125 * S], [L.rPod * 0.35, 0.145 * S], [0, 0.150 * S]
        ], 16);
        const bandGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rPod + 0.007 * S, -0.024 * S], [L.rPod + 0.009 * S, 0],
            [L.rPod + 0.007 * S, 0.024 * S], [0, 0.024 * S]
        ], 16);
        const nozzleGeo = makeLatheProfile([
            [0, -0.095 * S], [0.034 * S, -0.095 * S], [0.028 * S, -0.118 * S],
            [0.044 * S, -0.168 * S], [0.050 * S, -0.205 * S], [0.043 * S, -0.205 * S],
            [0.035 * S, -0.162 * S], [0.022 * S, -0.124 * S], [0, -0.124 * S]
        ], 16);
        const throatGeo = makeLatheProfile([
            [0, -0.145 * S], [0.024 * S, -0.145 * S], [0.026 * S, -0.165 * S], [0, -0.165 * S]
        ], 12);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const podGroup = makeGroup(`rocket_pod_${side}`);
            podGroup.position.set(sgn * L.podOffsetX, L.podOffsetY, L.podOffsetZ);
            podGroup.rotation.set(0.10, 0, sgn * 0.08);
            hubBone.add(podGroup);

            const tankMesh = markNamedPart(makeMesh(`rocket_tank_${side}`, tankGeo, matHull));
            const bandMesh = makeMesh(`rocket_thermal_band_${side}`, bandGeo, matFoil);
            bandMesh.position.set(0, 0.012 * S, 0);
            const nozzleMesh = markNamedPart(makeMesh(`rocket_nozzle_${side}`, nozzleGeo, matMetal));
            const throatMesh = makeMesh(`rocket_plasma_throat_${side}`, throatGeo, matCore, false);
            podGroup.add(tankMesh, bandMesh, nozzleMesh, throatMesh);

            makeStrutBetween(`rocket_pylon_top_${side}`,
                [sgn * 0.092 * S, 0.045 * S, 0.016 * S],
                [sgn * L.podOffsetX, L.podOffsetY + 0.055 * S, L.podOffsetZ],
                [0.016 * S, 0.014 * S], matFrame, { embed: 0.018 * S, parent: hubBone });
            makeStrutBetween(`rocket_pylon_bot_${side}`,
                [sgn * 0.092 * S, -0.095 * S, 0.016 * S],
                [sgn * L.podOffsetX, L.podOffsetY - 0.060 * S, L.podOffsetZ],
                [0.016 * S, 0.014 * S], matFrame, { embed: 0.018 * S, parent: hubBone });

            const vernierPivot = markNamedPart(makeBonePivot(`vernier_flap_${side}_pivot`, hubBone,
                [sgn * (L.podOffsetX + L.rPod * 0.72), L.podOffsetY - 0.025 * S, L.podOffsetZ], {
                    role: 'vernier_flap', kind: 'prismatic_slide', axes: ['x'],
                    limitsMeters: side === 'l' ? { x: [-0.08 * S, 0] } : { x: [0, 0.08 * S] }
                }));
            const vernierOffset = makeOffsetGroup(vernierPivot, `vernier_offset_${side}`, {
                pos: [sgn * (1 - foldAmount) * 0.032 * S, 0, 0]
            });
            const vernierRail = makeMesh(`vernier_rail_${side}`, makeRoundedBox(0.055 * S, 0.020 * S, 0.020 * S, 0.004 * S, 2, 2.2), matMetal);
            vernierRail.position.set(-sgn * 0.018 * S, 0, 0);
            const vernierBlade = makeMesh(`vernier_vane_${side}`, makeRoundedBox(0.018 * S, 0.14 * S, 0.058 * S, 0.005 * S, 2, 2.3), matHull);
            vernierBlade.position.set(sgn * 0.016 * S, -0.015 * S, 0);
            const vernierTip = makeMesh(`vernier_accent_${side}`, makeRoundedBox(0.020 * S, 0.032 * S, 0.044 * S, 0.004 * S, 2, 2.2), matFoil);
            vernierTip.position.set(sgn * 0.016 * S, 0.048 * S, 0);
            vernierOffset.add(vernierRail, vernierBlade, vernierTip);

            addSocket(`thruster_fx_${side}`, podGroup, [0, -0.210 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
            addCollider({
                name: `col_rocket_pod_${side}`, type: 'capsule', parentNode: hubBone,
                center: [sgn * L.podOffsetX, L.podOffsetY - 0.02 * S, L.podOffsetZ],
                radius: L.rPod * 1.12, height: 0.34 * S, axis: 'y', layer: 'equipment'
            });
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const rcsNozzle = makeMesh(`micro_rcs_${side}`, makeLatheProfile([
                [0, 0], [0.016 * S, 0], [0.024 * S, -0.036 * S], [0.018 * S, -0.036 * S], [0.012 * S, -0.014 * S], [0, -0.014 * S]
            ], 12), matMetal);
            rcsNozzle.position.set(sgn * 0.068 * S, -0.172 * S, 0.012 * S);
            hubBone.add(rcsNozzle);
            addSocket(`thruster_fx_${side}`, hubBone, [sgn * 0.068 * S, -0.212 * S, 0.012 * S], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'avian', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const shCap = markNamedPart(makeMesh(`wing_shoulder_gimbal_${side}`, makeRoundedBox(0.088 * S, 0.082 * S, 0.072 * S, 0.018 * S, 2, 2.45), matHull));
        shCap.position.set(sgn * 0.028 * S, 0.018 * S, 0);
        const shRing = makeMesh(`wing_shoulder_ring_${side}`, makeRoundedBox(0.068 * S, 0.056 * S, 0.082 * S, 0.014 * S, 2, 2.4), matFoil);
        shRing.position.set(sgn * 0.024 * S, 0.018 * S, 0);
        const humerusSpar = makeMesh(`wing_spar_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.024 * S, 0.020 * S], 8, 8), matMetal);
        const innerBusbar = makeMesh(`wing_solar_busbar_in_${side}`, makeRoundedBox(L.humerusLen * 0.62, 0.030 * S, 0.036 * S, 0.008 * S, 2, 2.3), matFrame);
        innerBusbar.position.set(chain.humerusEndLocal[0] * 0.52, chain.humerusEndLocal[1] * 0.52 + 0.018 * S, chain.humerusEndLocal[2] * 0.52);
        chain.shoulderHost.add(shCap, shRing, humerusSpar, innerBusbar);

        const elDrum = markNamedPart(makeMesh(`wing_elbow_actuator_${side}`, makeRoundedBox(0.066 * S, 0.066 * S, 0.060 * S, 0.016 * S, 2, 2.4), matMetal));
        const elPin = makeMesh(`wing_elbow_pin_${side}`, makeRoundedBox(0.042 * S, 0.042 * S, 0.072 * S, 0.010 * S, 2, 2.3), matFoil);
        const radiusSpar = makeMesh(`wing_spar_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.020 * S, 0.015 * S], 8, 8), matMetal);
        const midBusbar = makeMesh(`wing_solar_busbar_mid_${side}`, makeRoundedBox(L.radiusLen * 0.55, 0.026 * S, 0.030 * S, 0.007 * S, 2, 2.3), matFrame);
        midBusbar.position.set(chain.radiusEndLocal[0] * 0.48, chain.radiusEndLocal[1] * 0.48 + 0.016 * S, chain.radiusEndLocal[2] * 0.48);
        chain.elbowHost.add(elDrum, elPin, radiusSpar, midBusbar);

        const wrDrum = markNamedPart(makeMesh(`wing_wrist_actuator_${side}`, makeRoundedBox(0.054 * S, 0.054 * S, 0.050 * S, 0.014 * S, 2, 2.4), matMetal));
        const wrProbe = makeMesh(`wing_tip_probe_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.045 * S, 0.095 * S, 0.035 * S]], [0.012 * S, 0.004 * S], 8, 6), matFoil);
        const manusSpar = makeMesh(`wing_spar_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.015 * S, 0.007 * S], 8, 8), matMetal);
        chain.wristHost.add(wrDrum, wrProbe, manusSpar);

        buildAvianWingPlumage(chain, {
            primary: matSolar,
            covert: matHull,
            tip: matFoil,
            frame: matMetal
        }, {
            scale: S,
            style: 'seraphim_mecha',
            scapularCount: 2,
            secondaryCount: 4,
            primaryCount: 5,
            chordScale: 1.08
        });

        addCollider({
            name: `col_solar_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.28 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub', type: 'box', parentNode: hubBone,
        center: [0, 0, 0], halfExtents: [L.hubW * 0.56, L.hubH * 0.56, L.hubD * 0.65], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}