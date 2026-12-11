// Asset: mech_shoulder_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Hard-surface articulated shoulder-mounted missile launcher pod with dual blast doors,
// prismatic recoil carriage, dorsal targeting sensor pod, and localized night telemetry.

export const meta = {
    id: 'mech_shoulder_launcher',
    name: 'Mech Shoulder Missile Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'shoulder_mounted', 'articulated_pod', 'energy_core'],
    sceneTags: ['weapon', 'mech', 'launcher', 'missile_pod', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'obsidian_stealth', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        cellLayout: { type: 'select', group: 'structure', default: 'hex_6', options: ['quad_4', 'hex_6'] },
        hasTargetPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard 6-Cell Pod', values: { colorway: 'vanguard_white', accentColor: '', podLength: 0.78, cellLayout: 'hex_6', hasTargetPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Quad Launcher', values: { colorway: 'tactical_olive', accentColor: '', podLength: 0.62, cellLayout: 'quad_4', hasTargetPod: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Crimson Heavy Salvo', values: { colorway: 'crimson_ace', accentColor: '', podLength: 0.96, cellLayout: 'hex_6', hasTargetPod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stealth Night Lock', values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', podLength: 0.84, cellLayout: 'hex_6', hasTargetPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Quad Optical', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', podLength: 0.70, cellLayout: 'quad_4', hasTargetPod: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vanguard_assault_mech', 'guided_micro_missile', 'tactical_sensor_pack', 'muzzle_blast_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'obsidian_stealth', 'crimson_ace'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podLength = clamp(options.podLength, 0.62, 0.96, 0.78);
    const cellLayout = pick(options.cellLayout, ['quad_4', 'hex_6'], 'hex_6');
    const hasTargetPod = options.hasTargetPod !== undefined ? Boolean(options.hasTargetPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podLength, cellLayout, hasTargetPod, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_white: { armor: '#E6ECF2', secondary: '#45505E', frame: '#2E343D', steel: '#B8C4D0', warhead: '#D94336', rubber: '#262A30', glow: '#00E5FF', lens: '#5CC8FF' },
        tactical_olive: { armor: '#5D6E52', secondary: '#3B4238', frame: '#2B302C', steel: '#A8B2B8', warhead: '#E59A28', rubber: '#252826', glow: '#FF9E2C', lens: '#7CE09B' },
        obsidian_stealth: { armor: '#343B46', secondary: '#232830', frame: '#1B1F26', steel: '#8B97A6', warhead: '#E04868', rubber: '#181B20', glow: '#00E5FF', lens: '#46A6FF' },
        crimson_ace: { armor: '#B8333D', secondary: '#3C353C', frame: '#29262C', steel: '#C2CCD6', warhead: '#F2B838', rubber: '#242226', glow: '#FF9E2C', lens: '#FFA64D' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cols = cellLayout === 'hex_6' ? 3 : 2;
    const rows = 2;
    const L = strictLayout({
        S,
        cols,
        rows,
        podL: podLength * S,
        podW: (cols === 3 ? 0.39 : 0.28) * S,
        podH: 0.275 * S,
        pylonH: 0.22 * S,
        podCenterY: 0.345 * S,
        podCenterZ: 0.02 * S,
        recoilStroke: 0.085 * S,
        rTube: 0.044 * S,
        rWarhead: 0.032 * S,
        rPin: 0.016 * S,
        rRivet: 0.0085 * S,
        rLens: 0.030 * S,
        rGrip: 0.018 * S
    });

    const podFrontZ = L.podL * 0.5;
    const podRearZ = -L.podL * 0.5;

    const matArmor = makeMat('mat_lnch_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.20, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSecondary = makeMat('mat_lnch_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.52,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_lnch_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_lnch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_lnch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matWarhead = makeMat('mat_lnch_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.34, metalness: 0.16, hdrMetalness: 0.34
    });
    const matLens = makeMat('mat_lnch_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_lnch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lnch_armor) matByName.mat_lnch_armor.color.set(p.armor);
        if (matByName.mat_lnch_secondary) matByName.mat_lnch_secondary.color.set(p.secondary);
        if (matByName.mat_lnch_frame) matByName.mat_lnch_frame.color.set(p.frame);
        if (matByName.mat_lnch_warhead) matByName.mat_lnch_warhead.color.set(p.warhead);
        if (matByName.mat_lnch_lens) matByName.mat_lnch_lens.color.set(p.lens);
        if (matByName.mat_lnch_glow) {
            matByName.mat_lnch_glow.color.set(g);
            setDayEmissive(matByName.mat_lnch_glow, g, 0.38);
            setNightEmissive(matByName.mat_lnch_glow, g, 1.55);
        }
    });

    // 1. Underside Shoulder Mount Pylon & Quick-Lock Clamp (centered at grip-center [0, 0, 0])
    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.056 * S, 0.21 * S, 0.012 * S, 2, 2.55));
    const clampBase = markNamedPart(makeMesh('pylon_clamp_base', clampBaseGeo, matFrame));
    clampBase.position.set(0, 0.012 * S, 0);
    animGroup.add(clampBase);
    clampBaseGeo.dispose();

    const padGeo = makeRoundedBox(0.13 * S, 0.018 * S, 0.19 * S, 0.006 * S, 2, 2.4);
    const clampPad = makeMesh('pylon_clamp_pad', padGeo, matRubber);
    clampPad.position.set(0, -0.018 * S, 0);
    animGroup.add(clampPad);
    padGeo.dispose();

    for (const sx of [-1, 1]) {
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.075 * S, -0.018 * S], [0.075 * S, -0.018 * S],
            [0.062 * S, 0.032 * S], [-0.062 * S, 0.032 * S]
        ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
        const jaw = makeMesh(`pylon_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matSteel);
        jaw.position.set(sx * 0.074 * S, 0.008 * S, 0);
        animGroup.add(jaw);
        jawGeo.dispose();
    }

    const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.078 * S, 0], [0.078 * S, 0],
        [0.056 * S, L.pylonH * 0.78], [-0.044 * S, L.pylonH * 0.78]
    ], 0.095 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const pylonNeck = markNamedPart(makeMesh('pylon_neck_column', neckGeo, matSecondary));
    pylonNeck.position.set(0, 0.032 * S, -0.012 * S);
    animGroup.add(pylonNeck);
    neckGeo.dispose();

    makeStrutBetween('pylon_brace_f', [0, 0.032 * S, 0.078 * S], [0, L.pylonH * 0.80, 0.032 * S], [0.015 * S, 0.012 * S], matSteel, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('pylon_brace_b', [0, 0.032 * S, -0.084 * S], [0, L.pylonH * 0.80, -0.054 * S], [0.015 * S, 0.012 * S], matSteel, { embed: 0.018 * S, parent: animGroup });

    const stabGripGeo = makeLatheProfile([
        [0, -0.062 * S], [L.rGrip * 1.15, -0.062 * S], [L.rGrip * 1.15, -0.048 * S],
        [L.rGrip * 0.92, -0.044 * S], [L.rGrip * 0.92, 0.044 * S],
        [L.rGrip * 1.15, 0.048 * S], [L.rGrip * 1.15, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const stabGrip = markNamedPart(makeMesh('pylon_stab_grip', stabGripGeo, matRubber));
    stabGrip.rotation.z = Math.PI * 0.5;
    stabGrip.position.set(0, 0.095 * S, 0.125 * S);
    animGroup.add(stabGrip);
    stabGripGeo.dispose();

    makeStrutBetween('pylon_grip_arm_l', [0.044 * S, 0.095 * S, 0.048 * S], [0.048 * S, 0.095 * S, 0.125 * S], 0.011 * S, matFrame, { embed: 0.014 * S, parent: animGroup });
    makeStrutBetween('pylon_grip_arm_r', [-0.044 * S, 0.095 * S, 0.048 * S], [-0.048 * S, 0.095 * S, 0.125 * S], 0.011 * S, matFrame, { embed: 0.014 * S, parent: animGroup });

    // 2. Elevation Trunnion Cradle
    const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.68, 0.042 * S, 0.17 * S, 0.010 * S, 2, 2.5));
    const yokeBase = markNamedPart(makeMesh('cradle_yoke_base', yokeBaseGeo, matFrame));
    yokeBase.position.set(0, L.pylonH * 0.88, L.podCenterZ - 0.01 * S);
    animGroup.add(yokeBase);
    yokeBaseGeo.dispose();

    const cheekX = L.podW * 0.34;
    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.065 * S, 0], [0.065 * S, 0],
            [0.048 * S, 0.155 * S], [-0.048 * S, 0.155 * S]
        ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
        const cheek = makeMesh(`cradle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSecondary);
        cheek.position.set(sx * cheekX, L.pylonH * 0.88, L.podCenterZ - 0.01 * S);
        animGroup.add(cheek);
        cheekGeo.dispose();
    }

    const trunnionGeo = makeLatheProfile([
        [0, -(cheekX + 0.028 * S)], [L.rPin * 1.25, -(cheekX + 0.028 * S)], [L.rPin * 1.25, -(cheekX + 0.012 * S)],
        [L.rPin, -(cheekX + 0.010 * S)], [L.rPin, cheekX + 0.010 * S],
        [L.rPin * 1.25, cheekX + 0.012 * S], [L.rPin * 1.25, cheekX + 0.028 * S], [0, cheekX + 0.028 * S]
    ], 14);
    const trunnionPin = markNamedPart(makeMesh('cradle_trunnion_pin', trunnionGeo, matSteel));
    trunnionPin.rotation.z = Math.PI * 0.5;
    trunnionPin.position.set(0, L.podCenterY, L.podCenterZ - 0.01 * S);
    animGroup.add(trunnionPin);
    trunnionGeo.dispose();

    // 3. Articulated Elevation Pitch & Prismatic Recoil Carriage
    const podPitchPivot = markNamedPart(mountPivotAtLocal('pod_pitch_pivot', animGroup, [0, L.podCenterY, L.podCenterZ - 0.01 * S], {
        role: 'weapon_elevation', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
    }));

    const guideRailGeo = makeRoundedBox(L.podW * 0.54, 0.028 * S, L.podL * 0.64, 0.006 * S, 2, 2.5);
    const guideRail = makeMesh('cradle_recoil_rail', guideRailGeo, matSteel);
    guideRail.position.set(0, -L.podH * 0.44, 0.01 * S);
    podPitchPivot.add(guideRail);
    guideRailGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', podPitchPivot, [0, 0, 0.01 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    // 4. Dual-Layer Hard-Surface Launcher Pod Body
    const innerFrameGeo = makeRoundedBox(L.podW * 0.90, L.podH * 0.88, L.podL * 0.94, 0.016 * S, 2, 2.5);
    const innerFrame = markNamedPart(makeMesh('pod_inner_frame', innerFrameGeo, matFrame));
    recoilPivot.add(innerFrame);
    innerFrameGeo.dispose();

    const armorShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podL * 0.88, 0.022 * S, 2, 2.65), 0.14);
    const armorShroud = markNamedPart(makeMesh('pod_armor_shroud', armorShroudGeo, matArmor));
    armorShroud.position.set(0, 0, 0.01 * S);
    recoilPivot.add(armorShroud);
    armorShroudGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.86, 0.036 * S, L.podL * 0.78, 0.010 * S, 2, 2.55), 0.12);
    const topCap = markNamedPart(makeMesh('pod_top_cap', topCapGeo, matSecondary));
    topCap.position.set(0, L.podH * 0.5 + 0.010 * S, -0.015 * S);
    recoilPivot.add(topCap);
    topCapGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.026 * S, L.podH * 0.46, L.podL * 0.34, 0.016 * S, 0.014 * S, 0.005 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`pod_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matSecondary);
        vent.position.set(sx * (L.podW * 0.5 + 0.014 * S), -0.01 * S, -L.podL * 0.14);
        recoilPivot.add(vent);
        ventGeo.dispose();

        const topRailGeo = makeRoundedBox(0.024 * S, 0.022 * S, L.podL * 0.68, 0.006 * S, 2, 2.5);
        const topRail = makeMesh(`pod_rail_top_${sx > 0 ? 'l' : 'r'}`, topRailGeo, matSteel);
        topRail.position.set(sx * (L.podW * 0.34), L.podH * 0.5 + 0.028 * S, -0.015 * S);
        recoilPivot.add(topRail);
        topRailGeo.dispose();
    }

    // 5. Rear Exhaust Blast Diffuser & Louvers (BACK 3/4 polish)
    const rearDiffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.84, L.podH * 0.80, 0.095 * S, 0.016 * S, {
        segments: 2, smoothness: 2.5, taper: 0.88, taperAnchor: 'bottom'
    }), 0.10);
    const rearDiff = markNamedPart(makeMesh('pod_rear_diffuser', rearDiffGeo, matFrame));
    rearDiff.position.set(0, 0, podRearZ - 0.022 * S);
    recoilPivot.add(rearDiff);
    rearDiffGeo.dispose();

    const rearRecessGeo = makeRecessedPanel(L.podW * 0.72, L.podH * 0.64, 0.036 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
    const rearRecess = makeMesh('pod_rear_exhaust_bay', rearRecessGeo, matSecondary);
    rearRecess.position.set(0, 0, podRearZ - 0.068 * S);
    recoilPivot.add(rearRecess);
    rearRecessGeo.dispose();

    for (let i = -1; i <= 1; i++) {
        const louverGeo = makeRoundedBox(L.podW * 0.58, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const louver = makeMesh(`pod_rear_louver_${i + 2}`, louverGeo, matSteel);
        louver.rotation.x = 0.28;
        louver.position.set(0, i * 0.044 * S, podRearZ - 0.068 * S);
        recoilPivot.add(louver);
        louverGeo.dispose();
    }

    // 6. Recessed Front Launch Cell Bay & Individual Warhead Cluster
    const frontFaceZ = podFrontZ - 0.022 * S;
    const frontBayGeo = makeRecessedPanel(L.podW * 0.90, L.podH * 0.86, 0.056 * S, 0.020 * S, 0.038 * S, 0.008 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('pod_front_recess', frontBayGeo, matFrame));
    frontBay.position.set(0, 0, frontFaceZ);
    recoilPivot.add(frontBay);
    frontBayGeo.dispose();

    const tubeGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rTube, -0.032 * S], [L.rTube, 0.020 * S],
        [L.rTube * 0.88, 0.026 * S], [L.rTube * 0.76, 0.020 * S], [L.rTube * 0.76, -0.018 * S], [0, -0.018 * S]
    ], 14);
    const warheadGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rWarhead, -0.028 * S], [L.rWarhead, 0.008 * S],
        [L.rWarhead * 0.72, 0.026 * S], [L.rWarhead * 0.28, 0.040 * S], [0, 0.044 * S]
    ], 14);
    const ringBandGeo = new THREE.TorusGeometry(L.rWarhead * 0.98, 0.0045 * S, 6, 14);

    const colSpan = L.cols === 3 ? 0.104 * S : 0.106 * S;
    const rowSpan = 0.098 * S;
    let cellIdx = 0;
    for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
            const cx = (c - (L.cols - 1) * 0.5) * colSpan;
            const cy = ((L.rows - 1) * 0.5 - r) * rowSpan;

            const tube = makeMesh(`cell_tube_${cellIdx}`, tubeGeo, matSteel);
            tube.rotation.x = Math.PI * 0.5;
            tube.position.set(cx, cy, frontFaceZ + 0.004 * S);
            recoilPivot.add(tube);

            const warhead = makeMesh(`warhead_cone_${cellIdx}`, warheadGeo, matWarhead);
            warhead.rotation.x = Math.PI * 0.5;
            warhead.position.set(cx, cy, frontFaceZ - 0.002 * S);
            recoilPivot.add(warhead);

            const band = makeMesh(`warhead_band_${cellIdx}`, ringBandGeo, matArmor);
            band.position.set(cx, cy, frontFaceZ + 0.008 * S);
            recoilPivot.add(band);

            cellIdx++;
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();
    ringBandGeo.dispose();

    // 7. Twin Side-Hinged Armored Blast Doors (open outward & back behind podFrontZ — zero bore obstruction)
    const doorW = L.podW * 0.46;
    const doorH = L.podH * 0.84;
    const doorThick = 0.022 * S;
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.podW * 0.5 + 0.006 * S);
        const hingeZ = frontFaceZ + 0.018 * S;

        const knuckleGeo = makeRoundedBox(0.026 * S, 0.072 * S, 0.028 * S, 0.006 * S, 2, 2.4);
        const knuckle = makeMesh(`pod_hinge_knuckle_${side}`, knuckleGeo, matSteel);
        knuckle.position.set(hingeX - sgn * 0.006 * S, 0, hingeZ - 0.012 * S);
        recoilPivot.add(knuckle);
        knuckleGeo.dispose();

        const lidPivot = markNamedPart(mountPivotAtLocal(`pod_lid_${side}_pivot`, recoilPivot, [hingeX, 0, hingeZ], {
            role: 'blast_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-140, 0] : [0, 140] }
        }));
        const lidOffset = makeOffsetGroup(lidPivot, `pod_lid_${side}_offset`, { rot: [0, -sgn * 2.18, 0] });

        const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.008 * S, 2, 2.55), 0.12);
        const doorMesh = makeMesh(`pod_blast_lid_${side}`, doorGeo, matArmor);
        doorMesh.position.set(-sgn * (doorW * 0.5), 0, doorThick * 0.5);
        lidOffset.add(doorMesh);
        doorGeo.dispose();

        const linerGeo = makeRoundedBox(doorW * 0.82, doorH * 0.80, 0.010 * S, 0.004 * S, 2, 2.4);
        const liner = makeMesh(`pod_lid_liner_${side}`, linerGeo, matSecondary);
        liner.position.set(-sgn * (doorW * 0.5), 0, -0.002 * S);
        lidOffset.add(liner);
        linerGeo.dispose();

        for (const ry of [-doorH * 0.32, doorH * 0.32]) {
            const riv = makeMesh(`pod_lid_rivet_${side}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(-sgn * (doorW * 0.78), ry, doorThick + 0.002 * S);
            lidOffset.add(riv);
        }
    }
    rivetGeo.dispose();

    // 8. Recessed Energy Capacitor Core (`core_pivot`) on Dorsal Deck
    const coreBezelGeo = makeRecessedPanel(0.095 * S, 0.026 * S, 0.125 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
    const coreBezel = markNamedPart(makeMesh('pod_core_bezel', coreBezelGeo, matFrame));
    coreBezel.position.set(-L.podW * 0.16, L.podH * 0.5 + 0.028 * S, -0.06 * S);
    recoilPivot.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilPivot, [-L.podW * 0.16, L.podH * 0.5 + 0.044 * S, -0.06 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('launcher_core_cell', coreCellGeo, matGlow, false));
    coreCellGeo.dispose();

    // 9. Asymmetric Dorsal-Offset Target Acquisition Sensor Pod (`hasTargetPod` structure knob)
    if (hasTargetPod) {
        const podX = L.podW * 0.34;
        const podY = L.podH * 0.5 + 0.088 * S;
        const podZ = -0.055 * S;

        makeStrutBetween('sensor_mount_arm', [podX - 0.02 * S, L.podH * 0.5 + 0.018 * S, podZ], [podX, podY - 0.032 * S, podZ], 0.018 * S, matFrame, { embed: 0.016 * S, parent: recoilPivot });

        const sensorBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.092 * S, 0.22 * S, 0.014 * S, 2, 2.55), 0.12);
        const sensorBody = markNamedPart(makeMesh('target_sensor_body', sensorBodyGeo, matSecondary));
        sensorBody.position.set(podX, podY, podZ);
        recoilPivot.add(sensorBody);
        sensorBodyGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.026 * S, 0.068 * S, 0.006 * S, 2, 2.4));
        const hood = makeMesh('target_sensor_hood', hoodGeo, matArmor);
        hood.position.set(podX, podY + 0.042 * S, podZ + 0.092 * S);
        recoilPivot.add(hood);
        hoodGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.012 * S], [L.rLens, -0.012 * S], [L.rLens, 0.008 * S],
            [L.rLens * 0.82, 0.016 * S], [0, 0.018 * S]
        ], 14);
        const lens = markNamedPart(makeMesh('target_sensor_lens', lensGeo, matLens, false));
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(podX - 0.016 * S, podY, podZ + 0.106 * S);
        recoilPivot.add(lens);
        lensGeo.dispose();

        const laserGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const laser = makeMesh('target_sensor_laser', laserGeo, matGlow, false);
        laser.position.set(podX + 0.028 * S, podY + 0.010 * S, podZ + 0.108 * S);
        recoilPivot.add(laser);
        laserGeo.dispose();

        const antGeo = makeTaperedTube([
            [podX + 0.034 * S, podY + 0.036 * S, podZ - 0.072 * S],
            [podX + 0.042 * S, podY + 0.135 * S, podZ - 0.115 * S],
            [podX + 0.046 * S, podY + 0.225 * S, podZ - 0.165 * S]
        ], [0.009 * S, 0.006 * S, 0.003 * S], 10, 8);
        recoilPivot.add(makeMesh('target_sensor_antenna', antGeo, matSteel));
        antGeo.dispose();
    }

    // 10. 512px Procedural Tactical Stencils (Flanks & Top Hatch)
    const flankDecalMat = makeCanvasDecal('mat_lnch_flank_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = pal.warhead;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(24 + i * 78, h - 54);
            ctx2d.lineTo(62 + i * 78, h - 54);
            ctx2d.lineTo(44 + i * 78, h - 24);
            ctx2d.lineTo(6 + i * 78, h - 24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText(L.cols === 3 ? 'MLRS-06' : 'MLRS-04', 28, 92, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CAUTION // BACKBLAST', 28, 146, w - 56);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18 });

    mountSurfaceDecal('pod_decal_flank_l', armorShroud, flankDecalMat, [L.podL * 0.34, L.podH * 0.44], {
        face: '+x', offsetUV: [-0.08 * S, 0.03 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: recoilPivot
    });
    mountSurfaceDecal('pod_decal_flank_r', armorShroud, flankDecalMat, [L.podL * 0.34, L.podH * 0.44], {
        face: '-x', offsetUV: [0.08 * S, 0.03 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: recoilPivot
    });

    const topDecalMat = makeCanvasDecal('mat_lnch_top_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.warhead;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('ORDNANCE BAY', 36, 118, w - 72);
        ctx2d.fillStyle = pal.warhead;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('NO STEP', 36, 184, w - 72);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.12 });

    mountSurfaceDecal('pod_decal_top_hatch', topCap, topDecalMat, [L.podW * 0.48, L.podL * 0.24], {
        face: '+y', offsetUV: [0, -0.14 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: recoilPivot
    });

    // 11. Hardware Interface Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.095 * S, 0.125 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, podFrontZ + 0.042 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', recoilPivot, [0, 0, podRearZ - 0.088 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(recoilPivot, { name: 'col_launcher_pod', type: 'box', parentNode: recoilPivot, layer: 'equipment' });
    addAutoCollider(clampBase, { name: 'col_launcher_pylon', type: 'box', parentNode: animGroup, layer: 'equipment' });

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