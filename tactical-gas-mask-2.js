// Asset: tactical_gas_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'tactical_gas_mask',
    name: 'Tactical Gas Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_face', 'articulated_visor', 'articulated_respirator'],
    sceneTags: ['gas_mask', 'respirator', 'wearable', 'face_wear', 'tactical', 'hazmat', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'hazard_yellow', 'stealth_carbon'] },
        filterLayout: { type: 'select', group: 'structure', default: 'dual_cheek', options: ['dual_cheek', 'single_center', 'twin_hose'] },
        hasBlastVisor: { type: 'boolean', group: 'structure', default: true },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Dual',
            values: { colorway: 'olive_tactical', filterLayout: 'dual_cheek', hasBlastVisor: true, fitClearance: 1.0, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout',
            values: { colorway: 'stealth_carbon', filterLayout: 'single_center', hasBlastVisor: false, fitClearance: 0.9, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hazmat Twin',
            values: { colorway: 'hazard_yellow', filterLayout: 'twin_hose', hasBlastVisor: true, fitClearance: 1.15, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Visor Up',
            values: { colorway: 'stealth_carbon', filterLayout: 'dual_cheek', hasBlastVisor: true, fitClearance: 1.05, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial Single',
            values: { colorway: 'hazard_yellow', filterLayout: 'single_center', hasBlastVisor: true, fitClearance: 1.0, openAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'hazmat_rebreather_pack', 'night_vision_goggles', 'biohazard_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'hazard_yellow', 'stealth_carbon'], 'olive_tactical');
    const filterLayout = pick(options.filterLayout, ['dual_cheek', 'single_center', 'twin_hose'], 'dual_cheek');
    const hasBlastVisor = options.hasBlastVisor !== undefined ? Boolean(options.hasBlastVisor) : true;
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, filterLayout, hasBlastVisor, fitClearance, openAmount, nightMode, scale: S });

    const PALETTES = {
        olive_tactical: {
            rubber: '#343B34',
            shell: '#4F5D46',
            hardware: '#8C969E',
            strap: '#2B302B',
            lens: '#6CA6CD',
            led: '#00E5FF',
            stripe: '#D4A24C'
        },
        hazard_yellow: {
            rubber: '#2E333B',
            shell: '#D9A326',
            hardware: '#B8C4D0',
            strap: '#3A414A',
            lens: '#7EC8E3',
            led: '#FF9E2C',
            stripe: '#22262C'
        },
        stealth_carbon: {
            rubber: '#242830',
            shell: '#383F4B',
            hardware: '#7A828E',
            strap: '#1E2228',
            lens: '#4A89B8',
            led: '#FF3B6B',
            stripe: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        fitClearance,
        bridgeZ: (clr.bridgeZ !== undefined ? clr.bridgeZ : 0.025) * S,
        templeHalfW: Math.max(0.205, clr.templeHalfW !== undefined ? clr.templeHalfW : 0.215) * S,
        templeLen: Math.max(0.28, clr.templeLen !== undefined ? clr.templeLen : 0.30) * S,
        cradleZ: 0.395 * fitClearance * S,
        crownY: 0.235 * fitClearance * S,
        faceW: 0.22 * S,
        faceH: 0.215 * S,
        faceD: 0.095 * S,
        lensOffsetX: 0.058 * S,
        lensY: 0.018 * S,
        lensZ: 0.068 * S,
        rLens: 0.044 * S,
        jawPivotY: -0.046 * S,
        jawPivotZ: 0.052 * S,
        visorPivotY: 0.078 * S,
        visorPivotZ: 0.066 * S,
        rCanister: 0.046 * S,
        canisterLen: 0.072 * S,
        rValve: 0.032 * S,
        rHose: 0.018 * S
    });

    const matRubber = makeMat('mat_mask_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04,
        microKind: 'rubber', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_mask_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_mask_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'cool'
    });
    const matStrap = makeMat('mat_mask_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matInterior = makeMat('mat_mask_interior', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.04
    });
    const matStripe = makeMat('mat_mask_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.42, metalness: 0.12
    });
    const matLens = makeMat('mat_mask_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.48, depthWrite: false,
        side: THREE.FrontSide, renderOrder: 4
    });
    const matLed = makeMat('mat_mask_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matValveDecal = makeCanvasDecal('mat_mask_valve_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9AA4B0';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(ang) * w * 0.12, h * 0.5 + Math.sin(ang) * h * 0.12);
            ctx.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    const matStencilDecal = makeCanvasDecal('mat_mask_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.26)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CBRN-M9', w * 0.5, h * 0.66, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        if (matByName.mat_mask_rubber) matByName.mat_mask_rubber.color.set(p.rubber);
        if (matByName.mat_mask_shell) matByName.mat_mask_shell.color.set(p.shell);
        if (matByName.mat_mask_hardware) matByName.mat_mask_hardware.color.set(p.hardware);
        if (matByName.mat_mask_strap) matByName.mat_mask_strap.color.set(p.strap);
        if (matByName.mat_mask_lens) matByName.mat_mask_lens.color.set(p.lens);
        if (matByName.mat_mask_stripe) matByName.mat_mask_stripe.color.set(p.stripe);
        if (matByName.mat_mask_led) {
            matByName.mat_mask_led.color.set(p.led);
            setDayEmissive(matByName.mat_mask_led, p.led, 0.24);
            setNightEmissive(matByName.mat_mask_led, p.led, 1.45);
        }
    });

    // ---- 1. Primary Facepiece Shell & Peripheral Rubber Seal ----
    const facepieceCore = markNamedPart(makeMesh(
        'mask_facepiece_body',
        makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.036 * S, 3, 2.45, 0.86),
        matRubber
    ));
    facepieceCore.position.set(0, -0.008 * S, L.bridgeZ + 0.022 * S);
    animGroup.add(facepieceCore);

    const browBridge = markNamedPart(makeMesh(
        'mask_brow_plate',
        makeRoundedBox(L.faceW * 0.90, 0.044 * S, 0.052 * S, 0.014 * S, 2, 2.4),
        matShell
    ));
    browBridge.position.set(0, 0.078 * S, L.bridgeZ + 0.036 * S);
    animGroup.add(browBridge);

    mountSurfaceDecal('mask_brow_stencil', browBridge, matStencilDecal, [0.072 * S, 0.026 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const noseRidge = makeMesh(
        'mask_nose_bridge',
        makeRoundedBox(0.036 * S, 0.076 * S, 0.046 * S, 0.012 * S, 2, 2.4),
        matShell
    );
    noseRidge.position.set(0, 0.018 * S, L.bridgeZ + 0.052 * S);
    animGroup.add(noseRidge);

    // Contoured rubber face-seal gasket wrapping behind the facepiece perimeter
    const sealPts = [];
    const sealSegs = 16;
    for (let i = 0; i <= sealSegs; i++) {
        const a = (i / sealSegs) * Math.PI * 2;
        const sx = Math.cos(a) * (L.faceW * 0.50);
        const sy = Math.sin(a) * (L.faceH * 0.49) - 0.008 * S;
        const wrapZ = L.bridgeZ - 0.012 * S - Math.abs(Math.cos(a)) * 0.036 * S;
        sealPts.push([sx, sy, wrapZ]);
    }
    const faceSealGasket = markNamedPart(makeMesh(
        'mask_face_seal_gasket',
        makeTaperedTube(sealPts, 0.016 * S, lodSeg(24, 16), lodSeg(10, 8), { closed: true }),
        matRubber
    ));
    animGroup.add(faceSealGasket);

    // ---- 2. Dual Recessed Ocular Goggle Pods & Lenses ----
    const segBezel = lodSeg(20, 14);
    const bezelGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 1.18, 0],
        [L.rLens * 1.18, 0.024 * S],
        [L.rLens * 1.04, 0.032 * S],
        [L.rLens * 0.88, 0.030 * S],
        [L.rLens * 0.84, 0.014 * S],
        [0, 0.014 * S]
    ], segBezel);
    const lensDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 0.90, 0],
        [L.rLens * 0.88, 0.008 * S],
        [L.rLens * 0.55, 0.016 * S],
        [0, 0.019 * S]
    ], segBezel);
    const eyeBackGeo = makeLatheProfile([
        [0, 0],
        [L.rLens * 0.86, 0],
        [L.rLens * 0.86, 0.010 * S],
        [0, 0.010 * S]
    ], segBezel);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const eyePod = makeGroup(`mask_ocular_pod_${tag}`);
        eyePod.position.set(sgn * L.lensOffsetX, L.lensY, L.lensZ);
        eyePod.rotation.y = sgn * 0.22;
        animGroup.add(eyePod);

        const bezel = markNamedPart(makeMesh(`mask_lens_bezel_${tag}`, bezelGeo, matHardware));
        bezel.rotation.x = Math.PI * 0.5;
        eyePod.add(bezel);

        const eyeBack = makeMesh(`mask_lens_recess_${tag}`, eyeBackGeo, matInterior);
        eyeBack.rotation.x = Math.PI * 0.5;
        eyeBack.position.set(0, 0, 0.008 * S);
        eyePod.add(eyeBack);

        const lens = markNamedPart(makeMesh(`mask_lens_glass_${tag}`, lensDomeGeo, matLens, false));
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(0, 0, 0.018 * S);
        eyePod.add(lens);

        // Dual rim fastener bolts on outer bezel
        for (const [bIdx, bY] of [0.034 * S, -0.034 * S].entries()) {
            const bolt = makeMesh(
                `mask_bezel_bolt_${tag}_${bIdx}`,
                makeRoundedBox(0.010 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.2),
                matHardware
            );
            bolt.position.set(sgn * (L.rLens * 0.78), bY, 0.022 * S);
            eyePod.add(bolt);
        }
    }

    // ---- 3. Articulated Respirator Snout & Filter Assemblies (mask_jaw_pivot) ----
    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawPivotY, L.jawPivotZ], {
        role: 'mask_jaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] },
        defaultOpenRatio: openAmount
    }));
    const jawHost = makeOffsetGroup(jawPivot, 'mask_jaw_offset', {
        rot: [THREE.MathUtils.degToRad(20 * openAmount), 0, 0],
        pos: [0, 0, 0]
    });

    const snoutHousing = markNamedPart(makeMesh(
        'mask_respirator_snout',
        makeRoundedBox(0.118 * S, 0.102 * S, 0.088 * S, 0.024 * S, 3, 2.4, 0.82),
        matRubber
    ));
    snoutHousing.position.set(0, -0.018 * S, 0.032 * S);
    jawHost.add(snoutHousing);

    const chinArmor = markNamedPart(makeMesh(
        'mask_chin_guard',
        makeRoundedBox(0.104 * S, 0.042 * S, 0.068 * S, 0.014 * S, 2, 2.35),
        matShell
    ));
    chinArmor.position.set(0, -0.056 * S, 0.036 * S);
    jawHost.add(chinArmor);

    // Central exhale diaphragm housing
    const valveGeo = makeLatheProfile([
        [0, 0],
        [L.rValve * 1.10, 0],
        [L.rValve * 1.10, 0.018 * S],
        [L.rValve * 0.96, 0.026 * S],
        [0, 0.026 * S]
    ], lodSeg(18, 12));
    const exhaleValve = markNamedPart(makeMesh('mask_exhale_valve', valveGeo, matHardware));
    exhaleValve.rotation.x = Math.PI * 0.5;
    exhaleValve.position.set(0, -0.014 * S, 0.066 * S);
    jawHost.add(exhaleValve);

    mountSurfaceDecal('mask_exhale_grille_decal', exhaleValve, matValveDecal, [L.rValve * 1.65, L.rValve * 1.65], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Helper lathe profile for ribbed filter canister (watertight closed solid)
    const buildFilterCanister = (namePrefix, radius, length, parent, pos, rot, hasLedStrip) => {
        const grp = makeGroup(`${namePrefix}_group`);
        grp.position.set(pos[0], pos[1], pos[2]);
        grp.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(grp);

        const canGeo = makeLatheProfile([
            [0, 0],
            [radius * 0.64, 0],
            [radius * 0.68, length * 0.18],
            [radius * 1.02, length * 0.24],
            [radius * 1.02, length * 0.42],
            [radius * 0.94, length * 0.46],
            [radius * 1.04, length * 0.52],
            [radius * 1.04, length * 0.72],
            [radius * 0.94, length * 0.76],
            [radius * 1.00, length * 0.82],
            [radius * 0.98, length * 0.94],
            [radius * 0.86, length],
            [0, length]
        ], lodSeg(20, 14));
        const body = markNamedPart(makeMesh(`${namePrefix}_body`, canGeo, matShell));
        body.rotation.x = Math.PI * 0.5;
        grp.add(body);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [radius * 0.78, 0],
            [radius * 0.78, length * 0.16],
            [0, length * 0.16]
        ], lodSeg(16, 12));
        const collar = makeMesh(`${namePrefix}_collar`, collarGeo, matHardware);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(0, 0, length * 0.04);
        grp.add(collar);

        const bandGeo = makeLatheProfile([
            [0, 0],
            [radius * 1.06, 0],
            [radius * 1.06, length * 0.12],
            [0, length * 0.12]
        ], lodSeg(18, 12));
        const band = makeMesh(`${namePrefix}_stripe`, bandGeo, matStripe);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, 0, length * 0.56);
        grp.add(band);

        const capCap = makeMesh(`${namePrefix}_intake_cap`, makeLatheProfile([
            [0, 0],
            [radius * 0.78, 0],
            [radius * 0.78, 0.008 * S],
            [0, 0.008 * S]
        ], lodSeg(16, 12)), matInterior);
        capCap.rotation.x = Math.PI * 0.5;
        capCap.position.set(0, 0, length - 0.002 * S);
        grp.add(capCap);

        if (hasLedStrip) {
            const ledPip = makeMesh(
                `${namePrefix}_status_led`,
                makeRoundedBox(0.012 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2),
                matLed,
                false
            );
            ledPip.position.set(0, radius * 0.98, length * 0.34);
            grp.add(ledPip);
        }
        return grp;
    };

    if (filterLayout === 'dual_cheek') {
        buildFilterCanister('mask_filter_l', L.rCanister, L.canisterLen, jawHost, [0.068 * S, -0.024 * S, 0.036 * S], [0.16, 0.76, 0], true);
        buildFilterCanister('mask_filter_r', L.rCanister, L.canisterLen, jawHost, [-0.068 * S, -0.024 * S, 0.036 * S], [0.16, -0.76, 0], false);
    } else if (filterLayout === 'single_center') {
        buildFilterCanister('mask_filter_center', L.rCanister * 1.18, L.canisterLen * 1.18, jawHost, [0, -0.034 * S, 0.062 * S], [0.24, 0, 0], true);
        // Asymmetric right-cheek tactical voice mic & relief valve
        const micPod = markNamedPart(makeMesh(
            'mask_cheek_mic_pod',
            makeRoundedBox(0.036 * S, 0.044 * S, 0.038 * S, 0.010 * S, 2, 2.3),
            matHardware
        ));
        micPod.position.set(-0.064 * S, -0.022 * S, 0.034 * S);
        micPod.rotation.y = -0.58;
        jawHost.add(micPod);
    } else {
        // twin_hose: dual cheek manifolds + corrugated breather hoses sweeping back
        for (const [hIdx, sgn] of [1, -1].entries()) {
            const tag = hIdx === 0 ? 'l' : 'r';
            const manifold = markNamedPart(makeMesh(
                `mask_hose_manifold_${tag}`,
                makeLatheProfile([
                    [0, 0],
                    [L.rHose * 1.45, 0],
                    [L.rHose * 1.45, 0.028 * S],
                    [L.rHose * 1.15, 0.036 * S],
                    [0, 0.036 * S]
                ], lodSeg(14, 10)),
                matHardware
            ));
            manifold.position.set(sgn * 0.064 * S, -0.024 * S, 0.036 * S);
            manifold.rotation.set(Math.PI * 0.5 + 0.14, 0, -sgn * 0.65);
            jawHost.add(manifold);

            const hosePts = [
                [sgn * 0.072 * S, -0.026 * S, 0.048 * S],
                [sgn * 0.118 * S, -0.056 * S, 0.036 * S],
                [sgn * (L.templeHalfW * 0.78), -0.105 * S, -0.045 * S],
                [sgn * (L.templeHalfW * 0.86), -0.132 * S, -0.155 * S],
                [sgn * (L.templeHalfW * 0.76), -0.140 * S, -0.245 * S]
            ];
            const hose = markNamedPart(makeMesh(
                `mask_breather_hose_${tag}`,
                makeTaperedTube(hosePts, [L.rHose, L.rHose * 1.06, L.rHose * 1.02, L.rHose * 0.98, L.rHose * 0.92], lodSeg(18, 12), lodSeg(10, 8)),
                matRubber
            ));
            jawHost.add(hose);

            // Compression collar rings along the hose
            for (const [rIdx, pt] of [hosePts[1], hosePts[2], hosePts[3]].entries()) {
                const ring = makeMesh(
                    `mask_hose_ring_${tag}_${rIdx}`,
                    makeRoundedBox(L.rHose * 2.35, L.rHose * 2.35, 0.016 * S, 0.005 * S, 2, 2.2),
                    matHardware
                );
                ring.position.set(pt[0], pt[1], pt[2]);
                jawHost.add(ring);
            }
        }
    }

    // ---- 4. Articulated Flip-Up Blast Visor (frame_flip_pivot) ----
    if (hasBlastVisor) {
        const visorPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
            role: 'visor_flip',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] },
            defaultOpenRatio: openAmount
        }));
        const visorHost = makeOffsetGroup(visorPivot, 'frame_flip_offset', {
            rot: [THREE.MathUtils.degToRad(-85 * openAmount), 0, 0],
            pos: [0, 0, 0]
        });

        const visorBar = markNamedPart(makeMesh(
            'mask_visor_brow_frame',
            makeRoundedBox(L.faceW * 0.98, 0.028 * S, 0.044 * S, 0.010 * S, 2, 2.3),
            matHardware
        ));
        visorBar.position.set(0, 0.008 * S, 0.026 * S);
        visorHost.add(visorBar);

        const shieldGeo = makeCurvedPatch(L.faceW * 0.92, 0.105 * S, 0.008 * S, 2.1, 0.65, { segX: 16, segY: 8, oval: 0.35 });
        const blastShield = markNamedPart(makeMesh('mask_blast_visor_glass', shieldGeo, matLens, false));
        blastShield.position.set(0, -0.056 * S, 0.048 * S);
        visorHost.add(blastShield);

        const shieldRimBot = makeMesh(
            'mask_visor_rim_bot',
            makeRoundedBox(L.faceW * 0.84, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.2),
            matShell
        );
        shieldRimBot.position.set(0, -0.106 * S, 0.042 * S);
        visorHost.add(shieldRimBot);

        for (const [kIdx, sgn] of [1, -1].entries()) {
            const tag = kIdx === 0 ? 'l' : 'r';
            const knuckle = makeMesh(
                `mask_visor_hinge_${tag}`,
                makeRoundedBox(0.022 * S, 0.030 * S, 0.032 * S, 0.007 * S, 2, 2.2),
                matHardware
            );
            knuckle.position.set(sgn * (L.faceW * 0.48), 0, 0.004 * S);
            visorHost.add(knuckle);
        }
    }

    // ---- 5. Asymmetric Tactical Accents (Right HUD Comms Pod + Left Hydration Port) ----
    const commsPod = markNamedPart(makeMesh(
        'mask_comms_sensor_pod',
        makeRoundedBox(0.034 * S, 0.056 * S, 0.062 * S, 0.010 * S, 2, 2.3),
        matShell
    ));
    commsPod.position.set(-(L.faceW * 0.52), 0.032 * S, L.bridgeZ + 0.004 * S);
    animGroup.add(commsPod);

    const commsLed = makeMesh(
        'mask_comms_hud_led',
        makeRoundedBox(0.014 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.2),
        matLed,
        false
    );
    commsLed.position.set(-(L.faceW * 0.52), 0.038 * S, L.bridgeZ + 0.036 * S);
    animGroup.add(commsLed);

    const commsAntenna = makeMesh(
        'mask_comms_antenna',
        makeTaperedTube([
            [-(L.faceW * 0.53), 0.056 * S, L.bridgeZ - 0.006 * S],
            [-(L.faceW * 0.58), 0.135 * S, L.bridgeZ - 0.034 * S]
        ], [0.006 * S, 0.0025 * S], 8, 6),
        matHardware
    );
    animGroup.add(commsAntenna);

    const hydroPort = makeMesh(
        'mask_hydration_port',
        makeRoundedBox(0.024 * S, 0.028 * S, 0.030 * S, 0.006 * S, 2, 2.2),
        matHardware
    );
    hydroPort.position.set(L.faceW * 0.48, -0.036 * S, L.bridgeZ + 0.018 * S);
    animGroup.add(hydroPort);

    // ---- 6. 5-Point Ballistic Head Harness & Rear Occipital Cradle (Back-3/4 & Top-Down Polish) ----
    const rearCradle = markNamedPart(makeMesh(
        'mask_harness_cradle_pad',
        makeCurvedPatch(0.145 * S, 0.155 * S, 0.016 * S, -1.8, -0.8, { segX: 12, segY: 10, oval: 0.45 }),
        matStrap
    ));
    rearCradle.position.set(0, 0.025 * S, -L.cradleZ);
    animGroup.add(rearCradle);

    const cradleHub = markNamedPart(makeMesh(
        'mask_harness_cradle_hub',
        makeRoundedBox(0.068 * S, 0.072 * S, 0.024 * S, 0.010 * S, 2, 2.4),
        matShell
    ));
    cradleHub.position.set(0, 0.025 * S, -L.cradleZ - 0.008 * S);
    animGroup.add(cradleHub);

    // Top sagittal crown strap arching safely above the skull
    const crownStrapPts = [
        [0, 0.092 * S, L.bridgeZ + 0.026 * S],
        [0, L.crownY * 0.88, -0.055 * S],
        [0, L.crownY, -0.205 * fitClearance * S],
        [0, L.crownY * 0.82, -L.cradleZ + 0.045 * S],
        [0, 0.088 * S, -L.cradleZ]
    ];
    const crownStrap = markNamedPart(makeMesh(
        'mask_harness_crown_strap',
        makeTaperedTube(crownStrapPts, 0.016 * S, lodSeg(20, 14), 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] }),
        matStrap
    ));
    animGroup.add(crownStrap);

    const crownBuckle = makeMesh(
        'mask_crown_slider_buckle',
        makeRoundedBox(0.040 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.2),
        matHardware
    );
    crownBuckle.position.set(0, L.crownY + 0.003 * S, -0.205 * fitClearance * S);
    animGroup.add(crownBuckle);

    // Side upper & lower temple straps along evalWearableClearance ear planes
    for (const [sIdx, sgn] of [1, -1].entries()) {
        const tag = sIdx === 0 ? 'l' : 'r';
        const upperPts = [
            [sgn * (L.faceW * 0.46), 0.058 * S, L.bridgeZ + 0.002 * S],
            [sgn * L.templeHalfW, 0.068 * S, -0.10 * S],
            [sgn * L.templeHalfW, 0.062 * S, -L.templeLen * 0.85],
            [sgn * 0.058 * S, 0.055 * S, -L.cradleZ + 0.008 * S]
        ];
        const lowerPts = [
            [sgn * (L.faceW * 0.44), -0.052 * S, L.bridgeZ - 0.004 * S],
            [sgn * (L.templeHalfW * 0.98), -0.046 * S, -0.11 * S],
            [sgn * (L.templeHalfW * 0.95), -0.034 * S, -L.templeLen * 0.85],
            [sgn * 0.055 * S, -0.022 * S, -L.cradleZ + 0.008 * S]
        ];

        animGroup.add(markNamedPart(makeMesh(
            `mask_strap_upper_${tag}`,
            makeTaperedTube(upperPts, 0.014 * S, lodSeg(16, 12), 8, { profile: 'strap', aspect: 0.35, normalHint: [sgn, 0, 0] }),
            matStrap
        )));
        animGroup.add(markNamedPart(makeMesh(
            `mask_strap_lower_${tag}`,
            makeTaperedTube(lowerPts, 0.014 * S, lodSeg(16, 12), 8, { profile: 'strap', aspect: 0.35, normalHint: [sgn, 0, 0] }),
            matStrap
        )));

        // Temple adjustment buckles & vertical stabilizer bridge
        const buckleU = makeMesh(
            `mask_buckle_upper_${tag}`,
            makeRoundedBox(0.014 * S, 0.034 * S, 0.028 * S, 0.004 * S, 2, 2.2),
            matHardware
        );
        buckleU.position.set(sgn * L.templeHalfW, 0.066 * S, -0.095 * S);
        const buckleL = makeMesh(
            `mask_buckle_lower_${tag}`,
            makeRoundedBox(0.014 * S, 0.034 * S, 0.028 * S, 0.004 * S, 2, 2.2),
            matHardware
        );
        buckleL.position.set(sgn * (L.templeHalfW * 0.98), -0.045 * S, -0.105 * S);
        animGroup.add(buckleU, buckleL);

        makeStrutBetween(
            `mask_strap_bridge_${tag}`,
            [sgn * L.templeHalfW, 0.064 * S, -L.templeLen * 0.58],
            [sgn * (L.templeHalfW * 0.96), -0.040 * S, -L.templeLen * 0.58],
            0.007 * S,
            matStrap,
            { embed: 0.012 * S, parent: animGroup }
        );
    }

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });
    addSocket('optic_rail', animGroup, [0, 0.098 * S, L.bridgeZ + 0.042 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_mask_facepiece',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.015 * S, L.bridgeZ + 0.055 * S],
        halfExtents: [L.faceW * 0.58, L.faceH * 0.56, 0.095 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_harness',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.045 * S, -L.cradleZ * 0.52],
        halfExtents: [L.templeHalfW * 1.04, L.crownY * 0.55, L.cradleZ * 0.52],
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
        rigMetrics: {}
    });
}