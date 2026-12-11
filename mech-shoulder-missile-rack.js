// Asset: mech_shoulder_missile_rack | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Hard-surface shoulder-mounted articulated missile launcher rack with dual blast doors,
// slew turret base, telescoping elevation piston, and asymmetric FLIR targeter pod.

export const meta = {
    id: 'mech_shoulder_missile_rack',
    name: 'Mech Shoulder Missile Rack',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'weapon_pod', 'openable_hatch'],
    sceneTags: ['mech', 'mecha', 'missile', 'rack', 'launcher', 'shoulder', 'weapon', 'scifi', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ace_titanium', options: ['ace_titanium', 'hazard_olive', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellLayout: { type: 'select', group: 'structure', default: 'hex_6', options: ['quad_4', 'hex_6', 'salvo_9'] },
        hasTargeterPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.65, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ace 6-Cell Armed',
            values: { colorway: 'ace_titanium', accentColor: '', cellLayout: 'hex_6', hasTargeterPod: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Cell Sealed',
            values: { colorway: 'hazard_olive', accentColor: '', cellLayout: 'quad_4', hasTargeterPod: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 9-Cell Salvo',
            values: { colorway: 'hazard_olive', accentColor: '#FF9E2C', cellLayout: 'salvo_9', hasTargeterPod: true, openAmount: 0.95, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Stealth Lock-On',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', cellLayout: 'hex_6', hasTargeterPod: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped 9-Cell Pod',
            values: { colorway: 'ace_titanium', accentColor: '#FF3B6B', cellLayout: 'salvo_9', hasTargeterPod: false, openAmount: 0.45, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_rotary_gatling_pod', 'mech_plasma_rail_cannon', 'mech_reactive_shield_pack', 'mech_jump_thruster_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ace_titanium', 'hazard_olive', 'obsidian_stealth'], 'ace_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellLayout = pick(options.cellLayout, ['quad_4', 'hex_6', 'salvo_9'], 'hex_6');
    const hasTargeterPod = options.hasTargeterPod !== undefined ? Boolean(options.hasTargeterPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, cellLayout, hasTargeterPod, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ace_titanium: { armor: '#DCE4EC', frame: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', warhead: '#C93B4B', glow: '#00E5FF' },
        hazard_olive: { armor: '#53624A', frame: '#2E333B', steel: '#A8B4C0', brass: '#D4A24C', warhead: '#E07A28', glow: '#FF9E2C' },
        obsidian_stealth: { armor: '#2B313C', frame: '#1C2028', steel: '#8B97A6', brass: '#C69546', warhead: '#D63858', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ace_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const LAYOUTS = {
        quad_4: { cols: 2, rows: 2, podW: 0.62, podH: 0.54 },
        hex_6: { cols: 3, rows: 2, podW: 0.84, podH: 0.56 },
        salvo_9: { cols: 3, rows: 3, podW: 0.86, podH: 0.74 }
    };
    const cfg = LAYOUTS[cellLayout] || LAYOUTS.hex_6;

    const L = strictLayout({
        S,
        cols: cfg.cols,
        rows: cfg.rows,
        podW: cfg.podW * S,
        podH: cfg.podH * S,
        coreD: 0.46 * S,
        frontBayD: 0.22 * S,
        frontRecessD: 0.14 * S,
        rearBayD: 0.16 * S,
        rearRecessD: 0.09 * S,
        plinthW: 0.96 * S,
        plinthH: 0.13 * S,
        plinthD: 0.78 * S,
        slewY: 0.22 * S,
        rSlew: 0.32 * S,
        deckH: 0.09 * S,
        yokeThick: 0.075 * S,
        yokeGap: 0.028 * S,
        trunnionLocalY: (cfg.podH * 0.5 + 0.34) * S,
        rTrunnion: 0.095 * S,
        rTube: 0.076 * S,
        rWarhead: 0.054 * S,
        rLens: 0.056 * S,
        bayFrontZ: 0.435 * S,
        bayBackZ: 0.295 * S,
        rearEndZ: -0.375 * S
    });

    const matArmor = makeMat('mat_rack_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_rack_slew_gear', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_rack_rubber', 'stone_mineral', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWarhead = makeMat('mat_rack_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.34, metalness: 0.18
    });
    const matLens = makeMat('mat_rack_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ace_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_armor) matByName.mat_rack_armor.color.set(p.armor);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
        if (matByName.mat_rack_slew_gear) matByName.mat_rack_slew_gear.color.set(p.steel);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_warhead) matByName.mat_rack_warhead.color.set(p.warhead);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.35);
            setNightEmissive(matByName.mat_rack_glow, g, 1.60);
        }
    });

    // ---- 1. Static Shoulder Mounting Plinth (strictly below L.slewY for 360-deg yaw clearance) ----
    const padGeo = makeRoundedBox(0.20 * S, 0.04 * S, 0.20 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`rack_shock_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.plinthW * 0.36), 0.02 * S, sz * (L.plinthD * 0.34));
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'rack_mount_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, 2.5)),
        matFrame
    ));
    plinth.position.set(0, 0.03 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rack_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.40), 0.03 * S + L.plinthH - 0.004 * S, sz * (L.plinthD * 0.36));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.045 * S],
        [L.rSlew * 0.92, 0.075 * S], [0, 0.075 * S]
    ], 18);
    const baseCollar = markNamedPart(makeMesh('rack_slew_collar', collarGeo, matFrame));
    baseCollar.position.set(0, 0.03 * S + L.plinthH - 0.010 * S, 0);
    animGroup.add(baseCollar);
    collarGeo.dispose();

    // ---- 2. Slewing Turret Yoke (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.44), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('rack_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.015 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckW = L.podW + L.yokeGap * 2 + L.yokeThick * 2 + 0.04 * S;
    const deck = markNamedPart(makeMesh(
        'rack_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckH, 0.56 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    deck.position.set(0, 0.038 * S + L.deckH * 0.5, 0);
    turretYaw.add(deck);

    const yokeX = L.podW * 0.5 + L.yokeGap + L.yokeThick * 0.5;
    const yokeH = L.trunnionLocalY - 0.06 * S + L.rTrunnion * 0.8;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThick, yokeH, 0.28 * S, 0.020 * S, 2, 2.45, 0.86));
    const capGeo = makeLatheProfile([
        [0, 0], [L.rTrunnion, 0], [L.rTrunnion, 0.032 * S],
        [L.rTrunnion * 0.72, 0.055 * S], [0, 0.055 * S]
    ], 14);
    const axleGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.095 * S], [0, 0.095 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rack_yoke_cheek_${tag}`, yokeGeo, matArmor));
        cheek.position.set(sgn * yokeX, 0.08 * S + yokeH * 0.5, 0);
        turretYaw.add(cheek);

        const cap = makeMesh(`rack_trunnion_cap_${tag}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (yokeX + L.yokeThick * 0.44), L.trunnionLocalY, 0);
        turretYaw.add(cap);

        const axle = makeMesh(`rack_trunnion_axle_${tag}`, axleGeo, matSteel);
        axle.rotation.z = sgn * Math.PI * 0.5;
        axle.position.set(sgn * (yokeX - L.yokeThick * 0.35), L.trunnionLocalY, 0);
        turretYaw.add(axle);
    }
    yokeGeo.dispose();
    capGeo.dispose();
    axleGeo.dispose();

    const manifold = makeMesh(
        'rack_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.5)),
        matFrame
    );
    manifold.position.set(0, 0.12 * S + 0.06 * S, -0.18 * S);
    turretYaw.add(manifold);

    // ---- 3. Elevating Missile Pod (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 10] }
    }));

    const podCore = markNamedPart(makeMesh(
        'rack_pod_hull_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.coreD, 0.036 * S, 2, 2.45)),
        matArmor
    ));
    podCore.position.set(0, 0, 0);
    barrelPitch.add(podCore);

    const bayW = L.podW - 0.028 * S;
    const bayH = L.podH - 0.028 * S;
    const frontBay = markNamedPart(makeMesh(
        'rack_front_launch_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, L.frontBayD, 0.044 * S, L.frontRecessD, 0.012 * S, { face: '+z' })),
        matFrame
    ));
    frontBay.position.set(0, 0, L.bayFrontZ - L.frontBayD * 0.5);
    barrelPitch.add(frontBay);

    const rearBay = markNamedPart(makeMesh(
        'rack_rear_exhaust_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, L.rearBayD, 0.042 * S, L.rearRecessD, 0.012 * S, { face: '-z' })),
        matFrame
    ));
    rearBay.position.set(0, 0, L.rearEndZ + L.rearBayD * 0.5);
    barrelPitch.add(rearBay);

    // Rear blow-out exhaust louvers & heat indicator (back_34 detail)
    const vaneCount = L.rows + 1;
    const vaneGeo = makeRoundedBox(bayW - 0.11 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < vaneCount; v++) {
        const frac = (v + 0.5) / vaneCount - 0.5;
        const vane = makeMesh(`rack_exhaust_vane_${v + 1}`, vaneGeo, matSteel);
        vane.position.set(0, frac * (bayH - 0.14 * S), L.rearEndZ + 0.045 * S);
        vane.rotation.x = 0.28;
        barrelPitch.add(vane);
    }
    vaneGeo.dispose();

    const rearLed = makeMesh('rack_rear_status_strip', makeRoundedBox(0.18 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
    rearLed.position.set(0, L.podH * 0.42, L.rearEndZ + 0.010 * S);
    barrelPitch.add(rearLed);

    // Side armor cheek plates & top spine rails (top_down & side massing)
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.podH * 0.72, L.coreD * 0.84, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const sidePlate = makeMesh(`rack_side_armor_${sgn > 0 ? 'l' : 'r'}`, sidePlateGeo, matArmor);
        sidePlate.position.set(sgn * (L.podW * 0.5 + 0.014 * S), 0, -0.02 * S);
        barrelPitch.add(sidePlate);
    }
    sidePlateGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.44 * S, 0.012 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`rack_top_spine_${sgn > 0 ? 'l' : 'r'}`, spineGeo, matFrame);
        rail.position.set(sgn * (L.podW * 0.30), L.podH * 0.5 + 0.016 * S, -0.10 * S);
        barrelPitch.add(rail);
    }
    spineGeo.dispose();

    const hoistGeo = makeTaperedTube([
        [-0.08 * S, -0.01 * S, 0], [-0.07 * S, 0.055 * S, 0],
        [0.07 * S, 0.055 * S, 0], [0.08 * S, -0.01 * S, 0]
    ], 0.015 * S, 10, 8, { capEnds: true });
    for (const zOff of [-0.22 * S, 0.04 * S]) {
        const loop = makeMesh(`rack_hoist_loop_${zOff > 0 ? 'f' : 'b'}`, hoistGeo, matSteel);
        loop.position.set(0, L.podH * 0.5 - 0.005 * S, zOff);
        barrelPitch.add(loop);
    }
    hoistGeo.dispose();

    // ---- 4. Sculpted Missile Launch Tubes & Ogive Warheads ----
    const tubeLen = 0.145 * S;
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, tubeLen],
        [L.rTube * 0.86, tubeLen + 0.012 * S], [L.rTube * 0.72, tubeLen],
        [L.rTube * 0.72, 0.02 * S], [0, 0.02 * S]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rWarhead, 0], [L.rWarhead, 0.055 * S],
        [L.rWarhead * 0.84, 0.095 * S], [L.rWarhead * 0.45, 0.130 * S], [0, 0.148 * S]
    ], 14);
    warheadGeo.rotateX(Math.PI * 0.5);

    const bandGeo = new THREE.TorusGeometry(L.rWarhead * 0.96, 0.008 * S, 6, 14);

    const innerW = bayW - 0.11 * S;
    const innerH = bayH - 0.11 * S;
    const stepX = L.cols > 1 ? (innerW - L.rTube * 2.1) / (L.cols - 1) : 0;
    const stepY = L.rows > 1 ? (innerH - L.rTube * 2.1) / (L.rows - 1) : 0;

    let cellIdx = 0;
    for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
            cellIdx += 1;
            const cx = L.cols > 1 ? -((L.cols - 1) * 0.5) * stepX + c * stepX : 0;
            const cy = L.rows > 1 ? -((L.rows - 1) * 0.5) * stepY + r * stepY : 0;

            const tube = makeMesh(`rack_launch_tube_${cellIdx}`, tubeGeo, matSteel);
            tube.position.set(cx, cy, L.bayBackZ - 0.024 * S);
            barrelPitch.add(tube);

            const warhead = makeMesh(`rack_warhead_${cellIdx}`, warheadGeo, matWarhead);
            warhead.position.set(cx, cy, L.bayBackZ - 0.012 * S);
            barrelPitch.add(warhead);

            const band = makeMesh(`rack_warhead_band_${cellIdx}`, bandGeo, matBrass);
            band.position.set(cx, cy, L.bayBackZ + 0.044 * S);
            barrelPitch.add(band);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();
    bandGeo.dispose();

    // ---- 5. Dual Articulated Armored Blast Doors (Zeroed Rest Pose via makeOffsetGroup) ----
    const doorW = bayW - 0.016 * S;
    const doorHalfH = bayH * 0.485;
    const doorThick = 0.036 * S;

    const matDoorStencil = makeCanvasDecal('mat_rack_door_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = -4; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 42);
            ctx2d.lineTo(i * 44 + 22, h - 42);
            ctx2d.lineTo(i * 44 + 4, h);
            ctx2d.lineTo(i * 44 - 18, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 68);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SALVO BAY', w * 0.5, 76, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText(`MK-${L.cols * L.rows} ORDNANCE`, w * 0.5, 118, w - 48);
    }, { width: 256, height: 180, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    const hingeGeo = makeLatheProfile([[0, -0.05 * S], [0.022 * S, -0.05 * S], [0.022 * S, 0.05 * S], [0, 0.05 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', barrelPitch, [0, bayH * 0.5, L.bayFrontZ], {
        role: 'blast_door_upper', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });
    const upperDoor = markNamedPart(makeMesh(
        'rack_blast_door_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorHalfH, doorThick, 0.010 * S, 2, 2.5)),
        matArmor
    ));
    upperDoor.position.set(0, -doorHalfH * 0.5, doorThick * 0.5 + 0.008 * S);
    lidOffset.add(upperDoor);
    mountSurfaceDecal('rack_door_stencil_decal', upperDoor, matDoorStencil, [doorW * 0.62, doorHalfH * 0.68], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: lidOffset
    });
    for (const sx of [-1, 1]) {
        const hPin = makeMesh(`rack_upper_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
        hPin.position.set(sx * (doorW * 0.34), 0, 0.012 * S);
        lidOffset.add(hPin);
    }

    const lidLowerPivot = markNamedPart(mountPivotAtLocal('lid_lower_pivot', barrelPitch, [0, -bayH * 0.5, L.bayFrontZ], {
        role: 'blast_door_lower', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 100] }
    }));
    const lidLowerOffset = makeOffsetGroup(lidLowerPivot, 'lid_lower_offset', { rot: [openAmount * 1.45, 0, 0] });
    const lowerDoor = markNamedPart(makeMesh(
        'rack_blast_door_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorHalfH, doorThick, 0.010 * S, 2, 2.5)),
        matArmor
    ));
    lowerDoor.position.set(0, doorHalfH * 0.5, doorThick * 0.5 + 0.008 * S);
    lidLowerOffset.add(lowerDoor);
    for (const sx of [-1, 1]) {
        const hPin = makeMesh(`rack_lower_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
        hPin.position.set(sx * (doorW * 0.34), 0, 0.012 * S);
        lidLowerOffset.add(hPin);
    }
    hingeGeo.dispose();

    // ---- 6. Coupled Telescoping Elevation Piston (look_at_pair) ----
    buildTelescopingPiston(
        'rack_elev_piston',
        turretYaw, [0, 0.11 * S, 0.18 * S],
        barrelPitch, [0, -L.podH * 0.46, 0.14 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.022 * S, maxStrokeRatio: 0.60 }
    );

    // ---- 7. Right-Side Telemetry Conduit & Circular Pressure Gauge ----
    const conduitX = -(L.podW * 0.5 + 0.034 * S);
    const conduitGeo = makeTaperedTube([
        [conduitX + 0.02 * S, -L.podH * 0.22, -0.18 * S],
        [conduitX - 0.03 * S, -L.podH * 0.16, -0.06 * S],
        [conduitX - 0.03 * S, 0.04 * S, 0.08 * S],
        [conduitX + 0.02 * S, 0.08 * S, 0.16 * S]
    ], 0.016 * S, 12, 8, { capEnds: true });
    barrelPitch.add(makeMesh('rack_telemetry_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const dialHousing = makeMesh(
        'rack_pressure_dial_housing',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.034 * S], [0.058 * S, 0.040 * S], [0, 0.040 * S]], 16),
        matBrass
    );
    dialHousing.rotation.z = Math.PI * 0.5;
    dialHousing.position.set(-(L.podW * 0.5 + 0.026 * S), 0.12 * S, -0.06 * S);
    barrelPitch.add(dialHousing);

    const matDial = makeCanvasDecal('mat_rack_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('rack_pressure_dial_face', dialHousing, matDial, [0.104 * S, 0.104 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: barrelPitch
    });

    // ---- 8. Asymmetric Electro-Optical Targeter Pod & Whip Antenna (Hero Asymmetry) ----
    if (hasTargeterPod) {
        const podSideX = L.podW * 0.5 + 0.115 * S;
        const targetBracket = makeStrutBetween(
            'rack_targeter_bracket',
            [L.podW * 0.46, 0.08 * S, 0.04 * S],
            [podSideX, 0.08 * S, 0.04 * S],
            0.036 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: barrelPitch }
        );
        markNamedPart(targetBracket);

        const targetBody = markNamedPart(makeMesh(
            'rack_targeter_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.30 * S, 0.022 * S, 2, 2.45)),
            matFrame
        ));
        targetBody.position.set(podSideX, 0.08 * S, 0.04 * S);
        barrelPitch.add(targetBody);

        const lensBezel = makeMesh(
            'rack_targeter_bezel',
            makeLatheProfile([
                [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.045 * S],
                [L.rLens * 0.92, 0.045 * S], [L.rLens * 0.92, 0.015 * S], [0, 0.015 * S]
            ], 14),
            matSteel
        );
        lensBezel.rotation.x = Math.PI * 0.5;
        lensBezel.position.set(podSideX, 0.095 * S, 0.185 * S);
        barrelPitch.add(lensBezel);

        const lensCore = makeMesh('rack_targeter_emitter', new THREE.SphereGeometry(L.rLens * 0.52, 10, 8), matGlow, false);
        lensCore.position.set(podSideX, 0.095 * S, 0.205 * S);
        barrelPitch.add(lensCore);

        const lensGlass = makeMesh('rack_targeter_glass', new THREE.SphereGeometry(L.rLens * 0.88, 12, 10), matLens, false);
        lensGlass.scale.set(1, 1, 0.45);
        lensGlass.position.set(podSideX, 0.095 * S, 0.215 * S);
        barrelPitch.add(lensGlass);

        const antennaBase = makeMesh('rack_antenna_base', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.020 * S, 0.05 * S], [0, 0.05 * S]], 8), matBrass);
        antennaBase.position.set(podSideX, 0.165 * S, -0.05 * S);
        barrelPitch.add(antennaBase);

        const antennaWhip = makeMesh(
            'rack_comms_antenna',
            makeTaperedTube([[0, 0, 0], [0.015 * S, 0.22 * S, -0.04 * S], [0.025 * S, 0.42 * S, -0.10 * S]], [0.010 * S, 0.006 * S, 0.003 * S], 10, 6, { capEnds: true }),
            matSteel
        );
        antennaWhip.position.set(podSideX, 0.20 * S, -0.05 * S);
        barrelPitch.add(antennaWhip);
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('turret_muzzle', barrelPitch, [0, 0, L.bayFrontZ + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', barrelPitch, [0, 0, L.rearEndZ - 0.04 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([plinth, baseCollar], { name: 'col_rack_mount_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([podCore, frontBay, rearBay], { name: 'col_rack_missile_pod', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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