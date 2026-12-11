// Asset: tactical_pistol_holster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Level-3 Retention Kydex Tactical Pistol Holster with Articulated Hood, Thumb-Break Lever & Modular Rigging

export const meta = {
    id: 'tactical_pistol_holster',
    name: 'Tactical Pistol Holster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hip', 'openable_retention_hood', 'weapon_draw_socket'],
    sceneTags: ['holster', 'tactical', 'wearable', 'scifi_trooper', 'military', 'equipment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops_black', options: ['spec_ops_black', 'coyote_tan', 'ranger_olive', 'cyber_police'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        mountStyle: { type: 'select', group: 'structure', default: 'drop_leg', options: ['drop_leg', 'belt_paddle'] },
        hasMagPouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Drop-Leg', values: { colorway: 'spec_ops_black', fitClearance: 1.0, mountStyle: 'drop_leg', hasMagPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ranger Belt Paddle', values: { colorway: 'ranger_olive', fitClearance: 0.9, mountStyle: 'belt_paddle', hasMagPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Coyote Rig', values: { colorway: 'coyote_tan', fitClearance: 1.2, mountStyle: 'drop_leg', hasMagPouch: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Patrol Draw', values: { colorway: 'cyber_police', fitClearance: 1.05, mountStyle: 'drop_leg', hasMagPouch: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Belt + Mag', values: { colorway: 'coyote_tan', fitClearance: 1.0, mountStyle: 'belt_paddle', hasMagPouch: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_sidearm_pistol', 'combat_utility_belt', 'tactical_ballistic_helmet', 'modular_ammo_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops_black', 'coyote_tan', 'ranger_olive', 'cyber_police'], 'spec_ops_black');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const mountStyle = pick(options.mountStyle, ['drop_leg', 'belt_paddle'], 'drop_leg');
    const hasMagPouch = options.hasMagPouch !== undefined ? Boolean(options.hasMagPouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, mountStyle, hasMagPouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        spec_ops_black: { shell: '#363C45', trim: '#252A31', leather: '#4B3A2C', metal: '#5B6470', brass: '#D4A24C', core: '#00E5FF', badge: '#E6ECF2' },
        coyote_tan: { shell: '#9F835E', trim: '#6B583E', leather: '#5A3A22', metal: '#4A4E54', brass: '#D4A24C', core: '#FF9E2C', badge: '#2B241B' },
        ranger_olive: { shell: '#4E5D46', trim: '#323C2D', leather: '#523A28', metal: '#555E66', brass: '#C99A45', core: '#6BFF5E', badge: '#EFF5EC' },
        cyber_police: { shell: '#2B3A55', trim: '#1E2636', leather: '#3A3E4A', metal: '#B8C4D0', brass: '#D4A24C', core: '#00E5FF', badge: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops_black;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        mountOutZ: Math.max(0.022 * S, (clr.strapClearance || 0.018) * S * fitClearance),
        shroudW: 0.148 * S,
        shroudH: 0.215 * S,
        shroudT: 0.014 * S,
        shellW: 0.118 * S,
        shellH: 0.188 * S,
        shellD: 0.056 * S,
        shellCenterZ: 0.046 * S,
        mouthY: 0.094 * S,
        muzzleY: -0.094 * S,
        hoodHingeZ: 0.016 * S,
        leverX: -0.056 * S,
        rScrew: 0.0065 * S,
        rTrunnion: 0.012 * S,
        rPin: 0.0045 * S,
        magX: 0.088 * S,
        magY: -0.006 * S,
        magZ: 0.036 * S
    });

    const matShell = makeMat('mat_holster_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_holster_webbing', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_holster_liner', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather'
    });
    const matMetal = makeMat('mat_holster_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_holster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_holster_tritium', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_holster_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.badge;
        ctx.fillRect(28, 34, w - 56, 20);
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LV-3 RET', w * 0.5, h * 0.48, w - 64);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('OPS // 09', w * 0.5, h * 0.72, w - 64);
    }, { size: 256, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops_black;
        if (matByName.mat_holster_shell) matByName.mat_holster_shell.color.set(p.shell);
        if (matByName.mat_holster_webbing) matByName.mat_holster_webbing.color.set(p.trim);
        if (matByName.mat_holster_liner) matByName.mat_holster_liner.color.set(p.leather);
        if (matByName.mat_holster_metal) matByName.mat_holster_metal.color.set(p.metal);
        if (matByName.mat_holster_brass) matByName.mat_holster_brass.color.set(p.brass);
        if (matByName.mat_holster_tritium) {
            matByName.mat_holster_tritium.color.set(p.core);
            setDayEmissive(matByName.mat_holster_tritium, p.core, 0.18);
            setNightEmissive(matByName.mat_holster_tritium, p.core, 1.45);
        }
    });

    // ---- 1. Host Mount Rigging (Flush at z = 0 facing -Z) ----
    if (mountStyle === 'drop_leg') {
        const shroudGeo = makeCurvedPatch(L.shroudW, L.shroudH, L.shroudT, 0.24, 0.06, { segX: 10, segY: 8, oval: 0.18 });
        const shroudMesh = markNamedPart(makeMesh('thigh_shroud_plate', shroudGeo, matShell));
        shroudMesh.position.set(0, -0.015 * S, 0.008 * S);
        animGroup.add(shroudMesh);

        const padBack = makeMesh('thigh_cushion_pad', makeRoundedBox(L.shroudW * 0.84, L.shroudH * 0.86, 0.010 * S, 0.004 * S, 2, 2.3), matTrim);
        padBack.position.set(0, -0.015 * S, 0.002 * S);
        animGroup.add(padBack);

        // Vertical belt drop hanger & loop
        const hangerStrap = makeMesh('drop_hanger_strap', makeRoundedBox(0.044 * S, 0.095 * S, 0.009 * S, 0.003 * S, 2, 2.3), matTrim);
        hangerStrap.position.set(0, 0.118 * S, 0.006 * S);
        const beltLoopTop = makeMesh('belt_hanger_loop', makeRoundedBox(0.056 * S, 0.042 * S, 0.022 * S, 0.006 * S, 2, 2.4), matShell);
        beltLoopTop.position.set(0, 0.168 * S, 0.004 * S);
        const beltKeeper = makeMesh('belt_hanger_buckle', makeRoundedBox(0.052 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal);
        beltKeeper.position.set(0, 0.126 * S, 0.008 * S);
        animGroup.add(hangerStrap, beltLoopTop, beltKeeper);

        // Dual horizontal elastic thigh straps with chunky quick-release buckles
        const strapYs = [0.038 * S, -0.068 * S];
        for (const [idx, sy] of strapYs.entries()) {
            const strapPts = [
                [-0.088 * S, sy, -0.044 * S * fitClearance],
                [-0.082 * S, sy, -0.012 * S],
                [-0.064 * S, sy, 0.009 * S],
                [0.064 * S, sy, 0.009 * S],
                [0.082 * S, sy, -0.012 * S],
                [0.088 * S, sy, -0.044 * S * fitClearance]
            ];
            const strapMesh = makeMesh(`thigh_strap_${idx + 1}`, makeTaperedTube(strapPts, 0.011 * S, 18, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] }), matTrim);
            const buckleL = makeMesh(`strap_buckle_l_${idx + 1}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal);
            buckleL.position.set(-0.072 * S, sy, 0.006 * S);
            const buckleR = makeMesh(`strap_buckle_r_${idx + 1}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal);
            buckleR.position.set(0.072 * S, sy, 0.006 * S);
            const studL = makeMesh(`strap_stud_l_${idx + 1}`, new THREE.CylinderGeometry(L.rPin, L.rPin, 0.016 * S, 8), matBrass);
            studL.rotation.x = Math.PI * 0.5;
            studL.position.set(-0.062 * S, sy, 0.010 * S);
            animGroup.add(strapMesh, buckleL, buckleR, studL);
        }
    } else {
        const paddleGeo = makeCurvedPatch(0.118 * S, 0.146 * S, 0.012 * S, 0.28, 0.08, { segX: 10, segY: 8, oval: 0.25 });
        const paddleMesh = markNamedPart(makeMesh('belt_paddle_plate', paddleGeo, matShell));
        paddleMesh.position.set(0, 0.015 * S, 0.006 * S);
        const paddleLiner = makeMesh('belt_paddle_suede', makeRoundedBox(0.098 * S, 0.124 * S, 0.008 * S, 0.003 * S, 2, 2.2), matLeather);
        paddleLiner.position.set(0, 0.015 * S, 0.001 * S);
        const beltClipHook = makeMesh('belt_paddle_hook', makeRoundedBox(0.088 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4), matMetal);
        beltClipHook.position.set(0, 0.074 * S, -0.004 * S);
        animGroup.add(paddleMesh, paddleLiner, beltClipHook);
    }

    // QLS Quick-Locking Fork Adapter bridging mount plate to holster body
    const qlsBase = markNamedPart(makeMesh('qls_receiver_plate', makeRoundedBox(0.078 * S, 0.086 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal));
    qlsBase.position.set(0, 0.005 * S, 0.016 * S);
    animGroup.add(qlsBase);
    for (const [bIdx, bx] of [-0.024 * S, 0.024 * S].entries()) {
        const bolt = makeMesh(`qls_mount_bolt_${bIdx + 1}`, new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.012 * S, 8), matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx, 0.028 * S, 0.022 * S);
        animGroup.add(bolt);
    }

    // ---- 2. Main Articulated Holster Body (holster_sway_pivot) ----
    const swayPivot = markNamedPart(mountPivotAtLocal('holster_sway_pivot', animGroup, [0, 0.005 * S, L.mountOutZ], {
        role: 'holster_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 12], z: [-6, 6] }
    }));
    const holsterHost = makeOffsetGroup(swayPivot, 'holster_cant_offset', { rot: [0, 0, -0.08] });

    // Sculpted asymmetric Kydex scabbard silhouette (wider top slide + trigger bulge, tapered muzzle)
    const shellPts2D = [
        [-0.056 * S, 0.092 * S],
        [0.058 * S, 0.086 * S],
        [0.062 * S, 0.022 * S],
        [0.048 * S, -0.036 * S],
        [0.034 * S, -0.092 * S],
        [-0.036 * S, -0.092 * S],
        [-0.046 * S, -0.024 * S],
        [-0.058 * S, 0.036 * S]
    ];
    const shellMainGeo = makeBeveledExtrude(shellPts2D, L.shellD, 0.009 * S, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const shellMain = markNamedPart(makeMesh('holster_kydex_shell', shellMainGeo, matShell));
    shellMain.position.set(0, -0.010 * S, L.shellCenterZ);
    holsterHost.add(shellMain);

    // Recessed open weapon mouth at top + suede inner collar
    const mouthCavity = makeMesh('holster_mouth_cavity', makeRecessedPanel(0.096 * S, 0.030 * S, 0.042 * S, 0.011 * S, 0.022 * S, 0.003 * S, { upAxis: '+y' }), matLeather);
    mouthCavity.position.set(0.002 * S, L.mouthY - 0.018 * S, L.shellCenterZ);
    const mouthCollar = makeMesh('holster_mouth_collar', makeRoundedBox(0.114 * S, 0.016 * S, 0.054 * S, 0.005 * S, 2, 2.4), matTrim);
    mouthCollar.position.set(0.001 * S, L.mouthY - 0.008 * S, L.shellCenterZ);
    holsterHost.add(mouthCavity, mouthCollar);

    // Molded weapon-light channel ridge along front (+X) edge
    const lightChannel = makeMesh('holster_light_channel', makeRoundedBox(0.032 * S, 0.142 * S, 0.042 * S, 0.010 * S, { segments: 2, smoothness: 2.5, taper: 0.86, taperAnchor: 'top' }), matShell);
    lightChannel.position.set(0.046 * S, -0.026 * S, L.shellCenterZ + 0.006 * S);
    holsterHost.add(lightChannel);

    // Trigger-guard scalloped reinforcement plate + dual anodized retention tension screws
    const trigPlate = makeMesh('holster_trigger_bridge', makeRoundedBox(0.044 * S, 0.068 * S, 0.018 * S, 0.006 * S, 2, 2.4), matTrim);
    trigPlate.position.set(0.034 * S, 0.014 * S, L.shellCenterZ + L.shellD * 0.5 + 0.003 * S);
    holsterHost.add(trigPlate);

    for (const [sIdx, sy] of [0.028 * S, -0.006 * S].entries()) {
        const bushing = makeMesh(`tension_bushing_${sIdx + 1}`, new THREE.CylinderGeometry(L.rScrew * 1.45, L.rScrew * 1.45, 0.010 * S, 8), matTrim);
        bushing.rotation.x = Math.PI * 0.5;
        bushing.position.set(0.034 * S, sy, L.shellCenterZ + L.shellD * 0.5 + 0.010 * S);
        const screw = makeMesh(`tension_screw_${sIdx + 1}`, new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.008 * S, 8), matMetal);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(0.034 * S, sy, L.shellCenterZ + L.shellD * 0.5 + 0.014 * S);
        holsterHost.add(bushing, screw);
    }

    // Open-bottom muzzle drain guard ring (back/bottom view detail)
    const muzzleGuard = makeMesh('holster_muzzle_guard', makeRoundedBox(0.068 * S, 0.020 * S, 0.046 * S, 0.006 * S, 2, 2.4), matMetal);
    muzzleGuard.position.set(-0.002 * S, L.muzzleY - 0.006 * S, L.shellCenterZ);
    holsterHost.add(muzzleGuard);

    // Tactical unit badge decal on outer +Z flank
    mountSurfaceDecal('decal_holster_serial', shellMain, matBadge, [0.060 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.012 * S, -0.022 * S], conformToSurface: 'auto', parent: holsterHost
    });

    // Localized tritium night-index bezel + glowing pip
    const tritiumBezel = makeMesh('tritium_index_bezel', makeRoundedBox(0.018 * S, 0.014 * S, 0.008 * S, 0.003 * S, 2, 2.3), matMetal);
    tritiumBezel.position.set(-0.036 * S, 0.056 * S, L.shellCenterZ + L.shellD * 0.5 + 0.004 * S);
    const tritiumPip = makeMesh('tritium_index_pip', makeRoundedBox(0.010 * S, 0.006 * S, 0.005 * S, 0.002 * S, 2, 2.2), matCore, false);
    tritiumPip.position.set(-0.036 * S, 0.056 * S, L.shellCenterZ + L.shellD * 0.5 + 0.007 * S);
    holsterHost.add(tritiumBezel, tritiumPip);

    // ---- 3. Articulated Level-3 Retention Hood (lid_pivot at upper-rear rim Z <= baseCenter.z) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', holsterHost, [0, L.mouthY - 0.006 * S, L.hoodHingeZ], {
        role: 'retention_hood', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (88 * Math.PI / 180), 0, 0] });

    const hoodPts = [
        [-0.054 * S, 0.002 * S, 0.004 * S],
        [-0.056 * S, 0.048 * S, 0.014 * S],
        [-0.032 * S, 0.072 * S, 0.028 * S],
        [0.032 * S, 0.072 * S, 0.028 * S],
        [0.056 * S, 0.048 * S, 0.014 * S],
        [0.054 * S, 0.002 * S, 0.004 * S]
    ];
    const hoodBail = markNamedPart(makeMesh('retention_hood_bail', makeTaperedTube(hoodPts, 0.0085 * S, 20, 6, { profile: 'strap', aspect: 2.0, normalHint: [0, 0, 1] }), matTrim));
    const hoodCrest = makeMesh('retention_hood_crest', makeRoundedBox(0.056 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.4), matShell);
    hoodCrest.position.set(0, 0.072 * S, 0.028 * S);
    const hoodGlowBar = makeMesh('retention_hood_glow', makeRoundedBox(0.022 * S, 0.005 * S, 0.006 * S, 0.002 * S, 2, 2.2), matCore, false);
    hoodGlowBar.position.set(0, 0.077 * S, 0.038 * S);
    lidOffset.add(hoodBail, hoodCrest, hoodGlowBar);

    for (const [tIdx, tx] of [-0.056 * S, 0.056 * S].entries()) {
        const trunnion = makeMesh(`hood_trunnion_${tIdx + 1}`, new THREE.CylinderGeometry(L.rTrunnion, L.rTrunnion, 0.012 * S, 10), matMetal);
        trunnion.rotation.z = Math.PI * 0.5;
        trunnion.position.set(tx, 0, 0.004 * S);
        lidOffset.add(trunnion);
    }

    // ---- 4. Articulated Thumb-Break Release Lever (lever_pivot) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', holsterHost, [L.leverX, L.mouthY - 0.018 * S, L.hoodHingeZ + 0.008 * S], {
        role: 'thumb_release', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-28, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [0, 0, -openAmount * (24 * Math.PI / 180)] });

    const leverArm = makeMesh('thumb_lever_arm', makeRoundedBox(0.014 * S, 0.044 * S, 0.022 * S, 0.004 * S, 2, 2.4), matMetal);
    leverArm.position.set(-0.006 * S, 0.018 * S, 0);
    const leverPad = makeMesh('thumb_lever_pad', makeRoundedBox(0.020 * S, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.4), matTrim);
    leverPad.position.set(-0.012 * S, 0.038 * S, 0.002 * S);
    leverOffset.add(leverArm, leverPad);

    // ---- 5. Asymmetric Side-Mounted Spare Magazine Pouch (structure knob) ----
    if (hasMagPouch) {
        const magBracket = makeMesh('mag_pouch_bracket', makeRoundedBox(0.036 * S, 0.072 * S, 0.022 * S, 0.005 * S, 2, 2.3), matMetal);
        magBracket.position.set(L.magX - 0.022 * S, L.magY, L.magZ - 0.006 * S);

        const magShell = markNamedPart(makeMesh('mag_pouch_shell', makeRoundedBox(0.038 * S, 0.104 * S, 0.044 * S, 0.007 * S, 2, 2.4), matShell));
        magShell.position.set(L.magX, L.magY, L.magZ);

        const magMouth = makeMesh('mag_pouch_mouth', makeRecessedPanel(0.030 * S, 0.020 * S, 0.034 * S, 0.005 * S, 0.014 * S, 0.002 * S, { upAxis: '+y' }), matTrim);
        magMouth.position.set(L.magX, L.magY + 0.044 * S, L.magZ);

        const magBody = makeMesh('spare_mag_body', makeRoundedBox(0.024 * S, 0.038 * S, 0.032 * S, 0.004 * S, 2, 2.3), matMetal);
        magBody.position.set(L.magX, L.magY + 0.060 * S, L.magZ);

        const magCartridge = makeMesh('spare_mag_round', new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, 0.026 * S, 8), matBrass);
        magCartridge.rotation.x = Math.PI * 0.5;
        magCartridge.position.set(L.magX, L.magY + 0.080 * S, L.magZ + 0.002 * S);

        const bungeePts = [
            [L.magX - 0.021 * S, L.magY + 0.012 * S, L.magZ],
            [L.magX, L.magY + 0.012 * S, L.magZ + 0.025 * S],
            [L.magX + 0.021 * S, L.magY + 0.012 * S, L.magZ]
        ];
        const magBungee = makeMesh('mag_pouch_bungee', makeTaperedTube(bungeePts, 0.0032 * S, 10, 6), matTrim);

        holsterHost.add(magBracket, magShell, magMouth, magBody, magCartridge, magBungee);
        addSocket('slot_1', holsterHost, [L.magX, L.magY + 0.068 * S, L.magZ], [0, 0, 0], { accepts: ['projectile', 'pickup', 'prop_small'] });
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('interior_socket', holsterHost, [0.002 * S, L.mouthY - 0.010 * S, L.shellCenterZ], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addCollider({
        name: 'col_holster_mount', type: 'box', parentNode: animGroup,
        center: [0, mountStyle === 'drop_leg' ? 0.015 * S : 0.015 * S, 0.008 * S],
        halfExtents: [L.shroudW * 0.52, mountStyle === 'drop_leg' ? 0.14 * S : 0.08 * S, 0.018 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_holster_body', type: 'box', parentNode: swayPivot,
        center: [hasMagPouch ? 0.022 * S : 0, 0, L.shellCenterZ],
        halfExtents: [hasMagPouch ? 0.088 * S : 0.064 * S, 0.115 * S, 0.036 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}