// Asset: rocket_solar_wing | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Sci-Fi back-mounted rocket jetpack with 3-stage Z-fold solar wings, vernier flaps & ion core.
// Rig: aquatic_flyer (harness_hub_pivot -> wing_shoulder/elbow/wrist_l/r_pivot + core_pivot + vernier_flap_l/r_pivot).

export const meta = {
    id: 'rocket_solar_wing',
    name: 'Rocket Solar Wing',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'rocket_boost', 'solar_array'],
    sceneTags: ['wings', 'wearable', 'scifi', 'rocket', 'solar', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_gold', 'stealth_cobalt'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasBoosterPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Solar Glide', values: { colorway: 'orbital_white', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasBoosterPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Docked Compact', values: { colorway: 'orbital_white', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasBoosterPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard Max Array', values: { colorway: 'vanguard_gold', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasBoosterPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Orbital Burn', values: { colorway: 'stealth_cobalt', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasBoosterPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Glider Rig', values: { colorway: 'stealth_cobalt', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasBoosterPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_pilot_helmet', 'plasma_ion_rifle', 'lunar_rover_pack', 'thruster_plume_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_gold', 'stealth_cobalt'], 'orbital_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasBoosterPods = options.hasBoosterPods !== undefined ? Boolean(options.hasBoosterPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasBoosterPods, nightMode, scale: S });

    const PALETTES = {
        orbital_white: { hull: '#EEF5FB', frame: '#3A414A', hardware: '#D4A24C', solar: '#1E3F7A', core: '#00E5FF', thruster: '#FF9E2C' },
        vanguard_gold: { hull: '#D4A24C', frame: '#2E333B', hardware: '#B8C4D0', solar: '#1B2D52', core: '#FF9E2C', thruster: '#00E5FF' },
        stealth_cobalt: { hull: '#2F4A78', frame: '#262B33', hardware: '#9AA7B5', solar: '#142645', core: '#FF3B6B', thruster: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubW: 0.24 * S,
        hubH: 0.30 * S,
        hubD: 0.095 * S,
        hubZ: Math.max(0.068 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.34 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        podOffsetX: 0.145 * S,
        podOffsetY: -0.025 * S,
        podOffsetZ: 0.045 * S,
        rPod: 0.048 * S,
        podH: 0.27 * S,
        rNozzle: 0.036 * S,
        nozzleH: 0.072 * S,
        rCore: 0.048 * S,
        vernierSlideMax: 0.10 * S
    });

    const matHull = makeMat('mat_wing_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_wing_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_wing_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSolar = makeMat('mat_solar_cell', 'glass_clear', {
        color: pal.solar, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.65, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_solar_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25, nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matThruster = makeMat('mat_thruster_glow', 'emissive_core', {
        color: pal.thruster, roughness: 0.14, metalness: 0.10,
        emissive: pal.thruster, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: pal.thruster, dayEmissiveIntensity: 0.30, nightEmissive: pal.thruster, nightEmissiveIntensity: 1.50
    });

    const matSolarDecal = makeCanvasDecal('mat_solar_grid_decal', (ctx, w, h) => {
        ctx.fillStyle = '#153166';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.lineWidth = 4;
        const cols = 4;
        const rows = 8;
        for (let c = 1; c < cols; c++) {
            const x = (w / cols) * c;
            ctx.beginPath();
            ctx.moveTo(x, 6);
            ctx.lineTo(x, h - 6);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(143, 211, 244, 0.45)';
        ctx.lineWidth = 2;
        for (let r = 1; r < rows; r++) {
            const y = (h / rows) * r;
            ctx.beginPath();
            ctx.moveTo(6, y);
            ctx.lineTo(w - 6, y);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { size: 256, roughness: 0.18, metalness: 0.32, transparent: false });

    const matHubBadge = makeCanvasDecal('mat_hub_telemetry_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1D2430';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, -Math.PI * 0.75, Math.PI * 0.35);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOL-9', cx, cy, w * 0.48);
    }, { size: 256, roughness: 0.22, metalness: 0.15, clipCircle: true, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        if (matByName.mat_wing_hull) matByName.mat_wing_hull.color.set(p.hull);
        if (matByName.mat_wing_frame) matByName.mat_wing_frame.color.set(p.frame);
        if (matByName.mat_wing_hardware) matByName.mat_wing_hardware.color.set(p.hardware);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.solar);
        if (matByName.mat_solar_core) {
            matByName.mat_solar_core.color.set(p.core);
            setDayEmissive(matByName.mat_solar_core, p.core, 0.25);
            setNightEmissive(matByName.mat_solar_core, p.core, 1.45);
        }
        if (matByName.mat_thruster_glow) {
            matByName.mat_thruster_glow.color.set(p.thruster);
            setDayEmissive(matByName.mat_thruster_glow, p.thruster, 0.30);
            setNightEmissive(matByName.mat_thruster_glow, p.thruster, 1.50);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-8, 10] }
    }));

    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(L.hubW * 0.78, L.hubH * 0.74, 0.048 * S, 0.012 * S, 2, 2.4), matFrame);
    hubMountPad.position.set(0, 0, -L.hubZ * 0.56);
    const hubBody = markNamedPart(makeMesh('harness_hub_body', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.022 * S, 2, 2.5, 0.92), matHull));
    const hubRecess = makeMesh('harness_cooling_bay', makeRecessedPanel(L.hubW * 0.74, L.hubH * 0.66, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' }), matFrame);
    hubRecess.position.set(0, 0.005 * S, L.hubD * 0.5 + 0.004 * S);

    const hubCowlTop = makeMesh('harness_intake_cowl', makeRoundedBox(L.hubW * 0.62, 0.068 * S, 0.072 * S, 0.016 * S, 2, 2.4), matHardware);
    hubCowlTop.position.set(0, L.hubH * 0.5 + 0.012 * S, 0.008 * S);
    const hubKeelBot = makeMesh('harness_stabilizer_keel', makeRoundedBox(0.088 * S, 0.076 * S, 0.068 * S, 0.014 * S, 2, 2.4), matFrame);
    hubKeelBot.position.set(0, -L.hubH * 0.5 - 0.012 * S, 0.006 * S);

    const hubBadgePlinth = makeMesh('harness_telemetry_disc', makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.008 * S], [0.042 * S, 0.016 * S], [0, 0.016 * S]
    ], 16), matHardware);
    hubBadgePlinth.rotation.x = Math.PI * 0.5;
    hubBadgePlinth.position.set(0, L.hubH * 0.28, L.hubD * 0.5 + 0.012 * S);

    const antennaBase = makeMesh('hub_antenna_base_l', makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.008 * S, 2, 2.3), matFrame);
    antennaBase.position.set(-L.hubW * 0.36, L.hubH * 0.44, 0.016 * S);
    const antennaMast = makeMesh('hub_antenna_mast_l', makeTaperedTube([
        [-L.hubW * 0.36, L.hubH * 0.46, 0.016 * S],
        [-L.hubW * 0.42, L.hubH * 0.88, 0.034 * S]
    ], [0.007 * S, 0.003 * S], 8, 6), matHardware);
    const antennaTip = makeMesh('hub_antenna_beacon_l', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
    antennaTip.position.set(-L.hubW * 0.42, L.hubH * 0.89, 0.034 * S);

    const canister = makeMesh('hub_coolant_canister_r', makeLatheProfile([
        [0, -0.055 * S], [0.022 * S, -0.052 * S], [0.025 * S, -0.040 * S],
        [0.025 * S, 0.040 * S], [0.020 * S, 0.052 * S], [0, 0.055 * S]
    ], 12), matHardware);
    canister.position.set(L.hubW * 0.44, -L.hubH * 0.16, 0.036 * S);
    const canisterStrap = makeStrutBetween('hub_canister_bracket_r', [L.hubW * 0.30, -L.hubH * 0.16, 0.018 * S], [L.hubW * 0.44, -L.hubH * 0.16, 0.036 * S], 0.012 * S, matFrame, { embed: 0.012 * S, parent: hubBone });

    hubBone.add(hubMountPad, hubBody, hubRecess, hubCowlTop, hubKeelBot, hubBadgePlinth, antennaBase, antennaMast, antennaTip, canister);
    mountSurfaceDecal('hub_telemetry_face', hubBadgePlinth, matHubBadge, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: hubBadgePlinth
    });

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, -0.025 * S, L.hubD * 0.5 + 0.026 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('solar_core_bezel', makeLatheProfile([
        [0, -0.016 * S], [L.rCore * 1.18, -0.014 * S], [L.rCore * 1.25, 0.002 * S],
        [L.rCore * 0.96, 0.014 * S], [0, 0.010 * S]
    ], 16), matHardware);
    coreBezel.rotation.x = Math.PI * 0.5;
    const coreGem = makeMesh('solar_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.86, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.012 * S);
    corePivot.add(coreBezel, coreGem);

    const podProfile = [
        [0, -L.podH * 0.5],
        [L.rPod * 0.82, -L.podH * 0.48],
        [L.rPod, -L.podH * 0.34],
        [L.rPod * 1.04, 0.02 * S],
        [L.rPod * 0.96, L.podH * 0.34],
        [L.rPod * 0.58, L.podH * 0.46],
        [0, L.podH * 0.54]
    ];
    const nozzleProfile = [
        [0, -L.nozzleH],
        [L.rNozzle * 1.18, -L.nozzleH],
        [L.rNozzle * 1.06, -L.nozzleH * 0.52],
        [L.rNozzle * 0.68, -L.nozzleH * 0.16],
        [L.rNozzle * 0.78, 0.012 * S],
        [0, 0.012 * S]
    ];

    if (hasBoosterPods) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const px = sgn * L.podOffsetX;
            const py = L.podOffsetY;
            const pz = L.podOffsetZ;

            const podBody = markNamedPart(makeMesh(`rocket_pod_${side}`, makeLatheProfile(podProfile, 16), matHull));
            podBody.position.set(px, py, pz);
            const podBand = makeMesh(`rocket_pod_band_${side}`, makeLatheProfile([
                [0, -0.024 * S], [L.rPod * 1.10, -0.022 * S], [L.rPod * 1.10, 0.022 * S], [0, 0.024 * S]
            ], 16), matHardware);
            podBand.position.set(px, py + 0.02 * S, pz);

            const nozzleY = py - L.podH * 0.48;
            const nozzle = markNamedPart(makeMesh(`rocket_nozzle_${side}`, makeLatheProfile(nozzleProfile, 14), matFrame));
            nozzle.position.set(px, nozzleY, pz);
            nozzle.rotation.x = 0.14;

            const throat = makeMesh(`rocket_throat_glow_${side}`, makeLatheProfile([
                [0, -L.nozzleH * 0.86], [L.rNozzle * 0.78, -L.nozzleH * 0.86], [L.rNozzle * 0.56, -L.nozzleH * 0.28], [0, -L.nozzleH * 0.28]
            ], 12), matThruster, false);
            throat.position.set(px, nozzleY, pz);
            throat.rotation.x = 0.14;

            makeStrutBetween(`rocket_pylon_top_${side}`, [sgn * L.hubW * 0.38, py + 0.075 * S, 0.012 * S], [px, py + 0.075 * S, pz], 0.016 * S, matFrame, { embed: 0.016 * S, parent: hubBone });
            makeStrutBetween(`rocket_pylon_bot_${side}`, [sgn * L.hubW * 0.36, py - 0.075 * S, 0.012 * S], [px, py - 0.075 * S, pz], 0.016 * S, matFrame, { embed: 0.016 * S, parent: hubBone });

            hubBone.add(podBody, podBand, nozzle, throat);
            addSocket(`thruster_fx_${side}`, hubBone, [px, nozzleY - L.nozzleH * 0.96, pz + 0.012 * S], [Math.PI + 0.14, 0, 0], { accepts: ['vfx_thruster'] });
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const vx = sgn * 0.056 * S;
            const vy = -L.hubH * 0.48;
            const microNoz = makeMesh(`hub_micro_nozzle_${side}`, makeLatheProfile([
                [0, -0.044 * S], [0.026 * S, -0.044 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
            ], 12), matFrame);
            microNoz.position.set(vx, vy, 0.012 * S);
            microNoz.rotation.x = 0.16;
            const microGlow = makeMesh(`hub_micro_glow_${side}`, makeLatheProfile([
                [0, -0.038 * S], [0.018 * S, -0.038 * S], [0.012 * S, -0.012 * S], [0, -0.012 * S]
            ], 10), matThruster, false);
            microGlow.position.set(vx, vy, 0.012 * S);
            microGlow.rotation.x = 0.16;
            hubBone.add(microNoz, microGlow);
            addSocket(`thruster_fx_${side}`, hubBone, [vx, vy - 0.042 * S, 0.018 * S], [Math.PI + 0.16, 0, 0], { accepts: ['vfx_thruster'] });
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount',
            wingType: 'avian',
            scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        const shCap = markNamedPart(makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.088 * S, 0.082 * S, 0.072 * S, 0.018 * S, 2, 2.5), matHull));
        shCap.position.set(sgn * 0.032 * S, 0.022 * S, 0);
        const shTrim = makeMesh(`wing_shoulder_collar_${side}`, makeRoundedBox(0.056 * S, 0.092 * S, 0.080 * S, 0.012 * S, 2, 2.4), matHardware);
        shTrim.position.set(sgn * 0.018 * S, 0.020 * S, 0);
        chain.shoulderHost.add(shCap, shTrim);

        const elKnuckle = markNamedPart(makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.068 * S, 0.060 * S, 0.016 * S, 2, 2.5), matHardware));
        chain.elbowHost.add(elKnuckle);

        const wrKnuckle = markNamedPart(makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.052 * S, 0.014 * S, 2, 2.5), matHardware));
        const wrAntenna = makeMesh(`wing_tip_sensor_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.048 * S, 0.095 * S, 0.032 * S]], [0.012 * S, 0.004 * S], 8, 6), matHull);
        chain.wristHost.add(wrKnuckle, wrAntenna);

        buildAvianWingPlumage(chain, {
            primary: matSolar,
            covert: matHull,
            tip: matCore,
            frame: matFrame
        }, {
            scale: S,
            style: 'seraphim_mecha',
            scapularCount: 3,
            secondaryCount: 5,
            primaryCount: 5,
            includeLeadingArm: true
        });

        const panelMidX = chain.radiusEndLocal[0] * 0.50;
        const panelMidY = chain.radiusEndLocal[1] * 0.50 + 0.048 * S;
        const panelMidZ = chain.radiusEndLocal[2] * 0.50 + 0.026 * S;
        const panelW = L.radiusLen * 0.72;
        const panelH = 0.125 * S;
        const panelD = 0.020 * S;
        const solarFrame = markNamedPart(makeMesh(`solar_array_frame_${side}`, makeRoundedBox(panelW, panelH, panelD, 0.006 * S, 2, 2.3), matHardware));
        solarFrame.position.set(panelMidX, panelMidY, panelMidZ);
        const tiltZ = Math.atan2(chain.radiusEndLocal[1], Math.abs(chain.radiusEndLocal[0])) * sgn;
        solarFrame.rotation.z = tiltZ;
        chain.elbowHost.add(solarFrame);

        makeStrutBetween(`solar_panel_strut_a_${side}`, [chain.radiusEndLocal[0] * 0.25, chain.radiusEndLocal[1] * 0.25, chain.radiusEndLocal[2] * 0.25], [panelMidX - sgn * panelW * 0.24, panelMidY - 0.02 * S, panelMidZ], 0.009 * S, matFrame, { embed: 0.010 * S, parent: chain.elbowHost });
        makeStrutBetween(`solar_panel_strut_b_${side}`, [chain.radiusEndLocal[0] * 0.75, chain.radiusEndLocal[1] * 0.75, chain.radiusEndLocal[2] * 0.75], [panelMidX + sgn * panelW * 0.24, panelMidY - 0.02 * S, panelMidZ], 0.009 * S, matFrame, { embed: 0.010 * S, parent: chain.elbowHost });

        mountSurfaceDecal(`solar_panel_front_${side}`, solarFrame, matSolarDecal, [panelW * 0.88, panelH * 0.80], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: solarFrame
        });
        mountSurfaceDecal(`solar_panel_back_${side}`, solarFrame, matSolarDecal, [panelW * 0.88, panelH * 0.80], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: solarFrame
        });

        if (hasBoosterPods) {
            const slideLimits = side === 'l' ? { x: [-L.vernierSlideMax, 0] } : { x: [0, L.vernierSlideMax] };
            const vernierPivot = markNamedPart(mountPivotAtLocal(
                `vernier_flap_${side}_pivot`,
                chain.elbowHost,
                [chain.radiusEndLocal[0] * 0.62, chain.radiusEndLocal[1] * 0.62 - 0.055 * S, chain.radiusEndLocal[2] * 0.62 + 0.022 * S],
                { role: 'vernier_flap', kind: 'prismatic_slide', axes: ['x'], limitsMeters: slideLimits, defaultOpenRatio: 0.25 }
            ));
            const vernierOffset = makeOffsetGroup(vernierPivot, `vernier_flap_${side}_offset`, {
                rot: [0, 0, tiltZ * 0.6],
                pos: [sgn * L.vernierSlideMax * 0.25 * (1 - foldAmount), 0, 0]
            });
            const flapPlate = makeMesh(`vernier_flap_plate_${side}`, makeRoundedBox(0.14 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.4), matHull);
            const flapStrip = makeMesh(`vernier_flap_glow_${side}`, makeRoundedBox(0.11 * S, 0.012 * S, 0.022 * S, 0.003 * S, 2, 2.2), matCore, false);
            flapStrip.position.set(0, -0.012 * S, 0.002 * S);
            vernierOffset.add(flapPlate, flapStrip);
        }

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.68, 0.28 * S, 0.09 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0.015 * S],
        halfExtents: [hasBoosterPods ? 0.21 * S : 0.14 * S, 0.17 * S, 0.08 * S],
        layer: 'equipment'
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
            foldedWidth: Number(((hasBoosterPods ? 0.56 : 0.46) * S).toFixed(4))
        }
    });
}