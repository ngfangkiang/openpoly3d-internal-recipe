// Asset: tactical_gas_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Articulated CBRN Tactical Gas Mask (face_wear) with Flip-Up HUD Visor & Modular Filter Canisters
// Rig: hinge_mechanism (frame_flip_pivot, mask_jaw_pivot, temple_l_pivot, temple_r_pivot) · Pivot: attach-point

export const meta = {
    id: 'tactical_gas_mask',
    name: 'Tactical Gas Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_visor', 'modular_respirator'],
    sceneTags: ['gas_mask', 'tactical', 'face_wear', 'wearable', 'scifi', 'respirator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops_matte', options: ['spec_ops_matte', 'hazmat_amber', 'arctic_recon'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        filterLayout: { type: 'select', group: 'structure', default: 'dual_canister', options: ['dual_canister', 'twin_cheek_compact', 'asymmetric_comms'] },
        hasHudVisor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Dual NBC',
            values: { colorway: 'spec_ops_matte', fitClearance: 1.0, filterLayout: 'dual_canister', hasHudVisor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cheek Filters',
            values: { colorway: 'spec_ops_matte', fitClearance: 0.9, filterLayout: 'twin_cheek_compact', hasHudVisor: false, openAmount: 0.2, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hazmat Heavy Unit',
            values: { colorway: 'hazmat_amber', fitClearance: 1.2, filterLayout: 'dual_canister', hasHudVisor: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Recon Open',
            values: { colorway: 'spec_ops_matte', fitClearance: 1.05, filterLayout: 'asymmetric_comms', hasHudVisor: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Arctic Comms Breather',
            values: { colorway: 'arctic_recon', fitClearance: 1.0, filterLayout: 'asymmetric_comms', hasHudVisor: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_nvg_goggles', 'cyber_trooper_helmet', 'hazmat_backpack', 'field_comms_headset'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops_matte', 'hazmat_amber', 'arctic_recon'], 'spec_ops_matte');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const filterLayout = pick(options.filterLayout, ['dual_canister', 'twin_cheek_compact', 'asymmetric_comms'], 'dual_canister');
    const hasHudVisor = options.hasHudVisor !== undefined ? Boolean(options.hasHudVisor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, filterLayout, hasHudVisor, openAmount, nightMode, scale: S });

    const PALETTES = {
        spec_ops_matte: {
            rubber: '#2B3038', armor: '#434B56', metal: '#9AA6B4',
            strap: '#353C45', glass: '#58C4E8', accent: '#00E5FF', stripe: '#D4A24C'
        },
        hazmat_amber: {
            rubber: '#30343B', armor: '#C98A2C', metal: '#B8C4D0',
            strap: '#4A3C2C', glass: '#7CE0F9', accent: '#FF9E2C', stripe: '#2B3038'
        },
        arctic_recon: {
            rubber: '#4A5460', armor: '#DCE5EE', metal: '#7D8B99',
            strap: '#5D6875', glass: '#64B5F6', accent: '#38BDF8', stripe: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops_matte;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        fitClearance,
        bridgeZ: Math.max(0.026, clr.bridgeZ || 0.028) * S,
        templeHalfW: Math.max(0.152, clr.templeHalfW || 0.156) * S,
        templeLen: Math.max(0.185, clr.templeLen || 0.195) * S,
        faceW: 0.235 * S * fitClearance,
        faceH: 0.215 * S,
        browHingeY: 0.072 * S,
        browHingeZ: 0.044 * S,
        jawHingeY: -0.026 * S,
        jawHingeZ: 0.036 * S,
        templeY: 0.018 * S,
        templeZ: -0.010 * S,
        rCanister: 0.046 * S,
        canisterLen: 0.078 * S,
        rValve: 0.026 * S,
        rGauge: 0.021 * S,
        rLensW: 0.074 * S,
        rLensH: 0.054 * S
    });

    const matRubber = makeMat('mat_mask_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_armor_shell', 'secondary_trim', {
        color: pal.armor, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.strap, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matInteriorDark = makeMat('mat_interior_liner', 'primary_surface', {
        color: '#191D22', roughness: 0.92, metalness: 0.02
    });
    const matHud = makeMat('mat_hud_emissive', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#181E24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 0.8, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 1.85, Math.PI * 2.15);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.10, nightEmissive: pal.accent, nightEmissiveIntensity: 0.35 });

    const decalFilterCap = makeCanvasDecal('decal_filter_cap', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#222830';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NBC-4', cx, cy - h * 0.04, w * 0.62);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('FILTER', cx, cy + h * 0.18, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    const decalVisorStencil = makeCanvasDecal('decal_visor_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.20, w * 0.14, h * 0.60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.46)}px monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('M50 // CBRN', w * 0.26, h * 0.52, w * 0.68);
    }, { width: 512, height: 128, transparent: true, roughness: 0.5, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops_matte;
        if (matByName.mat_mask_rubber) matByName.mat_mask_rubber.color.set(p.rubber);
        if (matByName.mat_armor_shell) matByName.mat_armor_shell.color.set(p.armor);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_hud_emissive) {
            matByName.mat_hud_emissive.color.set(p.accent);
            setDayEmissive(matByName.mat_hud_emissive, p.accent, 0.30);
            setNightEmissive(matByName.mat_hud_emissive, p.accent, 1.45);
        }
    });

    // 1. Primary Facepiece Chassis & Ergonomic Elastomer Seal (mounted on animGroup)
    const faceShell = markNamedPart(makeMesh(
        'mask_face_shell',
        makeCurvedPatch(L.faceW, L.faceH * 0.78, 0.024 * S, 1.65, 0.55, { segX: 14, segY: 10, oval: 0.35 }),
        matRubber
    ));
    faceShell.position.set(0, 0.012 * S, L.bridgeZ + 0.018 * S);
    animGroup.add(faceShell);

    const innerLiner = makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.faceW * 0.88, L.faceH * 0.68, 0.014 * S, 1.65, 0.55, { segX: 10, segY: 8, oval: 0.35 }),
        matInteriorDark
    );
    innerLiner.position.set(0, 0.012 * S, L.bridgeZ + 0.006 * S);
    animGroup.add(innerLiner);

    const sealRimPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const sx = Math.cos(a) * L.faceW * 0.50;
        const sy = Math.sin(a) * L.faceH * 0.41 + 0.008 * S;
        const sz = L.bridgeZ + 0.012 * S - Math.abs(sx) * 0.36;
        sealRimPts.push([sx, sy, sz]);
    }
    const faceSealGasket = markNamedPart(makeMesh(
        'mask_face_seal_gasket',
        makeTaperedTube(sealRimPts, 0.013 * S, 24, 8, { closed: true }),
        matRubber
    ));
    animGroup.add(faceSealGasket);

    const browArmor = markNamedPart(makeMesh(
        'mask_brow_armor',
        makeRoundedBox(L.faceW * 0.86, 0.044 * S, 0.048 * S, 0.014 * S, 2, 2.4, 0.92),
        matArmor
    ));
    browArmor.position.set(0, 0.082 * S, L.bridgeZ + 0.022 * S);
    animGroup.add(browArmor);

    const noseBridgeCrest = makeMesh(
        'mask_nose_bridge_crest',
        makeRoundedBox(0.036 * S, 0.068 * S, 0.034 * S, 0.010 * S, 2, 2.3),
        matArmor
    );
    noseBridgeCrest.position.set(0, 0.022 * S, L.bridgeZ + 0.042 * S);
    animGroup.add(noseBridgeCrest);

    const browVent = makeMesh(
        'mask_brow_vent',
        makeRecessedPanel(0.072 * S, 0.018 * S, 0.016 * S, 0.004 * S, 0.008 * S, 0.003 * S, { face: '+z' }),
        matMetal
    );
    browVent.position.set(0, 0.086 * S, L.bridgeZ + 0.045 * S);
    animGroup.add(browVent);

    // Dual Panoramic Goggle Bezels & Ballistic Lenses
    const eyePts = [
        [-L.rLensW * 0.50, -L.rLensH * 0.44],
        [L.rLensW * 0.46, -L.rLensH * 0.50],
        [L.rLensW * 0.54, L.rLensH * 0.38],
        [-L.rLensW * 0.44, L.rLensH * 0.48]
    ];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeX = sgn * 0.056 * S;
        const eyeY = 0.026 * S;
        const eyeZ = L.bridgeZ + 0.032 * S;

        const bezel = markNamedPart(makeMesh(
            `goggle_bezel_${tag}`,
            makeBeveledExtrude(eyePts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3 }),
            matArmor
        ));
        bezel.position.set(eyeX, eyeY, eyeZ);
        bezel.rotation.y = sgn * 0.22;
        if (idx === 0) bezel.rotation.z = 0.04;
        else bezel.rotation.z = -0.04;
        animGroup.add(bezel);

        const eyeChamber = makeMesh(
            `goggle_chamber_${tag}`,
            makeRoundedBox(L.rLensW * 0.84, L.rLensH * 0.78, 0.014 * S, 0.008 * S, 2, 2.2),
            matInteriorDark
        );
        eyeChamber.position.set(eyeX, eyeY, eyeZ - 0.002 * S);
        eyeChamber.rotation.copy(bezel.rotation);
        animGroup.add(eyeChamber);

        const lens = markNamedPart(makeMesh(
            `goggle_lens_${tag}`,
            makeCurvedPatch(L.rLensW * 0.86, L.rLensH * 0.80, 0.006 * S, 1.4, 0.7, { segX: 8, segY: 6, oval: 0.45 }),
            matGlass,
            false
        ));
        lens.position.set(eyeX, eyeY, eyeZ + 0.014 * S);
        lens.rotation.copy(bezel.rotation);
        animGroup.add(lens);

        const lug = makeMesh(
            `temple_hinge_lug_${tag}`,
            makeRoundedBox(0.026 * S, 0.034 * S, 0.036 * S, 0.007 * S, 2, 2.2),
            matMetal
        );
        lug.position.set(sgn * (L.templeHalfW - 0.018 * S), L.templeY, L.templeZ + 0.014 * S);
        animGroup.add(lug);
    }

    // Asymmetric Left-Side Status LED Strip & Micro-Rail (+X)
    const sideRailL = markNamedPart(makeMesh(
        'tactical_rail_l',
        makeRoundedBox(0.016 * S, 0.020 * S, 0.056 * S, 0.004 * S, 2, 2.2),
        matMetal
    ));
    sideRailL.position.set(L.faceW * 0.48, 0.046 * S, L.bridgeZ + 0.002 * S);
    animGroup.add(sideRailL);

    const statusLedL = makeMesh(
        'status_led_strip_l',
        makeRoundedBox(0.008 * S, 0.008 * S, 0.032 * S, 0.003 * S, 1, 2.0),
        matHud,
        false
    );
    statusLedL.position.set(L.faceW * 0.51, 0.046 * S, L.bridgeZ + 0.006 * S);
    animGroup.add(statusLedL);

    // Asymmetric Right-Side Analog Pressure Gauge (-X)
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.92, 0], [L.rGauge, 0.004 * S],
        [L.rGauge, 0.018 * S], [L.rGauge * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge_r', gaugeGeo, matMetal));
    gaugeBody.position.set(-L.faceW * 0.46, 0.050 * S, L.bridgeZ + 0.008 * S);
    gaugeBody.rotation.set(Math.PI * 0.5, 0, 0.35);
    animGroup.add(gaugeBody);

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, decalGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Articulated Flip-Up Ballistic Visor / HUD Frame (frame_flip_pivot)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browHingeY, L.browHingeZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-openAmount * 1.35, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trunnion = makeMesh(
            `visor_trunnion_${tag}`,
            makeLatheProfile([[0, -0.014 * S], [0.014 * S, -0.014 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 12),
            matMetal
        );
        trunnion.rotation.z = Math.PI * 0.5;
        trunnion.position.set(sgn * (L.faceW * 0.42), 0, 0);
        frameFlipOffset.add(trunnion);
    }

    const visorHood = markNamedPart(makeMesh(
        'visor_brow_hood',
        makeRoundedBox(L.faceW * 0.84, 0.030 * S, 0.054 * S, 0.010 * S, 2, 2.4),
        matArmor
    ));
    visorHood.position.set(0, 0.024 * S, 0.018 * S);
    frameFlipOffset.add(visorHood);

    mountSurfaceDecal('visor_hood_stencil', visorHood, decalVisorStencil, [0.115 * S, 0.022 * S], {
        face: '+y', surfaceOffset: 0.0045
    });

    if (hasHudVisor) {
        const shieldRimTop = makeMesh(
            'hud_shield_rim_top',
            makeRoundedBox(L.faceW * 0.88, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.2),
            matMetal
        );
        shieldRimTop.position.set(0, 0.008 * S, 0.036 * S);
        frameFlipOffset.add(shieldRimTop);

        const shieldGlass = markNamedPart(makeMesh(
            'hud_ballistic_shield',
            makeCurvedPatch(L.faceW * 0.86, 0.088 * S, 0.007 * S, 1.55, 0.35, { segX: 12, segY: 6, oval: 0.25 }),
            matGlass,
            false
        ));
        shieldGlass.position.set(0, -0.040 * S, 0.036 * S);
        frameFlipOffset.add(shieldGlass);

        const hudReticleBar = makeMesh(
            'hud_reticle_bar',
            makeRoundedBox(0.086 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.0),
            matHud,
            false
        );
        hudReticleBar.position.set(0, -0.010 * S, 0.044 * S);
        frameFlipOffset.add(hudReticleBar);

        // Asymmetric Right-Side Rangefinder Optic Pod on Flip Visor
        const rangePod = markNamedPart(makeMesh(
            'visor_rangefinder_pod_r',
            makeRoundedBox(0.034 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, 2.3),
            matArmor
        ));
        rangePod.position.set(-L.faceW * 0.38, 0.022 * S, 0.028 * S);
        frameFlipOffset.add(rangePod);

        const rangeLens = makeMesh(
            'visor_rangefinder_lens_r',
            makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 12),
            matHud,
            false
        );
        rangeLens.rotation.x = Math.PI * 0.5;
        rangeLens.position.set(-L.faceW * 0.38, 0.022 * S, 0.050 * S);
        frameFlipOffset.add(rangeLens);
    }

    // 3. Articulated Lower Respirator Jaw & Modular Filter Canisters (mask_jaw_pivot)
    const maskJawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }, defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(maskJawPivot, 'mask_jaw_offset', { rot: [openAmount * 0.28, 0, 0] });

    const snoutMain = markNamedPart(makeMesh(
        'respirator_snout_housing',
        makeRoundedBox(0.118 * S, 0.098 * S, 0.092 * S, 0.024 * S, 2, 2.4, 0.84),
        matRubber
    ));
    snoutMain.position.set(0, -0.036 * S, 0.038 * S);
    jawOffset.add(snoutMain);

    const snoutArmorCap = markNamedPart(makeMesh(
        'respirator_snout_armor',
        makeRoundedBox(0.092 * S, 0.068 * S, 0.046 * S, 0.014 * S, 2, 2.3),
        matArmor
    ));
    snoutArmorCap.position.set(0, -0.030 * S, 0.072 * S);
    jawOffset.add(snoutArmorCap);

    const vocoderGrille = markNamedPart(makeMesh(
        'respirator_vocoder_grille',
        makeRecessedPanel(0.066 * S, 0.042 * S, 0.016 * S, 0.006 * S, 0.009 * S, 0.003 * S, { face: '+z' }),
        matMetal
    ));
    vocoderGrille.position.set(0, -0.028 * S, 0.095 * S);
    jawOffset.add(vocoderGrille);

    for (let i = -1; i <= 1; i++) {
        const louver = makeMesh(
            `vocoder_louver_${i + 2}`,
            makeRoundedBox(0.050 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.0),
            matRubber
        );
        louver.position.set(0, -0.028 * S + i * 0.010 * S, 0.097 * S);
        jawOffset.add(louver);
    }

    const valveGeo = makeLatheProfile([
        [0, 0], [L.rValve, 0], [L.rValve * 1.06, 0.008 * S],
        [L.rValve * 0.94, 0.024 * S], [L.rValve * 0.72, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const exhaleValve = markNamedPart(makeMesh('exhale_valve_cap', valveGeo, matMetal));
    exhaleValve.position.set(0, -0.088 * S, 0.054 * S);
    exhaleValve.rotation.x = Math.PI * 0.85;
    jawOffset.add(exhaleValve);

    const buildRoundCanister = (sideTag, sgn) => {
        const canisterGeo = makeLatheProfile([
            [0, 0], [L.rCanister * 0.68, 0], [L.rCanister * 0.74, 0.012 * S],
            [L.rCanister, 0.018 * S], [L.rCanister, L.canisterLen * 0.45],
            [L.rCanister * 0.94, L.canisterLen * 0.52], [L.rCanister, L.canisterLen * 0.60],
            [L.rCanister, L.canisterLen * 0.92], [L.rCanister * 0.86, L.canisterLen], [0, L.canisterLen]
        ], 18);
        const canister = markNamedPart(makeMesh(`filter_canister_${sideTag}`, canisterGeo, matArmor));
        canister.position.set(sgn * 0.052 * S, -0.044 * S, 0.048 * S);
        canister.rotation.set(0.32, 0, -sgn * 1.18);
        jawOffset.add(canister);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rCanister * 0.84, 0], [L.rCanister * 0.84, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const collar = makeMesh(`filter_collar_${sideTag}`, collarGeo, matMetal);
        collar.position.copy(canister.position);
        collar.rotation.copy(canister.rotation);
        jawOffset.add(collar);

        mountSurfaceDecal(`filter_cap_decal_${sideTag}`, canister, decalFilterCap, [L.rCanister * 1.48, L.rCanister * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    };

    if (filterLayout === 'dual_canister') {
        buildRoundCanister('l', 1);
        buildRoundCanister('r', -1);
    } else if (filterLayout === 'twin_cheek_compact') {
        const padPts = [
            [-0.036 * S, -0.026 * S], [0.036 * S, -0.022 * S],
            [0.042 * S, 0.024 * S], [-0.030 * S, 0.030 * S]
        ];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pad = markNamedPart(makeMesh(
                `compact_filter_pad_${tag}`,
                makeBeveledExtrude(padPts, 0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 3 }),
                matArmor
            ));
            pad.position.set(sgn * 0.078 * S, -0.042 * S, 0.046 * S);
            pad.rotation.set(0.18, sgn * 0.72, 0);
            jawOffset.add(pad);

            const grille = makeMesh(
                `compact_filter_grille_${tag}`,
                makeRecessedPanel(0.052 * S, 0.036 * S, 0.012 * S, 0.005 * S, 0.006 * S, 0.002 * S, { face: '+z' }),
                matMetal
            );
            grille.position.set(sgn * 0.092 * S, -0.042 * S, 0.056 * S);
            grille.rotation.copy(pad.rotation);
            jawOffset.add(grille);
        }
    } else {
        // asymmetric_comms: Left heavy NBC canister + Right tactical comms transceiver pod
        buildRoundCanister('l', 1);

        const commsPod = markNamedPart(makeMesh(
            'comms_transceiver_pod_r',
            makeRoundedBox(0.046 * S, 0.058 * S, 0.042 * S, 0.010 * S, 2, 2.3),
            matArmor
        ));
        commsPod.position.set(-0.072 * S, -0.040 * S, 0.044 * S);
        commsPod.rotation.y = -0.58;
        jawOffset.add(commsPod);

        const commsLed = makeMesh(
            'comms_status_led_r',
            makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.0),
            matHud,
            false
        );
        commsLed.position.set(-0.088 * S, -0.024 * S, 0.062 * S);
        commsLed.rotation.y = -0.58;
        jawOffset.add(commsLed);

        const commsAntenna = markNamedPart(makeMesh(
            'comms_whip_antenna_r',
            makeTaperedTube([[0, 0, 0], [-0.012 * S, 0.065 * S, -0.018 * S], [-0.018 * S, 0.125 * S, -0.036 * S]], [0.006 * S, 0.004 * S, 0.002 * S], 10, 6),
            matMetal
        ));
        commsAntenna.position.set(-0.076 * S, -0.012 * S, 0.036 * S);
        jawOffset.add(commsAntenna);
    }

    // 4. Foldable Temple Harness Arms & Rear Cranial Cradle (temple_l_pivot / temple_r_pivot)
    const rearZ = -L.templeLen;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeZ], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 90] : [-90, 0] }
        }));

        const upperStrap = markNamedPart(makeMesh(
            `harness_strap_upper_${tag}`,
            makeTaperedTube([
                [0, 0.010 * S, 0.010 * S],
                [sgn * 0.010 * S, 0.022 * S, rearZ * 0.45],
                [-sgn * 0.028 * S, 0.016 * S, rearZ * 0.92],
                [-sgn * L.templeHalfW * 0.72, 0.004 * S, rearZ - 0.055 * S]
            ], 0.014 * S, 16, 6, { profile: 'strap', aspect: 0.35, normalHint: [sgn, 0, 0] }),
            matStrap
        ));
        templePivot.add(upperStrap);

        const lowerStrap = makeMesh(
            `harness_strap_lower_${tag}`,
            makeTaperedTube([
                [0, -0.024 * S, 0.006 * S],
                [sgn * 0.008 * S, -0.036 * S, rearZ * 0.48],
                [-sgn * 0.030 * S, -0.044 * S, rearZ * 0.92],
                [-sgn * L.templeHalfW * 0.72, -0.048 * S, rearZ - 0.055 * S]
            ], 0.012 * S, 16, 6, { profile: 'strap', aspect: 0.35, normalHint: [sgn, 0, 0] }),
            matStrap
        );
        templePivot.add(lowerStrap);

        const buckle = makeMesh(
            `harness_buckle_${tag}`,
            makeRoundedBox(0.014 * S, 0.036 * S, 0.028 * S, 0.004 * S, 2, 2.2),
            matMetal
        );
        buckle.position.set(sgn * 0.006 * S, 0.014 * S, rearZ * 0.34);
        templePivot.add(buckle);

        const rearPadHalf = makeMesh(
            `cranial_cradle_pad_${tag}`,
            makeRoundedBox(0.058 * S, 0.076 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matRubber
        );
        rearPadHalf.position.set(-sgn * (L.templeHalfW - 0.032 * S), -0.020 * S, rearZ - 0.056 * S);
        rearPadHalf.rotation.y = sgn * 0.22;
        templePivot.add(rearPadHalf);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('optic_rail', frameFlipOffset, [0, 0.042 * S, 0.020 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_mask_face', type: 'box', parentNode: animGroup,
        center: [0, 0.015 * S, L.bridgeZ + 0.020 * S],
        halfExtents: [L.faceW * 0.54, L.faceH * 0.45, 0.058 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw', type: 'box', parentNode: maskJawPivot,
        center: [0, -0.040 * S, 0.055 * S],
        halfExtents: [0.115 * S, 0.056 * S, 0.062 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_visor', type: 'box', parentNode: frameFlipPivot,
        center: [0, -0.010 * S, 0.030 * S],
        halfExtents: [L.faceW * 0.46, 0.052 * S, 0.036 * S], layer: 'equipment'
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