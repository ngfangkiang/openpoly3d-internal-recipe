// Asset: tactical_holster_hip | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hinge_mechanism) | 1.75m Host-Envelope Hip/Drop-Leg Holster

export const meta = {
    id: 'tactical_holster_hip',
    name: 'Tactical Hip Holster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hip', 'weapon_retention_hood', 'quick_draw_holster'],
    sceneTags: ['holster', 'tactical', 'wearable', 'scifi_trooper', 'military', 'hip_gear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_obsidian', options: ['matte_obsidian', 'coyote_tan', 'ranger_olive'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasMagPouch: { type: 'boolean', group: 'structure', default: true },
        hasThighRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Drop-Leg', values: { colorway: 'matte_obsidian', fitClearance: 1.0, openAmount: 0.0, hasMagPouch: true, hasThighRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Belt Rig', values: { colorway: 'ranger_olive', fitClearance: 0.9, openAmount: 0.0, hasMagPouch: false, hasThighRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Coyote Rig', values: { colorway: 'coyote_tan', fitClearance: 1.15, openAmount: 0.4, hasMagPouch: true, hasThighRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Unlocked', values: { colorway: 'matte_obsidian', fitClearance: 1.0, openAmount: 0.8, hasMagPouch: true, hasThighRig: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'High-Ride Mag Rig', values: { colorway: 'coyote_tan', fitClearance: 1.05, openAmount: 0.2, hasMagPouch: true, hasThighRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_sidearm_pistol', 'tactical_utility_belt', 'combat_drop_pouch', 'scifi_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_obsidian', 'coyote_tan', 'ranger_olive'], 'matte_obsidian');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasMagPouch = options.hasMagPouch !== undefined ? Boolean(options.hasMagPouch) : true;
    const hasThighRig = options.hasThighRig !== undefined ? Boolean(options.hasThighRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasMagPouch, hasThighRig, nightMode, scale: S });

    const PALETTES = {
        matte_obsidian: { shell: '#363C45', cordura: '#2A2F36', rubber: '#22262C', steel: '#8B96A4', brass: '#D4A24C', accent: '#00E5FF', stencil: '#E6EEF5' },
        coyote_tan: { shell: '#A5865E', cordura: '#7D6344', rubber: '#3A342D', steel: '#6F7782', brass: '#D8A64E', accent: '#FF9E2C', stencil: '#FFF6E5' },
        ranger_olive: { shell: '#4B5D4A', cordura: '#374437', rubber: '#282E28', steel: '#7D8792', brass: '#CFA04A', accent: '#64FF8A', stencil: '#E8F0E6' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_obsidian;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const baseMountZ = Math.max(0.022 * S, (clr.mountZ || 0.024) * 0.55 * S * fitClearance);
    const dropOffsetY = hasThighRig ? -0.145 * S : -0.045 * S;
    const shellW = 0.118 * S;
    const shellH = 0.215 * S;
    const shellD = 0.068 * S;
    const hoodHingeY = shellH * 0.44;
    const hoodHingeZ = -shellD * 0.30;

    const L = strictLayout({
        S,
        fitClearance,
        mountZ: baseMountZ,
        dropY: dropOffsetY,
        beltW: 0.088 * S,
        beltH: 0.092 * S,
        beltD: 0.026 * S,
        shellW,
        shellH,
        shellD,
        hoodHingeY,
        hoodHingeZ,
        hoodMaxDeg: 88,
        pouchW: 0.044 * S,
        pouchH: 0.116 * S,
        pouchD: 0.036 * S,
        pouchSlideMax: 0.034 * S,
        shroudW: 0.168 * S,
        shroudH: 0.188 * S,
        shroudD: 0.016 * S,
        rBolt: 0.0065 * S,
        rBushing: 0.0115 * S,
        rHinge: 0.0095 * S
    });

    const matShell = makeMat('mat_kydex_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'carbon_weave', aoMode: 'cool', weathering: 'subtle'
    });
    const matCordura = makeMat('mat_cordura_strap', 'cloth_accent', {
        color: pal.cordura, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.03, microKind: 'rubber', aoMode: 'cool'
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLed = makeMat('mat_lock_led', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_stencil_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencil;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.fillRect(42, 48, w - 84, 14);
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TAC-09', w * 0.5, h * 0.44, w - 88);
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('L3-LOCK', w * 0.5, h * 0.70, w - 96);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(42, h - 66, 92, 16);
        ctx2d.fillRect(w - 134, h - 66, 92, 16);
    }, {
        width: 512, height: 256, roughness: 0.55, metalness: 0.04, transparent: true, alphaTest: 0.25,
        dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: pal.accent, nightEmissiveIntensity: 0.15
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
        if (matByName.mat_kydex_shell) matByName.mat_kydex_shell.color.set(p.shell);
        if (matByName.mat_cordura_strap) matByName.mat_cordura_strap.color.set(p.cordura);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lock_led) {
            matByName.mat_lock_led.color.set(p.accent);
            setDayEmissive(matByName.mat_lock_led, p.accent, 0.25);
            setNightEmissive(matByName.mat_lock_led, p.accent, 1.5);
        }
    });

    // 1. Belt-Mount Paddle & Duty-Belt Clamping Tunnel (z = 0 inner hip face -> +Z)
    const beltPaddle = markNamedPart(makeMesh(
        'belt_paddle_back',
        makeRoundedBox(L.beltW, L.beltH, L.beltD * 0.55, 0.008 * S, 2, 2.4),
        matRubber
    ));
    beltPaddle.position.set(0, 0, L.beltD * 0.25);
    animGroup.add(beltPaddle);

    const beltTunnelTop = makeMesh('belt_tunnel_top', makeRoundedBox(L.beltW * 0.94, 0.020 * S, L.beltD * 0.72, 0.006 * S, 2, 2.3), matShell);
    beltTunnelTop.position.set(0, L.beltH * 0.34, L.beltD * 0.56);
    const beltTunnelBot = makeMesh('belt_tunnel_bot', makeRoundedBox(L.beltW * 0.94, 0.020 * S, L.beltD * 0.72, 0.006 * S, 2, 2.3), matShell);
    beltTunnelBot.position.set(0, -L.beltH * 0.34, L.beltD * 0.56);
    animGroup.add(beltTunnelTop, beltTunnelBot);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const spacer = makeMesh(`belt_clamp_spacer_${tag}`, makeRoundedBox(0.014 * S, L.beltH * 0.86, L.beltD * 0.80, 0.004 * S, 2, 2.3), matSteel);
        spacer.position.set(sgn * (L.beltW * 0.40), 0, L.beltD * 0.44);
        const bolt = makeMesh(`belt_bolt_${tag}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 8), matSteel);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sgn * (L.beltW * 0.28), L.beltH * 0.34, L.beltD * 0.92);
        animGroup.add(spacer, bolt);
    }

    // 2. Optional Drop-Leg Thigh Rig (curved ergonomic shroud + dual leg straps + buckles)
    if (hasThighRig) {
        const dropStrap = markNamedPart(makeMesh(
            'drop_leg_extender',
            makeRoundedBox(0.044 * S, Math.abs(L.dropY) + 0.025 * S, 0.010 * S, 0.003 * S, 2, 2.3),
            matCordura
        ));
        dropStrap.position.set(0, L.dropY * 0.5, L.mountZ * 0.85);
        animGroup.add(dropStrap);

        const swivelBuckle = makeMesh('drop_leg_swivel_buckle', makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4), matSteel);
        swivelBuckle.position.set(0, L.dropY * 0.38, L.mountZ * 0.95);
        animGroup.add(swivelBuckle);

        const thighShroud = markNamedPart(makeMesh(
            'thigh_shroud_plate',
            makeCurvedPatch(L.shroudW, L.shroudH, L.shroudD, 1.45 / S, 0.18 / S, { segX: 12, segY: 10, oval: 0.22 }),
            matShell
        ));
        thighShroud.position.set(0, L.dropY, L.mountZ * 0.95);
        animGroup.add(thighShroud);

        const thighFoam = makeMesh(
            'thigh_foam_pad',
            makeCurvedPatch(L.shroudW * 0.92, L.shroudH * 0.90, 0.012 * S, 1.45 / S, 0.16 / S, { segX: 10, segY: 8, oval: 0.22 }),
            matRubber
        );
        thighFoam.position.set(0, L.dropY, L.mountZ * 0.95 - 0.012 * S);
        animGroup.add(thighFoam);

        for (const [mIdx, yFrac] of [0.24, -0.24].entries()) {
            const molleBar = makeMesh(`thigh_molle_bar_${mIdx + 1}`, makeRoundedBox(L.shroudW * 0.78, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.2), matCordura);
            molleBar.position.set(0, L.dropY + L.shroudH * yFrac, L.mountZ * 0.95 + 0.011 * S);
            animGroup.add(molleBar);

            const strapY = L.dropY + L.shroudH * (yFrac * 1.18);
            const rThigh = 0.088 * S * fitClearance;
            const strapPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = (-0.72 + (k / 8) * 1.44) * Math.PI;
                strapPts.push([Math.sin(ang) * rThigh, strapY, (L.mountZ * 0.85 - rThigh) + Math.cos(ang) * rThigh]);
            }
            const legStrap = makeMesh(
                `thigh_strap_${mIdx === 0 ? 'upper' : 'lower'}`,
                makeTaperedTube(strapPts, 0.015 * S, 18, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] }),
                matCordura
            );
            animGroup.add(legStrap);

            const qdBuckle = makeMesh(`thigh_buckle_${mIdx === 0 ? 'upper' : 'lower'}`, makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.3), matSteel);
            qdBuckle.position.set(-L.shroudW * 0.44, strapY, L.mountZ * 0.72);
            qdBuckle.rotation.y = -0.35;
            const keeper = makeMesh(`thigh_strap_keeper_${mIdx + 1}`, makeRoundedBox(0.014 * S, 0.032 * S, 0.014 * S, 0.003 * S, 2, 2.2), matRubber);
            keeper.position.set(L.shroudW * 0.44, strapY, L.mountZ * 0.72);
            keeper.rotation.y = 0.35;
            animGroup.add(qdBuckle, keeper);
        }
    }

    // QLS Quick-Locking Receiver Plate on animGroup
    const qlsProfile = [
        [-0.038 * S, 0.044 * S], [0.038 * S, 0.044 * S],
        [0.028 * S, -0.046 * S], [-0.028 * S, -0.046 * S]
    ];
    const qlsReceiver = makeMesh('qls_receiver_plate', makeBeveledExtrude(qlsProfile, 0.014 * S, 0.003 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }), matRubber);
    qlsReceiver.position.set(0, L.dropY, L.mountZ + 0.008 * S);
    animGroup.add(qlsReceiver);

    // 3. Articulated Holster Body Sway Pivot (Zeroed Rest Pose)
    const holsterSwayPivot = markNamedPart(mountPivotAtLocal('holster_sway_pivot', animGroup, [0, L.dropY, L.mountZ + 0.020 * S], {
        role: 'holster_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-16, 16] }
    }));

    const qlsFork = makeMesh('qls_lock_fork', makeBeveledExtrude(qlsProfile, 0.014 * S, 0.003 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 }), matSteel);
    qlsFork.scale.set(0.84, 0.84, 1.0);
    qlsFork.position.set(0, 0, 0.004 * S);
    holsterSwayPivot.add(qlsFork);

    // Sculpted Kydex Main Clamshell Body
    const shellPts = [
        [-L.shellW * 0.48, L.shellH * 0.46],
        [L.shellW * 0.50, L.shellH * 0.42],
        [L.shellW * 0.46, 0.02 * S],
        [L.shellW * 0.34, -L.shellH * 0.48],
        [-L.shellW * 0.30, -L.shellH * 0.48],
        [-L.shellW * 0.44, -0.02 * S]
    ];
    const holsterShell = markNamedPart(makeMesh(
        'holster_shell_main',
        makeBeveledExtrude(shellPts, L.shellD, 0.008 * S, { cornerRadius: 0.014 * S, bevelSegments: 3 }),
        matShell
    ));
    holsterShell.position.set(0, -0.012 * S, L.shellD * 0.52);
    holsterSwayPivot.add(holsterShell);

    // Recessed Top Draw Throat (genuine hollow mouth, zero flat slab)
    const cavityMouth = makeMesh(
        'holster_cavity_recess',
        makeRecessedPanel(L.shellW * 0.82, 0.024 * S, L.shellD * 0.78, 0.010 * S, 0.016 * S, 0.003 * S, { upAxis: '+y' }),
        matRubber
    );
    cavityMouth.position.set(0, L.shellH * 0.44 - 0.012 * S, L.shellD * 0.52);
    holsterSwayPivot.add(cavityMouth);

    // Trigger-Guard Sculpted Bulge & Lower Muzzle Cup
    const triggerBulge = makeMesh('holster_trigger_bulge', makeRoundedBox(L.shellW * 0.54, 0.068 * S, 0.024 * S, 0.009 * S, 2, 2.5), matShell);
    triggerBulge.position.set(0.010 * S, 0.016 * S, L.shellD + 0.006 * S);
    const muzzleCup = makeMesh(
        'holster_muzzle_cup',
        makeLatheProfile([[0, 0], [0.026 * S, 0.004 * S], [0.034 * S, 0.028 * S], [0.036 * S, 0.056 * S], [0, 0.056 * S]], 12, [1.15, 1, 0.92]),
        matRubber
    );
    muzzleCup.position.set(0.002 * S, -L.shellH * 0.52, L.shellD * 0.52);
    holsterSwayPivot.add(triggerBulge, muzzleCup);

    // Structural Stiffening Ribs & Tension Screws with Brass Bushings
    const ribF = makeMesh('holster_spine_rib_f', makeRoundedBox(0.016 * S, L.shellH * 0.72, 0.018 * S, 0.005 * S, 2, 2.4), matRubber);
    ribF.position.set(L.shellW * 0.44, -0.018 * S, L.shellD * 0.68);
    const ribB = makeMesh('holster_spine_rib_b', makeRoundedBox(0.016 * S, L.shellH * 0.76, 0.018 * S, 0.005 * S, 2, 2.4), matRubber);
    ribB.position.set(-L.shellW * 0.42, -0.012 * S, L.shellD * 0.68);
    holsterSwayPivot.add(ribF, ribB);

    for (const [bIdx, yPos] of [-0.034 * S, -0.082 * S].entries()) {
        const bushing = makeMesh(`holster_tension_bushing_${bIdx + 1}`, new THREE.CylinderGeometry(L.rBushing, L.rBushing, 0.010 * S, 10), matBrass);
        bushing.rotation.x = Math.PI * 0.5;
        bushing.position.set(-0.026 * S, yPos, L.shellD + 0.006 * S);
        const screw = makeMesh(`holster_tension_screw_${bIdx + 1}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 8), matSteel);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(-0.026 * S, yPos, L.shellD + 0.009 * S);
        holsterSwayPivot.add(bushing, screw);
    }

    // Biometric Retention Status LED Bezel & Localized Emissive Bar
    const ledHousing = makeMesh('holster_led_housing', makeRoundedBox(0.046 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4), matSteel);
    ledHousing.position.set(0.016 * S, -0.054 * S, L.shellD + 0.008 * S);
    const ledBar = makeMesh('holster_led_bar', makeRoundedBox(0.034 * S, 0.007 * S, 0.006 * S, 0.002 * S, 2, 2.2), matLed, false);
    ledBar.position.set(0.016 * S, -0.054 * S, L.shellD + 0.014 * S);
    holsterSwayPivot.add(ledHousing, ledBar);

    mountSurfaceDecal('holster_stencil_decal', holsterShell, matStencil, [0.064 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.004 * S, 0.052 * S], parent: holsterSwayPivot
    });

    // 4. Articulated Level-3 Retention Hood (lid_pivot at upper-rear rim, -X opens upward/back)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', holsterSwayPivot, [0, L.hoodHingeY - 0.012 * S, L.shellD * 0.52 + L.hoodHingeZ], {
        role: 'retention_hood', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-L.hoodMaxDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const openRad = THREE.MathUtils.degToRad(openAmount * L.hoodMaxDeg);
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openRad, 0, 0] });

    const hingeBarrel = makeMesh('hood_hinge_barrel', new THREE.CylinderGeometry(L.rHinge, L.rHinge, L.shellW * 0.96, 10), matSteel);
    hingeBarrel.rotation.z = Math.PI * 0.5;
    lidPivot.add(hingeBarrel);

    const hoodArchPts = [
        [-L.shellW * 0.44, 0, 0.010 * S],
        [-L.shellW * 0.42, 0.058 * S, 0.026 * S],
        [0, 0.072 * S, 0.032 * S],
        [L.shellW * 0.42, 0.058 * S, 0.026 * S],
        [L.shellW * 0.44, 0, 0.010 * S]
    ];
    const hoodArch = markNamedPart(makeMesh(
        'hood_arch_strap',
        makeTaperedTube(hoodArchPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }),
        matShell
    ));
    const hoodCrown = makeMesh('hood_crown_guard', makeRoundedBox(0.054 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.4), matRubber);
    hoodCrown.position.set(0, 0.074 * S, 0.032 * S);
    lidOpenOffset.add(hoodArch, hoodCrown);

    for (const [cIdx, sgn] of [-1, 1].entries()) {
        const cheek = makeMesh(`hood_side_cheek_${cIdx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.034 * S, 0.024 * S, 0.004 * S, 2, 2.3), matSteel);
        cheek.position.set(sgn * L.shellW * 0.46, 0.014 * S, 0.006 * S);
        lidOpenOffset.add(cheek);
    }

    // Spring-Loaded Thumb-Break Release Lever
    const thumbPivot = markNamedPart(mountPivotAtLocal('thumb_lever_pivot', holsterSwayPivot, [-L.shellW * 0.48, L.hoodHingeY - 0.026 * S, L.shellD * 0.34], {
        role: 'release_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-28, 0] }
    }));
    const thumbOffset = makeOffsetGroup(thumbPivot, 'thumb_lever_offset', { rot: [0, 0, -THREE.MathUtils.degToRad(openAmount * 22)] });
    const thumbPad = makeMesh('thumb_lever_pad', makeRoundedBox(0.016 * S, 0.038 * S, 0.022 * S, 0.005 * S, 2, 2.4), matBrass);
    thumbPad.position.set(-0.006 * S, 0.018 * S, 0);
    thumbOffset.add(thumbPad);
    const thumbGuard = makeMesh('thumb_lever_guard', makeRoundedBox(0.010 * S, 0.044 * S, 0.026 * S, 0.003 * S, 2, 2.3), matRubber);
    thumbGuard.position.set(-L.shellW * 0.52, L.hoodHingeY - 0.026 * S, L.shellD * 0.56);
    holsterSwayPivot.add(thumbGuard);

    // 5. Optional Front-Mounted Spare Magazine Carrier + Sliding Tension Collar
    let slot1Parent = holsterSwayPivot;
    let slot1Pos = [L.shellW * 0.54, 0.04 * S, L.shellD * 0.52];
    if (hasMagPouch) {
        const pouchX = L.shellW * 0.50 + L.pouchW * 0.48;
        const pouchZ = L.shellD * 0.52;
        const magBracket = makeMesh('mag_pouch_bracket', makeRoundedBox(0.026 * S, 0.072 * S, 0.024 * S, 0.004 * S, 2, 2.3), matSteel);
        magBracket.position.set(L.shellW * 0.48, -0.016 * S, pouchZ);
        const magShell = markNamedPart(makeMesh('mag_pouch_shell', makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.007 * S, 2, 2.4), matShell));
        magShell.position.set(pouchX, -0.016 * S, pouchZ);
        const magBand = makeMesh('mag_retention_band', makeRoundedBox(L.pouchW + 0.008 * S, 0.018 * S, L.pouchD + 0.008 * S, 0.004 * S, 2, 2.3), matCordura);
        magBand.position.set(pouchX, -0.012 * S, pouchZ);
        holsterSwayPivot.add(magBracket, magShell, magBand);

        const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', holsterSwayPivot, [pouchX, 0.036 * S, pouchZ], {
            role: 'mag_slide', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, L.pouchSlideMax] }, defaultOpenRatio: openAmount
        }));
        const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', { pos: [0, openAmount * L.pouchSlideMax, 0] });

        const magBody = makeMesh('mag_body_exposed', makeRoundedBox(L.pouchW * 0.72, 0.044 * S, L.pouchD * 0.68, 0.004 * S, 2, 2.3), matSteel);
        magBody.position.set(0, 0.014 * S, 0);
        const magBase = makeMesh('mag_baseplate', makeRoundedBox(L.pouchW * 0.86, 0.018 * S, L.pouchD * 0.82, 0.005 * S, 2, 2.4), matRubber);
        magBase.position.set(0, 0.038 * S, 0);
        const magCollar = makeMesh('mag_pouch_collar', makeRoundedBox(L.pouchW * 0.90, 0.012 * S, L.pouchD * 0.86, 0.004 * S, 2, 2.3), matBrass);
        magCollar.position.set(0, 0.004 * S, 0);
        pouchSlideOffset.add(magBody, magBase, magCollar);

        for (const [rIdx, zOff] of [-0.007 * S, 0.007 * S].entries()) {
            const roundTip = makeMesh(`mag_bullet_tip_${rIdx + 1}`, new THREE.CylinderGeometry(0.0038 * S, 0.0042 * S, 0.010 * S, 8), matBrass);
            roundTip.rotation.z = Math.PI * 0.5;
            roundTip.position.set(L.pouchW * 0.36, 0.022 * S, zOff);
            pouchSlideOffset.add(roundTip);
        }

        slot1Parent = pouchSlideOffset;
        slot1Pos = [0, 0.048 * S, 0];
    }

    // 6. Strongly-Bound Sockets & Low-Poly Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('interior_socket', holsterSwayPivot, [0, L.shellH * 0.42, L.shellD * 0.52], [0, 0, 0], { accepts: ['weapon_ranged', 'tool'] });
    addSocket('top_stack', lidOpenOffset, [0, 0.084 * S, 0.032 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_1', slot1Parent, slot1Pos, [0, 0, 0], { accepts: ['projectile', 'pickup', 'prop_small'] });

    addCollider({
        name: 'col_belt_rig', type: 'box', parentNode: animGroup,
        center: [0, 0, L.beltD * 0.45], halfExtents: [L.beltW * 0.54, L.beltH * 0.54, L.beltD * 0.58], layer: 'equipment'
    });
    addCollider({
        name: 'col_holster_body', type: 'box', parentNode: holsterSwayPivot,
        center: [hasMagPouch ? 0.020 * S : 0, -0.010 * S, L.shellD * 0.54],
        halfExtents: [(L.shellW * 0.56) + (hasMagPouch ? L.pouchW * 0.55 : 0), L.shellH * 0.58, L.shellD * 0.62], layer: 'equipment'
    });
    if (hasThighRig) {
        addCollider({
            name: 'col_thigh_rig', type: 'box', parentNode: animGroup,
            center: [0, L.dropY, L.mountZ * 0.72], halfExtents: [L.shroudW * 0.54, L.shroudH * 0.54, 0.045 * S], layer: 'equipment'
        });
    }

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