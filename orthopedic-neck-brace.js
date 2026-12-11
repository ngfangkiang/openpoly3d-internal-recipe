// Asset: orthopedic_neck_brace | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted rigid cervical collar with hinged occipital shell, articulated velcro strap, chin cradle, ratchet dial & telemetry pod.

export const meta = {
    id: 'orthopedic_neck_brace',
    name: 'Orthopedic Neck Brace',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_neck', 'hinged_clamshell', 'adjustable_height'],
    sceneTags: ['neck_brace', 'cervical_collar', 'medical', 'wearable', 'hospital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'tactical_rescue', 'pro_athletic'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        collarHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasHeightDial: { type: 'boolean', group: 'structure', default: true },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Clinical Standard',
            values: { colorway: 'clinical_white', fitClearance: 1.0, collarHeight: 1.0, openAmount: 0.0, hasHeightDial: true, hasSensorPod: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Soft-Core',
            values: { colorway: 'clinical_white', fitClearance: 0.9, collarHeight: 0.85, openAmount: 0.0, hasHeightDial: false, hasSensorPod: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy EMT Immobilizer',
            values: { colorway: 'tactical_rescue', fitClearance: 1.2, collarHeight: 1.25, openAmount: 0.15, hasHeightDial: true, hasSensorPod: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Rehab Open',
            values: { colorway: 'pro_athletic', fitClearance: 1.05, collarHeight: 1.05, openAmount: 0.45, hasHeightDial: true, hasSensorPod: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Trauma Collar',
            values: { colorway: 'tactical_rescue', fitClearance: 1.0, collarHeight: 1.15, openAmount: 0.0, hasHeightDial: true, hasSensorPod: false, nightMode: false }
        }
    },
    relatedAssets: ['first_aid_medkit', 'crutch_pair', 'medical_arm_sling', 'hospital_gurney'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeBeveledExtrude, makeCogPoints, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'tactical_rescue', 'pro_athletic'], 'clinical_white');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const collarHeight = clamp(options.collarHeight, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasHeightDial = options.hasHeightDial !== undefined ? Boolean(options.hasHeightDial) : true;
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, collarHeight, openAmount, hasHeightDial, hasSensorPod, nightMode });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F8', foam: '#3B8EA5', strap: '#2E3B46', metal: '#B8C4D0', accent: '#00D4FF', trim: '#D6E2EC' },
        tactical_rescue: { shell: '#D94B3D', foam: '#3A414A', strap: '#272C33', metal: '#B8C4D0', accent: '#FF9E2C', trim: '#F4D58D' },
        pro_athletic: { shell: '#434B56', foam: '#2F6FD6', strap: '#232830', metal: '#D4A24C', accent: '#00E5FF', trim: '#7A8696' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });
    const baseScale = clamp((clr.templeHalfW || 0.105) / 0.105, 0.9, 1.25, fitClearance);

    const L = strictLayout({
        rNeckX: 0.092 * baseScale,
        rNeckZ: 0.098 * baseScale,
        shellH: 0.118 * collarHeight,
        shellThick: 0.014,
        rLiner: 0.013,
        hingeX: 0.092 * baseScale + 0.008,
        hingeZ: -0.004,
        rPin: 0.007,
        rDial: 0.022,
        rRivet: 0.006,
        openRad: openAmount * (Math.PI * 0.34),
        strapOpenRad: openAmount * (Math.PI * 0.42),
        hasHeightDial,
        hasSensorPod
    });

    const matShell = makeMat('mat_shell_polymer', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_shell_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.08
    });
    const matFoam = makeMat('mat_foam_liner', 'cloth_accent', {
        color: pal.foam, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_strap_webbing', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.03, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sensor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_medical_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 34, 44, 0.86)';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#3B8EA5';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#D94B3D';
        ctx.fillRect(46, 56, 22, 68);
        ctx.fillRect(23, 79, 68, 22);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('C-SPINE PRO', 112, 84, w - 140);
        ctx.fillStyle = '#9BC4D4';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('ADJ · FIT LOCK', 112, 122, w - 140);

        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 4;
        for (let i = 0; i < 7; i++) {
            const tx = 112 + i * 36;
            const th = i % 2 === 0 ? 18 : 11;
            ctx.beginPath();
            ctx.moveTo(tx, 154);
            ctx.lineTo(tx, 154 - th);
            ctx.stroke();
        }
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        if (matByName.mat_shell_polymer) matByName.mat_shell_polymer.color.set(p.shell);
        if (matByName.mat_shell_trim) matByName.mat_shell_trim.color.set(p.trim);
        if (matByName.mat_foam_liner) matByName.mat_foam_liner.color.set(p.foam);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(p.accent);
            setDayEmissive(matByName.mat_status_led, p.accent, 0.28);
            setNightEmissive(matByName.mat_status_led, p.accent, 1.45);
        }
    });

    const halfT = L.shellThick * 0.5;
    const shellSection = [
        [-0.48, -halfT * 0.7], [-0.50, 0.0], [-0.48, halfT * 0.7],
        [-0.36, halfT], [0.36, halfT],
        [0.48, halfT * 0.7], [0.50, 0.0], [0.48, -halfT * 0.7],
        [0.36, -halfT], [-0.36, -halfT]
    ];

    const frontPath = [];
    const frontStations = [];
    const frontTopRim = [];
    const frontBotRim = [];
    const frontSteps = 12;
    for (let i = 0; i <= frontSteps; i++) {
        const u = i / frontSteps;
        const ang = (-0.54 + u * 1.08) * Math.PI;
        const frontFactor = Math.max(0, Math.cos(ang));
        const hLocal = L.shellH * (0.86 + 0.30 * frontFactor * frontFactor);
        const yCenter = 0.008 * frontFactor;
        const px = L.rNeckX * Math.sin(ang);
        const pz = L.rNeckZ * Math.cos(ang);
        frontPath.push([px, yCenter, pz]);
        frontStations.push({ t: u, profile: shellSection, scaleX: hLocal, scaleY: 1.0 });
        frontTopRim.push([px * 0.99, yCenter + hLocal * 0.50, pz * 0.99]);
        frontBotRim.push([px * 1.01, yCenter - hLocal * 0.50, pz * 1.01]);
    }

    const frontShell = markNamedPart(makeMesh(
        'front_shell_main',
        makeLoftSurface(frontPath, frontStations, { tubularSeg: 20, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }),
        matShell
    ));
    animGroup.add(frontShell);

    const frontLinerTop = makeMesh('front_liner_top', makeTaperedTube(frontTopRim, L.rLiner, 18, 8), matFoam);
    const frontLinerBot = makeMesh('front_liner_bot', makeTaperedTube(frontBotRim, L.rLiner * 1.05, 18, 8), matFoam);
    animGroup.add(frontLinerTop, frontLinerBot);

    const chinArc = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const ang = (-0.28 + u * 0.56) * Math.PI;
        const cf = Math.cos(ang * 1.4);
        chinArc.push([
            L.rNeckX * 1.05 * Math.sin(ang),
            L.shellH * 0.56 + 0.016 * cf,
            L.rNeckZ * 1.08 * Math.cos(ang) + 0.016 * cf
        ]);
    }
    const chinCradle = markNamedPart(makeMesh(
        'chin_cradle_lip',
        makeTaperedTube(chinArc, [0.012, 0.016, 0.019, 0.020, 0.019, 0.016, 0.012], 14, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }),
        matShell
    ));
    const chinPad = makeMesh('chin_pad_cushion', makeRoundedBox(0.088 * baseScale, 0.024, 0.044, 0.010, 2, 2.5), matFoam);
    chinPad.position.set(0, L.shellH * 0.58 + 0.012, L.rNeckZ * 1.02 + 0.008);
    chinPad.rotation.x = -0.18;
    animGroup.add(chinCradle, chinPad);

    const sternalApron = markNamedPart(makeMesh(
        'sternal_apron_plate',
        makeRoundedBox(0.096 * baseScale, 0.052 * collarHeight, 0.022, 0.008, 2, 2.4, 0.88),
        matTrim
    ));
    sternalApron.position.set(0, -L.shellH * 0.44, L.rNeckZ + 0.008);
    sternalApron.rotation.x = -0.16;
    animGroup.add(sternalApron);

    mountSurfaceDecal('medical_spec_decal', sternalApron, matSpecDecal, [0.072 * baseScale, 0.028 * collarHeight], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tracheaBezel = markNamedPart(makeMesh(
        'trachea_bezel',
        makeRecessedPanel(0.056 * baseScale, 0.046 * collarHeight, 0.018, 0.009, 0.010, 0.004, { upAxis: '+z' }),
        matTrim
    ));
    tracheaBezel.position.set(0, L.shellH * 0.06, L.rNeckZ + 0.005);
    animGroup.add(tracheaBezel);

    for (const [idx, vy] of [-0.008, 0.008].entries()) {
        const bar = makeMesh(`trachea_vent_bar_${idx + 1}`, makeRoundedBox(0.040 * baseScale, 0.005, 0.008, 0.002, 2, 2.2), matMetal);
        bar.position.set(0, L.shellH * 0.06 + vy * collarHeight, L.rNeckZ + 0.010);
        animGroup.add(bar);
    }

    const rearShellPivot = markNamedPart(mountPivotAtLocal('rear_shell_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
        role: 'clamshell_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 75] }
    }));
    const rearShellOffset = makeOffsetGroup(rearShellPivot, 'rear_shell_offset', { rot: [0, L.openRad, 0] });

    const rearPath = [];
    const rearStations = [];
    const rearTopRim = [];
    const rearBotRim = [];
    const rearSteps = 12;
    for (let i = 0; i <= rearSteps; i++) {
        const u = i / rearSteps;
        const ang = (0.48 + u * 1.04) * Math.PI;
        const backFactor = Math.max(0, -Math.cos(ang));
        const hLocal = L.shellH * (0.86 + 0.24 * backFactor * backFactor);
        const yCenter = 0.010 * backFactor;
        const px = L.rNeckX * Math.sin(ang) - L.hingeX;
        const pz = L.rNeckZ * Math.cos(ang) - L.hingeZ;
        rearPath.push([px, yCenter, pz]);
        rearStations.push({ t: u, profile: shellSection, scaleX: hLocal, scaleY: 1.0 });
        rearTopRim.push([px, yCenter + hLocal * 0.50, pz]);
        rearBotRim.push([px, yCenter - hLocal * 0.50, pz]);
    }

    const rearShell = markNamedPart(makeMesh(
        'rear_shell_main',
        makeLoftSurface(rearPath, rearStations, { tubularSeg: 20, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }),
        matShell
    ));
    const rearLinerTop = makeMesh('rear_liner_top', makeTaperedTube(rearTopRim, L.rLiner, 18, 8), matFoam);
    const rearLinerBot = makeMesh('rear_liner_bot', makeTaperedTube(rearBotRim, L.rLiner * 1.05, 18, 8), matFoam);
    rearShellOffset.add(rearShell, rearLinerTop, rearLinerBot);

    const rearSpineRib = markNamedPart(makeMesh(
        'rear_spine_rib',
        makeRoundedBox(0.026, L.shellH * 0.92, 0.018, 0.006, 2, 2.4),
        matTrim
    ));
    rearSpineRib.position.set(-L.hingeX, 0.008, -L.rNeckZ - L.hingeZ - 0.006);
    rearShellOffset.add(rearSpineRib);

    const occipitalPad = makeMesh('occipital_pad', makeRoundedBox(0.082 * baseScale, 0.032, 0.022, 0.009, 2, 2.4), matFoam);
    occipitalPad.position.set(-L.hingeX, L.shellH * 0.44, -L.rNeckZ - L.hingeZ + 0.006);
    rearShellOffset.add(occipitalPad);

    for (const [side, sx] of [['l', 0.038], ['r', -0.038]]) {
        const vent = makeMesh(`rear_vent_bezel_${side}`, makeRecessedPanel(0.026, 0.044 * collarHeight, 0.014, 0.005, 0.007, 0.003, { upAxis: '-z' }), matTrim);
        vent.position.set(-L.hingeX + sx * baseScale, 0.006, -L.rNeckZ * 0.92 - L.hingeZ - 0.005);
        vent.rotation.y = side === 'l' ? -0.34 : 0.34;
        rearShellOffset.add(vent);
    }

    const hingeKnuckle = markNamedPart(makeMesh('hinge_knuckle_l', makeRoundedBox(0.022, 0.048 * collarHeight, 0.028, 0.007, 2, 2.4), matMetal));
    const hingePin = makeMesh('hinge_pin_l', new THREE.CylinderGeometry(L.rPin, L.rPin, 0.062 * collarHeight, 10), matMetal);
    rearShellPivot.add(hingeKnuckle, hingePin);

    const buckleLoopR = markNamedPart(makeMesh('buckle_loop_r', makeRecessedPanel(0.018, 0.044, 0.030, 0.006, 0.010, 0.003, { upAxis: '-x' }), matMetal));
    buckleLoopR.position.set(-L.rNeckX - 0.006, 0, 0.030);
    animGroup.add(buckleLoopR);

    const strapRPivot = markNamedPart(mountPivotAtLocal('strap_r_pivot', rearShellOffset, [-L.hingeX * 2, 0, 0], {
        role: 'velcro_strap_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }
    }));
    const strapROffset = makeOffsetGroup(strapRPivot, 'strap_r_offset', { rot: [0, -L.strapOpenRad, 0] });

    const strapBandR = makeMesh(
        'strap_band_r',
        makeTaperedTube([[0, 0, -0.022], [-0.010, 0, 0.014], [-0.004, 0, 0.056]], 0.018, 10, 8, { profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] }),
        matStrap
    );
    const strapTabR = markNamedPart(makeMesh('strap_pull_tab_r', makeRoundedBox(0.014, 0.036, 0.024, 0.005, 2, 2.3), matFoam));
    strapTabR.position.set(-0.008, 0, 0.066);
    strapROffset.add(strapBandR, strapTabR);

    for (const [tag, rx, rz, host] of [
        ['fl', L.rNeckX * 0.84, L.rNeckZ * 0.56, animGroup],
        ['fr', -L.rNeckX * 0.84, L.rNeckZ * 0.56, animGroup],
        ['rl', L.rNeckX * 0.82 - L.hingeX, -L.rNeckZ * 0.56 - L.hingeZ, rearShellOffset],
        ['rr', -L.rNeckX * 0.82 - L.hingeX, -L.rNeckZ * 0.56 - L.hingeZ, rearShellOffset]
    ]) {
        const rivet = makeMesh(`rivet_${tag}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012, 8), matMetal);
        rivet.position.set(rx, 0.022 * collarHeight, rz);
        rivet.rotation.z = Math.PI * 0.5;
        rivet.rotation.y = Math.atan2(rx, rz);
        host.add(rivet);
    }

    if (L.hasHeightDial) {
        const dialHousing = markNamedPart(makeMesh('dial_housing', makeRoundedBox(0.054, 0.044, 0.022, 0.007, 2, 2.4), matShell));
        dialHousing.position.set(0, -L.shellH * 0.16, L.rNeckZ + 0.012);
        animGroup.add(dialHousing);

        for (const [side, sx] of [['l', 0.024], ['r', -0.024]]) {
            const rail = makeMesh(`guide_rail_${side}`, makeRoundedBox(0.010, L.shellH * 0.62, 0.012, 0.003, 2, 2.3), matMetal);
            rail.position.set(sx, 0.002, L.rNeckZ + 0.009);
            animGroup.add(rail);
        }

        const dialPivot = markNamedPart(mountPivotAtLocal('height_dial_pivot', animGroup, [0, -L.shellH * 0.16, L.rNeckZ + 0.024], {
            role: 'height_adjust_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
        }));
        const dialWheel = makeMesh('height_dial_wheel', makeBeveledExtrude(makeCogPoints(12, L.rDial, L.rDial * 0.84, 0.5), 0.012, 0.003, { axis: 'z' }), matMetal);
        const dialCap = makeMesh('height_dial_cap', new THREE.CylinderGeometry(L.rDial * 0.56, L.rDial * 0.56, 0.016, 12), matFoam);
        dialCap.rotation.x = Math.PI * 0.5;
        dialCap.position.z = 0.002;
        dialPivot.add(dialWheel, dialCap);
    }

    if (L.hasSensorPod) {
        const podX = L.rNeckX * 0.72;
        const podY = L.shellH * 0.16;
        const podZ = L.rNeckZ * 0.76;
        const podYaw = Math.atan2(podX, podZ);

        const podGroup = makeOffsetGroup(animGroup, 'sensor_pod_offset', { rot: [0, podYaw, 0], pos: [podX, podY, podZ] });
        const podBody = markNamedPart(makeMesh('sensor_pod_body', makeRoundedBox(0.036, 0.044, 0.018, 0.006, 2, 2.4), matStrap));
        const podBezel = makeMesh('sensor_pod_bezel', makeRecessedPanel(0.028, 0.034, 0.010, 0.004, 0.005, 0.002, { upAxis: '+z' }), matMetal);
        podBezel.position.z = 0.007;
        const podGlass = makeMesh('sensor_pod_glass', makeRoundedBox(0.020, 0.024, 0.004, 0.002, 2, 2.2), matGlass, false);
        podGlass.position.z = 0.011;
        podGroup.add(podBody, podBezel, podGlass);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', podGroup, [0, 0.004, 0.008], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const statusLed = makeMesh('sensor_status_led', new THREE.SphereGeometry(0.0055, 10, 8), matLed, false);
        corePivot.add(statusLed);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_front_shell', type: 'box', parentNode: animGroup,
        center: [0, 0.006, L.rNeckZ * 0.56],
        halfExtents: [L.rNeckX * 1.08, L.shellH * 0.68, L.rNeckZ * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_rear_shell', type: 'box', parentNode: rearShellPivot,
        center: [-L.hingeX, 0.006, -L.rNeckZ * 0.52 - L.hingeZ],
        halfExtents: [L.rNeckX * 1.05, L.shellH * 0.62, L.rNeckZ * 0.56],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}