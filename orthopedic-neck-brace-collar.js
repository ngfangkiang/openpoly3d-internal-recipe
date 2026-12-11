// Asset: orthopedic_neck_brace_collar | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Two-piece hinged cervical collar with overhanging plush foam liner, trachea port, ratchet chin adjuster & posture pod.
export const meta = {
    id: 'orthopedic_neck_brace_collar',
    name: 'Orthopedic Neck Brace Collar',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_neck', 'hinged_clamshell', 'adjustable_chin_cradle'],
    sceneTags: ['neck_brace', 'cervical_collar', 'medical', 'wearable', 'orthopedic', 'hospital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_foam', options: ['clinical_foam', 'rehab_tan', 'tactical_medic'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        collarHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasChinAdjuster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Recovery', values: { colorway: 'clinical_foam', fitClearance: 1.05, collarHeight: 1.0, openAmount: 0.0, hasChinAdjuster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Soft Low-Profile', values: { colorway: 'rehab_tan', fitClearance: 0.95, collarHeight: 0.85, openAmount: 0.0, hasChinAdjuster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Rigid Trauma Brace', values: { colorway: 'clinical_foam', fitClearance: 1.2, collarHeight: 1.2, openAmount: 0.0, hasChinAdjuster: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Medic Open & Active', values: { colorway: 'tactical_medic', fitClearance: 1.1, collarHeight: 1.05, openAmount: 0.6, hasChinAdjuster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rehab Clamshell Open', values: { colorway: 'rehab_tan', fitClearance: 1.0, collarHeight: 0.9, openAmount: 0.4, hasChinAdjuster: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medical_arm_sling', 'first_aid_kit_prop', 'clinic_recovery_chair', 'ergonomic_crutch_pair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_foam', 'rehab_tan', 'tactical_medic'], 'clinical_foam');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const collarHeight = clamp(options.collarHeight, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasChinAdjuster = options.hasChinAdjuster !== undefined ? Boolean(options.hasChinAdjuster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, collarHeight, openAmount, hasChinAdjuster, nightMode, scale: S });

    const PALETTES = {
        clinical_foam: { shell: '#EEF5FB', foam: '#5BB5C7', strap: '#3A414A', hardware: '#B8C4D0', vent: '#2E333B', led: '#00E5FF', badgeBg: '#2F6FD6', badgeText: '#EEF5FB' },
        rehab_tan: { shell: '#E2C285', foam: '#FFF6E5', strap: '#5A3A22', hardware: '#D4A24C', vent: '#4A3624', led: '#FF9E2C', badgeBg: '#6E4726', badgeText: '#FFF6E5' },
        tactical_medic: { shell: '#525964', foam: '#C93B4B', strap: '#2E333B', hardware: '#B8C4D0', vent: '#1E2228', led: '#FF9E2C', badgeBg: '#C93B4B', badgeText: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_foam;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const baseTempleW = clr && clr.templeHalfW ? clr.templeHalfW : 0.092;

    const L = strictLayout({
        S,
        rInnerX: Math.max(0.082, baseTempleW * 0.92) * S * fitClearance,
        rInnerZ: Math.max(0.088, baseTempleW * 0.98) * S * fitClearance,
        shellThick: 0.018 * S,
        foamThick: 0.015 * S,
        foamOverhang: 0.010 * S,
        collarH: 0.135 * S * collarHeight,
        rMidX: (Math.max(0.082, baseTempleW * 0.92) * fitClearance + 0.014) * S,
        rMidZ: (Math.max(0.088, baseTempleW * 0.98) * fitClearance + 0.014) * S,
        rFoamX: (Math.max(0.082, baseTempleW * 0.92) * fitClearance + 0.002) * S,
        rFoamZ: (Math.max(0.088, baseTempleW * 0.98) * fitClearance + 0.002) * S,
        rOuterX: (Math.max(0.082, baseTempleW * 0.92) * fitClearance + 0.023) * S,
        rOuterZ: (Math.max(0.088, baseTempleW * 0.98) * fitClearance + 0.023) * S,
        hingeX: (Math.max(0.082, baseTempleW * 0.92) * fitClearance + 0.020) * S,
        hingeZ: 0.004 * S,
        chinLiftY: (hasChinAdjuster ? 0.010 : 0.0) * S,
        rPin: 0.007 * S,
        rDial: 0.019 * S,
        rRivet: 0.0065 * S
    });

    const matShell = makeMat('mat_collar_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.04, clearcoat: 0.12, clearcoatRoughness: 0.35
    });
    const matFoam = makeMat('mat_foam_liner', 'cloth_accent', {
        color: pal.foam, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_strap_webbing', 'secondary_trim', {
        color: pal.strap, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matVent = makeMat('mat_vent_recess', 'secondary_trim', {
        color: pal.vent, roughness: 0.84, metalness: 0.04
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_collar_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(12, 16, w - 24, h - 32, 24);
        ctx.fill();
        ctx.strokeStyle = pal.badgeText;
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = pal.badgeText;
        ctx.fillRect(36, 46, 28, 10);
        ctx.fillRect(45, 37, 10, 28);
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('C-BRACE', 80, 52, w - 108);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ORTHO FIT · M/L', 36, 98, w - 72);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_foam;
        if (matByName.mat_collar_shell) matByName.mat_collar_shell.color.set(p.shell);
        if (matByName.mat_foam_liner) matByName.mat_foam_liner.color.set(p.foam);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
        if (matByName.mat_vent_recess) matByName.mat_vent_recess.color.set(p.vent);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(p.led);
            setDayEmissive(matByName.mat_status_led, p.led, 0.22);
            setNightEmissive(matByName.mat_status_led, p.led, 1.5);
        }
    });

    function makeRoundedRectProfile(halfH, halfT, cornerR) {
        const cr = Math.min(cornerR, halfH * 0.45, halfT * 0.45);
        const pts = [];
        const corners = [
            [halfH - cr, halfT - cr, 0, Math.PI * 0.5],
            [-halfH + cr, halfT - cr, Math.PI * 0.5, Math.PI],
            [-halfH + cr, -halfT + cr, Math.PI, Math.PI * 1.5],
            [halfH - cr, -halfT + cr, Math.PI * 1.5, Math.PI * 2]
        ];
        for (const [cx, cy, a0, a1] of corners) {
            for (let i = 0; i <= 2; i++) {
                const a = a0 + (a1 - a0) * (i / 2);
                pts.push([cx + Math.cos(a) * cr, cy + Math.sin(a) * cr]);
            }
        }
        return pts;
    }

    function buildArcLoft(rX, rZ, aStart, aEnd, steps, heightFn, thickVal, yFn, ox, oz) {
        const path = [];
        const stations = [];
        const baseProf = makeRoundedRectProfile(0.5, 0.5, 0.18);
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const a = aStart + (aEnd - aStart) * t;
            path.push([rX * Math.sin(a) - ox, yFn(t), rZ * Math.cos(a) - oz]);
            stations.push({ t, profile: baseProf, scaleX: heightFn(t), scaleY: thickVal });
        }
        return makeLoftSurface(path, stations, {
            tubularSeg: Math.max(16, steps * 2),
            radialSeg: baseProf.length,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothStep: true,
            smoothCapNormals: true
        });
    }

    const antHeightFn = (t) => {
        const c = Math.cos((t - 0.5) * Math.PI);
        return L.collarH * (0.64 + 0.38 * c * c);
    };
    const antFoamHeightFn = (t) => antHeightFn(t) + L.foamOverhang * 2;
    const antYFn = (t) => {
        const c = Math.cos((t - 0.5) * Math.PI);
        return -0.008 * S + 0.008 * S * c;
    };

    const antShell = markNamedPart(makeMesh(
        'anterior_shell',
        buildArcLoft(L.rMidX, L.rMidZ, -0.46 * Math.PI, 0.46 * Math.PI, 10, antHeightFn, L.shellThick, antYFn, 0, 0),
        matShell
    ));
    const antFoam = markNamedPart(makeMesh(
        'anterior_foam_liner',
        buildArcLoft(L.rFoamX, L.rFoamZ, -0.47 * Math.PI, 0.47 * Math.PI, 10, antFoamHeightFn, L.foamThick, antYFn, 0, 0),
        matFoam
    ));
    animGroup.add(antShell, antFoam);

    const tracheaBezel = markNamedPart(makeMesh(
        'trachea_airway_port',
        makeRecessedPanel(0.056 * S, 0.044 * S, 0.020 * S, 0.009 * S, 0.011 * S, 0.004 * S, { face: '+z' }),
        matShell
    ));
    tracheaBezel.position.set(0, -0.006 * S, L.rOuterZ - 0.004 * S);
    const tracheaBack = makeMesh(
        'trachea_airway_grille',
        makeRoundedBox(0.040 * S, 0.028 * S, 0.008 * S, 0.003 * S, 2, 2.3),
        matVent
    );
    tracheaBack.position.set(0, -0.006 * S, L.rOuterZ - 0.004 * S);
    animGroup.add(tracheaBezel, tracheaBack);

    const sternalBase = markNamedPart(makeMesh(
        'sternal_flange_shell',
        makeRoundedBox(0.096 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5, 0.88),
        matShell
    ));
    sternalBase.position.set(0, -L.collarH * 0.46, L.rOuterZ - 0.003 * S);
    sternalBase.rotation.x = -0.22;
    const sternalPad = makeMesh(
        'sternal_foam_pad',
        makeRoundedBox(0.104 * S, 0.052 * S, 0.014 * S, 0.006 * S, 2, 2.5),
        matFoam
    );
    sternalPad.position.set(0, -L.collarH * 0.46, L.rOuterZ - 0.014 * S);
    sternalPad.rotation.x = -0.22;
    animGroup.add(sternalBase, sternalPad);

    mountSurfaceDecal('sternal_spec_badge', sternalBase, matBadge, [0.068 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const chinPivot = markNamedPart(mountPivotAtLocal('chin_support_pivot', animGroup, [0, L.collarH * 0.46, L.rMidZ * 0.96], {
        role: 'chin_height_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.024 * S] }
    }));
    const chinOffset = makeOffsetGroup(chinPivot, 'chin_support_offset', { rot: [0, 0, 0], pos: [0, L.chinLiftY, 0] });
    const chinShell = markNamedPart(makeMesh(
        'chin_cradle_shell',
        makeRoundedBox(0.102 * S, 0.024 * S, 0.056 * S, 0.009 * S, 2, 2.5),
        matShell
    ));
    chinShell.position.set(0, 0.004 * S, 0.006 * S);
    chinShell.rotation.x = 0.14;
    const chinPad = makeMesh(
        'chin_cradle_pad',
        makeRoundedBox(0.110 * S, 0.016 * S, 0.062 * S, 0.007 * S, 2, 2.5),
        matFoam
    );
    chinPad.position.set(0, 0.014 * S, 0.003 * S);
    chinPad.rotation.x = 0.14;
    const chinLipFront = makeMesh(
        'chin_front_lip',
        makeRoundedBox(0.080 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4),
        matShell
    );
    chinLipFront.position.set(0, 0.010 * S, 0.028 * S);
    chinOffset.add(chinShell, chinPad, chinLipFront);

    if (hasChinAdjuster) {
        const dialLathe = makeLatheProfile([
            [0, -0.008 * S], [L.rDial * 0.85, -0.008 * S], [L.rDial, -0.002 * S],
            [L.rDial, 0.008 * S], [L.rDial * 0.72, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const ratchetDial = markNamedPart(makeMesh('chin_ratchet_dial', dialLathe, matHardware));
        ratchetDial.rotation.x = Math.PI * 0.5;
        ratchetDial.position.set(0, L.collarH * 0.24, L.rOuterZ + 0.005 * S);
        const dialCap = makeMesh('chin_dial_cap', makeRoundedBox(0.014 * S, 0.005 * S, 0.008 * S, 0.002 * S, 2, 2.3), matStrap);
        dialCap.position.set(0, L.collarH * 0.24, L.rOuterZ + 0.015 * S);
        animGroup.add(ratchetDial, dialCap);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const rail = makeMesh(
                `chin_adjust_rail_${idx === 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.011 * S, L.collarH * 0.42, 0.012 * S, 0.004 * S, 2, 2.4),
                matHardware
            );
            rail.position.set(sgn * 0.036 * S, L.collarH * 0.24, L.rOuterZ - 0.005 * S);
            const strut = makeMesh(
                `chin_support_strut_${idx === 0 ? 'r' : 'l'}`,
                makeRoundedBox(0.010 * S, 0.030 * S, 0.011 * S, 0.003 * S, 2, 2.4),
                matHardware
            );
            strut.position.set(sgn * 0.036 * S, -0.012 * S, 0.006 * S);
            animGroup.add(rail);
            chinOffset.add(strut);
        }
    }

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const ang = sgn * 0.27 * Math.PI;
        const rib = makeMesh(
            `anterior_cheek_rib_${sideTag}`,
            makeRoundedBox(0.014 * S, L.collarH * 0.58, 0.016 * S, 0.005 * S, 2, 2.4),
            matShell
        );
        rib.position.set(L.rOuterX * Math.sin(ang), -0.004 * S, L.rOuterZ * Math.cos(ang));
        rib.rotation.y = ang;
        const vent = makeMesh(
            `anterior_side_vent_${sideTag}`,
            makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.3),
            matVent
        );
        const ventAng = sgn * 0.36 * Math.PI;
        vent.position.set((L.rOuterX - 0.001 * S) * Math.sin(ventAng), -0.004 * S, (L.rOuterZ - 0.001 * S) * Math.cos(ventAng));
        vent.rotation.y = ventAng;
        animGroup.add(rib, vent);
    }

    const podAng = 0.21 * Math.PI;
    const podGroup = markNamedPart(makeMesh(
        'posture_sensor_pod',
        makeRoundedBox(0.030 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.5),
        matHardware
    ));
    podGroup.position.set((L.rOuterX + 0.002 * S) * Math.sin(podAng), 0.012 * S, (L.rOuterZ + 0.002 * S) * Math.cos(podAng));
    podGroup.rotation.y = podAng;
    const podLed = makeMesh(
        'posture_sensor_led',
        makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.3),
        matLed,
        false
    );
    podLed.position.set(0, 0, 0.006 * S);
    podGroup.add(podLed);
    animGroup.add(podGroup);

    const hingeKnuckleTop = makeMesh('hinge_knuckle_top', makeRoundedBox(0.020 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4), matHardware);
    hingeKnuckleTop.position.set(L.hingeX, 0.024 * S, L.hingeZ);
    const hingeKnuckleBot = makeMesh('hinge_knuckle_bot', makeRoundedBox(0.020 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4), matHardware);
    hingeKnuckleBot.position.set(L.hingeX, -0.024 * S, L.hingeZ);
    const hingePin = makeMesh(
        'hinge_steel_pin',
        makeLatheProfile([[0, -0.040 * S], [L.rPin, -0.040 * S], [L.rPin, 0.040 * S], [0, 0.040 * S]], 10),
        matHardware
    );
    hingePin.position.set(L.hingeX, 0, L.hingeZ);
    animGroup.add(hingeKnuckleTop, hingeKnuckleBot, hingePin);

    const rearShellPivot = markNamedPart(mountPivotAtLocal('rear_shell_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
        role: 'collar_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const rearShellOffset = makeOffsetGroup(rearShellPivot, 'rear_shell_offset', { rot: [0, -openAmount * 1.05, 0] });

    const postHeightFn = (t) => {
        const c = Math.cos((t - 0.5) * Math.PI);
        return L.collarH * (0.62 + 0.34 * c * c);
    };
    const postFoamHeightFn = (t) => postHeightFn(t) + L.foamOverhang * 2;
    const postYFn = (t) => {
        const c = Math.cos((t - 0.5) * Math.PI);
        return -0.006 * S + 0.014 * S * c;
    };

    const postShell = markNamedPart(makeMesh(
        'posterior_shell',
        buildArcLoft(L.rMidX, L.rMidZ, 0.52 * Math.PI, 1.48 * Math.PI, 10, postHeightFn, L.shellThick, postYFn, L.hingeX, L.hingeZ),
        matShell
    ));
    const postFoam = markNamedPart(makeMesh(
        'posterior_foam_liner',
        buildArcLoft(L.rFoamX, L.rFoamZ, 0.51 * Math.PI, 1.49 * Math.PI, 10, postFoamHeightFn, L.foamThick, postYFn, L.hingeX, L.hingeZ),
        matFoam
    ));
    const hingeMid = makeMesh('hinge_knuckle_mid', makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4), matHardware);
    hingeMid.position.set(0, 0, 0);
    rearShellOffset.add(postShell, postFoam, hingeMid);

    const occipitalSpine = markNamedPart(makeMesh(
        'occipital_spine_rib',
        makeRoundedBox(0.028 * S, L.collarH * 0.78, 0.018 * S, 0.006 * S, 2, 2.5),
        matShell
    ));
    occipitalSpine.position.set(-L.hingeX, 0.004 * S, -L.rOuterZ - L.hingeZ);
    const occipitalPad = makeMesh(
        'occipital_crest_pad',
        makeRoundedBox(0.092 * S, 0.024 * S, 0.018 * S, 0.007 * S, 2, 2.5),
        matFoam
    );
    occipitalPad.position.set(-L.hingeX, L.collarH * 0.44, -L.rFoamZ - L.hingeZ + 0.002 * S);
    rearShellOffset.add(occipitalSpine, occipitalPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const ang = Math.PI + sgn * 0.18 * Math.PI;
        const rVent = makeMesh(
            `posterior_vent_${tag}`,
            makeRoundedBox(0.024 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.3),
            matVent
        );
        rVent.position.set(L.rOuterX * Math.sin(ang) - L.hingeX, 0.004 * S, L.rOuterZ * Math.cos(ang) - L.hingeZ);
        rVent.rotation.y = ang;
        const rRivetMesh = makeMesh(
            `posterior_rivet_${tag}`,
            makeLatheProfile([[0, -0.004 * S], [L.rRivet, -0.004 * S], [L.rRivet, 0.003 * S], [L.rRivet * 0.6, 0.006 * S], [0, 0.006 * S]], 10),
            matHardware
        );
        const rivAng = Math.PI + sgn * 0.34 * Math.PI;
        rRivetMesh.position.set(L.rOuterX * Math.sin(rivAng) - L.hingeX, 0.014 * S, L.rOuterZ * Math.cos(rivAng) - L.hingeZ);
        rRivetMesh.rotation.z = sgn * Math.PI * 0.5;
        rearShellOffset.add(rVent, rRivetMesh);
    }

    const strapPivot = markNamedPart(mountPivotAtLocal('strap_latch_pivot', animGroup, [-L.hingeX, 0.002 * S, L.hingeZ + 0.014 * S], {
        role: 'velcro_strap_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 80] }, defaultOpenRatio: openAmount
    }));
    const strapOffset = makeOffsetGroup(strapPivot, 'strap_latch_offset', { rot: [0, openAmount * 0.95, 0] });
    const strapGeo = makeTaperedTube(
        [[0, 0, 0.012 * S], [-0.008 * S, 0, -0.018 * S], [-0.004 * S, 0, -0.056 * S], [0.006 * S, 0, -0.082 * S]],
        [0.016 * S, 0.016 * S, 0.015 * S, 0.014 * S],
        12, 8, { profile: 'strap', aspect: 0.32, normalHint: [1, 0, 0] }
    );
    const strapMesh = markNamedPart(makeMesh('velcro_retention_strap', strapGeo, matStrap));
    const strapTab = makeMesh('velcro_pull_tab', makeRoundedBox(0.012 * S, 0.036 * S, 0.018 * S, 0.004 * S, 2, 2.4), matHardware);
    strapTab.position.set(0.005 * S, 0, -0.082 * S);
    const buckleLoop = makeMesh(
        'strap_d_ring_buckle',
        makeTaperedTube(
            [[-0.004 * S, -0.020 * S, 0.004 * S], [-0.004 * S, 0.020 * S, 0.004 * S], [-0.004 * S, 0.020 * S, -0.010 * S], [-0.004 * S, -0.020 * S, -0.010 * S]],
            0.004 * S, 12, 6, { closed: true }
        ),
        matHardware
    );
    const strapRivet = makeMesh(
        'strap_anchor_rivet',
        makeLatheProfile([[0, -0.005 * S], [L.rRivet * 1.1, -0.005 * S], [L.rRivet * 1.1, 0.004 * S], [0, 0.006 * S]], 10),
        matHardware
    );
    strapRivet.rotation.z = Math.PI * 0.5;
    strapRivet.position.set(-0.002 * S, 0, 0.010 * S);
    strapOffset.add(strapMesh, strapTab, buckleLoop, strapRivet);

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_collar_anterior', type: 'box', parentNode: animGroup,
        center: [0, 0, L.rMidZ * 0.55], halfExtents: [L.rOuterX, L.collarH * 0.58, L.rOuterZ * 0.55], layer: 'equipment'
    });
    addCollider({
        name: 'col_collar_posterior', type: 'box', parentNode: rearShellOffset,
        center: [-L.hingeX, 0, -L.rMidZ * 0.55 - L.hingeZ], halfExtents: [L.rOuterX * 0.96, L.collarH * 0.54, L.rOuterZ * 0.52], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}