// Asset: mech_head_unit | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy mecha sensor head unit on gimbaled neck slew-ring pedestal with telescoping hydraulic pistons, dual-optic visor bay, modular crest, and cheek vulcan pods.
export const meta = {
    id: 'mech_head_unit',
    name: 'Mech Head Unit',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'sensor_turret', 'pipe_ports'],
    sceneTags: ['mech', 'mecha', 'head_unit', 'sensor_turret', 'sci_fi', 'kaiju_defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'obsidian_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crestStyle: { type: 'select', group: 'structure', default: 'v_fin', options: ['v_fin', 'command_horn', 'stealth_sensor'] },
        hasCheekVulcans: { type: 'boolean', group: 'structure', default: true },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Ace Head', values: { colorway: 'vanguard_white', accentColor: '', crestStyle: 'v_fin', hasCheekVulcans: true, armorBulk: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Stealth Sensor', values: { colorway: 'tactical_olive', accentColor: '', crestStyle: 'stealth_sensor', hasCheekVulcans: false, armorBulk: 0.85, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Heavy Commander', values: { colorway: 'obsidian_ace', accentColor: '#FF3B6B', crestStyle: 'command_horn', hasCheekVulcans: true, armorBulk: 1.2, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Combat Optics', values: { colorway: 'vanguard_white', accentColor: '#00E5FF', crestStyle: 'v_fin', hasCheekVulcans: true, armorBulk: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Command Horn', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', crestStyle: 'command_horn', hasCheekVulcans: false, armorBulk: 0.95, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_torso_core', 'mech_shoulder_cannon', 'mech_arm_manipulator', 'mech_hangar_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'obsidian_ace'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crestStyle = pick(options.crestStyle, ['v_fin', 'command_horn', 'stealth_sensor'], 'v_fin');
    const hasCheekVulcans = options.hasCheekVulcans !== undefined ? Boolean(options.hasCheekVulcans) : true;
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, crestStyle, hasCheekVulcans, armorBulk, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_white: { armor: '#E6ECF2', trim: '#D4A24C', secondary: '#C93B4B', frame: '#3A414A', base: '#282E38', glow: '#00E5FF' },
        tactical_olive: { armor: '#5A6B52', trim: '#D4A24C', secondary: '#8C6239', frame: '#333A3E', base: '#252B28', glow: '#FF9E2C' },
        obsidian_ace: { armor: '#2D3440', trim: '#B8C4D0', secondary: '#C93B4B', frame: '#21262E', base: '#1B1F26', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bulk: armorBulk,
        baseW: 1.24 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        collarH: 0.14 * S,
        rCollar: 0.42 * S,
        neckYawY: 0.29 * S,
        rSlew: 0.34 * S,
        rNeck: 0.21 * S,
        headPitchLocalY: 0.27 * S,
        headW: 0.66 * S * armorBulk,
        headH: 0.56 * S,
        headD: 0.72 * S * (0.94 + 0.06 * armorBulk),
        rEar: 0.155 * S,
        rBarrel: 0.022 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.88,
        microKind: 'panel_lines', normalScale: 0.35
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSecondary = makeMat('mat_mech_accent', 'secondary_trim', {
        color: pal.secondary, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.76
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', normalScale: 0.28
    });
    const matSlewGear = makeMat('mat_mech_slew_gear', 'metal_hardware', {
        color: '#636D7A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: '#C8D4E0', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBase = makeMat('mat_mech_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_visor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matVisor = makeMat('mat_mech_optics', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_mech_unit_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(22, 28, 36, 0.88)';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RX-09', 48, 108, w - 160);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OPTIC HEAD UNIT', 48, 152, w - 96);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i % 2 === 0 ? pal.trim : '#22262C';
            ctx2d.fillRect(48 + i * 38, 178, 28, 22);
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 110, 56, 56, 56);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_mech_diag_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.1);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SYNC', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_accent) matByName.mat_mech_accent.color.set(p.secondary);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_base) matByName.mat_mech_base.color.set(p.base);
        if (matByName.mat_mech_optics) {
            matByName.mat_mech_optics.color.set(g);
            setDayEmissive(matByName.mat_mech_optics, g, 0.45);
            setNightEmissive(matByName.mat_mech_optics, g, 1.75);
        }
        if (matByName.mat_mech_unit_decal) {
            setDayEmissive(matByName.mat_mech_unit_decal, g, 0.12);
            setNightEmissive(matByName.mat_mech_unit_decal, g, 0.85);
        }
        if (matByName.mat_mech_diag_gauge) {
            setDayEmissive(matByName.mat_mech_diag_gauge, g, 0.22);
            setNightEmissive(matByName.mat_mech_diag_gauge, g, 1.15);
        }
    });

    // ---- 1. Grounded Docking Plinth & Collar Base (animGroup) ----
    const basePlinth = markNamedPart(makeMesh(
        'mech_docking_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.55, 0.94)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const rubberPadGeo = makeRoundedBox(0.24 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`mech_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rubberPadGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.37), 0.014 * S, sz * (L.baseD * 0.36));
            animGroup.add(pad);
            const bolt = makeMesh(`mech_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH - 0.004 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    rubberPadGeo.dispose();
    boltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 1.12, 0],
        [L.rCollar * 1.12, 0.045 * S],
        [L.rCollar, 0.075 * S],
        [L.rCollar * 0.94, L.collarH],
        [0, L.collarH]
    ], 18);
    const collarHousing = markNamedPart(makeMesh('mech_collar_housing', bakeConvexEdgeHighlight(collarGeo), matFrame));
    collarHousing.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(collarHousing);

    const frontDiagPod = makeMesh(
        'mech_front_diag_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.5)),
        matFrame
    );
    frontDiagPod.position.set(0, L.baseH + 0.055 * S, L.rCollar * 0.92);
    animGroup.add(frontDiagPod);

    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.022 * S], [0.052 * S, 0.026 * S], [0, 0.026 * S]], 16);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('mech_diag_gauge_bezel', gaugeCapGeo, matTrim);
    gaugeHousing.position.set(0, L.baseH + 0.058 * S, L.rCollar * 0.92 + 0.082 * S);
    animGroup.add(gaugeHousing);
    mountSurfaceDecal('mech_diag_gauge_face', gaugeHousing, matGaugeDecal, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearManifold = makeMesh(
        'mech_rear_power_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.15 * S, 0.22 * S, 0.02 * S, 2, 2.5)),
        matFrame
    );
    rearManifold.position.set(0, L.baseH + 0.06 * S, -L.rCollar * 0.96);
    animGroup.add(rearManifold);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S],
        [0.08 * S, 0.032 * S], [0.08 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`mech_coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rCollar * 0.98), L.baseH + 0.065 * S, 0);
        animGroup.add(port);

        const collarBrace = makeStrutBetween(
            `mech_plinth_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.baseW * 0.34), L.baseH * 0.85, 0],
            [sgn * (L.rCollar * 0.84), L.baseH + L.collarH * 0.72, 0],
            [0.032 * S, 0.024 * S],
            matArmor,
            { embed: 0.016 * S, parent: animGroup }
        );
        collarBrace.castShadow = true;
    }
    flangeGeo.dispose();

    // ---- 2. Gimbal Neck Yaw Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.neckYawY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', swayAmpDeg: 16, swayHz: 0.24 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('mech_neck_slew_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.022 * S, 0);
    turretYawPivot.add(slewGear);

    const neckColumnGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.18, 0],
        [L.rNeck * 1.06, 0.06 * S],
        [L.rNeck * 0.92, 0.11 * S],
        [L.rNeck * 1.04, 0.16 * S],
        [L.rNeck * 0.90, 0.22 * S],
        [L.rNeck * 1.02, L.headPitchLocalY + 0.04 * S],
        [0, L.headPitchLocalY + 0.04 * S]
    ], 16);
    const neckColumn = markNamedPart(makeMesh('mech_neck_column', neckColumnGeo, matRubber));
    turretYawPivot.add(neckColumn);

    const throatShield = makeMesh(
        'mech_throat_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.11 * S, 0.018 * S, 2, 2.5, 0.88)),
        matArmor
    );
    throatShield.position.set(0, 0.11 * S, L.rNeck * 0.82);
    turretYawPivot.add(throatShield);

    const neckRearSpine = makeMesh(
        'mech_neck_rear_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.12 * S, 0.016 * S, 2, 2.5)),
        matFrame
    );
    neckRearSpine.position.set(0, 0.13 * S, -L.rNeck * 0.84);
    turretYawPivot.add(neckRearSpine);

    // ---- 3. Articulated Head Pitch Assembly (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.headPitchLocalY, 0], {
        role: 'head_pitch',
        order: 'YXZ',
        axes: ['x'],
        limitsDeg: { x: [-22, 18] }
    }));

    // Inner metallic cranium core
    const craniumCore = markNamedPart(makeMesh(
        'mech_cranium_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.82, L.headD * 0.84, 0.045 * S, 2, 2.45)),
        matFrame
    ));
    craniumCore.position.set(0, L.headH * 0.44, 0);
    barrelPitchPivot.add(craniumCore);

    // Primary crown armor dome
    const crownHelmet = markNamedPart(makeMesh(
        'mech_crown_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.96, L.headH * 0.46, L.headD * 0.96, 0.055 * S, 2, 2.55, 0.88)),
        matArmor
    ));
    crownHelmet.position.set(0, L.headH * 0.68, -0.02 * S);
    barrelPitchPivot.add(crownHelmet);

    // Sculpted brow visor overhang
    const browCowl = markNamedPart(makeMesh(
        'mech_brow_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.88, 0.12 * S, 0.24 * S, 0.022 * S, 2, 2.6, 0.92)),
        matArmor
    ));
    browCowl.position.set(0, L.headH * 0.60, L.headD * 0.40);
    browCowl.rotation.x = 0.16;
    barrelPitchPivot.add(browCowl);

    // Top main sensor camera crest block
    const crownCamera = markNamedPart(makeMesh(
        'mech_crown_camera_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, L.headD * 0.78, 0.026 * S, 2, 2.55, 0.90)),
        matArmor
    ));
    crownCamera.position.set(0, L.headH * 0.93, -0.02 * S);
    barrelPitchPivot.add(crownCamera);

    const crownLensF = makeMesh('mech_crown_lens_front', makeRoundedBox(0.14 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.4), matVisor, false);
    crownLensF.position.set(0, L.headH * 0.93, L.headD * 0.375);
    const crownLensB = makeMesh('mech_crown_lens_rear', makeRoundedBox(0.12 * S, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.4), matVisor, false);
    crownLensB.position.set(0, L.headH * 0.93, -L.headD * 0.405);
    barrelPitchPivot.add(crownLensF, crownLensB);

    // Dual-optic recessed visor bay
    const visorBay = markNamedPart(makeMesh(
        'mech_visor_bay',
        makeRecessedPanel(L.headW * 0.68, 0.16 * S, 0.12 * S, 0.026 * S, 0.068 * S, 0.010 * S, { face: '+z' }),
        matFrame
    ));
    visorBay.position.set(0, L.headH * 0.45, L.headD * 0.42);
    barrelPitchPivot.add(visorBay);

    for (const sgn of [-1, 1]) {
        const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.085 * S, -0.028 * S],
            [0.085 * S, -0.018 * S],
            [0.072 * S, 0.032 * S],
            [-0.078 * S, 0.020 * S]
        ], 0.032 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
        const eyeMesh = makeMesh(`mech_optic_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matVisor, false);
        eyeMesh.position.set(sgn * (L.headW * 0.17), L.headH * 0.45, L.headD * 0.445);
        eyeMesh.rotation.z = -sgn * 0.14;
        eyeMesh.rotation.y = sgn * 0.16;
        barrelPitchPivot.add(eyeMesh);
        eyeGeo.dispose();
    }

    const visorGlass = makeMesh(
        'mech_visor_glass_shield',
        makeRoundedBox(L.headW * 0.60, 0.115 * S, 0.024 * S, 0.008 * S, 1, 2.4),
        matGlass,
        false
    );
    visorGlass.position.set(0, L.headH * 0.45, L.headD * 0.478);
    barrelPitchPivot.add(visorGlass);

    // Sculpted face mask, recessed mouth vent & angular chin guard
    const faceMask = markNamedPart(makeMesh(
        'mech_face_mask',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.50, 0.19 * S, 0.22 * S, 0.026 * S, 2, 2.5, 0.84)),
        matArmor
    ));
    faceMask.position.set(0, L.headH * 0.24, L.headD * 0.37);
    barrelPitchPivot.add(faceMask);

    const mouthVent = makeMesh(
        'mech_mouth_vent',
        makeRecessedPanel(0.16 * S, 0.095 * S, 0.05 * S, 0.016 * S, 0.024 * S, 0.006 * S, { face: '+z' }),
        matFrame
    );
    mouthVent.position.set(0, L.headH * 0.25, L.headD * 0.475);
    barrelPitchPivot.add(mouthVent);

    const slatGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 2; i++) {
        const slat = makeMesh(`mech_mouth_slat_${i + 1}`, slatGeo, matChrome);
        slat.position.set(0, L.headH * 0.225 + i * 0.036 * S, L.headD * 0.486);
        barrelPitchPivot.add(slat);
    }
    slatGeo.dispose();

    const chinGuard = markNamedPart(makeMesh(
        'mech_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.09 * S, 0.14 * S, 0.016 * S, 2, 2.55, 0.82)),
        matSecondary
    ));
    chinGuard.position.set(0, L.headH * 0.11, L.headD * 0.43);
    barrelPitchPivot.add(chinGuard);

    // Swept cheek armor guards (L/R)
    const cheekProfile = [
        [-0.22 * S, -0.16 * S],
        [0.24 * S, -0.13 * S],
        [0.29 * S, 0.04 * S],
        [0.18 * S, 0.14 * S],
        [-0.20 * S, 0.12 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, 0.11 * S * L.bulk, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`mech_cheek_armor_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * (L.headW * 0.44), L.headH * 0.30, 0.04 * S);
        cheek.rotation.y = sgn * 0.08;
        barrelPitchPivot.add(cheek);

        const cheekVent = makeMesh(
            `mech_cheek_vent_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.055 * S, 0.09 * S, 0.16 * S, 0.014 * S, 0.026 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        cheekVent.position.set(sgn * (L.headW * 0.495), L.headH * 0.28, 0.06 * S);
        barrelPitchPivot.add(cheekVent);
    }
    cheekGeo.dispose();

    // Ear sensor drums + asymmetric comms mast (L) & laser rangefinder (R)
    const earDrumGeo = makeLatheProfile([
        [0, 0], [L.rEar, 0], [L.rEar, 0.075 * S],
        [L.rEar * 0.84, 0.105 * S], [L.rEar * 0.62, 0.125 * S], [0, 0.125 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const earDrum = markNamedPart(makeMesh(`mech_ear_drum_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(earDrumGeo), matFrame));
        earDrum.rotation.z = -sgn * Math.PI * 0.5;
        earDrum.position.set(sgn * (L.headW * 0.44), L.headH * 0.56, -0.04 * S);
        barrelPitchPivot.add(earDrum);

        const earCap = makeMesh(
            `mech_ear_cap_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.16 * S, 0.16 * S, 0.014 * S, 1, 2.5)),
            matTrim
        );
        earCap.position.set(sgn * (L.headW * 0.44 + 0.105 * S), L.headH * 0.56, -0.04 * S);
        barrelPitchPivot.add(earCap);
    }
    earDrumGeo.dispose();

    // Asymmetric hero accent: Left-ear comms transceiver + swept whip antenna (+X)
    const commsPod = markNamedPart(makeMesh(
        'mech_comms_transceiver_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.18 * S, 0.15 * S, 0.016 * S, 2, 2.5)),
        matArmor
    ));
    commsPod.position.set(L.headW * 0.56, L.headH * 0.62, -0.07 * S);
    barrelPitchPivot.add(commsPod);

    const antennaWhip = markNamedPart(makeMesh(
        'mech_comms_antenna_whip',
        makeTaperedTube([
            [L.headW * 0.58, L.headH * 0.68, -0.09 * S],
            [L.headW * 0.61, L.headH * 0.96, -0.14 * S],
            [L.headW * 0.63, L.headH * 1.28, -0.22 * S]
        ], [0.018 * S, 0.012 * S, 0.005 * S], 10, 8),
        matChrome
    ));
    barrelPitchPivot.add(antennaWhip);

    const antennaBeacon = makeMesh('mech_antenna_tip_beacon', new THREE.SphereGeometry(0.018 * S, 8, 8), matVisor, false);
    antennaBeacon.position.set(L.headW * 0.63, L.headH * 1.29, -0.22 * S);
    barrelPitchPivot.add(antennaBeacon);

    // Asymmetric right-ear tactical laser rangefinder pod (-X)
    const rangefinder = makeMesh(
        'mech_rangefinder_pod_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.11 * S, 0.22 * S, 0.016 * S, 2, 2.5)),
        matFrame
    );
    rangefinder.position.set(-L.headW * 0.56, L.headH * 0.58, 0.02 * S);
    const rfLens = makeMesh('mech_rangefinder_lens', makeRoundedBox(0.045 * S, 0.045 * S, 0.022 * S, 0.006 * S, 1, 2.4), matVisor, false);
    rfLens.position.set(-L.headW * 0.56, L.headH * 0.58, 0.132 * S);
    barrelPitchPivot.add(rangefinder, rfLens);

    // ---- 4. Structural Crest System (crestStyle knob) ----
    const crestMount = makeMesh(
        'mech_forehead_emblem_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.08 * S, 0.014 * S, 2, 2.55)),
        matSecondary
    );
    crestMount.position.set(0, L.headH * 0.72, L.headD * 0.455);
    barrelPitchPivot.add(crestMount);

    if (crestStyle === 'v_fin') {
        const vFinPoints = [
            [0, -0.025 * S],
            [0.36 * S, 0.19 * S],
            [0.44 * S, 0.27 * S],
            [0.33 * S, 0.26 * S],
            [0.02 * S, 0.042 * S]
        ];
        const vFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vFinPoints, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
        for (const sgn of [-1, 1]) {
            const blade = markNamedPart(makeMesh(`mech_vfin_blade_${sgn > 0 ? 'l' : 'r'}`, vFinGeo, matTrim));
            blade.position.set(sgn * 0.02 * S, L.headH * 0.72, L.headD * 0.47);
            if (sgn < 0) blade.rotation.y = Math.PI;
            blade.rotation.x = -0.14;
            barrelPitchPivot.add(blade);
        }
        vFinGeo.dispose();

        const jewel = makeMesh('mech_vfin_center_jewel', makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.010 * S, 1, 2.5), matVisor, false);
        jewel.position.set(0, L.headH * 0.72, L.headD * 0.49);
        barrelPitchPivot.add(jewel);
    } else if (crestStyle === 'command_horn') {
        const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.08 * S, -0.02 * S],
            [0.06 * S, -0.02 * S],
            [0.24 * S, 0.34 * S],
            [0.14 * S, 0.38 * S],
            [-0.06 * S, 0.14 * S]
        ], 0.046 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }));
        const horn = markNamedPart(makeMesh('mech_command_horn', hornGeo, matTrim));
        horn.position.set(0, L.headH * 0.74, L.headD * 0.42);
        barrelPitchPivot.add(horn);
        hornGeo.dispose();

        const stabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.18 * S, 0.09 * S, 0.008 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const stab = makeMesh(`mech_horn_stabilizer_${sgn > 0 ? 'l' : 'r'}`, stabGeo, matSecondary);
            stab.position.set(sgn * (L.headW * 0.32), L.headH * 0.84, L.headD * 0.18);
            stab.rotation.z = -sgn * 0.32;
            barrelPitchPivot.add(stab);
        }
        stabGeo.dispose();
    } else {
        const radome = markNamedPart(makeMesh(
            'mech_stealth_radome_fin',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.09 * S, 0.36 * S, 0.022 * S, 2, 2.6, 0.86)),
            matArmor
        ));
        radome.position.set(0, L.headH * 1.04, -0.04 * S);
        const radomeStrip = makeMesh('mech_radome_sensor_strip', makeRoundedBox(0.32 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.4), matVisor, false);
        radomeStrip.position.set(0, L.headH * 1.04, 0.142 * S);
        barrelPitchPivot.add(radome, radomeStrip);
    }

    // ---- 5. Recoil Vulcan Assembly (recoil_pivot + hasCheekVulcans knob) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, L.headH * 0.36, L.headD * 0.42], {
        role: 'vulcan_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.04 * S, 0] }
    }));

    const sensorPodCenter = makeMesh(
        'mech_chin_laser_emitter',
        makeLatheProfile([[0, -0.04 * S], [0.024 * S, -0.04 * S], [0.024 * S, 0.03 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]], 10),
        matChrome
    );
    sensorPodCenter.rotation.x = Math.PI * 0.5;
    sensorPodCenter.position.set(0, -L.headH * 0.05, 0.04 * S);
    recoilPivot.add(sensorPodCenter);

    if (hasCheekVulcans) {
        const vulcanBarrelGeo = makeLatheProfile([
            [0, -0.06 * S], [L.rBarrel * 1.35, -0.06 * S],
            [L.rBarrel * 1.35, 0.02 * S], [L.rBarrel, 0.025 * S],
            [L.rBarrel, 0.14 * S], [L.rBarrel * 1.2, 0.145 * S],
            [L.rBarrel * 1.2, 0.165 * S], [0, 0.165 * S]
        ], 10);
        vulcanBarrelGeo.rotateX(Math.PI * 0.5);

        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.19 * S, 0.016 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shroud = markNamedPart(makeMesh(`mech_vulcan_shroud_${sgn > 0 ? 'l' : 'r'}`, shroudGeo, matFrame));
            shroud.position.set(sgn * (L.headW * 0.34), -0.03 * S, -0.02 * S);
            barrelPitchPivot.add(shroud);

            const barrel = markNamedPart(makeMesh(`mech_vulcan_barrel_${sgn > 0 ? 'l' : 'r'}`, vulcanBarrelGeo, matChrome));
            barrel.position.set(sgn * (L.headW * 0.34), -0.03 * S, 0.02 * S);
            recoilPivot.add(barrel);
        }
        vulcanBarrelGeo.dispose();
        shroudGeo.dispose();
    }

    // ---- 6. Back-3/4 & Top-Down Polish (Occipital Armor, Heat Sinks, Hatch & 512px Stencil) ----
    const rearCowl = markNamedPart(makeMesh(
        'mech_occipital_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.80, L.headH * 0.62, 0.22 * S, 0.034 * S, 2, 2.55, 0.90)),
        matArmor
    ));
    rearCowl.position.set(0, L.headH * 0.48, -L.headD * 0.42);
    barrelPitchPivot.add(rearCowl);

    const rearVentBay = makeMesh(
        'mech_rear_radiator_bay',
        makeRecessedPanel(L.headW * 0.54, L.headH * 0.42, 0.075 * S, 0.024 * S, 0.038 * S, 0.008 * S, { face: '-z' }),
        matFrame
    );
    rearVentBay.position.set(0, L.headH * 0.46, -L.headD * 0.51);
    barrelPitchPivot.add(rearVentBay);

    const finGeo = makeRoundedBox(L.headW * 0.44, 0.018 * S, 0.045 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mech_rear_heat_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.headH * 0.34 + f * 0.048 * S, -L.headD * 0.525);
        barrelPitchPivot.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const rearGlow = makeMesh(`mech_rear_vent_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.4), matVisor, false);
        rearGlow.position.set(sgn * (L.headW * 0.32), L.headH * 0.46, -L.headD * 0.525);
        barrelPitchPivot.add(rearGlow);

        const grabBar = makeMesh(
            `mech_top_grab_handle_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sgn * (L.headW * 0.24), L.headH * 0.89, -0.18 * S],
                [sgn * (L.headW * 0.24), L.headH * 0.945, -0.14 * S],
                [sgn * (L.headW * 0.24), L.headH * 0.945, 0.04 * S],
                [sgn * (L.headW * 0.24), L.headH * 0.89, 0.08 * S]
            ], 0.012 * S, 10, 6),
            matChrome
        );
        barrelPitchPivot.add(grabBar);
    }

    const topHatch = markNamedPart(makeMesh(
        'mech_top_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.62, 0.045 * S, 0.34 * S, 0.012 * S, 1, 2.5)),
        matArmor
    ));
    topHatch.position.set(0, L.headH * 0.895, -0.05 * S);
    barrelPitchPivot.add(topHatch);

    mountSurfaceDecal('mech_unit_stencil_decal', rearCowl, matUnitDecal, [0.28 * S, 0.14 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: barrelPitchPivot
    });

    // ---- 7. Twin Telescoping Neck Hydraulic Pistons (look_at_pair) ----
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `mech_neck_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot,
            [sgn * 0.23 * S, 0.055 * S, 0.02 * S],
            barrelPitchPivot,
            [sgn * 0.22 * S, 0.04 * S, 0.05 * S],
            [0.026 * S, 0.015 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 0.45 }
        );
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rCollar * 0.98 + 0.15 * S), L.baseH + 0.065 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rCollar * 0.98 + 0.15 * S, L.baseH + 0.065 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', recoilPivot, [0, -0.03 * S, hasCheekVulcans ? 0.18 * S : 0.09 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('head_top', barrelPitchPivot, [0, L.headH * 1.08, -0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'hat'] });

    addAutoCollider([basePlinth, collarHousing], { name: 'col_mech_head_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([craniumCore, crownHelmet, faceMask, rearCowl], { name: 'col_mech_head_cranium', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}